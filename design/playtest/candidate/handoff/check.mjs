import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8')
const tasks=JSON.parse(read('work.json'))
const pt=read('../queue.tsv').trim().split('\n').slice(1).map(x=>x.split('\t'))
const ids=(tag,n)=>Array.from({length:n},(_,i)=>tag+'-'+String(i+1).padStart(3,'0'))
function check(rows){
 assert.deepEqual(rows.map(r=>r.id).sort(),[...ids('PT',68),...ids('IX',32)].sort())
 for(const r of rows){
  for(let field of ['owner','reviewer','source','candidate','next','risk','checked','depends','retest'])assert(r[field]?.trim(),r.id+' '+field)
  assert.notEqual(r.owner,r.reviewer,r.id)
  assert(['ready','running','blocked','review','accepted','deferred'].includes(r.state))
  if(r.state==='deferred'||r.state==='blocked')assert(r.blocker.trim())
  if(r.state==='accepted'){
   assert(r.review?.decision==='pass'&&r.review.by===r.reviewer)
   assert(r.evidence.length>0)
   for(let e of r.evidence){
    assert(e.tested===r.candidate&&e.command&&e.expected&&e.actual&&e.result==='pass')
    assert(e.path&&existsSync(new URL(e.path,import.meta.url)))
   }
  }
  if(r.id.startsWith('IX'))assert(r.expected&&r.parents)
 }
 for(let [id,p] of pt)assert(rows.some(x=>x.id===id&&x.priority===p))
}
check(tasks)
for(let bad of [{reviewer:tasks[0].owner},{state:'accepted',evidence:[]},{state:'blocked',blocker:''},{id:'PT-002'}])
 assert.throws(()=>check([{...tasks[0],...bad},...tasks.slice(1)]))
const children=read('children.tsv').trim().split('\n').slice(1).map(x=>x.split('\t'))
assert.equal(children.length,215)
assert.equal(new Set(children.map(x=>x[0])).size,215)
for(const [id,parent,path,blob] of children){
 assert(id.startsWith(parent+'.')&&pt.some(x=>x[0]===parent))
 assert(read('main.sources').split('\n').includes(blob+'  '+path))
}
for(const [id] of pt)assert(children.some(x=>x[1]===id))
const prints=read('inputs.sha256').trim().split('\n').map(s=>s.split('  '))
assert.equal(new Set(prints.map(x=>x[1])).size,prints.length)
assert(prints.length>=24)
for(let [hash,path] of prints){
 const actual=createHash('sha256').update(readFileSync(new URL('../'+path,import.meta.url))).digest('hex')
 assert.equal(actual,hash,path+' changed. Review affected evidence before updating fingerprints.')
}
console.log('68 parents, 32 IX rows, four invalid queue mutations rejected. Inputs match '+'W1.2d trial'+' fingerprints. No gate decision.')
const plan=JSON.parse(read('card-cases.json'))
for(let [p,sha] of Object.entries(plan.sources)) assert.equal(createHash('sha256').update(read('../'+p)).digest('hex'),sha,p+' changed since the card cases were written.')
const cards=JSON.parse(read('../cards.json'))
const seen=new Set()
for(let card of cards){
 const ops=card.deck==='World'?['Encounter','Resonance','Legacy']:['Agency']
 for(let op of ops){
  const fixtures=plan.cases.filter(f=>f.id===card.id&&f.operation===op)
  assert.equal(fixtures.length,1,card.id)
  const f=fixtures[0]
  assert(f.positive&&f.negative&&f.positive!==f.negative)
  assert.equal(f.effect,card.fields[op==='Agency'?1:card.fields.indexOf(op)+1],card.id)
  if(op==='Encounter')assert.equal(f.reward,card.fields[3])
  seen.add(card.id+op)
 }
}
assert.equal(seen.size,108)
assert.equal(plan.cases.length,108)
console.log('108 card operations match source, 216 signs indexed. Run effects-test.mjs separately.')

const version='W1.2d'
for(const path of ['../README.md','contract.md','linked.mjs','card-cases.json','../print.py','../render_check.py'])
 assert(read(path).split('\n').slice(0,12).join('\n').includes(version),path+' version mismatch')
