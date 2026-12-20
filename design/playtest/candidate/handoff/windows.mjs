// PT-005 synthetic timing probes. Keep all prerequisites live while changing only
// the window, then replay responses with sequential cost and hand state.
// The GM supplies stage and facts. A threat can arise separately from a roll.
// These probes test admissibility, not a universal order of fictional events.
import assert from 'node:assert/strict'
import {cards,play,encounter,extend} from './effects.mjs'

// Independently transcribed from pages 2–3 and printed faces. "before"
// combines declaration, choice, positioning and pre-roll in this driver.
const groups={
 before:[3,4,6,13,14,15,16,17,19,20,21,22,23,24,25,26,27,28,29,30,31,32,35],
 initial:[2],final:[1,5],threat:[9,10,11,18,33,36],consequence:[7,8,12,34]
}
const stages=['before','initial','extensions','paid','counter','final','threat','consequence','resolved','reward']
const ids=Object.values(groups).flat().map(n=>'A'+String(n).padStart(2,'0'))
assert.deepEqual(ids.sort(),Object.keys(cards).filter(id=>id.startsWith('A')).sort())
function setup(id,h){
 return {lead:0,victim:0,intervener:2,hands:{0:[],1:[],2:[],[h]:[id]},used:[],acted:[],
  interrupted:[],discard:[],private:{observer:'unknown'},pending:true,raw:9,mod:0,
  replacement:16,total:19,target:25,baseTarget:25,distraction:-2,paidDice:1,severity:2,
  failedManeuver:true,scrape:true,push:true,falling:true,opening:true,disadvantage:true,
  engaged:true,gear:[],interruption:true,panic:1,facts:{
   knownWeakness:true,routes:[{name:'floor',risk:2},{name:'dock',risk:1}],
   padding:true,nearCover:'crate',brace:true,reachable:true,exit:'street',compatibleStep:'line',
   rail:true,audible:true,clearStep:true,priorPossible:true,ordinaryAvailable:'chalk',
   visitPossible:true,crowd:true,rumorChannel:'shift',obligation:'guide',scrapeSeen:true,
   shiftSeen:true,question:'inconsistency',experience:'drive',visibleTension:'frown',
   categoryRequested:true,edgeStops:2,canHelp:true,compatible:true,optionalTool:true,
   substitute:'card',gateReachable:true,closureWorks:true}}
}
const deny=(s,h,id,why)=>assert.deepEqual(play(structuredClone(s),h,id),s,id+' '+why)
let profiles=0,misses=0
for(const id of ids){
 const n=Number(id.slice(1))
 const right=Object.keys(groups).find(k=>groups[k].includes(n))
 for(const h of [34,36].includes(n)?[0,1]:[11,12,17,31,32,33].includes(n)?[1]:[0]){
  profiles++
  let cursor=setup(id,h)
  for(const window of stages){
   const probe={...setup(id,h),window}
   deny({...probe,settled:true},h,id,'settled '+window)
   deny({...probe,used:[h]},h,id,'already used '+window)
   if(window!==right){deny(probe,h,id,'wrong '+window);misses++}
   cursor.window=window
   const prior=structuredClone(cursor)
   const next=play(cursor,h,id)
   assert.deepEqual(cursor,prior,id+' mutated prior state')
   if(window===right){
    assert.deepEqual(next.discard,[id],id+' '+window)
    assert.deepEqual(next.used,[h])
    assert.deepEqual(next.hands[h],[])
    assert.deepEqual(next.private,prior.private)
    assert.deepEqual(next.acted,n===36?[2]:[11,13,31].includes(n)?[h]:[])
   }else assert.deepEqual(next,prior,id+' repeated/early cost '+window)
   cursor=next
  }
  if(process.argv.includes('--trace'))console.log(id,h,right,cursor.discard)
 }
}
assert.equal(profiles,38)
// A02 changes natural eligibility in either direction. Initial replacement
// closes even though an unused second card would fix the subsequent miss.
for(const [first,replacement,extra] of [[10,15,4],[15,10,0]]){
 const s={...setup('A02',0),active:'W19',intent:'pull',mod:2,paidDice:0,
  hands:{0:['A02','A01'],1:[],2:[]},window:'initial',replacement}
 const r=play(encounter(s,first),0,'A02')
 const u=extend(r,4)
 assert.equal(u.total,replacement+2+extra)
 deny({...u,window:'final'},0,'A01','second play')
}
// The same unresolved threat can outlast a disengagement. Clear ground
// alone cannot disengage an actor who is already out of reach.
deny({...setup('A18',0),window:'threat',engaged:false},0,'A18','already disengaged')
console.log('Agency timing PASS: 36 IDs, 38 holder profiles, '+misses+' wrong windows, settled and used guards, two reroll paths, A18 already clear.')
