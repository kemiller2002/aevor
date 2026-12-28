// What changes if 15, not 18, is the usual target in danger? Same fights, same seed.
import { SCENES, RULES, summarise } from './skirmish.mjs'
const trials = Number(process.argv[2] ?? 4000), pc = x => (100 * x).toFixed(0).padStart(4)
const picks = ['brawl, 4 thugs with clubs', 'eight thugs', 'named courier (+5, 2 Resolve) and 2 thugs', 'three named duellists (+5, 1 Resolve)', 'great foe: hide, 2 threats, 4 Resolve', 'no combat specialist, 4 thugs', 'party with no Resolve, 4 thugs']
console.log(`${trials} trials, seed 1927. Columns: enemy rounds faced, won, someone grievous, someone dying, Resolve spent`)
picks.forEach(name => [18, 16, 15].forEach(usual => { const r = summarise(RULES, { ...SCENES[name], usual }, trials, 1927)
  console.log(name.padEnd(44), usual, r.exchanges.toFixed(1).padStart(5), pc(r.won), pc(r.anyGrievous), pc(r.anyMortal), r.spent.toFixed(1).padStart(5)) }))
