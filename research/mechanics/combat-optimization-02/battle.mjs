// Node, no dependencies. Experimental opposed-d20 encounter. See README.
import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
const N=5000,seed=19271221
function rng(k){
 let x=k>>>0
 return ()=>{for(;;){
 x=(x+0x9e3779b9)>>>0
 let t=x;t=Math.imul(t^(t>>>16),0x21f0aaad);t=Math.imul(t^(t>>>15),0x735a2d97);t=(t^(t>>>15))>>>0
 if(t<4294967280)return t%20+1
 }}
}
function roll(die,floor=1){
 let a=die(),sum=Math.max(floor,a)
 while(a>=15){a=die();sum+=a}
 return sum
}
function strike(p){if(p.open)p.out=true;else p.open=true}
function packs(n,size){let a=[];while(n>0){a.push(Math.min(n,size));n-=size}return a}
function control(){
 let a=[15,20,2];assert.equal(roll(()=>a.shift()),37)
 assert.equal(roll(()=>1,10),10)
 assert.deepEqual(packs(3,2),[2,1]);assert.deepEqual(packs(0,4),[])
 let p={open:false,out:false};strike(p);assert(!p.out&&p.open);strike(p);assert(p.out)
}
control()
function trial(i,{mode='pairs',order='enemy',policy='screen',budget=3,aim='focus',bonus=2,lanes=3,enemy=4,roster='balanced',swapped=false},trace=null){
 const m={saved:0,out:0,early:0,gm:0,pc:0,calls:0,actions:0,spent:0,rounds:0,all:0,anyEarly:0,stalled:0,initial:0}
 for(let l=0;l<lanes;l++){
  const log=trace&&l===0?(...s)=>trace.push(s.join(' ')):()=>{}
  const people=[0,1].map(id=>({id,out:false,open:false,r:budget,acted:false}))
  const roles=[[4,0],[5,1],[3,2]][l]
  const mod=(p,type)=>{
   const seat=roles[swapped?1-p.id:p.id]
   const focus=roster==='all'||seat===roster
   return seat===type?(focus?9:4):(focus?1:2)
  }
  let foes=enemy,steps=0,round=0
  const active=()=>people.filter(p=>!p.out)
  for(;round<5&&steps<3&&active().length;round++){
   let screen=policy==='screen'?active()[1]:null,help=false
   // Separate streams by trial, exit, exchange, role and roll purpose.
   const stream=(tag,side)=>{const d=rng(seed+(((i*8+l)*8+round)*64+tag));return ()=>{m[side]++;return d()}}
   const gm=stream(0,'gm'),def=people.map(p=>stream(1+p.id,'pc')),task=people.map(p=>stream(3+p.id,'pc')),res=people.map(p=>stream(5+p.id,'pc')),resist=stream(7,'gm')
   const improve=(p,total,tn)=>{
    let used=0
    while(total<tn&&used<2&&p.r){p.r--;used++;m.spent++;total+=roll(res[p.id],10)}
    return total
   }
   const hit=new Set();const start=[foes,steps,...people.map(p=>p.out?2:+p.open)].join('/')
   log('Exchange',round+1,'opponents',foes)
   function attack(){
    if(steps===3)return
    let j=0
    for(const n of packs(foes,mode==='single'?1:mode==='pairs'?2:4)){
     if(!active().length)break
     m.calls++;if(round===0)m.initial++
     const split=mode==='split'&&n>=2&&active().length===2
     const base=roll(gm)+3
     let targets=split?active():[aim==='focus'?active()[0]:active()[j%active().length]]
     j++
     for(let p of targets){
      const force=base+bonus*((split?(p.id===0?Math.ceil(n/2):Math.floor(n/2)):n)-1)
      if(screen&&!screen.out&&screen!==p&&!targets.includes(screen)){p=screen;screen=null;log('Guard intercepts')}
      const raw=roll(def[p.id])+mod(p,2)
      const defense=p.open?improve(p,raw,force-2):raw
      if(force-defense>=3){
       hit.add(p.id);strike(p)
       if(p.out&&!p.acted)m.early++
      }
      log('Threat',n,'vs',p.id,'totals',force,defense,'=>',p.out?'out':p.open?'exposed':'safe')
     }
    }
   }
   function players(){
    const [lead,ally]=active()
    if(!lead)return
    if(ally){
     m.actions++;ally.acted=true
     if(policy==='screen'){log('Guard committed to screening')}
     else if(policy==='press'&&foes){
      const a=roll(task[ally.id])+mod(ally,roles[1]),b=roll(resist)+3
      if(a-b>=3)foes--
      log('Press',a,b,'remaining',foes)
     }else {help=true;log('Help')}
    }
    lead.acted=true;m.actions++
    let tn=help?15:18
    if(!hit.has(lead.id)){steps++;return}
    const x=improve(lead,roll(task[lead.id])+mod(lead,roles[0]),tn)
    if(x>=tn)steps++
    log('Escort',lead.id,x,'vs',tn,'progress',steps)
   }
   const first=order==='enemy'||(order==='alternate'&&round%2===0)
   if(first){attack();players()}else{players();attack()}
   if(start===[foes,steps,...people.map(p=>p.out?2:+p.open)].join('/'))m.stalled++
   if(steps===3)m.saved++
  }
  m.rounds=Math.max(m.rounds,round);m.out+=2-active().length
  for(let p of people)assert(p.r>=0&&p.r<=budget)
 }
 m.all=+(m.saved===lanes);m.anyEarly=+(m.early>0)
 assert(m.early<=m.out&&m.out<=2*lanes&&m.saved<=lanes)
 return m
}
const rows=[]
for(let budget of [0,3])for(let swapped of [false,true])for(let policy of ['press','help'])for(let roster of ['balanced','all',0,1,2,3,4,5]){
 let rescue=0,out=0,early=0,saved=0
 for(let i=0;i<N;i++){
  let x=trial(i,{budget,swapped,policy,roster,mode:'split'})
  rescue+=x.all;out+=x.out;early+=x.anyEarly;saved+=x.saved
 }
 rows.push({budget,swapped,policy,roster,full:rescue*100/N,out:out/N,anyEarly:100*early/N,saved:saved/N})
}
assert(rows.every(x=>x.anyEarly===0&&x.out<=6&&x.saved<=3))
assert.equal(trial(0,{mode:'split',enemy:0,policy:'help',budget:0}).saved,3)
writeFileSync('battle.json',JSON.stringify(rows,null,1))
for(const x of rows)if(typeof x.roster==='string')console.log(x.budget,x.swapped,x.policy,x.roster,x.full,x.out)
