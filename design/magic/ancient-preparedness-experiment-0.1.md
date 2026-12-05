# Ancient preparedness and patient optionality experiment 0.1
Date: 2026-12-05. Executed synthetic matched strategy comparison, not canonical entity capabilities or empirical probabilities. Companion: ancient-experimentation-and-patient-optionality.md; ancient-cognition-and-temporal-perspective.md; opposing-temporal-observers-experiment-0.1.md; cosmological-phase-transition-experiment-0.1.md; ../cosmology/primordial-epoch-transition-candidates.md.

## Question
Can many inexpensive experiments outperform concentrated investment or costly prediction? Compare separately continuity of some capability, original manifestation continuity, retained archive records and access to the emerging dominant domain. No universal reward function. No Great Old One causes the transition.

## Assumptions
Each scenario has 20 dependency domains, one emerging focal domain, 1,000 resource units per strategy. Domain failure shared by all attempts in that domain; global failure disables all new operational manifestations. Archive survival follows a separate rule, including possible survival despite global failure. Nonfocal attempts have 12% compatibility probability. Individual success conditional on compatibility and surviving domain: probe .025; robust .75; targeted .48; late .65. These rates are stipulated, not calibrated. Original manifestation continuity only represented by successful robust investment or passive original baseline; other strategies intentionally do not attempt that objective. Archive preservation explicitly pursued only by preservationist and passive baseline. Archive counts are records, not identical value or completeness. Predictor spends 200 on imperfect early signals; adaptive spends 100 but receives the same early signals (a simplifying asymmetry). Signals may contain false positives; ranking ties use common seeded random values. Late information is supplied to opportunist/adaptive at no additional observation cost; late access requires an open domain. No waiting maintenance, time-dependent erosion, explicit history donor budget or interference between strategies; each is evaluated counterfactually on same external scenario. Experiments are condition-triggered and fixed allocations, not autonomous ancient cognitive agents; no actual epoch transition dynamics or causal feedback. No universal clock. All investment costs charged even if attempt fails or late route closed. Passive retains all budget and has stipulated natural baseline continuity/archive. Other strategies don't inherit passive original baseline; interpret as distinct operational strategy definitions, not strictly identical initial manifestation endowment. Equal initial resource budget is not equal effectiveness or identical objectives. No universal dominance claim. Random seed reuse across strategy/configuration supports matched comparisons; pseudo-random samples not real-world evidence.

