// Independent SA-12 scripted decisions from guide pp. 2–6.
// No imports from the implementation. Each token is a chosen event.
// Numeric tokens are raw d20 faces. A counter consumes a commitment without a die.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const cards = JSON.parse(readFileSync(new URL('../cards.json', import.meta.url)))
const card = id => cards.find(c => c.id === id)
function play(target, bonus, balance, events, opponent = 0) {
  let total = bonus, due = 'first', committed = 0, canceled = false, dice = 0
  for (const event of events) {
    assert(dice === 0 || total < target, 'already succeeded')
    if (event === 'pass') {
      assert.equal(due,'free')
      due = null
    } else if (event === 'pay') {
      assert(due === null && balance > 0 && committed < 2, 'invalid payment')
      committed++
      balance--
      due = 'paid'
    } else if (event === 'counter') {
      assert(due === 'paid' && opponent > 0 && !canceled, 'invalid counter')
      opponent--
      canceled = true
      due = null
    } else {
      assert(due && Number.isInteger(event) && event >= 1 && event <= 20, 'invalid die')
      total += due === 'paid' && event < 10 ? 10 : event
      dice++
      due = event >= 15 ? 'free' : null
    }
  }
  assert(dice && due !== 'paid','unfinished roll')
  return [total, balance, opponent, dice, total - target]
}
assert.deepEqual(play(18,5,3,[13]),[18,3,0,1,0])
assert.deepEqual(play(25,5,3,[14,'pay',2]),[29,2,0,2,4])
assert.deepEqual(play(18,3,2,[9,'pay','counter','pay',1],3),[22,0,2,2,4])
assert.deepEqual(play(18,5,3,[12,'pay',1]),[27,2,0,2,9])
assert.deepEqual(play(18,5,3,[3]),[8,3,0,1,-10])
assert.deepEqual(play(18,5,3,[9,'pay',2]),[24,2,0,2,6])
assert.deepEqual(play(25,2,3,[15,1,'pay',1]),[28,2,0,3,3])
assert.deepEqual(play(25,2,3,[1,'pay',15,2,'pay',2]),[30,1,0,4,5])
assert.deepEqual(play(25,2,3,[15,'pass','pay',1]),[27,2,0,2,2])
assert.throws(()=>play(18,5,3,[13,'pay',1]),/already succeeded/)
assert.throws(()=>play(25,2,3,[1,'pay',1,'pay',1,'pay']),/invalid payment/)
assert.throws(()=>play(25,2,3,[1,'pay','counter','pay','counter'],2),/invalid counter/)
assert.deepEqual([17,18,22,23,24].map(t=>t<18?'leaves':t-18<5?'intro':'intro + key'),
  ['leaves','intro','intro','intro + key','intro + key'])
assert.equal(card('W01').fields[5],'intelligence notices')
assert.equal(card('W02').fields[1],'+3 exploit opportunity')
assert.equal(card('A36').fields[1],'delay unresolved threat for feasible intervention')
console.log('PASS independent fixed rolls, balances, extension windows, cost limits, witness margins and three card fields. Narrative comparison is in oracle.md.')
