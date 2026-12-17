import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
function action(dice,mod=5,target=25,pool=3,counter=0,mode='B',cap=2){
 let total=mod,rolls=0,paid=0,commits=0,cancels=0,free=true
 while(true){
  if(!free){
   if(!pool||commits===cap) break
   pool--;commits++
   if(counter&&mode!=='A'&&(mode==='C'||!cancels)){counter--;cancels++;continue}
   paid++
  }
  const raw=dice[rolls++];assert(Number.isInteger(raw)&&raw>=1&&raw<=20)
  total+=free?raw:Math.max(10,raw)
  if(total>=target) break
  free=raw>=15
 }
 return [total,rolls,paid,commits,cancels,pool,counter]
}
for(let [args,want] of [
 [[[14,1]],[29,2,1,1,0,2,0]],[[[15,5]],[25,2,0,0,0,3,0]],[[[20]],[25,1,0,0,0,3,0]],
 [[[1,10,11],2],[24,3,2,2,0,1,0]],[[[1,15,17],2,35],[35,3,1,1,0,2,0]],
 [[[1,10,10],5,25,2,2,'A'],[26,3,2,2,0,0,2]],[[[1,10],5,25,2,2],[16,2,1,2,1,0,1]],
 [[[1],5,25,2,2,'C'],[6,1,0,2,2,0,0]],[[[14],5,25,0],[19,1,0,0,0,0,0]],
 [[[20,1],2,25,0],[23,2,0,0,0,0,0]]
]) assert.deepEqual(action(...args),want)
console.log('10 deterministic checks passed')
// Propagate all face probabilities across the section, spending whenever short.
// No counters, cards or preparation. Independent dice. Each column is one actor.
function distribution(gap,r,cap,paid=false){
 const v=Array(6).fill(0)
 for(let raw=1;raw<=20;raw++){
  const left=gap-(paid?Math.max(10,raw):raw)
  if(left<=0)v[r+3]+=1/20
  else if(raw>=15||r&&cap){
   const cost=+(raw<15)
   distribution(left,r-cost,cap-cost,!!cost).forEach((p,i)=>v[i]+=p/20)
  }else v[r]+=1/20
 }
 return v
}
for(let [gap,expected] of [[7,[.7,1,1]],[13,[.4,.9475,1]],[20,[.275,.70875,1]],[23,[.2325,.598,.9725]]])
 expected.forEach((p,r)=>assert(Math.abs(distribution(gap,r,2).slice(3).reduce((a,b)=>a+b)-p)<1e-10))
console.log('12 independent oracle values matched')
for(let cap of [1,2])for(let start of [3,5]){
 let v=Array(start+1).fill(0);v[start]=1
 let success=[]
 for(let gap of [13,16,20]){
  let next=v.map(()=>0),s=0
  v.forEach((p,r)=>{
   const usable=Math.min(r,cap)
   distribution(gap,usable,cap).forEach((q,i)=>{if(q){next[r-usable+i%3]+=p*q;if(i>=3)s+=p*q}})
  })
  assert(Math.abs(next.reduce((a,b)=>a+b)-1)<1e-10)
  v=next;success.push(s)
 }
 console.log({cap,start,success,empty:v[0]})
}
const cards=JSON.parse(readFileSync(new URL('cards.json',import.meta.url)))
let seed=1927
function shuffle(a){
 for(let i=a.length-1;i>0;i--){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  let j=Math.floor(seed/4294967296*(i+1));[a[j],a[i]]=[a[i],a[j]]
 }
 return a
}
for(let n=3;n<=6;n++){
 const pack=k=>({pile:shuffle(cards.filter(x=>x.deck===k).map(x=>x.id)),out:[]})
 const w=pack('World'),a=pack('Agency'),hands=Array.from({length:n},()=>[])
 let active=null
 function draw(d){
  if(!d.pile.length)d.pile=shuffle(d.out.splice(0))
  return d.pile.pop()??null
 }
 function reward(h){
  let x=draw(a);if(x)h.push(x)
  if(h.length>3)a.out.push(h.shift())
 }
 for(let j=0;j<2;j++)hands.forEach(reward)
 for(let i=0;i<100;i++){
  if(active)w.out.push(active)
  active=draw(w)
  let secret=draw(w);assert(secret&&secret!==active);w.out.push(secret)
  if(i%2===0)a.out.push(hands[i%n].shift())
  hands.forEach(reward)
  let all=[active,...w.pile,...w.out,...a.pile,...a.out,...hands.flat()]
  assert.equal(all.length,60);assert.equal(new Set(all).size,60)
  assert(hands.every(h=>h.length<=3))
 }
}
console.log('400 seeded inventory rounds passed, sizes 3 through 6, forced draw stress only')
const roles=['evidence','drive','protect','trace','talk','river']
for(let mask=1;mask<64;mask++){
 const party=roles.filter((_,i)=>mask&(1<<i))
 if(party.length<3)continue
 // A public whistle and quay line are independent of specialty. Safe position assumed.
 const accessible=action([16],party.includes('river')?5:2,18,0)
 assert(accessible[0]>=18)
}
console.log('42 party subsets have a possible roll on the common rescue route')
for(let actor of ['courier','PC']){
 const mod=actor==='courier'?3:2
 for(let eligible of [true,false]){
  const result=action([5,12],mod,18,2,Number(eligible))
  assert.equal(result[4],Number(eligible));assert.equal(result[3],1+Number(eligible))
  assert(result[0]>=18)
 }
}
console.log('Reciprocal counter costs passed with supplied eligibility')
