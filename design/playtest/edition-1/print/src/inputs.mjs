// The reading edge: everything the renderer needs, loaded once.
import { readFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { fontFiles } from './render.mjs'

export const printDir = join(dirname(fileURLToPath(import.meta.url)), '..')
export const edition = join(printDir, '..')
export const fontDir = join(edition, '../../../website/fonts')
const text = path => readFileSync(path, 'utf8')

const requireFolio = () => {
  const css = process.env.FOLIO_DIR && join(process.env.FOLIO_DIR, 'src/styles/print.css')
  if (!css || !existsSync(css)) throw new Error('Folio was not found. Run ./build.sh, which fetches it, or set FOLIO_DIR to a Folio checkout.')
  return text(css)
}

const loadDocument = entry => {
  const path = join(edition, entry.source)
  if (!existsSync(path)) throw new Error(`print/manifest.json lists "${entry.source}", but there is no such file in edition-1. Add the file or take the line out.`)
  return { ...entry, text: text(path) }
}

export const loadInputs = (paper = 'letter', manifest = JSON.parse(text(join(printDir, 'manifest.json')))) => ({
  paper,
  kits: manifest.kits,
  largeSheets: manifest.largeSheets,
  folioCss: requireFolio(),
  aevorCss: text(join(printDir, 'src/aevor-print.css')),
  fonts: Object.fromEntries(fontFiles.map(f => [f, readFileSync(join(fontDir, f)).toString('base64')])),
  pregens: JSON.parse(text(join(edition, 'characters/pregens.json'))),
  cards: JSON.parse(text(join(edition, 'cards/cards.json'))),
  documents: manifest.documents.map(loadDocument),
})
