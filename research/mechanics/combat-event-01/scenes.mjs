// node scenes.mjs. Authored situations and stakes, not probabilities.
import assert from 'node:assert/strict'
import {resolve} from './opening.mjs'
const scenes=[
 ['Barroom','Jack loses his footing at the rail','Jack is pinned','let the courier go through the kitchen','the rail blocks pursuit of Jack','Call to Isabel to take the street exit','the courier keeps the lead',1,13,18],
 ['Knife hallway','Isabel is backed against the flat door','a serious injury takes her hand out of use','step through and bolt the door, leaving the evidence outside','closed door','Convince the neighbor to open the connecting room','the neighbor demands a promise',2,8,18],
 ['Gunfight','Jack is forced away from the loading desk','Jack suffers a critical injury','take shelter in the freight lift, leaving the ledger','solid partition, both threats on same side','Get the witness out by the upper landing','the lift stalls and the witness stays put',2,10,18],
 ['Superior creature','the creature sweeps the gate off its hinges','the creature carries the guard away','drop the specimen to pull the guard into the refuge','creature too large to enter','Signal the caretaker to isolate the wing','the specimen leaves the wing',2,15,25],
 ['Unbeatable presence','the last refuge starts to disappear','the last traveler is cut off','abandon the return key to cross now','the presence reaches across the threshold','Keep the crossing open for a straggler','the traveler is stranded',3,7,18]
]
const checks=[]
function roll(raw,tn,paid=0,world=0,agency=0){
 const faces=[raw, ...(raw>=15?[3]:[]),1,1]
 return resolve(()=>faces.shift(),5,tn,paid,2,world,agency)
}
for(const [name,opening,loss,cost,reason,move,risk,n,raw,tn] of scenes){
 // All threats in place, no active defense. Deterministic +3 vs 18 success, one free extension.
 const hit=()=>resolve(tape(15,4),3,18,0,2).ok
 function tape(...v){return ()=>v.shift()}
 function replay(policy,continued){
  let guarded=true,removed=false,paid=false,history=[]
  for(let i=0;i<n;i++){
   if(removed||!hit())break
   if(policy!=='direct'&&guarded){
    guarded=false;history.push(opening)
    if(policy==='leave'){
     paid=true;history.push(cost,reason)
     if(!continued)break
    }
   }else{removed=true;history.push(loss)}
  }
  if(!removed)history.push('Next available action: '+move+' vs '+tn+' or face '+risk)
  return {history,removed,paid}
 }
 let direct=replay('direct',true),stand=replay('stand',true),leave=replay('leave',name==='Unbeatable presence')
 assert(direct.removed);assert.equal(stand.removed,n>1)
 assert(leave.paid);assert.equal(leave.removed,name==='Unbeatable presence')
 if(n>1)assert(replay('leave',true).removed) // changed geometry
 const follow=leave.removed?null:[roll(raw,tn),roll(raw,tn,1)]
 checks.push({name,direct,stand,leave,follow})
}
// Separate decisions in the gunfight. After one spend, the reserve has two.
assert.equal(roll(10,18).total,15)
assert.equal(roll(10,18,1).total,25)
assert.equal(roll(10,18,0,3).total,18) // W23 only on matching reposition
assert.equal(roll(10,18,0,0,5).total,20) // A01
// Unbeatable presence. An ally acts in advance on a different objective.
// Secure an alternate exit early, escape with traveler, no roll to defeat entity.
assert(!roll(7,18).ok);assert(roll(7,18,1).ok)
console.log(JSON.stringify(checks,null,2))
