import assert from 'node:assert/strict'
import {resolve} from './opening.mjs'
// Exact first threat. In this fixture minimum raw 15 plus either modifier
// already succeeds at 18. Two paid rolls guarantee a success if available.
function win(mod,r){
 let count=0
 for(let a=1;a<=20;a++)for(let b=1;b<=20;b++){
  const faces=[a,b,1]
  count+=Number(resolve(()=>faces.shift(),mod,18,r,2).ok)
 }
 return count/400
}
console.log("attackerResolve defenderResolve ordinary replacement afterHit (percent threat lands)")
for(let a=0;a<=2;a++)for(let d=0;d<=2;d++){
 let x=win(3,a),y=1-win(5,d),z=x*y
 assert(z<=x && z<=y)
 console.log(a,d,...[x,y,z].map(p=>(100*p).toFixed(4)))
}
assert.equal(win(3,0),.3);assert.equal(win(5,0),.4)
