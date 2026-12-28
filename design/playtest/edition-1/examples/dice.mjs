// Prints every roll used in the worked examples, in the order it is read out.
//   node dice.mjs            all examples
//   node dice.mjs combat     one example
//   node dice.mjs --raw      also show the unbroken run of dice behind each example
// Pure functions throughout. The only effect is the printing at the bottom.
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// ---- seeded generator: each call returns [value, nextSeed] ----
const STEP = 0x6D2B79F5
const scramble = s => {
  const a = Math.imul(s ^ (s >>> 15), 1 | s)
  const b = a ^ (a + Math.imul(a ^ (a >>> 7), 61 | a))
  return (b ^ (b >>> 14)) >>> 0
}
const below = (sides, seed) => {
  const next = (seed + STEP) >>> 0
  return [Math.floor(scramble(next) / 4294967296 * sides), next]
}
export const d20 = seed => {
  const [n, next] = below(20, seed)
  return [n + 1, next]
}
export const dice = (seed, count) => {
  if (count === 0) return []
  const [value, next] = d20(seed)
  return [value, ...dice(next, count - 1)]
}
export const shuffle = (items, seed) => {
  if (items.length === 0) return []
  const [i, next] = below(items.length, seed)
  return [items[i], ...shuffle(items.filter((_, j) => j !== i), next)]
}

// ---- the rolls ----
// bonus: numbers added with the rating. spend: 'die' buys a die, any other text names who countered.
// card: points added by a card played after the roll.
const roll = (who, using, rating, target, more = {}) =>
  ({ who, using, rating, target, bonus: [], spend: [], card: 0, ...more })

export const START = { Doyle: 2, Kessler: 1, Thing: 4, Rourke: 2, Delaney: 1 } // everyone else starts with 3

