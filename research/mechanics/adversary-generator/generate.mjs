// Aevor research fixture generator, provisional, no external dependencies.
// Generated configurations are not resolved encounters or approved game mechanics.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

function hash32(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}

function rng(seed){let state=seed>>>0;return ()=>{state=(state+0x6D2B79F5)>>>0;let t=state;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}

function shuffle(items,seed){const a=items.slice(),next=rng(seed);for(let i=a.length-1;i>0;i--){let j=Math.floor(next()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

function assert(ok,msg){if(!ok)throw Error(msg)}

function validateCatalog(c){
 assert(c.version==="adversary-fixture-0.1","unknown catalog version");assert(c.profiles.length===35&&c.encounters.length===18,"catalog size");
 const ids=new Set(c.profiles.map(p=>p.id));assert(ids.size===c.profiles.length,"duplicate profile");
 assert(new Set(c.encounters.map(e=>e.id)).size===c.encounters.length,"duplicate encounter");
 for(const p of c.profiles){assert(p.resolveDefault>=0&&Number.isInteger(p.resolveDefault),"bad pool");assert(p.agencyCards===false,"unreviewed card eligibility");
  if(["nonagent","unknown","instinctive"].includes(p.agency))assert(p.resolveDefault===0,"unjustified pool "+p.id);
  assert(p.actions.every(a=>[0,2,5,8].includes(a.rating)),"bad provisional rating");
  assert(p.modules.every(m=>p.actions.some(a=>a.name.toLowerCase()===m.action.toLowerCase())&&m.condition&&m.requires&&m.effect&&m.cue&&m.termination),"invalid module");
  assert(p.phenomena.every(m=>m.condition&&m.requires&&m.effect&&m.limit),"invalid phenomenon");
 }
 for(const e of c.encounters){assert(e.profiles.length>0&&e.profiles.every(id=>ids.has(id))&&new Set(e.profiles).size===e.profiles.length,"bad encounter references");assert(e.primaryGoal&&e.fallback&&e.context,"missing objective")}
 return true
}

function eventDice(seed,channel,actor,event,count=16){assert(Number.isSafeInteger(count)&&count>0&&count<=10000,"invalid tape length");const next=rng(hash32(JSON.stringify([seed,channel,actor,event])));return Array.from({length:count},()=>1+Math.floor(next()*20))}

function makeCase(c,{seed=1927,encounterId,partySize=4,conditionMode="intact",budgetMode="baseline",competencyMode="baseline"}){
 assert(Number.isSafeInteger(seed),"invalid seed");assert([3,4,5,6].includes(partySize),"party size");
 assert(["intact","disrupted-known","disrupted-hidden"].includes(conditionMode),"condition mode");assert(["zero","baseline","high"].includes(budgetMode),"budget mode");assert(["baseline","specialist"].includes(competencyMode),"competency mode");
 const e=c.encounters.find(e=>e.id===encounterId);assert(e,"unknown encounter");
 const caseId=[e.id,"p"+partySize,conditionMode,budgetMode,competencyMode].join(".");
 const pairSeed=hash32(JSON.stringify([seed,e.id,partySize]));const ps=e.profiles.map(id=>c.profiles.find(p=>p.id===id));const conditions={};
 for(const p of ps){for(const m of [...p.modules,...p.phenomena]){const id=p.id+"."+m.condition;conditions[id]={id,actual:true,playerKnowledge:"unconfirmed",requirement:m.requires}}}
 const scopeKey="site.route_access";conditions[scopeKey]={id:scopeKey,actual:true,playerKnowledge:"confirmed-present",requirement:"ordinary direct route to objective (other routes require adjudication)"};
 const keys=Object.keys(conditions).filter(k=>k!==scopeKey).sort();const focus=shuffle(keys.length?keys:[scopeKey],pairSeed)[0];
 if(conditionMode!=="intact"){conditions[focus].actual=false;conditions[focus].playerKnowledge=conditionMode==="disrupted-known"?"confirmed-absent":"unconfirmed"}
 const roles=[
 ["investigator",["investigate","interview"],"PP-07","PP-15"],["mechanic",["engineering","repair"],"PP-05","PP-09"],["protector",["protect","physical action"],"PP-06","PP-11"],["occult researcher",["research","ritual operations"],"PP-09","PP-08"],["negotiator",["negotiate","institutional access"],"PP-10","PP-02"],["physician",["medicine","stabilize"],"PP-11","PP-01"]];
 const lenses=shuffle(["PP-01","PP-04","PP-06","PP-07","PP-09","PP-12"],hash32(pairSeed+"lenses"));const risk=shuffle(["cautious","stakes-sensitive","risk-seeking","cautious","stakes-sensitive","risk-seeking"],hash32(pairSeed+"risk"));
 const party=shuffle(roles,hash32(pairSeed+"roles")).slice(0,partySize).map((v,i)=>({id:"PC-"+(i+1),role:v[0],actions:v[1].map(name=>({name,rating:5})),motivation:lenses[i],secondaryMotivation:v[3],risk:risk[i],resolve:5,agencyHand:"unassigned; use locked deck fixture",access:"not granted by role alone"}));
 const actors=ps.map(p=>{let eligible=p.resolveDefault>0&&["deliberate","coordinated"].includes(p.agency);let pool=eligible?(budgetMode==="zero"?0:budgetMode==="high"?5:p.resolveDefault):0;let actions=p.actions.map((a,i)=>{let gates=p.modules.filter(m=>m.action.toLowerCase()===a.name.toLowerCase()).map(m=>p.id+"."+m.condition);let modeledGate=gates.every(k=>conditions[k].actual);return {name:a.name,rating:competencyMode==="specialist"&&i===0?({0:2,2:5,5:8,8:8}[a.rating]):a.rating,requiredConditions:gates,encodedGate:modeledGate?"not blocked by encoded conditions":"blocked by encoded condition",feasibility:"GM must also check actual access, scope, form and circumstances"}});
 return {id:p.id,profile:p.name,taxonomy:p.taxonomy,representation:p.representation,agency:p.agency,functionalAttributes:p.functionalAttributes,motive:p.motive,actions,limits:p.limits,resolve:{eligible,remaining:pool,poolId:eligible?"pool:"+p.id:null,scope:["group","institution","distributed"].includes(p.representation)?"shared profile, no member duplication":"single profile"},agencyCards:false,modules:p.modules.map(m=>({...m,condition:p.id+"."+m.condition})),phenomena:p.phenomena.map(m=>({...m,condition:p.id+"."+m.condition})),alternatives:p.alternatives,knowledge:"only actual observations, reports or documented access; no global GM knowledge"}});
 return {id:caseId,catalogVersion:c.version,status:"synthetic configuration; NOT RUN",rootSeed:seed,pairSeed,encounter:{id:e.id,name:e.name,location:e.location,context:e.context,primaryGoal:e.primaryGoal,fallback:e.fallback,sourceObjectives:e.objectives,keyTests:e.keyTests},factors:{partySize,conditionMode,budgetMode,competencyMode},party,gmOnly:{conditions:Object.values(conditions),disruptionTarget:conditionMode==="intact"?null:focus,actors,warning:"encoded conditions are partial fixture facts, not complete causal adjudication; unknown actual dependencies must be locked before run"},playerBrief:{location:e.location,objective:e.primaryGoal,knownConditions:Object.values(conditions).filter(q=>q.playerKnowledge!=="unconfirmed").map(q=>({id:q.id,knowledge:q.playerKnowledge,requirement:q.requirement})),warning:"GM must derive observable creature cues from actual state; no automatic disclosure of profiles or pools"},experiment:{counterVariants:["A:no direct cancellation","B:one per primary action","C:one per paid extension"],counterEligibility:"requires eligible pool and actual direct interference; never inferred from presence alone",probeTargets:[12,18,25],probeTargetsStatus:"experimental numerical probes only, not assigned encounter difficulties",dice:{algorithm:"fnv1a32+mulberry32/event-keyed v1",channels:["initial","natural","paid","world-shuffle","agency-shuffle"],tapeExample:eventDice(pairSeed,"initial","PC-1","probe-1",8)},cardDeck:"not generated; load locked candidate deck before integrated play",actualRun:"NOT RUN"}}
}

function* generate(c,seed=1927){validateCatalog(c);for(const e of c.encounters)for(const partySize of [3,4,5,6])for(const conditionMode of ["intact","disrupted-known","disrupted-hidden"])for(const budgetMode of ["zero","baseline","high"])for(const competencyMode of ["baseline","specialist"])yield makeCase(c,{seed,encounterId:e.id,partySize,conditionMode,budgetMode,competencyMode})}

function validateCase(z,c){
 assert(z.status==="synthetic configuration; NOT RUN","false result claim");
 assert(z.party.length===z.factors.partySize&&new Set(z.party.map(p=>p.role)).size===z.party.length,"party size/duplicate role");
 const e=c.encounters.find(e=>e.id===z.encounter.id);assert(JSON.stringify(z.gmOnly.actors.map(a=>a.id))===JSON.stringify(e.profiles),"mixed unsupported actors");
 const cond=new Map(z.gmOnly.conditions.map(q=>[q.id,q]));
 assert(cond.size===z.gmOnly.conditions.length,"duplicate condition");
 let falseCount=[...cond.values()].filter(q=>!q.actual).length;
 assert(falseCount===(z.factors.conditionMode==="intact"?0:1),"wrong actual disruption");
 const known=new Set(z.playerBrief.knownConditions.map(q=>q.id));for(const q of cond.values())assert(known.has(q.id)===(q.playerKnowledge!=="unconfirmed"),"hidden condition exposed");
 assert(!("actors" in z.playerBrief)&&!("gmOnly" in z.playerBrief)&&!("disruptionTarget" in z.playerBrief),"GM secret exposed");
 const poolIds=new Set();for(const a of z.gmOnly.actors){assert(a.resolve.remaining>=0&&Number.isInteger(a.resolve.remaining)&&a.agencyCards===false,"invalid resource");if(!a.resolve.eligible)assert(a.resolve.remaining===0&&a.resolve.poolId===null,"ineligible pool");else{assert(!poolIds.has(a.resolve.poolId),"duplicate pool");poolIds.add(a.resolve.poolId)}
 if(z.factors.budgetMode==="zero")assert(a.resolve.remaining===0,"zero pool control");
 for(const b of a.actions){assert(b.requiredConditions.every(k=>cond.has(k)),"dangling condition");assert((b.encodedGate==="blocked by encoded condition")===b.requiredConditions.some(k=>!cond.get(k).actual),"condition mismatch");assert([0,2,5,8].includes(b.rating),"rating outside test scale")}
 }
 assert(z.experiment.dice.tapeExample.every(d=>Number.isInteger(d)&&d>=1&&d<=20),"invalid d20");
 return true
}

function selfTest(c){
 validateCatalog(c);let tests=0;const pass=(condition,msg)=>{assert(condition,msg);tests++};const mustThrow=(fn,msg)=>{let thrown=false;try{fn()}catch(e){thrown=true}pass(thrown,msg)};
 const cases=[...generate(c,1927)];let counts={},blocked=0,eligible=0,zero=0,hidden=0,noOccult=0,profileIds=new Set(),pairs=new Map();
 for(const z of cases){validateCase(z,c);tests++;counts[z.encounter.id]=(counts[z.encounter.id]||0)+1;if(z.gmOnly.actors.some(a=>a.actions.some(b=>b.encodedGate==="blocked by encoded condition")))blocked++;if(z.gmOnly.actors.some(a=>a.resolve.remaining>0))eligible++;else zero++;if(z.factors.conditionMode==="disrupted-hidden")hidden++;if(!z.party.some(p=>p.role==="occult researcher"))noOccult++;z.gmOnly.actors.forEach(a=>profileIds.add(a.id));let k=z.encounter.id+":"+z.party.length;let v=JSON.stringify([z.pairSeed,z.party,z.experiment.dice.tapeExample]);if(pairs.has(k))pass(pairs.get(k)===v,"matching failed");else pairs.set(k,v)}
 pass(cases.length===1296,"count");pass(new Set(cases.map(z=>z.id)).size===cases.length,"unique IDs");pass(profileIds.size===35,"profile coverage");pass(Object.values(counts).every(v=>v===72),"family coverage");pass(JSON.stringify([...generate(c,1927)])===JSON.stringify(cases),"deterministic replay");pass(JSON.stringify([...generate(c,1928)])!==JSON.stringify(cases),"seed changes corpus");pass(eligible>0&&zero>0&&blocked>0&&hidden===432&&noOccult>0,"factor coverage");
 const opt={encounterId:"EN-05",partySize:4};mustThrow(()=>makeCase(c,{...opt,partySize:7}),"bad party accepted");mustThrow(()=>makeCase(c,{...opt,conditionMode:"unknown"}),"bad condition accepted");mustThrow(()=>makeCase(c,{...opt,encounterId:"bad"}),"bad encounter accepted");mustThrow(()=>makeCase(c,{...opt,seed:NaN}),"bad seed accepted");mustThrow(()=>makeCase(c,{...opt,budgetMode:"infinite"}),"bad budget accepted");
 const bad=JSON.parse(JSON.stringify(c));bad.profiles.find(p=>p.agency==="nonagent").resolveDefault=2;mustThrow(()=>validateCatalog(bad),"nonagent pool accepted");
 const bad2=JSON.parse(JSON.stringify(c));bad2.encounters[0].profiles.push("CR-999");mustThrow(()=>validateCatalog(bad2),"invalid profile accepted");
 const bad3=JSON.parse(JSON.stringify(cases[0]));bad3.playerBrief.actors=bad3.gmOnly.actors;mustThrow(()=>validateCase(bad3,c),"GM data leak accepted");
 const bad4=JSON.parse(JSON.stringify(cases[0]));bad4.gmOnly.actors[0].resolve.remaining=-1;mustThrow(()=>validateCase(bad4,c),"negative pool accepted");
 const bad5=JSON.parse(JSON.stringify(cases.find(z=>z.factors.conditionMode==="disrupted-hidden")));bad5.playerBrief.knownConditions.push({id:bad5.gmOnly.disruptionTarget});mustThrow(()=>validateCase(bad5,c),"hidden condition disclosed");
 pass(JSON.stringify(eventDice(1,"paid","PC-1","e"))===JSON.stringify(eventDice(1,"paid","PC-1","e")),"event RNG nondeterministic");pass(JSON.stringify(eventDice(1,"paid","PC-1","e"))!==JSON.stringify(eventDice(1,"natural","PC-1","e")),"channel separation");
 return {seed:1927,cases:cases.length,profiles:profileIds.size,encounterFamilies:Object.keys(counts).length,casesPerFamily:72,matchedBlocks:pairs.size,caseValidations:cases.length,checksExecuted:tests,blockedEncodedActionCases:blocked,positiveOpposingPoolCases:eligible,zeroOpposingPoolCases:zero,hiddenDisruptionCases:hidden,withoutOccultSpecialist:noOccult,actualEncounterSimulations:0,counts}
}

export { validateCatalog, eventDice, makeCase, generate, validateCase, selfTest };
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const c=JSON.parse(readFileSync(new URL('./catalog.json',import.meta.url),'utf8'));
  const mode=process.argv[2]||'--test';
  if(mode==='--test') console.log(JSON.stringify(selfTest(c),null,2));
  else if(mode==='--generate'){const seed=process.argv[3]===undefined?1927:Number(process.argv[3]);for(const z of generate(c,seed)){validateCase(z,c);console.log(JSON.stringify(z));}}
  else if(mode==='--sample'){const seed=process.argv[4]===undefined?1927:Number(process.argv[4]);console.log(JSON.stringify(makeCase(c,{seed,encounterId:process.argv[3]||'EN-05'}),null,2));}
  else throw Error('Use --test, --generate [seed], or --sample [EN-id] [seed]');
}
