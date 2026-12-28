// Dice, cards, Resolve and arithmetic for walkthroughs.md. Run: node walkthrough-dice.mjs
// Each run has one seed. Its dice, World deck and Agency deck are fixed by that seed and used strictly in order.
// Each choice of action was written down before its die was looked at. B was tried three times: the first two tries stop early.
// The rule for the hook changed on December 28, after the first draft. Whatever it touched was replayed with the same seeds.
// Decisions to spend Resolve or play a card came after seeing the roll, as at a table.
// Pure functions throughout. The only effects are reading the cards and printing at the bottom.
import { readFileSync } from 'node:fs'

const cards = JSON.parse(readFileSync(new URL('../cards/cards.json', import.meta.url), 'utf8'))
const mix = h => { const a = Math.imul(h ^ (h >>> 16), 2246822507) >>> 0, b = Math.imul(a ^ (a >>> 13), 3266489909) >>> 0; return (b ^ (b >>> 16)) >>> 0 }
const hash = text => mix([...text].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261))
const die = (seed, i) => 1 + hash(`${seed}/die ${i}`) % 20
const shuffle = (seed, deck, list) => list.map((card, i) => ({ card, key: hash(`${seed}/${deck} ${i}`) }))
  .toSorted((a, b) => a.key - b.key).map(x => x.card)

// ---- events ----
const scene = where => ({ kind: 'scene', where })
const world = where => ({ kind: 'world', where })
const notice = why => ({ kind: 'notice', why })
const draw = who => ({ kind: 'draw', who })
const soften = who => ({ kind: 'soften', who })
// bonus: pairs of [reason, number]. spend: how many Resolve the roller pays for dice.
// counter: who cancels the first of them. after: [card, number] played on the total.
// again: a First die card that throws away the first die and rolls a new one.
const roll = (who, what, bonus, target, more = {}) => ({ kind: 'roll', who, what, bonus, target, spend: 0, ...more })

const sum = list => list.reduce((a, b) => a + b, 0)

// ---- one roll, rules.md section 2. Free dice are always taken; Resolve only while short. ----
const resolve = (seed, start, { bonus, target, spend, counter, after, again }) => {
  const step = s => {
    if (s.free) { const n = die(seed, start + s.used); return step({ ...s, used: s.used + 1, total: s.total + n, free: n >= 15, faces: [...s.faces, `${n}`] }) }
    if (s.total >= target || s.spent === spend) return s
    if (counter && s.spent === 0) return step({ ...s, spent: 1, faces: [...s.faces, `[Resolve countered by ${counter}, no die]`] })
    const n = die(seed, start + s.used)
    return step({ ...s, used: s.used + 1, spent: s.spent + 1, total: s.total + Math.max(10, n), free: n >= 15,
      faces: [...s.faces, `[Resolve: ${n}${n < 10 ? ', counts as 10' : ''}]`] })
  }
  const end = step({ total: sum(bonus.map(b => b[1])), used: again ? 1 : 0, spent: 0, free: true,
    faces: again ? [`(${die(seed, start)}, rolled again with ${again})`] : [] })
  const total = end.total + (after && end.total < target ? after[1] : 0)
  return { ...end, total, success: total >= target, extras: total >= target ? Math.floor((total - target) / 10) : 0 }
}

// ---- playing a run: every event takes the state and returns the next one ----
const pay = (left, who, n) => (n ? { ...left, [who]: (left[who] ?? 0) - n } : left)
const short = left => Object.entries(left).filter(([, n]) => n < 0).map(([who]) => `   !! ${who} has no Resolve for that`)
const say = (s, ...lines) => ({ ...s, lines: [...s.lines, ...lines] })
const PLAY = {
  scene: (s, e) => say(s, `  -- ${e.where}`),
  world: (s, e, { worldDeck }) => { const c = worldDeck[s.w]
    return say({ ...s, w: s.w + 1 }, `  -- ${e.where}. World card: ${c.name}. ${c.everyone}. Draw: ${c.draw.join(', ')}`) },
  notice: (s, e, { worldDeck }) => { const c = worldDeck[s.w]
    return say({ ...s, w: s.w + 1 }, `     ${e.why}, private World card: ${c.name}. Notice: ${c.notice}`) },
  draw: (s, e, { agencyDeck }) => say({ ...s, a: s.a + 1 }, `     ${e.who} draws ${agencyDeck[s.a].name}`),
  soften: (s, e) => { const left = pay(s.left, e.who, 1); return say({ ...s, left }, `     ${e.who} spends 1 Resolve to soften harm. ${left[e.who]} left`, ...short(left)) },
  roll: (s, e, { seed }) => {
    const r = resolve(seed, s.d, e)
    const paid = pay(s.left, e.who, r.spent), left = e.counter && r.spent ? pay(paid, e.counter, 1) : paid
    return say({ ...s, d: s.d + r.used, left },
      `     ${e.who} ${e.what}: ${r.faces.join(' + ').replace(') +', ')')}${e.bonus.map(([why, n]) => ` + ${n} (${why})`).join('')}`
      + `${e.after ? ` + ${e.after[1]} (${e.after[0]})` : ''} = ${r.total} against ${e.target}. `
      + `${r.success ? `Success${r.extras ? `, ${r.extras} extra` : ''}` : `Miss by ${e.target - r.total}`}.`
      + `${r.spent ? ` ${e.who} has ${left[e.who]} Resolve left.` : ''}`, ...short(left))
  },
}

