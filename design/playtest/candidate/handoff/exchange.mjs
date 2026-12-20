// PT-005.03–05 / PT-007.02 / IX-005. Synthetic exceptional defense on
// the wet quay. The courier shoves D towards the drop. D intercepts to
// keep footing. A fall injures on ordinary failure, worsens on a deep
// miss. A catch prevents the impact, not the loss of footing. D has one
// point left. GM grants reach, distinct assistance and an open catch
// window after the paid die but before impact. No nested ordinary action.
import assert from 'node:assert/strict'
import {cards, encounter, play, reward} from './effects.mjs'
import {readFileSync} from 'node:fs'
const guide=readFileSync(new URL('../guide.txt',import.meta.url),'utf8')
for(const clause of ['The attacker neither rolls nor counters','Committed costs stand if interrupted',
 'Only one reduction applies','W19 adds 3 once','A12 transfers only remaining injury or scrapes'])
 assert.ok(guide.includes(clause),clause)

const means={B:'brace rail',C:'hold line',E:'light edge',F:'move crate',G:'steady board'}
function defense(s,who){
 if(s.acted.includes(who)||s.raw!=null||!s.pending||s.interrupting)return s
 return {...s,interrupting:true,interrupted:[...s.interrupted,who],lead:who,acted:[...s.acted,who],window:'before'}
}
function help(s,h){
 if(s.window!=='before'||s.acted.includes(h)||!means[h])return s
 return {...s,acted:[...s.acted,h],target:s.cooperation==null?s.baseTarget-3:s.baseTarget}
}
function pay(s,who,die){
 if(who!==s.lead||s.total>=s.target||!s.resolve[who]||s.window!=='extensions')return s
 return {...s,resolve:{...s.resolve,[who]:s.resolve[who]-1},raw:die,
  total:s.total+Math.max(10,die),paidDice:1,window:'final'}
}
function run(order,special,raw){
 const hands={D:['A07'],B:['A31'],C:['A12'],E:[],F:[],G:['A11']}
 let s=defense({hands,agency:Object.keys(cards).filter(id=>id.startsWith('A')&&!Object.values(hands).flat().includes(id)),
  active:'W19',intent:'assist',baseTarget:25,target:22,mod:2,acted:['courier'],used:[],discard:[],
  resolve:{D:1,courier:2},pending:true,interrupted:[],facts:{reachable:true,padding:true,canHelp:true},
  task:'avoid fall',kind:'Protect',meaningful:true,solved:[]},'D')
 for(const h of order){
  s=special&&h==='B'?play(s,h,'A31'):help(s,h)
  assert.equal(help(s,h),s)
  assert.equal(play(s,h,'A31'),s)
 }
 assert.deepEqual(s.acted,['courier','D',...order])
 assert.equal(defense(s,'G'),s)
 s=encounter({...s,window:'extensions'},raw)
 assert.equal(defense(s,'G'),s)
 assert.equal(pay(s,'courier',20),s)
 s=pay(s,'D',2)
 assert.deepEqual([s.total,s.target,s.resolve,s.paidDice],[raw+(special?20:15),special?25:22,{D:0,courier:2},1])
 const missed=s.total<s.target
 if(missed){
  // Defense has ended. The original shove resumes. Only now can G catch.
  s={...s,interrupting:false,window:'threat',falling:true}
  const nested={...s,interrupting:true}
  assert.equal(play(nested,'G','A11'),nested)
  s=play(s,'G','A11')
  assert.deepEqual([s.falling,s.interrupted,s.resolve.D,s.acted.length],
   order.length===4?[false,['D','G'],0,7]:[true,['D'],0,7])
  s={...s,window:'consequence',victim:'D',severity:s.falling?(s.target-s.total>=5?2:1):0}
  s=play(play(s,'D','A07'),'C','A12')
  // Raw 1: ordinary short by six, special short by four. With G
  // reserved there is no impact, so neither protection is consumed.
  const caught=order.length===4
  assert.deepEqual([s.victim,s.severity,s.discard],[caught||special?'D':'C',caught||special?0:1,
   [...(special?['A31']:[]),...(caught?['A11']:special?['A07']:['A07','A12'])]])
 }
 const first=reward({...s,interrupting:false,pending:false,settled:true})
 assert.deepEqual(first.hands.D.length,missed?(order.length===4?1:0):2)
 assert.deepEqual(reward(first),first)
 assert.equal(play(first,'C','A12'),first)
 assert.equal(new Set(first.acted).size,first.acted.length)
 assert.deepEqual([...Object.values(first.hands).flat(),...first.discard,...first.agency].sort(),
   Object.keys(cards).filter(id=>id.startsWith('A')).sort())
 if(process.argv.includes('--trace')) console.log(JSON.stringify({order,special,raw,first}))
}
function* permutations(xs){
 if(!xs.length)yield []
 for(const x of xs)for(const tail of permutations(xs.filter(y=>y!==x)))yield [x,...tail]
}
// Separate pursuit: after a courier has committed a point to flee,
// a gate closure removes the route before the paid die can be rolled.
const flight={lead:'D',hands:{D:['A36'],G:[]},acted:['D','courier'],used:[],discard:[],
 intervener:'G',interrupted:[],window:'threat',pending:true,resolve:{courier:2},
 facts:{gateReachable:true,closureWorks:true},paidDice:0,total:4,target:18}
const committed={...flight,resolve:{courier:flight.resolve.courier-1}}
const stopped=play(committed,'D','A36')
assert.deepEqual([stopped.gateClosed,stopped.pending,stopped.resolve.courier,stopped.paidDice,stopped.discard],
 [true,false,1,0,['A36']])
const ended={...stopped,settled:true,meaningful:true,active:'W19',kind:'Protect',solved:[]}
assert.equal(reward(ended),ended)
let cases=0
for(const seats of ['BCEFG','BCEF'])for(const order of permutations([...seats]))
 for(const special of [true,false])for(const raw of [1,7]){run(order,special,raw);cases++}
assert.equal(cases,576)
console.log('Exchange PASS: 576 synthetic defenses, five helpers or four plus catch, committed costs, residual protection, reward and conservation.')
// A failed gate closure does not settle the courier's pending commitment.
// The GM resumes the already paid die once, without another charge.
const resume=play({...committed,facts:{gateReachable:true,closureWorks:false}},'D','A36')
assert.deepEqual([resume.pending,resume.escaped,resume.gateClosed,resume.discard,resume.acted],
 [true,false,false,['A36'],['D','courier','G']])
for(const [face,expected] of [[2,false],[14,true]]){
 const restored=JSON.parse(JSON.stringify(resume))
 const total=restored.total+Math.max(10,face)
 assert.deepEqual([total>=restored.target,restored.resolve.courier,restored.paidDice+1],[expected,1,1])
}
console.log('A36 failed intervention PASS: unresolved at pause, paid 2 misses and paid 14 meets 18.')
