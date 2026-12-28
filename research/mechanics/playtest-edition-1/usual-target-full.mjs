// Every fight in skirmish.mjs at 18 and at 15, and which ones change by 5 points or more.
import { SCENES, RULES, summarise } from './skirmish.mjs'
const trials = Number(process.argv[2] ?? 4000), pc = x => (100 * x).toFixed(0).padStart(4), cols = ['won', 'anyGrievous', 'anyMortal', 'seriousPlus']
const rows = Object.entries(SCENES).map(([name, sc]) => ({ name, at: [18, 15].map(usual => summarise(RULES, { ...sc, usual }, trials, 1927)) }))
console.log(`${trials} trials, seed 1927. Each pair is 18 then 15: won, someone grievous, someone dying, players seriously hurt, Resolve spent`)
rows.forEach(({ name, at: [a, b] }) => console.log(name.padEnd(46), cols.map(c => pc(a[c]) + pc(b[c])).join(' |'), '|', a.spent.toFixed(1).padStart(5), b.spent.toFixed(1).padStart(5), cols.some(c => Math.abs(a[c] - b[c]) >= .05) ? ' *' : ''))
