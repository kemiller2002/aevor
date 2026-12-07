# Strategic patience and rapid execution experiment 0.1
Date: 2026-12-05. Status: executed synthetic campaign experiment; no numerical canon, human playtest, cosmological validation or finalized Great Old One profiles. Owner direction: ancient beings wait for favorable conditions, plan and test, but can act quickly when needed.

## Continuity
Read current main ancient-foreknowledge-and-epoch-preparation.md, three-preparations-campaign-experiment-0.1.md, finite-information-and-epoch-transition.md, finite-surplus-and-planar-capacity.md. Keep immutable laws distinct from evolving conditions; no universal clock; historical information may be repurposed, not eternally guaranteed; loss of access differs from actual loss. Great Old Ones respond to reindexing, do not cause it; no universal fear, foresight, infallibility or latency. This is a local decision experiment, not the separate cosmological phase-transition or three-agent allocation model.

## Method
10,000 common synthetic scenarios, seeded LCG 20261205; 32 local rounds, opportunity begins uniformly at rounds 10–25 and lasts 1–5 rounds. Four candidate routes across two families: each family survives with probability .75, each member is conditionally compatible with probability .65. This introduces correlated failure. Forecast records are actual stipulated noisy evidence, not automatic access from reversed time. Independent source loss probability .30 with loss round 2–15; temporary channel interruption probability .35 with start round 1–14 and length 4. These affect access to forecast tests, not local sensors; loss of remote source does not delete independent copies. Reference-only policy has not stored remote evidence independently; its references cannot be resolved if source or channel unavailable at planning round 4. Local fallback tests remain available. All policies receive budget 15 abstract units, four tests costing one each in rounds 0–3; local fallback sensitivity and specificity .55, remote .80. Rank tested options by proportion of positive readings, tie by index. Build at round 4 for three units per prepared option; deployment costs two per attempt and consumes that contingency even on failure. Preparation fixed at four rounds for control; horizon not yet independently varied. Beginning round 5, local sensing has .90 sensitivity, .08 false-positive rate unless otherwise stated; observation is free in this fixture. Completion must occur inside the opportunity with a compatible route; outside-window failures do not necessarily imply physical damage. The agent cannot interrupt pending actions, rebuild after round 4 or invent new routes. Decision delay and execution delay add, so equal results for equal total latency are expected, not evidence they are equivalent in general. Fixed schedule acts at/after 16 as soon as possible. Survey intervention reveals actual compatibility of already prepared routes at opening (idealized accurate local information); block removes one random route at opening, including pending deployment. Neither changes earlier evidence. No actual world topology, resource recovery, magic resistance, temporal causation, inter-entity competition, or physical externalities simulated. Results depend on selected distributions and rules; equal maximum budget is not equal expenditure. No claim that these percentages describe Aevor.

