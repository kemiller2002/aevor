// A long campaign, one section after another. Seeded; state in, state out.
// Every person keeps their Resolve, ratings and injuries from section to section.
// Assumptions are listed in CAMPAIGN and in README.md. They are guesses about play, not data.
import { writeFileSync } from 'node:fs'
import { act, fight, mulberry, RULES } from './skirmish.mjs'

export const CAMPAIGN = {
  sections: 12, usual: 18,
  rolls: 8,                                   // rolls that matter, per person, per section, outside fights
  targets: [[12, .3], ['usual', .6], [25, .1]],
  uses: [['best', .5], ['second', .3], ['other', .12], ['odd', .08]], // which rating a roll calls for
  vital: .35,                                 // share of rolls a careful player thinks are worth Resolve
  fights: [[1, .7], [2, .15], [0, .15]],      // fights in a section
  hurts: .4,                                  // share of injuries that affect a given kind of action
  lesson: .5,                                 // chance of the extra Resolve for a costly lesson
  award: 2, floor: 0, reserve: 1, prices: { new: 2, first: 1, five: 4, eight: 8 }, marks: false,
}
const thugs = (n, weapon) => Array.from({ length: n }, () => ({ fight: 3, weapon }))
const FOES = [
  [thugs(4, 'hand'), .45], [thugs(8, 'hand'), .15], [thugs(4, 'gun'), .15],
  [[...thugs(2, 'hand'), { fight: 5, weapon: 'gun', named: true, resolve: 2 }], .15],
  [[{ fight: 5, weapon: 'gun', named: true, great: true, resolve: 4, armour: 1, threats: 2, maxThreats: 2 }], .1]]

// How four kinds of player use Resolve. `spend` is what they use on rolls that matter, `keep` what they hold back.
export const PLAYERS = {
  bold:     { spend: 'any', keep: 0, fight: 'free' },
  balanced: { spend: 'vital', keep: 1, fight: 'keep1' },
  careful:  { spend: 'vital', keep: 2, fight: 'keep1' },
  hoarder:  { spend: 'never', keep: 99, fight: 'hoard' },
}
const pick = (u, table) => table.reduce(([found, left], [value, p]) => found !== undefined ? [found, left] : left < p ? [value, 0] : [undefined, left - p], [undefined, u])[0] ?? table.at(-1)[0]
const step = target => target < 18 ? 18 : target < 25 ? 25 : 32
const mean = xs => xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0
const person = (style, i) => ({ style, best: 5, second: 2, other: 0, extra: 0, bought: 0, waited: 0, big: 0, marks: 0, resolve: 3, wounds: [], fighter: i < 2, weapon: ['gun', 'hand', 'hand', 'fists'][i], ever: 0, dead: 0 })

// wounds: { level, left } where left counts section ends until it is gone
const affects = (rng, cfg, wounds) => wounds.reduce((worst, w) => Math.max(worst, rng() < cfg.hurts ? w.level : 0), 0)
const oneRoll = (rng, cfg) => ({ p, log }) => {
  const use = pick(rng(), cfg.uses), asked = pick(rng(), cfg.targets), base = asked === 'usual' ? cfg.usual : asked
  const vital = rng() < cfg.vital, hurt = affects(rng, cfg, p.wounds)
  if (hurt >= 2) return { p, log: log.concat({ won: false, vital, paid: 0 }) }
  const { spend, keep } = PLAYERS[p.style]
  const budget = spend === 'any' || (spend === 'vital' && vital) ? Math.max(0, p.resolve - keep) : 0
  const target = hurt ? step(base) : base
  // 'odd' is something you never trained for, unless one of your extra +2s happens to cover it (one in four each).
  const rating = use === 'odd' ? (rng() < Math.min(1, p.extra / 4) ? 2 : 0) : p[use]
  const { total, spent } = act(rng, { rating, target, budget, cap: 2 })
  return { p: { ...p, resolve: p.resolve - spent }, log: log.concat({ won: total >= target, vital, paid: spent }) }
}
const manyRolls = (rng, cfg, p, n) => Array.from({ length: n }).reduce(oneRoll(rng, cfg), { p, log: [] })

