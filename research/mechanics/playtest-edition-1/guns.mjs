// Guns against training, and what might even it up. Exact for duels, seeded for fights.
import { distribution, chance } from './roll.mjs'
import { SCENES, RULES, summarise } from './skirmish.mjs'
const pc = x => (100 * x).toFixed(0).padStart(4)
// Exchanges for one attacker, no Resolve, to put down one ordinary opponent (one serious or two minor).
// `base` is what a plain hit does: 0 minor, 1 serious. hits: chance of minor and of serious or worse.
const toDown = ({ rating, base, target = 18 }) => { const o = distribution({ rating, target }), hit = chance(o, x => x.total >= target), big = base >= 1 ? hit : chance(o, x => x.total >= target + 10)
  const minor = hit - big, one = 1 / hit // after one minor harm, any hit ends it
  return (1 + minor * one) / (minor + big) }
const DUELS = {
  'untrained +0, pistol': { rating: 0, base: 1 }, 'capable +2, pistol': { rating: 2, base: 1 }, 'specialist +5, pistol': { rating: 5, base: 1 },
  'untrained +0, club': { rating: 0, base: 0 }, 'capable +2, club': { rating: 2, base: 0 }, 'boxer +5, fists or club': { rating: 5, base: 0 }, 'legend +8, club': { rating: 8, base: 0 },
  'IDEA gun at arm\'s length is one step harder: +0': { rating: 0, base: 1, target: 25 }, 'IDEA gun at arm\'s length is one step harder: +2': { rating: 2, base: 1, target: 25 }, 'IDEA gun at arm\'s length is one step harder: +5': { rating: 5, base: 1, target: 25 },
  'IDEA specialist hits hard: +5 club does serious': { rating: 5, base: 1 } }
console.log('Average exchanges to put down one ordinary opponent alone, no Resolve or cards: usual target 18, then 15')
Object.entries(DUELS).forEach(([n, d]) => console.log(n.padEnd(52), toDown(d).toFixed(1), n.includes('harder') ? toDown(d).toFixed(1) : toDown({ ...d, target: 15 }).toFixed(1)))

const trials = Number(process.argv[2] ?? 4000), four = SCENES['brawl, 4 thugs with clubs'], eight = SCENES['eight thugs']
const armed = (sc, w) => ({ ...sc, weapons: Array(4).fill(w) }), foes = (sc, w, more = 0) => ({ ...sc, foes: [...sc.foes, ...Array.from({ length: more }, () => sc.foes[0])].map(f => ({ ...f, weapon: w })) })
const close = sc => ({ ...sc, foes: sc.foes.map(f => ({ ...f, target: 25 })) })
const FIGHTS = {
  'four thugs: guns, all at arm\'s length (IDEA)': close(armed(four, 'gun')), 'eight thugs: guns, all at arm\'s length (IDEA)': close(armed(eight, 'gun')),
  'four thugs: players use clubs': armed(four, 'hand'), 'four thugs: players use guns': armed(four, 'gun'),
  'four thugs: guns, and the thugs draw theirs': foes(armed(four, 'gun'), 'gun'), 'four thugs: guns, and four more come running': foes(armed(four, 'gun'), 'hand', 4),
  'eight thugs: players use clubs': armed(eight, 'hand'), 'eight thugs: players use guns': armed(eight, 'gun'),
  'eight thugs: guns, and the thugs draw theirs': foes(armed(eight, 'gun'), 'gun'), 'eight thugs: guns, and four more come running': foes(armed(eight, 'gun'), 'hand', 4) }
console.log(`\nFour players, ${trials} fights each, seed 1927: enemy rounds faced, share of players seriously hurt, someone grievous, Resolve spent`)
Object.entries(FIGHTS).forEach(([n, sc]) => { const r = summarise(RULES, sc, trials, 1927); console.log(n.padEnd(52), r.exchanges.toFixed(1), pc(r.seriousPlus), pc(r.anyGrievous), r.spent.toFixed(1).padStart(5)) })
