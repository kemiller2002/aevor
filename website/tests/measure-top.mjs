// Measures the masthead and local-navigation footprint and where the page
// title and lead fall, for PX01 (WEB-PX-LAY-003, WEB-FC-018).
// Usage: node measure-top.mjs [label] ; env BROWSER. Writes results/top-<label>-<browser>.json.
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import * as playwright from "playwright";
import { discoverRoutes, pageUrl, startServer } from "./site.mjs";

const label = process.argv[2] ?? "current";
const browserName = process.env.BROWSER ?? "chromium";
const sizes = [[390, 844], [375, 667], [320, 640], [768, 1024], [1440, 900]];

const measure = (page) =>
  page.evaluate(() => {
    const bottom = (selector) => { const el = document.querySelector(selector); return el ? Math.round(el.getBoundingClientRect().bottom + scrollY) : null; };
    const top = (selector) => { const el = document.querySelector(selector); return el ? Math.round(el.getBoundingClientRect().top + scrollY) : null; };
    const lead = document.querySelector("main h1 ~ .forma-lead, main h1 + p");
    return {
      header: bottom(".forma-site-header"),
      localNav: bottom("main .forma-doc__nav"),
      h1Top: top("main h1"),
      leadBottom: lead ? Math.round(lead.getBoundingClientRect().bottom + scrollY) : null,
      viewport: innerHeight,
    };
  });

const main = async () => {
  const server = await startServer();
  const browser = await playwright[browserName].launch();
  const routes = await discoverRoutes();
  const rows = [];
  for (const [width, height] of sizes)
    for (const route of routes) {
      const context = await browser.newContext({ viewport: { width, height } });
      const page = await context.newPage();
      await page.goto(pageUrl(server.origin, route), { waitUntil: "networkidle" });
      rows.push({ route: route || "home", width, height, ...(await measure(page)) });
      await context.close();
    }
  await browser.close(); await server.close();
  const dir = fileURLToPath(new URL("./results/", import.meta.url));
  await mkdir(dir, { recursive: true });
  await writeFile(`${dir}top-${label}-${browserName}.json`, JSON.stringify(rows, null, 2));
  console.table(rows.filter((r) => r.width === 390 || r.width === 1440));
};
await main();
