// First-viewport and measure audit of every interior route (WEB-DQ-033, 035, 037).
// Usage: node audit.mjs <label>   env WIDTHS THEMES ROUTES
// Writes first-viewport captures and audit.json to results/captures/<label>/ and exits 1 on a finding.
import { mkdir, writeFile } from "node:fs/promises";
import * as playwright from "playwright";
import { pageUrl, routeName, startServer } from "./site.mjs";

const ALL_ROUTES = [
  "", "play/", "play/resolve-and-cards/", "play/character-sheet/", "play/running-aevor/",
  "play/learn/", "play/create-a-character/", "play/combat/", "play/investigation-and-magic/", "play/questions/",
  "characters/", "characters/eleanor-voss/", "characters/jack-mercer/", "characters/isaiah-brooks/",
  "characters/isabel-reyes/", "characters/lillian-chen/", "characters/edmund-hale/",
  "world/", "world/chicago/", "world/hidden-knowledge/",
  "adventures/", "adventures/campaigns/", "adventures/the-warehouse-that-remembered/", "about/",
];
const MAX_MEASURE_CH = 80;
const MIN_BODY_PX = 15;

const list = (value, fallback) => (value ? value.split(",") : fallback);
const label = process.argv[2] ?? "audit";
const widths = list(process.env.WIDTHS, ["390", "844", "1440"]).map(Number);
const themes = list(process.env.THEMES, ["dark", "light"]);
const routes = list(process.env.ROUTES, ALL_ROUTES).map((r) => (r === "home" ? "" : r));
const out = `${new URL("./results/captures/", import.meta.url).pathname}${label}/`;

const cases = routes.flatMap((route) => themes.flatMap((theme) => widths.map((width) => ({ route, theme, width }))));

// Runs in the page: pure measurement, no mutation.
const measure = ({ maxCh, minPx }) => {
  const visible = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const main = document.querySelector("main") ?? document.body;
  const paragraphs = [...main.querySelectorAll("p, li, dd")].filter(visible).filter((el) => el.textContent.trim().length > 120);
  const chOf = (el) => {
    const style = getComputedStyle(el);
    const probe = document.createElement("span");
    probe.textContent = "0";
    probe.style.cssText = `position:absolute;visibility:hidden;font:${style.font}`;
    el.appendChild(probe);
    const ch = probe.getBoundingClientRect().width;
    probe.remove();
    return { ch: Math.round(el.getBoundingClientRect().width / ch), px: parseFloat(style.fontSize) };
  };
  const measured = paragraphs.map((el) => ({ ...chOf(el), text: el.textContent.trim().slice(0, 50) }));
  const h1 = document.querySelector("h1");
  const h1Box = h1 ? h1.getBoundingClientRect() : null;
  const firstBody = [...main.querySelectorAll("p")].filter(visible)[0];
  const images = [...document.images].filter(visible);
  return {
    overflow: document.documentElement.scrollWidth - innerWidth,
    h1InFirstViewport: Boolean(h1Box && h1Box.top >= 0 && h1Box.bottom <= innerHeight),
    textInFirstViewport: Boolean(firstBody && firstBody.getBoundingClientRect().top < innerHeight),
    wideMeasure: measured.filter((m) => m.ch > maxCh),
    smallText: measured.filter((m) => m.px < minPx),
    brokenImages: images.filter((img) => img.complete && img.naturalWidth === 0).map((img) => img.currentSrc),
    upscaledImages: images
      .filter((img) => img.naturalWidth > 0 && img.getBoundingClientRect().width > img.naturalWidth * 1.05)
      .map((img) => img.currentSrc.split("/").pop()),
    headingSkips: [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")]
      .map((h) => Number(h.tagName[1]))
      .reduce((acc, level) => ({ last: level, skips: acc.skips + (level > acc.last + 1 ? 1 : 0) }), { last: 0, skips: 0 }).skips,
  };
};

const findings = (result) => [
  result.overflow > 0 ? `overflow ${result.overflow}px` : null,
  result.h1InFirstViewport ? null : "h1 outside first viewport",
  result.textInFirstViewport ? null : "no body text in first viewport",
  result.wideMeasure.length ? `measure over ${MAX_MEASURE_CH}ch x${result.wideMeasure.length} (max ${Math.max(...result.wideMeasure.map((m) => m.ch))})` : null,
  result.smallText.length ? `body text under ${MIN_BODY_PX}px x${result.smallText.length}` : null,
  result.brokenImages.length ? `broken images x${result.brokenImages.length}` : null,
  result.upscaledImages.length ? `upscaled images: ${result.upscaledImages.join(", ")}` : null,
  result.headingSkips ? `heading level skips x${result.headingSkips}` : null,
].filter(Boolean);

const auditCase = (browser, origin) => async ({ route, theme, width }) => {
  const ctx = await browser.newContext({ viewport: { width, height: width === 844 ? 390 : 900 }, colorScheme: theme, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(pageUrl(origin, route), { waitUntil: "networkidle" });
  const result = await page.evaluate(measure, { maxCh: MAX_MEASURE_CH, minPx: MIN_BODY_PX });
  await page.screenshot({ path: `${out}${routeName(route)}--${theme}--${width}.png` });
  await ctx.close();
  return { route: route || "home", theme, width, findings: findings(result), detail: result };
};

await mkdir(out, { recursive: true });
const server = await startServer();
const browser = await playwright.chromium.launch();
const results = await cases.reduce(
  async (acc, c) => [...(await acc), await auditCase(browser, server.origin)(c)],
  Promise.resolve([]),
);
await browser.close();
await server.close();

const failing = results.filter((r) => r.findings.length);
await writeFile(`${out}audit.json`, JSON.stringify(results, null, 1));
failing.forEach((r) => console.log(`${r.route} ${r.theme} ${r.width}: ${r.findings.join("; ")}`));
console.log(`audit: ${results.length - failing.length}/${results.length} cases clean.`);
process.exit(failing.length ? 1 : 0);