## Executed results
8 configurations × 1,000 seeded scenarios × 7 strategies = 56,000 strategy evaluations; 1,000 underlying seeds matched across configurations. Mean metrics continuity, original and novel are proportions; knowledge, active, remaining, attempts and lateMiss are mean counts. Budget assertions passed for each evaluation; not independent scientific validation.
```json
[
  {
    "name": "baseline",
    "results": {
      "Experimentalist": {
        "continuity": 0.951,
        "original": 0,
        "novel": 0.618,
        "knowledge": 0,
        "active": 3.413,
        "remaining": 0,
        "attempts": 1000,
        "lateMiss": 0
      },
      "Architect": {
        "continuity": 0.671,
        "original": 0.579,
        "novel": 0.309,
        "knowledge": 0,
        "active": 1.052,
        "remaining": 0,
        "attempts": 10,
        "lateMiss": 0
      },
      "Preservationist": {
        "continuity": 0.212,
        "original": 0.184,
        "novel": 0.082,
        "knowledge": 25.521,
        "active": 0.227,
        "remaining": 0,
        "attempts": 42,
        "lateMiss": 0
      },
      "Predictor": {
        "continuity": 0.79,
        "original": 0,
        "novel": 0.562,
        "knowledge": 0,
        "active": 3.274,
        "remaining": 0,
        "attempts": 20,
        "lateMiss": 0
      },
      "Opportunist": {
        "continuity": 0.768,
        "original": 0,
        "novel": 0.549,
        "knowledge": 0,
        "active": 2.221,
        "remaining": 0,
        "attempts": 20,
        "lateMiss": 5.952
      },
      "Adaptive": {
        "continuity": 0.876,
        "original": 0.605,
        "novel": 0.707,
        "knowledge": 0,
        "active": 2.295,
        "remaining": 0,
        "attempts": 209,
        "lateMiss": 1.172
      },
      "Passive": {
        "continuity": 0.29,
        "original": 0.29,
        "novel": 0,
        "knowledge": 0.545,
        "active": 0,
        "remaining": 1000,
        "attempts": 0,
        "lateMiss": 0
      }
    }
  },
  {
    "name": "correlated failures",
    "results": {
      "Experimentalist": {
        "continuity": 0.739,
        "original": 0,
        "novel": 0.287,
        "knowledge": 0,
        "active": 1.487,
        "remaining": 0,
        "attempts": 1000,
        "lateMiss": 0
      },
      "Architect": {
        "continuity": 0.42,
        "original": 0.356,
        "novel": 0.167,
        "knowledge": 0,
        "active": 0.524,
        "remaining": 0,
        "attempts": 10,
        "lateMiss": 0
      },
      "Preservationist": {
        "continuity": 0.092,
        "original": 0.081,
        "novel": 0.034,
        "knowledge": 25.521,
        "active": 0.095,
        "remaining": 0,
        "attempts": 42,
        "lateMiss": 0
      },
      "Predictor": {
        "continuity": 0.421,
        "original": 0,
        "novel": 0.254,
        "knowledge": 0,
        "active": 1.497,
        "remaining": 0,
        "attempts": 20,
        "lateMiss": 0
      },
      "Opportunist": {
        "continuity": 0.448,
        "original": 0,
        "novel": 0.257,
        "knowledge": 0,
        "active": 1.031,
        "remaining": 0,
        "attempts": 20,
        "lateMiss": 5.952
      },
      "Adaptive": {
        "continuity": 0.543,
        "original": 0.315,
        "novel": 0.324,
        "knowledge": 0,
        "active": 1.06,
        "remaining": 0,
        "attempts": 209,
        "lateMiss": 1.172
      },
      "Passive": {
        "continuity": 0.121,
        "original": 0.121,
        "novel": 0,
        "knowledge": 0.545,
        "active": 0,
        "remaining": 1000,
        "attempts": 0,
        "lateMiss": 0
      }
    }
  },
  {
    "name": "global failures",
    "results": {
      "Experimentalist": {
        "continuity": 0.681,
        "original": 0,
        "novel": 0.437,
        "knowledge": 0,
        "active": 2.447,
        "remaining": 0,
        "attempts": 1000,
        "lateMiss": 0
      },
      "Architect": {
        "continuity": 0.485,
        "original": 0.418,
        "novel": 0.224,
        "knowledge": 0,
        "active": 0.761,
        "remaining": 0,
        "attempts": 10,
        "lateMiss": 0
      },
      "Preservationist": {
        "continuity": 0.148,
        "original": 0.131,
        "novel": 0.057,
        "knowledge": 21.224,
        "active": 0.161,
        "remaining": 0,
        "attempts": 42,
        "lateMiss": 0
      },
      "Predictor": {
        "continuity": 0.573,
        "original": 0,
        "novel": 0.405,
        "knowledge": 0,
        "active": 2.339,
        "remaining": 0,
        "attempts": 20,
        "lateMiss": 0
      },
      "Opportunist": {
        "continuity": 0.549,
        "original": 0,
        "novel": 0.391,
        "knowledge": 0,
        "active": 1.571,
        "remaining": 0,
        "attempts": 20,
        "lateMiss": 6.08
      },
      "Adaptive": {
        "continuity": 0.631,
        "original": 0.434,
        "novel": 0.501,
        "knowledge": 0,
        "active": 1.629,
        "remaining": 0,
        "attempts": 209,
        "lateMiss": 1.205
      },
      "Passive": {
        "continuity": 0.213,
        "original": 0.213,
        "novel": 0,
        "knowledge": 0.543,
        "active": 0,
        "remaining": 1000,
        "attempts": 0,
        "lateMiss": 0
      }
    }
  },
  {
    "name": "poor prediction",
    "results": {
      "Experimentalist": {
        "continuity": 0.938,
        "original": 0,
        "novel": 0.607,
        "knowledge": 0,
        "active": 3.401,
        "remaining": 0,
        "attempts": 1000,
        "lateMiss": 0
      },
      "Architect": {
        "continuity": 0.634,
        "original": 0.553,
        "novel": 0.318,
        "knowledge": 0,
        "active": 0.969,
        "remaining": 0,
        "attempts": 10,
        "lateMiss": 0
      },
      "Preservationist": {
        "continuity": 0.209,
        "original": 0.178,
        "novel": 0.08,
        "knowledge": 25.574,
        "active": 0.222,
        "remaining": 0,
        "attempts": 42,
        "lateMiss": 0
      },
      "Predictor": {
        "continuity": 0.646,
        "original": 0,
        "novel": 0.162,
        "knowledge": 0,
        "active": 1.607,
        "remaining": 0,
        "attempts": 20,
        "lateMiss": 0
      },
      "Opportunist": {
        "continuity": 0.773,
        "original": 0,
        "novel": 0.543,
        "knowledge": 0,
        "active": 2.128,
        "remaining": 0,
        "attempts": 20,
        "lateMiss": 6.004
      },
      "Adaptive": {
        "continuity": 0.83,
        "original": 0.397,
        "novel": 0.571,
        "knowledge": 0,
        "active": 1.809,
        "remaining": 0,
        "attempts": 209,
        "lateMiss": 1.217
      },
      "Passive": {
        "continuity": 0.265,
        "original": 0.265,
        "novel": 0,
        "knowledge": 0.545,
        "active": 0,
        "remaining": 1000,
        "attempts": 0,
        "lateMiss": 0
      }
    }
  },
  {
    "name": "excellent prediction",
    "results": {
      "Experimentalist": {
        "continuity": 0.937,
        "original": 0,
        "novel": 0.6,
        "knowledge": 0,
        "active": 3.424,
        "remaining": 0,
        "attempts": 1000,
        "lateMiss": 0
      },
      "Architect": {
        "continuity": 0.668,
        "original": 0.584,
        "novel": 0.314,
        "knowledge": 0,
        "active": 1.028,
        "remaining": 0,
        "attempts": 10,
        "lateMiss": 0
      },
      "Preservationist": {
        "continuity": 0.226,
        "original": 0.185,
        "novel": 0.081,
        "knowledge": 25.741,
        "active": 0.233,
        "remaining": 0,
        "attempts": 42,
        "lateMiss": 0
      },
      "Predictor": {
        "continuity": 0.901,
        "original": 0,
        "novel": 0.84,
        "knowledge": 0,
        "active": 4.528,
        "remaining": 0,
        "attempts": 20,
        "lateMiss": 0
      },
      "Opportunist": {
        "continuity": 0.775,
        "original": 0,
        "novel": 0.539,
        "knowledge": 0,
        "active": 2.154,
        "remaining": 0,
        "attempts": 20,
        "lateMiss": 6.016
      },
      "Adaptive": {
        "continuity": 0.906,
        "original": 0.743,
        "novel": 0.817,
        "knowledge": 0,
        "active": 2.629,
        "remaining": 0,
        "attempts": 209,
        "lateMiss": 1.208
      },
      "Passive": {
        "continuity": 0.302,
        "original": 0.302,
        "novel": 0,
        "knowledge": 0.545,
        "active": 0,
        "remaining": 1000,
        "attempts": 0,
        "lateMiss": 0
      }
    }
  },
  {
    "name": "brief opportunities",
    "results": {
      "Experimentalist": {
        "continuity": 0.951,
        "original": 0,
        "novel": 0.618,
        "knowledge": 0,
        "active": 3.413,
        "remaining": 0,
        "attempts": 1000,
        "lateMiss": 0
      },
      "Architect": {
        "continuity": 0.671,
        "original": 0.579,
        "novel": 0.309,
        "knowledge": 0,
        "active": 1.052,
        "remaining": 0,
        "attempts": 10,
        "lateMiss": 0
      },
      "Preservationist": {
        "continuity": 0.212,
        "original": 0.184,
        "novel": 0.082,
        "knowledge": 25.521,
        "active": 0.227,
        "remaining": 0,
        "attempts": 42,
        "lateMiss": 0
      },
      "Predictor": {
        "continuity": 0.79,
        "original": 0,
        "novel": 0.562,
        "knowledge": 0,
        "active": 3.274,
        "remaining": 0,
        "attempts": 20,
        "lateMiss": 0
      },
      "Opportunist": {
        "continuity": 0.165,
        "original": 0,
        "novel": 0.083,
        "knowledge": 0,
        "active": 0.336,
        "remaining": 0,
        "attempts": 20,
        "lateMiss": 17.96
      },
      "Adaptive": {
        "continuity": 0.816,
        "original": 0.605,
        "novel": 0.629,
        "knowledge": 0,
        "active": 1.893,
        "remaining": 0,
        "attempts": 209,
        "lateMiss": 3.597
      },
      "Passive": {
        "continuity": 0.29,
        "original": 0.29,
        "novel": 0,
        "knowledge": 0.545,
        "active": 0,
        "remaining": 1000,
        "attempts": 0,
        "lateMiss": 0
      }
    }
  },
  {
    "name": "open opportunities",
    "results": {
      "Experimentalist": {
        "continuity": 0.951,
        "original": 0,
        "novel": 0.618,
        "knowledge": 0,
        "active": 3.413,
        "remaining": 0,
        "attempts": 1000,
        "lateMiss": 0
      },
      "Architect": {
        "continuity": 0.671,
        "original": 0.579,
        "novel": 0.309,
        "knowledge": 0,
        "active": 1.052,
        "remaining": 0,
        "attempts": 10,
        "lateMiss": 0
      },
      "Preservationist": {
        "continuity": 0.212,
        "original": 0.184,
        "novel": 0.082,
        "knowledge": 25.521,
        "active": 0.227,
        "remaining": 0,
        "attempts": 42,
        "lateMiss": 0
      },
      "Predictor": {
        "continuity": 0.79,
        "original": 0,
        "novel": 0.562,
        "knowledge": 0,
        "active": 3.274,
        "remaining": 0,
        "attempts": 20,
        "lateMiss": 0
      },
      "Opportunist": {
        "continuity": 0.911,
        "original": 0,
        "novel": 0.784,
        "knowledge": 0,
        "active": 3.157,
        "remaining": 0,
        "attempts": 20,
        "lateMiss": 0
      },
      "Adaptive": {
        "continuity": 0.9,
        "original": 0.605,
        "novel": 0.747,
        "knowledge": 0,
        "active": 2.498,
        "remaining": 0,
        "attempts": 209,
        "lateMiss": 0
      },
      "Passive": {
        "continuity": 0.29,
        "original": 0.29,
        "novel": 0,
        "knowledge": 0.545,
        "active": 0,
        "remaining": 1000,
        "attempts": 0,
        "lateMiss": 0
      }
    }
  },
  {
    "name": "poor late evidence",
    "results": {
      "Experimentalist": {
        "continuity": 0.947,
        "original": 0,
        "novel": 0.602,
        "knowledge": 0,
        "active": 3.444,
        "remaining": 0,
        "attempts": 1000,
        "lateMiss": 0
      },
      "Architect": {
        "continuity": 0.651,
        "original": 0.574,
        "novel": 0.31,
        "knowledge": 0,
        "active": 1.016,
        "remaining": 0,
        "attempts": 10,
        "lateMiss": 0
      },
      "Preservationist": {
        "continuity": 0.214,
        "original": 0.175,
        "novel": 0.089,
        "knowledge": 25.619,
        "active": 0.225,
        "remaining": 0,
        "attempts": 42,
        "lateMiss": 0
      },
      "Predictor": {
        "continuity": 0.793,
        "original": 0,
        "novel": 0.554,
        "knowledge": 0,
        "active": 3.319,
        "remaining": 0,
        "attempts": 20,
        "lateMiss": 0
      },
      "Opportunist": {
        "continuity": 0.668,
        "original": 0,
        "novel": 0.201,
        "knowledge": 0,
        "active": 1.419,
        "remaining": 0,
        "attempts": 20,
        "lateMiss": 5.868
      },
      "Adaptive": {
        "continuity": 0.86,
        "original": 0.592,
        "novel": 0.656,
        "knowledge": 0,
        "active": 2.127,
        "remaining": 0,
        "attempts": 209,
        "lateMiss": 1.173
      },
      "Passive": {
        "continuity": 0.294,
        "original": 0.294,
        "novel": 0,
        "knowledge": 0.545,
        "active": 0,
        "remaining": 1000,
        "attempts": 0,
        "lateMiss": 0
      }
    }
  }
]
```

