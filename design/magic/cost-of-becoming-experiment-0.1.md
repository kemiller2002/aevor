# The Cost of Becoming: cognitive and perceptual transformation experiment 0.1

Date: 2026-12-05. Status: executed synthetic campaign experiment and exploratory design, not approved new canon, numerical mechanics, real cognitive science, or human playtest.

## Continuity
Owner direction: Great Old Ones may originate independently, forget their names, transform countless times, and have unrecognizably changed conscience; advancement is a long staircase requiring time and stamina without a guaranteed summit. See disconnected-ancient-origins-and-knowledge-economics-experiment-0.1.md, unending-staircase-of-ancient-transformation.md, unending-staircase-experiment-0.1.md, ancient-foreknowledge-and-epoch-preparation.md, ../cosmology/cumulative-historical-identity.md and finite-information-and-epoch-transition.md. Historical identity is cumulative, not a claim that all source information survives or consciousness continuity is guaranteed. Immutable natural laws remain distinct from changing conditions. Ancient beings need not share a species, cognition, morality, origin, or temporal frame. They remain capable of genuine loss and rapid action.

## Exploratory conceptual distinctions
Access to information, procedural understanding, conceptual understanding, direct experience, practical mastery and active capability differ. Some particular discoveries may require a faculty not currently possessed; it does not follow that all knowledge requires self-transformation, that direct experience always exceeds abstraction, or that indirect instruments cannot make discoveries. Candidate alternatives: unchanged research with external collaborators, instrumentation/translation, replacing a faculty, augmenting a faculty, reversible reconfiguration, distributed or temporary manifestation. A transformation can enable a new perspective while reducing accessibility to old conditions, introducing resource or support dependencies, or changing priorities. Preserve distinctions among consciousness, conscience, memory, motivation, capability, embodiment and identity. No universal rule that knowledge causes madness, advanced beings lose empathy, or different perception makes one superior.

## Executed model
10,000 matched environments, 48 local action rounds, six policies, four environment/budget combinations: 240,000 trajectories in final model. Deterministic seed 20261205. Three abstract faculty pairs, initially old faculties only. Research opportunities require an old faculty (35%), a new faculty (40%), or old and new in conjunction (25%); domain indices uniform and can coincide. New/cross opportunities generate a unique discovery type on a successful encounter with probability .45; repeat findings of the same type do not increase distinct discoveries. This is a toy opportunity count, not a model of actual scientific cognition. Each pair offered once, at rounds 0,12,24 in randomized order. Transformation cost and completion delays: replacement 2/2, augmentation 4/4, mediation 2/2, reversible 3/3; mixed takes augmentation then replacement then reversible. Unchanged attempts none. Budget 9 normally, 12 in sensitivity. Cost spent at attempt, no retry/refund. Attempt succeeds if compat<.85 and failure>=.10, identical for all modalities; otherwise returns old, with downtime and lost budget. Pending work suspends that faculty until completion. Replacement provides new only; augmentation retains old plus new subject to support; mediation uses external mechanism with same functional access but distinct assumed support risk; reversible starts new and can switch at the cost of missing current opportunity, cannot simultaneously express incompatible states of same faculty. Reversible switches are counted separately and have no extra budget charge. No claim that switches are always this costly; one missed task is an assumption. At round 36, stable environment has no support loss; independent disruption removes new access if local uniform <.10 (augmentation) or <.30 (mediation). Correlated disruption removes new access if common uniform <.15 or local <.05 (augmentation), common <.35 or local <.15 (mediation). Old access survives this particular disruption; replacement and reversible are unaffected by this selected support failure by construction. These differences are stipulated to illustrate tradeoffs, not inferred empirical risks. No actual resource depletion beyond initial budget, shared resistance, identity changes, fatal transformations, scientific competition, repair, adaptive selection, or new opportunity generation modeled. Retained discoveries not erased in this finite experiment; no claim of permanent historical information. A preliminary model made augmentation and mediation mechanically identical except cost/delay and was superseded by this final comparison. Equal maximum budget is not equal actual expenditure.

