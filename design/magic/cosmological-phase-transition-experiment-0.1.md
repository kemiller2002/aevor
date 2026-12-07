# Cosmological phase transition experiment 0.1
Date: 2026-12-04. Executed seeded computational candidate, not finalized canon. Governing records: cosmology-decision-register.md; cosmological-equilibrium-experiment-0.1.md; planar-reindexing-and-relational-interdependence.md; finite-surplus-and-planar-capacity.md; finite-information-and-epoch-transition.md; ../cosmology/primordial-epoch-transition-candidates.md.

## Question and controls
Previous 1400-run model observed zero qualifying large shifts with passive/pressure-driven drift. Test a different candidate: locally persistent relational modes, incompatibility, finite accessible capacity, completed-history donor stock, and positive neighbor feedback. No global shift command, no ancient agent, no forced plane destruction. A local threshold and two possible configurations are assumptions, not deductions. Compare uncoupled/weak/strong feedback, no growing demand, greater reserve, greater recovery, higher transition cost, demand relief, low persistence and larger network. This is a controlled fixed-population fixture, not a continuation of the earlier birth/death model.

## Model and bookkeeping
48 (or 96) naturally self-sustaining realities; ordinary bound energy outside extra-capacity ledger, unchanged. Each additional relational mode initially old, with four units committed; new mode costs three by default. Transition itself requires one unit, placed in spent/unavailable ledger (not necessarily destroyed energy). Released commitment can fund transition; if not enough, free and donor stock can be drawn, otherwise transition fails. Completed-history donor starts n/2 units; consumption represents repurposing abstract donor capacity, not a claim about precise historical detail or irreversible information erasure. Free reserve n or 2n. Background new commitments request 1–3 units each update; consume free before donor, no partial-unit negative balances. Relief variant ceases new requests after update 69 and releases up to two background units/update; this explicitly imposed demand path is for sensitivity, not a scheduled shift. Pressure = max(0,1-(free+donor)/(initialFree+initialDonor)). Local coupling graph ring nearest and next-nearest plus random link per node; access graph independently assigned old/old and new/new candidate edges with disjoint pair sets, probabilities .12 each; mixed modes inaccessible in fixture. These represent two possible index structures, not literal spatial movement or necessarily actual universal alternatives.
Threshold per node uniform [.66,1.14); local field = pressure + J*neighborNewFraction. Switch old->new when field >= threshold, reverse when field < threshold-hysteresis, subject to budget. Snapshot local fields each relaxation round, sequential index-order allocation for scarce resources. Relax until no changes or 2n rounds; computational ordering, not universal clock or propagation speed. Positive coupling is a hypothesized mechanism; no automatic support/collapse edge or real thermodynamics. Access churn Jaccard distance between adjacent update snapshots; major shift when >=.35 and >=5 changed edges (same criterion as prior study, but fixed population and different topology). Number of flips may count multiple flips per node, not distinct node count. Threshold sensitivity columns omit five-edge minimum; distinguish from primary criterion. End mode share alone does not prove equilibrium. Measure relaxation cap hits, ledger checks, onset, peak and end shares. Same seeds across configurations; fixed n configurations share identical thresholds, graphs and request draws; larger n not paired. Seeds deterministic not empirical independent samples.

