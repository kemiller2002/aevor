// Linked research pilot, uses actual card contract 0.2 exports. See LINKED-PROTOCOL.md.
import {readFileSync} from 'node:fs';
import {state,verify,applyAgency,worldDraw,encounterBonus,award} from './card-engine.mjs';
function ensure(x,m){if(!x)throw Error(m)}

function copy(x){return JSON.parse(JSON.stringify(x))}

function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}

function rng(seed){let s=seed>>>0;return ()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}

function shuffle(a,k){let b=a.slice(),next=rng(hash(k));for(let i=b.length-1;i>0;i--){let j=Math.floor(next()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}

function roll(seed,id,channel,i){return 1+Math.floor(rng(hash(JSON.stringify([seed,id,channel,i])))()*20)}

function refill(s,deck,seed){let d=s[deck];if(d.draw.length===0&&d.discard.length){d.cycle++;d.draw=shuffle(d.discard,seed+":"+deck+":"+d.cycle);d.discard=[];s.events.push({type:"seeded-recycle",deck,cycle:d.cycle})}}

function play(s,c,holder,id,payload={}){
 let k=c.agency.find(x=>x.id===id);return applyAgency(s,c,{holder,cardId:id,authorization:{allowed:true,actionId:s.action.id,cardId:id,holder,gate:k.gate},payload});
}

function held(s,holder,id){return s.actors[holder].hand.includes(id)&&!s.action.used.includes(holder)}

function start(c,seed,budget){
 let s=state(c);s.actors={};for(let id of ["investigator","mechanic","protector","courier"]){s.actors[id]={hand:[],resolve:id==="courier"?2:budget,rating:id==="courier"?3:5,injury:"none",eligible:true}}
 s.world.draw=shuffle(s.world.draw,seed+":world");s.agency.draw=shuffle(s.agency.draw,seed+":agency");
 for(let id of ["investigator","mechanic","protector"])for(let i=0;i<2;i++)s.actors[id].hand.push(s.agency.draw.shift());
 s.facts.established={};s.facts.developments=[];s.records={};s.sections=[];s.actionIds=[];verify(s,c);return s
}

function spendAllowed(policy,high,pool){return policy==="greedy"||policy==="stakes"&&(high||pool>3)||policy==="reserve"&&high&&pool>2}

function capture(s,m,trace){for(const e of s.events){if(e.type==="agency"){m.cardPlays++;m.cards[e.cardId]=(m.cards[e.cardId]||0)+1}if(e.type==="reward")m.rewards++;if(e.type==="world-modifier")m.worldBonuses++;if(e.type==="world-development")m.legacyDevelopments++;if(e.type==="seeded-recycle")m.reshuffles++;if(trace)trace.push(e)}s.events=[]}

function activate(s,c,seed,m,trace){refill(s,"world",seed);s=worldDraw(s,c,{purpose:"Encounter"});capture(s,m,trace);return s}

function action(s,c,seed,m,trace,opt){
 const {id,actor,kind,target,rating,high,variant,policy,opponent=null,legal=true,route=false,weakness=false,tags=[],objectiveId=null,injuryRisk=false}=opt;
 ensure(!s.actionIds.includes(id),"duplicate action ID");s.actionIds.push(id);
 s.action={...state(c).action,id,actor,window:"planning",legal,final:false,modifier:rating,total:null,target,raw:null,naturalRolls:0,paidAttempts:0,paidDice:0,distraction:0,used:[],worldUsed:false,injury:null,failedManeuver:false,forcedMovement:false,panic:false,interruption:false};
 if(!legal){s.action.final=true;m.blocked++;if(trace)trace.push({type:"blocked",id,actor});return {s,success:false,blocked:true}}
 const pc=actor!=="courier";
 // Two concrete author-provided mundane opportunities: an observable damaged latch and ordinary tools.
 if(pc&&kind==="inquiry"&&held(s,actor,"A26")){
   s=play(s,c,actor,"A26",{answer:"The record cabinet's latch is visibly worn.",visibility:"actor-accessible"});s.facts.established["latch-observed:"+opt.section]=true;
 }
 if(pc&&kind==="prepare"&&!s.facts.established["chalk:"+actor]&&held(s,actor,"A20")){
   s=play(s,c,actor,"A20",{key:"chalk:"+actor,value:"ordinary marking chalk",ordinary:true,compatible:true});
 }
 s.action.window="pre-roll";
 if(pc&&kind==="prepare"&&!s.facts.established["chalk:"+actor]){
   // Marking a safe route is feasible without chalk, but a nonessential tool aids the work.
   s.action.modifier-=2;s.action.distraction=2;
   if(held(s,actor,"A35")){s=play(s,c,actor,"A35",{tool:"ordinary pencil marks",nonessential:true});s.action.modifier+=2;s.action.distraction=0}
 }
 if(pc&&weakness&&held(s,actor,"A3"))s=play(s,c,actor,"A3");
 const w=c.world.find(x=>x.id===s.world.active);
 const gates={inquiry:["investigateUncertainty","gatherInformation"],prepare:["prepare"],treat:["disengageRecover"],recover:["protectOthers",...(weakness?["exploitVulnerability"]:[]),...(route?["environmentKnowledge"]:[])],seize:[]};
 if(pc&&w&&gates[kind].includes(w.encounterGate))s=encounterBonus(s,c,{authorization:{allowed:true,actionId:id,cardId:w.id,gate:w.encounterGate}});
 if(pc&&kind==="recover"){
   let helper=["mechanic","protector"].find(k=>k!==actor&&s.actors[k].injury!=="serious"&&held(s,k,"A31"));
   if(helper)s=play(s,c,helper,"A31",{target:actor});
 }
 const dice=(channel,i)=>{let v=roll(seed,id,channel,i);m.rolls++;if(trace)trace.push({type:"roll",id,channel,i,raw:v});return v};
 s.action.window="initial";s.action.raw=dice("initial",0);s.action.total=s.action.modifier+s.action.raw;
 if(pc&&s.action.total<target&&s.action.raw<15&&held(s,actor,"A2"))s=play(s,c,actor,"A2",{die:dice("reroll",0)});
 function chain(){while(s.action.total<target&&s.action.raw>=15){s.action.raw=dice("natural",s.action.naturalRolls++);s.action.total+=s.action.raw}}
 chain();s.action.window="post-roll";
 if(pc&&s.action.total<target&&held(s,actor,"A1"))s=play(s,c,actor,"A1");
 let cancels=0;
 while(s.action.total<target&&s.action.paidAttempts<2&&s.actors[actor].resolve>0&&spendAllowed(pc?policy:"greedy",high,s.actors[actor].resolve)){
   s.actors[actor].resolve--;s.action.paidAttempts++;m[pc?"pcSpent":"npcSpent"]++;
   if(variant==="B"&&opponent&&s.actors[opponent].resolve>0&&cancels===0&&(opponent==="courier"||spendAllowed(policy,true,s.actors[opponent].resolve))){
     s.actors[opponent].resolve--;cancels++;m[pc?"npcCounters":"pcCounters"]++;if(trace)trace.push({type:"cancel",id,actor,opponent,attempt:s.action.paidAttempts});continue
   }
   s.action.raw=dice("paid",s.action.paidAttempts-1);s.action.paidDice++;s.action.total+=Math.max(10,s.action.raw);chain();s.action.window="post-paid";
   if(pc&&s.action.total<target&&held(s,actor,"A5"))s=play(s,c,actor,"A5");
 }
 const success=s.action.total>=target;
 s.action.window="consequence";
 if(!success&&injuryRisk){s.action.injury={target:actor,severity:"serious",incidental:true};s.action.failedManeuver=true;
   if(held(s,actor,"A7"))s=play(s,c,actor,"A7");else if(held(s,actor,"A8"))s=play(s,c,actor,"A8");
   const severity=s.action.injury.severity;if(severity==="serious"||severity==="minor"&&s.actors[actor].injury==="none"){s.actors[actor].injury=severity;m[severity==="serious"?"seriousInjuries":"minorInjuries"]++}
 }
 s.action.final=true;m.actions++;
 if(pc&&success&&objectiveId&&w&&tags.some(t=>w.reward.includes(t))){
   refill(s,"agency",seed);s=award(s,c,{holder:actor,objectiveId,tags,meaningful:true,success:true,discardId:s.actors[actor].hand[0]});
 }
 verify(s,c);ensure(s.action.paidDice+cancels===s.action.paidAttempts,"paid accounting");if(trace)trace.push({type:"final-action",id,actor,kind,target,total:s.action.total,success,paid:s.action.paidAttempts,cancels,injury:s.actors[actor].injury,pool:s.actors[actor].resolve});
 capture(s,m,trace);return {s,success,blocked:false};
}

function simulate(c,{seed,budget,policy,variant,withTrace=false}){
 let s=start(c,seed,budget),trace=withTrace?[]:null,m={actions:0,blocked:0,rolls:0,pcSpent:0,npcSpent:0,pcCounters:0,npcCounters:0,awards:0,invested:0,advancements:0,cardPlays:0,rewards:0,worldBonuses:0,legacyDevelopments:0,reshuffles:0,seriousInjuries:0,minorInjuries:0,treatments:0,sessionBreaks:0,encounters:0,sections:0,primary:0,inquiries:0,preparations:0,rivalRecords:0,unclaimed:0,zeroPoolsBeforeRecovery:0,cards:{},primaryBySection:[0,0,0],pcBeforeRecovery:[0,0,0],advancementBySection:[0,0,0]};
 const pcs=["investigator","mechanic","protector"],pcTotal=()=>pcs.reduce((n,k)=>n+s.actors[k].resolve,0);
 for(let sec=0;sec<3;sec++){
   let old=copy(s.records),earned=new Set(),core=new Set(),record="record-"+sec;
   let invoke=(actor,kind,target,rating,extra={})=>{let z=action(s,c,seed,m,trace,{id:sec+":"+kind+":"+actor,actor,kind,target,rating,high:kind==="recover"||kind==="seize",variant,policy,section:sec,...extra});s=z.s;return z.success};
   s.boundary=false;s=activate(s,c,seed,m,trace);m.encounters++;
   let statement=invoke("investigator","inquiry",18,s.actors.investigator.rating,{objectiveId:"statement-"+sec,tags:["Discover","Support"]});
   if(statement){s.facts.established["statement-"+sec]="witness statement and cooperation";m.inquiries++;earned.add("investigator");core.add("investigator")}
   // A session may end during an ongoing section: serialize without any economics or reset.
   let snap=JSON.stringify(s);s=JSON.parse(snap);ensure(JSON.stringify(s)===snap&&!s.boundary,"session reset");m.sessionBreaks++;if(trace)trace.push({type:"session-resume",section:sec,pools:pcs.map(k=>s.actors[k].resolve),hands:pcs.map(k=>s.actors[k].hand.slice())});
   s=activate(s,c,seed,m,trace);m.encounters++;
   let route=false;
   if(s.actors.protector.injury==="serious"){
     if(invoke("mechanic","treat",18,2,{objectiveId:"treatment-"+sec,tags:["Recover","Support"]})){s.actors.protector.injury="recovering";m.treatments++;earned.add("mechanic")}
   }else if(invoke("mechanic","prepare",18,s.actors.mechanic.rating,{objectiveId:"route-"+sec,tags:["Discover","Maneuver"]})){
     route=true;s.facts.established["route-"+sec]="safe marked route";m.preparations++;earned.add("mechanic");core.add("mechanic")
   }
   s=activate(s,c,seed,m,trace);m.encounters++;m.pcBeforeRecovery[sec]=pcTotal();let holder=s.actors.protector.injury!=="serious"?"protector":s.actors.mechanic.injury!=="serious"?"mechanic":null;
   if(holder&&s.actors[holder].resolve===0)m.zeroPoolsBeforeRecovery++;
   let recovered=false;
   if(holder){recovered=invoke(holder,"recover",25-(statement?3:0)-(route?3:0),holder==="protector"?s.actors.protector.rating:2,{opponent:"courier",route,weakness:!!s.facts.established["latch-observed:"+sec],objectiveId:record,tags:["Protect","Recover"],injuryRisk:true});}
   else {m.blocked++;if(trace)trace.push({type:"no-capable-recovery-actor",section:sec})}
   if(recovered){s.records[record]="party";m.primary++;m.primaryBySection[sec]++;earned.add(holder);if(holder==="protector")core.add(holder)}
   else {
     let counter=holder&&s.actors[holder].injury!=="serious"?holder:null;
     let seized=invoke("courier","seize",18,3,{opponent:counter});
     s.records[record]=seized?"courier":"unclaimed";m[seized?"rivalRecords":"unclaimed"]++;
   }
   for(const [k,v] of Object.entries(old))ensure(s.records[k]===v,"prior outcome reversed");
   ensure(Object.keys(s.records).length===sec+1,"ownership");
   s.boundary=true;
   for(const k of pcs){
     if(earned.has(k)){s.actors[k].resolve++;m.awards++;if(trace)trace.push({type:"section-award",section:sec,actor:k,amount:1})}
     if(core.has(k)&&s.actors[k].resolve>=5&&s.actors[k].rating<7){s.actors[k].resolve-=3;s.actors[k].rating++;m.invested+=3;m.advancements++;m.advancementBySection[sec]++;if(trace)trace.push({type:"advance",section:sec,actor:k,cost:3,rating:s.actors[k].rating})}
   }
   // Fixed Legacy purpose; only pre-authored compatible W11 note. No effect otherwise.
   refill(s,"world",seed);const next=s.world.draw[0];let auth=next==="W11"&&statement&&recovered?{allowed:true,purpose:"Legacy",cardId:"W11",operation:"communityProspers"}:null;
   s=worldDraw(s,c,{purpose:"Legacy",authorization:auth,payload:auth?{key:"community-"+sec,value:"witness community recognizes protection",compatible:true,visibility:"actor-accessible"}:null});capture(s,m,trace);
   s.sections.push({section:sec,record:s.records[record],statement,route,pools:pcs.map(k=>s.actors[k].resolve),ratings:pcs.map(k=>s.actors[k].rating),injuries:pcs.map(k=>s.actors[k].injury)});s.boundary=false;m.sections++;
   ensure(pcTotal()===3*budget+m.awards-m.pcSpent-m.pcCounters-m.invested,"PC resource conservation");
   ensure(s.actors.courier.resolve===2-m.npcSpent-m.npcCounters,"NPC conservation");verify(s,c)
 }
 ensure(m.primary+m.rivalRecords+m.unclaimed===3,"record outcome partition");
 ensure(m.encounters===9&&m.sessionBreaks===3&&m.sections===3,"scope");
 m.remaining=pcTotal();m.npcRemaining=s.actors.courier.resolve;m.finalSerious=pcs.filter(k=>s.actors[k].injury==="serious").length;m.zeroFinal=pcs.filter(k=>s.actors[k].resolve===0).length;m.allPrimary=+(m.primary===3);m.nonePrimary=+(m.primary===0);m.unsupportedHeld=pcs.flatMap(k=>s.actors[k].hand).filter(k=>!["A1","A2","A3","A5","A7","A8","A20","A26","A31","A35"].includes(k)).length;
 return withTrace?{metrics:m,state:s,trace}:m
}

function experiment(c,n=100){
 const cells=[];for(let budget of [1,3,5])for(let policy of ["greedy","stakes","reserve"])for(let variant of ["A","B"]){
   let sums={},cards={},sectionPrimary=[0,0,0],sectionPool=[0,0,0],sectionAdv=[0,0,0];
   for(let i=0;i<n;i++){let z=simulate(c,{seed:1927+i,budget,policy,variant});for(let [k,v] of Object.entries(z))if(typeof v==="number")sums[k]=(sums[k]||0)+v;for(let [k,v] of Object.entries(z.cards))cards[k]=(cards[k]||0)+v;for(let j=0;j<3;j++){sectionPrimary[j]+=z.primaryBySection[j];sectionPool[j]+=z.pcBeforeRecovery[j];sectionAdv[j]+=z.advancementBySection[j]}}
   cells.push({budget,policy,variant,n,sums,means:Object.fromEntries(Object.entries(sums).map(([k,v])=>[k,+(v/n).toFixed(5)])),cards,sectionPrimary,sectionPool,sectionAdv});
 }
 const args={seed:1927,budget:3,policy:"stakes",variant:"B",withTrace:true};
 ensure(JSON.stringify(simulate(c,args))===JSON.stringify(simulate(c,args)),"deterministic replay");
 return {status:"executed linked research pilot",trajectories:cells.length*n,nPerCell:n,cells,replayPassed:true}
}
export {simulate,experiment};
const c=JSON.parse(readFileSync(new URL('./card-contract.json',import.meta.url),'utf8'));
if(process.argv[2]==='--trace')console.log(JSON.stringify(simulate(c,{seed:Number(process.argv[3]||1927),budget:3,policy:'stakes',variant:'B',withTrace:true}),null,2));else console.log(JSON.stringify(experiment(c,100),null,2));
