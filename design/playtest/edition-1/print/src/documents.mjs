// Turns the Markdown files named in manifest.json into printable documents.
import { posix } from 'node:path'
import { markdown, titleOf } from './markdown.mjs'
import { figures } from './maps.mjs'
import { e } from './parts.mjs'

// Links to files that are also printed go to the printed page, and a PDF beside this page can be linked by name.
// Other links to local files keep their words and lose the link, because the file does not travel with the printout.
export const linker = (documents, source) => href => {
  if (/^(https?:|mailto:|#)/.test(href) || /^[\w-]+\.pdf$/.test(href)) return href
  const [path, hash] = href.split('#')
  const target = posix.normalize(posix.join(posix.dirname(source), path))
  const printed = documents.find(d => d.source === target)
  return printed ? `${printed.out}.html${hash ? `#${hash}` : ''}` : null
}

// "large": true prints the same source a second time in large print. Nothing is copied.
export const withLargePrint = documents => documents.flatMap(d => (d.large ? [d, { ...d, pages: undefined, out: `${d.out}-large`, layout: 'large' }] : [d]))

const cssText = text => text.replace(/["\\\n]/g, ' ')

// layout "cut": the first part gets its own page, and each part after a rule stays in one piece to cut out.
const cutOut = html => html.split('<hr>').filter(part => part.trim()).map((part, i) =>
  i === 0 ? `<ef-print-section break-after="page">${part}</ef-print-section>` : `<ef-print-keep class="handout">${part}</ef-print-keep>`).join('')

// drawing: a map from src/maps.mjs takes the place of the diagram typed in letters.
const withDrawing = (html, drawing, source) => {
  const typed = /<ef-print-code>[\s\S]*?<\/ef-print-code>/
  if (!drawing) return html
  if (!figures[drawing] || !typed.test(html)) throw new Error(`print/manifest.json asks for the drawing "${drawing}" in ${source}, but ${figures[drawing] ? 'that file has no diagram to replace' : 'src/maps.mjs has no such drawing'}.`)
  return html.replace(typed, () => figures[drawing])
}

// answers: every numbered question gets lines to write on, and questions that begin with a named phrase get more.
const lines = n => `<span class="lines" role="img" aria-label="Space to write">${'<span></span>'.repeat(n)}</span>`
const withAnswers = (html, answers) => (answers
  ? html.replace(/<ol[\s\S]*?<\/ol>/g, list => list.replace(/<li>([\s\S]*?)<\/li>/g, (_, question) => {
    const longer = Object.entries(answers.more ?? {}).find(([start]) => question.replace(/<[^>]+>/g, '').startsWith(start))
    return `<li>${question}${lines(longer ? longer[1] : answers.lines)}</li>`
  })) : html)

export const LARGE_MARGIN = '.65in .65in .75in'
const MARGINS = { dense: '.45in .5in .55in', large: LARGE_MARGIN, list: '.6in .6in .7in' }

export const documentPage = (documents, paper) => ({ source, out, title, audience, layout, text, drawing, answers }) => {
  const html = withAnswers(withDrawing(markdown(text, linker(documents, source)), drawing, source), answers)
  const large = layout === 'large'
  const name = (title ?? titleOf(text) ?? out).replace(/^Aevor: /, '').replace(/^./, c => c.toUpperCase()) + (large ? ' (large print)' : '')
  const foot = `Aevor Playtest Edition 1 · ${name}${audience === 'gm' ? ' · For the GM' : ''}`
  return {
    file: out, title: `Aevor: ${name}`, kind: 'document', large,
    cls: ['document', layout === 'dense' && 'dense', layout === 'list' && 'list', layout === 'form' && 'form', large && 'large', answers && 'writing'].filter(Boolean).join(' '),
    css: pageCss({ paper, margin: MARGINS[layout] ?? '.75in .75in .8in', foot, large }),
    body: `<main><ef-print-document>${/^#\s/m.test(text) ? '' : `<h1>${e(name)}</h1>`}${layout === 'cut' ? cutOut(html) : html}</ef-print-document></main>`,
  }
}

export const pageCss = ({ paper, margin, foot, large = false }) => {
  const font = `font:${large ? 14 : 8.5}pt "Source Sans 3",Arial,sans-serif;color:#111`
  return `@page{size:${paper === 'a4' ? '210mm 297mm' : '8.5in 11in'};margin:${margin};@bottom-left{content:"${cssText(large ? foot.replace('Aevor Playtest Edition 1 · ', '') : foot)}";${font}}@bottom-right{content:counter(page) " of " counter(pages);${font}}}`
}
