// How long Section 3's night lasts and what it costs, after a good day and after a bad one. Seeded; state in, state out.
// Coordinated play: people take the most urgent open job. Up to 1 Resolve on a roll they'd miss, 1 to soften harm past serious (or serious too, with soften:'serious').
// Left out: cards, World bonuses, attacks, Lane, Tiny, wrong counts, players being pulled out of position by anything but The Pull.
import { act, mulberry } from './skirmish.mjs'
const D = { crate: 0, open: 1, hall: 2, lobby: 3, hung: 4 }
// slowTenant: a peaceful Tenant takes one exchange longer to carry the door. pushWaits: no push in the exchange the door is hung. Both only for four or more.
export const RULES = { slowTenant: 1, headStart: 0, pushWaits: 0, draftHung: 2, draftBefore: 1, draftFrom: 2, frameTarget: 18, tenantThreats: 1, tenantCarries: 1, boxes: 5, boxesForThree: 6, helperUpTo: 3, helperSure: 1, draft: 3, draftHarm: 1, push18: 18, pushes: 2, frameHolds: 1, strict: 0, talkLasts: 1, mergeOpen: true, guideFree: true, draftPer: 2, holdStops: 1, sameWound: .33, hallDoorCalmsTenant: true, wordsBad: 18, capPerPlayer: true }
const DAYS = {
  good: { door: D.hung, guide: true, court: true, peace: true, men: 0, corn: true },
  peace:  { door: D.crate, guide: false, court: true, peace: true, men: 0, corn: true },
  letter: { door: D.hung, guide: false, court: true, peace: true, men: 1, corn: true },
  mixed: { door: D.lobby, guide: false, court: true, peace: false, men: 0, corn: true },
  bad: { door: D.crate, guide: false, court: false, peace: false, men: 1, corn: true },
}
// `helperUpTo=4` on the command line gives four players the helper as well.
const boxes = (s, r) => s.people.some(p => p.npc) ? r.boxesForThree : r.boxes
const big = s => !s.people.some(p => p.npc)
const last = (s, r) => s.tick === boxes(s, r) - 1
const out = s => s.up >= 3 && s.court && s.goose
// up: 0 nobody has gone, 1 someone is upstairs, 2 they're in the hall, 3 out. `t` is the exchange number (from 1).
const jobs = (s, r) => {
  const n = s.turn, free = id => !s.taken.includes(id), calm = s.calmUntil >= n
  const list = [
    // the one that ends it
    s.push >= r.pushes && (!r.strict || s.pushAt < n) && out(s) && { id: 'words', target: r.wordsBad, bonus: 0 },
    s.door >= D.hung && s.guide && !(r.pushWaits && s.hungAt === n && big(s)) && s.pushAt < n && s.push < r.pushes && (s.push < r.pushes - 1 || out(s)) && { id: 'push', target: r.push18, bonus: calm ? 3 : 0 },
    !s.held && (s.pushAt === n || s.push >= r.pushes) && { id: 'hold', target: 18, bonus: 0 },
    !calm && { id: 'talk', auto: s.door >= D.hall, target: 12, bonus: 0 },
    (s.up === 2 || s.up === 1.5) && s.upAt < n && { id: 'lead', auto: true },
    !s.court && s.courtHere && { id: 'lead2', auto: true },
    s.up < 2 && s.shifted < 1 && (s.up === 1 || true) && { id: 'shift', target: 12, bonus: 0 },
    s.door === D.crate && { id: 'open', auto: true },
    !s.edmund && { id: 'edmund', auto: true },
    s.door === D.open && { id: 'carry', auto: true },
    s.door === D.hall && s.doorAt < n && { id: 'carry', auto: true },
    s.door === D.lobby && { id: 'hang', target: calm && !s.men ? 12 : 18, bonus: calm ? 3 : 0 },
    s.door >= D.lobby && !s.guide && { id: 'guide', auto: true },
    last(s, r) && s.frames < r.frameHolds && !(s.push >= r.pushes - 1 && out(s)) && { id: 'frame', target: r.frameTarget, bonus: 0, first: true },
    !s.goose && { id: 'goose', target: 18, auto: s.corn, bonus: 0 },
    !s.held && { id: 'hold', target: 18, bonus: 0 },
    s.men > 0 && s.menOff < n && n >= 2 && { id: 'stroud', target: 18, bonus: 0 },
  ].filter(Boolean).filter(j => free(j.id))
  return [...list.filter(j => j.first), ...list.filter(j => !j.first)]
}
const rate = rng => rng() < .4 ? 5 : 2
const won = (s, id, extra, r) => { const n = s.turn, calmNow = s.calmUntil >= n
  return ({
    words: { shut: true }, push: { push: s.push + 1, pushAt: n },
    talk: { calmUntil: s.door >= D.hall ? 99 : n + 1 }, lead: { up: s.up === 1.5 ? 2 : 3, upAt: n }, lead2: { court: true },
    shift: { shifted: 1, ...(s.edmund ? { up: n >= 3 ? 1.5 : 2, upAt: n } : {}) }, edmund: { edmund: true, ...(s.shifted ? { up: n >= 3 ? 1.5 : 2, upAt: n } : {}) }, open: { door: r.mergeOpen ? D.hall : D.open, doorAt: n, calmUntil: r.mergeOpen && calmNow ? 99 : s.calmUntil }, 
    carry: { door: s.door + 1, doorAt: n, calmUntil: s.door + 1 >= D.hall && calmNow ? 99 : s.calmUntil }, hang: { door: D.hung, hungAt: n, guide: s.guide || extra },
    guide: { guide: true }, frame: { frames: s.frames + 1, frameHeld: true }, goose: { goose: true }, hold: { held: true }, stroud: { menOff: n + 1 } })[id] }
