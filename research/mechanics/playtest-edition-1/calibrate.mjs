// Which margin bands keep one unlucky roll from routinely being grievous,
// while still letting a bigger margin mean more? Exact, no sampling.
import { distribution, chance, bands, meanSpent } from './roll.mjs'
const pc = x => (100 * x).toFixed(1)
const CUTS = { 'owner candidate 0/5/10/20': [0, 5, 10, 20], '0/5/15/25': [0, 5, 15, 25], '0/10/20/30': [0, 10, 20, 30] }
const ATTACKS = [
  ['ordinary foe +3 vs 18, no Resolve', { rating: 3, target: 18 }],
  ['ordinary foe +3 vs 25 (cover)', { rating: 3, target: 25 }],
  ['ordinary foe +3 vs 12 (exposed)', { rating: 3, target: 12 }],
  ['named foe +5 vs 18, spends 1', { rating: 5, target: 18, resolve: 1 }],
  ['specialist +5 vs 18, no Resolve', { rating: 5, target: 18 }],
  ['specialist +5 vs 18, spends up to 2', { rating: 5, target: 18, resolve: 2 }],
  ['capable +2 vs 18, no Resolve', { rating: 2, target: 18 }],
  ['untrained 0 vs 18, no Resolve', { rating: 0, target: 18 }]]
console.log('## Margin bands: percent of all attempts landing in each band (share of successes in brackets)')
Object.entries(CUTS).forEach(([name, cuts]) => {
  console.log(`\n${name}`)
  ATTACKS.forEach(([label, spec]) => {
    const o = distribution(spec), hit = chance(o, x => x.total >= spec.target)
    console.log(`  ${label.padEnd(38)} hit ${pc(hit).padStart(5)} | ${bands(o, spec.target, cuts).map(p => `${pc(p)} [${(100 * p / hit).toFixed(0)}]`).join('  ')}`)
  })
})
console.log('\n## One announced attack at 18 against a defender who spends an action. Percent of attacks that still land')
const land = spec => chance(distribution(spec), x => x.total >= spec.target)
const intercept = (rating, target, resolve) => 1 - land({ rating, target, resolve })
const rows = [[3, 0], [3, 1], [5, 2]].flatMap(([a, ar]) => [[5, 0], [5, 1], [2, 0], [2, 1]].map(([d, dr]) => ({ a, ar, d, dr })))
console.log('attacker(R) defender(R) | none | replace@18 (W1.2d) | replace@12 | block then attack rolls (@18) | +3 target | +5 target')
rows.forEach(({ a, ar, d, dr }) => {
  const none = land({ rating: a, target: 18, resolve: ar })
  console.log(`+${a}(${ar}) +${d}(${dr}) | ${pc(none)} | ${pc(intercept(d, 18, dr))} | ${pc(intercept(d, 12, dr))} | ${pc(intercept(d, 18, dr) * none)} | ${pc(land({ rating: a, target: 21, resolve: ar }))} | ${pc(land({ rating: a, target: 23, resolve: ar }))}`)
})
console.log('\n## Is declining a free die ever better than taking it? +5 vs 25, first die 15-19, one Resolve available')
const afterFirst = first => {
  const base = 5 + first
  const free = Array.from({ length: 20 }, (_, i) => i + 1)
  const takeStrong = free.reduce((s, d) => { const t = base + d; return s + (d >= 15 ? 1 : t >= 30 ? 1 : t >= 25 ? 0 : 1) / 20 }, 0)
  const payStrong = free.reduce((s, d) => s + (base + Math.max(10, d) >= 30 ? 1 : 0) / 20, 0)
  return { first, takeStrong, payStrong }
}
;[15, 16, 17, 18, 19].map(afterFirst).forEach(r => console.log(`first ${r.first}: strong result if free die taken ${pc(r.takeStrong)}  if free die refused and Resolve spent ${pc(r.payStrong)}`))