## Executed results
```json
[
  {
    "name": "uncoupled",
    "runs": 150,
    "shiftRuns": 108,
    "medianFirstShift": 29,
    "meanLargeSteps": 1.027,
    "meanPeakFlipShare": 0.14,
    "meanMaxChurn": 0.397,
    "meanPeakNewShare": 0.725,
    "meanEndNewShare": 0.725,
    "meanDonorRemaining": 0,
    "meanDenied": 127.373,
    "meanSpent": 34.807,
    "maxRelaxRounds": 1,
    "limitHits": 0,
    "checks": 15000,
    "thresholdSensitivity": [
      {
        "q": 0.25,
        "runs": 150
      },
      {
        "q": 0.35,
        "runs": 108
      },
      {
        "q": 0.5,
        "runs": 19
      },
      {
        "q": 0.75,
        "runs": 0
      }
    ]
  },
  {
    "name": "weak coupling",
    "runs": 150,
    "shiftRuns": 150,
    "medianFirstShift": 25,
    "meanLargeSteps": 2.9,
    "meanPeakFlipShare": 0.282,
    "meanMaxChurn": 0.622,
    "meanPeakNewShare": 1,
    "meanEndNewShare": 1,
    "meanDonorRemaining": 0,
    "meanDenied": 127.373,
    "meanSpent": 48,
    "maxRelaxRounds": 9,
    "limitHits": 0,
    "checks": 15000,
    "thresholdSensitivity": [
      {
        "q": 0.25,
        "runs": 150
      },
      {
        "q": 0.35,
        "runs": 150
      },
      {
        "q": 0.5,
        "runs": 133
      },
      {
        "q": 0.75,
        "runs": 18
      }
    ]
  },
  {
    "name": "coupled",
    "runs": 150,
    "shiftRuns": 150,
    "medianFirstShift": 24,
    "meanLargeSteps": 1,
    "meanPeakFlipShare": 0.996,
    "meanMaxChurn": 1,
    "meanPeakNewShare": 1,
    "meanEndNewShare": 1,
    "meanDonorRemaining": 0,
    "meanDenied": 127.373,
    "meanSpent": 48,
    "maxRelaxRounds": 17,
    "limitHits": 0,
    "checks": 15000,
    "thresholdSensitivity": [
      {
        "q": 0.25,
        "runs": 150
      },
      {
        "q": 0.35,
        "runs": 150
      },
      {
        "q": 0.5,
        "runs": 150
      },
      {
        "q": 0.75,
        "runs": 150
      }
    ]
  },
  {
    "name": "strong coupling",
    "runs": 150,
    "shiftRuns": 150,
    "medianFirstShift": 24,
    "meanLargeSteps": 1,
    "meanPeakFlipShare": 1,
    "meanMaxChurn": 1,
    "meanPeakNewShare": 1,
    "meanEndNewShare": 1,
    "meanDonorRemaining": 0,
    "meanDenied": 127.373,
    "meanSpent": 48,
    "maxRelaxRounds": 10,
    "limitHits": 0,
    "checks": 15000,
    "thresholdSensitivity": [
      {
        "q": 0.25,
        "runs": 150
      },
      {
        "q": 0.35,
        "runs": 150
      },
      {
        "q": 0.5,
        "runs": 150
      },
      {
        "q": 0.75,
        "runs": 150
      }
    ]
  },
  {
    "name": "no growing demand",
    "runs": 150,
    "shiftRuns": 0,
    "medianFirstShift": null,
    "meanLargeSteps": 0,
    "meanPeakFlipShare": 0,
    "meanMaxChurn": 0,
    "meanPeakNewShare": 0,
    "meanEndNewShare": 0,
    "meanDonorRemaining": 24,
    "meanDenied": 0,
    "meanSpent": 0,
    "maxRelaxRounds": 0,
    "limitHits": 0,
    "checks": 15000,
    "thresholdSensitivity": [
      {
        "q": 0.25,
        "runs": 0
      },
      {
        "q": 0.35,
        "runs": 0
      },
      {
        "q": 0.5,
        "runs": 0
      },
      {
        "q": 0.75,
        "runs": 0
      }
    ]
  },
  {
    "name": "double reserve",
    "runs": 150,
    "shiftRuns": 150,
    "medianFirstShift": 40,
    "meanLargeSteps": 1.007,
    "meanPeakFlipShare": 0.994,
    "meanMaxChurn": 1,
    "meanPeakNewShare": 1,
    "meanEndNewShare": 1,
    "meanDonorRemaining": 0,
    "meanDenied": 79.373,
    "meanSpent": 48,
    "maxRelaxRounds": 19,
    "limitHits": 0,
    "checks": 15000,
    "thresholdSensitivity": [
      {
        "q": 0.25,
        "runs": 150
      },
      {
        "q": 0.35,
        "runs": 150
      },
      {
        "q": 0.5,
        "runs": 150
      },
      {
        "q": 0.75,
        "runs": 150
      }
    ]
  },
  {
    "name": "greater released capacity",
    "runs": 150,
    "shiftRuns": 150,
    "medianFirstShift": 25,
    "meanLargeSteps": 2.967,
    "meanPeakFlipShare": 0.298,
    "meanMaxChurn": 0.613,
    "meanPeakNewShare": 1,
    "meanEndNewShare": 1,
    "meanDonorRemaining": 0,
    "meanDenied": 79.373,
    "meanSpent": 48,
    "maxRelaxRounds": 11,
    "limitHits": 0,
    "checks": 15000,
    "thresholdSensitivity": [
      {
        "q": 0.25,
        "runs": 150
      },
      {
        "q": 0.35,
        "runs": 150
      },
      {
        "q": 0.5,
        "runs": 134
      },
      {
        "q": 0.75,
        "runs": 13
      }
    ]
  },
  {
    "name": "costly transition",
    "runs": 150,
    "shiftRuns": 150,
    "medianFirstShift": 24,
    "meanLargeSteps": 1,
    "meanPeakFlipShare": 0.472,
    "meanMaxChurn": 0.775,
    "meanPeakNewShare": 0.472,
    "meanEndNewShare": 0.472,
    "meanDonorRemaining": 0,
    "meanDenied": 150.027,
    "meanSpent": 22.653,
    "maxRelaxRounds": 7,
    "limitHits": 0,
    "checks": 15000,
    "thresholdSensitivity": [
      {
        "q": 0.25,
        "runs": 150
      },
      {
        "q": 0.35,
        "runs": 150
      },
      {
        "q": 0.5,
        "runs": 150
      },
      {
        "q": 0.75,
        "runs": 110
      }
    ]
  },
  {
    "name": "demand relief",
    "runs": 150,
    "shiftRuns": 150,
    "medianFirstShift": 24,
    "meanLargeSteps": 1,
    "meanPeakFlipShare": 0.996,
    "meanMaxChurn": 1,
    "meanPeakNewShare": 1,
    "meanEndNewShare": 1,
    "meanDonorRemaining": 0,
    "meanDenied": 67.613,
    "meanSpent": 48,
    "maxRelaxRounds": 17,
    "limitHits": 0,
    "checks": 15000,
    "thresholdSensitivity": [
      {
        "q": 0.25,
        "runs": 150
      },
      {
        "q": 0.35,
        "runs": 150
      },
      {
        "q": 0.5,
        "runs": 150
      },
      {
        "q": 0.75,
        "runs": 150
      }
    ]
  },
  {
    "name": "large network",
    "runs": 150,
    "shiftRuns": 150,
    "medianFirstShift": 48,
    "meanLargeSteps": 1,
    "meanPeakFlipShare": 0.996,
    "meanMaxChurn": 1,
    "meanPeakNewShare": 1,
    "meanEndNewShare": 1,
    "meanDonorRemaining": 0,
    "meanDenied": 55.647,
    "meanSpent": 96,
    "maxRelaxRounds": 19,
    "limitHits": 0,
    "checks": 15000,
    "thresholdSensitivity": [
      {
        "q": 0.25,
        "runs": 150
      },
      {
        "q": 0.35,
        "runs": 150
      },
      {
        "q": 0.5,
        "runs": 150
      },
      {
        "q": 0.75,
        "runs": 150
      }
    ]
  },
  {
    "name": "low persistence",
    "runs": 150,
    "shiftRuns": 150,
    "medianFirstShift": 24,
    "meanLargeSteps": 1,
    "meanPeakFlipShare": 0.996,
    "meanMaxChurn": 1,
    "meanPeakNewShare": 1,
    "meanEndNewShare": 0.987,
    "meanDonorRemaining": 0,
    "meanDenied": 67.613,
    "meanSpent": 63.32,
    "maxRelaxRounds": 17,
    "limitHits": 0,
    "checks": 15000,
    "thresholdSensitivity": [
      {
        "q": 0.25,
        "runs": 150
      },
      {
        "q": 0.35,
        "runs": 150
      },
      {
        "q": 0.5,
        "runs": 150
      },
      {
        "q": 0.75,
        "runs": 150
      }
    ]
  }
]
```
1650 runs, 165000 update checks. No accounting failure; relaxation cap hits explicitly reported. Major shift counts are model observations, not statistical evidence of actual cosmos or proof of thermodynamic phase transition. Strong positive feedback and distinct access modes are built into candidate law; compare controls to see whether large synchronized reorganization depends on those choices. No global clock, actual history records, independent temporal observers, autonomous Great Old Ones, explicit plane formation/collapse, support failure cascade, or human playtest. No universal threshold, currency, law, or exact cause of planar shift adopted. Compare resource pressure with recovery feedback and hysteresis; do not select parameters solely to reproduce desired narrative.

