import {play, reward, cards} from './effects.mjs'
import assert from 'node:assert/strict'
import test from 'node:test'
const ids=Object.keys(cards).filter(id=>id.startsWith('A'))
test('A12 shifts harm to H. L cannot subsequently use self-only A07 to pad H',()=>{
 const state={lead:'L',hands:{L:['A07'],H:['A12'],M:[]},used:[],discard:[],agency:ids.filter(x=>!['A07','A12'].includes(x)),facts:{reachable:true,padding:true},severity:2,window:'consequence',pending:true,victim:'L'}
 const changed=play(state,'H','A12')
 assert.equal(changed.victim,'H')
 assert.deepEqual(play(changed,'L','A07'),changed)
})
test('W02 unlisted Discover followed by W03 repeated Discover cannot draw',()=>{
 const s={lead:'L',hands:{L:[],H:[],M:[]},discard:[],agency:ids,active:'W02',task:'scrape',kind:'Discover',meaningful:true,settled:true,certain:true,solved:[]}
 const first=reward(s)
 assert.deepEqual(first.hands.L,[])
 const again=reward({...first,active:'W03'})
 assert.deepEqual(again.hands.L,[])
})
for(const id of ['A07','A08'])test(id+' current victim, transferred victim and finality',()=>{
 const s={lead:'L',victim:'L',hands:{L:[id],H:['A12']},used:[],discard:[],window:'consequence',
  facts:{reachable:true,padding:true},pending:true,failedManeuver:true,scrape:true,severity:2}
 const direct=play(s,'L',id)
 assert.deepEqual([direct.scrape,direct.severity],id==='A07'?[true,1]:[false,2])
 const redirected=play(s,'H','A12')
 assert.deepEqual(play(redirected,'L',id),redirected)
 const final={...s,settled:true}
 assert.deepEqual(play(final,'L',id),final)
})
test('W03 costly achievement versus partial, unpaid or retroactive success',()=>{
 const s={lead:'L',hands:{L:[]},discard:[],agency:ids,active:'W03',task:'rescue',kind:'Recover',
  meaningful:true,settled:true,total:17,target:18,solved:[],costPaid:true,agreedBeforeRoll:true,achievement:'full'}
 assert.deepEqual(reward(s).hands.L,['A01'])
 for(const change of [{costPaid:false},{agreedBeforeRoll:false},{achievement:'partial'}])
  assert.deepEqual(reward({...s,...change}).hands.L,[])
})
import {extend} from './effects.mjs'
for(const flag of ['settled','declined'])test('free die expires: '+flag,()=>{
 const a={total:17,raw:15,target:18,[flag]:true}
 assert.deepEqual(extend(a,10),a)
})
test('helper zero is already committed',()=>{
 const s={lead:2,hands:{1:['A31']},used:[],acted:[0],discard:[],facts:{canHelp:true},cooperation:0,window:'before',mod:2,baseTarget:25,target:22}
 assert.deepEqual(play(s,1,'A31'),s)
})
test('no harm left to transfer',()=>{
 const s={lead:'L',victim:'L',hands:{L:['A07'],H:['A12']},used:[],discard:[],window:'consequence',facts:{reachable:true,padding:true},pending:true,severity:1}
 const safe=play(s,'L','A07')
 assert.equal(safe.severity,0)
 assert.deepEqual(play(safe,'H','A12'),safe)
})
for(const [severity,scrape] of [[1,true],[2,false]])test('remaining harm redirects '+severity,()=>{
 const s={lead:'L',victim:'L',hands:{L:['A07'],H:['A12']},used:[],discard:[],window:'consequence',facts:{reachable:true,padding:true},pending:true,severity,scrape}
 const r=play(play(s,'L','A07'),'H','A12')
 assert.deepEqual([r.victim,r.severity,r.scrape,r.discard],['H',severity-1,scrape,['A07','A12']])
})
