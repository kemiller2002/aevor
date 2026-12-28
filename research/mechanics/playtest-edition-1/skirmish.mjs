// Seeded skirmish simulation for Playtest Edition 1. State in, state out: no shared mutation.
// Every rule constant is in RULES so a rejected alternative can be replayed.
import { writeFileSync } from 'node:fs'
const LEVELS = ['minor', 'serious', 'grievous', 'mortal']
export const RULES = {
  step: 10,            // each full `step` over the target raises harm one level
  cuts: null,          // or explicit cut points, e.g. [5,10,20] for the owner's candidate table
  block: 'then',       // 'then': a missed block leaves the attack to roll; 'replace': W1.2d; 'none'
  soak: true,          // 1 Resolve lowers one harm by one level
  landing: 'after',    // 'after': players act first and taking out a foe cancels its announced threat.
                       // 'together': the threat still lands unless blocked or stopped with a spare extra.
  minorsPerSerious: 3, // a third minor harm in one fight counts as serious (0 = never)
  breaksAt: 0.5,       // ordinary foes quit once more than this share of the original group is out
  cap: 2,
}
export const mulberry = seed => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
const d20 = rng => 1 + Math.floor(rng() * 20)
// -> { total, spent }
export const act = (rng, { rating, target, budget, cap = 2 }) => {
  const chain = (total, raw) => raw >= 15 ? (next => chain(total + next, next))(d20(rng)) : total
  const first = d20(rng)
  const pay = (total, spent) => total >= target || spent >= Math.min(budget, cap) ? { total, spent }
    : (raw => pay(chain(total + Math.max(10, raw), raw), spent + 1))(d20(rng))
  return pay(chain(rating + first, first), 0)
}
export const levelFor = (rules, margin, base, ceiling) =>
  Math.min(ceiling, base + (rules.cuts ? rules.cuts.filter(c => margin >= c).length : Math.floor(margin / rules.step)))
const WEAPON = { fists: { base: 0, ceiling: 1 }, hand: { base: 0, ceiling: 3 }, gun: { base: 1, ceiling: 3 } }
const pcs = (resolve, ratings, weapons) => ratings.map((fight, i) => ({ fight, resolve, weapon: weapons[i], harm: -1, minors: 0, hits: [], spent: 0, down: false }))
const up = xs => xs.filter(x => !x.down)
// An injury that affects the action: one step up the ladder.
const harder = (target, hurt = 0) => hurt ? (target < 18 ? 18 : target < 25 ? 25 : 32) : target
const patch = (xs, target, change) => xs.map(x => x === target ? { ...x, ...change } : x)

// Only when sc.hurts is set: the share of serious and grievous injuries that affect the way this person fights.
const hurtBy = (rng, sc, v, level) => sc.hurts && level >= 1 && level <= 2 && rng() < sc.hurts ? { hurt: Math.max(v.hurt ?? 0, level) } : {}

