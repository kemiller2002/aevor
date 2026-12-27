// The whole print set as data: inputs in, a list of { file, html, kind, pages } out. No files are touched here.
import { page, join } from './parts.mjs'
import { blankSheets, starter } from './sheets.mjs'
import { decks } from './cards.mjs'
import { documentPage } from './documents.mjs'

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

export const renderAll = inputs => {
  const { folioCss, aevorCss, fonts, pregens, cards, documents, paper = 'letter' } = inputs
  const shared = 'assets/aevor-print.css'
  const embedded = stylesheet(inputs, file => `data:font/woff2;base64,${fonts[file]}`, FONTS.filter(f => f[1] === 'normal'))
  const sheets = [
    ...blankSheets,
    { file: 'ready-made-characters', title: 'Aevor ready-made characters', pages: pregens.characters.length, render: p => join(pregens.characters.map(c => starter(p, c))) },
    ...decks(cards),
  ].map(s => ({ file: s.file, kind: 'sheet', pages: s.pages, landscape: s.file === 'gm-summary',
    html: page({ title: s.title, body: `<main>${s.render(paper)}</main>`, ...(s.embed ? { css: embedded } : { cssHref: shared }) }) }))
  const docs = documents.map(documentPage(documents, paper)).map(d => ({ file: d.file, kind: 'document',
    html: page({ title: d.title, cssHref: shared, cls: d.cls, body: d.body }).replace('</head>', `<style>${d.css}</style>\n</head>`) }))
  return [...sheets, ...docs]
}
