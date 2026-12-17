// Research card effect contract 0.2; scenario authority required. No production dependency.
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
function assert(x,m){if(!x)throw Error(m)}

function clone(x){return JSON.parse(JSON.stringify(x))}

function state(c){return {world:{draw:c.world.map(x=>x.id),discard:[],active:null,cycle:0},agency:{draw:c.agency.map(x=>x.id),discard:[],cycle:0},actors:{p:{hand:[],resolve:3},q:{hand:[],resolve:2}},action:{id:"act1",actor:"p",window:"planning",legal:true,final:false,modifier:5,total:13,target:18,raw:8,naturalRolls:0,paidAttempts:0,paidDice:0,distraction:2,used:[],worldUsed:false,injury:{target:"p",severity:"serious",incidental:true},failedManeuver:true,forcedMovement:true,panic:true,interruption:true,threatDelay:0,positions:{p:"exposed",q:"nearby"},assists:[],answers:[],opportunities:[],substitutions:[]},facts:{established:{},developments:[]},rewarded:[],boundary:false,events:[]}}

function verify(s,c){
 const w=[...s.world.draw,...s.world.discard,...(s.world.active?[s.world.active]:[])],a=[...s.agency.draw,...s.agency.discard,...Object.values(s.actors).flatMap(p=>p.hand)];
 for(const [ids,deck] of [[w,c.world],[a,c.agency]])assert(ids.length===deck.length&&new Set(ids).size===deck.length&&ids.every(i=>deck.some(k=>k.id===i)),"deck conservation");
 assert(Object.values(s.actors).every(p=>p.hand.length<=3&&Number.isInteger(p.resolve)&&p.resolve>=0),"invalid actor resource");
 assert(new Set(s.action.used).size===s.action.used.length,"duplicate actor play");
 assert(new Set(s.rewarded).size===s.rewarded.length,"duplicate reward");
 return true
}

function transaction(s,c,fn){let t=clone(s);fn(t);verify(t,c);return t}

function draw(s,deck){let p=s[deck];if(!p.draw.length&&p.discard.length){p.draw=p.discard.slice().reverse();p.discard=[];p.cycle++;s.events.push({type:"recycle",deck,cycle:p.cycle,method:"reverse deterministic test order; replace with seeded shuffle in runner"})}return p.draw.shift()??null}

function grant(s,c,holder,id){return transaction(s,c,t=>{assert(t.actors[holder]&&t.actors[holder].hand.length<3,"grant fixture");let i=t.agency.draw.indexOf(id);assert(i>=0,"fixture card unavailable");t.agency.draw.splice(i,1);t.actors[holder].hand.push(id)})}

