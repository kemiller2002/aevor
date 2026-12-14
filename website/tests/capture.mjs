// Quick captures of chosen routes for review. Usage: node capture.mjs <label> <route...>  env WIDTHS THEMES
import { mkdir } from "node:fs/promises";
import * as playwright from "playwright";
import { pageUrl, routeName, startServer } from "./site.mjs";
const [label, ...routes] = process.argv.slice(2);
const widths = (process.env.WIDTHS ?? "390,1440").split(",").map(Number);
const themes = (process.env.THEMES ?? "dark").split(",");
const out = `${new URL("./results/captures/", import.meta.url).pathname}${label}/`;
await mkdir(out, { recursive: true });
const server = await startServer();
const browser = await playwright.chromium.launch();
for (const route of routes.map((r) => (r === "home" ? "" : r))) for (const theme of themes) for (const width of widths) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: theme, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(pageUrl(server.origin, route), { waitUntil: "networkidle" });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  await page.screenshot({ path: `${out}${routeName(route)}--${theme}--${width}.png`, fullPage: true });
  console.log(route, theme, width, "overflow", overflow);
  await ctx.close();
}
await browser.close(); await server.close();
