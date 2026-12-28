// How long the Warehouse's danger lasts and what it costs, before and after the change of December 28.
// Seeded; state in, state out. Everyone spends up to 1 Resolve on a roll they'd otherwise miss, and works on the most urgent job left.
import { act, mulberry } from './skirmish.mjs'
// Left out: Lane, smoke, cards, blocking for a friend, and every way of saving Tomas except pulling or winching him. `heldNew` is the rule in the adventure now.

const RULES = {
  before: { pulls: 1, extraPull: true, chain: { rating: 3, harm: 0, quay: false }, strawEnds: true },
  // The same rules, by a group that ties a rope on and winches. `free` is how it was first written: one roll, nobody in reach.
  ropeFree: { pulls: 1, rope: 'free', extraPull: false, chain: { rating: 5, harm: 1, quay: false }, strawEnds: false, needBoth: true },
  rope:   { pulls: 2, rope: 'guided', extraPull: false, chain: { rating: 5, harm: 1, quay: true, drags: true }, strawEnds: false, needBoth: true, refire: true },
  // What the blind tables did: hold the chain first, every exchange. `heldOld` cancels every swing, and an extra covers the next exchange.
  // `heldNew` swings twice from the second exchange, a hold stops one swing, and a swing already announced still lands after the last pull.
  heldOld: { pulls: 2, holdFirst: true, holdLasts: true, swings: () => 1, stops: 9, chain: { rating: 5, harm: 1, quay: true, drags: true }, needBoth: true },
  heldNew: { pulls: 2, holdFirst: true, swings: n => n < 2 ? 1 : 2, stops: 1, lands: true, chain: { rating: 5, harm: 1, quay: true, drags: true }, needBoth: true },
  new:    { pulls: 2, swings: n => n < 2 ? 1 : 2, stops: 1, lands: true, chain: { rating: 5, harm: 1, quay: true, drags: true }, needBoth: true },
  after:  { pulls: 2, extraPull: false, chain: { rating: 5, harm: 1, quay: true, drags: true }, strawEnds: false, needBoth: true },
}
// Jobs in order of urgency. `target` is before bonuses; +3 is for help or something prepared.
const jobs = (s, r) => [
  r.holdFirst && !s.held && s.tomas < r.pulls && { id: 'hold', target: 18, bonus: 0 },
  s.fire && !s.fireOut && { id: 'fire', target: 18, bonus: 0 },
  !s.drive && { id: 'lever', target: 18, bonus: 3 },
  r.rope && !s.tied && { id: 'tie', free: true },
  r.rope && s.tied && s.tomas < r.pulls && { id: 'pull', target: 12, bonus: 0 },
  r.rope === 'guided' && s.tied && s.tomas < r.pulls && { id: 'guide', free: true },
  !r.rope && s.tomas < r.pulls && { id: 'pull', target: s.drive && !s.fire ? 12 : 18, bonus: 3 },
  !s.fire && !s.straw && (r.needBoth || !s.drive) && { id: 'straw', target: 18, bonus: 0 },
  s.family < 1 && { id: 'family', target: 12, bonus: 0 },
  !r.holdFirst && s.tomas < r.pulls && { id: 'hold', target: 18, bonus: 0 },
].filter(Boolean)
const rate = rng => rng() < .4 ? 5 : 2   // how well a job suits whoever takes it
const spendOf = p => Math.min(1, p.resolve)
const hit = (total, base) => Math.min(3, base + Math.floor((total - 18) / 10))

