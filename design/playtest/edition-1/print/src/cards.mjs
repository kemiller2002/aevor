// Cards at poker size (2.5 by 3.5 inches), nine to a sheet. Card text comes only from cards.json.
import { sheet, e } from './parts.mjs'

const chunk = (list, n) => list.length ? [list.slice(0, n), ...chunk(list.slice(n), n)] : []

const worldCard = verbs => c => `<article class="card world" data-box id="${c.id}" aria-labelledby="${c.id}-name">
<p class="deck">World</p><h2 id="${c.id}-name">${e(c.name)}</h2>
<section class="everyone"><h3>Everyone</h3><p>${e(c.everyone)}</p></section>
<section class="draw"><h3>Draw</h3><p class="when">Take an Agency card the first time you succeed on a roll that does either of these.</p>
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

export const deckPages = (deck, cards, render, paper) => {
  const pages = chunk(cards, 9)
  return pages.map((nine, i) => sheet({ paper, cls: 'deckpage', label: `${deck} cards, sheet ${i + 1} of ${pages.length}` },
    `<h1 class="sr">${deck} cards, sheet ${i + 1} of ${pages.length}</h1><div class="cardgrid">${nine.map(render).join('')}</div>`)).join('')
}

export const decks = data => [
  { file: 'world-cards', title: 'Aevor World cards', pages: Math.ceil(data.world.length / 9), render: paper => deckPages('World', data.world, worldCard(data.verbs), paper) },
  { file: 'agency-cards', title: 'Aevor Agency cards', pages: Math.ceil(data.agency.length / 9), render: paper => deckPages('Agency', data.agency, agencyCard, paper) },
]