function applyAgency(s,c,{holder,cardId,authorization,payload={}}){
 return transaction(s,c,t=>{
 const a=t.action,k=c.agency.find(x=>x.id===cardId),p=t.actors[holder];
 assert(k&&p&&p.hand.includes(cardId),"not held");assert(!a.final&&a.legal&&a.window===k.window,"timing or feasibility");assert(!a.used.includes(holder),"one card per holder/action");
 assert(authorization?.actionId===a.id&&authorization.cardId===cardId&&authorization.holder===holder&&authorization.gate===k.gate&&authorization.allowed===true,"missing scoped scenario authorization");
 assert(k.target==="self-or-ally"||(k.target==="self"?holder===a.actor:holder!==a.actor),"target mismatch");
 const target=payload.target??a.actor;assert(t.actors[target],"unknown target");
 if(k.target==="self")assert(target===holder,"self target mismatch");
 if(k.target==="ally")assert(target===a.actor&&target!==holder,"ally target mismatch");
 if(k.target==="self-or-ally")assert(target===a.actor||target===holder,"target mismatch");
 const str=(v)=>typeof v==="string"&&v.trim().length>0;
 switch(k.operation){
 case "addTotal":assert(a.total<a.target,"not failed");if(k.id==="A1")assert(a.paidAttempts===0,"post-paid window not authorized");else assert(a.paidDice>0,"no actual paid die");a.total+=k.value;break;
 case "reroll":assert(a.raw!==null&&a.naturalRolls===0&&a.paidAttempts===0&&Number.isInteger(payload.die)&&payload.die>=1&&payload.die<=20,"initial reroll invalid");a.total+=payload.die-a.raw;a.raw=payload.die;break;
 case "addModifier":assert(a.naturalRolls===0&&a.paidAttempts===0,"roll already extended");a.modifier+=k.value;break;
 case "removeDistraction":assert(a.distraction>0,"no distraction");a.modifier+=a.distraction;a.distraction=0;break;
 case "answer":assert(str(payload.answer)&&payload.visibility==="actor-accessible","answer not authorized for actor");a.answers.push({holder,cardId,answer:payload.answer});break;
 case "reduceInjury":{assert(a.injury?.target===holder,"wrong injury");const v=["none","minor","serious","grievous"],i=v.indexOf(a.injury.severity);assert(i>0,"no reducible injury");a.injury.severity=v[i-1];break;}
 case "avoidIncidental":assert(a.failedManeuver&&a.injury?.incidental&&a.injury.target===holder,"no incidental injury");a.injury.severity="none";break;
 case "position":assert(str(payload.position),"no specified reachable position");a.positions[holder]=payload.position;break;
 case "preventMovement":assert(a.forcedMovement,"no forced movement");a.forcedMovement=false;break;
 case "assist":assert(str(payload.intervention),"no specified intervention");a.assists.push({holder,target,intervention:payload.intervention});break;
 case "redirectInjury":assert(a.injury?.target===a.actor&&a.injury.severity!=="none"&&payload.willing===true,"no redirect");a.injury.target=holder;break;
 case "opportunity":case "revealRoute":assert(str(payload.opportunity),"no supported opportunity");a.opportunities.push({holder,kind:k.operation,value:payload.opportunity});break;
 case "establish":assert(str(payload.key)&&str(payload.value)&&payload.compatible===true&&payload.ordinary===true&&!Object.hasOwn(t.facts.established,payload.key),"contradiction or nonordinary establishment");t.facts.established[payload.key]=payload.value;break;
 case "invoke":assert(str(payload.obligation)&&Object.hasOwn(t.facts.established,payload.obligation),"no established obligation");a.opportunities.push({holder,kind:"invoke",value:payload.obligation});break;
 case "preventInterruption":assert(a.interruption,"no interruption");a.interruption=false;break;
 case "reducePanic":assert(a.panic,"no panic");a.panic=false;break;
 case "substitute":assert(str(payload.tool)&&payload.nonessential===true,"essential or unspecified tool");a.substitutions.push(payload.tool);break;
 case "delay":assert(Number.isInteger(payload.interventions)&&payload.interventions===1&&a.threatDelay===0,"unbounded or repeated delay");a.threatDelay=1;break;
 default:throw Error("unknown operation");
 }
 p.hand.splice(p.hand.indexOf(cardId),1);t.agency.discard.push(cardId);a.used.push(holder);t.events.push({type:"agency",actionId:a.id,holder,cardId,operation:k.operation});
 })
}

function worldDraw(s,c,{purpose,authorization=null,payload=null}){
 return transaction(s,c,t=>{
 assert(["Encounter","Resonance","Legacy"].includes(purpose),"unknown draw purpose");
 if(purpose==="Legacy")assert(t.boundary,"not section boundary");
 if(purpose==="Encounter"&&t.world.active){t.world.discard.push(t.world.active);t.world.active=null}
 t.events.push({type:"declare-world-purpose",purpose});const id=draw(t,"world");if(!id){t.events.push({type:"world-empty",purpose});return}
 const k=c.world.find(x=>x.id===id);
 if(purpose==="Encounter"){t.world.active=id;t.events.push({type:"world-active",id});return}
 const op=purpose==="Resonance"?k.resonanceOperation:k.legacyOperation;
 if(op==="noDevelopment"){t.events.push({type:"world-no-development",id,purpose})}
 else if(authorization?.allowed===true&&authorization.purpose===purpose&&authorization.cardId===id&&authorization.operation===op&&payload?.compatible===true&&typeof payload.key==="string"&&payload.key.length&&typeof payload.value==="string"&&payload.value.length&&["gm-only","actor-accessible"].includes(payload.visibility)&&!Object.hasOwn(t.facts.established,payload.key)&&!t.facts.developments.some(v=>v.key===payload.key)){
 t.facts.developments.push({id,purpose,operation:op,key:payload.key,value:payload.value,visibility:payload.visibility});t.events.push({type:"world-development",id,purpose,operation:op});
 }else t.events.push({type:"world-ineligible",id,purpose});
 t.world.discard.push(id)
 })
}