## Reproduce
```javascript
function trial(seed,c){
 let s=seed>>>0;const r=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
 const G=20,N=1000,B=1000, winner=Math.floor(r()*G), global=r()<c.global;
 const domains=Array.from({length:G},(_,g)=>({alive:!global&&r()>=c.correlated,archive:r()<.55,open:r()<c.open,early:r()<c.accuracy,late:r()<c.lateAccuracy}));
 const early=domains.map((d,g)=>d.early?(g===winner?1:0):r()<.15?1:0);
 const late=domains.map((d,g)=>d.late?(g===winner?1:0):r()<.1?1:0);
 const u=Array.from({length:N},()=>[r(),r(),r(),r()]);
 const rank=(signals)=>Array.from({length:G},(_,g)=>g).sort((a,b)=>signals[b]-signals[a]||u[a][3]-u[b][3]);
 const results={};
 for(const strategy of ["Experimentalist","Architect","Preservationist","Predictor","Opportunist","Adaptive","Passive"]){
  let money=B,active=0,knowledge=0,novel=0,original=false,attempts=0,lateMiss=0;
  const invest=(g,cost,kind,index,post=false)=>{
   if(money<cost)throw Error("budget");money-=cost;attempts++;
   const d=domains[g],v=u[index%N],alive=d.alive, viable=g===winner||v[1]<.12;
   if(kind==="archive"){if(v[0]<(d.archive?.85:.4)&&(!global||v[2]<.4))knowledge++;return;}
   if(post&&!d.open){lateMiss++;return;}
   const p=kind==="robust"?.75:kind==="probe"?.025:kind==="target"?.48:.65;
   if(alive&&viable&&v[0]<p){active++;if(g===winner)novel++;if(kind==="robust"&&v[2]<.8)original=true;}
  };
  if(strategy==="Experimentalist"){for(let i=0;i<1000;i++)invest(i%G,1,"probe",i);}
  if(strategy==="Architect"){for(let i=0;i<10;i++)invest((i*2)%G,100,"robust",i);}
  if(strategy==="Preservationist"){for(let i=0;i<40;i++)invest(i%G,20,"archive",i);for(let i=0;i<2;i++)invest(i*10,100,"robust",40+i);}
  if(strategy==="Predictor"){money-=200;const a=rank(early);for(let i=0;i<20;i++)invest(a[i%2],40,"target",i);}
  if(strategy==="Opportunist"){const a=rank(late);for(let i=0;i<20;i++)invest(a[i%5],50,"late",i,true);}
  if(strategy==="Adaptive"){money-=100;for(let i=0;i<200;i++)invest(i%G,1,"probe",i);const a=rank(early);for(let i=0;i<5;i++)invest(a[i%3],100,"robust",200+i);const b=rank(late);for(let i=0;i<4;i++)invest(b[i%4],50,"late",205+i,true);}
  if(strategy==="Passive"){original=!global&&domains[0].alive&&u[0][0]<.35;knowledge=domains[0].archive?1:0;}
  if(money<0||money>B)throw Error("invalid ledger");
  results[strategy]={continuity:active>0||original?1:0,original:original?1:0,novel:novel>0?1:0,knowledge,active,remaining:money,attempts,lateMiss};
 }
 return results;
}
const configs=[{"name":"baseline","global":0.02,"correlated":0.15,"open":0.7,"accuracy":0.7,"lateAccuracy":0.9},{"name":"correlated failures","global":0.02,"correlated":0.65,"open":0.7,"accuracy":0.7,"lateAccuracy":0.9},{"name":"global failures","global":0.3,"correlated":0.15,"open":0.7,"accuracy":0.7,"lateAccuracy":0.9},{"name":"poor prediction","global":0.02,"correlated":0.15,"open":0.7,"accuracy":0.15,"lateAccuracy":0.9},{"name":"excellent prediction","global":0.02,"correlated":0.15,"open":0.7,"accuracy":1,"lateAccuracy":0.9},{"name":"brief opportunities","global":0.02,"correlated":0.15,"open":0.1,"accuracy":0.7,"lateAccuracy":0.9},{"name":"open opportunities","global":0.02,"correlated":0.15,"open":1,"accuracy":0.7,"lateAccuracy":0.9},{"name":"poor late evidence","global":0.02,"correlated":0.15,"open":0.7,"accuracy":0.7,"lateAccuracy":0.15}];
for(const c of configs){let a={};for(let i=1;i<=1000;i++){for(const [k,v] of Object.entries(trial(i,c))){a[k]??={};for(const [m,x] of Object.entries(v))a[k][m]=(a[k][m]||0)+x;}}console.log(c.name,Object.fromEntries(Object.entries(a).map(([k,v])=>[k,Object.fromEntries(Object.entries(v).map(([m,x])=>[m,x/1000]))])));}
```
Analytical JS scratch only; F# production direction unchanged.

## Next
Normalize initial continuity across all strategies and compare mixed portfolios on an efficient frontier. Sweep success-cost curves, forecast signal costs and false positives; add archive deterioration, independent temporal observations, conditional maintenance, sequential learning and opportunity timing. Couple to actual historical donor and topology transition fixtures; compare independent vs common dependencies and distinct entity identities. No named Primordial assigned strategy, no final rule adopted, no human playtest.
