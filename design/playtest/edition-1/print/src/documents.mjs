// Turns the Markdown files named in manifest.json into printable documents.
import { posix } from 'node:path'
import { markdown, titleOf } from './markdown.mjs'
import { e } from './parts.mjs'

// Links to files that are also printed go to the printed page. Other links to local files
// keep their words and lose the link, because the file does not travel with the printout.
export const linker = (documents, source) => href => {
  if (/^(https?:|mailto:|#)/.test(href)) return href
  const [path, hash] = href.split('#')
  const target = posix.normalize(posix.join(posix.dirname(source), path))
  const printed = documents.find(d => d.source === target)
  return printed ? `${printed.out}.html${hash ? `#${hash}` : ''}` : null
}

const cssText = text => text.replace(/["\\\n]/g, ' ')

// layout "cut": the first part gets its own page, and each part after a rule stays in one piece to cut out.
const cutOut = html => html.split('<hr>').filter(part => part.trim()).map((part, i) =>
  i === 0 ? `<ef-print-section break-after="page">${part}</ef-print-section>` : `<ef-print-keep class="handout">${part}</ef-print-keep>`).join('')

export const documentPage = (documents, paper) => ({ source, out, title, audience, layout, text }) => {
  const html = markdown(text, linker(documents, source))
  const name = (title ?? titleOf(text) ?? out).replace(/^Aevor: /, '').replace(/^./, c => c.toUpperCase())
  const foot = `Aevor Playtest Edition 1 · ${name}${audience === 'gm' ? ' · For the GM' : ''}`
  return {
    file: out, title: `Aevor: ${name}`, cls: `document${layout === 'dense' ? ' dense' : ''}`, kind: 'document',
    css: `@page{size:${paper === 'a4' ? '210mm 297mm' : '8.5in 11in'};margin:${layout === 'dense' ? '.5in .55in .6in' : '.75in .75in .8in'};@bottom-left{content:"${cssText(foot)}";font:8.5pt "Source Sans 3",Arial,sans-serif;color:#111}@bottom-right{content:counter(page) " of " counter(pages);font:8.5pt "Source Sans 3",Arial,sans-serif;color:#111}}`,
    body: `<main><ef-print-document>${/^#\s/m.test(text) ? '' : `<h1>${e(name)}</h1>`}${layout === 'cut' ? cutOut(html) : html}</ef-print-document></main>`,
  }
}
