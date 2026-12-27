// Checks the printable set. Run: ./build.sh test
// Builds a fresh Letter set and a fresh A4 set in a temporary directory, measures both in Chromium,
// and compares the Letter pages with the ones committed in print/out.
import { readFileSync, existsSync, mkdtempSync, rmSync, statSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build, chromium } from './build.mjs'
import { printDir } from './src/inputs.mjs'
import { markdown } from './src/markdown.mjs'
import { linker } from './src/documents.mjs'

const MIN_PT = 8.5
const temp = mkdtempSync(join(tmpdir(), 'aevor-print-'))
const squash = text => text.normalize('NFKC').replace(/[\s\u00ad]+/g, '')
const pdfText = (path, page) => execFileSync('pdftotext', [...(page ? ['-f', page, '-l', page] : []), '-layout', path, '-'].map(String), { encoding: 'utf8' })
const pdfRaw = (path, page) => execFileSync('pdftotext', [...(page ? ['-f', page, '-l', page] : []), '-raw', path, '-'].map(String), { encoding: 'utf8' })
const pdfInfo = path => { const t = execFileSync('pdfinfo', [path], { encoding: 'utf8' }); return { pages: +/Pages:\s+(\d+)/.exec(t)[1], width: +/Page size:\s+([\d.]+)/.exec(t)[1], tagged: /Tagged:\s+yes/.test(t), title: /Title:\s+(.*)/.exec(t)?.[1] } }

