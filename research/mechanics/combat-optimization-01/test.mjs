import assert from 'node:assert/strict'
// Enumerate terminal states by gap and remaining paid commitments.
// A natural extension is always taken for the baseline policy.
const memo=new Map()
function dist(g,b,paid=false,counter=false){
 const key=[g,b,paid,counter].join(':')
 if(memo.has(key))return memo.get(key)
 let out=new Map()
 function add(m,k,p){let id=m+','+k;out.set(id,(out.get(id)||0)+p)}
 for(let raw=1;raw<=20;raw++){
  let left=g-(paid?Math.max(10,raw):raw)
  if(left<=0||raw<15&&b===0)add(-left,0,.05)
  else{
   let cost=raw>=15?0:counter?2:1
   if(cost>b)add(-left,1,.05)
   else for(let {m,k,p} of dist(left,b-cost,cost>0,cost===0&&counter))add(m,k+cost,p/20)
  }
 }
 let a=[...out].map(([id,p])=>{const [m,k]=id.split(',').map(Number);return {m,k,p}})
 assert(Math.abs(a.reduce((s,v)=>s+v.p,0)-1)<1e-9)
 memo.set(key,a);return a
}
function metrics(g,b,c=false){
 let success=0,strong=0,spent=0
 for(let {m,k,p} of dist(g,b,false,c)){if(m>=0)success+=p;if(m>=5)strong+=p;spent+=p*k}
 return [success,strong,spent]
}
function approx(a,b){assert(Math.abs(a-b)<1e-9)}
approx(metrics(13,0)[0],.40);approx(metrics(13,1)[0],.9475)
approx(metrics(16,0)[0],.30);approx(metrics(16,1)[0],.85)
approx(metrics(20,1)[0],.70875);approx(metrics(23,2)[0],.9725)
approx(metrics(16,2,true)[0],.85)
approx(metrics(16,1,true)[0],.3)
approx(metrics(13,2)[0],1)
let pct=p=>(Math.abs(p)<1e-10?0:100*p).toFixed(3)
let table=[]
for(let [label,bonus] of [['ordinary',2],['protector',5],['protector+help',8],['protector+help+W19',11],['protector+A31+W19',13],['ordinary+A03+A31+W19',17],['protector+A03+A31+W19',20]]){
 for(let tn of [18,25]){
 let results=[0,1,2].map(b=>metrics(tn-bonus,b))
 table.push([label,tn,...results.map(x=>pct(x[0])),pct(results[2][1]),results[2][2].toFixed(4)])
 }}
