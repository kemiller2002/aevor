// Checks the worked examples. Run: node check-examples.mjs
//  1. every roll's sums, free rolls, bought dice, success or miss, and extras
//  2. every roll matches dice.mjs, in order, with none missing
//  3. everyone's Resolve goes down by exactly one each time and never below zero
//  4. World cards named in each example match the shuffled order, and their bonus and draw lines match the card
//  5. newer examples stay under their word limit and end with "What to notice"
//  6. any other sum written as "a + b = c" in the quick start, glossary, FAQ and magic pages
// Pure functions; the only effects are reading files and printing.
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { EXAMPLES, START, linesFor, worldFor } from './dice.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const read = path => readFileSync(join(here, path), 'utf8')
const deck = JSON.parse(read('../cards/cards.json')).world
const plus = numbers => numbers.reduce((a, b) => a + b, 0)
const numbers = text => text.split('+').map(n => Number(n.trim()))
const unless = (ok, message) => (ok ? [] : [message])

// ---- one roll ----
// Each step reads one sentence and returns the running state. `wrong` collects problems.
const STEPS = [
  [/^Rolls ([\d +]+) = (\d+) against (\d+)$/, (s, [, parts, total, target]) => ({
    total: +total, target: +target, last: numbers(parts)[0], counters: 0,
    wrong: unless(plus(numbers(parts)) === +total, 'first sum') })],
  [/^Free roll: (\d+) \+ (\d+) = (\d+)$/, (s, [, from, die, total]) => ({ ...s, total: +total, last: +die, wrong: [...s.wrong,
    ...unless(s.last >= 15, 'free roll not earned'), ...unless(+from === s.total && +from + +die === +total, 'free roll sum')] })],
  [/^\w+ spends 1 Resolve, die shows (\d+): (\d+) \+ (\d+) = (\d+)$/, (s, [, die, from, counted, total]) => ({ ...s, total: +total, last: +die, wrong: [...s.wrong,
    ...unless(s.last < 15, 'free roll skipped'), ...unless(s.total < s.target, 'Resolve spent after success'),
    ...unless(+counted === Math.max(10, +die), 'bought die should count as at least 10'),
    ...unless(+from === s.total && +from + +counted === +total, 'Resolve sum')] })],
  [/^\w+ spends 1 Resolve$/, s => ({ ...s, wrong: [...s.wrong, ...unless(s.total < s.target, 'Resolve spent after success')] })],
  [/^\w+ spends 1 Resolve to counter it$/, s => ({ ...s, counters: s.counters + 1 })],
  [/^No die$/, s => s],
  [/^Card adds (\d+): (\d+) \+ (\d+) = (\d+)$/, (s, [, add, from, same, total]) => ({ ...s, total: +total, wrong: [...s.wrong,
    ...unless(s.total < s.target && add === same && +from === s.total && +from + +add === +total, 'card sum')] })],
  [/^Miss by (\d+)$/, (s, [, by]) => ({ ...s, done: true, wrong: [...s.wrong, ...unless(+by > 0 && s.target - s.total === +by, 'size of the miss')] })],
  [/^Success(?:, (\d+) extras?)?$/, (s, [, extras]) => ({ ...s, done: true, wrong: [...s.wrong,
    ...unless(s.total >= s.target && Math.floor((s.total - s.target) / 10) === Number(extras ?? 0), 'success or extras')] })],
]
const applyStep = (state, sentence) => {
  const found = STEPS.map(([p, f]) => [p.exec(sentence), f]).find(([m]) => m)
  return found ? found[1](state, found[0]) : { ...state, wrong: [...state.wrong, `can't read "${sentence}"`] }
}
const checkRoll = line => {
  const body = line.replace(/^> \*\*Roll \d+\. .+?\*\* /, '')
  const end = body.replace(/\.$/, '').split('. ').reduce(applyStep, { wrong: [], counters: 0 })
  return [...end.wrong, ...unless(end.done, 'no result given'), ...unless(end.counters <= 1, 'two counters'),
    ...unless(end.last < 15, 'free roll not taken')].map(w => `${w}: ${line}`)
}

