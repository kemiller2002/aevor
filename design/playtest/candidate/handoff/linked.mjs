// W1.2d compatible, inherited W1.2c scripted inputs, synthetic only. Run from candidate. Party import runs its controls.
import assert from 'node:assert/strict'
import {start,tick,act,inventory,close} from './party.mjs'
import {encounter,play,reward,privateDraw,extend} from './effects.mjs'
import {readFileSync} from 'node:fs'
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8')
for(const phrase of ['trace is Discover','No switching','self protection applies only','even when unlisted'])
 assert(read('guide.txt').includes(phrase),phrase)
for(const phrase of ['10 + 5 + 3','Draw A09 and discard A05','4, 4, 3'])
 assert(read('README.md').includes(phrase),phrase)
function check(s,event){
 inventory(s)
 assert(s.players.every(p=>p.hand.length<=3&&p.r>=0))
 s.log.push([event,s.active,s.players.map(p=>[p.at,p.used,p.r,[...p.hand]]),[...s.out],[...s.discard]])
}
function zones(s){
 return {hands:Object.fromEntries(s.players.map((p,i)=>[i,p.hand])),agency:s.deck,discard:s.discard,
  active:s.active,world:s.world,worldDiscard:s.out,solved:s.solved}
}
function apply(s,z){
 s.players.forEach((p,i)=>p.hand=z.hands[i])
 Object.assign(s,{deck:z.agency,discard:z.discard,solved:z.solved,world:z.world,out:z.worldDiscard})
 inventory(s)
}
function commit(a,actor,face,opponent){
 assert(a.total<a.target && a.n<2 && actor.r>0 && (a.raw<15||a.declined)&&!a.settled)
 if(opponent)assert(!a.cancelled && opponent.r>0 && opponent.free && opponent.sees && face===null)
 else assert(Number.isInteger(face)&&face>=1&&face<=20)
 actor.r--;a.n++
 if(opponent){opponent.r--;a.cancelled=true}
 else {a.declined=false;a.raw=face;a.total+=Math.max(10,face)}
}
function task(s,lead,task,kind,to,roll,trim){
 const p=s.players[lead]
 assert(!s.closed)
 if(p.at!==to)assert(['street-office','street-quay','quay-floor'].includes(p.at+'-'+to))
 act(p);p.at=to
 let a={...zones(s),lead,task,kind,meaningful:true,certain:!roll,trim,used:[],acted:[],facts:{},n:0}
 if(roll){
  const [raw,target,intent]=roll
  a=encounter({...a,target,intent,mod:5},raw)
  if(task==='trust')a=play({...a,window:'final'},lead,'A01')
  if(task==='trace'&&a.total<target)commit(a,p,2)
  assert(a.total>=target)
 }
 apply(s,reward({...a,settled:true}))
 check(s,[task,a.total??'certain'])
 return a.total
}
function run(pauses,displaced=false){
 let s=Object.assign(start(['Negotiator','Mechanic','Occult researcher']),{discard:[],solved:[],log:[],seen:[],secret:{}})
 s.world.sort()
 const pause=id=>{if(pauses.includes(id))s=JSON.parse(JSON.stringify(s))}
 tick(s)
 assert.equal(task(s,0,'trust','Persuade','street',[8,18,'assure']),18)
 task(s,1,'scrape','Discover','quay')
 task(s,2,'reflection','Discover','quay')
 assert.deepEqual(s.players.map(p=>p.hand),[['A02'],['A03','A04','A07'],['A05','A06','A08']])
 tick(s)
 task(s,0,'plan','Persuade','office')
 task(s,2,'carbon','Recover','quay')
 s.copy=2;s.original='courier'
 pause('access')
 assert.equal(s.active,'W02')
 tick(s)
 if(displaced)s.guide='displaced' // separate initial-condition control
 task(s,1,'stop','Protect','floor')
 s.drive=false
 assert.equal(task(s,0,'family','Protect','office',[10,12,'address threat']),18)
 s.family='safe'
 assert.equal(task(s,2,'trace','Discover','floor',[14,25,'reveal outline'],'A05'),29)
 const z=privateDraw({...zones(s),seen:s.seen,operation:'trace',live:true,exposed:true,private:s.secret,facts:{canNegotiate:false}},'Resonance')
 apply(s,z);s.seen=z.seen;s.secret=z.private
 assert.deepEqual([s.active,s.out,s.secret,s.seen],['W03',['W01','W02','W04'],{},['trace']])
 s.courier='street';s.open=!s.drive&&s.guide==='seated'&&s.solved.includes('trace')
 check(s,'private draw')
 const escort=()=>{assert(s.open,'blocked passage');task(s,1,'escort','Recover','floor');s.tomas='out'}
 if(!displaced)assert.throws(escort,/spent action/)
 pause('before escort')
 const wide=s.open
 tick(s)
 s.open=wide // sustained aligned opening, distinct from party's transient whistle
 assert.equal(s.active,'W05')
 if(displaced){assert.throws(escort,/blocked passage/);assert.equal(s.tomas,'inside')}
 else escort()
 close(s,[0,1,2]);check(s,'bank')
 assert.throws(()=>close(s,[0,1,2]))
 assert.deepEqual(s.players.map(p=>p.r),[4,4,3])
 assert.deepEqual(s.players[2].hand,['A06','A08','A09'])
 assert.deepEqual(s.discard,['A01','A05'])
 assert.deepEqual([s.family,s.fire,s.copy,s.knowsCopy,s.tomas],['safe',0,2,false,displaced?'inside':'out'])
 return s
}
const reference=run([])
for(const pauses of [['access'],['before escort'],['access','before escort']])assert.deepEqual(run(pauses),reference)
run(['before escort'],true)
if(process.argv.includes('--trace'))console.log(JSON.stringify(reference))
for(const pc of [true,false]){
 const actor={r:pc?3:2},other={r:pc?2:3,sees:true,free:true}
 const a=encounter({active:'W03',mod:pc?5:3,target:18,intent:pc?'grab':'flee',n:0},5)
 commit(a,actor,null,other)
 const before=structuredClone([a,actor,other])
 assert.throws(()=>commit(a,actor,null,other))
 assert.deepEqual([a,actor,other],before)
 commit(a,actor,1)
 assert.deepEqual([a.total,actor.r,other.r],pc?[20,1,1]:[18,0,2])
}
console.log('Linked W01–05 PASS: 3 restored histories identical, displaced control, two reciprocal commitments with denied second counters. Fixed facts, no general movement or free-chain model.')
// Independent bounded failure paths. Facts supplied by the adjudicator.
const guide=read('guide.txt')
assert(guide.includes('No roll or card makes him abandon his family'))
function approach(goal,trained,access,pressure,face){
 const s={goal,rolls:0,r:0,hand:[],effect:'blocked'}
 if(!access||!trained||goal==='abandon family'||goal==='heal by tracing')return s
 if(pressure){
  s.rolls++
  if(face+5<18)return {...s,effect:'lost time'}
 }
 return {...s,effect:goal}
}
const terse=approach('stabilize',true,true,false)
assert.deepEqual(terse,{goal:'stabilize',rolls:0,r:0,hand:[],effect:'stabilize'})
assert.deepEqual(approach('stabilize',true,true,false,20),terse)
for(const goal of ['abandon family','heal by tracing']){
 const blocked=approach(goal,true,true,true,20)
 assert.deepEqual([blocked.rolls,blocked.effect],[0,'blocked'])
}
assert.equal(approach('open for evacuation',true,true,false).effect,'open for evacuation')
const apparatus={owner:'hospital',operator:'medic',permission:true}
const use=()=>approach('stabilize',apparatus.operator==='medic',apparatus.permission,true,13)
assert.equal(use().effect,'stabilize')
apparatus.permission=false
assert.equal(use().rolls,0)
assert.deepEqual([apparatus.operator,apparatus.owner],['medic','hospital'])
assert.equal(approach('apply ordinary dressing',true,true,false).effect,'apply ordinary dressing')
let loss=start(['Mechanic','Protector','Negotiator'])
Object.assign(loss.players[0],{r:0,learned:'guide can shift',practice:'attempted refit',mastery:false})
loss=JSON.parse(JSON.stringify(loss))
assert.equal(loss.players[0].r,0)
close(loss,[0])
const {r,learned,practice,mastery}=loss.players[0]
assert.deepEqual([r,learned,practice,mastery],[1,'guide can shift','attempted refit',false])
assert.throws(()=>close(loss,[0]))
for(const first of [0,1]){
 const s=start(['Investigator','Mechanic','Protector'])
 tick(s);s.players.forEach(p=>p.at='office')
 for(const i of [first,1-first]){
  if(s.original!=='office')continue
  act(s.players[i]);s.original=i
 }
 assert.equal(s.original,first)
 assert.equal(s.players[1-first].used,false)
 assert.equal(s.copy,'quay')
}
console.log('Bounded checks PASS: no-resource competence, trace limits, family refusal, permission, zero-pool learning and reversed ledger priority.')

