// Research-only antagonist decision probes, not gameplay or a new numerical mechanic.
import {readFileSync} from 'node:fs';
function check(x,m){if(!x)throw Error(m)}

function observe(view,observation){check(observation&&typeof observation.event==="string"&&typeof observation.source==="string"&&["observed","reported"].includes(observation.kind),"invalid evidence");check(["success","failure","offer","danger","opportunity","unknown"].includes(observation.result),"invalid result");let v={event:observation.event,source:observation.source,kind:observation.kind,result:observation.result,actionId:observation.actionId??null};return {...view,evidence:[...view.evidence.filter(e=>e.event!==v.event||e.source!==v.source),v]}}

function choose(view,policy){
 const modes=["pattern","instinctive","adaptive","experienced","strategic","coordinated","patient"];check(modes.includes(policy),"unknown policy");
 check(Number.isInteger(view.ownResolve)&&view.ownResolve>=0,"invalid pool");
 if(view.agency==="nonagent"||view.agency==="unknown"){if(policy!=="pattern")return {intent:null,reason:"no established discretionary agency",spend:"never"}}
 if(policy==="pattern"){const p=view.options.find(o=>o.pattern===true&&o.knownAccess==="available");return {intent:p?.id??null,reason:p?"established pattern; actual conditions still checked by resolver":"no known executable pattern",spend:"never"}}
 if(view.agency==="instinctive"&&!["instinctive","adaptive"].includes(policy))return {intent:null,reason:"policy not supported by established agency",spend:"never"};
 if(policy==="coordinated"&&view.agency!=="coordinated")return {intent:null,reason:"coordinated agency not established",spend:"never"};
 const opts=view.options.filter(o=>o.knownAccess!=="blocked"&&(!o.cooperation||view.communicationKnown));
 if(!opts.length)return {intent:null,reason:"no known supported option",spend:"never"};
 const weights={instinctive:[3,0,3,0,0,0],adaptive:[3,0,2,1,0,3],experienced:[3,1,3,1,2,2],strategic:[2,3,3,3,2,2],coordinated:[2,2,3,2,2,2],patient:[1,4,3,2,3,2]}[policy];
 let best=null;
 for(const o of opts){const fail=view.evidence.filter(e=>e.kind==="observed"&&e.result==="failure"&&e.actionId===o.id).length;
 const [im,future,risk,info,cost,learn]=weights;
 const score=im*o.immediate+future*o.future-risk*o.risk+info*o.information-cost*o.cost-learn*Math.min(2,fail);
 if(!best||score>best.score||(score===best.score&&o.id<best.intent))best={intent:o.id,score,reason:"actor-visible estimates; observed failures="+fail,spend:view.ownResolve>0&&view.eligible&&o.stakes==="high"&&["experienced","strategic","coordinated","patient"].includes(policy)?"request-if-legal":"save"};
 }
 return best;
}

function project(actor,options,evidence=[],communicationKnown=false){
 return {id:actor.id,agency:actor.agency,ownResolve:actor.resolveDefault,eligible:actor.resolveDefault>0,communicationKnown,evidence:evidence.map(e=>({event:e.event,source:e.source,kind:e.kind,result:e.result,actionId:e.actionId??null})),options:options.map(o=>({id:o.id,knownAccess:o.knownAccess,immediate:o.immediate,future:o.future,risk:o.risk,information:o.information,cost:o.cost,stakes:o.stakes,pattern:!!o.pattern,cooperation:!!o.cooperation}))}
}

function option(id,immediate,future,risk,information,cost,extra={}){return {id,immediate,future,risk,information,cost,knownAccess:"available",stakes:"ordinary",...extra}}

function casesFor(actor){
 const a=actor.actions[0];const id=a?"act:"+a.name:"pattern";
 const pattern=["unknown","nonagent"].includes(actor.agency);
 return [
 {name:"routine",options:[option(id,4,1,0,0,0,{pattern}),option("wait",0,2,0,0,0)]},
 {name:"danger",options:[option(id,4,1,5,0,1,{pattern,stakes:"high"}),option("withdraw",1,3,0,0,0)]},
 {name:"future-opportunity",options:[option(id,5,0,1,0,1,{pattern,stakes:"high"}),option("prepare",1,5,0,2,1),option("wait",0,4,0,0,0)]},
 {name:"incomplete-evidence",options:[option(id,4,0,2,0,1,{pattern,knownAccess:"unknown",stakes:"high"}),option("observe",1,2,0,5,0)]},
 {name:"known-block",options:[option(id,5,5,0,0,0,{pattern,knownAccess:"blocked",stakes:"high"}),option("wait",0,1,0,0,0)]},
 {name:"cooperation",communicationKnown:true,options:[option(id,3,0,3,0,1,{pattern}),option("coordinate",3,4,0,2,1,{cooperation:true}),option("withdraw",1,2,0,0,0)]},
 {name:"no-communication",communicationKnown:false,options:[option(id,3,0,3,0,1,{pattern}),option("coordinate",5,5,0,2,1,{cooperation:true}),option("withdraw",1,2,0,0,0)]}
 ];
}

