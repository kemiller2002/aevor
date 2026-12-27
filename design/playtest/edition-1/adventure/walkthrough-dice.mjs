// Dice, cards and arithmetic for walkthroughs.md. Run: node walkthrough-dice.mjs
// Pure functions only. Die number i of a group depends on the group's seed and i, so a run never changes.
// The choices below (who acts, what they spend) were made by the author. The dice were not.
import { readFileSync } from 'node:fs'

const cards = JSON.parse(readFileSync(new URL('../cards/cards.json', import.meta.url), 'utf8'))
const mix = h => { const a = Math.imul(h ^ (h >>> 16), 2246822507) >>> 0, b = Math.imul(a ^ (a >>> 13), 3266489909) >>> 0; return (b ^ (b >>> 16)) >>> 0 }
const hash = text => mix([...text].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261))
const die = (seed, i) => 1 + hash(`${seed}/die ${i}`) % 20
const shuffle = (seed, deck, list) => list.map((card, i) => ({ card, key: hash(`${seed}/${deck} ${i}`) }))
  .toSorted((a, b) => a.key - b.key).map(x => x.card.name)

// One roll under rules.md section 2. Free dice are always taken. Resolve is spent only while short,
// up to `spend`. The first `countered` paid dice are lost to the other side's counter.
const resolve = ({ seed, start, bonus, target, spend = 0, countered = 0, card = 0 }) => {
  const step = s => {
    if (s.free) { const face = die(seed, start + s.used); return step({ ...s, used: s.used + 1, total: s.total + face, free: face >= 15, faces: [...s.faces, `${face}`] }) }
    if (s.total >= target || s.spent === spend) return s
    if (s.spent < countered) return step({ ...s, spent: s.spent + 1, faces: [...s.faces, '[1 Resolve, countered, no die]'] })
    const face = die(seed, start + s.used)
    return step({ ...s, used: s.used + 1, spent: s.spent + 1, total: s.total + Math.max(10, face), free: face >= 15,
      faces: [...s.faces, `[1 Resolve: ${face}${face < 10 ? ' counts as 10' : ''}]`] })
  }
  const end = step({ total: bonus, used: 0, spent: 0, free: true, faces: [] })
  const total = end.total < target ? end.total + card : end.total
  return { ...end, total, success: total >= target, extras: total >= target ? Math.floor((total - target) / 10) : 0 }
}

const groups = [
  { name: 'A. The careful group', seed: '1927-A', players: ['Cora', 'Wojtek', 'Hannah', 'Theodora'], rolls: [
    { who: 'Cora', what: 'reassures Bernice', bonus: 2, why: 'Persuasion 2', target: 12, card: 5, cardName: 'Against the Odds' },
    { who: 'Hannah', what: 'holds the chain', bonus: 8, why: 'Fighting 5, World 3', target: 18 },
    { who: 'Lane', what: 'snatches the ledger', bonus: 5, why: 'rating 5', target: 18, spend: 2 }] },
  { name: 'B. The group that starts a fight', seed: '1927-B', players: ['Hannah', 'Samuel', 'Henry'], rolls: [
    { who: 'Hannah', what: 'holds the chain', bonus: 5, why: 'Fighting 5', target: 18 },
    { who: 'Samuel', what: 'pulls Tomas', bonus: 5, why: 'Athletics 5', target: 18 },
    { who: 'Henry', what: 'knocks Lane down', bonus: 3, why: 'untrained 0, World 3', target: 18, spend: 2, countered: 1 },
    { who: 'Hannah', what: 'gets the family out', bonus: 2, why: 'Command 2', target: 12, spend: 1 },
    { who: 'Samuel', what: 'puts out the fire', bonus: 8, why: 'Athletics 5, help 3', target: 18 }] },
  { name: 'C. The group with no use for magic', seed: '1927-C', players: ['Rosa', 'Samuel', 'Elena', 'Cora'], rolls: [
    { who: 'Rosa', what: 'protects Bernice', bonus: 5, why: 'Persuasion 5', target: 12 },
    { who: 'Elena', what: 'gets the family out', bonus: 5, why: 'Command 5', target: 12 },
    { who: 'Rosa', what: 'bargains with Lane', bonus: 5, why: 'Persuasion 5', target: 18 },
    { who: 'Elena', what: 'puts out the fire', bonus: 5, why: 'Command 5', target: 18 }] },
  { name: 'D. The group that makes bad choices', seed: '1927-D', players: ['Agnes', 'Henry', 'Jonas'], rolls: [
    { who: 'Jonas', what: 'talks to Walter', bonus: 2, why: 'Persuasion 2', target: 18 },
    { who: 'Agnes', what: 'tries the trace', bonus: 2, why: 'Occult 2', target: 25 },
    { who: 'Henry', what: 'pulls Tomas', bonus: 0, why: 'untrained 0', target: 18 },
    { who: 'Echo', what: 'swings at Agnes', bonus: 3, why: 'rating 3', target: 18 },
    { who: 'Jonas', what: 'gets the family out', bonus: 8, why: 'Medicine 5, preparation 3', target: 12, spend: 1 },
    { who: 'Echo', what: 'swings at Agnes', bonus: 3, why: 'rating 3', target: 18 }] },
]

const play = ({ seed, rolls }) => rolls.reduce(({ start, lines }, roll) => {
  const r = resolve({ ...roll, seed, start })
  const line = `  ${roll.who} ${roll.what}: ${r.faces.join(' + ')} + ${roll.bonus} (${roll.why})`
    + `${roll.card && r.success ? ` + ${roll.card} (${roll.cardName})` : ''} = ${r.total} against ${roll.target}. `
    + `${r.success ? `Success, ${r.extras} extra` : 'Miss'}.${r.spent ? ` Resolve spent: ${r.spent}.` : ''}`
  return { start: start + r.used, lines: [...lines, line] }
}, { start: 0, lines: [] }).lines

const report = group => {
  const agency = shuffle(group.seed, 'agency', cards.agency)
  const hands = group.players.map((p, i) => `  ${p}: ${agency.slice(i * 2, i * 2 + 2).join(', ')}`)
  const dealt = group.players.length * 2
  return [group.name, `  seed ${group.seed}`,
    `  d20 in order: ${Array.from({ length: 12 }, (_, i) => die(group.seed, i)).join(' ')}`,
    `  World in order: ${shuffle(group.seed, 'world', cards.world).slice(0, 7).join(', ')}`,
    ...hands, `  next Agency cards: ${agency.slice(dealt, dealt + 3).join(', ')}`, ...play(group), ''].join('\n')
}

console.log(groups.map(report).join('\n'))
