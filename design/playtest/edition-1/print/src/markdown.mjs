// A small pure Markdown renderer for Aevor's own files. Text in, HTML out; nothing is mutated.
// Covers headings, paragraphs, emphasis, lists (nested, ordered, check boxes), tables, quotes,
// links, rules, inline code and fenced code. Raw HTML in the source is escaped, never passed on.
export const escapeHtml = text => String(text)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export const slug = text => text.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s/g, '-') || 'section'

const plain = text => text
  .replace(/`([^`]+)`/g, '$1').replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/(\*\*|__|\*|\\)/g, '')

// Inline: the leftmost match wins, then the rest of the text is handled the same way.
const TICK = '<span class="tick" role="img" aria-label="Tick box"></span>'
const inlineRules = [
  // A run of underscores is a line to write on, and an open box is a box to tick.
  [/_{4,}/, m => `<span class="blank" role="img" aria-label="Line to write on" style="--marks:${m[0].length}"></span>`],
  // A box stays on the same line as its first word.
  [/☐[ \t]?([\p{L}\p{N}]*)/u, m => `<span class="choice">${TICK}${m[1]}</span>`],
  [/\\([\\`*_{}[\]()#+\-.!|>~])/, m => escapeHtml(m[1])],
  [/`([^`]+)`/, m => `<code>${escapeHtml(m[1])}</code>`],
  [/!\[([^\]]*)\]\([^)]*\)/, m => escapeHtml(m[1])],
  [/\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/, (m, link) => {
    const href = link(m[2])
    return href ? `<a href="${escapeHtml(href)}">${inline(m[1], link)}</a>` : inline(m[1], link)
  }],
  [/<(https?:\/\/[^\s>]+)>/, m => `<a href="${escapeHtml(m[1])}">${escapeHtml(m[1])}</a>`],
  [/\*\*(?=\S)([\s\S]*?\S)\*\*(?!\*)/, (m, link) => `<strong>${inline(m[1], link)}</strong>`],
  [/(?<![\p{L}\p{N}])__(?=\S)([\s\S]*?\S)__(?![\p{L}\p{N}])/u, (m, link) => `<strong>${inline(m[1], link)}</strong>`],
  [/\*(?=[^\s*])([\s\S]*?[^\s*])\*(?!\*)/, (m, link) => `<em>${inline(m[1], link)}</em>`],
  [/(?<![\p{L}\p{N}_])_(?=[^\s_])([\s\S]*?[^\s_])_(?![\p{L}\p{N}_])/u, (m, link) => `<em>${inline(m[1], link)}</em>`],
  [/(?: {2,}|\\)\n/, () => '<br>'],
]

export const inline = (text, link = x => x) => {
  const found = inlineRules
    .map(([pattern, render]) => ({ m: pattern.exec(text), render }))
    .filter(({ m }) => m)
    .reduce((best, one) => (!best || one.m.index < best.m.index ? one : best), null)
  return found
    ? escapeHtml(text.slice(0, found.m.index)) + found.render(found.m, link) + inline(text.slice(found.m.index + found.m[0].length), link)
    : escapeHtml(text)
}

const blank = line => /^\s*$/.test(line)
const spanWhile = (lines, test) => {
  const end = lines.findIndex((line, i) => !test(line, i))
  return end === -1 ? [lines, []] : [lines.slice(0, end), lines.slice(end)]
}

const HEADING = /^(#{1,6})\s+(.*?)\s*#*\s*$/
const RULE = /^\s{0,3}([-*_])(?:\s*\1){2,}\s*$/
const FENCE = /^\s{0,3}(```+|~~~+)\s*([\w-]*)/
const QUOTE = /^\s{0,3}>\s?/
const ITEM = /^(\s*)([-*+]|\d{1,3}[.)])\s+(.*)$/
const DELIMITER = /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/
const isTable = lines => lines.length > 1 && lines[0].includes('|') && lines[1].includes('-') && DELIMITER.test(lines[1])
const opens = lines => [HEADING, RULE, FENCE, QUOTE, ITEM].some(p => p.test(lines[0])) || isTable(lines)

const cells = row => row.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map(c => c.trim())

// "1  2  3  4  5" in a cell is a row of numbers to circle.
const scale = c => `<span class="scale">${c.split(/\s+/).map(n => `<span>${n}</span>`).join(' ')}</span>`

const table = (lines, link) => {
  const [rows, rest] = spanWhile(lines, line => line.includes('|') && !blank(line))
  const align = cells(rows[1]).map(c => (/^:-+:$/.test(c) ? 'center' : /-:$/.test(c) ? 'end' : ''))
  const attr = i => (align[i] ? ` style="text-align:${align[i]}"` : '')
  const head = cells(rows[0])
  const headRow = head.some(c => c)
    ? `<thead><tr>${head.map((c, i) => (c ? `<th scope="col"${attr(i)}>${inline(c, link)}</th>` : '<td></td>')).join('')}</tr></thead>` : ''
  const body = rows.slice(2).map(cells)
  // The first column names its row when it has no heading of its own or when every entry in it is bold.
  const names = head.length > 1 && body.every(r => r[0]) && (!head[0] || body.every(r => /^\*\*[^*]+\*\*$/.test(r[0])))
  const cell = (c, i) => (i === 0 && names ? `<th scope="row"${attr(i)}>${inline(c, link)}</th>` : c ? `<td${attr(i)}>${/^\d( {2,}\d)+$/.test(c) ? scale(c) : inline(c, link)}</td>` : '<td class="empty"></td>')
  const bodyRows = body.map(row => `<tr${row.every(c => !c) ? ' class="blank-row"' : ''}>${row.map(cell).join('')}</tr>`).join('')
  return [`<ef-print-table><table data-columns="${head.length}"${rows.length < 13 ? ' class="short"' : ''}>${headRow}<tbody>${bodyRows}</tbody></table></ef-print-table>`, rest]
}

