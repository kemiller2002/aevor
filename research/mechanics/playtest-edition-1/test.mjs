import assert from 'node:assert/strict'
import { distribution, chance, bands, meanSpent } from './roll.mjs'
import { levelFor, RULES, SCENES, summarise } from './skirmish.mjs'
const total = o => o.reduce((s, x) => s + x.p, 0)
const win = spec => chance(distribution(spec), o => o.total >= spec.target)
const RATINGS = [0, 2, 5, 8], TARGETS = [12, 18, 25, 32], POINTS = [0, 1, 2]
const grid = RATINGS.flatMap(rating => TARGETS.flatMap(target => POINTS.map(resolve => ({ rating, target, resolve }))))
const near = (a, b, e = 1e-9) => Math.abs(a - b) <= e
const checks = {
  'probability sums to one': () => grid.forEach(g => assert(near(total(distribution(g)), 1, 1e-6))),
  'hand calculation: +5 against 18 with no Resolve is 40%': () => assert(near(win({ rating: 5, target: 18 }), 0.40, 1e-3)),
  'hand calculation: +5, one Resolve, only a first die of 1 or 2 can fail': () => {
    // first 3..14 reaches 18 with +10. 15+ succeeds at once. 1 needs 12+, 2 needs 11+ on the paid die.
    assert(near(win({ rating: 5, target: 18, resolve: 1 }), 1 - (0.05 * 11 / 20 + 0.05 * 10 / 20), 1e-6)) },
  'better ratings never hurt': () => TARGETS.forEach(target => POINTS.forEach(resolve => RATINGS.slice(1).forEach((r, i) =>
    assert(win({ rating: r, target, resolve }) >= win({ rating: RATINGS[i], target, resolve }) - 1e-9)))),
  'harder targets never help': () => RATINGS.forEach(rating => POINTS.forEach(resolve => TARGETS.slice(1).forEach((t, i) =>
    assert(win({ rating, target: t, resolve }) <= win({ rating, target: TARGETS[i], resolve }) + 1e-9)))),
  'more Resolve never hurts': () => RATINGS.forEach(rating => TARGETS.forEach(target => POINTS.slice(1).forEach((k, i) =>
    assert(win({ rating, target, resolve: k }) >= win({ rating, target, resolve: POINTS[i] }) - 1e-9)))),
  'never more than two paid dice': () => assert(distribution({ rating: 0, target: 32, resolve: 9 }).every(o => o.spent <= 2)),
  'rolling on after success does not change the chance of success': () => grid.forEach(g =>
    assert(near(win(g), chance(distribution({ ...g, extendPastSuccess: false }), o => o.total >= g.target), 2e-6))),
  'rolling on after success makes extras more common': () => assert(
    chance(distribution({ rating: 5, target: 18 }), o => o.total >= 28) > chance(distribution({ rating: 5, target: 18, extendPastSuccess: false }), o => o.total >= 28)),
  'a counter costs the point and removes the die': () => assert(
    win({ rating: 5, target: 18, resolve: 1, cap: 1 }) > win({ rating: 5, target: 18, resolve: 1, cap: 1, cancels: 1 })
    && near(win({ rating: 5, target: 18, resolve: 1, cancels: 1 }), win({ rating: 5, target: 18 }), 1e-6)),
  'owner example: a 19 with +5 against 18 may still roll on': () => assert(distribution({ rating: 5, target: 18 }).some(o => o.total > 25)),
  'bands cover every success': () => grid.forEach(g => { const o = distribution(g)
    assert(near(bands(o, g.target).reduce((a, b) => a + b, 0), win(g), 1e-9)) }),
  'harm: a club at +9 is minor, at +10 serious, at +20 grievous': () =>
    assert.deepEqual([9, 10, 20, 30].map(m => levelFor(RULES, m, 0, 3)), [0, 1, 2, 3]),
  'harm: fists never pass serious': () => assert.equal(levelFor(RULES, 45, 0, 1), 1),
  'harm: a gun starts at serious and needs 20 over to threaten life': () =>
    assert.deepEqual([0, 10, 20].map(m => levelFor(RULES, m, 1, 3)), [1, 2, 3]),
  'a bigger margin never lowers harm': () => Array.from({ length: 50 }, (_, m) => m).forEach(m =>
    assert(levelFor(RULES, m + 1, 0, 3) >= levelFor(RULES, m, 0, 3))),
  'same seed, same fight': () => { const sc = Object.values(SCENES)[0]
    assert.deepEqual(summarise(RULES, sc, 200, 7), summarise(RULES, sc, 200, 7)) },
  'a spender’s mean cost never exceeds the cap': () => grid.forEach(g => assert(meanSpent(distribution(g)) <= 2)),
}
const failed = Object.entries(checks).filter(([name, run]) => { try { run(); console.log('PASS', name); return false } catch (e) { console.log('FAIL', name, e.message); return true } })
console.log(`${Object.keys(checks).length - failed.length}/${Object.keys(checks).length} checks passed`)
process.exitCode = failed.length ? 1 : 0