function encounterBonus(s,c,{authorization,greaterConsequenceAccepted=false}){
 return transaction(s,c,t=>{let a=t.action,k=c.world.find(x=>x.id===t.world.active);
 assert(k&&a.legal&&!a.final&&a.window==="pre-roll"&&!a.worldUsed,"world modifier timing");
 assert(authorization?.allowed===true&&authorization.actionId===a.id&&authorization.cardId===k.id&&authorization.gate===k.encounterGate,"world eligibility");
 if(k.id==="W18")assert(greaterConsequenceAccepted,"risk not accepted");
 a.modifier+=k.bonus;a.worldUsed=true;t.events.push({type:"world-modifier",id:k.id,actionId:a.id,bonus:k.bonus,greaterConsequenceAccepted:k.id==="W18"});
 })
}

function award(s,c,{holder,objectiveId,tags,meaningful,success,discardId}){
 return transaction(s,c,t=>{
 const k=c.world.find(x=>x.id===t.world.active),p=t.actors[holder];
 assert(p&&holder===t.action.actor&&t.action.final&&t.action.legal&&success===true&&meaningful===true&&typeof objectiveId==="string"&&objectiveId.length&&k&&tags.some(tag=>k.reward.includes(tag))&&!t.rewarded.includes(objectiveId),"ineligible reward");
 t.rewarded.push(objectiveId);const id=draw(t,"agency");if(!id){t.events.push({type:"reward-empty",objectiveId});return}
 p.hand.push(id);if(p.hand.length>3){assert(p.hand.includes(discardId),"overflow requires chosen discard");p.hand.splice(p.hand.indexOf(discardId),1);t.agency.discard.push(discardId)}
 t.events.push({type:"reward",holder,objectiveId,cardId:id})
 })
}

function trade(s,c,{a,b,fromA,fromB}){
 return transaction(s,c,t=>{
 assert(t.boundary&&a!==b&&t.actors[a]&&t.actors[b]&&t.actors[a].hand.includes(fromA)&&t.actors[b].hand.includes(fromB),"invalid section trade");
 t.actors[a].hand=t.actors[a].hand.map(x=>x===fromA?fromB:x);t.actors[b].hand=t.actors[b].hand.map(x=>x===fromB?fromA:x);t.events.push({type:"trade",a,b,fromA,fromB})
 })
}

function atTop(s,id){s.world.draw=[id,...s.world.draw.filter(x=>x!==id)];return s}

