// Captures full-page screenshots of every route at every required width in
// both themes. Usage: node screenshots.mjs [label] ; env BROWSER, SCALE, WIDTHS.
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import * as playwright from "playwright";
import { discoverRoutes, pageUrl, routeName, startServer, themes, widths } from "./site.mjs";

const label = process.argv[2] ?? "current";
const browserName = process.env.BROWSER ?? "chromium";
const scale = Number(process.env.SCALE ?? 1);
const selectedWidths = process.env.WIDTHS ? process.env.WIDTHS.split(",").map(Number) : widths;
const outDir = fileURLToPath(new URL(`./results/screenshots/${label}/${browserName}/`, import.meta.url));

const jobs = (routes) =>
  routes.flatMap((route) =>
    themes.flatMap((theme) => selectedWidths.map((width) => ({ route, theme, width }))),
  );

const capture = (browser, origin) => async ({ route, theme, width }) => {
  const context = await browser.newContext({
    viewport: { width, height: width < 768 ? 800 : 900 },
    deviceScaleFactor: scale,
    colorScheme: theme,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.goto(pageUrl(origin, route), { waitUntil: "networkidle" });
  const path = `${outDir}${routeName(route)}--${theme}--${width}.png`;
  await page.screenshot({ path, fullPage: true });
  await context.close();
  return path;
};

const main = async () => {
  await mkdir(outDir, { recursive: true });
  const server = await startServer();
  const browser = await playwright[browserName].launch();
  const routes = await discoverRoutes();
  const shoot = capture(browser, server.origin);
  const paths = await jobs(routes).reduce(async (accP, job) => [...(await accP), await shoot(job)], Promise.resolve([]));
  await browser.close();
  await server.close();
  console.log(`Captured ${paths.length} screenshots (${routes.length} routes) in ${outDir}`);
};

await main();
