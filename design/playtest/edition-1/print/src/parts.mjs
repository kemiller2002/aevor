// Small HTML builders shared by every sheet. Each takes data and returns a string.
import { escapeHtml as e } from './markdown.mjs'
export { e }

export const join = parts => parts.flat(Infinity).filter(Boolean).join('')
export const signed = n => (n >= 0 ? `+${n}` : `−${-n}`)

// A field is a labeled input when it is empty and plain text once something is written in it.
export const field = ({ id, label, value, note, big, hideLabel, cls = '' }) => value
  ? `<div class="field ${cls}"><span class="label${hideLabel ? ' sr' : ''}">${e(label)}</span><span class="written${big ? ' big' : ''}">${e(value)}</span>${note ? `<span class="note">${e(note)}</span>` : ''}</div>`
  : `<div class="field ${cls}"><label class="label${hideLabel ? ' sr' : ''}" for="${id}">${e(label)}</label><input id="${id}" name="${id}" type="text" autocomplete="off"${big ? ' class="big"' : ''}>${note ? `<span class="note">${e(note)}</span>` : ''}</div>`

export const area = ({ id, label, rows = 2, cls = '', hint, hideLabel }) =>
  `<div class="field area ${cls}"><label class="label${hideLabel ? ' sr' : ''}" for="${id}">${e(label)}${hint ? ` <span class="hint">${e(hint)}</span>` : ''}</label><textarea id="${id}" name="${id}" rows="${rows}"></textarea></div>`

export const tick = (id, label, cls = '') =>
  `<input type="checkbox" class="${cls}" id="${id}" name="${id}" aria-label="${e(label)}">`
export const ticks = (id, label, count, cls) => Array.from({ length: count }, (_, i) =>
  tick(`${id}-${i + 1}`, `${label} ${i + 1} of ${count}`, cls)).join('')
export const checkWord = (id, label) => `<span class="check"><input type="checkbox" id="${id}" name="${id}"><label for="${id}">${e(label)}</label></span>`

export const region = ({ id, title, hint, level = 2, cls = '' }, ...body) =>
  `<section class="region ${cls}" data-aevor-region="${id}" data-box aria-labelledby="${id}-title"><h${level} id="${id}-title">${e(title)}${hint ? ` <span class="hint">${e(hint)}</span>` : ''}</h${level}>${join(body)}</section>`

export const table = ({ caption, head, rows, cls = '' }) =>
  `<ef-print-table class="${cls}"><table>${caption ? `<caption>${e(caption)}</caption>` : ''}<thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`)).join('')}</tr>`).join('')}</tbody></table></ef-print-table>`

// One physical sheet of paper: Folio's bounded sheet with a header, a body and a footer.
// In large print the same parts flow down as many pages as they need, in one column.
export const sheet = ({ format: { paper = 'letter', large = false } = {}, landscape = false, cls = '', label, header = '', footer = '' }, ...body) => large
  ? `<ef-print-document class="flow ${cls}">${header}<div data-sheet-body>${join(body)}</div></ef-print-document>`
  : `<ef-print-bounded-sheet class="${landscape ? 'landscape ' : ''}${cls}"${paper === 'a4' ? ' size="a4"' : ''} role="region" aria-label="${e(label)}">${header || '<div></div>'}<div data-sheet-body>${join(body)}</div>${footer || '<div></div>'}</ef-print-bounded-sheet>`

export const footer = (left, right) =>
  `<ef-print-footer class="foot"><span slot="left">${e(left)}</span><span slot="right">${e(right)}</span></ef-print-footer>`

export const page = ({ title, css, cssHref, body, cls = '', description = '' }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title>
${description ? `<meta name="description" content="${e(description)}">\n` : ''}${css ? `<style>${css}</style>` : `<link rel="stylesheet" href="${e(cssHref)}">`}
</head>
<body class="${cls}">
${body}
</body>
</html>
`