const list = (lines, link) => {
  const [, indent, marker] = ITEM.exec(lines[0])
  const ordered = /\d/.test(marker)
  const base = indent.length
  const starts = line => { const m = ITEM.exec(line); return m && m[1].length <= base + 1 && /\d/.test(m[2]) === ordered }
  const belongs = (line, i) => {
    if (i === 0 || starts(line)) return true
    if (blank(line)) {
      const next = lines.slice(i).find(l => !blank(l))
      return next !== undefined && (starts(next) || /^\s*/.exec(next)[0].length > base + 1)
    }
    return /^\s*/.exec(line)[0].length > base + 1 || (!blank(lines[i - 1]) && !opens(lines.slice(i)))
  }
  const [mine, rest] = spanWhile(lines, belongs)
  const items = mine.reduce((all, line) => (starts(line)
    ? [...all, [ITEM.exec(line)[3]]]
    : [...all.slice(0, -1), [...all.at(-1), line]]), [])
  const loose = mine.some((line, i) => blank(line) && i < mine.length - 1)
  const width = marker.length + 1 + base
  const render = item => {
    const task = /^(?:\[[ xX]\]|☐)\s+/.exec(item[0])
    const text = [item[0].replace(/^(?:\[[ xX]\]|☐)\s+/, ''), ...item.slice(1).map(l => l.replace(new RegExp(`^\\s{0,${width}}`), ''))]
    const html = blocks(text, link)
    const tight = loose ? html : html.replace(/^<p>([\s\S]*?)<\/p>/, '$1')
    return task ? `<li class="task">${TICK}${tight}</li>` : `<li>${tight}</li>`
  }
  const start = ordered && parseInt(marker, 10) !== 1 ? ` start="${parseInt(marker, 10)}"` : ''
  const tag = ordered ? 'ol' : 'ul'
  return [`<${tag}${start}>${items.map(render).join('')}</${tag}>`, rest]
}

const paragraph = (lines, link) => {
  const [mine, rest] = spanWhile(lines, (line, i) => !blank(line) && (i === 0 || !opens(lines.slice(i))))
  return [`<p>${inline(mine.map(l => l.replace(/^\s+/, '')).join('\n').trimEnd(), link)}</p>`, rest]
}

const block = (lines, link) => {
  const heading = HEADING.exec(lines[0])
  if (heading) {
    const n = heading[1].length
    return [`<h${n} id="${slug(plain(heading[2]))}">${inline(heading[2], link)}</h${n}>`, lines.slice(1)]
  }
  if (RULE.test(lines[0])) return ['<hr>', lines.slice(1)]
  const fence = FENCE.exec(lines[0])
  if (fence) {
    const [code, rest] = spanWhile(lines.slice(1), line => !line.trim().startsWith(fence[1]))
    return [`<ef-print-code><pre><code>${escapeHtml(code.join('\n'))}</code></pre></ef-print-code>`, rest.slice(1)]
  }
  if (QUOTE.test(lines[0])) {
    const [mine, rest] = spanWhile(lines, (line, i) => QUOTE.test(line) || (!blank(line) && !opens(lines.slice(i))))
    return [`<ef-print-callout variant="plain"><blockquote>${blocks(mine.map(l => l.replace(QUOTE, '')), link)}</blockquote></ef-print-callout>`, rest]
  }
  if (isTable(lines)) return table(lines, link)
  if (ITEM.test(lines[0])) return list(lines, link)
  return paragraph(lines, link)
}

const blocks = (lines, link) => {
  const [, rest] = spanWhile(lines, blank)
  if (!rest.length) return ''
  const [html, after] = block(rest, link)
  return html + blocks(after, link)
}

const withoutPreamble = source => source.replace(/\r\n?/g, '\n').replace(/^---\n[\s\S]*?\n---\n/, '').replace(/<!--[\s\S]*?-->/g, '')

// A heading that appears twice gets -1, -2 and so on, the way GitHub does it.
const uniqueIds = html => html.split(/(?<=<h[1-6] id=")/).reduce(({ out, seen }, piece, i) => {
  if (i === 0) return { out: piece, seen }
  const id = piece.slice(0, piece.indexOf('"'))
  const n = seen[id] ?? 0
  return { out: `${out}${n ? `${id}-${n}` : id}${piece.slice(id.length)}`, seen: { ...seen, [id]: n + 1 } }
}, { out: '', seen: {} }).out

// link: (href) => href to use, or null to print the words without a link
export const markdown = (source, link = x => x) => uniqueIds(blocks(withoutPreamble(source).split('\n'), link))
export const titleOf = source => {
  const line = withoutPreamble(source).split('\n').find(l => /^#\s/.test(l))
  return line ? plain(HEADING.exec(line)[2]) : null
}
