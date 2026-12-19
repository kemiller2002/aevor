// Independent recurrence vs seeded die-by-die sampling. All free dice taken.
// Fixed sample sizes and tolerance. Variant thresholds are sensitivity checks only.
import assert from 'node:assert/strict'
const memo=new Map()
function exact(gap,budget,threshold,paid=false){
 const key=[gap,budget,threshold,paid].join('/')
 if(memo.has(key))return memo.get(key)
 let p=0
 for(let raw=1;raw<=20;raw++){
  const left=gap-(paid?Math.max(raw,10):raw)
  if(left<=0)p+=1
  else if(raw>=threshold)p+=exact(left,budget,threshold)
  else if(budget)p+=exact(left,budget-1,threshold,true)
 }
 memo.set(key,p/20)
 return p/20
}
let seed=19271219
function die(){
 let n
 do{seed=(Math.imul(seed,1664525)+1013904223)>>>0;n=seed}while(n>=4294967280)
 return 1+Math.floor(n/214748364)
}
function roll(mod,target,pool,threshold=15){
 let total=mod,count=0,spent=0,paid=false
 for(;;){
  const face=die()
  count++
  total+=paid&&face<10?10:face
  if(total>=target)return {won:true,count,spent}
  paid=face<threshold
  if(paid&&spent===Math.min(pool,2))return {won:false,count,spent}
  if(paid)spent++
 }
}
const n=30000,rows=[]
for(const threshold of [14,15,16])for(const target of [12,18,25,45])for(const mod of [2,5])for(const pool of [0,1,2]){
 const want=exact(target-mod,pool,threshold)
 let wins=0,dice=0,cost=0,hist=[]
 for(let i=0;i<n;i++){
  const {won,count,spent}=roll(mod,target,pool,threshold)
  wins+=Number(won);dice+=count;cost+=spent;hist[count]=(hist[count]||0)+1
 }
 let acc=0
 const row={threshold,target,mod,pool,want,actual:wins/n,mean:dice/n,p95:hist.findIndex(k=>(acc+=k||0)>=.95*n),max:hist.length-1,spend:cost/n}
 assert(Math.abs(want-wins/n)<.015,JSON.stringify(row))
 assert(want+1e-12>=exact(target-2,pool,threshold))
 if(pool===2&&target-mod<=21)assert.equal(wins,n)
 rows.push(row)
}
console.log('Seed 19271219, 72 cells x 30000, max absolute error',Math.max(...rows.map(r=>Math.abs(r.actual-r.want))))
if(process.argv.includes('--trace'))console.log(JSON.stringify(rows))
// Identical reset seed per policy. Three meaningful challenges per section.
// Fixed learning award at most once if dangerous final objective succeeds.
// No purchase. Compare banked value rather than presuming advancement prices.
for(const policy of ['bank','greedy','reserve']){
 seed=19271219
 let bank=0,wins=0,last=0,empty=0,spent=0
 for(let sample=0;sample<n;sample++){
  let pool=3
  for(let section=0;section<3;section++){
   for(const [mod,target] of [[5,18],[2,18],[5,25]]){
    let available=policy==='bank'?0:policy==='reserve'&&target<25?Math.max(0,pool-2):pool
    const a=roll(mod,target,available)
    pool-=a.spent;spent+=a.spent;wins+=Number(a.won)
    if(target===25){last+=Number(a.won);pool+=Number(a.won)}
   }
  }
  bank+=pool;empty+=Number(!pool)
 }
 assert.equal(bank,3*n+last-spent)
 console.log(policy,JSON.stringify({success:wins/(9*n),final:last/(3*n),bank:bank/n,empty:empty/n}))
}
