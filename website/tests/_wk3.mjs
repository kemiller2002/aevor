import { webkit } from 'playwright';
const b = await webkit.launch();
for (const w of [320, 390, 1440]) {
  const ctx = await b.newContext({ javaScriptEnabled: false, viewport: { width: w, height: 900 } }); const p = await ctx.newPage();
  await p.goto(process.argv[2], { waitUntil: 'load' });
  const nav = p.getByRole('navigation', { name: 'Primary', exact: true });
  const t = p.locator('.forma-site-nav__toggle');
  const vis = await t.isVisible();
  if (vis) { if (w < 400) { await t.focus(); await p.keyboard.press('Enter'); } else await t.click(); }
  const s = await p.evaluate(() => { const d = document.querySelector('details'); return { open: d?.open, vis: [...document.querySelectorAll('nav.forma-site-nav a')].map(a => a.checkVisibility()) }; });
  console.log(w, 'toggle', vis, JSON.stringify(s), 'roleLinks', await nav.getByRole('link').count());
  await ctx.close();
}
await b.close();