## Executed results
Success is fraction of trials completing a compatible deployment in-window. Spent, premature and failed are averages per trial; premature is completions before opening, failed is incompatible completions inside window. Completions after closure and pending past horizon are not counted in either failure subtype. 
```json
{
  "policies": {
    "prepared": {
      "n": 10000,
      "success": 0.4329,
      "spent": 13.4502,
      "premature": 0.8275,
      "failed": 0.243
    },
    "slowDecision": {
      "n": 10000,
      "success": 0.197,
      "spent": 13.4456,
      "premature": 0.5635,
      "failed": 0.0962
    },
    "slowExecution": {
      "n": 10000,
      "success": 0.197,
      "spent": 13.4456,
      "premature": 0.5635,
      "failed": 0.0962
    },
    "sparseObservation": {
      "n": 10000,
      "success": 0.3231,
      "spent": 11.9594,
      "premature": 0.2049,
      "failed": 0.1388
    },
    "fixedDate": {
      "n": 10000,
      "success": 0.1881,
      "spent": 13.7262,
      "premature": 0.9345,
      "failed": 0.1001
    },
    "singleRoute": {
      "n": 10000,
      "success": 0.1667,
      "spent": 8.9958,
      "premature": 0.5933,
      "failed": 0.1612
    },
    "oneBuild": {
      "n": 10000,
      "success": 0.2402,
      "spent": 8.9958,
      "premature": 0.5933,
      "failed": 0.0877
    },
    "noRetry": {
      "n": 10000,
      "success": 0.2402,
      "spent": 11.9958,
      "premature": 0.5933,
      "failed": 0.0877
    },
    "referenceOnly": {
      "n": 10000,
      "success": 0.4224,
      "spent": 13.4706,
      "premature": 0.8275,
      "failed": 0.2608
    },
    "twoSignals": {
      "n": 10000,
      "success": 0.4165,
      "spent": 11.8854,
      "premature": 0.0616,
      "failed": 0.1834
    },
    "higherSpecificity": {
      "n": 10000,
      "success": 0.6072,
      "spent": 12.585,
      "premature": 0.1112,
      "failed": 0.3081
    },
    "highSpecificitySlow": {
      "n": 10000,
      "success": 0.1417,
      "spent": 12.3528,
      "premature": 0.08,
      "failed": 0.0612
    }
  },
  "windows": {
    "short": {
      "n": 3946,
      "success": 0.24505828687278255,
      "spent": 13.536746071971617,
      "premature": 0.8421186011150532,
      "failed": 0.13127217435377597
    },
    "long": {
      "n": 4050,
      "success": 0.5553086419753086,
      "spent": 13.397037037037038,
      "premature": 0.8195061728395062,
      "failed": 0.3224691358024691
    },
    "confirmedShort": {
      "n": 3946,
      "success": 0.024328433857070453,
      "spent": 11.195134313228586,
      "premature": 0.06132792701469843,
      "failed": 0.011150532184490624
    },
    "confirmedLong": {
      "n": 4050,
      "success": 0.7125925925925926,
      "spent": 12.494814814814815,
      "premature": 0.06320987654320988,
      "failed": 0.32814814814814813
    },
    "specificShort": {
      "n": 3946,
      "success": 0.3157627977698936,
      "spent": 12.406994424733908,
      "premature": 0.10846426761277243,
      "failed": 0.13253928028383172
    }
  },
  "interventions": {
    "survey": {
      "n": 10000,
      "success": 0.4416,
      "spent": 13.3854,
      "premature": 0.8275,
      "failed": 0.2099
    },
    "block": {
      "n": 10000,
      "success": 0.3693,
      "spent": 13.1612,
      "premature": 0.8275,
      "failed": 0.2172
    }
  },
  "source": {
    "lost": {
      "n": 2813,
      "success": 0.43441166014930677,
      "spent": 13.429079274795592,
      "premature": 0.8489157483114113,
      "failed": 0.22076075364379666
    },
    "lostReference": {
      "n": 2813,
      "success": 0.4105936722360469,
      "spent": 13.46676146462851,
      "premature": 0.8489157483114113,
      "failed": 0.2563099893352293
    },
    "earlyLoss": {
      "n": 663,
      "success": 0.4374057315233786,
      "spent": 13.363499245852188,
      "premature": 0.7541478129713424,
      "failed": 0.25037707390648567
    },
    "earlyLossReference": {
      "n": 663,
      "success": 0.3514328808446455,
      "spent": 13.490196078431373,
      "premature": 0.7541478129713424,
      "failed": 0.3740573152337858
    }
  },
  "noViable": 1143
}
```

## Interpretation
The prepared policy and alternatives share identical worlds. More diverse evidence helps versus repeated testing of one route (compare singleRoute with oneBuild; both build one). Preparing a second contingency and permitting its use helps relative to oneBuild/noRetry, at greater actual expenditure. The fixed schedule is a deliberately simple baseline, not a proof all calendar-based strategies are poor. Slow decision and slow execution each add three local rounds, causing identical outcomes because the model combines delays. Short windows penalize total delay. More frequent observation improves the baseline but can also expose more false signals, consuming contingencies prematurely. Confirmation delays action and may miss short opportunities; compare confirmedShort and confirmedLong rather than selecting one universal threshold. Higher specificity is a stipulated better sensor, not a free capability or a demonstrated attainable technology. An independently preserved record may help when a source is lost before planning; the archive policy preserves observations, not their truth or source's physical identity. A human survey can reorder remaining contingencies; sabotage can remove an option and reduce real success. Neither guarantees an outcome. Some worlds have no compatible candidate at all. Do not retcon genuine losses as hidden success. The fixture permits opportunities as well as threats; success means only the defined local objective.