// After a fight: friends treat the dying. Someone with Medicine is in the group. A death needs time to run out.
const rescue = (rng, cfg, end, f) => {
  if (f.harm !== 3) return { saved: true, resolve: f.resolve }
  const helpers = end.party.filter(x => !x.down), purse = Math.max(0, ...helpers.map(x => x.resolve)), late = end.round - 1 - f.dyingSince
  if (!helpers.length) return { saved: false, resolve: f.resolve }
  if (late <= 0) return { saved: true, resolve: f.resolve }
  // The fight went on: one attempt at 18 before time runs out, and one more for each point used to hold on.
  const tries = 1 + Math.min(f.resolve, late), n = Array.from({ length: tries }, () => act(rng, { rating: 2, target: cfg.usual, budget: Math.min(1, purse), cap: 1 }).total >= cfg.usual).indexOf(true)
  return n < 0 ? { saved: false, resolve: f.resolve - (tries - 1) } : { saved: true, resolve: f.resolve - n }
}
const oneFight = (rng, cfg) => ({ group, log }) => {
  const people = group.map(p => ({ fight: p.fighter ? p.best : p.second, resolve: p.resolve, weapon: p.weapon, harm: -1, minors: 0, hits: [], spent: 0, down: false, spend: PLAYERS[p.style].fight, hurt: affects(rng, cfg, p.wounds) }))
  const end = fight(rng, RULES, { people, ratings: people.map(p => p.fight), foes: pick(rng(), FOES), usual: cfg.usual, spend: 'keep1', perThreat: 2, hurts: cfg.hurts })
  const after = group.map((p, i) => { const f = end.party[i], r = rescue(rng, cfg, end, f)
    const fresh = f.hits.filter(h => h === 1 || h === 2).concat(f.harm === 3 && r.saved ? [2] : []).map(level => ({ level, left: level }))
    return { ...p, resolve: r.resolve, wounds: p.wounds.concat(fresh), dead: p.dead + (r.saved ? 0 : 1), lost: !r.saved } })
  return { group: after.map(p => p.lost ? { ...person(p.style, group.findIndex(g => g === p)), ...revive(p) } : p), log: log.concat({ lost: end.party.every(p => p.down), died: after.filter(p => p.lost).length }) }
}
// A new character: starting ratings and 3 Resolve, keeping the player's habits and place in the group.
const revive = p => ({ fighter: p.fighter, weapon: p.weapon, dead: p.dead, ever: p.ever, wounds: [], lost: false })

// What people save for: the cheap new +2, then the second skill to +5, then the best to +8, then more +2s.
// Someone who has waited two sections without affording it buys another +2 instead, if they can.
const wish = (cfg, p) => p.bought === 0 ? { cost: Math.min(cfg.prices.first, cfg.prices.new), gain: { other: 2 } }
  : p.second < 5 ? { cost: cfg.prices.five, gain: { second: 5 } } : p.best < 8 ? { cost: cfg.prices.eight, gain: { best: 8 } }
  : { cost: cfg.prices.new, gain: { extra: p.extra + 1 } }
const sectionEnd = (rng, cfg) => p => {
  const lesson = rng() < cfg.lesson ? 1 : 0
  const purse = cfg.marks ? Math.max(p.resolve, 3) : Math.max(p.resolve, cfg.floor) + cfg.award + lesson
  const marks = p.marks + (cfg.marks ? 1 + lesson : 0)
  const affords = w => cfg.marks ? marks >= w.cost : purse - w.cost >= cfg.reserve
  const dream = wish(cfg, p), small = { cost: cfg.prices.new, gain: { extra: p.extra + 1 } }
  const want = affords(dream) || p.waited < 2 ? dream : small, can = affords(want)
  return { ...p, waited: can ? 0 : p.waited + 1, big: p.big + (can && (want.gain.second || want.gain.best) ? 1 : 0), ...(can ? { ...want.gain, bought: p.bought + 1, ever: p.ever + 1 } : {}),
    resolve: can && !cfg.marks ? purse - want.cost : purse, marks: can && cfg.marks ? marks - want.cost : marks,
    wounds: p.wounds.map(w => ({ level: w.level === 2 ? 1 : w.level, left: w.left - 1 })).filter(w => w.left > 0) }
}
const section = (rng, cfg) => ({ group, history }) => {
  const half = Math.floor(cfg.rolls / 2)
  const before = group.map(p => manyRolls(rng, cfg, p, half))
  const n = pick(rng(), cfg.fights)
  const fought = Array.from({ length: n }).reduce(oneFight(rng, cfg), { group: before.map(b => b.p), log: [] })
  const after = fought.group.map(p => manyRolls(rng, cfg, p, cfg.rolls - half))
  const row = group.map((p, i) => ({ start: p.resolve, hurt: p.wounds.length > 0, empty: after[i].p.resolve === 0, log: before[i].log.concat(after[i].log) }))
  return { group: after.map(a => sectionEnd(rng, cfg)(a.p)), history: history.concat([{ row, fights: fought.log }]) }
}
export const play = (rng, cfg, styles) => Array.from({ length: cfg.sections }).reduce(
  (st, _, n) => { const next = section(rng, cfg)(st); return { ...next, bought: st.bought.concat([next.group.map(p => p.ever)]) } },
  { group: styles.map(person), history: [], bought: [] })

