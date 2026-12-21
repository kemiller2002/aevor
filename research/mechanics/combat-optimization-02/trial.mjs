// Synthetic six-seat campaign challenge. Node only. See README.md.
import {writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const N=2000,seed=12212026
const names=['Gunslinger','Brawler','Protector','Occultist','Manipulator','Strategist']
// name, viable approaches (0..5), base TN. One primary approach per seat.
const scenes=[
 [['Locate witness',[4,5],18],['Read seal',[3],18],['Win testimony',[4,2],18]],
 [['Keep opponent back',[0,1],18],['Secure case',[1,5],18],['Shield witness',[2],18]],
 [['Free stalled cart',[1,5],18],['Hold walkway',[2,0],18],['Get crowd moving',[4,5],18]],
 [['Identify cycle',[3,5],18],['Cross breach',[0,2,1],18],['Seal breach',[3],25]]
]
function random(k){
 let x=(k+seed)>>>0
 return n=>{for(;;){x=(x+0x9e3779b9)>>>0;let t=x;t=Math.imul(t^(t>>>16),0x21f0aaad);t=Math.imul(t^(t>>>15),0x735a2d97);t=(t^(t>>>15))>>>0
 if(t<4294967296-4294967296%n)return t%n}}
}
function dice(k){const r=random(k);return ()=>1+r(20)}
function deck(n,r){
 const a=Array.from({length:n},(_,i)=>i+1)
 for(let j=n-1;j;j--){let k=r(j+1);[a[j],a[k]]=[a[k],a[j]]}
 return a
}
function roll(die,mod,tn,points,cap,a01){
 let raw=die(),v=raw+mod,paid=0
 while(v<tn){
  if(raw>=15){raw=die();v+=raw}
  else if(paid<Math.min(points,cap)){paid++;raw=die();v+=Math.max(10,raw)}
  else break
 }
 let use=a01&&v<tn&&v+5>=tn
 if(use)v+=5
 return {ok:v>=tn,paid,use}
}
function test(){
 let a=[15,1,1]
 assert(roll(()=>a.shift(),9,25,3,2,false).ok&&a.length===1)
 assert.equal(roll(()=>1,2,18,3,2,false).paid,2)
 assert(!roll(()=>1,2,18,3,1,false).ok)
 assert(roll(()=>8,5,18,0,2,true).use)
 assert(!roll(()=>8,5,18,0,2,false).ok)
}
test()
function run({build='balanced',expert=-1,policy='best',start=3,award=1,cap=2,cards=true,rounds=10,bonus=9,trace=false}={}){
 const seats=names.map((_,i)=>i)
 const skill=seats.map(i=>{let hi=(build==='all'||i===expert)?bonus:4
 return seats.map(j=>i===j?hi:hi===9?1:hi===4?2:(j===(i+5)%6?1:2))})
 for(let a of skill)assert.equal(a.reduce((x,y)=>x+y),14)
 const stats={success:0,byScene:[0,0,0,0],first:0,last:0,perfect:0,lead:seats.map(()=>0),wins:seats.map(()=>0),zero:0,empty:0,spend:0,limited:0,trace:[]}
 for(let trial=0;trial<N;trial++){
  const pools=seats.map(()=>start)
  let lost=false
  const deal=random(50000000+trial)
  let world=[],hands=seats.map(()=>[]),agency=[]
  for(let s=0;s<rounds;s++){
   const leads=seats.map(()=>0),earned=seats.map(()=>false)
   let won=0,clue=false,seal=false,cycle=false,kept=false
   // Fresh synthetic two-card samples per section. No progression of decks.
   if(cards){agency=deck(36,deal);world=deck(24,deal);hands=seats.map(()=>agency.splice(0,2))}
   const take=(i,c)=>{assert(hands[i].includes(c));hands[i].splice(hands[i].indexOf(c),1)}
   for(let g=0;g<4;g++){
    let used=new Set(),w=0
    for(let j=0;j<3;j++){
     if(g!==2)used.clear()
     if(g!==2||j===0)w=cards?world.pop():0
     const [title,types,tn]=scenes[g][j]
     const key=trial*1024+s*32+g*4+j
     // Everyone has ordinary competence. Seal reading and sealing require actual training.
     const trained=g===0&&j===1||g===3&&j===2
     const eligible=seats.filter(i=>!used.has(i)&&(!trained||i===3))
     assert(eligible.length)
     const val=i=>Math.max(...types.map(t=>skill[i][t]))
     const highest=Math.max(...eligible.map(val))
     const rot=(trial+s+g*3+j)%6
     let shortlist=eligible.filter(i=>val(i)>=highest-(policy==='share'?1:0))
     let lead=shortlist.reduce((a,b)=>{
      if(leads[a]!==leads[b])return leads[a]<leads[b]?a:b
      if(val(a)!==val(b))return val(a)>val(b)?a:b
      return (a-rot+6)%6<(b-rot+6)%6?a:b
     })
     if(policy==='handoff'&&!trained&&leads[lead]>=2&&eligible.some(i=>leads[i]===0)){lead=eligible.filter(i=>leads[i]===0).sort((a,b)=>val(b)-val(a))[0]}
     if(policy==='captain'&&eligible.includes(expert))lead=expert
     if(policy==='mentor'&&eligible.includes(expert)&&val(expert)===highest)lead=expert
     if(policy==='rotate'&&!trained)lead=eligible.reduce((a,b)=>leads[a]===leads[b]?((a-rot+6)%6<(b-rot+6)%6?a:b):leads[a]<leads[b]?a:b)
     used.add(lead);leads[lead]++;stats.lead[lead]++
     // Physical access for assistance is limited to the paired flank in the mass scene.
     let help=seats.filter(i=>!used.has(i)&&(g!==2||[3,1,4][j]===i))
     // Reserve the primary approaches to subsequent fronts. Never double-spend an action.
     if(policy==='isolated'){help=[];if(g===0&&j===1)assert(lead===3)}
     if(g===2)help=help.filter(i=>!scenes[g].slice(j+1).some(x=>x[1].includes(i)))
     const helper=help.find(i=>hands[i].includes(31))??help[0]
     let prep=(g===1&&j===0&&clue)||(g===3&&j===2&&cycle)||(g===2&&j===1&&kept)
     let extra=prep?3:0
     if(helper!==undefined){
      used.add(helper);extra=3
      if(hands[helper].includes(31)){take(helper,31);extra=5}
      if(w===19)extra+=3
     }
     const weakness=(g===1&&j===0&&clue)||(g===3&&j===2&&seal)
     if(weakness&&w===20)extra+=3
     let big=weakness&&hands[lead].includes(3)
     if(big){take(lead,3);extra+=7}
     let goal=tn+(g===0&&j===0&&lost?3:0)
     let r=roll(dice(key),val(lead)+extra,goal,pools[lead],cap,!big&&hands[lead].includes(1))
     if(r.use)take(lead,1)
     if(g===0&&j===1)seal=r.ok
     if(g===0&&j===2)clue=r.ok
     if(g===1&&j===1)kept=r.ok
     if(g===3&&j===0)cycle=r.ok
     // An intact seal OR the observed cycle is required for manifestation.
     if(g===3&&j===2&&!seal&&!cycle){r.ok=false;stats.limited++}
     pools[lead]-=r.paid;assert(pools[lead]>=0)
     stats.spend+=r.paid;earned[lead]=true
     if(r.ok){stats.success++;stats.byScene[g]++;stats.wins[lead]++;won++}
     if(trace&&trial===0&&s===0)stats.trace.push([title,names[lead],helper===undefined?'none':names[helper],r.ok,r.paid])
    }
   }
   lost=!kept
   assert.equal(leads.reduce((x,y)=>x+y),12)
   stats.perfect+=won===12
   stats.zero+=leads.filter(x=>!x).length
   stats.empty+=pools.filter(x=>!x).length
   if(s===0)stats.first+=won
   if(s===rounds-1)stats.last+=won
   for(let i of seats)if(earned[i])pools[i]+=award
  }
 }
 const pc=(v,total=N*rounds)=>+(100*v/total).toFixed(2)
 return {build,expert: names[expert]||'-',policy,start,award,cap,cards,bonus,success:pc(stats.success,N*rounds*12),byScene:stats.byScene.map(x=>pc(x,N*rounds*3)),first:pc(stats.first,N*12),last:pc(stats.last,N*12),perfect:pc(stats.perfect),lead:stats.lead.map(x=>pc(x,N*rounds*12)),wins:stats.wins.map(x=>pc(x,stats.success)),zero:+(stats.zero/N/rounds).toFixed(3),empty:pc(stats.empty,N*rounds*6),spent:+(stats.spend/N/rounds).toFixed(3),blocked:pc(stats.limited),trace:stats.trace}
}
let rows=[]
for(let o of [{},{start:0},{award:0},{cap:1},{cards:false},{policy:'rotate'},{policy:'isolated'},{bonus:5}]){
 for(let build of ['balanced','all'])rows.push(run({build,...o,trace:Object.keys(o).length===0}))
}
for(let expert=0;expert<6;expert++)for(let policy of ['best','captain','rotate','handoff'])rows.push(run({build:'mixed',expert,policy}))
writeFileSync('report.json',JSON.stringify({N,seed,rows},null,1))
for(let r of rows)console.log(r.build,r.expert,r.policy,r.start,r.award,r.cap,+r.cards,r.success,r.first,r.last,r.zero,r.lead.join('/'))
