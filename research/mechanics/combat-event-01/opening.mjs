// node opening.mjs | tee results.txt
// W1.2d stress model, not a full encounter engine.
import assert from 'node:assert/strict'
export function resolve(face,mod,tn,points,limit,world=0,agency=0){
 let raw=face(),total=raw+mod+world,spent=0
 while(total<tn){
  if(raw>=15){raw=face();total+=raw}
  else if(spent<Math.min(points,limit)){spent++;raw=face();total+=Math.max(10,raw)}
  else break
 }
 if(total<tn)total+=agency
 return {ok:total>=tn,total,spent}
}
const tape=(...a)=>()=>{assert(a.length);return a.shift()}
assert.equal(resolve(tape(15,3),2,18,0,0).total,20)
assert.equal(resolve(tape(2,1),5,18,1,1).total,17)
assert.equal(resolve(tape(2,15,5),5,25,1,1).total,27)
assert.equal(resolve(tape(10),5,18,0,0,3).total,18)
assert.equal(resolve(tape(8),5,18,0,0,0,5).total,18)
assert.equal(resolve(tape(19),5,18,3,2).spent,0)
// State records one concrete defense and one actual concession, no tokens at the table.
function land(v,mode){
 if(mode!=='direct'&&v.guard){v.guard=false;return 'opening'}
 if(mode==='choice'&&v.fallback){v.fallback=false;return 'concede'}
 v.out=true;return 'out'
}
let v={guard:true,fallback:true}
assert.deepEqual([land(v,'choice'),land(v,'choice'),land(v,'choice')],['opening','concede','out'])
assert.equal(land({guard:false},'choice'),'out')
assert.equal(land({guard:true},'direct'),'out')
assert.equal(land({guard:true},'opening'),'opening')
// Deliberately adverse fixture: n threats, one focused target holding a task.
// Each threat can act once before the target. One independent tape per action.
function die(seed){
 let x=seed>>>0
 return ()=>{do{x=(x+0x9e3779b9)>>>0
 let t=x;t=Math.imul(t^(t>>>16),0x21f0aaad);t=Math.imul(t^(t>>>15),0x735a2d97);t=(t^(t>>>15))>>>0
 if(t<4294967280)return t%20+1
 }while(true)}
}
if (import.meta.url===new URL(process.argv[1],"file:").href){
const N=20000
function run(n,mode,defense,spend,tn=18){
 let early=0,first=0,end=0,stuck=0,yielded=0,sum=0,acts=0
 for(let i=0;i<N;i++){
  const v={guard:true,fallback:true,out:false},pool=Array(n).fill(2)
  let own=3
  for(let e=0;e<6&&!v.out;e++){
   sum++
   let used=false
   for(let a=0;a<n&&!v.out;a++){
    const active=defense&&!used&&(mode==='direct'||!v.guard)
    const face=die(1927+i*64+e*8+a)
    let hit
    if(active){used=true;const roll=resolve(face,5,18,own,spend);own-=roll.spent;hit=!roll.ok}
    else {const roll=resolve(face,3,tn,pool[a],spend);pool[a]-=roll.spent;hit=roll.ok}
    if(hit){
     const result=land(v,mode)
     if(result==='concede')yielded++
     if(result==='out'&&e===0){early++;if(a===0)first++}
    }
   }
   if(!v.out&&!used) acts++
   if(v.out)end++
  }
  if(!v.out)stuck++
 }
 assert.equal(end+stuck,N)
 const pct=x=>(100*x/N).toFixed(2)
 return [n,mode,defense?'defend':'hold',spend,tn,pct(first),pct(early),pct(yielded),(sum/N).toFixed(2),(acts/N).toFixed(2),pct(stuck)].join(' ')
}
console.log('N per row',N,'| n mode policy paidCap attackTN firstActionOut% firstExchangeOut% concession% meanExchanges meanFreeTurns stillInAfter6%')
for(const spend of [0,2])for(const defense of [false,true])for(let n=1;n<=3;n++)for(const mode of ['direct','opening','choice'])console.log(run(n,mode,defense,spend))
for(const tn of [12,25]) for(const mode of ['direct','opening','choice'])console.log(run(2,mode,false,2,tn))
}
