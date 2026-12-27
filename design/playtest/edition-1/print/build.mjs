// Builds the printable set. Usage: ./build.sh [--paper letter|a4] [--out DIR]
// Rendering is pure (src/render.mjs). Files are read in src/inputs.mjs and written here.
import { mkdirSync, writeFileSync, copyFileSync, rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { loadInputs, printDir, fontDir } from './src/inputs.mjs'
import { renderAll, stylesheet, fontFiles } from './src/render.mjs'

export const { chromium } = createRequire(import.meta.url)('playwright')

export const build = async ({ paper = 'letter', out = join(printDir, 'out'), browser, pdf = true }) => {
  const inputs = loadInputs(paper)
  const pages = renderAll(inputs)
  rmSync(out, { recursive: true, force: true })
  mkdirSync(join(out, 'assets'), { recursive: true })
  writeFileSync(join(out, 'assets/aevor-print.css'), stylesheet(inputs, file => file))
  fontFiles.forEach(f => copyFileSync(join(fontDir, f), join(out, 'assets', f)))
  ;['OFL-cormorant-garamond.txt', 'OFL-source-sans-3.txt'].forEach(f => copyFileSync(join(fontDir, f), join(out, 'assets', f)))
  pages.forEach(p => writeFileSync(join(out, `${p.file}.html`), p.html))
  if (pdf) await Promise.all(pages.map(async p => {
    const tab = await browser.newPage()
    await tab.goto(pathToFileURL(join(out, `${p.file}.html`)).href)
    // A PDF travels alone, so links to neighboring files keep their words and lose the link.
    await tab.$$eval('a[href]', links => links.filter(a => a.protocol === 'file:' && !a.getAttribute('href').startsWith('#')).forEach(a => a.removeAttribute('href')))
    await tab.evaluate(() => document.fonts.ready)
    await tab.pdf({ path: join(out, `${p.file}.pdf`), preferCSSPageSize: true, printBackground: true, tagged: true, outline: p.kind === 'document' })
    await tab.close()
  }))
  return { out, pages, inputs }
}

const option = (args, name) => { const i = args.indexOf(name); return i === -1 ? undefined : args[i + 1] }
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const args = process.argv.slice(2)
  const out = option(args, '--out')
  const paper = option(args, '--paper') ?? 'letter'
  if (paper === 'a4' && !out) { console.error('Give --out DIR with --paper a4, so the Letter files in print/out are kept.'); process.exit(1) }
  const browser = await chromium.launch()
  try {
    const result = await build({ paper, browser, ...(out ? { out: resolve(out) } : {}) })
    console.log(`Built ${result.pages.length} printables (${paper}) in ${result.out}`)
  } catch (error) { console.error(error.message); process.exitCode = 1 } finally { await browser.close() }
}
