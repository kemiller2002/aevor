// Pure synthetic micro-encounters. Fixed expectations below, no random inputs.
// Run with --trace for per-case inputs and observed state. See interaction.md.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8')
const rows=JSON.parse(read('work.json')), cards=JSON.parse(read('../cards.json'))
const guide=read('../guide.txt')
function contract(t){
 assert.equal(t.split('Only one cancellation per action.').length,2,'counter cap missing or duplicated')
 assert(!t.includes('One cancellation per commitment.'),'stale counter variant')
}
contract(guide)
assert.throws(()=>contract(guide.replace('Only one cancellation per action.','One cancellation per commitment.')))
assert.throws(()=>contract(guide+'\nOne cancellation per commitment.'))
const covered=new Set()
let count=0
function check(ids,name,input,execute,expected){
 const keys=ids.split(' ').map(n=>'IX-'+n)
 for(const key of keys){assert(rows.some(r=>r.id===key));covered.add(key)}
 const trace={keys,name,input,expected}
 try{
  trace.actual=execute(structuredClone(input))
  assert.deepEqual(trace.actual,expected,name)
  count++
  if(process.argv.includes('--trace')) console.log(JSON.stringify(trace))
 }catch(e){console.error(JSON.stringify(trace));throw e}
}
// Opponents declare in priority order, directly affected first. No free chains
// needed for these face streams. A cancellation does not advance the stream.
function resolve(actor,{target=18,faces,offers=[],pay=2,certain=false,access=true}){
 let total=null,used=[],spent=0,counter=null
 if(!access||certain)return {result:!access?'blocked':'success',total,used,spent,counter}
 function die(){
  const face=faces.shift()
  assert(Number.isInteger(face)&&face>0&&face<=20)
  used.push(face)
  return face
 }
 total=die()+actor.mod
 while(total<target&&actor.r>0&&spent<Math.min(pay,2)){
  assert(used.at(-1)<15,'this slice excludes free opportunities')
  actor.r--;spent++
  const responder=offers.find(o=>o.r>0&&o.sees&&o.reaches&&o.free&&!o.counted&&o.declared)
  if(!counter&&responder){responder.r--;counter=responder.name}
  else total+=Math.max(10,die())
 }
 return {result:total>=target?'success':'miss',total,used,spent,counter}
}
const person=(name,r,mod)=>({name,r,mod,sees:true,reaches:true,free:true,counted:false,declared:true})
const pc=person('rope',3,5),courier=person('hatch',2,3)
function contest({actor,offers,turns}){
 return turns.map(turn=>{
  const outcome=resolve(actor,{...turn,offers})
  return [outcome.result,outcome.total,outcome.used,outcome.spent,outcome.counter,actor.r,offers.map(o=>o.r??null)]
 })
}
check('010','flight, direct PC already acted but rope free, second counter refused, later pursuit exhausted',
 {actor:courier,offers:[{...pc,acted:true},person('gate',2,2)],turns:[{faces:[9,1]},{faces:[10]},{faces:[15]}]},contest,
 [['success',22,[9,1],2,'rope',0,[2,2]],['miss',13,[10],0,null,0,[2,2]],['success',18,[15],0,null,0,[2,2]]])
check('010','reverse grab, cancel final point, no deal with bystanders',
 {actor:{...pc,r:1},offers:[courier,person('crowd',null,2)],turns:[{faces:[12]},{faces:[13]}]},contest,
 [['miss',17,[12],1,'hatch',0,[1,null]],['success',18,[13],0,null,0,[1,null]]])
check('010','second spend declined after cancellation',
 {actor:pc,offers:[courier],turns:[{faces:[12],pay:1}]},contest,[['miss',17,[12],1,'hatch',2,[1]]])
for(const block of [{sees:false},{reaches:false},{free:false},{counted:true},{declared:false},{r:0},{name:'echo',r:null}]){
 check('010','no counter '+JSON.stringify(block),{actor:pc,offers:[{...courier,...block}],turns:[{faces:[12,2]}]},contest,
  [['success',27,[12,2],1,null,2,['r' in block?block.r:2]]])
}
check('010','skip ineligible directly affected actor, eligible second responds',
 {actor:courier,offers:[{...pc,free:false},person('gate',1,2)],turns:[{faces:[9,1]}]},contest,
 [['success',22,[9,1],2,'gate',0,[3,0]]])
// Burn limits grip, not walking. Protector clears crates, reducing a pursued
// retreat once. Without an unused protector, the original target stands.
function retreat({pursued,helperReady,faces}){
 const injured=person('injured',0,2)
 const help=pursued&&helperReady
 const result=resolve(injured,{faces,certain:!pursued,target:help?15:18})
 return [result.used,help,result.result==='success'?'quay':'lost ground','burn remains',injured.r]
}
for(const [pursued,helperReady,faces,want] of [
 [true,true,[13],[[13],true,'quay','burn remains',0]],
 [true,false,[13],[[13],false,'lost ground','burn remains',0]],
 [false,true,[],[[],false,'quay','burn remains',0]]
])check('011','escape on foot '+pursued+'/'+helperReady,{pursued,helperReady,faces},retreat,want)
check('002','mechanic stopping accessible drive, then uncertain repair',
 {actor:{...pc,r:0,hand:[]},offers:[],turns:[{certain:true,faces:[]},{faces:[12]}]},contest,
 [['success',null,[],0,null,0,[]],['miss',17,[12],0,null,0,[]]])
