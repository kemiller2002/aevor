// The warehouse, drawn once and labeled twice. The player map says what Handout E says and nothing else.
// The GM map adds the side door, the stairs, the machinery and a numbered key.
// Everything is black line on white, so it survives a photocopier.
import { e, sheet, footer, region } from './parts.mjs'

const W = 540, H = 610
const text = (x, y, size, words, { weight = 400, anchor = 'middle', display = false } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}"${display ? ' class="place"' : ''}>${e(words)}</text>`
const place = (x, y, words, size = 25) => text(x, y, size, words, { weight: 700, display: true })
const path = (d, width = 1.5, extra = '') => `<path d="${d}" fill="none" stroke="#111" stroke-width="${width}"${extra}/>`
const box = (x, y, w, h, width = 1.5, extra = ' fill="none"') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="#111" stroke-width="${width}"${extra}/>`
const DASH = ' stroke-dasharray="5 4"'
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')

// Walls: a thick line with gaps where the doors are.
const WALL = 6
const walls = sideDoor => path(`M160 128H60V500H128 M242 500H380V${sideDoor ? '478 M380 436' : '436'}V128H204 M60 258H196 M244 258H380`, WALL, ' stroke-linecap="square"')
const wave = y => path(`M0 ${y}${range(27, i => `q5 ${i % 2 ? 5 : -5} 10 0t10 0`)}`, 1.25)
const lamp = (x, y) => `${box(x, y, 16, 18, 1.5, ' fill="#fff"')}${path(`M${x + 8} ${y}v18M${x} ${y + 9}h16`, 1)}${path(`M${x - 3} ${y - 3}l-4 -4M${x + 19} ${y - 3}l4 -4M${x + 8} ${y - 4}v-6`, 1.25)}`

// Land and water, the same on both maps.
const ground = sideDoor => [
  path(`M0 66H150 M214 66H396 M484 66H${W}`, 1.5), // the property line, open at the gate and at the side path
  path('M150 58V74 M214 58V74', 3), // gateposts
  path('M396 66V500 M484 66V500', 1.25, DASH), // the side path
  path(`M0 560H${W}`, 3), // the stone edge of the quay
  wave(574), wave(601),
  walls(sideDoor),
  path('M128 500H242', 2, DASH), // the river door, wide enough for a crate
  path('M160 128L186 92', 1.75), // the front door, standing open on the plan
].join('')

const common = [
  place(182, 28, 'STREET'), text(182, 82, 14, 'gate'),
  text(232, 114, 14, 'front door', { anchor: 'start' }),
  box(400, 34, 13, 13, 2, ' fill="#111"'), text(406, 24, 14, 'fire alarm box'),
  text(532, 52, 14, 'next wharf →', { anchor: 'end' }),
  text(440, 288, 14, 'side path'),
  text(185, 488, 14, 'river door'),
  `<rect x="222" y="576" width="96" height="26" fill="#fff"/>`, place(270, 598, 'RIVER'),
].join('')

const playerMarks = [
  place(220, 182, 'OFFICE'), lamp(110, 206), text(230, 212, 14, 'rooms above,'), text(230, 230, 14, 'one lit window'),
  place(220, 370, 'LOADING FLOOR'), place(270, 541, 'QUAY'),
].join('')

const dot = (n, x, y) => `<circle cx="${x}" cy="${y}" r="9.5" fill="#111"/><text x="${x}" y="${y + 4.6}" font-size="12.5" font-weight="700" text-anchor="middle" fill="#fff">${n}</text>`
const crate = (x, y) => `${box(x, y, 22, 22, 1.25)}${path(`M${x} ${y}l22 22`, 1)}`

const gmMarks = [
  // the office, with the rooms above it shown as a dashed inset
  place(116, 157, 'OFFICE', 20), place(258, 540, 'QUAY', 20),
  path('M66 200H168', 2), text(117, 194, 12, 'counter'),
  box(256, 136, 116, 74, 1.5, ` fill="#fff"${DASH}`), place(314, 156, 'UPSTAIRS', 17), text(314, 172, 12, 'over the office'), text(314, 187, 12, 'the family'),
  path('M222 170H256M222 186H256M222 170V186M230 170V186M238 170V186M246 170V186', 1.25), text(236, 164, 12, 'stairs'),
  // the loading floor
  place(220, 288, 'LOADING FLOOR', 20),
  [300, 326, 352].map(y => crate(68, y) + crate(350, y)).join(''),
  path(`M296 432${'q5 -6 10 0t10 0'.repeat(3)} M301 438${'q5 -6 10 0t10 0'.repeat(3)}`, 1.25), text(288, 439, 12, 'straw', { anchor: 'end' }),
  box(292, 402, 78, 24, 2), `<circle cx="306" cy="414" r="7" fill="none" stroke="#111" stroke-width="1.75"/><circle cx="356" cy="414" r="7" fill="none" stroke="#111" stroke-width="1.75"/>`, path('M306 407H356M306 421H356', 1.75), text(331, 396, 12, 'belt drive'),
  path('M358 466L369 451', 3), `<circle cx="358" cy="466" r="3.5" fill="#111"/>`, text(350, 469, 12, 'stop lever', { anchor: 'end' }),
  path('M84 440Q150 398 216 440', 2, ' stroke-dasharray="2 4" stroke-linecap="round"'), path('M92 430L83 441L97 442 M208 430L217 441L203 442', 1.75), text(150, 408, 12, 'chain swings here'),
  path('M380 478L404 446', 1.75), text(408, 462, 12, 'side door', { anchor: 'start' }),
  // sill, quay and path
  box(178, 495, 14, 10, 1.5, ' fill="#fff"'), text(215, 520, 12, 'guide', { anchor: 'start' }),
  box(82, 520, 26, 16, 1.5), text(95, 550, 12, 'dispatch box'), 
  `<circle cx="390" cy="528" r="8" fill="none" stroke="#111" stroke-width="2"/>`, path('M390 528l12 -9', 2), text(396, 550, 12, 'hand winch and dock line'),
  path('M410 330V400M420 330V400M410 342H420M410 356H420M410 370H420M410 384H420', 1.25), text(430, 362, 12, 'ladder', { anchor: 'start' }),
  // numbers match the key
  ...[[1, 150, 110], [2, 78, 181], [3, 158, 181], [4, 78, 217], [5, 210, 178], [6, 358, 198], [7, 172, 240], [8, 244, 435], [9, 280, 414], [10, 416, 442],
    [11, 150, 428], [12, 202, 516], [13, 232, 483], [14, 122, 528], [15, 416, 528], [16, 440, 380], [17, 40, 24], [18, 278, 52]].map(a => dot(...a)),
].join('')

// The key to the GM map. Facts come from warehouse-gm.md.
const KEY = [
  ['Front door', 'Locked. Walter opens it, or Bernice’s key does.'],
  ['The ledger', 'On the shelf behind the counter. Handout C.'],
  ['Tomas’s coat', 'On its hook, with his streetcar fare.'],
  ['Main power switch', 'In a cabinet behind the counter. Handout D. Walter has the key. It stops the drive and puts out every light.'],
  ['Stairs', 'The only way up or down, until someone brings the ladder. Smoke closes them after exchange 2.'],
  ['Upstairs', 'Walter, Ruth, her mother and two children.'],
  ['Sand buckets and an extinguisher', 'By the office door.'],
  ['Packing straw', 'Along the wall, under the slipping belt. It catches first.'],
  ['Belt drive and stop lever', 'Beside the side door, clear of the chain. The lever is stiff: 12 to pull it.'],
  ['Side door', 'Locked. Lane has the key.'],
  ['The chain', 'Reaches the edge of the quay while Tomas’s hand is showing. Anyone who comes in from the office or the quay has to pass it to reach the lever.'],
  ['The iron guide', 'In its groove in the sill. It holds the two floors together.'],
  ['River door', 'Open a few feet. Chalk marks on the beam. Tomas is in the second floor that lies here.'],
  ['Dispatch box', 'Not locked. The carbon copy of the ledger page, Handout C.'],
  ['Hand winch and dock line', 'Both work. Out of the chain’s reach.'],
  ['Ladder', 'Lies in the side path. It reaches the upstairs window.'],
  ['Lane', 'Across the road by a parked car, when the evening starts.'],
  ['Bernice', 'On her way in at the gate, when the evening starts. Marta is with the characters.'],
]

const ALT = {
  player: 'Map of the warehouse from the street at the top to the river at the bottom. The gate leads to the front door and the office, with rooms above it and one lit window. Behind the office is the loading floor. The river door leads from there to the quay, and the river is beyond it. A side path on the right joins the street to the quay. A fire alarm box stands on the corner, and the next wharf is to the right.',
  gm: 'GM map of the warehouse. It has the same layout as the player map, and adds the stairs from the office to the family’s rooms upstairs, a locked side door from the loading floor to the side path with the stop lever just inside it, the belt drive, packing straw along the wall, the chain that swings across the river end, the iron guide in the sill, and the dispatch box, hand winch and dock line on the quay. The numbers are explained in the key.',
}

const drawing = kind => `<svg class="map" viewBox="0 0 ${W} ${H}" role="img" aria-label="${e(ALT[kind])}">${ground(kind === 'gm')}${common}${kind === 'gm' ? gmMarks : playerMarks}</svg>`
const key = `<ol class="mapkey">${KEY.map(([name, fact]) => `<li><b>${e(name)}.</b> ${e(fact)}</li>`).join('')}</ol>`

// For a document that has a diagram typed in letters: the drawing goes in its place.
export const figures = {
  'warehouse-map-player': `<ef-print-figure>${drawing('player')}</ef-print-figure>`,
  'warehouse-map-gm': `<ef-print-figure>${drawing('gm')}</ef-print-figure>${key}`,
}

const mapSheet = (kind, title, foot, ...after) => format => sheet({ format, cls: `mapsheet ${kind}`, label: title,
  header: `<header class="masthead"><span class="wordmark">Aevor</span><h1 class="kind">${e(title)}</h1><span class="where">${kind === 'gm' ? 'For the GM' : 'Handout E'}</span></header>`,
  footer: footer('Aevor Playtest Edition 1', foot) }, drawing(kind), ...after)

export const maps = [
  { file: 'warehouse-map-player', title: 'Aevor map: the warehouse from outside', pages: 1,
    render: mapSheet('player', 'The warehouse from outside', 'For the whole table, at the start', '<p class="mapnote">Each name in capitals is one area. You can move to the next one and still do something.</p>') },
  { file: 'warehouse-map-gm', title: 'Aevor GM map: The Warehouse That Remembered', pages: 1,
    render: mapSheet('gm', 'The Warehouse That Remembered: map', 'For the GM. Don’t show it to players', region({ id: 'm-key', title: 'Key' }, key)) },
]