// Runs inside the page: returns a list of problems.
const measure = ({ minPt, kind }) => {
  const problems = []
  const say = (what, el) => problems.push(`${what}: "${(el.textContent || el.getAttribute?.('aria-label') || el.id || '').trim().slice(0, 50)}"`)
  const hidden = el => el.closest('.sr')
  const eps = 0.75
  const inside = (r, box) => r.left >= box.left - eps && r.right <= box.right + eps && r.top >= box.top - eps && r.bottom <= box.bottom + eps
  // Font files report tall line boxes, so text is measured as the band the letters fill: 0.9 of the type size.
  const walker = root => { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), all = []; while (w.nextNode()) if (w.currentNode.data.trim() && !hidden(w.currentNode.parentElement)) all.push(w.currentNode); return all }
  const rects = node => { const r = document.createRange(); r.selectNodeContents(node); const half = parseFloat(getComputedStyle(node.parentElement).fontSize) * 0.45; return [...r.getClientRects()].filter(b => b.width > 0).map(b => ({ left: b.left, right: b.right, top: (b.top + b.bottom) / 2 - half, bottom: (b.top + b.bottom) / 2 + half })) }
  const content = el => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return { left: r.left + parseFloat(s.paddingLeft), right: r.right - parseFloat(s.paddingRight), top: r.top + parseFloat(s.paddingTop), bottom: r.bottom - parseFloat(s.paddingBottom) } }

  walker(document.body).filter(n => !['STYLE', 'SCRIPT', 'TITLE'].includes(n.parentElement.tagName)).forEach(n => {
    const pt = parseFloat(getComputedStyle(n.parentElement).fontSize) * 0.75
    if (pt < minPt - 0.01) say(`text at ${pt.toFixed(1)}pt`, n.parentElement)
  })
  if (kind === 'sheet') {
    document.querySelectorAll('ef-print-bounded-sheet').forEach(sheet => {
      const box = content(sheet)
      const body = sheet.querySelector('[data-sheet-body]').getBoundingClientRect()
      walker(sheet).forEach(n => rects(n).forEach(r => { if (!inside(r, box)) say('text leaves the page margin', n.parentElement) }))
      sheet.querySelectorAll('[data-sheet-body] :is(p, li, dd, span, label, input, textarea, h2, td, th)').forEach(el => {
        if (!hidden(el) && el.getBoundingClientRect().width > 0 && !inside(el.getBoundingClientRect(), body)) say('runs past the body of the page', el)
      })
      if (sheet.getBoundingClientRect().width - (parseFloat(getComputedStyle(sheet).paddingLeft) * 2) > 0 && !sheet.classList.contains('landscape')) {
        const wide = Math.max(...[...sheet.querySelectorAll('[data-box]')].map(b => b.getBoundingClientRect().right)) - Math.min(...[...sheet.querySelectorAll('[data-box]')].map(b => b.getBoundingClientRect().left))
        if (wide > (210 - 10) / 25.4 * 96) say('too wide for A4 at actual size', sheet)
      }
    })
    document.querySelectorAll('[data-box]').forEach(box => {
      const r = box.getBoundingClientRect()
      if (box.scrollWidth > box.clientWidth + 1 || [...box.querySelectorAll('*')].some(c => !hidden(c) && getComputedStyle(c).display !== 'inline' && c.getBoundingClientRect().height > 0 && !inside(c.getBoundingClientRect(), r))) say('contents are bigger than the box', box)
      walker(box).forEach(n => rects(n).forEach(t => { if (!inside(t, r)) say('text leaves its box', n.parentElement) }))
      const parts = [...box.children].map(c => c.getBoundingClientRect()).filter(c => c.height > 1)
      parts.slice(1).forEach((c, i) => { if (box.matches('.card') && c.top < parts[i].bottom - 1) say('parts of a card overlap', box) })
    })
    const boxes = [...document.querySelectorAll('[data-box]')].map(el => [el, el.getBoundingClientRect()])
    boxes.forEach(([a, r], i) => boxes.slice(i + 1).forEach(([b, q]) => {
      if (!a.contains(b) && r.left < q.right - 1 && q.left < r.right - 1 && r.top < q.bottom - 1 && q.top < r.bottom - 1) say('two boxes overlap', a)
    }))
    // Reading order: neighbors in the source go down the page or across it, never back up the same column.
    boxes.forEach(([el, r]) => { const next = el.nextElementSibling; if (next?.matches('[data-box]')) { const q = next.getBoundingClientRect(); if (q.top < r.top - 1 && q.left < r.right - 1) say('source order goes back up the page', next) } })
  } else {
    document.querySelectorAll('table, pre, p, li').forEach(el => { if (el.getBoundingClientRect().right > document.documentElement.clientWidth + 1) say('wider than the page', el) })
  }
  const levels = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h => +h.tagName[1])
  if (levels[0] !== 1) problems.push('the first heading is not a level 1 heading')
  levels.slice(1).forEach((l, i) => { if (l > levels[i] + 1) problems.push(`heading level jumps from ${levels[i]} to ${l}`) })
  if (document.documentElement.lang !== 'en') problems.push('lang is not en')
  if (!document.title.startsWith('Aevor')) problems.push('no title')
  if (!document.querySelector('main')) problems.push('no main landmark')
  if (document.querySelector('script')) problems.push('contains JavaScript')
  const ids = [...document.querySelectorAll('[id]')].map(e => e.id)
  ids.filter((id, i) => ids.indexOf(id) !== i).forEach(id => problems.push(`id used twice: ${id}`))
  document.querySelectorAll('input, textarea').forEach(f => { if (!f.getAttribute('aria-label')?.trim() && ![...(f.labels ?? [])].some(l => l.textContent.trim())) problems.push(`field without a label: ${f.id}`) })
  document.querySelectorAll('[aria-labelledby]').forEach(el => { if (!document.getElementById(el.getAttribute('aria-labelledby'))) problems.push(`missing label target: ${el.getAttribute('aria-labelledby')}`) })
  return [...new Set(problems)]
}

const strings = value => typeof value === 'string' ? [value] : Array.isArray(value) ? value.flatMap(strings) : value && typeof value === 'object' ? Object.values(value).flatMap(strings) : []
const printedFields = c => [c.name, c.sentence, c.about, c.role, c.best, c.capable, c.possession, c.access, c.helper, c.owes, c.trust, c.want, c.hard_to_leave, c.tonight, c.try,
  c.working && [c.working.name, c.working.does, c.working.where_when, c.working.needs.slice(1)]].flatMap(strings)