// C. Precommitted packet predictions in runs/2026-12-20-oracle.md.
// All interveners here have a separate, announced means unless marked otherwise.
const restore=x=>JSON.parse(JSON.stringify(x))
const seats=[0,1,2]
function order(first){
 const i=seats.indexOf(first)
 assert(i>=0)
 return [...seats.slice(i),...seats.slice(0,i),'GM']
}
assert.deepEqual(order(1),[1,2,0,'GM'])
assert.deepEqual(order(0),[0,1,2,'GM'])
for(const helpers of [[0,1],[1,0]])for(const card of [false,true])for(const prep of [false,true]){
 let a={hands:{0:[],1:['A31'],2:[]},used:[],acted:[],lead:2,mod:2,window:'before',facts:{canHelp:true},
  baseTarget:25,target:prep?22:25,active:'W19',intent:'assist',discard:[]}
 for(const h of helpers){
  if(card&&h===1)a=play(a,h,'A31')
  else {
   a.acted.push(h)
   // Ordinary help may grant access. Only a committed special substitution occupies cooperation.
   if(a.cooperation==null)a.target=a.baseTarget-3
  }
 }
 a=encounter(a,14)
 assert.deepEqual([a.total,a.target,a.discard,a.acted],[card?24:19,card?25:22,card?['A31']:[],helpers])
 assert.equal(extend(a,20),a)
}
function opening(raw){
 return encounter({active:'W01',intent:'grab',mod:2,target:25,n:0},raw)
}
for(const can of [true,false]){
 const opp=[null,{r:1,sees:true,free:true},{r:1,sees:true,free:can}]
 const pick=order(2).map(i=>opp[i]).find(o=>o?.r&&o.free&&o.sees)
 const gm={r:1},a=opening(15)
 a.declined=true
 commit(a,gm,null,pick)
 assert.deepEqual([opp[1].r,opp[2].r,gm.r,a.total,a.n],[+can,+!can,0,17,1])
 const paused=restore(a)
 assert.equal(extend(paused,10),paused)
 assert.throws(()=>commit(paused,gm,2))
}
for(const counter of [true,false]){
 const p={r:counter?2:1},a=opening(15)
 assert.throws(()=>commit(a,p,2))
 a.declined=true
 if(counter)commit(a,p,null,{r:1,free:true,sees:true})
 commit(a,p,2)
 assert.deepEqual([p.r,a.total,a.n],[0,27,counter?2:1])
}
for(const face of [1,15]){
 const a=extend(opening(15),face)
 assert.equal(a.total,17+face)
 assert.equal(extend(a,10),a)
}
const last=opening(1),pool={r:1}
commit(last,pool,15)
assert.deepEqual([last.total,pool.r,extend(last,7).total],[18,0,25])
console.log('H1–3 D1–4 PASS: eight help orders and preparations, seat/card/counter priority, expired and fresh free rolls.')

