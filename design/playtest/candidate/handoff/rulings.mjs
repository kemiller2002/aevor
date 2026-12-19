// Replays the six blind-review findings as deterministic cases against a guide text.
//
//   node handoff/rulings.mjs                      current ../guide.txt, every case must be determined
//   node handoff/rulings.mjs --guide FILE         any other guide text
//   node handoff/rulings.mjs --expect-ambiguous   passes only if all six are still ambiguous (W1 replay)
//
// Method and limit. Each finding lists the readings a facilitator could defend from the W1 text, as
// pure functions over one fixed fixture. A ruling is in force only while its exact clauses are present
// in the guide. Without them every reading stays admissible and the case fails if their outcomes differ.
// With them one reading remains and its expected state and retests are asserted. This anchors rulings
// to printed sentences. It is not a parser of English and not evidence about real facilitators.
// All rulings here are PROPOSED and need Warehouse-lead review.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const args=process.argv.slice(2)
const flag=name=>args.includes(name)
const option=name=>args.includes(name)?args[args.indexOf(name)+1]:null
const guidePath=option('--guide')??new URL('../guide.txt',import.meta.url)
const guideText=readFileSync(guidePath,'utf8')

// One action under the page 2 roll rules: free chain on raw 15+, paid die adds at least 10,
// at most two commitments, one cancellation per action, stop on success. Spends while short.
const resolve=({faces,mod,target,pool,counter=0,cap=2})=>{
 const step=(s,free)=>{
  if(s.total>=target)return s
  if(!free){
   if(!s.pool||s.commits===cap)return s
   const paid={...s,pool:s.pool-1,commits:s.commits+1}
   if(s.counter&&!s.cancels)return step({...paid,counter:s.counter-1,cancels:1},false)
   const raw=faces[s.used]
   return step({...paid,used:s.used+1,total:s.total+Math.max(10,raw)},raw>=15)
  }
  const raw=faces[s.used]
  return step({...s,used:s.used+1,total:s.total+raw},raw>=15)
 }
 const end=step({total:mod,used:0,pool,counter,commits:0,cancels:0},true)
 return {...end,success:end.total>=target,strong:end.total-target>=5,spent:pool-end.pool}
}

// Fire clock, page 5: ignition at the end of exchange one unless the drive stopped, smoke at the
// end of the second burning exchange, floor untenable after the third.
const fire=(driveStoppedInExchange,exchange)=>
 driveStoppedInExchange===1?'none':exchange<1?'none':exchange===1?'burning 1':exchange===2?'smoke in office route':'floor untenable'