function run(c){
 let n=0,checks=0,summary={},policyCounts={},selected={},profiles=new Set(),changes=0;
 const yes=(v,m)=>{check(v,m);checks++};
 const valid=a=>a.agency==="deliberate"?["instinctive","adaptive","experienced","strategic","patient"]:a.agency==="coordinated"?["adaptive","experienced","strategic","coordinated","patient"]:a.agency==="instinctive"?["instinctive","adaptive"]:["pattern"];
 for(const a of c.profiles){profiles.add(a.id);for(const s of casesFor(a))for(const p of valid(a)){
   const v=project(a,s.options,[],s.communicationKnown??false);const snapshot=JSON.stringify(v);const d=choose(v,p);n++;policyCounts[p]=(policyCounts[p]||0)+1;
   yes(JSON.stringify(v)===snapshot,"policy mutated state");
   const o=v.options.find(x=>x.id===d.intent);yes(d.intent===null||!!o,"invented option");
   yes(!o||o.knownAccess!=="blocked","selected known blocked");
   yes(!o||!o.cooperation||v.communicationKnown,"coordination without communication");
   yes(a.resolveDefault>0||d.spend!=="request-if-legal","ineligible request");
   yes(JSON.stringify(d)===JSON.stringify(choose(v,p)),"nondeterministic");
   const key=s.name+":"+p;summary[key]??={count:0,decisions:{}};summary[key].count++;summary[key].decisions[d.intent?.startsWith("act:")?"profile-action":d.intent??"none"]=(summary[key].decisions[d.intent?.startsWith("act:")?"profile-action":d.intent??"none"]||0)+1;
   selected[d.intent?.startsWith("act:")?"profile-action":d.intent??"none"]=(selected[d.intent?.startsWith("act:")?"profile-action":d.intent??"none"]||0)+1;
   if(s.name==="incomplete-evidence"&&a.actions.length&&p!=="pattern"){
     let v2=observe(v,{event:"e1",source:a.id,kind:"observed",result:"failure",actionId:s.options[0].id,hiddenCause:"secret"});
     v2=observe(v2,{event:"e2",source:a.id,kind:"observed",result:"failure",actionId:s.options[0].id});
     yes(!JSON.stringify(v2).includes("secret"),"hidden cause leaked");yes(v2.evidence.length===2,"evidence lost");yes(v.evidence.length===0,"prior view mutated");
     const d2=choose(v2,p);if(d2.intent!==d.intent)changes++;
   }
 }}
 const actor=c.profiles.find(a=>a.id==="CR-003");
 const input=[option("advance",5,0,1,0,1,{stakes:"high"}),option("prepare",1,5,0,2,1)];
 const va=project(actor,input);
 yes(choose(va,"instinctive").intent==="advance","immediate example");yes(choose(va,"patient").intent==="prepare","patient example");
 const hiddenA=project(actor,input.map(o=>({...o,actualAccess:false,privatePool:8})));const hiddenB=project(actor,input.map(o=>({...o,actualAccess:true,privatePool:1})));yes(JSON.stringify(hiddenA)===JSON.stringify(hiddenB),"hidden-state projection failure");yes(JSON.stringify(choose(hiddenA,"strategic"))===JSON.stringify(choose(hiddenB,"strategic")),"hidden-state sensitivity");
 const noagent=c.profiles.find(a=>a.agency==="nonagent");yes(choose(project(noagent,input),"strategic").intent===null,"nonagent discretionary decision");
 const replay=observe(va,{event:"repeat",source:"witness",kind:"reported",result:"failure",actionId:"advance"});const replay2=observe(replay,{event:"repeat",source:"witness",kind:"reported",result:"failure",actionId:"advance"});yes(replay2.evidence.length===1,"duplicate evidence");
 return {profiles:profiles.size,decisionProbes:n,checks,policyCounts,selected,feedbackChoiceChanges:changes,summary,encountersResolved:0}
}
export {observe,choose,project,run};
const catalog=JSON.parse(readFileSync(new URL('./catalog.json',import.meta.url),'utf8'));
console.log(JSON.stringify(run(catalog),null,2));