// One exchange: players act in turn, then every remaining threat resolves.
const exchange = (rng, rules, sc, state) => {
  const ordinary = f => !f.named
  // players: `blockers` most capable hold back to block; others attack
  const attackers = state.party.map((p, i) => i).filter(i => !state.party[i].down)
  const blockers = new Set(sc.blockers ? attackers.slice(-sc.blockers) : [])
  const afterAttacks = attackers.filter(i => !blockers.has(i)).reduce((st, i) => {
    const p = st.party[i], foe = up(st.foes)[0]
    if (!foe) return st
    const habit = p.spend ?? sc.spend, budget = habit === 'free' ? p.resolve : habit === 'keep1' ? Math.max(0, p.resolve - 1) : 0
    const plain = foe.target ?? sc.usual ?? 18, target = harder(foe.cover ? 25 : plain, p.hurt)
    if (p.hurt >= 2) return st // a grievous injury to the fighting arm: no attack
    const { total, spent } = act(rng, { rating: p.fight, target, budget, cap: rules.cap })
    const party = patch(st.party, p, { resolve: p.resolve - spent, spent: p.spent + spent })
    if (total < target) return { ...st, party }
    const w = WEAPON[p.weapon], raw = levelFor(rules, total - target, w.base, w.ceiling)
    const needed = foe.named ? 2 : 1, extras = rules.cuts ? rules.cuts.filter(c => total - target >= c).length : Math.floor((total - target) / rules.step)
    const stopped = extras > Math.max(0, needed - w.base)
    const armoured = raw - (foe.armour ?? 0)
    const soaks = foe.named && foe.resolve > 0 && armoured >= (foe.great ? 2 : 1) && rules.soak // great foes usually let serious harm through
    const level = armoured - (soaks ? 1 : 0)
    const minors = foe.minors + (level === 0 ? 1 : 0)
    // Great foe: each serious harm removes one threat; out when grievous or no threats remain. Minor harm does nothing.
    // Named foe: out when grievous or at a second serious (every third minor counts as serious). Ordinary: serious, or two minors.
    const wounds = foe.serious + (level === 1 ? 1 : 0) + (!foe.great && level === 0 && minors % 3 === 0 ? 1 : 0)
    const threats = foe.great ? foe.maxThreats - wounds : foe.threats
    const down = foe.great ? level >= 2 || threats <= 0 : foe.named ? level >= 2 || wounds >= 2 : level >= 1 || minors >= 2
    return { ...st, party, foes: patch(st.foes, foe, { minors, threats, serious: foe.named ? wounds : foe.serious, resolve: foe.resolve - (soaks ? 1 : 0), stopped: foe.stopped || stopped, down }) }
  }, { ...state, foes: state.foes.map(f => ({ ...f, stopped: false })) })
  const standing = up(afterAttacks.foes)
  const broken = !sc.fanatic && 1 - standing.length / sc.foes.length > rules.breaksAt && !standing.some(f => f.named)
  const finished = !standing.length || broken
  if (finished && rules.landing === 'after') return { ...afterAttacks, over: true }
  // Makers are fixed when the threats are announced: named foes first, then one ordinary foe per `perThreat`.
  const announced = rules.landing === 'after' ? standing : up(state.foes)
  const makers = [...announced.filter(f => f.named).flatMap(f => Array(f.threats ?? 1).fill(f)), ...announced.filter(ordinary).filter((_, i) => i % sc.perThreat === 0)]
  const threats = makers.map(f => afterAttacks.foes[(rules.landing === 'after' ? afterAttacks.foes : state.foes).indexOf(f)]).filter(f => !f.stopped)
  const blocksLeft = [...blockers]
  // Each maker is looked up again as its threat resolves, so Resolve spent on one threat is gone for the next.
  const seats = threats.map(f => afterAttacks.foes.indexOf(f))
  return seats.reduce((st, seat, n) => {
    const foe = st.foes[seat]
    const alive = up(st.party); if (!alive.length) return { ...st, over: true }
    const victimIdx = st.party.indexOf(alive[sc.focus ? 0 : (n + st.round) % alive.length])
    const blockerIdx = rules.block === 'none' ? undefined : blocksLeft.shift()
    const blocker = blockerIdx === undefined ? null : st.party[blockerIdx]
    const guard = blocker && !blocker.down ? act(rng, { rating: blocker.fight, target: sc.usual ?? 18, budget: sc.spend === 'none' ? 0 : blocker.resolve, cap: rules.cap }) : null
    const party1 = guard ? patch(st.party, blocker, { resolve: blocker.resolve - guard.spent, spent: blocker.spent + guard.spent }) : st.party
    const st1 = { ...st, party: party1, attacks: st.attacks + 1 }
    if (guard && guard.total >= (sc.usual ?? 18)) return st1
    const target = sc.cover ? 25 : sc.usual ?? 18
    const hit = guard && rules.block === 'replace' ? { total: target + 5, spent: 0 }
      : act(rng, { rating: foe.fight, target, budget: foe.resolve, cap: 1 })
    const foes = patch(st1.foes, foe, { resolve: foe.resolve - hit.spent })
    if (hit.total < target) return { ...st1, foes }
    const w = WEAPON[foe.weapon], raw = levelFor(rules, hit.total - target, w.base, w.ceiling)
    const v = st1.party[victimIdx], soaks = rules.soak && v.resolve > 0 && raw >= 2 && sc.spend !== 'none'
    const softened = raw - (soaks ? 1 : 0)
    const minors = v.minors + (softened === 0 ? 1 : 0)
    const level = softened === 0 && rules.minorsPerSerious && minors % rules.minorsPerSerious === 0 ? 1 : softened
    return { ...st1, foes, hits: st1.hits + 1, first: st1.first ?? raw,
      party: patch(st1.party, v, { ...hurtBy(rng, sc, v, level), resolve: v.resolve - (soaks ? 1 : 0), spent: v.spent + (soaks ? 1 : 0), harm: Math.max(v.harm, level), minors, hits: v.hits.concat(level), ...(level === 3 ? { dyingSince: st.round } : {}),
        down: level === 3 || (level === 2 && v.harm >= 2) }) }
  }, { ...afterAttacks, round: afterAttacks.round + 1, over: finished })
}
export const fight = (rng, rules, sc) => {
  const start = { party: sc.people ?? pcs(sc.resolve, sc.ratings, sc.weapons), foes: sc.foes.map(f => ({ minors: 0, serious: 0, resolve: 0, down: false, ...f })), round: 0, attacks: 0, hits: 0, over: false }
  const go = st => st.over || st.round >= 12 || !up(st.party).length ? st : go(exchange(rng, rules, sc, st))
  return go(start)
}
export const summarise = (rules, sc, trials, seed) => {
  const rng = mulberry(seed)
  const runs = Array.from({ length: trials }, () => fight(rng, rules, sc))
  const mean = f => runs.reduce((s, r) => s + f(r), 0) / trials
  const size = sc.ratings.length
  return {
    exchanges: mean(r => r.round), won: mean(r => +(r.over && up(r.party).length > 0)),
    anyGrievous: mean(r => +r.party.some(p => p.harm >= 2)), anyMortal: mean(r => +r.party.some(p => p.harm === 3)),
    pcMortal: mean(r => r.party.filter(p => p.harm === 3).length / size), untouched: mean(r => +r.party.every(p => p.harm < 0)),
    seriousPlus: mean(r => r.party.filter(p => p.harm >= 1).length / size), spent: mean(r => r.party.reduce((s, p) => s + p.spent, 0)),
    broke: mean(r => r.party.filter(p => p.resolve === 0).length / size) }
}
const thugs = (n, weapon) => Array.from({ length: n }, () => ({ fight: 3, weapon }))
const party = { ratings: [5, 5, 2, 2], weapons: ['gun', 'hand', 'hand', 'fists'], resolve: 3, spend: 'keep1', perThreat: 2 }
export const SCENES = {
  'brawl, 4 thugs with clubs': { ...party, foes: thugs(4, 'hand') },
  'brawl, one player blocks': { ...party, foes: thugs(4, 'hand'), blockers: 1 },
  'fists only, 4 dockhands': { ...party, weapons: Array(4).fill('fists'), foes: thugs(4, 'fists') },
  'gunfight in the open, 4 gunmen': { ...party, foes: thugs(4, 'gun') },
  'gunfight, both in cover': { ...party, cover: true, foes: thugs(4, 'gun').map(f => ({ ...f, cover: true })) },
  'named courier (+5, 2 Resolve) and 2 thugs': { ...party, foes: [...thugs(2, 'hand'), { fight: 5, weapon: 'gun', named: true, resolve: 2 }] },
  'three named duellists (+5, 1 Resolve)': { ...party, foes: Array.from({ length: 3 }, () => ({ fight: 5, weapon: 'hand', named: true, resolve: 1 })) },
  'creature: +5, tough hide, 2 threats, 2 Resolve': { ...party, foes: [{ fight: 5, weapon: 'gun', named: true, great: true, resolve: 2, armour: 1, threats: 2, maxThreats: 2 }] },
  'great foe: hide, 2 threats, 4 Resolve': { ...party, foes: [{ fight: 5, weapon: 'gun', named: true, great: true, resolve: 4, armour: 1, threats: 2, maxThreats: 2 }] },
  'great foe, party of six': { ...party, ratings: [5, 5, 2, 2, 2, 2], weapons: ['gun', 'hand', 'hand', 'fists', 'hand', 'fists'], foes: [{ fight: 5, weapon: 'gun', named: true, great: true, resolve: 6, armour: 1, threats: 3, maxThreats: 3 }] },
  'great foe, party of three': { ...party, ratings: [5, 2, 2], foes: [{ fight: 5, weapon: 'gun', named: true, great: true, resolve: 3, armour: 1, threats: 2, maxThreats: 2 }] },
  'great foe, nobody spends': { ...party, spend: 'none', foes: [{ fight: 5, weapon: 'gun', named: true, great: true, resolve: 4, armour: 1, threats: 2, maxThreats: 2 }] },
  'great foe, 3 threats, 4 Resolve': { ...party, foes: [{ fight: 5, weapon: 'gun', named: true, great: true, resolve: 4, armour: 1, threats: 3, maxThreats: 3 }] },
  'great foe, 3 threats, no hide': { ...party, foes: [{ fight: 5, weapon: 'gun', named: true, great: true, resolve: 4, threats: 3, maxThreats: 3 }] },
  'great foe at target 25': { ...party, foes: [{ fight: 5, weapon: 'gun', named: true, great: true, resolve: 4, threats: 2, maxThreats: 2, target: 25 }] },
  'great foe, party blocks with one': { ...party, blockers: 1, foes: [{ fight: 5, weapon: 'gun', named: true, great: true, resolve: 4, armour: 1, threats: 3, maxThreats: 3 }] },
  'creature, all attack with +5': { ...party, ratings: [5, 5, 5, 5], weapons: Array(4).fill('gun'), foes: [{ fight: 5, weapon: 'gun', named: true, great: true, resolve: 2, armour: 1, threats: 2, maxThreats: 2 }] },
  'twelve thugs, one threat per three': { ...party, perThreat: 3, foes: thugs(12, 'hand') },
  'eight thugs': { ...party, foes: thugs(8, 'hand') },
  'no combat specialist, 4 thugs': { ...party, ratings: [2, 2, 2, 2], weapons: Array(4).fill('hand'), foes: thugs(4, 'hand') },
  'party with no Resolve, 4 thugs': { ...party, resolve: 0, foes: thugs(4, 'hand') },
  'hoarding party (never spends), 4 thugs': { ...party, spend: 'none', foes: thugs(4, 'hand') },
  'free spending party, 4 thugs': { ...party, spend: 'free', foes: thugs(4, 'hand') },
  'two players block, 4 thugs': { ...party, foes: thugs(4, 'hand'), blockers: 2 },
  'two block with no Resolve, 4 thugs': { ...party, resolve: 0, foes: thugs(4, 'hand'), blockers: 2 },
  'every foe attacks separately, 4 thugs': { ...party, perThreat: 1, foes: thugs(4, 'hand') },
  '3 players, 4 thugs': { ...party, ratings: [5, 2, 2], foes: thugs(4, 'hand') },
  '6 players, 4 thugs': { ...party, ratings: [5, 5, 2, 2, 2, 2], weapons: ['gun', 'hand', 'hand', 'fists', 'hand', 'fists'], foes: thugs(4, 'hand') },
}
export const VARIANTS = {
  'every 10 (PE1)': RULES,
  'owner candidate cuts 5/10/20': { ...RULES, cuts: [5, 10, 20] },
  'every 10, no Resolve soak': { ...RULES, soak: false },
  'threats land even if the maker is out (rejected)': { ...RULES, landing: 'together' },
  'W1.2d replacement block': { ...RULES, block: 'replace' },
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const trials = Number(process.argv[2] ?? 5000), seed = 1927
  const results = Object.entries(VARIANTS).flatMap(([variant, rules]) =>
    Object.entries(SCENES).map(([scene, sc]) => ({ variant, scene, ...summarise(rules, sc, trials, seed) })))
  writeFileSync(new URL('./skirmish-results.json', import.meta.url), JSON.stringify({ trials, seed, rules: VARIANTS, scenes: SCENES, results }, null, 1))
  const f = x => (100 * x).toFixed(0).padStart(4)
  Object.keys(VARIANTS).forEach(v => { console.log(`\n${v}\n${'scene'.padEnd(44)} exch  won  anyGriev anyMortal pcMortal pcSer+ spent broke untouched`)
    results.filter(r => r.variant === v).forEach(r => console.log(r.scene.padEnd(44), r.exchanges.toFixed(1), f(r.won), '    ', f(r.anyGrievous), '   ', f(r.anyMortal), '   ', f(r.pcMortal), '  ', f(r.seriousPlus), r.spent.toFixed(1).padStart(5), f(r.broke), '  ', f(r.untouched))) })
}