const main = async () => {
  const browser = await chromium.launch()
  const results = []
  const check = (name, problems) => results.push({ name, problems })
  try {
    const [letter, a4] = await Promise.all([
      build({ paper: 'letter', out: join(temp, 'letter'), browser }), build({ paper: 'a4', out: join(temp, 'a4'), browser })])
    const at = (set, file) => join(set.out, file)
    const measureAll = async (set, paper) => (await Promise.all(set.pages.map(async p => {
      const size = paper === 'a4' ? { width: 794, height: 1123 } : { width: 816, height: 1056 }
      // Documents have page margins of 0.75 inch, so measure them at the width of the printed text.
      const width = p.kind === 'document' ? size.width - 144 : p.landscape ? size.height : size.width
      const tab = await browser.newPage({ viewport: { width, height: size.height } })
      await tab.emulateMedia({ media: 'print' })
      await tab.goto(pathToFileURL(at(set, `${p.file}.html`)).href)
      await tab.evaluate(() => document.fonts.ready)
      const found = await tab.evaluate(measure, { minPt: MIN_PT, kind: p.kind })
      await tab.close()
      return found.map(f => `${p.file}: ${f}`)
    }))).flat()
    check('Letter: nothing overflows, text is at least 8.5pt, headings, order and labels are sound', await measureAll(letter, 'letter'))
    check('A4: the same checks on A4 paper', await measureAll(a4, 'a4'))

    const counts = set => set.pages.flatMap(p => {
      const info = pdfInfo(at(set, `${p.file}.pdf`))
      return [
        ...(p.pages && info.pages !== p.pages ? [`${p.file}: ${info.pages} pages, expected ${p.pages}`] : []),
        ...(info.tagged ? [] : [`${p.file}: PDF is not tagged`]),
        ...(info.title?.startsWith('Aevor') ? [] : [`${p.file}: PDF has no title`]),
        ...(statSync(at(set, `${p.file}.pdf`)).size < 1_000_000 ? [] : [`${p.file}: PDF is over 1 MB`]),
      ]
    })
    check('PDF page counts, titles, tags and sizes', [...counts(letter), ...counts(a4)])

    const committed = join(printDir, 'out')
    check('print/out is up to date with its sources', letter.pages.flatMap(p => {
      const path = join(committed, `${p.file}.html`)
      return !existsSync(path) || !existsSync(join(committed, `${p.file}.pdf`)) ? [`${p.file} is missing. Run ./build.sh`]
        : readFileSync(path, 'utf8') !== p.html ? [`${p.file} is out of date. Run ./build.sh`]
        : pdfInfo(join(committed, `${p.file}.pdf`)).pages !== pdfInfo(at(letter, `${p.file}.pdf`)).pages ? [`${p.file}.pdf is out of date. Run ./build.sh`] : []
    }))

    const { cards, pregens } = letter.inputs
    const deck = (file, list, texts) => {
      const text = squash(pdfRaw(at(letter, `${file}.pdf`)))
      return list.flatMap(c => texts(c).filter(t => !text.includes(squash(t))).map(t => `${file} ${c.id}: "${t}" is not in the PDF`))
    }
    check('every card text is in the PDF', [
      ...(cards.world.length === 24 && cards.agency.length === 36 ? [] : ['the decks are not 24 and 36 cards']),
      ...deck('world-cards', cards.world, c => [c.name, c.everyone, ...c.draw.map(v => `${v}: ${cards.verbs[v]}`), `Notice: ${c.notice}`, `Later: ${c.later}`]),
      ...deck('agency-cards', cards.agency, c => [c.name, c.when, `For: ${c.for}`, c.text]),
    ])
    check('each ready-made character page matches pregens.json', pregens.characters.flatMap((c, i) => {
      const text = squash(pdfRaw(at(letter, 'ready-made-characters.pdf'), i + 1))
      return printedFields(c).filter(t => !text.includes(squash(t))).map(t => `${c.name}: "${t}" is not on page ${i + 1}`)
    }))

    const tab = await browser.newPage()
    await tab.goto(pathToFileURL(at(letter, 'starter-sheet.html')).href)
    await tab.getByLabel('Name', { exact: true }).fill('Ida Testwell')
    await tab.getByLabel('The one thing I am best at').fill('Shooting')
    await tab.getByLabel('Resolve point 1 of 3').check()
    await tab.getByRole('textbox', { name: 'Names, clues and promises' }).fill('The clerk lied.\nAsk him why.')
    await tab.pdf({ path: join(temp, 'typed.pdf'), preferCSSPageSize: true })
    const typed = squash(pdfText(join(temp, 'typed.pdf')))
    check('the starter sheet can be filled in on a screen and printed on one page', [
      ...['Ida Testwell', 'Shooting', 'The clerk lied.'].filter(t => !typed.includes(squash(t))).map(t => `"${t}" did not print`),
      ...(pdfInfo(join(temp, 'typed.pdf')).pages === 1 ? [] : ['more than one page'])])
    await Promise.all(['starter-sheet', 'campaign-sheet', 'ready-made-characters', 'player-reference', 'world-cards', 'rules'].map(async (file) => {
      const phone = await browser.newPage({ viewport: { width: 360, height: 740 } })
      await phone.goto(pathToFileURL(at(letter, `${file}.html`)).href)
      const wide = await phone.evaluate(() => document.documentElement.scrollWidth)
      const overlaps = await phone.evaluate(() => {
        const boxes = [...document.querySelectorAll('[data-box]')].map(el => [el, el.getBoundingClientRect()])
        return boxes.flatMap(([a, r], i) => boxes.slice(i + 1).filter(([b, q]) => !a.contains(b) && r.left < q.right - 1 && q.left < r.right - 1 && r.top < q.bottom - 1 && q.top < r.bottom - 1).map(([b]) => `${a.textContent.trim().slice(0, 30)} overlaps ${b.textContent.trim().slice(0, 30)}`))
      })
      check(`${file} fits a phone screen: no sideways scrolling, no overlaps`, [...(wide > 361 ? [`${wide}px wide`] : []), ...overlaps])
    }))

    const cases = [
      ['# A & <b>', '<h1 id="a--b">A &amp; &lt;b&gt;</h1>'],
      ['**a** *b* `<c>`', '<p><strong>a</strong> <em>b</em> <code>&lt;c&gt;</code></p>'],
      ['- a\n  - b\n- c', '<ul><li>a<ul><li>b</li></ul></li><li>c</li></ul>'],
      ['3. x\n4. y', '<ol start="3"><li>x</li><li>y</li></ol>'],
      ['> a\n> b', '<ef-print-callout variant="plain"><blockquote><p>a\nb</p></blockquote></ef-print-callout>'],
      ['| a | b |\n|---|--:|\n| 1 | 2 |', '<ef-print-table><table data-columns="2" class="short"><thead><tr><th scope="col">a</th><th scope="col" style="text-align:end">b</th></tr></thead><tbody><tr><td>1</td><td style="text-align:end">2</td></tr></tbody></table></ef-print-table>'],
      ['a\n\n---\n\n```\n<x>\n```', '<p>a</p><hr><ef-print-code><pre><code>&lt;x&gt;</code></pre></ef-print-code>'],
      ['[r](../rules/rules.md#s) [n](../no.md) [w](https://e.org)', '<p><a href="rules.html#s">r</a> n <a href="https://e.org">w</a></p>'],
      ['<script>alert(1)</script>', '<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>'],
    ]
    const link = linker([{ source: 'rules/rules.md', out: 'rules' }], 'gm/x.md')
    check('the Markdown renderer', cases.flatMap(([source, want]) => { const got = markdown(source, link); return got === want ? [] : [`${JSON.stringify(source)}\n      gave ${got}\n      not  ${want}`] }))
    check('no Markdown marks are left in the documents', letter.pages.filter(p => p.kind === 'document').flatMap(p => {
      const words = p.html.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<pre>[\s\S]*?<\/pre>|<code>[\s\S]*?<\/code>/g, '').replace(/<[^>]+>/g, '')
      return [...words.matchAll(/.{0,20}(\*\*|\]\(|^#{1,6} ).{0,20}/gm)].map(m => `${p.file}: ${m[0]}`)
    }))
  } finally { await browser.close(); rmSync(temp, { recursive: true, force: true }) }
  results.forEach(({ name, problems }) => { console.log(problems.length ? 'FAIL' : 'PASS', name); problems.slice(0, 20).forEach(p => console.log('    ', p)) })
  process.exitCode = results.some(r => r.problems.length) ? 1 : 0
}
main().catch(error => { console.error(error.message); process.exitCode = 1; rmSync(temp, { recursive: true, force: true }) })
