// How many Agency cards do players draw in an evening? Seeded; the action mixes are assumptions, not data.
import { readFileSync } from 'node:fs'
import { distribution, chance } from './roll.mjs'
const { world } = JSON.parse(readFileSync(new URL('../../../design/playtest/edition-1/cards/cards.json', import.meta.url)))
const rng = seed => { const t = (seed + 0x6d2b79f5) | 0, a = Math.imul(t ^ (t >>> 15), 1 | t), b = (a + Math.imul(a ^ (a >>> 7), 61 | a)) ^ a; return [((b ^ (b >>> 14)) >>> 0) / 4294967296, t] }
const MIXES = {
  fighter: { Assault: .55, Protect: .2, Maneuver: .15, Support: .05, Pressure: .05 },
  investigator: { Discover: .45, Deceive: .1, Support: .15, Pressure: .1, Maneuver: .1, Manipulate: .1 },
  rescuer: { Protect: .3, Maneuver: .25, Recover: .2, Support: .15, Manipulate: .1 },
  talker: { Support: .35, Pressure: .25, Deceive: .15, Discover: .2, Protect: .05 } }
const share = mix => Object.entries(mix).reduce((s, [verb, p]) => s + p * world.filter(c => c.draw.includes(verb)).length / world.length, 0)
const pick = (mix, u) => Object.entries(mix).reduce(([found, left], [verb, p]) => found ? [found, left] : left < p ? [verb, 0] : [null, left - p], [null, u])[0]
const evening = (mix, turns, win) => seed => Array.from({ length: turns }).reduce(([drawn, s]) => {
  const [u, a] = rng(s), [w, b] = rng(a), [c, d] = rng(b)
  const card = world[Math.floor(c * world.length)]
  return [drawn + (w < win && card.draw.includes(pick(mix, u)) ? 1 : 0), d] }, [0, seed])[0]
const win = chance(distribution({ rating: 5, target: 18, resolve: 1 }), o => o.total >= 18) * .3 + chance(distribution({ rating: 2, target: 18 }), o => o.total >= 18) * .7
console.log(`10 rolls an evening, each under a different World card; average success ${(100 * win).toFixed(0)}%`)
Object.entries(MIXES).forEach(([name, mix]) => { const n = 20000, runs = Array.from({ length: n }, (_, i) => evening(mix, 10, win)(i * 7919 + 1927))
  console.log(name.padEnd(13), `a success draws ${(100 * share(mix)).toFixed(0)}% of the time; cards drawn in an evening: average ${(runs.reduce((a, b) => a + b, 0) / n).toFixed(2)}, none ${(100 * runs.filter(x => !x).length / n).toFixed(0)}%`) })

// Two ways to speed it up: one free card when danger starts (twice an evening), or a draw on any extra.
const freeCard = 2
console.log('\nAverage cards drawn in an evening: now, with a free card each time danger starts (twice), with a draw on any extra as well')
const extra = chance(distribution({ rating: 5, target: 18, resolve: 1 }), o => o.total >= 28) * .3 + chance(distribution({ rating: 2, target: 18 }), o => o.total >= 28) * .7
Object.entries(MIXES).forEach(([name, mix]) => { const now = 10 * win * share(mix)
  console.log(name.padEnd(13), now.toFixed(1), (now + freeCard).toFixed(1), (now + 10 * extra * (1 - share(mix))).toFixed(1)) })
