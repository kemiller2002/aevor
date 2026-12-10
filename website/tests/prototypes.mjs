// Renders the development-only design compositions in website/prototypes/
// at the required widths in both themes (V01 comparison evidence).
// Usage: node prototypes.mjs [name ...] ; env BROWSER, WIDTHS, SCALE.
import { mkdir, readdir } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import * as playwright from "playwright";
import { themes, widths } from "./site.mjs";

const browserName = process.env.BROWSER ?? "chromium";
const scale = Number(process.env.SCALE ?? 1);
const selectedWidths = process.env.WIDTHS ? process.env.WIDTHS.split(",").map(Number) : widths;
const protoDir = fileURLToPath(new URL("../prototypes/", import.meta.url));
const outDir = fileURLToPath(new URL(`./results/prototypes/${browserName}/`, import.meta.url));

const names = async () => {
  const requested = process.argv.slice(2);
  const all = (await readdir(protoDir)).filter((f) => f.endsWith(".html")).map((f) => f.replace(/\.html$/, ""));
  return requested.length ? all.filter((n) => requested.includes(n)) : all;
};

const capture = (browser) => async ({ name, theme, width }) => {
  const context = await browser.newContext({ viewport: { width, height: width < 768 ? 800 : 900 }, deviceScaleFactor: scale, colorScheme: theme, reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto(pathToFileURL(`${protoDir}${name}.html`).href, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const path = `${outDir}${name}--${theme}--${width}.png`;
  await page.screenshot({ path, fullPage: true });
  await context.close();
  return { name, theme, width, overflow };
};

const main = async () => {
  await mkdir(outDir, { recursive: true });
  const browser = await playwright[browserName].launch();
  const jobs = (await names()).flatMap((name) => themes.flatMap((theme) => selectedWidths.map((width) => ({ name, theme, width }))));
  const shoot = capture(browser);
  const results = await jobs.reduce(async (accP, job) => [...(await accP), await shoot(job)], Promise.resolve([]));
  await browser.close();
  results.filter((r) => r.overflow > 0).forEach((r) => console.log(`OVERFLOW ${r.name} ${r.theme} ${r.width}px: ${r.overflow}px`));
  console.log(`${results.length} prototype captures in ${outDir}`);
};

await main();
