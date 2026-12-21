import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
const seed=291227,N=3000
function random(k){
 let x=(k+seed)>>>0
 return n=>{for(;;){x=(x+0x9e3779b9)>>>0;let t=x;t=Math.imul(t^(t>>>16),0x21f0aaad);t=Math.imul(t^(t>>>15),0x735a2d97);t=(t^(t>>>15))>>>0
 if(t<4294967296-4294967296%n)return t%n}}
}
function dice(k){const r=random(k);return ()=>1+r(20)}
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
// Matched 50-session mixed parties. All six have different primary domains.
const labels=['extreme','broad','novice','hoard','reserve','moderate']
const configs={
 flat:{}, rising:{mode:'rising'}, techniques:{mode:'tech'}, static:{mode:'none'},
 rich:{award:2}, lean:{award:1}, winOnly:{win:true},rotate:{rotate:true},
 healthy:{hurt:false}, untreated:{adapt:false}, noGear:{gear:false},
 split:{p:.25}, aligned:{p:.9}, modest:{peak:5}, equal:{peak:4}, allBroad:{all:true,peak:4}, allExtreme:{all:true,uniform:9}, choice:{choice:true},handoff:{choice:true,rotate:true},buffer:{buffer:2},one:{buffer:1},three:{buffer:3},choiceBuffer:{choice:true,buffer:2},
 risingModest:{mode:'rising',peak:5},techModest:{mode:'tech',peak:5},
 protected:{cheap:true},firstOne:{cheap:true,buffer:1},firstTwo:{cheap:true,buffer:2},firstRising:{cheap:true,buffer:1,mode:'rising'}
}
function party({mode='flat',award,win,rotate,hurt=true,adapt=true,gear=true,p=.6,peak=9,all,cheap,uniform,choice,buffer=0},k){
 const r=random(k*10000), seats=labels.map((name,i)=>{
 const hi=uniform??(i===0?peak:i===5&&!all?5:4)
 const skills=labels.map((_,j)=>j===i?hi:hi===9?1:hi===5&&j===(i+5)%6?1:2)
 assert.equal(skills.reduce((a,b)=>a+b),14)
 return {skills,i,bank:3,paid:0,bought:0,earned:0,rank:0,leads:0,early:0,late:0,ok:0,
 empty:0,streak:0,trap:0,free:0,block:0,kit:false,adapted:false,seen:0,used:0,practice:0}
 })
 let objectives=0,combat=0,complete=0,quiet=0
 for(let s=0;s<50;s++){
 const combatScene=s%2===1
 if(!combatScene)for(const a of seats){a.seen=a.used=a.practice=a.turns=0}
 // Shared instruction access and discovery conditions. Per-seat prereqs still apply.
 const mentor=r(5)>0, discovery=r(2), shared=r(6), start=r(6)
 function bonus(a,j,tag,tool){
 return a.skills[j]+(j===a.i?(mode==='tech'?2*Number(tag<a.rank):a.rank):0)+Number(a.kit&&tool)
 }
 function act(a,j,tag,tool,tn,d,personal){
 const m=bonus(a,j,tag,tool)
 const cap=all?2:[2,2,1,0,2,2][a.i]
 const keep=!all&&a.i===4?1:0
 const o=roll(d,m,tn,Math.max(0,a.bank-keep),cap,false)
 a.paid+=o.paid;a.bank-=o.paid;a.used+=+o.ok
 if(j===a.i)a.practice++
 if(personal){
 a.ok+=+o.ok;a.early+=+(s<10&&o.ok);a.late+=+(s>=40&&o.ok)
 a.free+=+(s>=40&&o.ok&&!o.paid)
 }
 return o.ok
 }
 let won=true
 for(const a of seats){
 const primary=r(100)<100*p,other=(a.i+1+r(5))%6,tag=r(6),tool=r(2),tn=r(5)?18:25
 const twoHands=r(3)===0
 let j=primary?a.i:other
 // Permanent right arm loss in session 21. Viable one-handed alternative in another domain.
 if(hurt&&s>=20&&twoHands&&!a.adapted&&primary){j=other;a.block++}
 const ok=act(a,j,tag,tool,tn,dice(k*10000+1000+s*10+a.i),true)
 a.seen+=+ok
 if(combatScene&&!ok)won=false
 if(gear&&discovery&&ok&&tool)a.kit=true
 }
 const tag=r(6),tool=r(2),tn=r(5)?18:25
 const alt=choice?(shared+1+random(k*10000+2000+s)(5))%6:shared
 const domain=a=>bonus(a,shared,tag,tool)>=bonus(a,alt,tag,tool)?shared:alt
 let lead=seats[start]
 for(let t=1;t<6;t++){
 const b=seats[(start+t)%6]
 const score=a=>bonus(a,domain(a),tag,tool)-(rotate&&a.leads>Math.floor(s/6)?50:0)
 if(score(b)>score(lead))lead=b
 }
 lead.leads++;lead.turns++
 const ok=act(lead,domain(lead),tag,tool,tn,dice(k*10000+1000+s*10+6),false)
 objectives+=+ok
 if(combatScene){combat+=+ok;complete+=+(ok&&won)}
 if(!combatScene)continue
 // Each pair has one distinct consequential case, with a possible second discovery.
 const extra=r(2)
 for(const a of seats){
 quiet+=+(a.turns===0)
 const grant=win&&!a.seen?0:(award??(1+extra))
 a.bank+=grant;a.earned+=grant
 if(hurt&&adapt&&s>=20&&a.block&&mentor)a.adapted=true
 const cost=cheap&&a.rank===0?1:mode==='rising'?3+a.rank:3
 if(mode!=='none'&&mentor&&a.practice&&a.bank>=cost+Math.max(buffer,!all&&a.i===4?1:0)&&
 (mode!=='tech'||a.rank<6)){
 a.rank++;a.bank-=cost;a.bought+=cost
 }
 a.streak=a.bank<2?a.streak+1:0;a.trap=Math.max(a.trap,a.streak)
 a.empty+=+(a.bank===0)
 assert(a.bank>=0&&a.bank===3+a.earned-a.paid-a.bought)
 }
 }
 return {objectives,combat,complete,quiet,seats}
}
const sum=v=>v.reduce((a,b)=>a+b,0)
const avg=v=>sum(v)/v.length
function dist(v){
 v.sort((a,b)=>a-b)
 return [avg(v),... [.1,.5,.9].map(q=>v[Math.floor(q*N)])]
}
const out={},baseline=[]
for(const [name,c] of Object.entries(configs)){
 const trials=Array.from({length:N},(_,k)=>party(c,k))
 const team={}
 for(const f of ['objectives','combat','complete','quiet'])team[f]=dist(trials.map(t=>t[f]))
 const seats=labels.map((label,i)=>{
 const a=trials.map(t=>t.seats[i]),row={label}
 for(const f of ['ok','early','late','free','rank','bank','paid','bought','earned','leads','empty','block','kit','adapted'])row[f]=dist(a.map(x=>+x[f]))
 row.drought=avg(a.map(x=>+(x.trap>=3)))
 return row
 })
 const diff=trials.map((t,k)=>{
 if(name==='flat')baseline[k]=t.complete
 return t.complete-baseline[k]})
 const mean=avg(diff),half=1.96*Math.sqrt(avg(diff.map(d=>(d-mean)**2))/(N-1))
 out[name]={team,seats,pairedComplete:[mean,half]}
}
writeFileSync('results.json',JSON.stringify({N,seed,labels,configs,out},(k,v)=>typeof v==='number'?+v.toFixed(6):v,2)+'\n')