const attempt = (rng, r) => (s, i) => {
  const p = s.people[i]
  if (s.shut || p.harm >= 2 || p.skip) return s
  const job = jobs(s, r).filter(j => !p.npc || !['push', 'words'].includes(j.id))[0]
  if (!job) return s
  const auto = job.auto || (p.npc && r.helperSure)
  const roll = auto ? { total: 99, spent: 0, auto: true } : act(rng, { rating: (p.npc ? 2 : rate(rng)) + job.bonus - (p.harm === 1 ? 2 : 0), target: job.target, budget: Math.min(1, p.resolve), cap: 1 })
  const ok = auto || roll.total >= job.target, extra = !auto && roll.total >= job.target + 10
  return { ...s, people: s.people.map((x, k) => k === i ? { ...x, resolve: x.resolve - roll.spent } : x), taken: [...s.taken, job.id],
    pusher: ['push', 'carry', 'hang'].includes(job.id) && !p.npc ? i : s.pusher, rolls: s.rolls + (auto ? 0 : 1), misses: s.misses + (ok ? 0 : 1), ...(ok ? won(s, job.id, extra, r) : {}) }
}
const hurt = (s, i, raw, soften, same) => { const p = s.people[i], floor = soften === 'serious' ? 0 : 1, soft = raw > floor ? Math.min(p.resolve, 1) : 0
  return { ...s, people: s.people.map((x, k) => k === i ? { ...x, resolve: x.resolve - soft, harm: Math.max(x.harm, x.harm === 1 && raw - soft === 1 && same ? 2 : raw - soft) } : x) } }
