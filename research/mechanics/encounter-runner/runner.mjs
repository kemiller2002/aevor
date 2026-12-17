// Research-only bounded scene runner. See PROTOCOL.md and limitations in README.
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
function requireThat(v,m){if(!v)throw Error(m)}

function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}

function random(seed){let s=seed>>>0;return ()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}

function shuffle(a,k){let b=a.slice(),r=random(hash(k));for(let i=b.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}

function resolveAction({rating,target,dice,actor,counter=null,variant="A",spend=true,reroll=false,afterBonus=0,paidBonus=0,onCard=()=>{},legal=true}){
 requireThat(["A","B","C"].includes(variant),"variant");
 if(!legal)return {success:false,blocked:true,total:null,rolls:0,paid:0,canceled:0,cards:[],trace:[]};
 let total=rating,rolls=0,paid=0,canceled=0,cards=[],trace=[],raw=0;
 const roll=(channel,index)=>{let v=dice(channel,index);requireThat(Number.isInteger(v)&&v>=1&&v<=20,"die");rolls++;trace.push({channel,index,raw:v});return v};
 raw=roll("initial",0);
 if(reroll&&total+raw<target&&raw<15){raw=roll("reroll",0);cards.push("Second Chance");onCard("Second Chance")}
 total+=raw;
 let natural=0;
 const extend=()=>{while(total<target&&raw>=15){raw=roll("natural",natural++);total+=raw}};
 extend();
 // One actor card per action. After-bonus chosen before paid attempts; paid-bonus only after a real paid extension.
 if(total<target&&afterBonus&&cards.length===0){total+=afterBonus;cards.push("Against the Odds");onCard("Against the Odds")}
 while(total<target&&paid<2&&spend&&actor.pool>0&&actor.eligible){
   actor.pool--;paid++;
   if(counter&&counter.eligible&&counter.pool>0&&variant!=="A"&&(variant==="C"||canceled===0)){
     counter.pool--;canceled++;trace.push({channel:"canceled",attempt:paid});continue;
   }
   raw=roll("paid",paid-1);total+=Math.max(10,raw);extend();
   if(total<target&&paidBonus&&cards.length===0){total+=paidBonus;cards.push("One Last Effort");onCard("One Last Effort")}
 }
 return {success:total>=target,blocked:false,total,rolls,paid,canceled,cards,trace};
}

function newState(d,seed,trace=false){
 let roles=["investigator","mechanic","protector","occult","negotiator"];
 let s={seed,world:{draw:shuffle(d.world.map(c=>c.id),seed+":world"),discard:[],active:null,cycle:0},agency:{draw:shuffle(d.agency.map(c=>c.id),seed+":agency"),discard:[],cycle:0},pc:roles.map(role=>({id:role,role,pool:5,eligible:true,hand:[],injury:"none",retreated:false})),courier:{id:"courier",pool:2,eligible:true,withdrawn:false,failedSeizures:0},echo:{id:"echo",pool:0,eligible:false},objectives:{rescue:false,fire:false,anchor:false,evacuation:false,ledger:false,agreement:false},ledgerOwner:"investigator",exposed:[],metrics:{rolls:0,paidPC:0,paidNPC:0,counterPC:0,counterNPC:0,cards:0,rewards:0,overflow:0,worldApplied:0,resonance:0,resonanceApplied:0,resonanceUnsupported:0,resonanceIneligible:0,inert:0,minor:0,serious:0,withdrawal:0,bargain:0,seize:0,wait:0,actions:0,blocked:0,reshuffles:0,unsupportedHeld:0},log:trace?[]:null};
 for(const a of s.pc)for(let i=0;i<2;i++){const id=draw(s,"agency");if(id)a.hand.push(id)}
 invariant(s,d);return s
}

function draw(s,deck){
 let a=s[deck];if(!a.draw.length&&a.discard.length){a.draw=shuffle(a.discard,s.seed+":"+deck+":cycle:"+(++a.cycle));a.discard=[];s.metrics.reshuffles++}
 return a.draw.length?a.draw.pop():null
}

function invariant(s,d){
 let w=[...s.world.draw,...s.world.discard,...(s.world.active?[s.world.active]:[])],a=[...s.agency.draw,...s.agency.discard,...s.pc.flatMap(p=>p.hand)];
 for(const [ids,deck] of [[w,d.world],[a,d.agency]])requireThat(ids.length===deck.length&&new Set(ids).size===deck.length&&ids.every(id=>deck.some(c=>c.id===id)),"card conservation");
 requireThat(s.pc.every(p=>p.hand.length<=3&&Number.isInteger(p.pool)&&p.pool>=0)&&s.courier.pool>=0&&s.echo.pool===0,"resource invariant");
 requireThat(["investigator","courier"].includes(s.ledgerOwner),"ledger ownership");
}

function has(s,d,p,name){return p.hand?.find(id=>d.agency.find(c=>c.id===id).name===name)}

function use(s,d,p,name){let id=has(s,d,p,name);requireThat(id,"card not held");p.hand.splice(p.hand.indexOf(id),1);s.agency.discard.push(id);s.metrics.cards++}

function reward(s,d,p){let id=draw(s,"agency");if(!id)return;p.hand.push(id);s.metrics.rewards++;if(p.hand.length>3){let supported=["Against the Odds","Second Chance","One Last Effort","Better Together","Not Today"];let i=p.hand.findIndex(x=>!supported.includes(d.agency.find(c=>c.id===x).name));s.agency.discard.push(p.hand.splice(i<0?0:i,1)[0]);s.metrics.overflow++}}

function worldBonus(card,intent){
 if(!card)return 0;
 // Specific pre-authored eligibility; no universal +3.
 let map={"A Fragile Balance":["anchor"],"A Better World":["rescue","evacuation"],"Common Ground":["agreement"],"Against the Current":["ledger"],"Unfinished Business":["fire"],"Broken Rhythm":["anchor"],"Life Goes On":["evacuation"],"Stand Together":[]};
 return (map[card.name]||[]).includes(intent)?3:0
}

function tags(intent){return {rescue:["Protect","Recover"],fire:["Protect","Manipulate"],anchor:["Manipulate"],evacuation:["Protect","Maneuver"],ledger:["Protect"],agreement:["Pressure"]}[intent]||[]}

function actionDice(seed,exchange,actor,intent){return (channel,i)=>1+Math.floor(random(hash(JSON.stringify([seed,exchange,actor,intent,channel,i])))()*20)}

function doAction(s,d,{actor,intent,rating,target,exchange,variant,policy,counter=null,high=false,legal=true,cardAllowed=true}){
 const before=[actor.pool,counter?.pool??0];const w=d.world.find(c=>c.id===s.world.active);
 let bonus=actor.hand?worldBonus(w,intent):0;if(bonus&&legal)s.metrics.worldApplied++;
 let helper=null;
 // An adjacent available protector can assist rescue or evacuation (not if injured/retreated); only one such card.
 if(legal&&cardAllowed&&actor.hand&&["rescue","evacuation"].includes(intent)){helper=s.pc.find(p=>p!==actor&&p.role==="protector"&&!p.retreated&&p.injury!=="serious"&&has(s,d,p,"Better Together"));if(helper){use(s,d,helper,"Better Together");bonus+=5}}
 let result=resolveAction({rating:rating+bonus,target,dice:actionDice(s.seed,exchange,actor.id,intent),actor,counter,variant,spend:high||policy==="greedy"||actor.pool>2,reroll:cardAllowed&&!!has(s,d,actor,"Second Chance"),afterBonus:cardAllowed&&has(s,d,actor,"Against the Odds")?5:0,paidBonus:cardAllowed&&has(s,d,actor,"One Last Effort")?3:0,onCard:name=>use(s,d,actor,name),legal});
 requireThat(actor.pool===before[0]-result.paid&&(!counter||counter.pool===before[1]-result.canceled),"spend accounting");
 requireThat(!result.blocked||result.rolls===0&&result.paid===0,"blocked action rolled");
 requireThat(variant!=="A"||result.canceled===0,"A cancellation");requireThat(variant!=="B"||result.canceled<=1,"B multiple cancellations");
 s.metrics.actions++;s.metrics.blocked+=+result.blocked;s.metrics.rolls+=result.rolls;s.metrics[actor.hand?"paidPC":"paidNPC"]+=result.paid;s.metrics[actor.hand?"counterNPC":"counterPC"]+=result.canceled;
 if(s.log)s.log.push({exchange,actor:actor.id,intent,target,rating,bonus,counter:counter?.id??null,...result,actorPool:actor.pool,counterPool:counter?.pool??null});
 invariant(s,d);return result
}

function resonance(s,d,actualAnchor){
 let id=draw(s,"world");if(!id)return;s.metrics.resonance++;let c=d.world.find(x=>x.id===id);
 // Only a bounded observation effect is implemented: observable instability if actual operation is compatible and still active.
 if(c.name==="A Fragile Balance"&&actualAnchor&&!s.objectives.anchor){s.metrics.resonanceApplied++;if(s.log)s.log.push({resonance:c.name,observable:"local condition unstable"})}
 else if(c.name==="A Fragile Balance"||c.name==="The Quiet Before"||c.name==="Life Goes On")s.metrics.resonanceIneligible++;
 else s.metrics.resonanceUnsupported++;
 s.world.discard.push(id);invariant(s,d)
}

function simulate(d,opts){
 let {seed,variant,policy,courierPolicy,actualAnchor,trace=false}=opts;let s=newState(d,seed,trace);let plans={investigator:"ledger",mechanic:"fire",protector:"evacuation",occult:"anchor",negotiator:"agreement"};
 let target={rescue:18,fire:18,anchor:25,evacuation:12,ledger:18,agreement:18};let exchanges=0;
 for(let ex=0;ex<3;ex++){
  exchanges++;
  if(s.world.active)s.world.discard.push(s.world.active);s.world.active=draw(s,"world");s.exposed=[];invariant(s,d);
  const start={...s.objectives};
  for(const p of s.pc){
   if(p.retreated)continue;
   let desired=plans[p.role];
   if(p.injury==="serious"&&["evacuation","anchor","rescue"].includes(desired)){p.retreated=true;if(s.log)s.log.push({exchange:ex,actor:p.id,intent:"retreat",success:true});continue}
   const available=i=>!s.objectives[i]&&(i!=="ledger"||s.ledgerOwner==="investigator")&&(i!=="agreement"||!s.courier.withdrawn)&&(p.injury!=="serious"||!["anchor","rescue","evacuation"].includes(i))&&(i!=="anchor"||p.role==="occult");
   let intent=[desired,"rescue","ledger","agreement","fire","evacuation"].find(available);if(!intent)continue;
   if(["anchor","rescue"].includes(intent))s.exposed.push(p.id);
   let opposed=["ledger","agreement"].includes(intent)&&!s.objectives.agreement&&!s.courier.withdrawn;
   const result=doAction(s,d,{actor:p,intent,rating:intent===desired||intent==="rescue"&&p.role==="protector"?5:2,target:target[intent],exchange:ex,variant,policy,high:["rescue","anchor","fire"].includes(intent),counter:opposed?s.courier:null});
   let manifested=result.success&&(intent!=="anchor"||actualAnchor);
   if(intent==="anchor"){if(result.success&&!actualAnchor)s.metrics.inert++;resonance(s,d,actualAnchor)}
   if(manifested){s.objectives[intent]=true;let wc=d.world.find(c=>c.id===s.world.active);if(wc&&tags(intent).some(t=>wc.reward.includes(t)))reward(s,d,p)}
   invariant(s,d)
  }
  if(!s.courier.withdrawn&&!s.objectives.agreement){
    // Only actual locally visible facts: ledger secured/owner, visible fire, own prior failure; no private PC pools.
    let seizePossible=!s.objectives.ledger&&s.ledgerOwner==="investigator"&&!s.pc[0].retreated;
    let choice=seizePossible?(courierPolicy==="strategic"&&(s.courier.failedSeizures>0||(!s.objectives.fire&&ex>0))?"bargain":"seize"):courierPolicy==="strategic"?"bargain":"wait";
    if(choice==="seize"){
      s.metrics.seize++;let holder=s.pc[0];let result=doAction(s,d,{actor:s.courier,intent:"seize",rating:3,target:18,exchange:ex,variant,policy,high:true,counter:holder.retreated?null:holder,cardAllowed:false});
      if(result.success)s.ledgerOwner="courier";else s.courier.failedSeizures++;
    }else if(choice==="bargain"){s.metrics.bargain++; // Offer, not forced agreement: party may accept only if no ledger lost and fire still unresolved; explicit fixture policy.
       if(s.ledgerOwner==="investigator"&&!s.objectives.fire){s.objectives.agreement=true;if(s.log)s.log.push({exchange:ex,actor:"courier",intent:"bargain",accepted:true})}
       else{s.courier.withdrawn=true;s.metrics.withdrawal++}
    }else{s.metrics.wait++;if(!seizePossible&&ex===2){s.courier.withdrawn=true;s.metrics.withdrawal++}}
  }
  if(!s.objectives.anchor){
   let p=s.pc.find(p=>s.exposed.includes(p.id)&&p.injury!=="serious"&&!p.retreated);
   if(p){let a=doAction(s,d,{actor:s.echo,intent:"interfere",rating:0,target:18,exchange:ex,variant,policy,high:false,cardAllowed:false});
     if(a.success){if(has(s,d,p,"Not Today")){use(s,d,p,"Not Today");p.injury="minor";s.metrics.minor++}else{p.injury="serious";s.metrics.serious++}}
   }
  }
  for(const k of Object.keys(start))requireThat(!start[k]||s.objectives[k],"objective reversed");
  invariant(s,d);if(s.objectives.rescue&&s.objectives.fire&&s.objectives.anchor&&s.objectives.evacuation)break
 }
 const supported=new Set(["Against the Odds","Second Chance","One Last Effort","Better Together","Not Today"]);s.metrics.unsupportedHeld=s.pc.flatMap(p=>p.hand).filter(id=>!supported.has(d.agency.find(c=>c.id===id).name)).length;
 const o=s.objectives;return {joint:+(o.rescue&&o.fire&&o.anchor&&o.evacuation),rescue:+o.rescue,fire:+o.fire,anchor:+o.anchor,evacuation:+o.evacuation,ledgerLost:+(s.ledgerOwner==="courier"),agreement:+o.agreement,pcRemaining:s.pc.reduce((n,p)=>n+p.pool,0),npcRemaining:s.courier.pool,exchanges,...s.metrics,...(trace?{finalState:s}: {})}
}

function tests(d){
 let n=0;const yes=(x,m)=>{requireThat(x,m);n++};
 const fixed=(a,b,v,legal=true)=>{let actor={pool:a,eligible:true},counter={pool:b,eligible:true};let o=resolveAction({rating:5,target:18,dice:(c)=>c==="initial"?8:1,actor,counter,variant:v,legal});return {o,actor,counter}};
 let t=fixed(1,1,"A");yes(t.o.success&&t.o.rolls===2&&t.actor.pool===0&&t.counter.pool===1,"control/floor");
 t=fixed(1,1,"B");yes(!t.o.success&&t.o.rolls===1&&t.o.canceled===1&&t.counter.pool===0,"B cancel before roll");
 t=fixed(2,2,"B");yes(t.o.success&&t.o.canceled===1&&t.actor.pool===0&&t.counter.pool===1,"B cap");
 t=fixed(2,2,"C");yes(!t.o.success&&t.o.canceled===2&&t.o.rolls===1,"C cap");
 t=fixed(2,2,"C",false);yes(t.o.blocked&&t.actor.pool===2&&t.counter.pool===2&&t.o.rolls===0,"known blocked");
 let a={pool:1,eligible:true};let b={pool:0,eligible:false};let res=resolveAction({rating:0,target:25,dice:c=>c==="initial"?15:10,actor:a,counter:b,variant:"C"});yes(res.success&&res.rolls===2&&a.pool===1,"natural extension not countered");
 // Reciprocal operation uses same resolver and same numbers, irrespective of actor label.
 let npc={id:"courier",pool:1,eligible:true},pc={id:"investigator",pool:1,eligible:true};res=resolveAction({rating:5,target:18,dice:c=>c==="initial"?8:1,actor:npc,counter:pc,variant:"B"});yes(res.canceled===1&&pc.pool===0&&npc.pool===0,"reciprocity");
 let s=newState(d,1927);for(let i=0;i<100;i++)reward(s,d,s.pc[i%5]);invariant(s,d);yes(s.pc.every(p=>p.hand.length===3)&&s.metrics.reshuffles>0,"finite hand and reshuffle");
 // Hidden incompatible anchor never manifests in runs, including numerically successful execution.
 let hidden=simulate(d,{seed:1927,variant:"A",policy:"greedy",courierPolicy:"strategic",actualAnchor:false,trace:true});yes(hidden.anchor===0&&hidden.inert>0,"hidden inert");
 let one={seed:1931,variant:"B",policy:"stakes-sensitive",courierPolicy:"immediate",actualAnchor:true,trace:true};yes(JSON.stringify(simulate(d,one))===JSON.stringify(simulate(d,one)),"replay");
 // Protection check is a card transition, no separate damage roll.
 let p=s.pc[0],id=d.agency.find(c=>c.name==="Not Today").id;for(const other of s.pc)other.hand=other.hand.filter(x=>x!==id);s.agency.draw=s.agency.draw.filter(x=>x!==id);s.agency.discard=s.agency.discard.filter(x=>x!==id);if(p.hand.length===3)s.agency.discard.push(p.hand.pop());p.hand.push(id);use(s,d,p,"Not Today");p.injury="minor";invariant(s,d);yes(p.injury==="minor"&&!has(s,d,p,"Not Today"),"protection conservation");
 return n
}

function experiment(d,n=500){
 let testsPassed=tests(d),cells=[];
 for(const actualAnchor of [true,false])for(const variant of ["A","B","C"])for(const policy of ["greedy","stakes-sensitive"])for(const courierPolicy of ["immediate","strategic"]){
  let sums={};for(let i=0;i<n;i++){let z=simulate(d,{seed:1927+i,variant,policy,courierPolicy,actualAnchor});for(const [k,v] of Object.entries(z))sums[k]=(sums[k]||0)+v}
  cells.push({actualAnchor,variant,policy,courierPolicy,n,sums,means:Object.fromEntries(Object.entries(sums).map(([k,v])=>[k,+(v/n).toFixed(5)]))})
 }
 return {status:"executed bounded scene pilot; not complete game or approved balance",testsPassed,nPerCell:n,histories:cells.length*n,cells}
}
export {resolveAction,simulate,tests,experiment};
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){const d=JSON.parse(readFileSync(new URL('./cards.json',import.meta.url),'utf8'));const mode=process.argv[2]||'--run';if(mode==='--test')console.log(JSON.stringify({testsPassed:tests(d)}));else if(mode==='--trace')console.log(JSON.stringify(simulate(d,{seed:Number(process.argv[3]||1927),variant:'B',policy:'stakes-sensitive',courierPolicy:'strategic',actualAnchor:true,trace:true}),null,2));else if(mode==='--run'){let n=Number(process.argv[3]||500);requireThat(Number.isInteger(n)&&n>0,'sample size');console.log(JSON.stringify(experiment(d,n),null,2))}else throw Error('unknown mode')}
