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
import { figures } from './src/maps.mjs'
import { minutes, plan, totals } from './src/guide.mjs'

const MIN_PT = 8.5
const LARGE_PT = 18
const temp = mkdtempSync(join(tmpdir(), 'aevor-print-'))
const squash = text => text.normalize('NFKC').replace(/[\s\u00ad]+/g, '')
const pdfText = (path, page) => execFileSync('pdftotext', [...(page ? ['-f', page, '-l', page] : []), '-layout', path, '-'].map(String), { encoding: 'utf8' })
const pdfRaw = (path, page) => execFileSync('pdftotext', [...(page ? ['-f', page, '-l', page] : []), '-raw', path, '-'].map(String), { encoding: 'utf8' })
const pdfInfo = path => { const t = execFileSync('pdfinfo', [path], { encoding: 'utf8' }); return { pages: +/Pages:\s+(\d+)/.exec(t)[1], width: +/Page size:\s+([\d.]+)/.exec(t)[1], tagged: /Tagged:\s+yes/.test(t), title: /Title:\s+(.*)/.exec(t)?.[1] } }

// Runs inside the page: returns a list of problems.
const measure = ({ minPt, kind, large }) => {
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
    const drawn = n.parentElement.closest('svg')
    const pt = parseFloat(getComputedStyle(n.parentElement).fontSize) * 0.75 * (drawn ? drawn.getScreenCTM().a : 1)
    if (pt < minPt - 0.01) say(`text at ${pt.toFixed(1)}pt`, n.parentElement)
  })
  // Contrast, worked out the way WCAG does it, and no color at all: what is printed is the same to every eye.
  const rgb = css => { const m = /rgba?\(([^)]+)\)/.exec(css); if (!m) return null; const [r, g, b, a = 1] = m[1].split(/[ ,/]+/).map(Number); return a === 0 ? null : [r, g, b] }
  const light = c => { const [r, g, b] = c.map(v => v / 255).map(v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
  const ratio = (a, b) => { const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05) }
  const behind = el => !el ? [255, 255, 255] : rgb(getComputedStyle(el).backgroundColor) ?? behind(el.parentElement)
  walker(document.body).filter(n => !n.parentElement.closest('svg, style')).forEach(n => {
    const r = ratio(rgb(getComputedStyle(n.parentElement).color), behind(n.parentElement))
    if (r < 7) say(`text contrast ${r.toFixed(1)} to 1`, n.parentElement)
  })
  document.querySelectorAll('body *').forEach(el => {
    const s = getComputedStyle(el)
    const edges = ['Top', 'Right', 'Bottom', 'Left'].filter(k => parseFloat(s[`border${k}Width`]) > 0 && s[`border${k}Style`] !== 'none').map(k => s[`border${k}Color`])
    ;[s.color, s.backgroundColor, ...edges, ...(el.closest('svg') ? [s.fill, s.stroke] : [])].map(rgb).filter(Boolean).forEach(c => { if (new Set(c).size > 1) say(`a color that isn't gray: ${c}`, el) })
    edges.map(rgb).filter(Boolean).forEach(c => { if (ratio(c, behind(el.parentElement)) < 3) say(`line contrast under 3 to 1`, el) })
  })
  // Labels in a drawing stay inside it and off each other.
  document.querySelectorAll('svg').forEach(svg => {
    const all = [...svg.querySelectorAll('text')].map(t => [t, t.getBoundingClientRect()]).map(([t, r]) => [t, { left: r.left, right: r.right, top: r.top + r.height * .2, bottom: r.bottom - r.height * .2 }])
    all.forEach(([t, r], i) => {
      if (!inside(r, svg.getBoundingClientRect())) say('a label leaves its drawing', t)
      all.slice(i + 1).forEach(([u, q]) => { if (r.left < q.right && q.left < r.right && r.top < q.bottom && q.top < r.bottom) say(`a label touches "${u.textContent}"`, t) })
    })
    if (!svg.closest('[aria-hidden=true]') && !svg.getAttribute('aria-label')) say('a drawing without alt text', svg)
  })
  if (large) document.querySelectorAll('main *').forEach(el => { if (!el.matches('.sr, :has(> .sr, > * > .sr, > * > * > .sr)') && el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0 && getComputedStyle(el).display !== 'inline') say('large print is wider than its box', el) })
  if (kind === 'sheet') {
    document.querySelectorAll('ef-print-bounded-sheet').forEach(sheet => {
      const box = content(sheet)
      const body = sheet.querySelector('[data-sheet-body]').getBoundingClientRect()
      walker(sheet).forEach(n => rects(n).forEach(r => { if (!inside(r, box)) say('text leaves the page margin', n.parentElement) }))
      sheet.querySelectorAll('[data-sheet-body] :is(p, li, dd, span, label, input, textarea, h2, td, th, svg)').forEach(el => {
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
    document.querySelectorAll('.card:not(.back)').forEach(card => { const box = content(card); if (card.currentCSSZoom === 1 && card.lastElementChild.getBoundingClientRect().bottom > box.bottom + eps) say('a card runs into its margin', card) })
    document.querySelectorAll('.everyone p').forEach(el => { if (parseFloat(getComputedStyle(el).fontSize) * .75 < 13.99) say('the line read across the table is under 14pt', el) })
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
      const width = p.kind === 'document' ? size.width - (p.large ? 125 : 144) : p.landscape ? size.height : size.width
      const tab = await browser.newPage({ viewport: { width, height: size.height } })
      await tab.emulateMedia({ media: 'print' })
      await tab.goto(pathToFileURL(at(set, `${p.file}.html`)).href)
      await tab.evaluate(() => document.fonts.ready)
      const found = await tab.evaluate(measure, { minPt: p.large && p.kind === 'document' ? LARGE_PT : MIN_PT, kind: p.kind, large: p.large })
      await tab.close()
      return found.map(f => `${p.file}: ${f}`)
    }))).flat()
    check('Letter: nothing overflows, text is at least 8.5pt (18pt in large print), contrast is at least 7 to 1 for text and 3 to 1 for lines, no color, headings, order, alt text and labels are sound', await measureAll(letter, 'letter'))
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

    // The PDF is checked too, because Chromium leaves some things out that a browser shows.
    const words = text => text.normalize('NFKC').replace(/[\u00ad\u200b]/g, '').match(/[\p{L}\p{N}]+/gu) ?? []
    const tally = list => list.reduce((m, w) => m.set(w, (m.get(w) ?? 0) + 1), new Map())
    const visible = html => html.replace(/<style[\s\S]*?<\/style>|<title>[\s\S]*?<\/title>|<span class="sr">[\s\S]*?<\/span>|<(span|label)[^>]*class="[^"]*\bsr\b[^"]*"[^>]*>[\s\S]*?<\/\1>/g, ' ')
      .replace(/<\/?(?:b|strong|em|a|code)\b[^>]*>/g, '').replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
    const missing = set => p => {
      const text = pdfRaw(at(set, `${p.file}.pdf`)).toLowerCase()
      const printed = tally(words(text))
      // pdftotext sometimes runs two lines together, so a word also counts when it is found inside a longer one.
      const joined = squash(text)
      return [...tally(words(visible(p.html).toLowerCase()))].filter(([w, n]) => (printed.get(w) ?? 0) < n && joined.split(w).length - 1 < n).map(([w]) => `${p.file}: "${w}" is missing or cut off`)
    }
    check('every word on every page reaches the PDF, on Letter and A4', [letter, a4].flatMap(set => set.pages.flatMap(missing(set))))
    const pdfHeadings = path => [...execFileSync('pdfinfo', ['-struct', path], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1e8 }).matchAll(/^\s*H([1-6])\b/gm)].map(m => m[1]).join('')
    check('PDF headings match the page, in order, and start at level 1', letter.pages.flatMap(p => {
      const want = [...p.html.matchAll(/<h([1-6])[\s>]/g)].map(m => m[1]).join(''), got = pdfHeadings(at(letter, `${p.file}.pdf`))
      return got === want && got.startsWith('1') ? [] : [`${p.file}: page has ${want}, PDF has ${got}`]
    }))
    check('PDFs say they are in English', letter.pages.filter(p => !/\/Lang\s*\(en\)/.test(readFileSync(at(letter, `${p.file}.pdf`), 'latin1'))).map(p => p.file))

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

    // Turning a sheet over on its long edge swaps left and right. Every back must then sit on its own front.
    const flips = async (set, file, sheetWidth) => {
      const deck = await browser.newPage({ viewport: { width: sheetWidth, height: 1000 } })
      await deck.emulateMedia({ media: 'print' })
      await deck.goto(pathToFileURL(at(set, `${file}.html`)).href)
      const found = await deck.evaluate(() => {
        const spots = (s, what) => { const o = s.getBoundingClientRect(); return [...s.querySelectorAll(what)].map(c => { const r = c.getBoundingClientRect(); return { left: r.left - o.left, right: o.right - r.right, top: r.top - o.top, w: r.width, h: r.height } }) }
        const sheets = [...document.querySelectorAll('ef-print-bounded-sheet')]
        const near = (a, b) => Math.abs(a - b) < 0.5
        return sheets.flatMap((front, i) => {
          if (i % 2) return []
          const back = sheets[i + 1]
          return ['.card', '.cross'].flatMap(what => {
            const [f, b] = [spots(front, what), spots(back, what)]
            return f.length !== b.length || !f.length ? [`sheet ${i / 2 + 1}: ${f.length} fronts, ${b.length} backs`]
              : f.filter((x, n) => !b.some((y, m) => (what === '.cross' || m === n) && near(x.left, y.right) && near(x.top, y.top) && near(x.w, y.w) && near(x.h, y.h))).map(() => `sheet ${i / 2 + 1}: a ${what} doesn't line up when the paper is turned over`)
          }).concat(back.querySelectorAll('.card.back').length === back.querySelectorAll('.card').length && !front.querySelector('.back') ? [] : [`sheet ${i / 2 + 1}: fronts and backs are mixed up`])
            // The art stays a quarter of an inch from the cut on every side, so a small shift doesn't show.
            .concat([...back.querySelectorAll('.back')].some(c => { const o = c.getBoundingClientRect(); return [...c.querySelectorAll('svg *')].filter(x => x.tagName !== 'g').some(x => { const r = x.getBoundingClientRect(); return r.width + r.height > 0 && (r.left - o.left < 24 || o.right - r.right < 24 || r.top - o.top < 24 || o.bottom - r.bottom < 24) }) }) ? [`sheet ${i / 2 + 1}: art is too close to the cut`] : [])
        })
      })
      await deck.close()
      return found.map(f => `${file}: ${f}`)
    }
    check('card backs line up with their fronts after a long-edge flip, on Letter and A4', (await Promise.all([[letter, 816], [a4, 794]].flatMap(([set, w]) => ['world-cards-double-sided', 'agency-cards-double-sided'].map(f => flips(set, f, w))))).flat())

    const typedMap = source => /```\n([\s\S]*?)```/.exec(letter.inputs.documents.find(d => d.source === source).text)[1].toLowerCase()
    const labels = html => words([...html.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(m => m[1]).join(' ').toLowerCase())
    const [player, gm] = ['player', 'gm'].map(k => figures[`warehouse-map-${k}`])
    const [playerTyped, gmTyped] = ['handouts', 'gm'].map(k => words(typedMap(`adventure/warehouse-${k}.md`)))
    check('the player map has the words of Handout E and no others, and the GM map has everything in the adventure’s map', [
      ...playerTyped.filter(w => !labels(player).includes(w)).map(w => `player map lacks "${w}"`),
      ...labels(player).filter(w => !playerTyped.includes(w)).map(w => `player map adds "${w}"`),
      ...[...player.toLowerCase().matchAll(/side door|lever|guide|chain|belt|straw|stairs\b|power|ledger|dispatch|winch|echo|second|tomas|walter|lane/g)].map(m => `player map gives away "${m[0]}"`),
      ...gmTyped.filter(w => !['a', 'the', 'on', 'of', 'by'].includes(w) && !words(gm.replace(/<[^>]+>/g, ' ').toLowerCase()).includes(w)).filter(w => !{ neighboring: 'next', corner: 'fire', building: 'side', path: 'side', down: 'side', coats: 'coat' }[w]).map(w => `GM map lacks "${w}"`),
    ])

    const formPages = ['questionnaire', 'observation-guide'].map(f => letter.pages.find(p => p.file === f))
    check('every numbered question on the forms has lines to write on', [
      ...formPages.flatMap(p => [...p.html.matchAll(/<ol[\s\S]*?<\/ol>/g)].flatMap(m => m[0].split('</li>').slice(0, -1)).filter(li => (li.split('class="lines"')[1] ?? '').split('<span></span>').length < 3).map(li => `${p.file}: ${li.replace(/<[^>]+>/g, '').slice(0, 50)}`)),
      ...formPages.filter(p => /_{3,}/.test(p.html)).map(p => `${p.file}: underscores are left in the page`),
      ...(formPages[0].html.split('class="scale"').length - 1 === 10 ? [] : ['the questionnaire should have ten rows of numbers to circle']),
      ...(formPages[1].html.split('class="blank-row"').length - 1 >= 8 ? [] : ['the note sheet should have at least 8 empty rows'])])

    const counted = Object.fromEntries(letter.pages.map(p => [p.file, pdfInfo(at(letter, `${p.file}.pdf`)).pages]))
    const single = ['warehouse-reference', 'campaign-section-3-reference', 'warehouse-player', 'player-reference', 'gm-summary']
    check('pages meant to stay on one sheet do, on Letter and A4', [[letter, 'Letter'], [a4, 'A4']].flatMap(([set, paper]) =>
      single.map(f => [f, pdfInfo(at(set, `${f}.pdf`)).pages]).filter(([, n]) => n !== 1).map(([f, n]) => `${f} takes ${n} pages on ${paper}`)))
    const guidePage = letter.pages.find(p => p.file === 'print-this')
    const evening = n => n * (1 + counted['player-reference'] + counted['warehouse-player']) + ['world-cards', 'agency-cards', 'warehouse-handouts', 'warehouse-gm', 'warehouse-reference', 'gm-summary', 'rules', 'gm-rules'].reduce((s, f) => s + counted[f], 0)
    const plans = plan(letter.inputs.kits, letter.facts)
    check('the What to print page agrees with the PDFs', [
      ...[3, 4, 5, 6].flatMap(n => totals(plans, n).sides === evening(n) && guidePage.html.includes(`<td>${evening(n)}</td>`) ? [] : [`${n} players: expected ${evening(n)} pages`]),
      ...[...guidePage.html.matchAll(/href="([\w-]+)\.pdf"/g)].filter(m => !counted[m[1]]).map(m => `links to ${m[1]}.pdf, which isn't printed`),
      ...plans.flatMap(k => k.items).filter(i => /^(world|agency)-cards(-large)?$|handouts/.test(i.file) && i.sheets !== i.sides).map(i => `${i.title}: cut-outs must be on one side`),
      ...plans.flatMap(k => k.items).filter(i => (i.from ?? 1) + i.sides - 1 > counted[i.file]).map(i => `${i.title}: more pages than the file has`),
      ...pregens.characters.filter(c => !new RegExp(`${c.name} \\d+ to \\d+`).test(guidePage.html)).map(c => `no page numbers for ${c.name} in large print`),
      ...pregens.characters.filter((c, i) => !guidePage.html.includes(`${c.name} ${i + 1}${i === 11 ? '.' : ','}`)).map(c => `no page number for ${c.name}`),
      ...(minutes(75) === 25 && guidePage.html.includes('Allow about') ? [] : ['the cutting time is wrong'])])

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
    await Promise.all(['starter-sheet', 'campaign-sheet', 'ready-made-characters', 'player-reference', 'world-cards', 'rules', 'starter-sheet-large', 'player-reference-large', 'rules-large', 'world-cards-large', 'warehouse-map-player', 'warehouse-map-gm', 'questionnaire', 'print-this'].map(async (file) => {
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
      ['**Code:** ________ ☐ yes', '<p><strong>Code:</strong> <span class="blank" role="img" aria-label="Line to write on" style="--marks:8"></span> <span class="choice"><span class="tick" role="img" aria-label="Tick box"></span>yes</span></p>'],
      ['| | b |\n|---|---|\n| x | 1  2 |', '<ef-print-table><table data-columns="2" class="short"><thead><tr><td></td><th scope="col">b</th></tr></thead><tbody><tr><th scope="row">x</th><td><span class="scale"><span>1</span> <span>2</span></span></td></tr></tbody></table></ef-print-table>'],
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
