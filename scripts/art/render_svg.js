// Render an SVG file to PNG with the preinstalled Chromium (Playwright).
// Usage: node scripts/art/render_svg.js IN.svg OUT.png WIDTH HEIGHT [SCALE]
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const [input, output, w, h, s] = process.argv.slice(2);
const width = Number(w), height = Number(h), scale = Number(s || 1);

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale });
  const svg = fs.readFileSync(path.resolve(input), 'utf8');
  await page.setContent(
    `<!doctype html><html><body style="margin:0;background:#fff">${svg}</body></html>`,
    { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: output, clip: { x: 0, y: 0, width, height }, omitBackground: false });
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
