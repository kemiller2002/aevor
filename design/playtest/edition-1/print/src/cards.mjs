// Cards at poker size (2.5 by 3.5 inches), nine to a sheet, or four to a sheet in large print.
// Card text comes only from cards.json.
import { sheet, e } from './parts.mjs'
import { back } from './ornament.mjs'

const chunk = (list, n) => list.length ? [list.slice(0, n), ...chunk(list.slice(n), n)] : []

const worldCard = verbs => c => `<article class="card world" data-box id="${c.id}" aria-labelledby="${c.id}-name">
<p class="deck">World</p><h2 id="${c.id}-name">${e(c.name)}</h2>
<section class="everyone"><h3>Everyone</h3><p>${e(c.everyone)}</p></section>
<section class="draw"><h3>Take an Agency card</h3><p class="when">the first time you succeed on a roll that does either of these:</p>
<ul>${c.draw.map(v => `<li><b>${e(v)}:</b> ${e(verbs[v])}</li>`).join('')}</ul></section>
<section class="gmonly" aria-label="For the GM"><p class="gmtag">GM</p><div><p><b>Notice:</b> ${e(c.notice)}</p><p><b>Later:</b> ${e(c.later)}</p></div></section>
</article>`

const timing = {
  Before: 'Play before the die is rolled.',
  'First die': 'Play as soon as you see your first die, before you roll any others.',
  After: 'Play once you know the total, before the GM says what happens.',
  Threat: 'Play after a threat is announced, before the GM rolls for it.',
  Harm: 'Play when you know somebody has been hurt and how badly.',
  'Any time': 'Play whenever it makes sense.',
}

const explain = c => {
  if (!timing[c.when]) throw new Error(`Card ${c.id} has the timing "${c.when}", which src/cards.mjs doesn't explain. Add it to the timing list.`)
  return timing[c.when]
}

const agencyCard = c => `<article class="card agency" data-box id="${c.id}" aria-labelledby="${c.id}-name">
<p class="deck">Agency</p><h2 id="${c.id}-name">${e(c.name)}</h2>
<p class="window">${e(c.when)}</p><p class="when">${e(explain(c))}</p>
<p class="for"><b>For:</b> ${e(c.for)}</p>
<p class="text">${e(c.text)}</p>
</article>`

// A cross in each side margin, at the same height on the front and the back. Hold a sheet up to the light:
// if the crosses meet, the two sides line up.
const cross = side => `<svg class="cross ${side}" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 0V12M0 6H12" stroke="#111" stroke-width=".75"/></svg>`

const cardSheet = (format, cls, name, cards) => sheet({ format: { paper: format.paper }, cls: `deckpage ${cls}`, label: name,
  header: `<div><h1 class="edge">${name}</h1>${cross('left')}${cross('right')}</div>` }, `<div class="cardgrid">${cards}</div>`)

// With backs, each sheet of fronts is followed by its backs. The backs run from right to left, because turning a
// sheet over along its long edge swaps left and right and leaves top and bottom alone.
const deckPages = (deck, cards, render, backs) => format => {
  const sheets = chunk(cards, format.large ? 4 : 9)
  return sheets.map((some, i) => {
    const name = side => `${deck} cards${format.large ? ', large print' : ''}, sheet ${i + 1} of ${sheets.length}${side}`
    return cardSheet(format, format.large ? 'fronts big' : 'fronts', name(backs ? ', front' : ''), some.map(render).join(''))
      + (backs ? cardSheet(format, 'backs', name(', back'), some.map(() => back(deck)).join('')) : '')
  }).join('')
}

// Straight cuts needed to separate one sheet of cards that is three across.
const cutsFor = (count, across, perSheet) => chunk(Array.from({ length: count }), perSheet)
  .reduce((sum, some) => sum + Math.min(some.length, across) + 1 + Math.ceil(some.length / across) + 1, 0)

export const decks = data => [['World', data.world, worldCard(data.verbs)], ['Agency', data.agency, agencyCard]].flatMap(([deck, cards, render]) => {
  const file = `${deck.toLowerCase()}-cards`
  const pages = Math.ceil(cards.length / 9)
  return [
    { file, title: `Aevor ${deck} cards`, pages, cuts: cutsFor(cards.length, 3, 9), render: deckPages(deck, cards, render, false) },
    { file: `${file}-double-sided`, title: `Aevor ${deck} cards with backs`, pages: pages * 2, cuts: cutsFor(cards.length, 3, 9), duplex: true, render: deckPages(deck, cards, render, true) },
    { file: `${file}-large`, title: `Aevor ${deck} cards, large print`, pages: Math.ceil(cards.length / 4), cuts: cutsFor(cards.length, 2, 4), render: format => deckPages(deck, cards, render, false)({ ...format, large: true }) },
  ]
})