const runA = { name: 'A. A good evening', seed: 'walk-A1', players: ['Rosa', 'Samuel', 'Wojtek', 'Cora'], others: { Lane: 2 }, events: [
  world('Outside'),
  roll('Rosa', 'offers Bernice real protection', [['Persuasion', 5]], 12),
  world('In the office'),
  world('Exchange 1'),
  roll('Wojtek', 'clears the straw', [['Machinery', 5], ['Walter helps', 3]], 18),
  roll('Rosa', 'talks Lane out of it', [['Persuasion', 5]], 18),
  roll('Samuel', 'pulls Tomas, first time', [['Athletics', 5], ['rope made fast', 3]], 12),
  roll('Cora', 'answers the manager', [['Persuasion', 2]], 18, { again: 'Second Chance' }),
  roll('The hook', 'swings at Samuel', [['rating', 5]], 18),
  world('Exchange 2, truck clock 1'),
  roll('Samuel', 'pulls Tomas, second time', [['Athletics', 5], ['rope made fast', 3]], 12),
  draw('Samuel'),
  roll('Wojtek', 'holds the chain', [['Machinery', 5], ['World', 3]], 18),
  roll('Rosa', 'gets Otto and Frank to wait', [['Persuasion', 5], ['Walter speaks up', 3]], 18, { spend: 1 }),
  roll('The hook', 'swings at Wojtek', [['rating', 5]], 18),
  soften('Wojtek'),
  notice('First time the guide moves'),
] }
const runB1 = { name: 'B, first try, not used in the text', seed: 'walk-B1', players: ['Hannah', 'Henry', 'Agnes'], others: { Lane: 2 }, events: [
  world('Outside'),
  world('Exchange 1'),
  roll('Hannah', 'holds the chain', [['Fighting', 5]], 18, { spend: 1 }),
  draw('Hannah'),
  roll('Agnes', 'pulls the lever', [['Machinery', 2]], 12),
  roll('Henry', 'grabs the hand', [], 18),
  world('Exchange 2'),
  roll('Agnes', 'tries the trace', [['Occult', 2]], 25),
  notice('First trace'),
  roll('Hannah', 'calls the family down', [['Command', 2], ['World', 3]], 12),
] }
const runB2 = { name: 'B, second try, not used in the text', seed: 'walk-B2', players: ['Hannah', 'Henry', 'Agnes'], others: { Lane: 2 }, events: [
  world('Outside'),
  world('Exchange 1'),
  roll('Hannah', 'holds the chain', [['Fighting', 5]], 18),
  roll('Agnes', 'pulls the lever', [['Machinery', 2]], 12),
  roll('Henry', 'grabs the hand', [], 18),
] }
const runB = { name: 'B. An evening that goes wrong', seed: 'walk-B3', players: ['Hannah', 'Henry', 'Agnes'], others: { Lane: 2 }, events: [
  world('Outside'),
  world('Exchange 1'),
  roll('Hannah', 'holds the chain', [['Fighting', 5]], 18),
  roll('Agnes', 'slips past the chain to the lever', [['Stealth', 5]], 18),
  draw('Agnes'),
  roll('Henry', 'grabs the hand', [['dock line made fast', 3]], 18),
  draw('Henry'),
  roll('The hook', 'swings at Henry, who has played Take Cover', [['rating', 5]], 25),
  world('Exchange 2'),
  roll('Agnes', 'tries the trace, only read about', [['Occult', 2], ['World', 3]], 25, { spend: 2 }),
  notice('First trace'),
  draw('Agnes'),
  roll('Hannah', 'calls the family down from the street', [['Command', 2]], 12, { spend: 1 }),
  world('Exchange 3'),
  roll('Hannah', 'holds the chain', [['Fighting', 5], ['Henry helps', 3]], 18, { spend: 1 }),
  roll('The hook', 'second swing, at Agnes', [['rating', 5]], 18),
] }
const runC = { name: 'C. Five players', seed: 'walk-C1', players: ['Theodora', 'Samuel', 'Elena', 'Hannah', 'Beatrice'], others: { Lane: 2 }, events: [
  world('Outside and in the office'),
  world('Exchange 1'),
  roll('Hannah', 'holds the chain', [['Fighting', 5]], 18, { spend: 1 }),
  draw('Hannah'),
  roll('Elena', 'clears the straw', [['Command', 5]], 18),
  roll('Samuel', 'pulls the lever', [['Athletics', 5]], 12),
  roll('Theodora', 'makes the trace, practiced', [['Occult', 5]], 18),
  notice('First trace'),
  world('Exchange 2, the fire clock still at 1'),
  roll('Elena', 'clears the straw again', [['Command', 5], ['Samuel helps', 3]], 18, { spend: 1 }),
] }

const play = run => {
  const agencyDeck = shuffle(run.seed, 'agency', cards.agency), worldDeck = shuffle(run.seed, 'world', cards.world)
  const left = { ...Object.fromEntries(run.players.map(p => [p, 3])), ...run.others }
  const end = run.events.reduce((s, e) => PLAY[e.kind](s, e, { seed: run.seed, agencyDeck, worldDeck }),
    { d: 0, w: 0, a: run.players.length * 2, left, lines: [] })
  return [run.name, `  Seed: ${run.seed}`,
    ...run.players.map((p, i) => `  ${p} starts with ${agencyDeck.slice(i * 2, i * 2 + 2).map(c => c.name).join(', ')}`),
    ...end.lines, `  Resolve at the end: ${Object.entries(end.left).map(([w, n]) => `${w} ${n}`).join(', ')}`, `  Dice used: ${end.d}`, ''].join('\n')
}

console.log([runA, runB1, runB2, runB, runC].map(play).join('\n'))
