// Card backs, drawn for Aevor from plain geometry. World is a solid round globe between thick bars.
// Agency is an open diamond between thin double lines. Shape, weight and the word all differ, so nobody needs color.
// Both look the same upside down, so a back never shows which way up its card is.
const W = 180, H = 252, CX = W / 2, CY = H / 2
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')
const upsideDownToo = part => `${part}<g transform="rotate(180 ${CX} ${CY})">${part}</g>`
const word = text => `<text x="${CX}" y="48" text-anchor="middle" font-size="17" font-weight="700" letter-spacing="3" fill="#111">${text}</text>`
const line = (x1, y1, x2, y2, width) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke-width="${width}"/>`

const world = () => {
  const r = 48
  const latitudes = [-24, 0, 24].map(d => { const half = Math.sqrt(r * r - d * d).toFixed(1); return line(CX - half, CY + d, CX + +half, CY + d, 1.6) }).join('')
  const ray = i => `<line x1="${CX}" y1="${CY - 57}" x2="${CX}" y2="${CY - (i % 2 ? 61 : 66)}" stroke-width="3" transform="rotate(${i * 15} ${CX} ${CY})"/>`
  return `<circle cx="${CX}" cy="${CY}" r="${r}" fill="#111"/>
<g fill="none" stroke="#fff">${latitudes}${line(CX, CY - r, CX, CY + r, 1.6)}${[17, 34].map(rx => `<ellipse cx="${CX}" cy="${CY}" rx="${rx}" ry="${r}" stroke-width="1.6"/>`).join('')}</g>
<g stroke="#111">${times(24, ray)}</g>${upsideDownToo(`<rect x="24" y="20" width="132" height="9" fill="#111"/>${word('WORLD')}`)}`
}

const diamond = (rx, ry, width) => `<path d="M${CX} ${CY - ry}L${CX + rx} ${CY}L${CX} ${CY + ry}L${CX - rx} ${CY}Z" stroke-width="${width}"/>`
const agency = () => `<g fill="none" stroke="#111">${diamond(62, 66, 1.2)}${diamond(57, 60.7, 1.2)}${diamond(34, 36.2, 1.2)}${line(CX, CY - 60, CX, CY - 36, 1.2)}${line(CX, CY + 36, CX, CY + 60, 1.2)}${line(CX - 56, CY, CX - 34, CY, 1.2)}${line(CX + 34, CY, CX + 56, CY, 1.2)}</g>
<path d="M${CX} ${CY - 24}Q${CX + 3} ${CY - 3} ${CX + 22} ${CY}Q${CX + 3} ${CY + 3} ${CX} ${CY + 24}Q${CX - 3} ${CY + 3} ${CX - 22} ${CY}Q${CX - 3} ${CY - 3} ${CX} ${CY - 24}Z" fill="#111"/>
${upsideDownToo(`<g stroke="#111">${line(24, 21, 156, 21, 1.2)}${line(24, 26, 156, 26, 1.2)}</g>${word('AGENCY')}`)}`

const drawings = { World: world, Agency: agency }
export const back = deck => `<div class="card back ${deck.toLowerCase()}" data-box role="img" aria-label="Back of ${deck === 'World' ? 'a World' : 'an Agency'} card"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${drawings[deck]()}</svg></div>`