// -> one row per player
export const measure = (cfg, styles, trials, seed) => {
  const rng = mulberry(seed), runs = Array.from({ length: trials }, () => play(rng, cfg, styles))
  const third = Math.floor(cfg.sections / 3)
  const logs = (i, from, to) => runs.flatMap(r => r.history.slice(from, to).flatMap(h => h.row[i].log))
  return styles.map((style, i) => { const rows = runs.flatMap(r => r.history.map(h => h.row[i])), all = logs(i, 0, cfg.sections)
    return { style, early: mean(logs(i, 0, third).map(l => +l.won)), late: mean(logs(i, cfg.sections - third, cfg.sections).map(l => +l.won)),
      vital: mean(all.filter(l => l.vital).map(l => +l.won)), empty: mean(rows.map(r => +r.empty)), hurt: mean(rows.map(r => +r.hurt)),
      at4: mean(runs.map(r => r.bought[3][i])), end: mean(runs.map(r => r.bought.at(-1)[i])), big: mean(runs.map(r => r.group[i].big)), purse: mean(runs.map(r => r.group[i].resolve)),
      died: mean(runs.map(r => r.group[i].dead)) } })
}
export const VERSIONS = {
  'PE1 as written': {},
  'award 3': { award: 3 },
  'top up to 3, then award': { floor: 3 },
  'top up to 2, then award': { floor: 2 },
  'cheaper: +5 costs 3, +8 costs 6': { prices: { new: 2, first: 1, five: 3, eight: 6 } },
  'top up to 3, award 1': { floor: 3, award: 1 },
  'separate marks, Resolve back to 3': { marks: true },
  '15 as the usual target': { usual: 15 },
  '15 and top up to 3': { usual: 15, floor: 3 },
  'hard campaign: two fights every section': { fights: [[2, 1]] },
  'hard campaign, top up to 3': { fights: [[2, 1]], floor: 3 },
  'quiet campaign: no fights': { fights: [[0, 1]] },
  'long sections: 16 rolls': { rolls: 16 },
  'long sections, top up to 3': { rolls: 16, floor: 3 },
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const trials = Number(process.argv[2] ?? 1500), seed = 1927, styles = Object.keys(PLAYERS)
  const pc = x => (100 * x).toFixed(0).padStart(4)
  // Every table seats one of each kind of player, and each kind takes each seat in turn.
  const seats = styles.map((_, k) => styles.map((_, i) => styles[(i + k) % styles.length]))
  const merge = rows => styles.map(s => { const mine = rows.flat().filter(r => r.style === s)
    return Object.fromEntries(Object.keys(mine[0]).map(k => [k, k === 'style' ? s : mean(mine.map(r => r[k]))])) })
  const results = Object.entries(VERSIONS).map(([name, change]) => { const cfg = { ...CAMPAIGN, ...change }
    return { name, rows: merge(seats.map((seat, k) => measure(cfg, seat, Math.ceil(trials / 4), seed + k))) } })
  console.log(`${trials} campaigns of ${CAMPAIGN.sections} sections, seed ${seed}. early/late = success in the first and last third. impt = success on rolls that matter most.\nempty = ends a section with no Resolve. hurt = starts a section injured. bought = improvements after 4 and 12 sections, and how many of those were +5 or +8. died = characters lost per player.`)
  results.forEach(({ name, rows }) => { console.log(`\n${name}\n${'player'.padEnd(10)} early late impt empty hurt | bought 4  12  big | purse died`)
    rows.forEach(r => console.log(r.style.padEnd(10), pc(r.early), pc(r.late), pc(r.vital), pc(r.empty), pc(r.hurt), ' |   ', r.at4.toFixed(1), r.end.toFixed(1), r.big.toFixed(1), '|', r.purse.toFixed(1).padStart(5), r.died.toFixed(2))) })
  writeFileSync(new URL('./campaign-results.json', import.meta.url), JSON.stringify({ trials, seed, assumptions: CAMPAIGN, players: PLAYERS, results }, null, 1))
}