## Results
Each count below is a mean per trajectory. legacy/novel/cross are successful opportunities; lMiss/nMiss/cMiss missed opportunities. All six sum to 48. discoveries is distinct learned novel/cross types; oldEnd/newEnd/bridgeEnd count accessible faculties at horizon; loss counts new access lost at round 36; spent is abstract budget cost, downtime counts opportunities involving pending faculties.
```json
{
  "stableBudget9": {
    "unchanged": {
      "legacy": 16.8344,
      "novel": 0,
      "cross": 0,
      "lMiss": 0,
      "nMiss": 19.199,
      "cMiss": 11.9666,
      "discoveries": 0,
      "oldEnd": 3,
      "newEnd": 0,
      "bridgeEnd": 0,
      "spent": 0,
      "attempts": 0,
      "failed": 0,
      "switches": 0,
      "downtime": 0,
      "loss": 0
    },
    "replacement": {
      "legacy": 6.9566,
      "novel": 10.4536,
      "cross": 1.645,
      "lMiss": 9.8778,
      "nMiss": 8.7454,
      "cMiss": 10.3216,
      "discoveries": 2.6103,
      "oldEnd": 0.6915,
      "newEnd": 2.3085,
      "bridgeEnd": 0,
      "spent": 6,
      "attempts": 3,
      "failed": 0.6915,
      "switches": 0,
      "downtime": 2.338,
      "loss": 0
    },
    "augmentation": {
      "legacy": 15.8977,
      "novel": 7.7771,
      "cross": 4.7632,
      "lMiss": 0.9367,
      "nMiss": 11.4219,
      "cMiss": 7.2034,
      "discoveries": 3.0922,
      "oldEnd": 3,
      "newEnd": 1.5397,
      "bridgeEnd": 1.5397,
      "spent": 8,
      "attempts": 2,
      "failed": 0.4603,
      "switches": 0,
      "downtime": 3.1209,
      "loss": 0
    },
    "mediation": {
      "legacy": 16.1299,
      "novel": 10.4536,
      "cross": 6.3841,
      "lMiss": 0.7045,
      "nMiss": 8.7454,
      "cMiss": 5.5825,
      "discoveries": 4.2994,
      "oldEnd": 3,
      "newEnd": 2.3085,
      "bridgeEnd": 2.3085,
      "spent": 6,
      "attempts": 3,
      "failed": 0.6915,
      "switches": 0,
      "downtime": 2.338,
      "loss": 0
    },
    "reversible": {
      "legacy": 10.4677,
      "novel": 6.0958,
      "cross": 1.6645,
      "lMiss": 6.3667,
      "nMiss": 13.1032,
      "cMiss": 10.3021,
      "discoveries": 2.1936,
      "oldEnd": 1.754,
      "newEnd": 1.246,
      "bridgeEnd": 0,
      "spent": 9,
      "attempts": 3,
      "failed": 0.6915,
      "switches": 11.6965,
      "downtime": 3.5056,
      "loss": 0
    },
    "mixed": {
      "legacy": 11.6429,
      "novel": 9.2466,
      "cross": 3.4582,
      "lMiss": 5.1915,
      "nMiss": 9.9524,
      "cMiss": 8.5084,
      "discoveries": 3.0548,
      "oldEnd": 1.835,
      "newEnd": 1.9341,
      "bridgeEnd": 0.7691,
      "spent": 9,
      "attempts": 3,
      "failed": 0.6915,
      "switches": 2.6012,
      "downtime": 3.5053,
      "loss": 0
    }
  },
  "independentBudget9": {
    "unchanged": {
      "legacy": 16.8344,
      "novel": 0,
      "cross": 0,
      "lMiss": 0,
      "nMiss": 19.199,
      "cMiss": 11.9666,
      "discoveries": 0,
      "oldEnd": 3,
      "newEnd": 0,
      "bridgeEnd": 0,
      "spent": 0,
      "attempts": 0,
      "failed": 0,
      "switches": 0,
      "downtime": 0,
      "loss": 0
    },
    "replacement": {
      "legacy": 6.9566,
      "novel": 10.4536,
      "cross": 1.645,
      "lMiss": 9.8778,
      "nMiss": 8.7454,
      "cMiss": 10.3216,
      "discoveries": 2.6103,
      "oldEnd": 0.6915,
      "newEnd": 2.3085,
      "bridgeEnd": 0,
      "spent": 6,
      "attempts": 3,
      "failed": 0.6915,
      "switches": 0,
      "downtime": 2.338,
      "loss": 0
    },
    "augmentation": {
      "legacy": 15.8977,
      "novel": 7.5326,
      "cross": 4.6196,
      "lMiss": 0.9367,
      "nMiss": 11.6664,
      "cMiss": 7.347,
      "discoveries": 3.0334,
      "oldEnd": 3,
      "newEnd": 1.3894,
      "bridgeEnd": 1.3894,
      "spent": 8,
      "attempts": 2,
      "failed": 0.4603,
      "switches": 0,
      "downtime": 3.1209,
      "loss": 0.1503
    },
    "mediation": {
      "legacy": 16.1299,
      "novel": 9.3502,
      "cross": 5.7059,
      "lMiss": 0.7045,
      "nMiss": 9.8488,
      "cMiss": 6.2607,
      "discoveries": 3.9704,
      "oldEnd": 3,
      "newEnd": 1.614,
      "bridgeEnd": 1.614,
      "spent": 6,
      "attempts": 3,
      "failed": 0.6915,
      "switches": 0,
      "downtime": 2.338,
      "loss": 0.6945
    },
    "reversible": {
      "legacy": 10.4677,
      "novel": 6.0958,
      "cross": 1.6645,
      "lMiss": 6.3667,
      "nMiss": 13.1032,
      "cMiss": 10.3021,
      "discoveries": 2.1936,
      "oldEnd": 1.754,
      "newEnd": 1.246,
      "bridgeEnd": 0,
      "spent": 9,
      "attempts": 3,
      "failed": 0.6915,
      "switches": 11.6965,
      "downtime": 3.5056,
      "loss": 0
    },
    "mixed": {
      "legacy": 11.6391,
      "novel": 9.1249,
      "cross": 3.4169,
      "lMiss": 5.1953,
      "nMiss": 10.0741,
      "cMiss": 8.5497,
      "discoveries": 3.038,
      "oldEnd": 1.8322,
      "newEnd": 1.8615,
      "bridgeEnd": 0.6937,
      "spent": 9,
      "attempts": 3,
      "failed": 0.6915,
      "switches": 2.5916,
      "downtime": 3.5053,
      "loss": 0.0754
    }
  },
  "correlatedBudget9": {
    "unchanged": {
      "legacy": 16.8344,
      "novel": 0,
      "cross": 0,
      "lMiss": 0,
      "nMiss": 19.199,
      "cMiss": 11.9666,
      "discoveries": 0,
      "oldEnd": 3,
      "newEnd": 0,
      "bridgeEnd": 0,
      "spent": 0,
      "attempts": 0,
      "failed": 0,
      "switches": 0,
      "downtime": 0,
      "loss": 0
    },
    "replacement": {
      "legacy": 6.9566,
      "novel": 10.4536,
      "cross": 1.645,
      "lMiss": 9.8778,
      "nMiss": 8.7454,
      "cMiss": 10.3216,
      "discoveries": 2.6103,
      "oldEnd": 0.6915,
      "newEnd": 2.3085,
      "bridgeEnd": 0,
      "spent": 6,
      "attempts": 3,
      "failed": 0.6915,
      "switches": 0,
      "downtime": 2.338,
      "loss": 0
    },
    "augmentation": {
      "legacy": 15.8977,
      "novel": 7.2952,
      "cross": 4.4608,
      "lMiss": 0.9367,
      "nMiss": 11.9038,
      "cMiss": 7.5058,
      "discoveries": 2.9661,
      "oldEnd": 3,
      "newEnd": 1.237,
      "bridgeEnd": 1.237,
      "spent": 8,
      "attempts": 2,
      "failed": 0.4603,
      "switches": 0,
      "downtime": 3.1209,
      "loss": 0.3027
    },
    "mediation": {
      "legacy": 16.1299,
      "novel": 8.8148,
      "cross": 5.3563,
      "lMiss": 0.7045,
      "nMiss": 10.3842,
      "cMiss": 6.6103,
      "discoveries": 3.8008,
      "oldEnd": 3,
      "newEnd": 1.2724,
      "bridgeEnd": 1.2724,
      "spent": 6,
      "attempts": 3,
      "failed": 0.6915,
      "switches": 0,
      "downtime": 2.338,
      "loss": 1.0361
    },
    "reversible": {
      "legacy": 10.4677,
      "novel": 6.0958,
      "cross": 1.6645,
      "lMiss": 6.3667,
      "nMiss": 13.1032,
      "cMiss": 10.3021,
      "discoveries": 2.1936,
      "oldEnd": 1.754,
      "newEnd": 1.246,
      "bridgeEnd": 0,
      "spent": 9,
      "attempts": 3,
      "failed": 0.6915,
      "switches": 11.6965,
      "downtime": 3.5056,
      "loss": 0
    },
    "mixed": {
      "legacy": 11.636,
      "novel": 9.0112,
      "cross": 3.3702,
      "lMiss": 5.1984,
      "nMiss": 10.1878,
      "cMiss": 8.5964,
      "discoveries": 3.0195,
      "oldEnd": 1.8295,
      "newEnd": 1.7882,
      "bridgeEnd": 0.6177,
      "spent": 9,
      "attempts": 3,
      "failed": 0.6915,
      "switches": 2.5793,
      "downtime": 3.5053,
      "loss": 0.1514
    }
  },
  "correlatedBudget12": {
    "unchanged": {
      "legacy": 16.8344,
      "novel": 0,
      "cross": 0,
      "lMiss": 0,
      "nMiss": 19.199,
      "cMiss": 11.9666,
      "discoveries": 0,
      "oldEnd": 3,
      "newEnd": 0,
      "bridgeEnd": 0,
      "spent": 0,
      "attempts": 0,
      "failed": 0,
      "switches": 0,
      "downtime": 0,
      "loss": 0
    },
    "replacement": {
      "legacy": 6.9566,
      "novel": 10.4536,
      "cross": 1.645,
      "lMiss": 9.8778,
      "nMiss": 8.7454,
      "cMiss": 10.3216,
      "discoveries": 2.6103,
      "oldEnd": 0.6915,
      "newEnd": 2.3085,
      "bridgeEnd": 0,
      "spent": 6,
      "attempts": 3,
      "failed": 0.6915,
      "switches": 0,
      "downtime": 2.338,
      "loss": 0
    },
    "augmentation": {
      "legacy": 15.4356,
      "novel": 9.1103,
      "cross": 5.4346,
      "lMiss": 1.3988,
      "nMiss": 10.0887,
      "cMiss": 6.532,
      "discoveries": 3.879,
      "oldEnd": 3,
      "newEnd": 1.8573,
      "bridgeEnd": 1.8573,
      "spent": 12,
      "attempts": 3,
      "failed": 0.6915,
      "switches": 0,
      "downtime": 4.6666,
      "loss": 0.4512
    },
    "mediation": {
      "legacy": 16.1299,
      "novel": 8.8148,
      "cross": 5.3563,
      "lMiss": 0.7045,
      "nMiss": 10.3842,
      "cMiss": 6.6103,
      "discoveries": 3.8008,
      "oldEnd": 3,
      "newEnd": 1.2724,
      "bridgeEnd": 1.2724,
      "spent": 6,
      "attempts": 3,
      "failed": 0.6915,
      "switches": 0,
      "downtime": 2.338,
      "loss": 1.0361
    },
    "reversible": {
      "legacy": 10.4677,
      "novel": 6.0958,
      "cross": 1.6645,
      "lMiss": 6.3667,
      "nMiss": 13.1032,
      "cMiss": 10.3021,
      "discoveries": 2.1936,
      "oldEnd": 1.754,
      "newEnd": 1.246,
      "bridgeEnd": 0,
      "spent": 9,
      "attempts": 3,
      "failed": 0.6915,
      "switches": 11.6965,
      "downtime": 3.5056,
      "loss": 0
    },
    "mixed": {
      "legacy": 11.636,
      "novel": 9.0112,
      "cross": 3.3702,
      "lMiss": 5.1984,
      "nMiss": 10.1878,
      "cMiss": 8.5964,
      "discoveries": 3.0195,
      "oldEnd": 1.8295,
      "newEnd": 1.7882,
      "bridgeEnd": 0.6177,
      "spent": 9,
      "attempts": 3,
      "failed": 0.6915,
      "switches": 2.5793,
      "downtime": 3.5053,
      "loss": 0.1514
    }
  }
}
```

