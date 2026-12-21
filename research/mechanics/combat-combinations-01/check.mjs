// Warehouse W1.2d, exact probability tree for these fixtures only.
import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
const near=(x,y)=>assert(Math.abs(x-y)<1e-9)
function resolve(tn,bonus,bank=0,counter=false){
 const result={success:0,spend:0,cancel:0}
 function face(v,paid,can,kind,w){
  for(let i=1;i<=20;i++){
   const total=v+(kind==='paid'?Math.max(i,10):i),q=w/20
   if(total>=tn){result.success+=q;continue}
   if(i>=15){face(total,paid,can,'free',q);continue}
   if(paid>=Math.min(bank,2))continue
   result.spend+=q
   if(can){
    result.cancel+=q
    if(paid+1>=Math.min(bank,2))continue
    result.spend+=q
   }
   face(total,paid+1+Number(can),false,'paid',q)
  }
 }
 face(bonus,0,counter,'initial',1)
 return result
}
const checks={}
for(const [key,...args] of [
 ['attack',[18,3]],['intercept',[18,5]],['one',[18,5,1]],['two',[18,5,2]],
 ['help',[15,5,1]],['otherHelp',[15,2,1]],['otherTwo',[18,2,2]],
 ['counterHelp',[15,5,1,true]],['counterHelpTwo',[15,5,2,true]],
 ['exceptional',[25,5,2]],['weaknessAndAlly',[25,17]],['plusWorld',[25,20]],
 ['plusWorldPaid',[25,20,1]],['ordinaryTrace',[25,5]],['preparedTrace',[22,5,1]],
 ['preparedTraceTwo',[22,5,2]],['untrainedDomain',[18,2,1]],
 ['specialistFree',[18,5]],['otherFree',[18,2]]
])checks[key]=resolve(...args[0])
near(checks.attack.success,.3);near(checks.one.success,.9475)
near(checks.help.success,1);near(checks.counterHelp.success,.55)
near(checks.counterHelpTwo.success,1);near(checks.plusWorld.success,.8)
near(checks.preparedTraceTwo.success,1)
// Enumerate helper counts to three distinct simultaneous lanes.
// One proactive actor per lane, no repeated attempts, no reuse across lanes.
// Remaining actions can handle three extra certain time-sensitive jobs.
const allocations=[]
for(const skill of [2,5])for(const bank of [0,1,2])for(const prior of [false,true]){
 for(let helpers=0;helpers<=3;helpers++){
  const a=resolve(18-(prior?3:0),skill,bank),b=resolve(15,skill,bank)
  allocations.push({skill,bank,prior,helpers,otherJobs:3-helpers,
   allStopped:a.success**(3-helpers)*b.success**helpers,
   meanSpend:a.spend*(3-helpers)+b.spend*helpers})
 }
}
for(const a of allocations.filter(x=>x.prior))near(a.allStopped,resolve(15,a.skill,a.bank).success**3)
// Opening deal for hand size two, six distinct players, single copy each.
const odds={eitherEligibleLead:12/36*10/35/24,fixedLead:2/36*10/35/24}
// State checks for timing and costs. Model assertions, not a live game engine.
const available=new Set([0,1,2,3,4,5])
function take(i){return available.delete(i)}
assert(take(0));assert(!take(0));assert(take(1)) // A36 holder 0, intervener 1
assert(!take(1));assert.equal(available.size,4)
const solved=new Set()
function reward(goal,listed,full){
 if(!full||solved.has(goal))return 0
 solved.add(goal);return Number(listed)
}
assert.equal(reward('rescue',true,false),0)
assert.equal(reward('rescue',true,true)+reward('rescue',true,true),1)
assert.equal(reward('stop',false,true)+reward('stop',true,true),0)
const magic=[]
for(let i=0;i<8;i++){
 const trace=!!(i&1),stopped=!!(i&2),seated=!!(i&4)
 magic.push({trace,stopped,seated,wide:trace&&stopped&&seated})
}
assert.equal(magic.filter(x=>x.wide).length,1)
const state={rescued:false,severed:false}
function leadOut(){
 if(state.rescued||state.severed)return false
 return state.rescued=true
}
assert(leadOut());state.severed=true;assert(!leadOut());assert(state.rescued)
const report={checks,allocations,odds,magic}
writeFileSync('results.json',JSON.stringify(report,(k,v)=>typeof v==='number'?+v.toFixed(9):v,2)+'\n')
console.log(checks,odds,allocations.filter(x=>!x.prior&&[0,3].includes(x.helpers)).map(x=>[x.skill,x.bank,x.helpers,x.allStopped,x.meanSpend]))
// Repeated distinct threats. Each pair alternates leads, sharing no points.
// Survival requires every threat stopped. Unused points carry between exchanges.
function waves(mods,help,limit){
 let states=new Map([['3,3',1]]),curve=[]
 for(let i=0;i<12;i++){
  const next=new Map(),j=i%2
  for(const [key,w] of states){
   const pools=key.split(',').map(Number)
   let prev=0
   for(let n=0;n<=Math.min(pools[j],limit);n++){
    const p=resolve(help?15:18,mods[j],n).success
    const after=pools.slice();after[j]-=n
    const k=after.join(',')
    next.set(k,(next.get(k)||0)+w*(p-prev))
    prev=p
   }
  }
  states=next
  curve.push([...states.values()].reduce((a,b)=>a+b,0)**3)
 }
 return curve.map(x=>+x.toFixed(8))
}
const series={}
for(const mods of [[5,5],[5,2],[2,2]])for(const help of [false,true])for(const cap of [1,2]){
 const line=waves(mods,help,cap)
 assert(line.every((x,i)=>i===0||x<=line[i-1]))
 if(help&&mods[1]===5)near(line[5],1)
 series[[mods,help,cap].join('/')]=line
}
writeFileSync('waves.json',JSON.stringify(series,null,2)+'\n')
console.table(Object.entries(series).map(([id,l])=>[id,...[0,2,5,7,9,11].map(i=>l[i])]))
// Rotate the unassisted lane A,B,C while its spare actor performs a certain job.
function rescue(mods){
 return [0,1,2].map(lane=>{
   let states=new Map([['3,3',1]]),curve=[]
   for(let i=0;i<12;i++){
     const j=i%2,next=new Map(),tn=i%3===lane?18:15
     for(const [key,w] of states){
       const pools=key.split(',').map(Number)
       let prev=0
       for(let n=0;n<=Math.min(2,pools[j]);n++){
         const p=resolve(tn,mods[j],n).success
         const after=pools.slice();after[j]-=n
         const k=after.join(',')
         next.set(k,(next.get(k)||0)+w*(p-prev))
         prev=p
       }
     }
     states=next
     curve.push([...states.values()].reduce((a,b)=>a+b,0))
   }
   return curve
 }).reduce((a,b)=>a.map((x,i)=>x*b[i]))
}
const jobs=[[5,5],[5,2],[2,2]].map(pair=>({pair,curve:rescue(pair).map(x=>+x.toFixed(8))}))
writeFileSync('jobs.json',JSON.stringify(jobs,null,2)+'\n')
console.log(jobs)