## Reproducibility (analytical JS only; F# production direction unchanged)
```javascript
function simulate(seed,c){
 let s=seed>>>0;const rnd=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
 const n=c.n, state=Array(n).fill(0), threshold=Array.from({length:n},()=>.66+.48*rnd()), nbr=Array.from({length:n},()=>new Set()), oldEdges=new Set(),newEdges=new Set();
 const key=(i,j)=>Math.min(i,j)*n+Math.max(i,j);
 const link=(i,j)=>{if(i!==j){nbr[i].add(j);nbr[j].add(i)}};
 for(let i=0;i<n;i++){link(i,(i+1)%n);link(i,(i+2)%n);link(i,Math.floor(rnd()*n));}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const v=rnd();if(v<.12)oldEdges.add(key(i,j));else if(v<.24)newEdges.add(key(i,j));}
 const access=()=>{const a=new Set();for(const k of oldEdges)if(!state[Math.floor(k/n)]&&!state[k%n])a.add(k);for(const k of newEdges)if(state[Math.floor(k/n)]&&state[k%n])a.add(k);return a};
 const initialFree=n*c.reserve, initialDonor=n/2,total=4*n+initialFree+initialDonor;
 let free=initialFree,donor=initialDonor,bg=0,spent=0,denied=0,checks=0,peak=0,maxChurn=0,shift=false,shiftStep=null,largeSteps=0,first=null,peakShare=0,relaxMax=0,limitHits=0,trace=[],prev=access();
 const count=()=>state.reduce((a,b)=>a+b,0);
 const pressure=()=>Math.max(0,1-(free+donor)/(initialFree+initialDonor));
 const obtain=v=>{if(free+donor+1e-8<v)return false;const draw=Math.max(0,v-free);donor-=draw;free+=draw-v;return true};
 for(let t=0;t<100;t++){
   const request=1+Math.floor(rnd()*3);
   if(c.drive&&(t<70||!c.relief)){for(let k=0;k<request;k++){if(obtain(1))bg++;else denied++;}}
   else if(c.relief&&t>=70&&bg>0){let r=Math.min(2,bg);bg-=r;free+=r;}
   let flips=0,rounds=0;
   for(;rounds<2*n;rounds++){
     let changed=0;
     // Snapshot for local fields; deterministic index order for budget allocation.
     const snapshot=state.slice(),p=pressure();
     for(let i=0;i<n;i++){
       const f=[...nbr[i]].reduce((a,j)=>a+snapshot[j],0)/nbr[i].size;
       const field=p+c.J*f;
       if(!snapshot[i]&&field>=threshold[i]){
         const released=4-c.newCost, net=c.overhead-released;
         if(net<=0||obtain(net)){if(net<=0)free-=net;spent+=c.overhead;state[i]=1;changed++;flips++;}
       }else if(snapshot[i]&&field<threshold[i]-c.hysteresis){
         const net=4-c.newCost+c.overhead;
         if(obtain(net)){spent+=c.overhead;state[i]=0;changed++;flips++;}
       }
     }
     if(!changed)break;
   }
   if(rounds===2*n)limitHits++;
   relaxMax=Math.max(relaxMax,rounds);
   const now=access(), union=new Set([...prev,...now]).size;
   let changed=0;for(const k of prev)if(!now.has(k))changed++;for(const k of now)if(!prev.has(k))changed++;
   const churn=union?changed/union:0;prev=now;
   if(flips>0&&first===null)first=t;
   if(churn>=.35&&changed>=5){largeSteps++;if(!shift){shift=true;shiftStep=t;}}
   peak=Math.max(peak,flips/n);maxChurn=Math.max(maxChurn,churn);peakShare=Math.max(peakShare,count()/n);
   const committed=4*(n-count())+c.newCost*count();
   if(Math.abs(total-(committed+free+donor+bg+spent))>1e-6||free< -1e-6||donor< -1e-6)throw Error("ledger failure");
   checks++;
   trace.push({t,p:+pressure().toFixed(3),share:count()/n,churn:+churn.toFixed(3),flips,rounds,donor,free,bg,spent});
 }
 return {shift,shiftStep,largeSteps,first,peak,maxChurn,peakShare,end:count()/n,donor,free,spent,denied,checks,relaxMax,limitHits,trace};
}
const configs=[{"name":"uncoupled","n":48,"reserve":1,"J":0,"newCost":3,"overhead":1,"hysteresis":0.3,"drive":true,"relief":false},{"name":"weak coupling","n":48,"reserve":1,"J":0.25,"newCost":3,"overhead":1,"hysteresis":0.3,"drive":true,"relief":false},{"name":"coupled","n":48,"reserve":1,"J":0.8,"newCost":3,"overhead":1,"hysteresis":0.3,"drive":true,"relief":false},{"name":"strong coupling","n":48,"reserve":1,"J":1.2,"newCost":3,"overhead":1,"hysteresis":0.3,"drive":true,"relief":false},{"name":"no growing demand","n":48,"reserve":1,"J":0.8,"newCost":3,"overhead":1,"hysteresis":0.3,"drive":false,"relief":false},{"name":"double reserve","n":48,"reserve":2,"J":0.8,"newCost":3,"overhead":1,"hysteresis":0.3,"drive":true,"relief":false},{"name":"greater released capacity","n":48,"reserve":1,"J":0.8,"newCost":2,"overhead":1,"hysteresis":0.3,"drive":true,"relief":false},{"name":"costly transition","n":48,"reserve":1,"J":0.8,"newCost":4,"overhead":1,"hysteresis":0.3,"drive":true,"relief":false},{"name":"demand relief","n":48,"reserve":1,"J":0.8,"newCost":3,"overhead":1,"hysteresis":0.3,"drive":true,"relief":true},{"name":"large network","n":96,"reserve":1,"J":0.8,"newCost":3,"overhead":1,"hysteresis":0.3,"drive":true,"relief":false},{"name":"low persistence","n":48,"reserve":1,"J":0.8,"newCost":3,"overhead":1,"hysteresis":0.02,"drive":true,"relief":true}];
const N=150;
for(const c of configs){const rr=Array.from({length:N},(_,i)=>simulate(i+1,c));console.log(c.name,rr.filter(r=>r.shift).length,rr.reduce((a,r)=>a+r.checks,0));}
```