export const EXAMPLES = [
  { file: 'first-ten-minutes', seed: 192701, worldCards: 1, rolls: [
    roll('Ruth', 'Persuasion', 2, 12),
    roll('Joe', 'Burglary', 2, 12)] },
  { file: 'investigation', seed: 192702, worldCards: 1, rolls: [
    roll('Ruth', 'Investigation', 5, 18, { bonus: [5] }),
    roll('Joe', 'Machinery', 5, 18),
    roll('Gus', 'Streetwise', 2, 18)] },
  { file: 'negotiation', seed: 192703, worldCards: 1, rolls: [
    roll('Ruth', 'Persuasion', 2, 18),
    roll('Joe', 'Deception', 2, 18, { spend: ['Kessler'] }),
    roll('Gus', 'Streetwise', 2, 12)] },
  { file: 'magic', seed: 192704, worldCards: 2, rolls: [
    roll('Ruth', 'Occult', 2, 18, { bonus: [3] }),
    roll('Ruth', 'Occult', 2, 18, { bonus: [3], spend: ['die'] })] },
  { file: 'combat', seed: 192705, worldCards: 5, rolls: [
    roll('Gus', 'Fighting', 5, 18),
    roll('Joe', 'Shooting', 2, 18),
    roll('Nell', 'Athletics', 2, 18, { spend: ['die'] }),
    roll('Ruth', 'Stealth', 2, 18),
    roll('Kelly', 'tire iron', 3, 18),
    roll('Stan', 'wrench', 3, 18),
    roll('Gus', 'Fighting', 5, 18),
    roll('Joe', 'Shooting', 2, 18, { spend: ['Doyle', 'die'] }),
    roll('Ruth', 'no rating', 0, 18),
    roll('Nell', 'Athletics', 2, 18),
    roll('Lou', 'knife', 3, 18),
    roll('Doyle', 'revolver', 5, 25),
    roll('Gus', 'Fighting', 5, 18),
    roll('Nell', 'Athletics', 2, 18, { bonus: [3], spend: ['die'] }),
    roll('Joe', 'Shooting', 2, 25, { spend: ['die'], card: 5 }),
    roll('Stan', 'wrench', 3, 18),
    roll('Gus', 'Fighting', 5, 18, { spend: ['die'] }),
    roll('Nell', 'Medicine', 5, 18, { bonus: [3] }),
    roll('Lou', 'knife', 3, 18),
    roll('Gus', 'Fighting', 5, 18)] },
  { file: 'chase-and-hazard', seed: 192706, worldCards: 4, rolls: [
    roll('Joe', 'Driving', 2, 18, { bonus: [3], spend: ['die'] }),
    roll('Gus', 'Athletics', 2, 18),
    roll('Gus', 'Athletics', 2, 18),
    roll('Joe', 'Machinery', 5, 12),
    roll('Gus', 'Athletics', 2, 18, { bonus: [3, 3] }),
    roll('Nell', 'Investigation', 2, 18),
    roll('Nell', 'Athletics', 2, 18)] },
  { file: 'great-foe', seed: 192707, worldCards: 4, rolls: [
    roll('Joe', 'Shooting', 2, 18, { bonus: [5], spend: ['Thing'], card: 5 }),
    roll('Gus', 'Fighting', 5, 18),
    roll('Nell', 'Athletics', 2, 18),
    roll('Thing', 'bite', 5, 18, { spend: ['Gus'] }),
    roll('Thing', 'grab', 5, 18),
    roll('Joe', 'Shooting', 2, 25),
    roll('Gus', 'Fighting', 5, 18),
    roll('Nell', 'Athletics', 2, 18, { bonus: [3] }),
    roll('Thing', 'bite', 5, 18),
    roll('Joe', 'Shooting', 2, 18),
    roll('Gus', 'Fighting', 5, 18, { bonus: [3] }),
    roll('Thing', 'bite', 5, 18),
    roll('Thing', 'tail', 5, 18),
    roll('Ruth', 'no rating', 0, 25, { bonus: [3, 3] }),
    roll('Joe', 'Athletics', 2, 18)] },
  { file: 'section-end', seed: 192708, worldCards: 1, rolls: [
    roll('Joe', 'no rating', 0, 12, { bonus: [3] })] },
  { file: 'last-stand', seed: 192709, worldCards: 5, rolls: [
    roll('Gus', 'Fighting', 5, 18),
    roll('Joe', 'Shooting', 2, 18),
    roll('Nell', 'Athletics', 2, 18),
    roll('Thing', 'bite', 5, 18, { spend: ['Gus'] }),
    roll('Thing', 'tail', 5, 18),
    roll('Gus', 'Fighting', 5, 18, { bonus: [7] }),
    roll('Thing', 'bite', 5, 18),
    roll('Joe', 'Shooting', 2, 18),
    roll('Nell', 'Athletics', 2, 18, { bonus: [3, 3] }),
    roll('Gus', 'Fighting', 5, 18),
    roll('Thing', 'bite', 5, 18),
    roll('Thing', 'tail', 5, 18),
    roll('Joe', 'Shooting', 2, 18),
    roll('Nell', 'Athletics', 2, 18, { spend: ['Thing', 'die'] }),
    roll('Thing', 'bite', 5, 18),
    roll('Thing', 'tail', 5, 18, { spend: ['die'] }),
    roll('Joe', 'Shooting', 2, 18)] },
  { file: 'death', seed: 192710, maxWords: 2200, worldCards: 5, rolls: [
    roll('Gus', 'Fighting', 5, 18),
    roll('Joe', 'Machinery', 5, 18, { bonus: [3], spend: ['die'] }),
    roll('Nell', 'Athletics', 2, 18, { bonus: [3], spend: ['die'] }),
    roll('Nell', 'Fighting', 2, 18, { spend: ['Rourke'] }),
    roll('Rourke', 'revolver', 5, 18),
    roll('Gus', 'Fighting', 5, 18),
    roll('Nell', 'Athletics', 2, 32, { bonus: [3, 3], spend: ['die'] })] },
  { file: 'holding-and-armor', seed: 192711, maxWords: 2200, worldCards: 4, rolls: [
    roll('Gus', 'Fighting', 5, 18, { spend: ['die'] }),
    roll('Joe', 'no rating', 0, 18),
    roll('Bruno', 'knife', 3, 18),
    roll('Nell', 'Fighting', 2, 18, { spend: ['die'] }),
    roll('Delaney', 'breaking free', 5, 18),
    roll('Bruno', 'knife', 3, 18),
    roll('Nell', 'Fighting', 2, 18, { bonus: [3], spend: ['die'] }),
    roll('Gus', 'Fighting', 5, 18, { spend: ['die'] }),
    roll('Bruno', 'knife', 3, 18),
    roll('Ruth', 'no rating', 0, 18, { bonus: [3] }),
    roll('Nell', 'Fighting', 2, 18, { spend: ['die'] })] },
  { file: 'long-chase', seed: 192712, maxWords: 2200, worldCards: 5, rolls: [
    roll('Gus', 'Fighting', 5, 18),
    roll('Joe', 'Driving', 2, 18, { spend: ['die'] }),
    roll('Nell', 'Medicine', 5, 18),
    roll('Joe', 'Driving', 2, 18),
    roll('Ruth', 'no rating', 0, 18),
    roll('Nell', 'Medicine', 5, 18),
    roll('Rifleman', 'rifle', 3, 25),
    roll('Joe', 'Driving', 2, 18, { spend: ['die'] }),
    roll('Ruth', 'Investigation', 5, 18),
    roll('Nell', 'Persuasion', 2, 18, { bonus: [3] }),
    roll('Joe', 'Driving', 2, 25, { bonus: [3] }),
    roll('Rifleman', 'rifle', 3, 25),
    roll('Joe', 'Driving', 2, 25, { bonus: [3, 3] }),
    roll('Voss', 'driving', 3, 25)] },
  { file: 'big-battle', seed: 192713, maxWords: 2200, worldCards: 4, rolls: [
    roll('Gus', 'Command', 2, 18),
    roll('Joe', 'Machinery', 5, 12, { spend: ['die'] }),
    roll('Ruth', 'Stealth', 2, 18),
    roll('Alley crew', 'ax handles', 3, 18),
    roll('Gus', 'Command', 2, 18, { bonus: [3], spend: ['die'] }),
    roll('Ruth', 'Stealth', 2, 12),
    roll('Nell', 'Persuasion', 2, 18, { spend: ['die'] }),
    roll('Joe', 'Driving', 2, 18),
    roll('Front crowd', 'ax handles', 3, 18),
    roll('Ruth', 'Persuasion', 2, 18, { bonus: [3], spend: ['die'] }),
    roll('Gus', 'Fighting', 5, 18, { spend: ['die'] }),
    roll('Nell', 'Medicine', 5, 18, { spend: ['die'] }),
    roll('Alley crew', 'ax handles', 3, 18),
    roll('Ruth', 'Persuasion', 2, 25, { bonus: [3, 3] })] },
]

