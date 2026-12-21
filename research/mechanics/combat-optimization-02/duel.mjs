// Single-opponent shield contest. First to exploit an opening secures the case.
// One roll each, no spend, 15+ chains. This control isolates skill.
import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
let x=117321
function roll(){let raw,sum=0
 do{x=(Math.imul(1664525,x)+1013904223)>>>0;raw=1+Math.floor(x*20/4294967296);sum+=raw}while(raw>=15)
 return sum}
let rows=[]
const N=50000
for(let loadout of ['matched','forced','switch']){
 let results=[0,0,0,0]
 for(let n=0;n<N;n++){
  const faces=Array.from({length:6},()=>roll()-roll())
  for(let j=0;j<=1;j++){
   let a=0,b=0
   for(let [idx,t] of faces.entries()){
    let match=loadout==='matched'||loadout==='switch'&&idx%2===0
    let net=t+(match?(j?9:4):(j?1:2))-3
    if(net>=3)a++
    if(net<=-3)b++
    if(a===2||b===2)break
   }
   assert(a<3&&b<3)
   results[j*2]+=a===2;results[j*2+1]+=b===2
  }
 }
 rows.push({loadout,balancedWin:results[0]/500,balancedLoss:results[1]/500,optimizedWin:results[2]/500,optimizedLoss:results[3]/500})
}
writeFileSync('duel.json',JSON.stringify(rows,null,1));console.log(rows)
