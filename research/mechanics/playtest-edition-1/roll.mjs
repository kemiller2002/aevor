// Exact distribution of one Aevor action under the owner's 22 December 2026 direction:
// a raw 15+ earns a free additive die even after the target is met.
// Pure functions over probability maps (Map<total, probability>). No randomness here.
//
// policy.extendPastSuccess  false reproduces Warehouse W1.2d (stop on success)
// policy.stopAt             elective stop: once margin >= stopAt decline free dice (Infinity = never)
export const THRESHOLD = 15
export const FLOOR = 10
const DIE = Array.from({ length: 20 }, (_, i) => i + 1)
const CHAIN_LIMIT = 12 // 0.3^12 < 6e-7; the remaining mass is settled at its current total

const add = (map, key, p) => map.set(key, (map.get(key) ?? 0) + p)
const key = s => `${s.total}|${s.left}|${s.spent}|${s.free ? 1 : 0}`

// -> [{ total, spent, p }]
export const distribution = ({ rating, target, resolve = 0, cap = 2, extendPastSuccess = true, cancels = 0 }) => {
  const wantsFree = s => s.free && (extendPastSuccess || s.total < target)
  const wantsPaid = s => !wantsFree(s) && s.total < target && s.left > 0 && s.spent < cap
  const step = (states, first) => {
    const live = new Map(), done = []
    const put = (s, p) => { const k = key(s); const prev = live.get(k); live.set(k, { s, p: (prev?.p ?? 0) + p }) }
    states.forEach(({ s, p }) => {
      if (first) return DIE.forEach(d => put({ ...s, total: rating + d, free: d >= THRESHOLD }, p / 20))
      if (wantsFree(s)) return DIE.forEach(d => put({ ...s, total: s.total + d, free: d >= THRESHOLD }, p / 20))
      if (wantsPaid(s)) {
        // An opponent able to counter cancels the first commitment(s): the point is gone, no die.
        if (s.spent < cancels) return put({ ...s, left: s.left - 1, spent: s.spent + 1, free: false }, p)
        return DIE.forEach(d => put({ total: s.total + Math.max(FLOOR, d), left: s.left - 1, spent: s.spent + 1, free: d >= THRESHOLD }, p / 20))
      }
      done.push({ total: s.total, spent: s.spent, p })
    })
    return { live: [...live.values()], done }
  }
  const start = [{ s: { total: 0, left: resolve, spent: 0, free: false }, p: 1 }]
  const run = Array.from({ length: CHAIN_LIMIT }).reduce(
    ({ live, done }, _, i) => { const next = step(live, i === 0); return { live: next.live, done: done.concat(next.done) } },
    { live: start, done: [] })
  const settled = run.done.concat(run.live.map(({ s, p }) => ({ total: s.total, spent: s.spent, p })))
  const merged = new Map()
  settled.forEach(o => { const k = `${o.total}|${o.spent}`; merged.set(k, { ...o, p: (merged.get(k)?.p ?? 0) + o.p }) })
  return [...merged.values()]
}

export const chance = (outcomes, test) => outcomes.filter(test).reduce((sum, o) => sum + o.p, 0)
export const meanSpent = outcomes => outcomes.reduce((sum, o) => sum + o.p * o.spent, 0)

export const bands = (outcomes, target, cuts = [0, 5, 10, 20]) =>
  cuts.map((lo, i) => chance(outcomes, o => o.total - target >= lo && o.total - target < (cuts[i + 1] ?? Infinity)))
