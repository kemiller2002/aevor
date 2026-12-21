import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
// Exact enumeration only for TN18 with +2 through +5. Raw 15+ cannot
// stay short after any free extension, even at +2.
function win(mod,bank){
 let count=0
 for(let first=1;first<=20;first++)for(let second=1;second<=20;second++){
  if(first+mod>=18||first>=15||(bank>=1&&first+mod+Math.max(10,second)>=18)||bank>=2)count++
 }
 return count/400
}
const matrix=[]
for(const attack of [0,1,2])for(const defend of [0,1,2]){
 const ordinary=win(3,attack), intercept=1-win(5,defend)
 matrix.push([attack,defend,ordinary,Number(intercept.toFixed(6))])
}
assert.deepEqual(matrix.map(x=>x[2]),[.3,.3,.3,.885,.885,.885,1,1,1])
assert.deepEqual(matrix.slice(0,3).map(x=>x[3]),[.6,.0525,0])
assert.equal(win(2,0),.30)
const cases=[
 ['arm','right grip','two-handed lift','run','left punch'],
 ['pounce','front brace','pounce','walk','track heat'],
 ['voice','speaking head','speak','see','move'],
 ['colony','relay','receive new order','follow last order','other cluster'],
 ['senses','heat organ','track heat','track sound','pounce'],
 ['ghost','bell link','move gate','warn by voice','observe'],
 ['mirror','mirror link','reach here','other established link','remember']
]
let checks=0
for(const [,need,blocked,...retained] of cases){
 const requirements=new Map([[blocked,need],...retained.map(x=>[x,x])])
 const allowed=(action,losses)=>!losses.has(requirements.get(action))
 const losses=new Set([need])
 for(const action of [blocked,...retained]){
  assert.equal(allowed(action,losses),action!==blocked)
  checks++
 }
}
let group=JSON.parse(JSON.stringify(['cannot pounce','cannot track heat']))
group.splice(group.indexOf('cannot pounce'),1)
assert.deepEqual(group,['cannot track heat'])
// A31 replaces help or preparation. W19 applies once when assisted.
const totals=new Set()
function walk(remaining,seen=[]){
 if(!remaining.length){
  const s=new Set(seen)
  const adjustment=(s.has('A31')?5:s.has('help')||s.has('prep')?3:0)+(s.has('W19')&&s.has('help')?3:0)
  totals.add(adjustment)
  return
 }
 remaining.forEach((x,i)=>walk(remaining.filter((_,j)=>i!==j),[...seen,x]))
}
walk(['help','prep','A31','W19'])
assert.deepEqual([...totals],[8])
writeFileSync('defense.csv',['attackerPoints,defenderPoints,ordinaryThreatLands,interceptThreatLands',...matrix.map(r=>r.join(','))].join('\n')+'\n')
console.log(checks,'function examples, 1 recovery, 24 adjustment input orders, 9 defense comparisons')
