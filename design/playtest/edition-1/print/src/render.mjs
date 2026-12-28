// The whole print set as data: inputs in, a list of { file, html, kind, pages } out. No files are touched here.
import { page, join } from './parts.mjs'
import { blankSheets, starter } from './sheets.mjs'
import { decks } from './cards.mjs'
import { maps } from './maps.mjs'
import { guide } from './guide.mjs'
import { documentPage, pageCss, LARGE_MARGIN, withLargePrint } from './documents.mjs'

const NOTICE = '/* Includes the Folio print stylesheet, PolyForm Noncommercial License 1.0.0,\n   https://polyformproject.org/licenses/noncommercial/1.0.0\n   Required Notice: Copyright (c) 2026 Kevin Miller */\n'
const FONTS = [
  ['Cormorant Garamond', 'normal', '300 700', 'cormorant-garamond-latin-wght-normal.woff2'],
  ['Cormorant Garamond', 'italic', '300 700', 'cormorant-garamond-latin-wght-italic.woff2'],
  ['Source Sans 3', 'normal', '200 900', 'source-sans-3-latin-wght-normal.woff2'],
]
export const fontFiles = FONTS.map(f => f[3])
const fontFaces = (list, url) => list.map(([family, style, weight, file]) =>
  `@font-face{font-family:"${family}";font-style:${style};font-weight:${weight};src:url("${url(file)}") format("woff2")}`).join('\n')

export const stylesheet = ({ folioCss, aevorCss }, url, list = FONTS) => `${NOTICE}${folioCss}\n${fontFaces(list, url)}\n${aevorCss}`

const allSheets = (pregens, cards) => [
  ...blankSheets,
  { file: 'ready-made-characters', title: 'Aevor ready-made characters', pages: pregens.characters.length, render: f => join(pregens.characters.map(c => starter(f, c))) },
  ...decks(cards),
  ...maps,
]

// The same regions in large print: they flow down as many pages as they need, so there is no fixed page count.
const largeSheets = (sheets, names) => names.map(name => {
  const s = sheets.find(x => x.file === name)
  if (!s) throw new Error(`print/manifest.json lists "${name}" in largeSheets, but there is no such sheet.`)
  return { ...s, file: `${name}-large`, title: `${s.title}, large print`, pages: undefined, large: true }
})

const withStyle = (html, css) => html.replace('</head>', `<style>${css}</style>\n</head>`)

const renderDocument = (documents, paper) => entry => {
  const d = documentPage(documents, paper)(entry)
  return { file: d.file, kind: 'document', title: d.title, large: d.large, pages: entry.pages, cuts: entry.layout === 'cut' ? 4 * (d.body.split('class="handout"').length - 1) : 0,
    html: withStyle(page({ title: d.title, cssHref: SHARED, cls: d.cls, body: d.body }), d.css) }
}

const SHARED = 'assets/aevor-print.css'

export const renderAll = inputs => {
  const { fonts, pregens, cards, paper = 'letter', largeSheets: names = [] } = inputs
  const documents = withLargePrint(inputs.documents)
  const embedded = stylesheet(inputs, file => `data:font/woff2;base64,${fonts[file]}`, FONTS.filter(f => f[1] === 'normal'))
  const plain = allSheets(pregens, cards)
  const sheets = [...plain, ...largeSheets(plain, names)].map(s => {
    const html = page({ title: s.title, cls: s.large ? 'large' : '', body: `<main>${s.render({ paper, large: !!s.large })}</main>`, ...(s.embed ? { css: embedded } : { cssHref: SHARED }) })
    return { file: s.file, kind: s.large ? 'document' : 'sheet', title: s.title, pages: s.pages, landscape: s.file === 'gm-summary', large: !!s.large, cuts: s.cuts, duplex: s.duplex,
      html: s.large ? withStyle(html, pageCss({ paper, margin: LARGE_MARGIN, foot: s.title.replace(/^Aevor /, '').replace(/^./, c => c.toUpperCase()), large: true })) : html }
  })
  return [...sheets, ...documents.map(renderDocument(documents, paper))]
}

// The last page of the set needs the page counts of all the others. facts: see src/guide.mjs.
export const renderGuide = ({ kits, paper = 'letter' }, facts) =>
  renderDocument([], paper)({ source: 'print-this.md', out: 'print-this', layout: 'list', text: guide(kits, facts) })
