// Synthetic black-box packet interpretation. No candidate action engine imported.
// Run from candidate with node handoff/party.mjs. See party.md for assumptions.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8')
const sheets=read('characters.html').split('<section>').slice(1)
const roles=sheets.map(s=>s.match(/<h1>(.*?)<\/h1>/)[1])
assert.deepEqual(roles,['Investigator','Mechanic','Protector','Occult researcher','Negotiator','River rescue hand'])
for(const s of sheets) for(const term of ['+5','+2','Start with 3','Draw two Agency','On hand','Injury','Optional aspiration']) assert(s.includes(term),term)
const guide=read('guide.txt')
for(const term of ['Rescue 18','Evacuation 12','Trust 18','A serious burn prevents gripping unaided','three Resolve','Permit voluntary one-for-one trades'])assert(guide.includes(term),term)
const cards=JSON.parse(read('cards.json'))
const ids=d=>cards.filter(c=>c.deck===d).map(c=>c.id)
export function start(group){
 const deck=ids('Agency')
 const players=group.map(role=>({role,r:3,hand:deck.splice(0,2),at:'street',used:false,injury:null}))
 const first=['W20','W12','W13','W01','W06','W07','W22','W21']
 return {players,deck,world:first.concat(ids('World').filter(id=>!first.includes(id))),out:[],active:null,
  tomas:'inside',family:'upstairs',drive:true,fire:0,guide:'seated',courier:'office',knowsCopy:false,
  original:'office',copy:'quay',line:'quay',open:false,closed:false,pending:null}
}
export function inventory(s){
 const all=[...s.players.flatMap(p=>p.hand),...s.deck,...s.world,...s.out,...(s.discard??[]),...(s.active?[s.active]:[])]
 assert.deepEqual(all.sort(),cards.map(c=>c.id).sort())
}
export function tick(s){
 assert(!s.closed&&!s.pending)
 if(s.active)s.out.push(s.active)
 s.active=s.world.shift()
 s.open=false
 for(const p of s.players)p.used=false
 inventory(s)
}
export function act(p){assert(!p.used,'spent action');p.used=true}
function move(s,p,to){
 assert(['street-office','office-floor','floor-quay','quay-street'].some(e=>e===p.at+'-'+to||e===to+'-'+p.at),'distance')
 assert(!(s.fire>=2&&[to,p.at].includes('office')),'smoke')
 act(p);p.at=to
}
function approach(s){
 const [a,b,c]=s.players
 tick(s)
 // A hurried witness refuses assurance, even for Negotiator. No extension chosen.
 act(a);const trust=12+(a.role==='Negotiator'?5:2)
 assert(trust<18&&trust>13)
 s.witness='left'
 act(b);s.pattern='sister'
 move(s,c,'quay');s.copy=c.role
 tick(s)
 // A presents a credible evacuation plan. B obtains directions from cooperator.
 move(s,a,'office');s.entry=true
 move(s,b,'office');b.stopKnown=s.entry
 act(c);s.line=c.role
 s.original='courier'
 assert.equal(s.knowsCopy,false)
}
function floor(s){
 tick(s)
 const [a,b,c]=s.players
 // Adjacent clear crossings included in the primary intent. No echo crossing.
 move(s,b,'floor')
 if(b.stopKnown)s.drive=false
 move(s,a,'floor')
 if(10+2>=12)s.family='safe'
 move(s,c,'floor')
 s.courier='street'
 if(s.drive)s.fire++
}
function whistle(s,p){
 assert(s.pattern&&p.at==='floor')
 act(p);s.open=true
}
function eligible(s,p){
 return s.open&&!p.used&&p.at==='floor'&&!p.injury&&s.line===p.role&&s.tomas==='inside'
}
function pull(s,i,face,pay){
 const p=s.players[i]
 if(!eligible(s,p))return 'blocked'
 act(p)
 const total=face+(p.role==='River rescue hand'?5:2)
 if(total>=18){s.tomas='safe';return 'success'}
 if(pay&&p.r){p.r--;s.pending={i,total};return 'pending'}
 s.line='slipping'
 return total<=13?'severe':'miss'
}
function settle(s,face){
 assert(s.pending)
 const total=s.pending.total+Math.max(10,face)
 s.pending=null
 if(total>=18)s.tomas='safe'
 else s.line='slipping'
 return total
}
export function close(s,learned){
 assert(!s.closed&&!s.pending)
 s.closed=true
 s.players.forEach((p,i)=>{if(learned.includes(i))p.r++})
}
function trade(s,a,b,consent){
 if(!s.closed||!consent)return false
 const x=s.players[a].hand,y=s.players[b].hand
 ;[x[0],y[0]]=[y[0],x[0]]
 inventory(s);return true
}
function reject(s,fn,why){
 const before=structuredClone(s)
 assert.throws(fn,why);assert.deepEqual(s,before)
}
const counts=[0,0,0,0],absent=roles.map(()=>0)
let bare=0
for(let mask=1;mask<64;mask++){
 const group=roles.filter((_,i)=>mask&(1<<i))
 if(group.length<3)continue
 counts[group.length-3]++
 roles.forEach((r,i)=>{if(!group.includes(r))absent[i]++})
 if(!group.some(r=>sheets[roles.indexOf(r)].includes('whistle')))bare++
 const s=start(group)
 approach(s);floor(s)
 assert.deepEqual([s.active,s.drive,s.fire,s.family,s.original,s.copy,s.courier,s.knowsCopy],
  ['W13',false,0,'safe','courier',group[2],'street',false])
 tick(s)
 assert.equal(pull(s,2,20,true),'blocked')
 whistle(s,s.players[1])
 reject(s,()=>whistle(s,s.players[1]),/spent action/)
 const specialist=group[2]==='River rescue hand'
 assert.equal(pull(s,2,specialist?3:6,true),'pending')
 assert.deepEqual(s.pending,{i:2,total:8})
 assert.equal(trade(s,0,1,true),false)
 reject(s,()=>tick(s),/assert/i)
 // Pause after paying and before the die. Mutate only a separately restored run.
 const resumed=JSON.parse(JSON.stringify(s))
 assert.deepEqual(resumed,s)
 assert.equal(resumed.active,'W01')
 for(const branch of [resumed,s]){
  assert.equal(settle(branch,2),18)
  assert.equal(branch.players[2].r,2)
  assert.equal(branch.tomas,'safe')
  close(branch,[1,2])
  assert.deepEqual(branch.players.slice(0,3).map(p=>p.r),[3,4,3])
  assert.equal(trade(branch,0,1,false),false)
  assert(trade(branch,0,1,true))
  assert.deepEqual(branch.players.slice(0,2).map(p=>p.hand),[['A03','A02'],['A01','A04']])
  reject(branch,()=>close(branch,[1]),/assert/i)
 }
 assert.deepEqual(resumed,s)
}
assert.deepEqual(counts,[20,15,6,1]);assert.equal(bare,5);assert.deepEqual(absent,roles.map(()=>16))
console.log('42 linked synthetic rescues by size',counts,'omissions per role',absent,'no carried whistle',bare)
// Refusal is a complete ending with no fabricated knowledge or award.
const refused=start(roles.slice(0,3))
close(refused,[])
assert.deepEqual([refused.tomas,refused.active,...refused.players.map(p=>p.r)],['inside',null,3,3,3])
// Betrayal after access. Only a report changes the courier's knowledge.
const betrayed=start(roles.slice(0,3))
approach(betrayed)
tick(betrayed);act(betrayed.players[2])
betrayed.knowsCopy=true
assert.equal(betrayed.copy,'Protector')
assert.equal(betrayed.original,'courier')
// Alternate continuation from a depleted saved state. No automatic refill.
const bad=start([roles[0],roles[1],roles[4]])
approach(bad)
const [a,b,c]=bad.players
c.r=0
// Adversarial saved state staged just inside the floor before first action.
for(const p of bad.players)p.at='floor'
tick(bad)
whistle(bad,b)
assert.equal(pull(bad,2,11,true),'severe') // 13 vs 18. Announced extra: lose grip entirely.
function burn(s){
 if(s.drive&&!s.contained&&s.fire<3)s.fire++
}
bad.line='lost';burn(bad);bad.courier='street'
tick(bad)
assert.equal(bad.open,false)
whistle(bad,b)
assert.equal(pull(bad,2,20,false),'blocked')
assert.equal(c.r,0)
function contain(s,p,raw,stay){
 act(p)
 if(raw+2>=18)s.contained=true
 else if(stay)p.injury='burn'
 else p.at='quay'
}
contain(bad,c,14,true) // Announced ordinary risk, sand available.
burn(bad)
tick(bad)
reject(bad,()=>move(bad,c,'office'),/smoke/)
reject(bad,()=>move(bad,c,'street'),/distance/)
for(const p of bad.players)move(bad,p,'quay')
burn(bad)
function care(helper,victim,face){
 assert(helper.at===victim.at&&victim.injury==='burn')
 act(helper)
 if(face+2>=18)victim.injury='recovering'
}
tick(bad);care(a,c,14)
assert.equal(c.injury,'burn')
tick(bad);care(b,c,16)
assert.equal(c.injury,'recovering')
// Isolated counterfactual at a clear sill before ignition, sound line in hand.
const grip=structuredClone(bad)
grip.fire=0
grip.players[2].at='floor';grip.open=true;grip.line=c.role
assert.equal(pull(grip,2,20,false),'blocked')
grip.players[2].injury=null
assert.equal(pull(grip,2,16,false),'success')
close(bad,[2])
assert.deepEqual([bad.tomas,bad.family,bad.fire,bad.line,c.injury,c.r,c.at,bad.copy],
 ['inside','upstairs',3,'lost','recovering',1,'quay','Negotiator'])
inventory(bad)
console.log('Refusal, reported copy, depleted failure, smoke, retreat, treatment and isolated grip contrast passed')