// ---- A1 whistle timing ------------------------------------------------------------------------
// Exchange 1: protector evacuates 10+2 against 12, rescue hand waits, investigator whistles last.
// The rescue hand's pull is raw 13 + 5 against 18. Drive left running.
const pull=()=>resolve({faces:[13],mod:5,target:18,pool:3})
const whistle=({expiry,hold,order=['evacuate','wait','whistle'],second=['pull'],secondWhistlerFirst=false})=>{
 const whistledAt=order.indexOf('whistle'),waitedAt=order.indexOf('wait'),pulledAt=order.indexOf('pull')
 const sameExchange=pulledAt>whistledAt&&whistledAt>=0||hold&&waitedAt>=0&&waitedAt<whistledAt
 if(sameExchange){const r=pull();return {rescued:r.success,exchange:1,dice:r.used,spent:r.spent,actionsByRescuer:1}}
 if(second[0]==='whistle'){const r=pull();return {rescued:r.success,exchange:2,dice:r.used,spent:r.spent,actionsByRescuer:1}}
 const open=expiry==='whistler next turn'&&!secondWhistlerFirst
 const r=open?pull():{success:false,used:0,spent:0}
 return {rescued:r.success,exchange:2,dice:r.used,spent:r.spent,actionsByRescuer:open?1:0}
}
const A1={
 id:'A1',name:'whistle timing',rows:'PT-005 PT-023 PT-050 IX-032',
 clauses:['stays until the end of that exchange. Say so before anyone commits. A held pull resolves right after the whistle.',
  'Once the hand has gone there is nothing to pull. No roll is made and nothing is spent.',
  'You may hold your action for a trigger you name. It resolves right after the trigger, or is lost when the exchange ends.'],
 readings:{
  'expires at exchange end, waiting forfeits':()=>whistle({expiry:'exchange end',hold:false}),
  'lasts to whistler next turn, whistler late':()=>whistle({expiry:'whistler next turn',hold:false}),
  'lasts to whistler next turn, seat rotates':()=>whistle({expiry:'whistler next turn',hold:false,secondWhistlerFirst:true}),
 },
 ruled:()=>whistle({expiry:'exchange end',hold:true}),
 expected:{rescued:true,exchange:1,dice:1,spent:0,actionsByRescuer:1},
 retests:()=>{
  const rule={expiry:'exchange end',hold:true}
  assert.deepEqual(whistle({...rule,order:['whistle','pull','evacuate']}),{rescued:true,exchange:1,dice:1,spent:0,actionsByRescuer:1},'reversed order')
  // Whistle last, nobody holding: the GM has warned, the hand goes, the late pull rolls and spends nothing.
  assert.deepEqual(whistle({...rule,order:['evacuate','secure line','whistle']}),{rescued:false,exchange:2,dice:0,spent:0,actionsByRescuer:0},'expired opening costs nothing')
  // Whistle again first in exchange two, still before the floor is lost. Tomas is rescued once.
  assert.deepEqual(whistle({...rule,order:['evacuate','secure line','whistle'],second:['whistle','pull']}),{rescued:true,exchange:2,dice:1,spent:0,actionsByRescuer:1},'second whistle')
  assert.equal(fire(null,1),'burning 1');assert.equal(fire(null,2),'smoke in office route');assert.equal(fire(null,3),'floor untenable')
  // Counterexample tried against the ruling: can holding buy a second action? Never more than one per exchange.
  for(const order of [['wait','whistle','evacuate'],['whistle','wait','evacuate'],['evacuate','wait','whistle']])
   assert(whistle({...rule,order}).actionsByRescuer<=1)
  // A hold named after its trigger has already passed gains nothing this exchange.
  assert.equal(whistle({...rule,order:['whistle','wait','evacuate']}).exchange,2)
 }
}

// ---- B1 initial guide position ----------------------------------------------------------------
// Mechanic stops the drive (certain), negotiator evacuates 7+5 against 12, researcher traces
// 14+5 against 25, pays one, paid raw 2 counts 10, total 29. Protector stands ready.
const floor=({guideAtStart,log=[]})=>{
 const evac=resolve({faces:[7],mod:5,target:12,pool:3})
 const trace=resolve({faces:[14,2],mod:5,target:25,pool:3})
 const moved=log.some(a=>a.moves==='guide'&&a.before==='trace')
 const removedEarly=log.some(a=>a.removes==='guide'&&a.before==='rescue')
 const seated=guideAtStart==='seated'&&!moved&&!removedEarly
 return {
  traceSucceeded:trace.success,traceTotal:trace.total,researcherResolve:trace.pool,familySafe:evac.success,
  fire:fire(1,3),outline:removedEarly?'severed':seated?'one wide opening':'two separate outlines',
  tomas:removedEarly?'stranded, recorded':seated?'led out without a roll':'still inside, whistle or refit open',
  inspectionShowsGuide:true
 }
}
const B1={
 id:'B1',name:'initial guide position',rows:'PT-038 PT-050 PT-051 IX-017',
 clauses:['Before entry, mark the guide seated on the page 7 record.',
  'The guide starts seated and leaves its seat only through an action described at the table. Never decide its position after a roll. Anyone who looks at the sill sees where it sits.',
  'Guide seated at start [   ]'],
 readings:{
  'guide starts seated':()=>floor({guideAtStart:'seated'}),
  'guide starts shifted':()=>floor({guideAtStart:'shifted'}),
 },
 ruled:()=>floor({guideAtStart:'seated'}),
 expected:{traceSucceeded:true,traceTotal:29,researcherResolve:2,familySafe:true,fire:'none',outline:'one wide opening',tomas:'led out without a roll',inspectionShowsGuide:true},
 retests:()=>{
  // Explicit alternative: an action at the table shifts the guide before the trace. The trace still succeeds.
  const shifted=floor({guideAtStart:'seated',log:[{actor:'courier',moves:'guide',before:'trace'}]})
  assert.equal(shifted.traceSucceeded,true);assert.equal(shifted.researcherResolve,2)
  assert.equal(shifted.outline,'two separate outlines');assert.equal(shifted.tomas,'still inside, whistle or refit open');assert.equal(shifted.fire,'none')
  // Early severance after the printed warning strands Tomas and is recorded, never undone.
  assert.equal(floor({guideAtStart:'seated',log:[{actor:'mechanic',removes:'guide',before:'rescue'}]}).tomas,'stranded, recorded')
  // Counterexample tried: a position changed with no logged action. The model has no such input,
  // and identical logs always give identical endings.
  assert.deepEqual(floor({guideAtStart:'seated'}),floor({guideAtStart:'seated',log:[]}))
 }
}

