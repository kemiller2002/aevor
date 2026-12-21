import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
const N=20000, monsters=['Ironback','Winter Hound','Returning Drowned','Emissary','Hungry House']
const settings={direct:{direct:true},react:{react:true},informed:{},prepared:{prep:true},solo:{solo:true},spent:{bank:1},rotate:{rotate:true},withdraw:{leave:true},short:{turns:3},long:{turns:5},noBackup:{single:true},force:{force:true},reactLong:{react:true,turns:5},reactRotate:{react:true,rotate:true},hunt:{direct:true,hunt:true},huntRotate:{direct:true,hunt:true,rotate:true},huntLong:{direct:true,hunt:true,turns:5},huntReady:{direct:true,hunt:true,ready:true},spillway:{react:true,spill:true},spillRotate:{react:true,spill:true,rotate:true},longRotate:{turns:5,rotate:true}}
function die(seed){
 let x=seed>>>0
 return ()=>{do{x=(x+0x9e3779b9)>>>0;var z=x;z=Math.imul(z^(z>>>16),0x21f0aaad);z=Math.imul(z^(z>>>15),0x735a2d97);z=(z^(z>>>15))>>>0}while(z>=4294967280)
 return z%20+1}
}
function fight(k,m,{direct,react,prep,solo,bank=3,rotate,leave,hunt,ready,spill,turns=4,single,force},trace){
 const pools=Array(6).fill(bank)
 let work=ready?1:0,rescue=0,foe=m===3?3:m===4?2:0,paid=0,hits=0,knocks=0,miss=0,won=0,finish=0,rolls=0
 let opened=false,skip=0,seen=false,stopped=false,arm=false,dead=false
 const log=(...s)=>{if(trace)trace.push(s.join(' '))}
 for(let t=1;t<=turns+Number(opened);t++){
  const used=new Set()
  function check(lane,tn,canCounter=false,assist=true){
   const lead=lane*2,swap=!!rotate&&!(lane===1&&arm)&&pools[lead]===0&&pools[lead+1]>0
   const i=lead+Number(swap)
   assert(!used.has(i));used.add(i)
   let help=assist&&!solo&&!(lane===1&&arm)
   if(help){assert(!used.has(i^1));used.add(i^1)}
   let target=tn-3*Number(help||(!!prep&&t===1))
   assert(Number.isFinite(target));let d=die(k*1000+t*10+lane),raw=d(),total=raw+(swap?2:5),spent=0,cancel=0
   rolls++
   while(total<target){
    if(raw>=15){raw=d();total+=raw;continue}
    if(spent>=2||!pools[i])break
    spent++;paid++;pools[i]--
    if(canCounter&&foe&&!cancel){foe--;cancel++;continue}
    raw=d();total+=Math.max(10,raw)
   }
   log(t,['front','rescue','objective'][lane],total,'vs',target,'spent',spent,'counter',cancel)
   if(total<target)miss++
   return total>=target
  }
  // One incoming threat, already underway. Defend or use ordinary defense and keep the action.
  let hit=false
  if(!stopped&&skip!==t&&(rescue<3||m===3||m===4)){
   if(!force&&(pools[0]>0||(rotate&&pools[1]>0))){
    hit=!check(0,25,false,false)
   }else{
    const d=die(k*1000+t*10+3)
    let raw=d(),v=raw+[8,5,2,5,5][m]
    while(v<18&&raw>=15){raw=d();v+=raw}
    if(m>=3&&v<18&&foe){foe--;v+=Math.max(10,d())}
    hit=v>=18;log(t,'ordinary attack',v)
   }
   if(hit){hits++;log(t,arm?'line fouled':'helper loses grip, crossing interrupted');arm=true}
  }
  // Disrupted crossing can be recovered by a free front actor redirecting the line.
  if(hit&&!used.has(0)&&!used.has(1)){used.add(0);hit=false;log(t,'front redirects safety line')}
  if(!hit&&rescue<3){
   if(check(1,[18,25,18][rescue]))rescue++
  }
  if(leave&&rescue===3)break
  if(spill&&t===2&&!used.has(1)){
   used.add(1);opened=true;log(t,'release spillway, gain one exchange')
  }
  if(m===4){
   if(!direct&&work<3&&check(2,[25,18,25][work]))work++
   if(rescue===3&&work===3){finish=t;break}
   continue
  }
  if(!stopped&&!leave){
   const attack=direct||(react&&!seen)
   if(attack){
    if(m===0){
     if(check(2,hunt?[18,25,25,25][work]:25)){
      work++
      if(work===(hunt?4:2)){dead=true;stopped=true}
     }
    }else if(m===2){
     if(skip!==t&&check(2,18)){knocks++;skip=t+1;seen=true;log(t,'body down, wake runs back to bell')}
    }else{seen=true;log(t,'no reachable body, no roll')}
   }else{
    const path=[[18,25,18],[25,18,25],[18,25,25],[25,18,25,18]][m]
    // Each new beat supplies another angle after a failed approach.
    if(check(2,path[work],m===3&&work%2===1)){
     work++
     if(work===(m===3&&single?2:path.length))stopped=true
    }
   }
   if(stopped){won=t;log(t,'local danger ended')}
  }
  if(stopped&&rescue===3){finish=t;break}
 }
 assert(pools.every(x=>x>=0)&&paid+pools.reduce((a,b)=>a+b,0)===6*bank)
 assert(!dead||m===0)
 return {local:+stopped,kill:+dead,all:+(rescue===3),both:+!!finish,route:+(m===4&&work===3),last:+(finish===turns+Number(opened)),setback:+(finish>0&&(hits>0||miss>0)),clean:+(finish>0&&!hits&&!miss),hurt:+arm,knocks,paid,rolls,won,opened:+opened}
}
let rows=[]
for(const [m,name] of monsters.entries())for(const [policy,opts] of Object.entries(settings)){
 if(m===4&&!['direct','informed','rotate','spent','short','long','solo'].includes(policy))continue
 if(opts.hunt&&m!==0||opts.spill&&m!==3)continue
 if(policy==="noBackup"&&m!==3)continue
 const sum={}
 for(let k=1;k<=N;k++){
  let r=fight(k,m,opts)
  for(const x in r)sum[x]=(sum[x]||0)+r[x]
 }
 let row={name,policy}
 for(const x in sum)row[x]=sum[x]/N
 rows.push(row)
}
const cols=Object.keys(rows[0])
writeFileSync('results.csv',[cols,...rows.map(r=>Object.values(r))].map(r=>r.join(',')).join('\n')+'\n')
assert(rows.every(r=>r.both<=r.all&&r.both<=(r.name==="Hungry House"?r.route:r.local)&&Math.abs(r.setback+r.clean-r.both)<1e-8))
assert(rows.filter(r=>r.name!=='Ironback').every(r=>r.kill===0))
assert(rows.find(r=>r.name==='Emissary'&&r.policy==='react').both===0)
assert(rows.find(r=>r.name==='Returning Drowned'&&r.policy==='direct').knocks<=2)
const traces=[]
for(const [m,policy] of [[0,'hunt'],[2,'react'],[3,'spillway']]){
 for(let k=1;k<=N;k++){
  const trace=[],r=fight(k,m,settings[policy],trace)
  if(r.both&&r.setback&&r.last){traces.push({name:monsters[m],policy,k,trace,r});break}
 }
}
assert.equal(traces.length,3)
writeFileSync('traces.json',JSON.stringify(traces,null,2)+'\n')