// ---- one example ----
const rollLines = text => text.split('\n').filter(l => l.startsWith('> **Roll '))
const checkMatches = (example, text) => {
  const wanted = linesFor(example), got = rollLines(text)
  return [...unless(wanted.length === got.length, `${got.length} rolls on the page, ${wanted.length} in dice.mjs`),
    ...wanted.flatMap((w, i) => unless(w === got[i], `page: ${got[i]}\n      dice: ${w}`))]
}
// Notes in the text look like "(Gus has 2 Resolve left.)". Roll lines say who spent.
const count = (list, who) => list.filter(x => x === who).length
const checkResolve = text => {
  const notes = [...text.matchAll(/\((\w+) has (\d+) Resolve left\.\)/g)].map(m => ({ who: m[1], left: +m[2] }))
  const walked = notes.reduce((s, n) => {
    const expected = (s.now[n.who] ?? START[n.who] ?? 3) - 1
    return { now: { ...s.now, [n.who]: n.left }, wrong: [...s.wrong, ...unless(n.left === expected && n.left >= 0, `${n.who} should have ${expected}, page says ${n.left}`)] }
  }, { now: {}, wrong: [] })
  const spent = rollLines(text).flatMap(l => [...l.replace(/^.+?\*\* /, '').matchAll(/(\w+) spends 1 Resolve/g)].map(m => m[1]))
  const table = text.split('## Where everybody ended up')[1] ?? ''
  return [...walked.wrong,
    ...[...new Set(spent)].flatMap(who => unless(count(notes.map(n => n.who), who) >= count(spent, who), `${who} spent Resolve without a note`)),
    ...Object.entries(walked.now).flatMap(([who, left]) => {
      const row = new RegExp(`^\\| ${who === 'Thing' ? 'The thing in the tunnel' : who} \\| (\\d+) \\|`, 'm').exec(table)
      return unless(!row || +row[1] === left, `${who} ends with ${left}, table says ${row?.[1]}`)
    })]
}
const checkWorld = (example, text) => worldFor(example, deck).reduce(({ from, wrong }, card) => {
  const at = text.indexOf(`**${card.name}**`, from)
  const quoted = at < 0 ? null : /^\*\*[^*]+\*\*[.:]? "(\+[^"]+)"/.exec(text.slice(at))
  const draws = at < 0 ? null : /It draws on (\w+) and (\w+)\./.exec(text.slice(at).split('\n')[0])
  return { from: at < 0 ? from : at, wrong: [...wrong, ...unless(at >= 0, `World card missing or out of order: ${card.name}`),
    ...unless(!quoted || quoted[1].replace(/\.$/, '') === card.everyone, `${card.name} is misquoted`),
    ...unless(!draws || draws.slice(1).join() === card.draw.join(), `${card.name} draws on ${card.draw.join(' and ')}`)] }
}, { from: 0, wrong: [] }).wrong

// ---- length and ending, for examples with a word limit in dice.mjs ----
const words = text => text.split(/\s+/).filter(Boolean).length
const checkShape = ({ maxWords }, text) => maxWords === undefined ? [] : [
  ...unless(words(text) < maxWords, `${words(text)} words, limit ${maxWords}`),
  ...unless(/^## What to notice$/m.test(text), 'no "What to notice" list')]

// ---- plain sums in the other pages ----
const checkSums = text => [...text.matchAll(/(\d+(?: \+ \d+)+) = (\d+)/g)]
  .flatMap(m => unless(plus(numbers(m[1])) === +m[2], m[0]))

const OTHERS = ['../player-quick-start.md', '../glossary.md', '../faq.md', '../rules/magic-for-players.md', '../rules/magic-for-gms.md', 'README.md']
const results = [
  ...EXAMPLES.map(e => {
    const text = read(`${e.file}.md`)
    return { name: `${e.file} (${rollLines(text).length} rolls)`,
      wrong: [...rollLines(text).flatMap(checkRoll), ...checkMatches(e, text), ...checkResolve(text), ...checkWorld(e, text), ...checkShape(e, text)] }
  }),
  ...OTHERS.filter(f => existsSync(join(here, f))).map(f => ({ name: `sums in ${f}`, wrong: checkSums(read(f)) })),
]
console.log(results.map(r => [`${r.wrong.length ? 'FAIL' : 'PASS'} ${r.name}`, ...r.wrong.map(w => `   ${w}`)].join('\n')).join('\n'))
process.exitCode = results.some(r => r.wrong.length) ? 1 : 0