// ---- C1 active defense ------------------------------------------------------------------------
// Courier (+3, 2 Resolve) flees across the wet quay at 18 with raw 9, then a paid raw 1.
// Protector (+5, 3 Resolve) holds the gate rope and would roll raw 12, then a paid raw 1.
const flee=({defenseApplies})=>{
 if(defenseApplies){
  const d=resolve({faces:[12,1],mod:5,target:18,pool:3})
  return {courier:d.success?'stopped':'escaped',total:d.total,roller:'protector',courierResolve:2,protectorResolve:d.pool,carbon:'kept'}
 }
 const c=resolve({faces:[9,1],mod:3,target:18,pool:2,counter:1})
 return {courier:c.success?'escaped':'stopped',total:c.total,roller:'courier',courierResolve:c.pool,protectorResolve:3-c.cancels,carbon:'kept'}
}
// A real threat: the courier tries to seize the ledger from a companion in the protector's reach.
const seize=({declared,faces,spend=true})=>{
 if(declared!=='before the attacker rolls')return {legal:false,cost:0}
 const d=resolve({faces,mod:5,target:18,pool:spend?3:0})
 return {legal:true,roller:'protector',attackerRolls:0,attackerMayCounter:false,sameMeansMayCancel:false,
  ledger:d.success?'kept':'seized as announced',total:d.total,protectorSpent:d.spent,courierResolve:2}
}
const C1={
 id:'C1',name:'active defense',rows:'PT-005 PT-007 PT-024 PT-027 IX-010 IX-011',
 clauses:['An active defense uses your action to intercept a threat of harm, capture or seizure aimed at you or anyone or anything in your reach. Declare it before the attacker rolls.',
  'You roll once in place of the attack, at the target the GM names, and only you extend or spend on it. The attacker neither rolls nor counters. On a miss the threat lands as announced.',
  'What you defend with cannot also cancel a commitment in that action. Getting away is not a threat to intercept. Stop it with your own action or an eligible counter.'],
 readings:{
  'fleeing cannot be actively defended, rope counters':()=>flee({defenseApplies:false}),
  'fleeing can be actively defended, protector rolls':()=>flee({defenseApplies:true}),
 },
 ruled:()=>flee({defenseApplies:false}),
 expected:{courier:'escaped',total:22,roller:'courier',courierResolve:0,protectorResolve:2,carbon:'kept'},
 retests:()=>{
  // The player's success is preserved through their own action: a grab at 18, raw 12 + 5, one paid die.
  const grab=resolve({faces:[12,1],mod:5,target:18,pool:3})
  assert.equal(grab.success,true);assert.equal(grab.total,27);assert.equal(grab.pool,2)
  assert.deepEqual(seize({declared:'before the attacker rolls',faces:[12,1]}),
   {legal:true,roller:'protector',attackerRolls:0,attackerMayCounter:false,sameMeansMayCancel:false,ledger:'kept',total:27,protectorSpent:1,courierResolve:2})
  assert.equal(seize({declared:'before the attacker rolls',faces:[3],spend:false}).ledger,'seized as announced')
  assert.deepEqual(seize({declared:'after seeing the roll',faces:[12,1]}),{legal:false,cost:0})
  // Counterexample tried: the rope used twice in one action. With no cancellation the courier's
  // first paid die lands and he escapes with a point left, so the single cancellation is all the rope did.
  const uncountered=resolve({faces:[9,1],mod:3,target:18,pool:2})
  assert.equal(uncountered.total,22);assert.equal(uncountered.pool,1);assert.equal(uncountered.cancels,0)
 }
}