// T1–3. A late-exchange stress snapshot: piles exhausted, all other cards in
// their own discards. Fixed permutation for replay, no distribution claim.
function late(pauses,blocked,spent=false){
 let s=Object.assign(start(['Mechanic','Protector','River rescue hand']),{discard:[],solved:[],log:[]})
 const pause=()=>{if(pauses)s=restore(s)}
 s.world.sort();tick(s)
 s.out=s.world.splice(0)
 s.discard=s.deck.splice(0)
 const h=s.players[0].hand
 s.discard[s.discard.indexOf('A36')]=h[0];h[0]='A36'
 s.players.forEach(p=>{p.at='floor';p.r=0})
 check(s,'depleted')
 act(s.players[0])
 if(spent)s.players.slice(1).forEach(act)
 let z={...zones(s),lead:0,used:[],acted:seats.filter(i=>s.players[i].used),interrupted:[],
  window:'threat',pending:true,intervener:1,facts:{gateReachable:true,closureWorks:true}}
 const nested={...z,interrupting:true}
 assert.equal(play(nested,0,'A36'),nested)
 const v=play(z,0,'A36')
 if(spent){
  assert.equal(v,z);s.fire=1;check(s,'unopposed ignition');return s
 }
 assert.deepEqual([v.acted,v.interrupted,v.pending,v.gateClosed],[[0,1],[1],false,true])
 apply(s,v);act(s.players[1]);s.drive=!v.gateClosed
 check(s,'guard closed');pause()
 assert(!s.drive&&s.fire===0)
 // Refill only on demand, excluding active World and all held cards.
 s.world=s.out.splice(0).sort((a,b)=>Number(b==='W06')-Number(a==='W06')||a.localeCompare(b))
 s.world.unshift(...s.world.splice(1,2)) // W02, W03, W06
 tick(s)
 assert.equal(s.active,'W02')
 s.holds=order(1).filter(i=>i===1||i===2)
 s.pulls=[]
 pause()
 if(blocked){
  // An external intervening actor cuts off the signal. No completed trigger.
  s.intervener={used:false};act(s.intervener)

 }else act(s.players[0])
 const whistle=()=>{
  s.open=true
  for(const i of s.holds){
   if(s.tomas!=='inside')continue
   act(s.players[i]);s.pulls.push(i)
   const a=encounter({...zones(s),lead:i,mod:2,target:18,intent:'pull'},16)
   if(a.total>=18)s.tomas='out'
   assert.equal(a.total,18)
  }
  s.holds=[]
 }
 if(!blocked)whistle()
 pause()
 s.holds=[] // end exchange, any unmet trigger expires
 if(blocked){
  tick(s);act(s.players[0]);whistle()
  assert.deepEqual([s.pulls,s.tomas],[[],'inside'])
 }else assert.deepEqual([s.pulls,s.tomas],[[1],'out'])
 check(s,'trigger resolved')
 // Subsequent W03 or W06 discovery under depletion, a different objective.
 tick(s)
 assert.equal(s.active,blocked?'W06':'W03')
 act(s.players[2])
 if(!s.deck.length)s.deck=s.discard.splice(0).reverse()
 const draw={...zones(s),lead:2,kind:'Discover',task:'inspect latch',settled:true,certain:true,meaningful:true}
 apply(s,reward(draw))
 assert.equal(s.players[2].hand.at(-1),'A36')
 check(s,'new owner');pause()
 assert(s.players.every(p=>p.r===0))
 return s
}
for(const [blocked,spent] of [[false,false],[true,false],[false,true]]){
 const ref=late(false,blocked,spent)
 assert.deepEqual(late(true,blocked,spent),ref)
 if(process.argv.includes('--trace'))console.log(JSON.stringify(ref))
}
console.log('T1–3 PASS: tied pull, prevented whistle, A36 and all-spent contrast. Three histories matched across restores.')
