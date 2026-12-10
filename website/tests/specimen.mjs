// Development-only typography specimen (WEB-LAY-TYP-002, DEL-003): injects
// fixtures/typography-specimen.html into a generated page so the candidate
// fonts are reviewed with the real shell, tokens and themes. Writes
// screenshots and the computed type roles to results/specimen/<browser>/.
// Nothing here is part of the deployed site.
// Usage: node specimen.mjs ; env BROWSER, SCALE.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import * as playwright from "playwright";
import { pageUrl, startServer, themes } from "./site.mjs";

const browserName = process.env.BROWSER ?? "chromium";
const scale = Number(process.env.SCALE ?? 1);
const outDir = fileURLToPath(new URL(`./results/specimen/${browserName}/`, import.meta.url));
const fixture = await readFile(new URL("./fixtures/typography-specimen.html", import.meta.url), "utf8");
const specimenWidths = [320, 390, 1440];

const roleSelectors = {
  brand: ".forma-site-header__name", tagline: ".forma-site-header__tagline", nav: ".forma-site-nav__link",
  eyebrow: "main .forma-eyebrow", h1: "main h1", lead: "main .forma-lead", body: "main p:not([class])",
  control: "main .forma-button", h2: "main h2", h3: "main h3", h4: "main h4", listItem: "main li",
  quotation: "main blockquote p", statement: "main .forma-statement", tableCell: "main td", footerNote: ".forma-site-footer__note",
};

// Runs in the page: what each semantic role actually renders with.
const computeRoles = async (selectors) => {
  await document.fonts.ready;
  return Object.fromEntries(Object.entries(selectors).map(([role, selector]) => {
    const el = document.querySelector(selector);
    if (!el) return [role, null];
    const s = getComputedStyle(el);
    return [role, { family: s.fontFamily, size: s.fontSize, weight: s.fontWeight, lineHeight: s.lineHeight, transform: s.textTransform, numeric: s.fontVariantNumeric }];
  }));
};

const capture = (browser, origin) => async ({ theme, width }) => {
  const context = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: scale, colorScheme: theme, reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto(pageUrl(origin, "about/"), { waitUntil: "networkidle" });
  await page.evaluate((html) => { document.querySelector("main").innerHTML = html; document.title = "Typography specimen (development only)"; }, fixture);
  const roles = await page.evaluate(computeRoles, roleSelectors);
  await page.screenshot({ path: `${outDir}specimen--${theme}--${width}.png`, fullPage: true });
  await context.close();
  return { theme, width, roles };
};

const main = async () => {
  await mkdir(outDir, { recursive: true });
  const server = await startServer();
  const browser = await playwright[browserName].launch();
  const shoot = capture(browser, server.origin);
  const jobs = themes.flatMap((theme) => specimenWidths.map((width) => ({ theme, width })));
  const records = await jobs.reduce(async (accP, job) => [...(await accP), await shoot(job)], Promise.resolve([]));
  await writeFile(`${outDir}roles.json`, JSON.stringify({ browser: browserName, version: browser.version(), records }, null, 2));
  await browser.close();
  await server.close();
  console.log(`${browserName}: ${records.length} specimen captures in ${outDir}`);
};

await main();