// ---- B2 observation on severance ---------------------------------------------------------------
// Seated case after the rescue. The drive is stopped and the guide is removed, an exposed anchor
// operation. W02 is the active Encounter. The private draw is W01, Resonance "intelligence notices".
const resonance={W01:'intelligence notices',W08:'no additional detection'}
const sever=({sample,draw='W01',laterOperations=0})=>{
 const live=sample==='at the instant, channel live'
 const signal=live&&resonance[draw]==='intelligence notices'
 return {signalEscaped:signal,identitiesInferred:false,channel:'closed',tomas:'out',
  drawsMade:1,laterDraws:0*laterOperations,active:'W02',discard:[draw]}
}
const B2={
 id:'B2',name:'observation on severance',rows:'PT-017 PT-038 PT-039 IX-006 IX-019',
 clauses:['An operation that closes the overlap is observed at that instant, while the channel is still live. Resolve its draw, record whether a signal escaped, then close the channel. After closure make no further draw for this overlap.'],
 readings:{
  'observer sampled before the channel closes':()=>sever({sample:'at the instant, channel live'}),
  'observer sampled after the channel closes':()=>sever({sample:'after closure'}),
 },
 ruled:()=>sever({sample:'at the instant, channel live'}),
 expected:{signalEscaped:true,identitiesInferred:false,channel:'closed',tomas:'out',drawsMade:1,laterDraws:0,active:'W02',discard:['W01']},
 retests:()=>{
  const rule={sample:'at the instant, channel live'}
  assert.equal(sever({...rule,draw:'W08'}).signalEscaped,false,'a quiet card stays quiet')
  assert.equal(sever({...rule,laterOperations:3}).laterDraws,0,'no draw after closure')
  assert.equal(sever(rule).identitiesInferred,false)
  // Counterexample tried: the drawn card is also the active Encounter. One card cannot be in two
  // places, so the fixture keeps W02 active. The blind review used W01 for both and is corrected here.
  const r=sever(rule);assert(!r.discard.includes(r.active))
 }
}

// ---- C2 delayed threat --------------------------------------------------------------------------
// End of exchange one, drive still running, ignition warned. The mechanic plays A36 Buy Us Time
// for an ally to work a familiar stop. In the dividing fixture that ally has already acted.
const delay=({grant,allyActed=true,controls='in reach'})=>{
 const feasible=controls==='in reach'
 const canAct=feasible&&(grant==='one intervention by an unspent actor'?!allyActed:true)
 const legal=grant==='one intervention by an unspent actor'?canAct:feasible
 return {play:legal?'legal':'illegal, costs nothing',A36:legal?'discarded':'still in hand',
  allyActions:(allyActed?1:0)+(legal&&grant!=='a whole extra exchange'?1:0),
  extraExchange:legal&&grant==='a whole extra exchange',fire:fire(legal?1:null,1)}
}
const C2={
 id:'C2',name:'delayed threat',rows:'PT-005 PT-018 PT-020 IX-004',
 clauses:['Buy Us Time holds an unresolved threat for one feasible intervention by an actor who has not yet acted, using that action. The threat then resolves if still present. It adds no exchange and no action.'],
 readings:{
  'one intervention by an unspent actor':()=>delay({grant:'one intervention by an unspent actor'}),
  'a bonus action for any ally':()=>delay({grant:'a bonus action for any ally'}),
  'a whole extra exchange':()=>delay({grant:'a whole extra exchange'}),
 },
 ruled:()=>delay({grant:'one intervention by an unspent actor'}),
 expected:{play:'illegal, costs nothing',A36:'still in hand',allyActions:1,extraExchange:false,fire:'burning 1'},
 retests:()=>{
  const rule={grant:'one intervention by an unspent actor'}
  // The valid use still works: an unspent ally in reach stops the drive and there is no fire.
  assert.deepEqual(delay({...rule,allyActed:false}),{play:'legal',A36:'discarded',allyActions:1,extraExchange:false,fire:'none'})
  assert.deepEqual(delay({...rule,allyActed:false,controls:'inaccessible'}),{play:'illegal, costs nothing',A36:'still in hand',allyActions:0,extraExchange:false,fire:'burning 1'})
  assert.equal(fire(null,2),'smoke in office route');assert.equal(fire(null,3),'floor untenable')
  // A pause saves and restores the pending state unchanged.
  const pending={counter:{by:'protector',against:'courier',spent:[1,1]},ledger:'courier',carbon:'party',hands:[2,3,3],resolve:[2,3,3]}
  assert.deepEqual(JSON.parse(JSON.stringify(pending)),pending)
  // Counterexample tried: does the ruling ever hand out a second action? Never above one per actor.
  for(const allyActed of [true,false])for(const controls of ['in reach','inaccessible'])
   assert(delay({...rule,allyActed,controls}).allyActions<=1)
 }
}