## Reproduction
Run the following with a standard JavaScript runtime. Deterministic, no external packages.
```js
function experiment(){
 const N=10000;let s=20261205;const rand=()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s/4294967296};
 const worlds=Array.from({length:N},()=>{const start=10+Math.floor(rand()*16),len=1+Math.floor(rand()*5),family=[rand()>.25,rand()>.25],ok=Array.from({length:4},(_,i)=>family[i>>1]&&rand()<.65),source=rand()<.3?2+Math.floor(rand()*14):99,gap=rand()<.35?1+Math.floor(rand()*14):99;return {start,len,ok,source,gap,tests:Array.from({length:4},()=>Array.from({length:4},rand)),signals:Array.from({length:32},rand),block:Math.floor(rand()*4)}});
 const base={trigger:true,lag:0,exec:1,cadence:1,breadth:4,builds:2,retry:true,archive:true,confirm:1,falseRate:.08};
 const policies={prepared:base,slowDecision:{...base,lag:3},slowExecution:{...base,exec:4},sparseObservation:{...base,cadence:4},fixedDate:{...base,trigger:false},singleRoute:{...base,breadth:1,builds:1},oneBuild:{...base,builds:1},noRetry:{...base,retry:false},referenceOnly:{...base,archive:false},twoSignals:{...base,confirm:2},higherSpecificity:{...base,falseRate:.01},highSpecificitySlow:{...base,falseRate:.01,lag:3}};
 function run(w,p,intervention="none"){let money=15,tests=[],plans=[],used=new Set(),pending=null,attempts=0,premature=0,failed=0,success=false,streak=0;const live=t=>t<w.source&&!(t>=w.gap&&t<w.gap+4);
 for(let t=0;t<32;t++){if(t<4){const i=t%p.breadth;if(live(t)){const reading=w.tests[t][i]<(w.ok[i]?.8:.2);tests.push({i,reading});}else {const reading=w.tests[t][i]<(w.ok[i]?.55:.45);tests.push({i,reading,local:true});}money--;}
 if(t===4&&p.builds){const evidence=tests.filter(x=>p.archive||x.local||live(t));const scores=Array.from({length:p.breadth},(_,i)=>{const a=evidence.filter(x=>x.i===i);return {i,score:a.length?a.filter(x=>x.reading).length/a.length:.5}}).sort((a,b)=>b.score-a.score||a.i-b.i);plans=scores.slice(0,p.builds).map(x=>x.i);money-=3*plans.length;}
 if(intervention==="survey"&&t===w.start&&plans.length){plans.sort((a,b)=>Number(w.ok[b])-Number(w.ok[a]));}
 if(intervention==="block"&&t===w.start){plans=plans.filter(i=>i!==w.block);}
 if(pending&&pending.finish===t){attempts++;const inWindow=t>=w.start&&t<w.start+w.len;const usable=w.ok[pending.i]&&!(intervention==="block"&&t>=w.start&&pending.i===w.block);if(inWindow&&usable){success=true;break;}if(t<w.start)premature++;else if(inWindow)failed++;pending=null;if(!p.retry)break;}
 if(t<5||pending||money<2||(!p.retry&&attempts))continue;
 const ready=plans.find(i=>!used.has(i));if(ready===undefined)continue;
 const active=t>=w.start&&t<w.start+w.len;const signal=w.signals[t]<(active?.9:p.falseRate);
 if(t%p.cadence===0)streak=signal?streak+1:0;
 const act=p.trigger?(t%p.cadence===0&&streak>=p.confirm):(t>=16);
 if(act){used.add(ready);money-=2;pending={i:ready,finish:t+p.lag+p.exec};streak=0;}
 }return {success:+success,spent:15-money,attempts,premature,failed};}
 function agg(p,intervention="none",subset=worlds){const rows=subset.map(w=>run(w,p,intervention));return {n:rows.length,success:rows.reduce((a,x)=>a+x.success,0)/rows.length,spent:rows.reduce((a,x)=>a+x.spent,0)/rows.length,premature:rows.reduce((a,x)=>a+x.premature,0)/rows.length,failed:rows.reduce((a,x)=>a+x.failed,0)/rows.length};}
 const short=worlds.filter(w=>w.len<=2),long=worlds.filter(w=>w.len>=4),early=worlds.filter(w=>w.source<=4),lost=worlds.filter(w=>w.source<=w.start);
 return {policies:Object.fromEntries(Object.entries(policies).map(([k,p])=>[k,agg(p)])),windows:{short:agg(base,"none",short),long:agg(base,"none",long),confirmedShort:agg(policies.twoSignals,"none",short),confirmedLong:agg(policies.twoSignals,"none",long),specificShort:agg(policies.higherSpecificity,"none",short)},interventions:{survey:agg(base,"survey"),block:agg(base,"block")},source:{lost:agg(base,"none",lost),lostReference:agg(policies.referenceOnly,"none",lost),earlyLoss:agg(base,"none",early),earlyLossReference:agg(policies.referenceOnly,"none",early)},noViable:worlds.filter(w=>!w.ok.some(Boolean)).length};
}
console.log(JSON.stringify(experiment(),null,2));
```

## Campaign applications (proposals)
Differentiate planning horizon, observation cadence, evidence confidence, experimental breadth, prepared redundancy, decision latency, execution latency, opportunity duration, and adaptability. A dormant apparatus may be waiting for a condition, not broken or abandoned; sudden activity may be prepared execution, not panic. A failed trial may still provide useful knowledge but its losses stand. A being can be patient in commitment while rapid in execution. Players can contribute novel evidence, alter an anchor or remove a real fallback, or choose not to interfere. Preserve independently discoverable clues to dependencies and triggers; no arbitrary invulnerability or obligatory cosmic plot. Proposed profiles: broad experimentalist, deep specialist, patient observer, rapid executor, contingency architect, preservationist. These are dispositions, not classes or species-wide rules.
Next test: endogenous learning, longer and varied preparation horizons, explicit cost of monitoring and verification, correlated contingency losses, recovery and resistance, multiple competing entities with distinct objectives and noncooperative outcomes; evaluate the Three Preparations under the same environments. Separate phase-transition research remains open.
