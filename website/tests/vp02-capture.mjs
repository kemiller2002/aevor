// VP02 evidence: initial-viewport and full-page captures plus region
// geometry for the cinematic specimen (or any build), for comparison with the
// VP-REF-001 anatomy (masthead 74, hero 441 high, gateways 547..807, world
// opening ~839 at 1536x1024; visual-conformance contract §2).
// Usage: AEVOR_DIST=dist-vp02 node vp02-capture.mjs <label> [route ...]
// Env: BROWSER, VIEWPORTS (e.g. "1536x1024,390x844"), SCALE.
// ORIGIN=https://host: capture a deployed site instead of the local build
// (WEB-FP-014); its build-info.json is recorded with the results.
// OVERLAY=<css file>: flexibility proof. The served cinematic.css gets this
// development-only file appended through Playwright routing; the HTML is not
// touched, and each result records the SHA-256 of the HTML actually served.
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import * as playwright from "playwright";
import { pageUrl, routeName, startServer, themes } from "./site.mjs";

const browserName = process.env.BROWSER ?? "chromium";
const scale = Number(process.env.SCALE ?? 1);
const overlay = process.env.OVERLAY ? await readFile(process.env.OVERLAY, "utf8") : null;
const sha256 = (buffer) => createHash("sha256").update(buffer).digest("hex");
const label = process.argv[2] ?? "vp02";
const routes = process.argv.length > 3 ? process.argv.slice(3).map((r) => (r === "home" ? "" : r)) : ["", "world/"];
const viewports = (process.env.VIEWPORTS ?? "1536x1024,1440x900,390x844,320x568")
  .split(",").map((v) => v.split("x").map(Number)).map(([width, height]) => ({ width, height }));
const outDir = fileURLToPath(new URL(`./results/vp02/${label}/${browserName}/`, import.meta.url));

// Runs in the page: bounding boxes of the composition regions, document
// coordinates, rounded to CSS pixels.
const measure = () => {
  const box = (selector) => {
    const el = document.querySelector(selector);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { top: Math.round(r.top + scrollY), bottom: Math.round(r.bottom + scrollY), left: Math.round(r.left), width: Math.round(r.width), height: Math.round(r.height) };
  };
  const h1 = document.querySelector("main h1");
  const lines = h1 ? Math.round(h1.getBoundingClientRect().height / parseFloat(getComputedStyle(h1).lineHeight)) : null;
  const primary = box("main .forma-actions .forma-button");
  return {
    viewport: { width: innerWidth, height: innerHeight },
    overflow: document.documentElement.scrollWidth - innerWidth,
    masthead: box(".forma-site-header"),
    hero: box(".aevor-scene-hero"),
    heroCopy: box(".aevor-scene-hero__copy"),
    h1: box("main h1"),
    h1Lines: lines,
    primaryAction: primary,
    primaryActionInFirstView: primary ? primary.bottom <= innerHeight : null,
    secondaryAction: box("main .forma-actions .forma-button + .forma-button"),
    firstGatewayTopInFirstView: (() => { const g = document.querySelector(".aevor-gateway"); return g ? g.getBoundingClientRect().top + scrollY < innerHeight : null; })(),
    gateways: box(".aevor-gateways__list"),
    gatewayItems: [...document.querySelectorAll(".aevor-gateway")].map((el) => { const r = el.getBoundingClientRect(); return { top: Math.round(r.top + scrollY), left: Math.round(r.left), width: Math.round(r.width), height: Math.round(r.height) }; }),
    gatewayWidthShare: (() => { const g = document.querySelector(".aevor-gateways__list"); return g ? Math.round((g.getBoundingClientRect().width / innerWidth) * 1000) / 10 : null; })(),
    continuation: box(".aevor-continuation"),
    documentHeight: document.documentElement.scrollHeight,
  };
};

const capture = (browser, origin) => async ({ route, theme, width, height }) => {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale, colorScheme: theme, reducedMotion: "reduce" });
  const page = await context.newPage();
  if (overlay) await page.route("**/assets/brand/cinematic.css", async (r) => {
    const response = await r.fetch();
    await r.fulfill({ response, body: `${await response.text()}\n${overlay}` });
  });
  const response = await page.goto(pageUrl(origin, route), { waitUntil: "networkidle" });
  const htmlSha256 = sha256(await response.body());
  await page.evaluate(() => document.fonts.ready);
  const name = `${routeName(route)}--${theme}--${width}x${height}`;
  await page.screenshot({ path: `${outDir}${name}--view.png` });
  await page.screenshot({ path: `${outDir}${name}--full.png`, fullPage: true });
  const geometry = await page.evaluate(measure);
  await context.close();
  return { route, theme, width, height, htmlSha256, overlay: process.env.OVERLAY ?? null, geometry };
};

const main = async () => {
  await mkdir(outDir, { recursive: true });
  const server = process.env.ORIGIN ? { origin: process.env.ORIGIN, close: async () => {} } : await startServer();
  const buildInfo = process.env.ORIGIN ? await (await fetch(`${process.env.ORIGIN}/build-info.json`)).json() : null;
  const browser = await playwright[browserName].launch();
  const jobs = routes.flatMap((route) => themes.flatMap((theme) => viewports.map((v) => ({ route, theme, ...v }))));
  const results = await jobs.reduce(async (accP, job) => [...(await accP), await capture(browser, server.origin)(job)], Promise.resolve([]));
  await browser.close();
  await server.close();
  await writeFile(`${outDir}geometry.json`, JSON.stringify({ browser: browserName, label, origin: process.env.ORIGIN ?? "local", capturedAt: new Date().toISOString(), buildInfo, results }, null, 2));
  results.forEach(({ route, theme, width, height, geometry: g }) =>
    console.log(`${route || "home"} ${theme} ${width}x${height}: mast ${g.masthead?.height} hero ${g.hero ? `${g.hero.top}-${g.hero.bottom} (${g.hero.height})` : "-"} h1 ${g.h1?.top} (${g.h1Lines} lines) cta ${g.primaryAction?.bottom ?? "-"}${g.primaryActionInFirstView === false ? " BELOW" : ""} cta2 ${g.secondaryAction?.bottom ?? "-"} gw1InView ${g.firstGatewayTopInFirstView} gw ${g.gateways ? `${g.gateways.top}-${g.gateways.bottom} ${g.gatewayWidthShare}%` : "-"} world ${g.continuation?.top ?? "-"} overflow ${g.overflow}`));
};

await main();
