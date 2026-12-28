// Builds the printable set. Usage: ./build.sh [--paper letter|a4] [--out DIR]
// Rendering is pure (src/render.mjs). Files are read in src/inputs.mjs and written here.
import { mkdirSync, readFileSync, writeFileSync, copyFileSync, rmSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { loadInputs, printDir, fontDir } from './src/inputs.mjs'
import { renderAll, renderGuide, stylesheet, fontFiles } from './src/render.mjs'

export const { chromium } = createRequire(import.meta.url)('playwright')

// What the finished PDFs contain: how many pages, and the page on which each top heading of a form starts.
const run = (tool, ...args) => execFileSync(tool, args, { encoding: 'utf8' })
const heading1 = html => [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map(m => m[1].replace(/<[^>]+>/g, '').trim())
const readPdf = (path, { title, cuts, duplex, html }) => {
  const pages = +/Pages:\s+(\d+)/.exec(run('pdfinfo', path))[1]
  const texts = run('pdftotext', '-layout', path, '-').split('\f')
  const starts = heading1(html).map(h => [h, 1 + texts.findIndex(t => t.split('\n').some(line => line.trim() === h || line.trim().startsWith(`${h}  `)))]).filter(([, n]) => n)
  return { title: title.replace(/^Aevor:? /, '').replace(/^./, c => c.toUpperCase()), pages, cuts, duplex, starts: Object.fromEntries(starts) }
}

// The same page always makes the same file, so git stores only the PDFs that changed. The length stays the same.
const undated = pdf => pdf.replace(/(\/(?:Creation|Mod)Date \(D:)\d{14}/g, (_, start) => start + '20261228000000')

const printer = (browser, out) => async p => {
  const tab = await browser.newPage()
  const path = join(out, `${p.file}.pdf`)
  await tab.goto(pathToFileURL(join(out, `${p.file}.html`)).href)
  // A PDF travels alone, so links to neighboring files keep their words and lose the link.
  await tab.$$eval('a[href]', links => links.filter(a => a.protocol === 'file:' && !a.getAttribute('href').startsWith('#')).forEach(a => a.removeAttribute('href')))
  await tab.evaluate(() => document.fonts.ready)
  await tab.pdf({ path, preferCSSPageSize: true, printBackground: true, tagged: true, outline: p.pages !== 1 })
  await tab.close()
  writeFileSync(path, undated(readFileSync(path, 'latin1')), 'latin1')
  return [p.file, readPdf(path, p)]
}

export const build = async ({ paper = 'letter', out = join(printDir, 'out'), browser }) => {
  const inputs = loadInputs(paper)
  const pages = renderAll(inputs)
  const save = p => writeFileSync(join(out, `${p.file}.html`), p.html)
  const print = printer(browser, out)
  rmSync(out, { recursive: true, force: true })
  mkdirSync(join(out, 'assets'), { recursive: true })
  writeFileSync(join(out, 'assets/aevor-print.css'), stylesheet(inputs, file => file))
  ;[...fontFiles, 'OFL-cormorant-garamond.txt', 'OFL-source-sans-3.txt'].forEach(f => copyFileSync(join(fontDir, f), join(out, 'assets', f)))
  pages.forEach(save)
  const facts = Object.fromEntries(await Promise.all(pages.map(print)))
  const guide = renderGuide(inputs, facts)
  save(guide)
  await print(guide)
  return { out, pages: [...pages, guide], inputs, facts }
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