const standing = s => s.people.flatMap((p, i) => p.harm < 2 && !p.npc ? [i] : [])
const threats = (s, r, rng, soften) => {
  const n = s.turn, size = s.people.filter(p => !p.npc).length, up = standing(s)
  if (s.shut || !up.length) return s
  const list = [
    ...Array(Math.max(0, (s.door >= D.hung ? r.draftHung : n >= r.draftFrom ? r.draftBefore : 0) - (s.held ? r.holdStops : 0))).fill('draft'),
    ...(s.calmUntil >= n ? [] : r.tenantThreats > 1 ? ['cold', 'pull'] : [n % 2 ? 'cold' : 'pull']),
    ...(s.men && n >= 2 && s.menOff < n && s.door >= D.hall ? ['men'] : []),
  ].slice(0, size)
  return list.reduce((x, kind, k) => {
    const who = kind === 'draft' && k === 0 || kind === 'men' ? x.pusher ?? up[0] : up[Math.floor(rng() * up.length)]
    if (kind === 'pull') return x.up < 2 ? x : { ...x, people: x.people.map((p, i) => i === who ? { ...p, skipNext: true } : p) }
    const total = act(rng, { rating: kind === 'draft' ? r.draft : kind === 'cold' ? 6 : 5, target: 18, budget: 0, cap: 0 }).total
    if (total < 18) return x
    const raw = Math.min(3, (kind === 'draft' ? r.draftHarm : 0) + Math.floor((total - 18) / 10))
    const back = who === x.pusher && x.pushAt === n && kind !== 'cold' ? { push: Math.max(0, x.push - 1) } : {}
    return { ...hurt(x, who, raw, soften, rng() < r.sameWound), ...back }
  }, s)
}
const tickOn = (s, r) => ({ ...s, door: r.tenantCarries && s.door === D.hall && s.calmUntil === 99 && !(r.slowTenant && big(s) && s.doorAt === s.turn) ? D.lobby : s.door, tick: s.tick + (s.frameHeld ? 0 : 1), courtHere: true, up: s.up === 2 && s.upAt < s.turn ? 3 : s.up === 1.5 && s.upAt < s.turn ? 2 : s.up,
  people: s.people.map(p => ({ ...p, skip: p.skipNext, skipNext: false })) })
const exchange = (s, r, rng, soften) => {
  const fresh = { ...s, turn: s.turn + 1, taken: [], held: false, frameHeld: false, pusher: null }
  const acted = fresh.people.map((_, i) => i).reduce(attempt(rng, r), fresh)
  return tickOn(threats(acted, r, rng, soften), r)
}
// headStart: how many boxes are already ticked when the door is hung and the Tenant is at peace before the night starts.
const head = (r, d) => d.door === D.hung && d.peace ? r.headStart : 0
export const run = (r, day, players, resolve, rng, soften) => {
  const go = s => s.shut || s.tick >= boxes(s, r) || !standing(s).length ? s : go(exchange(s, r, rng, soften))
  const d = DAYS[day]
  return go({ people: [...Array.from({ length: players }, () => ({ resolve, harm: -1 })), ...(players <= r.helperUpTo ? [{ resolve: 0, harm: -1, npc: true }] : [])], turn: head(r, d), tick: head(r, d), door: d.door, doorAt: 0, guide: d.guide, court: d.court, courtHere: false, goose: false, corn: d.corn,
    calmUntil: d.peace ? 99 : 0, men: d.men, menOff: 0, up: 0, upAt: 0, push: 0, pushAt: 0, doorCarried: 0, shifted: 0, edmund: false, frames: 0, shut: false, rolls: 0, misses: 0 })
}
const pct = (xs, f) => `${Math.round(100 * xs.filter(f).length / xs.length)}%`.padStart(6)
const avg = (xs, f) => (xs.reduce((a, x) => a + f(x), 0) / xs.length).toFixed(1).padStart(6)
const table = (r, trials = 10000) => ['good', 'peace', 'letter', 'mixed', 'bad'].forEach(day => [3, 4, 5, 6].forEach(n => [3, 2].forEach(res => {
  const rng = mulberry(20278), xs = Array.from({ length: trials }, () => run(r, day, n, res, rng, 'grievous'))
  const rng2 = mulberry(20278), ys = Array.from({ length: trials }, () => run(r, day, n, res, rng2, 'serious'))
  console.log(day.padEnd(7), n, res, '|', avg(xs, x => x.turn - head(r, DAYS[day])), pct(xs, x => x.people.some(p => p.harm >= 1)), pct(ys, x => x.people.some(p => p.harm >= 1)), '   ', pct(xs, x => x.people.some(p => p.harm >= 2)), pct(xs, x => !x.shut), pct(ys, x => !x.shut), avg(xs, x => n * res - x.people.reduce((a, p) => a + p.resolve, 0)), avg(xs, x => x.rolls))
})))
const over = Object.fromEntries(process.argv.slice(2).map(a => a.split('=')).map(([k, v]) => [k, Number(v)]))
console.log('day players resolve | exchanges hurt hurt(softening) grievous lost lost(softening) Resolve rolls')
table({ ...RULES, ...over })
