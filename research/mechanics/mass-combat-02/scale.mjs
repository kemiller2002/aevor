// node scale.mjs. Synthetic linked objectives, no human or physical tests.
import assert from 'node:assert/strict'
const N=10000
function tape(i){
 let x=(19271221+i)>>>0
 return Array.from({length:12},()=>{
  for(;;){
   x=(x+0x9e3779b9)>>>0
   let z=x;z=Math.imul(z^(z>>>16),0x21f0aaad);z=Math.imul(z^(z>>>15),0x735a2d97);z=(z^(z>>>15))>>>0
   if(z<4294967280)return 1+z%20
  }
 })
}
function play(friends,foes,d,mission,success=true,route=false){
 const pressure=Math.round(3*Math.log2(foes/(friends*2)))
 const score=[0,0,0]
 let checks=0
 for(let t=0;t<4;t++){
  const prior=score.slice()
  for(let j=0;j<3;j++){
   // A contested crossing impedes relief. Broken communications hinder evacuation.
   const link=j&&t?(prior[j-1]<0?-2:prior[j-1]>0?1:0):0
   const help=success&&t>=1&&(mission===j)?5:0
   const detour=route&&j===2&&t>=2&&prior[0]>0?3:0
   score[j]+=d[checks++]+link+help+detour>=11+pressure?1:-1
  }
 }
 const [crossing,command,rescue]=score.map(x=>x>=0)
 return {score,win:+crossing+command+rescue>=2,rescue,checks}
}
let lines=['map friendly opposing | win baseline crossing command rescue | civilians baseline crossing command rescue | flips via crossing command rescue | changed remote rescue via crossing | rolls']
for(let route of [false,true])for(let [a,b] of [[6,12],[25,50],[100,200],[1000,2000],[1000,4000],[1000,1000]]){
 let sum=Array(12).fill(0),checks=0
 for(let i=0;i<N;i++){
  const d=tape(i),r=[-1,0,1,2].map(m=>play(a,b,d,m,true,route))
  assert.deepEqual(play(a,b,d,i%3,false,route),r[0])
  r.forEach((v,j)=>{
   assert.equal(v.checks,12)
   sum[j]+=v.win;sum[j+4]+=v.rescue;checks+=v.checks
   if(j)sum[7+j]+=v.win!==r[0].win
  })
  sum[11]+=r[1].rescue!==r[0].rescue
 }
 lines.push([route?"detour":"base",a,b,...sum.map(x=>(x*100/N).toFixed(2)),checks/(4*N)].join(' '))
}
console.log(lines.join('\n'))
