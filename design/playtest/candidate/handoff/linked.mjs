// W1.2b scripted inputs, synthetic only. Run from candidate. Party import runs its controls.
import assert from 'node:assert/strict'
import {start,tick,act,inventory,close} from './party.mjs'
import {encounter,play,reward,privateDraw} from './effects.mjs'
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
 assert(a.total<a.target && a.n<2 && actor.r>0 && a.raw<15)
 if(opponent)assert(!a.cancelled && opponent.r>0 && opponent.free && opponent.sees && face===null)
 else assert(Number.isInteger(face)&&face>=1&&face<=20)
 actor.r--;a.n++
 if(opponent){opponent.r--;a.cancelled=true}
 else {a.raw=face;a.total+=Math.max(10,face)}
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