console.log('profile TN success%[0,1,2] strong%[2] meanSpend[2]')
for(let row of table)console.log(row.join(' '))
// Each distinct attack threatens the same reachable objective.
// One defender and optionally one helper per threat, actions refreshed each exchange.
// Maximize chance of stopping all threats. A failure ends this test. No cards.
function team(n,per,tn,cap,helpers,roster='normal',start=3,len=6){
 let cache=new Map()
 function solve(t,r,used){
  if(!t)return 1
  if(t%per===0)used=0
  const key=t+'/'+r.join('')+'/'+used
  if(cache.has(key))return cache.get(key)
  let best=0
  for(let i=0;i<n;i++){
   if(used>>i&1)continue
   if(roster==='solo'&&i!==0)continue
   for(let j=-1;j<(helpers?n:0);j++){
    if(i===j||j>=0&&(used>>j&1))continue
    let next=used|1<<i|(j>=0?1<<j:0)
    let g=tn-((i===0&&roster!=='ordinary')||roster==='stack'?5:2)-(j>=0?3:0)
    let value=0,pr=[0,0,0]
    for(let {m,k,p} of dist(g,Math.min(cap,r[i])))if(m>=0)pr[k]+=p
    for(let k=0;k<3;k++)if(pr[k]){
     let rr=r.slice();rr[i]-=k
     value+=pr[k]*solve(t-1,rr,next)
    }
    best=Math.max(best,value)
    if(best>=1-1e-12)break
   }
   if(best>=1-1e-12)break
  }
  cache.set(key,best);return best
 }
 return solve(len,Array(n).fill(start),0)
}
console.log('n threats/exchange TN paidCap | stop six % noHelp withHelp')
for(let [n,p] of [[3,1],[3,2],[6,1],[6,2],[6,3],[6,6]])for(let tn of [18,25])for(let cap of [2,1]){
 const a=team(n,p,tn,cap,false),b=team(n,p,tn,cap,true)
 assert(b+1e-9>=a)
 console.log(n,p,tn,cap,pct(a),pct(b))
}
for(let roster of ['solo','ordinary','normal','stack']) console.log('roster',roster,...[18,25].map(t=>pct(team(6,1,t,2,false,roster))))
for(let start of [0,1,2,3])console.log('starting',start,'3 heroes vs 2 per exchange',pct(team(3,2,18,2,true,'normal',start)))
// Compare defense against +3 courier who rolls vs TN18 with 0,1,2 points.
// A competent min-maxer declines replacement when the default stops more.
for(let r=0;r<=2;r++)console.log('courier paid',r,'passive stop%',pct(1-metrics(15,r)[0]),'protector same budget%',pct(metrics(13,r)[0]))
// Strong margin at TN25 +5 after a qualifying initial roll while still short.
for(let raw=15;raw<=19;raw++){
 let g=20-raw
 console.log('raw',raw,'free then pay if short vs skip free and pay: strong%',pct(metrics(g,1)[1]),pct(dist(g,0,true).reduce((s,v)=>s+(v.m>=5?v.p:0),0)))
}
// Counterfactual point-buy. No permission to buy skills is implied.
// Search every nonnegative sum-9 allocation. Same three-point pool.
// ABC represent interception, mobility, and negotiation. All assumed feasible.
function chain(build,seq,cap,start=3){
 let state=[0,0,0,0];state[start]=1
 for(const id of seq){
  const next=[0,0,0,0]
  state.forEach((p,r)=>{
   for(const a of dist(18-build[id],Math.min(r,cap)))if(a.m>=0)next[r-a.k]+=a.p*p
  })
  state=next
 }
 return state.reduce((a,b)=>a+b,0)
}
let builds=[]
for(let i=0;i<=9;i++)for(let j=0;j<=9-i;j++)builds.push([i,j,9-i-j])
assert.equal(builds.length,55)
console.log('point-buy only | sequence cap best optimal% balanced333% specialist522% extreme900%')
for(let seq of ['000000','000012','012012'])for(let cap of [2,1]){
 let scores=builds.map(b=>[b,chain(b,seq,cap)]).sort((a,b)=>b[1]-a[1])
 console.log(seq,cap,scores[0][0].join(''),pct(scores[0][1]),...[[3,3,3],[5,2,2],[9,0,0]].map(b=>pct(chain(b,seq,cap))))
}
console.log('checks: fresh individual defenders at 18 and 25')
for(let cap of [1,2]){
 const single=metrics(16,cap)[0]**5*metrics(13,cap)[0]
 approx(single,team(6,6,18,cap,false))
 approx(metrics(23,cap)[0]**5*metrics(20,cap)[0],team(6,6,25,cap,false))
}
console.log('Three defenders/2 per exchange: stop six with one paid die limited to defenses at 18')
for(let start=0;start<=3;start++) console.log(start,pct(team(3,2,18,1,true,'normal',start)))
console.log('W19 + A03 (lead) + A31 (any other) in 6 initial hands on first world reveal, conditional on known weakness, access and unused actions:',pct(1/24*2/36*10/35))
console.log('balanced scene with 0..3 Resolve: best / best with max 5 / balanced / extreme')
for(let start=0;start<=3;start++){
 const ranked=builds.map(b=>[b,chain(b,'012012',2,start)]).sort((a,b)=>b[1]-a[1])
 const capped=ranked.find(([b])=>Math.max(...b)<=5)
 console.log(start,ranked[0][0].join(''),pct(ranked[0][1]),capped[0].join(''),pct(capped[1]),pct(chain([3,3,3],'012012',2,start)),pct(chain([9,0,0],'012012',2,start)))
}
console.log('six defenders, six threats in one exchange, mean spend', (5*metrics(16,2)[2]+metrics(13,2)[2]).toFixed(4))