// The accurate note conveys instructions. In this fixture only practiced
// execution is feasible under immediate pressure. A technician can restore access.
function traceWork({trained,access,technician,faces,hand}){
 const operator=person('researcher',3,5)
 const result=resolve(operator,{target:25,access:trained&&(access||technician),faces})
 return [result.result,result.total,result.used,operator.r,hand,trained]
}
for(const [trained,access,technician] of [[false,true,false],[true,false,false],[true,false,true]]){
 check('001 016','trace under pressure '+[trained,access,technician],
 {trained,access,technician,faces:[20],hand:['A35']},traceWork,technician?
 ['success',25,[20],3,['A35'],true]:['blocked',null,[],3,['A35'],trained])
}
// W02 remains active. W08 and W01 are private and distinct. Start with drive
// stopped. Event order is chosen before execution. No power to infer an identity.
function anchor({events,stack,guideSeated=true,diagnostic=null,opponentReady=true}){
 let live=true,noticed=false,wide=false,safe=false,trace=false,witness=false
 const discarded=[],publicLog=[],active='W02',actor=person('researcher',3,5)
 assert.equal(new Set([active,...stack]).size,stack.length+1)
 function observe(purpose){
  if(!live||purpose!=='Resonance')return false
  const id=stack.shift()
  assert(['W01','W08'].includes(id))
  const effect=cards.find(c=>c.id===id).fields[5]
  if(effect==='intelligence notices')noticed=true
  else assert.equal(effect,'no additional detection')
  discarded.push(id)
  return true
 }
 for(const event of events){
  if(event==='trace'||event==='broken'){
   const roll=resolve(actor,{target:25,faces:event==='trace'?[14,2]:[3],pay:event==='trace'?1:0})
   trace=roll.result==='success'
   wide=trace&&live&&guideSeated&&!diagnostic
   publicLog.push([roll.total,wide?'wide':trace?'two outlines':'echo at sill'])
   observe('Resonance')
  }else if(event==='remove'){
   if(live&&opponentReady){opponentReady=false;observe('Resonance');live=wide=false;publicLog.push('closed')}
  }else if(event==='lead'){
   if(wide){safe=true;publicLog.push('out')}
  }else if(event==='report'){
   if(safe)witness=true
  }else if(event==='late')observe('Resonance')
  else if(event==='undeclared')assert.equal(observe(null),false)
  else assert.fail(event)
 }
 return {publicLog,active,discarded,stack,noticed,witness,live,safe,resolve:actor.r}
}
const base={active:'W02',discarded:['W08'],stack:[],noticed:false,witness:false,live:true,safe:false,resolve:2}
const closed={...base,discarded:['W08','W01'],noticed:true,live:false}
check('006 019','undeclared draw rejected, exposed failed trace noticed privately',
 {events:['undeclared','broken'],stack:['W01','W08']},anchor,
 {...base,discarded:['W01'],stack:['W08'],noticed:true,publicLog:[[8,'echo at sill']],resolve:3})
check('017','guide displaced beforehand, no second decision',
 {events:['trace'],stack:['W08'],guideSeated:false},anchor,
 {...base,publicLog:[[29,'two outlines']]})
for(const cause of ['incompatible frame','resistance']){
 check('017','diagnostic only: '+cause,{events:['trace'],stack:['W08'],diagnostic:cause},anchor,
 {...base,publicLog:[[29,'two outlines']]})
}
check('006 018 019','removal interrupts before escort, late draw rejected',
 {events:['trace','remove','lead','late','report'],stack:['W08','W01']},anchor,
 {...closed,publicLog:[[29,'wide'],'closed']})
check('018','spent opponent cannot interrupt, available escort still acts',
 {events:['trace','remove','lead'],stack:['W08','W01'],opponentReady:false},anchor,
 {...base,stack:['W01'],publicLog:[[29,'wide'],'out'],safe:true})
check('018 019','escort completes before removal, no leak to human',
 {events:['trace','lead','remove','late'],stack:['W08','W01']},anchor,
 {...closed,publicLog:[[29,'wide'],'out','closed'],safe:true})
check('019','witness explicitly informs human after rescue, W08 preserves notice',
 {events:['trace','lead','remove','report'],stack:['W01','W08']},anchor,
 {...closed,discarded:['W01','W08'],publicLog:[[29,'wide'],'out','closed'],safe:true,witness:true})
assert.throws(()=>anchor({events:['trace'],stack:['W02']}))
console.log(count+' synthetic interaction fixtures passed across '+[...covered].sort().join(', ')+'. Two stale-text controls and duplicate active card rejected. Partial coverage only.')