## Reproduction
```js
function experiment(){
 const N=10000,T=48,D=3;let seed=20261205;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const worlds=Array.from({length:N},()=>({order:[0,1,2].map(d=>({d,v:rnd()})).sort((a,b)=>a.v-b.v).map(x=>x.d),compat:Array.from({length:D},rnd),failure:Array.from({length:D},rnd),common:rnd(),local:Array.from({length:D},rnd),events:Array.from({length:T},()=>({d:Math.floor(rnd()*D),e:Math.floor(rnd()*D),kind:rnd(),learn:rnd()}))}));
 const policies=["unchanged","replacement","augmentation","mediation","reversible","mixed"];
 const stages={replacement:{cost:2,delay:2},augmentation:{cost:4,delay:4},mediation:{cost:2,delay:2},reversible:{cost:3,delay:3}};
 function run(w,p,shock,limit=9){
  let modes=["old","old","old"],ready=[0,0,0],pending=[null,null,null],state=["old","old","old"],know=new Set(),budget=limit,attempts=0,failed=0,legacy=0,novel=0,cross=0,lMiss=0,nMiss=0,cMiss=0,switches=0,downtime=0,loss=0;
  function supported(d,t){let a=modes[d]==="augmentation";return t<36||shock==="stable"||(shock==="independent"?w.local[d]>=(a?.10:.30):w.common>=(a?.15:.35)&&w.local[d]>=(a?.05:.15));}
  function access(d,which,t){if(t<ready[d])return false;let m=modes[d];if(m==="old")return which==="old";if(m==="replacement")return which==="new";if(m==="augmentation"||m==="mediation")return which==="old"||supported(d,t);if(m==="reversible")return state[d]===which;return false;}
  for(let t=0;t<T;t++){
   if(t===36)for(let d=0;d<D;d++)if(["mediation","augmentation"].includes(modes[d])&&!supported(d,t))loss++;
   for(let d=0;d<D;d++)if(pending[d]&&t===ready[d]){let m=pending[d];pending[d]=null;if(w.compat[d]<.85&&w.failure[d]>=.10){modes[d]=m;state[d]="new";}else{failed++;modes[d]="old";state[d]="old";}}
   if(t%12===0&&t<36&&p!=="unchanged"){
    let d=w.order[t/12],m=p==="mixed"?["augmentation","replacement","reversible"][t/12]:p;
    if(budget>=stages[m].cost){budget-=stages[m].cost;attempts++;pending[d]=m;ready[d]=t+stages[m].delay;}
   }
   let x=w.events[t],kind=x.kind<.35?"old":x.kind<.75?"new":"cross";
   const needs=kind==="cross"?[[x.d,"old"],[x.e,"new"]]:[[x.d,kind]];
   if(needs.some(([d])=>t<ready[d]))downtime++;
   let ok=needs.every(([d,v])=>access(d,v,t));
   if(!ok){
    let targets=needs.filter(([d,v])=>modes[d]==="reversible"&&t>=ready[d]&&state[d]!==v);
    if(targets.length&&needs.every(([d,v])=>access(d,v,t)||targets.some(([a,b])=>a===d&&b===v))&&new Set(needs.map(([d,v])=>d+":"+v)).size===new Set(needs.map(([d])=>d)).size){for(let [d,v] of targets)state[d]=v;switches++;}
   }
   if(ok){
    if(kind==="old")legacy++;else if(kind==="new"){novel++;if(x.learn<.45)know.add("N"+x.d);}else{cross++;if(x.learn<.45)know.add("C"+x.d+":"+x.e);}
   }else{if(kind==="old")lMiss++;else if(kind==="new")nMiss++;else cMiss++;}
  }
  let oldEnd=0,newEnd=0,bridgeEnd=0;for(let d=0;d<D;d++){oldEnd+=+access(d,"old",T);newEnd+=+access(d,"new",T);bridgeEnd+=+(access(d,"old",T)&&access(d,"new",T));}
  return{legacy,novel,cross,lMiss,nMiss,cMiss,discoveries:know.size,oldEnd,newEnd,bridgeEnd,spent:limit-budget,attempts,failed,switches,downtime,loss};
 }
 function agg(p,s,b){let sums={};for(let w of worlds)for(let [k,v] of Object.entries(run(w,p,s,b)))sums[k]=(sums[k]||0)+v;return Object.fromEntries(Object.entries(sums).map(([k,v])=>[k,+(v/N).toFixed(4)]));}
 return Object.fromEntries([["stable",9],["independent",9],["correlated",9],["correlated",12]].map(([s,b])=>[s+"Budget"+b,Object.fromEntries(policies.map(p=>[p,agg(p,s,b)]))]));
}
console.log(JSON.stringify(experiment(),null,2));
```