function test(c){
 let count=0,coverage={agency:0,worldEncounter:0,worldResonance:0,worldLegacy:0},rejected=0;const yes=(v,m)=>{assert(v,m);count++};
 function reject(s,fn,m){let old=JSON.stringify(s),failed=false;try{fn()}catch{failed=true}yes(failed,m);yes(JSON.stringify(s)===old,"rejected operation mutated source");rejected++}
 for(const k of c.agency){
  let holder=k.target==="ally"?"q":"p",s=grant(state(c),c,holder,k.id);s.action.window=k.window;if(k.id==="A5"){s.action.paidAttempts=1;s.action.paidDice=1}if(k.id==="A24")s.facts.established.debt="existing obligation";
  const payload={target:"p",die:17,answer:"fixture-authorized evidence",visibility:"actor-accessible",position:"reachable alcove",intervention:"specific supported assistance",willing:true,opportunity:"existing route or opening",key:"ordinary-"+k.id,value:"compatible ordinary fact",ordinary:true,compatible:true,obligation:"debt",tool:"ordinary substitute",nonessential:true,interventions:1};
  const authorization={allowed:true,actionId:s.action.id,cardId:k.id,holder,gate:k.gate};
  const args={holder,cardId:k.id,authorization,payload};let v=applyAgency(s,c,args);
  yes(!v.actors[holder].hand.includes(k.id)&&v.agency.discard.includes(k.id)&&v.action.used.includes(holder),"play conservation "+k.id);
  yes(v.actors.p.resolve===s.actors.p.resolve&&v.actors.q.resolve===s.actors.q.resolve,"card created resolve");
  const a=v.action,b=s.action;let changed=false;
  switch(k.operation){
   case "addTotal":changed=a.total===b.total+k.value;break;case "reroll":changed=a.raw===17&&a.total===22;break;case "addModifier":changed=a.modifier===b.modifier+k.value;break;case "removeDistraction":changed=a.distraction===0&&a.modifier===7;break;
   case "answer":changed=a.answers.length===1;break;case "reduceInjury":changed=a.injury.severity==="minor";break;case "avoidIncidental":changed=a.injury.severity==="none"&&a.failedManeuver;break;case "position":changed=a.positions[holder]==="reachable alcove";break;
   case "preventMovement":changed=!a.forcedMovement;break;case "assist":changed=a.assists.length===1;break;case "redirectInjury":changed=a.injury.target===holder;break;case "opportunity":case "revealRoute":case "invoke":changed=a.opportunities.length===1;break;
   case "establish":changed=v.facts.established[payload.key]===payload.value;break;case "preventInterruption":changed=!a.interruption;break;case "reducePanic":changed=!a.panic;break;case "substitute":changed=a.substitutions.length===1;break;case "delay":changed=a.threatDelay===1;break;
  }
  yes(changed,"effect "+k.id);coverage.agency++;
  reject(s,()=>applyAgency(s,c,{...args,authorization:{...authorization,allowed:false}}),"unauthorized "+k.id);
  let f=clone(s);f.action.final=true;reject(f,()=>applyAgency(f,c,args),"late "+k.id);
  f=clone(s);f.action.legal=false;reject(f,()=>applyAgency(f,c,args),"impossible "+k.id);
  f=clone(s);f.action.window="wrong";reject(f,()=>applyAgency(f,c,args),"wrong window "+k.id);
  reject(v,()=>applyAgency(v,c,args),"replayed "+k.id);
 }
 for(const k of c.world){
  let s=worldDraw(atTop(state(c),k.id),c,{purpose:"Encounter"});s.action.window="pre-roll";
  let authorization={allowed:true,actionId:s.action.id,cardId:k.id,gate:k.encounterGate};
  let v=encounterBonus(s,c,{authorization,greaterConsequenceAccepted:true});
  yes(v.action.modifier===5+k.bonus&&v.world.active===k.id,"World modifier");coverage.worldEncounter++;
  reject(s,()=>encounterBonus(s,c,{authorization:{...authorization,allowed:false},greaterConsequenceAccepted:true}),"ineligible World modifier");
  reject(v,()=>encounterBonus(v,c,{authorization,greaterConsequenceAccepted:true}),"duplicate modifier");
  for(const purpose of ["Resonance","Legacy"]){
    let t=state(c);let active=c.world.find(x=>x.id!==k.id).id;t=worldDraw(atTop(t,active),c,{purpose:"Encounter"});atTop(t,k.id);t.boundary=purpose==="Legacy";
    const operation=purpose==="Resonance"?k.resonanceOperation:k.legacyOperation;
    const args={purpose,authorization:{allowed:true,purpose,cardId:k.id,operation},payload:{key:purpose+k.id,value:"authorized bounded scenario development",compatible:true,visibility:"gm-only"}};
    let z=worldDraw(t,c,args);
    yes(z.world.active===active&&z.world.discard.includes(k.id),"extra World altered active");
    yes(z.facts.developments.length===(operation==="noDevelopment"?0:1),"World operation "+k.id+purpose);
    let no=worldDraw(t,c,{...args,authorization:null});yes(no.facts.developments.length===0&&no.world.discard.includes(k.id),"ineligible World draw");
    yes(!z.action.answers.length,"GM-only development leaked into answers");
    coverage[purpose==="Resonance"?"worldResonance":"worldLegacy"]++;
  }
 }
 let s=grant(state(c),c,"p","A5");s.action.window="post-paid";s.action.paidAttempts=1;s.action.paidDice=0;
 reject(s,()=>applyAgency(s,c,{holder:"p",cardId:"A5",authorization:{allowed:true,actionId:"act1",cardId:"A5",holder:"p",gate:"paidDie"}}),"canceled spend gave paid benefit");
 s=grant(state(c),c,"p","A2");s.action.window="initial";s.action.naturalRolls=1;reject(s,()=>applyAgency(s,c,{holder:"p",cardId:"A2",authorization:{allowed:true,actionId:"act1",cardId:"A2",holder:"p",gate:"initialDie"},payload:{die:20}}),"late reroll");
 s=grant(grant(state(c),c,"p","A3"),c,"q","A31");s.action.window="pre-roll";
 for(const [holder,cardId,gate] of [["p","A3","knownWeakness"],["q","A31","feasibleAssistance"]])s=applyAgency(s,c,{holder,cardId,authorization:{allowed:true,actionId:"act1",cardId,holder,gate}});
 yes(s.action.modifier===17&&s.action.used.length===2,"distinct self and ally");
 s=grant(s,c,"p","A4");reject(s,()=>applyAgency(s,c,{holder:"p",cardId:"A4",authorization:{allowed:true,actionId:"act1",cardId:"A4",holder:"p",gate:"distractionPenalty"}}),"second same actor card");
 s=grant(state(c),c,"p","A20");s.facts.established.key="lost object";reject(s,()=>applyAgency(s,c,{holder:"p",cardId:"A20",authorization:{allowed:true,actionId:"act1",cardId:"A20",holder:"p",gate:"ordinaryPossession"},payload:{key:"key",value:"recreated",ordinary:true,compatible:true}}),"contradict established item");
 s=grant(state(c),c,"p","A26");reject(s,()=>applyAgency(s,c,{holder:"p",cardId:"A26",authorization:{allowed:true,actionId:"act1",cardId:"A26",holder:"p",gate:"observableInconsistency"},payload:{answer:"sealed truth",visibility:"gm-only"}}),"secret answer");
 s=state(c);reject(s,()=>worldDraw(s,c,{purpose:"Legacy"}),"mid-section Legacy");
 s=worldDraw(atTop(s,"W18"),c,{purpose:"Encounter"});s.action.window="pre-roll";reject(s,()=>encounterBonus(s,c,{authorization:{allowed:true,actionId:"act1",cardId:"W18",gate:"acceptGreaterConsequence"}}),"risk not accepted");
 s=worldDraw(atTop(state(c),"W1"),c,{purpose:"Encounter"});s.action.final=true;let arg={holder:"p",objectiveId:"goal1",tags:["Discover"],meaningful:true,success:true};let z=award(s,c,arg);yes(z.actors.p.hand.length===1&&z.rewarded.length===1,"reward");
 reject(z,()=>award(z,c,arg),"duplicate objective");reject(s,()=>award(s,c,{...arg,success:false}),"failed reward");reject(s,()=>award(s,c,{...arg,meaningful:false}),"trivial reward");
 s=grant(grant(grant(s,c,"p","A1"),c,"p","A2"),c,"p","A3");reject(s,()=>award(s,c,arg),"overflow no choice");z=award(s,c,{...arg,discardId:"A2"});yes(z.actors.p.hand.length===3&&z.agency.discard.includes("A2"),"overflow discard");
 s=grant(state(c),c,"p","A1");s=grant(s,c,"q","A2");let tr={a:"p",b:"q",fromA:"A1",fromB:"A2"};reject(s,()=>trade(s,c,tr),"midsection trade");s.boundary=true;z=trade(s,c,tr);yes(z.actors.p.hand.includes("A2")&&z.actors.q.hand.includes("A1"),"legal trade");
 for(let i=0;i<100;i++)z=worldDraw(z,c,{purpose:"Encounter"});yes(z.world.cycle>0&&verify(z,c),"world cycling");
 return {status:"executed deterministic contract fixtures; not scene integration",coverage,checks:count,rejectedTransactions:rejected,encountersResolved:0}
}
export {state,verify,applyAgency,worldDraw,encounterBonus,award,trade,test};
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){const c=JSON.parse(readFileSync(new URL('./card-contract.json',import.meta.url),'utf8'));console.log(JSON.stringify(test(c),null,2))}
