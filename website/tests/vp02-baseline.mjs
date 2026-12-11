// VP02 baseline: captures the live Aevor site and Echelon comparison sites. Usage: node vp02-baseline.mjs <outdir>
import { chromium } from 'playwright';
const [out] = process.argv.slice(2);
const targets = [
  ['aevor-live', 'https://aevor.kevinmmiller.us/'],
  ['echelon-limen', 'https://limen.echelonfoundry.com/'],
  ['echelon-forma', 'https://forma.echelonfoundry.com/'],
  ['echelon-foundry', 'https://echelonfoundry.com/'],
];
const viewports = [[1536, 1024], [390, 844]];
const themes = ['dark', 'light'];
const jobs = targets.flatMap(([name, url]) => viewports.flatMap(([w, h]) => themes.map(t => ({ name, url, w, h, t }))));
const browser = await chromium.launch();
const shot = async ({ name, url, w, h, t }) => {
  const page = await browser.newPage({ viewport: { width: w, height: h }, colorScheme: t, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.screenshot({ path: `${out}/${name}--${t}--${w}x${h}.png` });
  const masthead = await page.evaluate(() => { const e = document.querySelector('header'); return e ? Math.round(e.getBoundingClientRect().height) : null; });
  await page.close();
  return `${name} ${t} ${w}x${h} header=${masthead}`;
};
for (const j of jobs) console.log(await shot(j));
console.log('captured', new Date().toISOString(), 'chromium', browser.version());
await browser.close();
