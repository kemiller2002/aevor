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
function trial(i,{mode='pairs',order='enemy',policy='screen',budget=3,aim='focus',bonus=2,lanes=3,enemy=4},trace=null){
 const m={saved:0,out:0,early:0,gm:0,pc:0,calls:0,actions:0,spent:0,rounds:0,all:0,anyEarly:0,stalled:0,initial:0}
 for(let l=0;l<lanes;l++){
  const log=trace&&l===0?(...s)=>trace.push(s.join(' ')):()=>{}
  const people=[0,1].map(id=>({id,out:false,open:false,r:budget,acted:false}))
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
   const start=[foes,steps,...people.map(p=>p.out?2:+p.open)].join('/')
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
      const raw=roll(def[p.id])+5
      const defense=p.open?improve(p,raw,force-2):raw
      if(force-defense>=3){
       strike(p)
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
      const a=roll(task[ally.id])+5,b=roll(resist)+3
      if(a-b>=3)foes--
      log('Press',a,b,'remaining',foes)
     }else {help=true;log('Help')}
    }
    lead.acted=true;m.actions++
    let tn=help?15:18
    const x=improve(lead,roll(task[lead.id])+5,tn)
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
let data=[]
function run(opts){
 const totals={}
 for(let i=0;i<N;i++)for(let [k,v] of Object.entries(trial(i,opts)))totals[k]=(totals[k]||0)+v
 let row={...opts,...Object.fromEntries(Object.entries(totals).map(([k,v])=>[k,+(v/N).toFixed(4)]))}
 data.push(row);return row
}
for(let order of ['enemy','players','alternate'])for(let budget of [3,0])for(let policy of ['screen','press','help'])for(let aim of ['focus','spread'])for(let mode of ['single','pairs','four','split'])run({mode,order,budget,policy,aim,bonus:2,lanes:3,enemy:4})
for(let lanes of [1,6])for(let mode of ['single','pairs','four','split'])run({mode,order:'enemy',budget:3,policy:'screen',aim:'focus',bonus:2,lanes,enemy:4})
for(let bonus of [0,1,3])for(let mode of ['pairs','four','split'])run({mode,order:'enemy',budget:3,policy:'screen',aim:'focus',bonus,lanes:3,enemy:4})
assert.deepEqual(trial(12,{mode:'single',enemy:1}),trial(12,{mode:'pairs',enemy:1}))
assert.equal(trial(1,{enemy:0}).gm,0)
assert.equal(trial(1,{order:'players'}).early,0)
writeFileSync('results.json',JSON.stringify({N,seed,data},null,1))
let traces=[]
for(let mode of ['single','pairs','four','split']){
 let trace=[];trial(0,{mode},trace);traces.push(mode+' / trial 0 / first exit\n'+trace.join('\n'))
}
writeFileSync('trace.txt',traces.join('\n\n')+'\n')
console.log(data.length,N)
