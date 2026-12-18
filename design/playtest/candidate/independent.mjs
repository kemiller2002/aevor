// W1, SA-12 independent algorithmic cross-check. Run node independent.mjs
// alongside verify.mjs, cards.json and guide.txt. No dependencies or writes.
// Reviewed after seeing verify.mjs. This is a different algorithm, not blind review.
// Every legal free roll accepted. Every paid roll attempted while short.
// No preparation, cards, injuries, hazards or voluntary early stop in baseline.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const guide=readFileSync(new URL('./guide.txt',import.meta.url),'utf8')
for (const text of ['a raw 15 or higher','adding at least 10','at most twice per action','Only one cancellation per action','A margin of five'])
 assert(guide.includes(text),'W1 rules changed. Reconcile oracle before reuse: '+text)

// A finite weighted tree of full die tapes. A terminal branch has 20 equivalent
// continuations per unused die. Each successive free or paid roll was earned
// by at least 15 score or by committing a point, so the tape bound is safe.
function counts(gap,available,limit=2,opposition=0,mode='B',floor=10,threshold=15) {
 for (const x of [available,limit,opposition]) assert(Number.isSafeInteger(x)&&x>=0)
 assert(Number.isSafeInteger(gap)&&gap>0)
 assert(['A','B','C'].includes(mode))
 const n=Math.min(available,limit)
 const length=1+Math.floor((gap-1)/threshold)+n
 const denominator=20n**BigInt(length)
 const pending=[{score:0,used:0,charged:false,weight:denominator,denied:0}]
 const mass=Array.from({length:n+1},()=>[0n,0n,0n,0n])
 while(pending.length){
  const x=pending.pop()
  assert.equal(x.weight%20n,0n)
  const weight=x.weight/20n
  for(let face=1;face<=20;face++){
   const score=x.score+(x.charged&&face<floor?floor:face)
   let used=x.used,denied=x.denied
   if(score<gap){
    if(face>=threshold){
     pending.push({score,used,charged:false,weight,denied})
     continue
    }
    const veto=mode==='A'?0:mode==='B'?Math.min(1,opposition):opposition
    const blocked=Math.min(n-used,veto-denied)
    denied+=blocked
    used+=blocked
    if(used<n){
     pending.push({score,used:used+1,charged:true,weight,denied})
     continue
    }
   }
   const diff=score-gap
   mass[used][diff<=-5?0:diff<0?1:diff<5?2:3]+=weight
  }
 }
 assert.equal(mass.flat().reduce((a,b)=>a+b,0n),denominator)
 return {denominator,mass}
}
const sum=a=>a.reduce((x,y)=>x+y,0n)
const ratio=(a,b)=>Number(a)/Number(b)
function probability(...args){
 const {denominator,mass}=counts(...args)
 return ratio(sum(mass.flatMap(row=>row.slice(2))),denominator)
}
function section(start,cap){
 let states=Array(start+1).fill(0n),base=1n
 states[start]=1n
 const success=[]
 for(const gap of [18-5,18-2,25-5]){
  const next=states.map(()=>0n)
  const common=counts(gap,start,cap).denominator
  let wins=0n
  states.forEach((ways,balance)=>{
   if(!ways)return
   const {denominator,mass}=counts(gap,balance,cap)
   assert.equal(common%denominator,0n)
   const factor=ways*(common/denominator)
   mass.forEach((row,spent)=>{
    next[balance-spent]+=sum(row)*factor
    wins+=sum(row.slice(2))*factor
   })
  })
  base*=common
  assert.equal(sum(next),base)
  states=next
  success.push(ratio(wins,base))
 }
 return [...success,ratio(states[0],base)]
}
// Capture the actual candidate reports without importing its dice helpers.
const log=console.log, reports=[]
try{
 console.log=x=>{if(x&&typeof x==='object'&&Array.isArray(x.success))reports.push(x)}
 await import('./verify.mjs')
}finally{ console.log=log }
assert.equal(reports.length,4)
function compare(a,b){
 assert.equal(a.length,b.length)
 a.forEach((value,i)=>assert(Math.abs(value-b[i])<1e-12))
}
for(let cap of [1,2])for(let start of [3,5]){
 const actual=reports.find(r=>r.start===start&&r.cap===cap)
 assert(actual)
 const expected=section(start,cap)
 compare(expected,[...actual.success,actual.empty])
 log({cap,start,success:expected.slice(0,3),empty:expected[3]})
}
// With two available commitments and two hostile points, A allows both dice,
// B allows one and C none. Compare all targets against reduced-pool controls.
let checks=0
for(let gap=1;gap<=45;gap++){
 const free=probability(gap,0),one=probability(gap,1),two=probability(gap,2)
 assert(free<=one&&one<=two)
 if(gap<=21)assert.equal(two,1)
 compare([free,one,two],['C','B','A'].map(m=>probability(gap,2,2,2,m)))
 assert.equal(probability(gap,5),two)
 assert.equal(probability(gap,1,2,1),free)
 if(gap>1)assert(probability(gap-1,2)>=two)
 checks++
}
assert.deepEqual(counts(10,0).mass,[[5n,4n,5n,6n]])
assert.throws(()=>counts(10,-1))
assert.throws(()=>counts(10,1,2,1,'invalid'))
assert.throws(()=>compare(section(3,2),section(5,2)))
assert.notEqual(probability(20,1),probability(20,1,2,0,'B',1))
assert.notEqual(probability(20,0),probability(20,0,2,0,'B',10,16))
log('PASS: 16 reported W1 probabilities, '+checks+' oracle stress gaps, degree boundaries and five negative controls. Counter invariants test the oracle, not candidate eligibility.')
