// Campaign economy: does saving Resolve for advancement beat spending it, and does anyone run dry?
// Each section has `rolls` important actions at 18. A spender keeps `reserve` in hand; all buy when able.
import { distribution, chance, meanSpent } from './roll.mjs'
export const PRICES = { flat: { 0: 2, 2: 4, 5: 8 }, firstCheap: { 0: 2, 2: 4, 5: 8, first: 1 } }
const NEXT = { 0: 2, 2: 5, 5: 8 }
export const campaign = ({ start = 3, award = 1, rolls = 4, sections = 8, spendRate = 1, price, reserve = 1 }) =>
  Array.from({ length: sections }).reduce(s => {
    // expected-value play: a roll gets a Resolve point while the purse lasts
    const played = Array.from({ length: rolls }).reduce(p => {
      const afford = Math.min(1, p.purse * spendRate)
      const paid = distribution({ rating: s.rating, target: 18, resolve: 1 }), free = distribution({ rating: s.rating, target: 18 })
      const use = afford * meanSpent(paid)
      return { purse: Math.max(0, p.purse - use), wins: p.wins + afford * chance(paid, o => o.total >= 18) + (1 - afford) * chance(free, o => o.total >= 18) }
    }, { purse: s.purse, wins: 0 })
    const purse = played.purse + award
    const cost = s.bought === 0 && price.first ? Math.min(price.first, price[s.rating] ?? Infinity) : price[s.rating] ?? Infinity
    const buys = purse - cost >= reserve
    return { purse: buys ? purse - cost : purse, rating: buys ? NEXT[s.rating] : s.rating, bought: s.bought + (buys ? 1 : 0), wins: s.wins.concat(played.wins), buysAt: buys ? s.buysAt.concat(s.wins.length + 1) : s.buysAt }
  }, { purse: start, rating: 2, bought: 0, wins: [], buysAt: [] })
if (import.meta.url === `file://${process.argv[1]}`) {
  console.log('award spend price       | bought after section | successes per section (of 4) 1..8 | total')
  ;[1, 2, 3].forEach(award => [1, 0.5, 0].forEach(spendRate => Object.entries(PRICES).forEach(([name, price]) => {
    const r = campaign({ award, spendRate, price })
    console.log(award, String(spendRate).padEnd(4), name.padEnd(10), '|', r.buysAt.join(',').padEnd(8), '|', r.wins.map(w => w.toFixed(1)).join(' '), '|', r.wins.reduce((a, b) => a + b, 0).toFixed(1))
  })))
}