## Representative seed 1 traces
```json
[
  {
    "name": "uncoupled",
    "seed": 1,
    "trace": [
      {
        "t": 0,
        "p": 0.028,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 46,
        "bg": 2,
        "spent": 0
      },
      {
        "t": 10,
        "p": 0.292,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 27,
        "bg": 21,
        "spent": 0
      },
      {
        "t": 20,
        "p": 0.556,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 8,
        "bg": 40,
        "spent": 0
      },
      {
        "t": 30,
        "p": 0.833,
        "share": 0.3541666666666667,
        "churn": 0.108,
        "flips": 1,
        "rounds": 1,
        "donor": 12,
        "free": 0,
        "bg": 60,
        "spent": 17
      },
      {
        "t": 31,
        "p": 0.875,
        "share": 0.4791666666666667,
        "churn": 0.411,
        "flips": 6,
        "rounds": 1,
        "donor": 9,
        "free": 0,
        "bg": 63,
        "spent": 23
      },
      {
        "t": 40,
        "p": 1,
        "share": 0.75,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 36
      },
      {
        "t": 50,
        "p": 1,
        "share": 0.75,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 36
      },
      {
        "t": 60,
        "p": 1,
        "share": 0.75,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 36
      },
      {
        "t": 70,
        "p": 1,
        "share": 0.75,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 36
      },
      {
        "t": 80,
        "p": 1,
        "share": 0.75,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 36
      },
      {
        "t": 90,
        "p": 1,
        "share": 0.75,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 36
      },
      {
        "t": 99,
        "p": 1,
        "share": 0.75,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 36
      }
    ]
  },
  {
    "name": "weak coupling",
    "seed": 1,
    "trace": [
      {
        "t": 0,
        "p": 0.028,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 46,
        "bg": 2,
        "spent": 0
      },
      {
        "t": 10,
        "p": 0.292,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 27,
        "bg": 21,
        "spent": 0
      },
      {
        "t": 20,
        "p": 0.556,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 8,
        "bg": 40,
        "spent": 0
      },
      {
        "t": 26,
        "p": 0.708,
        "share": 0.1875,
        "churn": 0.362,
        "flips": 9,
        "rounds": 3,
        "donor": 21,
        "free": 0,
        "bg": 51,
        "spent": 9
      },
      {
        "t": 28,
        "p": 0.778,
        "share": 0.5,
        "churn": 0.714,
        "flips": 13,
        "rounds": 5,
        "donor": 16,
        "free": 0,
        "bg": 56,
        "spent": 24
      },
      {
        "t": 29,
        "p": 0.819,
        "share": 0.75,
        "churn": 0.57,
        "flips": 12,
        "rounds": 3,
        "donor": 13,
        "free": 0,
        "bg": 59,
        "spent": 36
      },
      {
        "t": 30,
        "p": 0.833,
        "share": 0.7708333333333334,
        "churn": 0.014,
        "flips": 1,
        "rounds": 1,
        "donor": 12,
        "free": 0,
        "bg": 60,
        "spent": 37
      },
      {
        "t": 40,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 50,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 60,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 70,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 80,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 90,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 99,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      }
    ]
  },
  {
    "name": "coupled",
    "seed": 1,
    "trace": [
      {
        "t": 0,
        "p": 0.028,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 46,
        "bg": 2,
        "spent": 0
      },
      {
        "t": 10,
        "p": 0.292,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 27,
        "bg": 21,
        "spent": 0
      },
      {
        "t": 20,
        "p": 0.556,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 8,
        "bg": 40,
        "spent": 0
      },
      {
        "t": 26,
        "p": 0.708,
        "share": 1,
        "churn": 1,
        "flips": 48,
        "rounds": 7,
        "donor": 21,
        "free": 0,
        "bg": 51,
        "spent": 48
      },
      {
        "t": 30,
        "p": 0.833,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 12,
        "free": 0,
        "bg": 60,
        "spent": 48
      },
      {
        "t": 40,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 50,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 60,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 70,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 80,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 90,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 99,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      }
    ]
  },
  {
    "name": "strong coupling",
    "seed": 1,
    "trace": [
      {
        "t": 0,
        "p": 0.028,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 46,
        "bg": 2,
        "spent": 0
      },
      {
        "t": 10,
        "p": 0.292,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 27,
        "bg": 21,
        "spent": 0
      },
      {
        "t": 20,
        "p": 0.556,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 8,
        "bg": 40,
        "spent": 0
      },
      {
        "t": 26,
        "p": 0.708,
        "share": 1,
        "churn": 1,
        "flips": 48,
        "rounds": 5,
        "donor": 21,
        "free": 0,
        "bg": 51,
        "spent": 48
      },
      {
        "t": 30,
        "p": 0.833,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 12,
        "free": 0,
        "bg": 60,
        "spent": 48
      },
      {
        "t": 40,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 50,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 60,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 70,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 80,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 90,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 99,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      }
    ]
  },
  {
    "name": "no growing demand",
    "seed": 1,
    "trace": [
      {
        "t": 0,
        "p": 0,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 48,
        "bg": 0,
        "spent": 0
      },
      {
        "t": 10,
        "p": 0,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 48,
        "bg": 0,
        "spent": 0
      },
      {
        "t": 20,
        "p": 0,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 48,
        "bg": 0,
        "spent": 0
      },
      {
        "t": 30,
        "p": 0,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 48,
        "bg": 0,
        "spent": 0
      },
      {
        "t": 40,
        "p": 0,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 48,
        "bg": 0,
        "spent": 0
      },
      {
        "t": 50,
        "p": 0,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 48,
        "bg": 0,
        "spent": 0
      },
      {
        "t": 60,
        "p": 0,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 48,
        "bg": 0,
        "spent": 0
      },
      {
        "t": 70,
        "p": 0,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 48,
        "bg": 0,
        "spent": 0
      },
      {
        "t": 80,
        "p": 0,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 48,
        "bg": 0,
        "spent": 0
      },
      {
        "t": 90,
        "p": 0,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 48,
        "bg": 0,
        "spent": 0
      },
      {
        "t": 99,
        "p": 0,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 48,
        "bg": 0,
        "spent": 0
      }
    ]
  },
  {
    "name": "double reserve",
    "seed": 1,
    "trace": [
      {
        "t": 0,
        "p": 0.017,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 94,
        "bg": 2,
        "spent": 0
      },
      {
        "t": 10,
        "p": 0.175,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 75,
        "bg": 21,
        "spent": 0
      },
      {
        "t": 20,
        "p": 0.333,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 56,
        "bg": 40,
        "spent": 0
      },
      {
        "t": 30,
        "p": 0.5,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 36,
        "bg": 60,
        "spent": 0
      },
      {
        "t": 40,
        "p": 0.65,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 18,
        "bg": 78,
        "spent": 0
      },
      {
        "t": 42,
        "p": 0.675,
        "share": 1,
        "churn": 1,
        "flips": 48,
        "rounds": 17,
        "donor": 24,
        "free": 15,
        "bg": 81,
        "spent": 48
      },
      {
        "t": 50,
        "p": 0.808,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 23,
        "free": 0,
        "bg": 97,
        "spent": 48
      },
      {
        "t": 60,
        "p": 0.975,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 3,
        "free": 0,
        "bg": 117,
        "spent": 48
      },
      {
        "t": 70,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 120,
        "spent": 48
      },
      {
        "t": 80,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 120,
        "spent": 48
      },
      {
        "t": 90,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 120,
        "spent": 48
      },
      {
        "t": 99,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 120,
        "spent": 48
      }
    ]
  },
  {
    "name": "greater released capacity",
    "seed": 1,
    "trace": [
      {
        "t": 0,
        "p": 0.028,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 46,
        "bg": 2,
        "spent": 0
      },
      {
        "t": 10,
        "p": 0.292,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 27,
        "bg": 21,
        "spent": 0
      },
      {
        "t": 20,
        "p": 0.556,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 8,
        "bg": 40,
        "spent": 0
      },
      {
        "t": 26,
        "p": 0.569,
        "share": 0.20833333333333334,
        "churn": 0.42,
        "flips": 10,
        "rounds": 3,
        "donor": 21,
        "free": 10,
        "bg": 51,
        "spent": 10
      },
      {
        "t": 28,
        "p": 0.5,
        "share": 0.4166666666666667,
        "churn": 0.614,
        "flips": 10,
        "rounds": 6,
        "donor": 21,
        "free": 15,
        "bg": 56,
        "spent": 20
      },
      {
        "t": 30,
        "p": 0.486,
        "share": 0.5208333333333334,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 21,
        "free": 16,
        "bg": 60,
        "spent": 25
      },
      {
        "t": 38,
        "p": 0.542,
        "share": 0.75,
        "churn": 0.431,
        "flips": 6,
        "rounds": 3,
        "donor": 21,
        "free": 12,
        "bg": 75,
        "spent": 36
      },
      {
        "t": 40,
        "p": 0.583,
        "share": 0.75,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 21,
        "free": 9,
        "bg": 78,
        "spent": 36
      },
      {
        "t": 41,
        "p": 0.5,
        "share": 0.9166666666666666,
        "churn": 0.461,
        "flips": 8,
        "rounds": 4,
        "donor": 21,
        "free": 15,
        "bg": 80,
        "spent": 44
      },
      {
        "t": 50,
        "p": 0.681,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 21,
        "free": 2,
        "bg": 97,
        "spent": 48
      },
      {
        "t": 60,
        "p": 0.958,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 3,
        "free": 0,
        "bg": 117,
        "spent": 48
      },
      {
        "t": 70,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 120,
        "spent": 48
      },
      {
        "t": 80,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 120,
        "spent": 48
      },
      {
        "t": 90,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 120,
        "spent": 48
      },
      {
        "t": 99,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 120,
        "spent": 48
      }
    ]
  },
  {
    "name": "costly transition",
    "seed": 1,
    "trace": [
      {
        "t": 0,
        "p": 0.028,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 46,
        "bg": 2,
        "spent": 0
      },
      {
        "t": 10,
        "p": 0.292,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 27,
        "bg": 21,
        "spent": 0
      },
      {
        "t": 20,
        "p": 0.556,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 8,
        "bg": 40,
        "spent": 0
      },
      {
        "t": 26,
        "p": 1,
        "share": 0.4375,
        "churn": 0.745,
        "flips": 21,
        "rounds": 3,
        "donor": 0,
        "free": 0,
        "bg": 51,
        "spent": 21
      },
      {
        "t": 30,
        "p": 1,
        "share": 0.4375,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 51,
        "spent": 21
      },
      {
        "t": 40,
        "p": 1,
        "share": 0.4375,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 51,
        "spent": 21
      },
      {
        "t": 50,
        "p": 1,
        "share": 0.4375,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 51,
        "spent": 21
      },
      {
        "t": 60,
        "p": 1,
        "share": 0.4375,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 51,
        "spent": 21
      },
      {
        "t": 70,
        "p": 1,
        "share": 0.4375,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 51,
        "spent": 21
      },
      {
        "t": 80,
        "p": 1,
        "share": 0.4375,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 51,
        "spent": 21
      },
      {
        "t": 90,
        "p": 1,
        "share": 0.4375,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 51,
        "spent": 21
      },
      {
        "t": 99,
        "p": 1,
        "share": 0.4375,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 51,
        "spent": 21
      }
    ]
  },
  {
    "name": "demand relief",
    "seed": 1,
    "trace": [
      {
        "t": 0,
        "p": 0.028,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 46,
        "bg": 2,
        "spent": 0
      },
      {
        "t": 10,
        "p": 0.292,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 27,
        "bg": 21,
        "spent": 0
      },
      {
        "t": 20,
        "p": 0.556,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 8,
        "bg": 40,
        "spent": 0
      },
      {
        "t": 26,
        "p": 0.708,
        "share": 1,
        "churn": 1,
        "flips": 48,
        "rounds": 7,
        "donor": 21,
        "free": 0,
        "bg": 51,
        "spent": 48
      },
      {
        "t": 30,
        "p": 0.833,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 12,
        "free": 0,
        "bg": 60,
        "spent": 48
      },
      {
        "t": 40,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 50,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 60,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 70,
        "p": 0.972,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 2,
        "bg": 70,
        "spent": 48
      },
      {
        "t": 80,
        "p": 0.694,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 22,
        "bg": 50,
        "spent": 48
      },
      {
        "t": 90,
        "p": 0.417,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 42,
        "bg": 30,
        "spent": 48
      },
      {
        "t": 99,
        "p": 0.167,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 60,
        "bg": 12,
        "spent": 48
      }
    ]
  },
  {
    "name": "large network",
    "seed": 1,
    "trace": [
      {
        "t": 0,
        "p": 0.021,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 48,
        "free": 93,
        "bg": 3,
        "spent": 0
      },
      {
        "t": 10,
        "p": 0.153,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 48,
        "free": 74,
        "bg": 22,
        "spent": 0
      },
      {
        "t": 20,
        "p": 0.313,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 48,
        "free": 51,
        "bg": 45,
        "spent": 0
      },
      {
        "t": 30,
        "p": 0.458,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 48,
        "free": 30,
        "bg": 66,
        "spent": 0
      },
      {
        "t": 40,
        "p": 0.597,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 48,
        "free": 10,
        "bg": 86,
        "spent": 0
      },
      {
        "t": 47,
        "p": 0.674,
        "share": 1,
        "churn": 0.999,
        "flips": 94,
        "rounds": 9,
        "donor": 47,
        "free": 0,
        "bg": 97,
        "spent": 96
      },
      {
        "t": 50,
        "p": 0.708,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 42,
        "free": 0,
        "bg": 102,
        "spent": 96
      },
      {
        "t": 60,
        "p": 0.868,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 19,
        "free": 0,
        "bg": 125,
        "spent": 96
      },
      {
        "t": 70,
        "p": 0.993,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 1,
        "free": 0,
        "bg": 143,
        "spent": 96
      },
      {
        "t": 80,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 144,
        "spent": 96
      },
      {
        "t": 90,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 144,
        "spent": 96
      },
      {
        "t": 99,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 144,
        "spent": 96
      }
    ]
  },
  {
    "name": "low persistence",
    "seed": 1,
    "trace": [
      {
        "t": 0,
        "p": 0.028,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 46,
        "bg": 2,
        "spent": 0
      },
      {
        "t": 10,
        "p": 0.292,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 27,
        "bg": 21,
        "spent": 0
      },
      {
        "t": 20,
        "p": 0.556,
        "share": 0,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 24,
        "free": 8,
        "bg": 40,
        "spent": 0
      },
      {
        "t": 26,
        "p": 0.708,
        "share": 1,
        "churn": 1,
        "flips": 48,
        "rounds": 7,
        "donor": 21,
        "free": 0,
        "bg": 51,
        "spent": 48
      },
      {
        "t": 30,
        "p": 0.833,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 12,
        "free": 0,
        "bg": 60,
        "spent": 48
      },
      {
        "t": 40,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 50,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 60,
        "p": 1,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 0,
        "bg": 72,
        "spent": 48
      },
      {
        "t": 70,
        "p": 0.972,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 2,
        "bg": 70,
        "spent": 48
      },
      {
        "t": 80,
        "p": 0.694,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 22,
        "bg": 50,
        "spent": 48
      },
      {
        "t": 90,
        "p": 0.417,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 42,
        "bg": 30,
        "spent": 48
      },
      {
        "t": 99,
        "p": 0.444,
        "share": 1,
        "churn": 0,
        "flips": 0,
        "rounds": 0,
        "donor": 0,
        "free": 40,
        "bg": 12,
        "spent": 68
      }
    ]
  }
]
```

## Next work
Test distributed resource pools, unequal relationships, more than two modes, nonuniform coupling and independent random graph families, alternative update orders, reversibility, larger scaling and rare vs ordinary transitions. Separate actual historical loss from resource ledger and explicit provenance, then compare opposing temporal observers and ancient preparedness on matched transition histories. Great Old Ones' knowledge is incomplete and they do not initiate the overall shift. Preserve previous negative result; this experiment tests an additional hypothesis rather than retroactively revising it.