// ---- resolving one roll ----
const sum = numbers => numbers.reduce((a, b) => a + b, 0)

// Free rolls: keep going while the last die showed 15 or higher.
const free = ({ total, seed, words }, last) => {
  if (last < 15) return { total, seed, words }
  const [value, next] = d20(seed)
  return free({ total: total + value, seed: next, words: [...words, `Free roll: ${total} + ${value} = ${total + value}.`] }, value)
}

// Resolve: a bought die counts as at least 10. A countered point buys nothing.
const pay = who => (state, how) => {
  if (how !== 'die') return { ...state, words: [...state.words, `${who} spends 1 Resolve. ${how} spends 1 Resolve to counter it. No die.`] }
  const [value, next] = d20(state.seed)
  const counted = Math.max(10, value)
  const total = state.total + counted
  return free({ total, seed: next, words: [...state.words, `${who} spends 1 Resolve, die shows ${value}: ${state.total} + ${counted} = ${total}.`] }, value)
}

const outcome = (total, target) => {
  const extras = Math.floor((total - target) / 10)
  return total < target ? `Miss by ${target - total}.`
    : extras === 0 ? 'Success.'
    : `Success, ${extras} extra${extras === 1 ? '' : 's'}.`
}

export const resolve = (r, seed) => {
  const [first, next] = d20(seed)
  const parts = [first, r.rating, ...r.bonus]
  const start = { total: sum(parts), seed: next, words: [`Rolls ${parts.join(' + ')} = ${sum(parts)} against ${r.target}.`] }
  const rolled = r.spend.reduce(pay(r.who), free(start, first))
  const total = rolled.total + r.card
  const words = r.card === 0 ? rolled.words : [...rolled.words, `Card adds ${r.card}: ${rolled.total} + ${r.card} = ${total}.`]
  return { seed: rolled.seed, total, text: [...words, outcome(total, r.target)].join(' ') }
}

export const linesFor = example =>
  example.rolls.reduce(({ seed, lines }, r, i) => {
    const done = resolve(r, seed)
    return { seed: done.seed, lines: [...lines, `> **Roll ${i + 1}. ${r.who}, ${r.using}.** ${done.text}`] }
  }, { seed: example.seed, lines: [] }).lines

const cardFile = fileURLToPath(new URL('../cards/cards.json', import.meta.url))
export const worldFor = (example, deck) => shuffle(deck, example.seed + 500000).slice(0, example.worldCards)

// ---- printing ----
const show = (example, deck, raw) => [
  `\n== ${example.file} (seed ${example.seed})`,
  `World cards: ${worldFor(example, deck).map(c => c.name).join(', ')}`,
  ...(raw ? [`Dice: ${dice(example.seed, 60).join(' ')}`] : []),
  ...linesFor(example)].join('\n')

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2)
  const wanted = args.filter(a => !a.startsWith('--'))
  const deck = JSON.parse(readFileSync(cardFile, 'utf8')).world
  console.log(EXAMPLES
    .filter(e => wanted.length === 0 || wanted.includes(e.file))
    .map(e => show(e, deck, args.includes('--raw')))
    .join('\n'))
}
