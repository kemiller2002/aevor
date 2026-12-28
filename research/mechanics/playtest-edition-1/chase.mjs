// How long the chase rule lasts and how it ends. Seeded; state in, state out.
import { act, mulberry } from './skirmish.mjs'

const MAX = 12
const share = (runs, test) => Math.round(100 * runs.filter(test).length / runs.length)
const mean = xs => xs.reduce((a, b) => a + b, 0) / xs.length

// Each exchange the driver rolls at 18: gain one area or lose one. `friends` try to slow the pursuers at 18, at +2.
// An extra gains one more area, and so does a friend who slows the pursuers. Two ahead escapes.
// Losing ground when level: under 'caught' the chase ends. Under 'rammed' it's serious harm to the vehicle, and the second one stops it.
// (The rule says a second harm to the same part, so real chases last a little longer than this.)
const RULES = { caught: 1, rammed: 2 }
const step = (state, sc, rng) => {
  const drive = act(rng, { rating: sc.driver, target: 18, budget: Math.min(state.resolve, sc.cap), cap: 1 })
  const helped = Array.from({ length: sc.friends }).filter(() => act(rng, { rating: 2, target: 18, budget: 0, cap: 0 }).total >= 18).length > 0
  const lead = state.lead + (drive.total >= 28 ? 2 : drive.total >= 18 ? 1 : -1) + (helped ? 1 : 0)
  return { lead: Math.max(0, lead), hits: state.hits + (lead < 0 ? 1 : 0), resolve: state.resolve - drive.spent, turns: state.turns + 1 }
}
const chase = (sc, rng) => {
  const over = s => s.lead >= 2 || s.hits >= RULES[sc.rule] || s.turns >= MAX
  const go = state => over(state) ? state : go(step(state, sc, rng))
  return go({ lead: sc.start, hits: 0, resolve: sc.resolve, turns: 0 })
}
const rng = mulberry(1927), trials = 20000
const cross = (...lists) => lists.reduce((rows, list) => rows.flatMap(r => list.map(x => [...r, x])), [[]])
console.log('rule   start driver friends resolve | escaped caught exchanges')
cross(['caught', 'rammed'], [0, 1], [0, 2, 5], [0, 1, 2], [0, 3]).forEach(([rule, start, driver, friends, resolve]) => {
  const runs = Array.from({ length: trials }, () => chase({ rule, start, driver, friends, resolve, cap: 1 }, rng))
  console.log(rule, String(start).padStart(5), `+${driver}`.padStart(6), String(friends).padStart(7), String(resolve).padStart(7), '|',
    `${share(runs, r => r.lead >= 2)}%`.padStart(7), `${share(runs, r => r.lead < 2 && r.hits >= RULES[rule])}%`.padStart(6), mean(runs.map(r => r.turns)).toFixed(1).padStart(9))
})