const attempt = (rng, r) => (s, i) => {
  const p = s.people[i], open = jobs(s, r).filter(j => !s.taken.includes(j.id))
  if (p.harm >= 2 || !open.length) return s
  const job = open[0]
  if (job.free) return { ...s, taken: [...s.taken, job.id], ...(job.id === 'tie' ? { tying: true } : { puller: i }) }
  const roll = act(rng, { rating: rate(rng) + job.bonus - (p.harm === 1 ? 2 : 0), target: job.target, budget: spendOf(p), cap: 1 })
  const people = s.people.map((x, k) => k === i ? { ...x, resolve: x.resolve - roll.spent } : x)
  const won = roll.total >= job.target, extra = roll.total >= job.target + 10
  const change = !won ? {} : {
    fire: { fireOut: true }, lever: { drive: true }, straw: { straw: true, ended: r.strawEnds }, family: { family: 1 }, hold: { held: true, holdNext: Boolean(r.holdLasts && extra) },
    pull: { tomas: s.tomas + (extra && r.extraPull ? 2 : 1), ...(r.rope ? {} : { puller: i }) },
  }[job.id]
  return { ...s, people, taken: [...s.taken, job.id], misses: s.misses + (won ? 0 : 1), puller: job.id === 'pull' && !r.rope ? i : s.puller, ...change }
}
const chain = (s, r, rng) => Array.from({ length: Math.max(0, (r.swings?.(s.turns + 1) ?? 1) - (s.held ? r.stops ?? 9 : 0)) }).reduce(x => swing(x, r, rng), s)
const swing = (s, r, rng) => {
  const near = s.puller ?? s.people.findIndex(p => p.harm < 2)
  if (near < 0 || !r.chain.quay || (s.tomas >= r.pulls && !(r.lands && s.puller !== null))) return s
  const roll = act(rng, { rating: r.chain.rating, target: 18, budget: 0, cap: 0 })
  if (roll.total < 18) return s
  const tomas = r.chain.drags && s.puller !== null && s.tomas < r.pulls ? Math.max(0, s.tomas - 1) : s.tomas
  const raw = hit(roll.total, r.chain.harm), p = s.people[near], soft = raw >= 2 ? Math.min(p.resolve, raw - 1) : 0
  return { ...s, tomas, people: s.people.map((x, k) => k === near ? { ...x, resolve: x.resolve - soft, harm: Math.max(x.harm, raw - soft) } : x) }
}
const clock = (s, r) => {
  const burning = !s.fireOut && !s.ended && (s.fire || (r.needBoth ? !(s.drive && s.straw) && (!s.straw || s.strawAge >= 1) : !s.drive && (!s.straw || s.strawAge >= 1)))
  return { ...s, fire: s.fire || burning, tick: s.tick + (burning ? 1 : 0), strawAge: s.strawAge + (s.straw ? 1 : 0) }
}
const over = (s, r) => s.tomas >= r.pulls && s.family >= 1 && (s.fireOut || (s.drive && !s.fire && (s.straw || !r.needBoth)) || s.ended) || s.tick >= 4 || s.turns >= 10
const exchange = (s, r, rng) => {
  const acted = s.people.map((_, i) => i).reduce(attempt(rng, r), { ...s, taken: [], held: Boolean(s.holdNext), holdNext: false, puller: null })
  const after = clock(chain(acted, r, rng), r)
  return { ...after, tied: after.tied || Boolean(acted.tying), turns: s.turns + 1 }
}
const run = (r, players, resolve, rng) => {
  const go = s => over(s, r) ? s : go(exchange(s, r, rng))
  return go({ people: Array.from({ length: players }, () => ({ resolve, harm: -1 })), drive: false, straw: false, strawAge: 0, ended: false, fire: false, fireOut: false, tomas: 0, family: 0, tick: 0, turns: 0, misses: 0 })
}
const pct = (xs, f) => `${Math.round(100 * xs.filter(f).length / xs.length)}%`.padStart(6)
const avg = (xs, f) => (xs.reduce((a, x) => a + f(x), 0) / xs.length).toFixed(1).padStart(6)
const rng = mulberry(1927), trials = 10000
console.log('rules    players resolve | exchanges one   fire  seriousHurt grievous+ Tomas lost  Resolve spent (group)')
Object.entries(RULES).forEach(([name, r]) => [3, 4, 5, 6].forEach(n => [3, 1].forEach(resolve => {
  const xs = Array.from({ length: trials }, () => run(r, n, resolve, rng))
  console.log(name.padEnd(8), String(n).padStart(6), String(resolve).padStart(7), ' |', avg(xs, x => x.turns), pct(xs, x => x.turns === 1), pct(xs, x => x.fire), pct(xs, x => x.people.some(p => p.harm >= 1)), '    ', pct(xs, x => x.people.some(p => p.harm >= 2)), pct(xs, x => x.tomas < r.pulls), avg(xs, x => n * resolve - x.people.reduce((a, p) => a + p.resolve, 0)))
})))
