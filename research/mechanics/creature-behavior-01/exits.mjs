import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
const N=20000, monsters=['Ironback','Watchman','Hungry House','Emissary']
function die(seed){
 let x=seed>>>0
 return ()=>{do{x=(x+0x9e3779b9)>>>0;var z=x;z=Math.imul(z^(z>>>16),0x21f0aaad);z=Math.imul(z^(z>>>15),0x735a2d97);z=(z^(z>>>15))>>>0}while(z>=4294967280)
 return z%20+1}
}
function trial(k,m,policy,{bank=3,deadline=4,rotate=false,people=6,help=true,cycle=false}={},log){
 const funds=Array(6).fill(bank)
 let remaining=people,previous=-1,lesson=false,braced=-1,links=[true,true],fooled=false,spent=0,first=0,retired=false
 for(let t=1;t<=deadline&&remaining;t++){
  const used=new Set()
  function act(pair,target){
   let i=pair*2
   if(rotate&&!funds[i]&&funds[i+1])i++
   assert(!used.has(i));used.add(i)
   if(help){used.add(i^1);target-=3}
   const d=die(k*100+t*5+pair)
   let raw=d(),v=raw+(i%2?2:5),cost=0
   while(v<target){
    if(raw>=15){raw=d();v+=raw}
    else if(funds[i]&&cost<2){cost++;spent++;funds[i]--;raw=d();v+=Math.max(10,raw)}
    else break
   }
   return v>=target
  }
  // One telegraphed closure. The house chooses the most recently used exit.
  // The emissary switches to a pre-existing second index after losing the first.
  let blocked=m===0?(t-1)%2:m===1?(lesson?-1:1):m===2?(previous<0?0:previous):links.indexOf(true)
  if(m===2&&blocked===braced)blocked=-1
  let order=[0,1],plan=policy
  if(plan==='observe') plan=t===1?'wait':'respond'
  if(plan==='respond')plan=['lure','show','wedge','cut'][m]
  if(blocked>=0){
   if(plan==='push'&&act(2,25))blocked=-1 // open a secondary gap alongside this obstruction
   if(plan==="bypass"&&(!cycle||t%2===1)&&act(2,25)){remaining--} // send one by crane
   if(plan==='lure'&&(m===0||m===3&&!fooled)&&act(2,18)){
    blocked=-1;fooled=true
   }
   if(plan==='show'&&m===1&&act(2,18)){lesson=true;blocked=-1}
   if(plan==='wedge'&&m!==0&&act(2,25)){
    braced=blocked;blocked=-1
   }
   if(plan==='cut'&&m===3&&act(2,25)){links[blocked]=false;blocked=-1}
  }
  if(plan==='sequence'&&blocked>=0){
   if(m===2){
    if(act(2,25)){braced=blocked;blocked=-1}
   }else if(act(2,25))blocked=-1
  }
  if(plan==='sequence'&&m===2&&braced>=0)order=[1-braced,braced]
  for(const j of order){
   if(!remaining)break
   if(j===blocked){continue}
   if(act(j,j===0?18:25)){remaining--;previous=j}
   
  }
  if(t===1)first=people-remaining
  if(!remaining)retired=t
  log?.push({t,plan,blocked,braced,previous,remaining,spent})
 }
 assert(funds.every(x=>x>=0)&&spent+funds.reduce((a,b)=>a+b)===6*bank)
 return {win:+!remaining,saved:people-remaining,spent,late:+(retired===deadline),recovery:+(!remaining&&first<2),lesson:+lesson,cut:+!links.some(Boolean)}
}
const rows=[]
for(const [setting,opts] of Object.entries({normal:{},cycle:{cycle:true},low:{bank:1},rotate:{rotate:true},short:{deadline:3},nohelp:{help:false}})){
 for(const [m,name] of monsters.entries())for(const policy of ['wait','push','bypass','lure','show','wedge','cut','observe','respond','sequence']){
  const sum={}
  for(let k=1;k<=N;k++){
   const r=trial(k,m,policy,opts)
   for(const field in r)sum[field]=(sum[field]||0)+r[field]
  }
  rows.push({setting,name,policy,...Object.fromEntries(Object.entries(sum).map(([x,y])=>[x,y/N]))})
 }
}
const cols=Object.keys(rows[0])
writeFileSync('exits.csv',[cols,...rows.map(r=>Object.values(r))].map(r=>r.join(',')).join('\n')+'\n')
assert.equal(rows.length,240)
for(const r of rows){
 assert(r.saved<=6&&r.saved>=6*r.win-1e-8&&r.recovery<=r.win)
 if(r.policy==='wait')assert.equal(r.win,0)
 if(r.name!=='Watchman')assert.equal(r.lesson,0)
 if(r.name!=='Emissary')assert.equal(r.cut,0)
 if(r.setting==='cycle'&&r.policy!=='bypass')assert.equal(r.win,rows.find(x=>x.setting==='normal'&&x.name===r.name&&x.policy===r.policy).win)
}