## Interpretation
Replacement accesses new opportunities while sacrificing old access in this fixture. Mediation preserves familiar capabilities, broadens research, and costs less than augmentation, but exposes acquired access to shared external support failures; augmentation is more costly and slower yet less exposed by assumption. With extra budget augmentation can attempt all three faculties, narrowing the discovery gap; no universal winner. Reversible configuration trades simultaneous access for switch latency; lower success here is partly designed through missed-opportunity cost. Mixed preserves a range of options without assuming total superiority. Unchanged retains old access but cannot pursue the stipulated genuinely inaccessible new opportunities; this baseline deliberately excludes collaboration/instruments. In all cases retained knowledge differs from ability to observe or apply it after a shift. The experiment measures functional opportunities only, not whether a transformed intelligence is numerically or psychologically the same entity.

## Identity thought experiments (not computational)
1. Gradual replacement with continuous functioning: ordinary recognizable traits may vanish over time while historical continuity remains plausible; no universal threshold for becoming another being.
2. Augmentation: entity retains old faculties and acquires a second perspective, but integrated perception may change how it interprets old observations. Capability retention is not personality retention.
3. Temporary manifestation: a distinct cognitive configuration can explore a new environment and report findings. Is it a tool, an aspect, or an independent subject? Depends on actual continuity and agency, not outward behavior.
4. Reconstruction: a faithful record produces a being with the same remembered history. Historical provenance and accurate memories do not alone prove continuing consciousness; source information may eventually be lost. Keep genuine continuity, reconstruction, and duplication separate.
5. Divergent values: before transformation the entity values an obligation; after it no longer does. This is possible, not inevitable, and need not mean malice, irrationality, or loss of agency. Distinguish changes in goals from ability to fulfill them.
6. Irreversible failure: an entity can lose a faculty, support relation, or continuity during transformation; greater sophistication does not confer immunity. No exact consciousness criterion decided.

## Proposed campaign: The Last Familiar Thought
An entity is attempting to investigate an emerging planar relation. A direct transformation may make it unable to perceive a familiar reality in its present manner. An external intermediary offers an alternative, but depends on a route threatened by the shift. Human investigators can supply independent observations, reveal a hidden dependency, propose a reversible trial, act as translators, or decline involvement. The entity may judge gains and losses differently from humanity. No mandated villain, predetermined outcome, universally necessary sacrifice, or assumption that all ancient beings share this path. Ancient beings may have long prepared and act quickly when the necessary conditions emerge. A previous promise may still matter, or changed priorities may complicate it. Preserve actual player influence and real failures.

## Next experiment
Model transformations as changes to an evolving discovery graph, with heterogeneous faculty architectures, different local environments, retained records versus retained understanding, maintenance and resistance, endogenous discoveries, adaptive alternatives, and explicit competing candidate identity mechanisms. Compare gradual continuity, interruption and reconstruction, distributed agency and memory loss without selecting a metaphysical rule prematurely. Test whether a being can anticipate changes in its own objectives and whether safeguards remain meaningful when its evaluation criteria change. No universal compulsory corruption or madness.