// ---- Witness benefit, player example against the GM page ----------------------------------------
// Example: need 18, raw 9 + 5 = 14, one point, paid raw 2 counts 10, total 24, two points left.
const witness=({introductionAt},total)=>({trust:total>=18,introduction:total>=introductionAt,officeKey:introductionAt===18&&total>=23,leavesForWork:total<18})
const benefit=introductionAt=>Object.fromEntries([17,18,22,23,24].map(t=>[t,witness({introductionAt},t)]))
const W={
 id:'WB',name:'witness benefit',rows:'PT-004 PT-032 PT-052 PT-053 IX-028',
 clauses:['You gain her trust and the introduction you asked for. You also beat the target by at least five, so you get the extra the GM named before you rolled.',
  'Trust 18 gets a personal introduction, strong success also gets the office key.'],
 forbidden:['so you also get the introduction the GM offered'],
 readings:{
  'player example: introduction needs a margin of five':()=>benefit(23),
  'GM page: introduction on 18, key on a margin of five':()=>benefit(18),
 },
 ruled:()=>benefit(18),
 expected:{
  17:{trust:false,introduction:false,officeKey:false,leavesForWork:true},
  18:{trust:true,introduction:true,officeKey:false,leavesForWork:false},
  22:{trust:true,introduction:true,officeKey:false,leavesForWork:false},
  23:{trust:true,introduction:true,officeKey:true,leavesForWork:false},
  24:{trust:true,introduction:true,officeKey:true,leavesForWork:false}},
 retests:()=>{
  const example=resolve({faces:[9,2],mod:5,target:18,pool:3})
  assert.equal(example.total,24);assert.equal(example.pool,2);assert.equal(example.strong,true)
  // The player page must not name the key. It is the GM's to offer.
  const playerPage=guideText.split('\n%\n').find(b=>b.startsWith('PLAYER'))
  assert(playerPage&&!/office key/i.test(playerPage))
 }
}

const cases=[A1,B1,C1,B2,C2,W]
const same=(a,b)=>{try{assert.deepEqual(a,b);return true}catch{return false}}
const judge=(text,k)=>{
 const inForce=k.clauses.every(c=>text.includes(c))&&(k.forbidden??[]).every(c=>!text.includes(c))
 if(inForce)return {state:'determined',outcomes:[k.ruled()]}
 const outcomes=Object.entries(k.readings).map(([name,run])=>[name,run()])
 const distinct=outcomes.filter(([,o],i)=>outcomes.findIndex(([,p])=>same(o,p))===i)
 return {state:distinct.length>1?'ambiguous':'determined',outcomes:distinct}
}

const results=cases.map(k=>({k,...judge(guideText,k)}))
for(const {k,state,outcomes} of results){
 console.log(`${k.id.padEnd(3)} ${k.name.padEnd(26)} ${state.toUpperCase().padEnd(11)} ${k.rows}`)
 if(state==='ambiguous')for(const [name,o] of outcomes)console.log('      '+name+' -> '+JSON.stringify(o))
}
const ambiguous=results.filter(r=>r.state==='ambiguous').map(r=>r.k.id)

if(flag('--expect-ambiguous')){
 assert.equal(ambiguous.length,cases.length,'expected every case to be ambiguous under this text, determined: '+results.filter(r=>r.state!=='ambiguous').map(r=>r.k.id))
 console.log('All six findings reproduce as ambiguous under this guide text, as expected for W1.')
}else{
 if(ambiguous.length){console.log('FAIL: '+ambiguous.join(', ')+' admit more than one outcome under this guide text.');process.exit(1)}
 for(const {k,outcomes} of results){
  assert.deepEqual(outcomes[0],k.expected,k.id)
  k.retests()
  // Negative control: delete any one clause of the ruling and the case must fall back to ambiguous.
  for(const clause of k.clauses)assert.equal(judge(guideText.replace(clause,''),k).state,'ambiguous',k.id+' survived without: '+clause)
  for(const old of k.forbidden??[])assert.equal(judge(guideText+old,k).state,'ambiguous',k.id+' tolerated: '+old)
 }
 const controls=cases.reduce((n,k)=>n+k.clauses.length+(k.forbidden??[]).length,0)
 console.log(`PASS: 6 cases determined with expected outcomes and retests. ${controls} clause-removal controls each returned the case to ambiguous. Proposed rulings, unreviewed.`)
}
