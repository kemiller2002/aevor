import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
// Vary initial facts and already-resolved outcomes. No estimates of frequency.
const names=['late','seated','chalk','motorOff','ghostConvinced','arm','bookFirst','defend','defenseOK','hit','proofOK','divertOK','traceOK','liftOK','caseOK','aid']
const total=2**names.length
let states=0,worst=0,checks=0,conflict=0,aidBlocked=0
const keys=new Set(),examples={},omit={}
const losses={forgetActions:s=>({...s,spent:0}),onlyCount:s=>({...s,workers:Number(!!(s.workers&1))+Number(!!(s.workers&2))}),noGuide:s=>({...s,seated:true}),noGrip:s=>({...s,arm:false}),onlyWide:s=>({...s,chalk:expand(s).wide,motorOff:expand(s).wide})}
for(const k in losses)omit[k]={seen:new Map(),ambiguous:new Set()}
function expand(s){
 return {water:s.water,guide:s.seated,trace:s.chalk,stopped:s.motorOff,ghost:s.ghostConvinced,
  safe:s.workers,book:s.book,echoGone:s.severed,arm:s.arm,spent:s.spent,
  wide:!s.severed&&s.chalk&&s.seated&&s.motorOff,gate:s.ghostConvinced,
  wet:s.water>=3,closed:s.water>=4,recurs:!s.severed}
}
function questions(s){
 const f=expand(s)
 return [f.wide,f.gate,f.wet,f.closed,f.recurs,f.arm,f.safe,f.book,f.spent,
  s.chalk,s.motorOff,s.seated,s.severed]
}
function test(s){
 const p=questions(s)
 const r=JSON.parse(JSON.stringify(s))
 assert.deepEqual(questions(r),p)
 keys.add(JSON.stringify(p));checks++
 for(const [k,fn] of Object.entries(losses)){
  const key=JSON.stringify(fn(s)),value=JSON.stringify(p),o=omit[k]
  if(o.seen.has(key)&&o.seen.get(key)!==value)o.ambiguous.add(key)
  o.seen.set(key,value)
 }
}
for(let mask=0;mask<total;mask++){
 const x=Object.fromEntries(names.map((n,i)=>[n,!!(mask&(1<<i))]))
 // All players start ready. Pair 1 controls water attack and a helper.
 const s={water:x.late?3:2,seated:x.seated,chalk:x.chalk,motorOff:x.motorOff,
 ghostConvinced:x.ghostConvinced,workers:0,book:false,severed:false,arm:x.arm,spent:0}
 const events=[]
 function use(i,why){
  assert(!(s.spent&(1<<i)));s.spent|=1<<i;events.push(why)
 }
 if(x.defend)use(0,'intercept')
 const lands=x.defend?!x.defenseOK:x.hit
 if(lands)s.arm=true
 // Pause before a possible attempt to spend the defender again.
 test(s)
 if(x.defend&&x.aid){assert(s.spent&1);conflict++}
 if(x.aid&&!x.defend)use(0,'assist')
 if(!s.ghostConvinced){use(1,'show proof');s.ghostConvinced=x.proofOK}
 // Echo sweeps the motor approach. Technician must get past it.
 if(!s.motorOff){use(2,'cross sweep and stop');s.motorOff=x.divertOK}
 if(!s.chalk){use(3,'trace');s.chalk=x.traceOK}
 const before=s.chalk&&s.seated&&s.motorOff
 // Porter with injured grip needs a second person for a two-handle lift.
 // A free runner can help, but cannot fetch the book as well.
 if(x.bookFirst){use(5,'fetch');s.book=x.caseOK}
 if(s.ghostConvinced){
  if(!s.arm||!(s.spent&32)){
   if(s.arm)use(5,'second handle')
   use(4,'lift');s.workers=Number(x.liftOK)
  }else aidBlocked++
 }
 if(!(s.spent&32)){use(5,'fetch');s.book=x.caseOK}
 // A free researcher may escort the second worker through a stable overlap.
 if(before&&!(s.spent&8)){use(3,'escort');s.workers+=2}
 if(before&&!(s.spent&4)&&s.workers>=2){use(2,'sever after escort');s.severed=true;s.seated=false}
 s.water++
 assert.equal(expand(s).wide,before&&!s.severed)
 assert.equal(expand(s).closed,x.late)
 assert.equal(s.arm,x.arm||lands)
 assert.equal(expand(s).gate,x.ghostConvinced||x.proofOK)
 assert(!(s.severed&&s.workers<2))
 if(x.bookFirst&&s.arm)assert.equal(s.workers&1,0)
 const b=expand(s)
 // Closed-form outcome oracle from the inputs, independent of event order implementation.
 const gripLost=x.arm||(x.defend?!x.defenseOK:x.hit)
 const gate=x.ghostConvinced||x.proofOK
 const needRunner=gripLost&&gate&&!x.bookFirst
 const lift=gate&&(!gripLost||!x.bookFirst)
 const traced=x.chalk||x.traceOK,off=x.motorOff||x.divertOK
 const escort=x.chalk&&off&&x.seated
 const ended=escort&&x.motorOff
 const expected={water:x.late?4:3,guide:x.seated&&!ended,trace:traced,stopped:off,ghost:gate,
  safe:Number(lift&&x.liftOK)+2*Number(escort),book:!needRunner&&x.caseOK,
  echoGone:ended,arm:gripLost,spent:[x.defend||x.aid,!x.ghostConvinced,!x.motorOff||ended,!x.chalk||escort,lift,true].reduce((v,u,i)=>v+Number(u)*2**i,0),
  wide:traced&&off&&x.seated&&!ended,gate,wet:true,closed:x.late,recurs:!ended}
 assert.deepEqual(b,expected)
 // Independent short-reference interpretation after save and restore.
 const q=JSON.parse(JSON.stringify(s))
 assert.equal(q.seated&&q.motorOff&&q.chalk,b.wide)
 assert.equal(q.ghostConvinced,b.gate)
 assert.equal(q.water===4,b.closed)
 assert.equal(q.water>2,b.wet)
 assert.equal(!q.severed,b.recurs)
 test(s);states++
 worst=Math.max(worst,events.length)
 if(s.workers===3&&s.book&&s.severed&&!examples.full)examples.full={x,events,s}
 if(s.arm&&s.book&&s.ghostConvinced&&x.bookFirst&&!examples.cost)examples.cost={x,events,s}
}
assert.equal(worst,6)
assert(examples.full&&examples.cost)
const ambiguous=Object.fromEntries(Object.entries(omit).map(([k,v])=>[k,v.ambiguous.size]))
assert(Object.values(ambiguous).every(n=>n>0))
const result={ambiguous,total,states,checks,distinct:keys.size,worst,conflict,aidBlocked,examples}
writeFileSync('results.json',JSON.stringify(result,null,2)+'\n')
console.log(result)
