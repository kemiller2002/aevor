// Exploit hunting and sensitivity for PE1. Seeded; assumptions are printed with each table.
import { writeFileSync } from 'node:fs'
import { distribution, chance, meanSpent } from './roll.mjs'
import { SCENES, RULES, summarise } from './skirmish.mjs'
const pc = x => (100 * x).toFixed(0).padStart(3)
const trials = Number(process.argv[2] ?? 3000)
const base = SCENES['eight thugs'], great = SCENES['great foe: hide, 2 threats, 4 Resolve'], named = SCENES['three named duellists (+5, 1 Resolve)']
const table = {
  'eight thugs: threats spread': base, 'eight thugs: all on one player': { ...base, focus: true },
  'eight thugs with guns': { ...base, foes: base.foes.map(f => ({ ...f, weapon: 'gun' })) },
  'eight thugs with guns, all on one player': { ...base, focus: true, foes: base.foes.map(f => ({ ...f, weapon: 'gun' })) },
  'eight thugs, fanatics who never run': { ...base, fanatic: true },
  'three named: spread': named, 'three named: all on one player': { ...named, focus: true },
  'great foe: spread': great, 'great foe: all on one player': { ...great, focus: true },
  'great foe, one player blocks, all on one player': { ...great, focus: true, blockers: 1 },
  'great foe, everyone at +5 with guns': { ...great, ratings: [5, 5, 5, 5], weapons: Array(4).fill('gun') },
  'great foe, everyone at +2 with clubs': { ...great, ratings: [2, 2, 2, 2], weapons: Array(4).fill('hand') },
  'great foe, party starts with 1 Resolve': { ...great, resolve: 1 },
  'great foe, party starts with 5 Resolve': { ...great, resolve: 5 },
  'great foe +8 rating': { ...great, foes: great.foes.map(f => ({ ...f, fight: 8 })) },
  'eight thugs, party at +8 with 6 Resolve (late campaign)': { ...base, ratings: [8, 8, 5, 5], resolve: 6 },
}
const rows = Object.entries(table).map(([scene, sc]) => ({ scene, ...summarise(RULES, sc, trials, 1927) }))
console.log(`4 players, ${trials} trials each, seed 1927. Percent unless noted.\n${'scene'.padEnd(54)} exchanges won someoneGrievous someoneDying spent(party)`)
rows.forEach(r => console.log(r.scene.padEnd(54), r.exchanges.toFixed(1), '   ', pc(r.won), '   ', pc(r.anyGrievous), '         ', pc(r.anyMortal), '       ', r.spent.toFixed(1)))

// Stacking: how far can one action be pushed, and is any stack a trap or a free win?
const stacks = { 'specialist alone': 5, '+ help': 8, '+ help + World': 11, '+ Better Together + World': 13, '+ Better Together + World + Make It Count': 20, '... + Distraction from a third player': 25 }
console.log('\nOne action at 18 / 25 / 32: percent success and percent with one or more extras, no Resolve')
Object.entries(stacks).forEach(([name, rating]) => console.log(name.padEnd(44), [18, 25, 32].map(target => { const o = distribution({ rating, target })
  return `${pc(chance(o, x => x.total >= target))}/${pc(chance(o, x => x.total >= target + 10))}` }).join('   ')))

// Two players: both attack, or one helps the other? Expected successes and chance of at least one.
console.log('\nTwo people, one foe at 18, no Resolve: both act, or one helps?')
;[[5, 5], [5, 2], [5, 0], [2, 2]].forEach(([a, b]) => { const p = r => chance(distribution({ rating: r, target: 18 }), o => o.total >= 18), x = r => chance(distribution({ rating: r, target: 18 }), o => o.total >= 28)
  console.log(`+${a} and +${b}`.padEnd(12), `both act: at least one ${pc(1 - (1 - p(a)) * (1 - p(b)))}, expected ${(p(a) + p(b)).toFixed(2)}, extra ${pc(1 - (1 - x(a)) * (1 - x(b)))}   help: ${pc(p(a + 3))}, extra ${pc(x(a + 3))}`) })
// Resolve is worth what? marginal success per point
console.log('\nValue of the first and second Resolve (points of success chance per point spent)')
;[0, 2, 5, 8].forEach(rating => [18, 25, 32].forEach(target => { const w = k => chance(distribution({ rating, target, resolve: k }), o => o.total >= target), m = k => meanSpent(distribution({ rating, target, resolve: k }))
  console.log(`+${rating} at ${target}: first ${(100 * (w(1) - w(0)) / m(1)).toFixed(0)}  second ${(100 * (w(2) - w(1)) / Math.max(1e-9, m(2) - m(1))).toFixed(0)}`) }))
writeFileSync(new URL('./stress-results.json', import.meta.url), JSON.stringify({ trials, seed: 1927, rows }, null, 1))
