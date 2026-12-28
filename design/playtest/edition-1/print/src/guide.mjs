// The "what to print" page. The kits in manifest.json say who needs which file. Page counts come from the finished
// PDFs, so the numbers can't drift from what the printer produces. Returns Markdown, which prints like any document.
const SECONDS_PER_CUT = 20
const sum = list => list.reduce((a, b) => a + b, 0)
const count = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`
const row = cells => `| ${cells.join(' | ')} |`

// facts: { [file]: { title, pages, cuts?, duplex?, starts: { [heading]: page } } }
const span = (fact, item) => {
  if (!item.part) return { from: null, sides: item.only ?? fact.pages }
  const from = fact.starts[item.part]
  if (!from) throw new Error(`print/manifest.json names the part "${item.part}", but ${item.file}.pdf has no page with that heading.`)
  const next = Object.values(fact.starts).filter(p => p > from).sort((a, b) => a - b)[0] ?? fact.pages + 1
  return { from, sides: item.only ?? next - from }
}

export const plan = (kits, facts) => kits.map(kit => ({ ...kit, items: kit.items.map(item => {
  const fact = facts[item.file]
  if (!fact) throw new Error(`print/manifest.json lists "${item.file}" in a kit, but nothing with that name is printed.`)
  if (item.index && !Object.keys(fact.starts).length) throw new Error(`print/manifest.json asks for an index of "${item.file}", but no headings were found in its PDF.`)
  const { from, sides } = span(fact, item)
  return { ...item, title: item.name ?? fact.title, from, sides, // Anything to cut out is printed on one side, so nothing is lost off the back.
    sheets: fact.cuts && !fact.duplex ? sides : Math.ceil(sides / 2), duplex: !!fact.duplex, cuts: fact.cuts ?? 0, starts: fact.starts, total: fact.pages }
}) }))

const needed = plans => plans.filter(k => k.needed)
export const totals = (plans, players) => {
  const each = field => sum(needed(plans).flatMap(k => k.items.map(i => i[field] * (k.each ? players : 1))))
  return { sides: each('sides'), sheets: each('sheets') }
}

const pages = i => i.from ? `${i.sides} (${i.sides > 1 ? `pages ${i.from} to ${i.from + i.sides - 1}` : `page ${i.from}`})` : String(i.sides)
// Where each part of a long file starts and ends, for printing just one of them.
const ranges = ({ starts, total }) => Object.entries(starts).map(([name, from], i, all) => {
  const to = (all[i + 1]?.[1] ?? total + 1) - 1
  return to > from ? `${name} ${from} to ${to}` : `${name} ${from}`
})
const kitTable = kit => {
  const noted = kit.items.some(i => i.note)
  return [
  `## ${kit.for}`, '', kit.about, '',
  row(['Print', 'File', 'Pages', 'Sheets', ...(noted ? ['Notes'] : [])]), row(['---', '---', '---', '---', ...(noted ? ['---'] : [])]),
  ...kit.items.map(i => row([i.title, `[${i.file}.pdf](${i.file}.pdf)`, pages(i), i.sheets, ...(noted ? [i.note ?? ''] : [])])), '',
  ...kit.items.filter(i => i.index).map(i => `**Pages in ${i.title}:** ${ranges(i).join(', ')}.\n`)].join('\n')
}

export const minutes = cuts => Math.ceil(cuts * SECONDS_PER_CUT / 60 / 5) * 5

export const guide = (kits, facts) => {
  const plans = plan(kits, facts)
  const cuts = sum(needed(plans).flatMap(k => k.items.map(i => i.cuts)))
  return `# What to print

**For whoever does the printing.** Every file is a PDF in this folder. The page counts below were taken from those PDFs when this page was made.

**Paper:** US Letter, at actual size or 100%. Turn off "fit to page". A4 works too. **Color:** you never need it. Everything is black on white. Print the cards on thick paper if you have some.

## How much paper for one evening

This is everything in the first three lists. Print the cards and handouts on **one side only**, because you will cut them out. Everything else can go on both sides, and the lists count sheets that way.

${row(['Players', 'Printed pages', 'Sheets, one side', 'Sheets, both sides where you can'])}
${row(['---', '---', '---', '---'])}
${[3, 4, 5, 6].map(n => { const t = totals(plans, n); return row([n, t.sides, t.sides, t.sheets]) }).join('\n')}

**Cutting:** ${count(cuts, 'straight cut')} for the cards and handouts. Allow about ${minutes(cuts)} minutes. That is an estimate of ${SECONDS_PER_CUT} seconds a cut with scissors, and nobody has timed it.

${plans.map(kitTable).join('\n')}
## Cards with printed backs

You can print the cards on one side and leave the backs blank. If you would like backs, print **world-cards-double-sided.pdf** and **agency-cards-double-sided.pdf** instead.

1. Choose two-sided printing and **flip on long edge**. Print sheet 1 first, which is pages 1 and 2.
2. Hold it up to a light. There is a small cross in each side margin. If the crosses on the front and back meet, it's lined up. A gap of up to an eighth of an inch is fine, because the pictures keep well away from the edge.
3. If the crosses on the back are at the other end of the paper, your printer has flipped on the short edge. The cards still come out right, because the backs look the same either way up.
4. Print the rest, and cut from the front along the dashed lines.

No two-sided printer? Print the odd pages, turn the stack over from side to side like the page of a book, put it back in, and print the even pages. Try one sheet first.
`
}
