// Reciprocal action-pair stress fixture, see STRESS-PROTOCOL.md.
import {resolveAction} from './runner.mjs';
function requireThat(v,m){if(!v)throw Error(m)}

function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}

function random(seed){let s=seed>>>0;return ()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}

function actionDice(seed,exchange,actor,intent){return (channel,i)=>1+Math.floor(random(hash(JSON.stringify([seed,exchange,actor,intent,channel,i])))()*20)}

function stress(seed,variant,budgets,target,order){
 let pc={id:"pc",pool:budgets[0],eligible:true},npc={id:"courier",pool:budgets[1],eligible:true},result={pcWin:0,npcWin:0,neither:0,pcPaid:0,npcPaid:0,pcCounter:0,npcCounter:0,rolls:0,actions:0};
 for(let a of order==="PC-first"?[pc,npc]:[npc,pc]){
   let isPC=a===pc,b=isPC?npc:pc;let v=resolveAction({rating:isPC?5:3,target,dice:actionDice(seed,0,a.id,isPC?"secure":"seize"),actor:a,counter:b,variant});
   result.actions++;result.rolls+=v.rolls;result[isPC?"pcPaid":"npcPaid"]+=v.paid;result[isPC?"npcCounter":"pcCounter"]+=v.canceled;
   requireThat(variant!=="A"||v.canceled===0,"A");requireThat(variant!=="B"||v.canceled<=1,"B");requireThat(a.pool>=0&&b.pool>=0,"negative");
   if(v.success){result[isPC?"pcWin":"npcWin"]=1;break}
 }
 result.neither=1-result.pcWin-result.npcWin;
 requireThat(result.neither>=0&&pc.pool===budgets[0]-result.pcPaid-result.pcCounter&&npc.pool===budgets[1]-result.npcPaid-result.npcCounter,"conservation");
 return {...result,pcRemaining:pc.pool,npcRemaining:npc.pool}
}

function runStress(n=500){
 const cells=[];
 for(const variant of ["A","B","C"])for(const budgets of [[1,3],[2,2],[3,1]])for(const target of [18,25])for(const order of ["PC-first","courier-first"]){
 let sums={};for(let i=0;i<n;i++){let a=stress(1927+i,variant,budgets,target,order);for(const [k,v] of Object.entries(a))sums[k]=(sums[k]||0)+v}
 requireThat(sums.pcWin+sums.npcWin+sums.neither===n,"outcome total");
 cells.push({variant,budgets,target,order,n,sums,means:Object.fromEntries(Object.entries(sums).map(([k,v])=>[k,+(v/n).toFixed(5)]))})
 }
 requireThat(JSON.stringify(stress(1927,"B",[2,2],25,"PC-first"))===JSON.stringify(stress(1927,"B",[2,2],25,"PC-first")),"replay");
 return {histories:cells.length*n,nPerCell:n,cells}
}
console.log(JSON.stringify(runStress(500),null,2));
