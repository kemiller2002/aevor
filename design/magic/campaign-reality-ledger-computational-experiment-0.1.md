# Campaign Reality Ledger computational experiment 0.1
Date: 2026-12-04. Executed deterministic analytical harness (JavaScript scratch model, not production code or Aevor Virtual implementation). F# remains the intended application language. Fictional test parameters, no human or independent LLM agents, no statistical inference.

## Model
Four independent fixed decision policies read only their own knowledge and the record interval. One action per actor per interval is a test scheduling constraint, not a game rule. Same initial knowledge, shared site, three-crossing component capacity, three spare pairs, twelve intervals. Each successful crossing consumes one unit of fixture-specific component capacity; replacement restores three even if previous pair was not exhausted. No universal mana. Signal faults at 5 and 6 in every scenario. Shift cases close alignment at 4 and 9, reopen at 7 and 10. Stable comparison removes alignment transitions only. No-share comparison disables broadcast knowledge transfer but leaves ordinary signal operation. Reverse order tests scheduling sensitivity. Sharing transmits the original observation timestamp, not current truth. Observations of crossing and inspection reveal actual remaining capacity in this simplified fixture. Failed counter counts unsuccessful crossing, replacement or signal, not failed broadcasts (tracked in events). Policies may be inefficient deliberately; no hidden-state access. State and event log are separate from actor knowledge. No actual temporal reversal or concurrent event resolution implemented.

## Executed results
```json
[
  {
    "mode": "stable",
    "order": [
      "Halden",
      "Ashwell",
      "Meridian",
      "Company"
    ],
    "counts": {
      "Halden": {
        "cross": 0,
        "failed": 0,
        "observe": 6,
        "replace": 0,
        "share": 5,
        "signal": 0
      },
      "Ashwell": {
        "cross": 3,
        "failed": 3,
        "observe": 6,
        "replace": 0,
        "share": 0,
        "signal": 0
      },
      "Meridian": {
        "cross": 4,
        "failed": 6,
        "observe": 0,
        "replace": 2,
        "share": 0,
        "signal": 0
      },
      "Company": {
        "cross": 2,
        "failed": 5,
        "observe": 4,
        "replace": 1,
        "share": 0,
        "signal": 0
      }
    },
    "spares": 0,
    "wear": 0,
    "eventCount": 62,
    "mutations": 134,
    "alignmentEvents": 0,
    "invalidCross": 0,
    "leakage": 0,
    "replayMatches": true,
    "uniqueIds": true
  },
  {
    "mode": "shift",
    "order": [
      "Halden",
      "Ashwell",
      "Meridian",
      "Company"
    ],
    "counts": {
      "Halden": {
        "cross": 0,
        "failed": 0,
        "observe": 6,
        "replace": 0,
        "share": 5,
        "signal": 0
      },
      "Ashwell": {
        "cross": 2,
        "failed": 4,
        "observe": 2,
        "replace": 0,
        "share": 0,
        "signal": 4
      },
      "Meridian": {
        "cross": 2,
        "failed": 3,
        "observe": 5,
        "replace": 2,
        "share": 0,
        "signal": 0
      },
      "Company": {
        "cross": 2,
        "failed": 5,
        "observe": 2,
        "replace": 1,
        "share": 0,
        "signal": 2
      }
    },
    "spares": 0,
    "wear": 3,
    "eventCount": 66,
    "mutations": 131,
    "alignmentEvents": 4,
    "invalidCross": 0,
    "leakage": 0,
    "replayMatches": true,
    "uniqueIds": true
  },
  {
    "mode": "no-share",
    "order": [
      "Halden",
      "Ashwell",
      "Meridian",
      "Company"
    ],
    "counts": {
      "Halden": {
        "cross": 0,
        "failed": 0,
        "observe": 6,
        "replace": 0,
        "share": 0,
        "signal": 0
      },
      "Ashwell": {
        "cross": 2,
        "failed": 4,
        "observe": 3,
        "replace": 0,
        "share": 0,
        "signal": 3
      },
      "Meridian": {
        "cross": 3,
        "failed": 2,
        "observe": 5,
        "replace": 2,
        "share": 0,
        "signal": 0
      },
      "Company": {
        "cross": 2,
        "failed": 3,
        "observe": 4,
        "replace": 1,
        "share": 0,
        "signal": 2
      }
    },
    "spares": 0,
    "wear": 2,
    "eventCount": 66,
    "mutations": 123,
    "alignmentEvents": 4,
    "invalidCross": 0,
    "leakage": 0,
    "replayMatches": true,
    "uniqueIds": true
  },
  {
    "mode": "shift",
    "order": [
      "Company",
      "Meridian",
      "Ashwell",
      "Halden"
    ],
    "counts": {
      "Halden": {
        "cross": 0,
        "failed": 0,
        "observe": 6,
        "replace": 0,
        "share": 5,
        "signal": 0
      },
      "Ashwell": {
        "cross": 3,
        "failed": 3,
        "observe": 3,
        "replace": 0,
        "share": 0,
        "signal": 3
      },
      "Meridian": {
        "cross": 3,
        "failed": 2,
        "observe": 5,
        "replace": 2,
        "share": 0,
        "signal": 0
      },
      "Company": {
        "cross": 1,
        "failed": 4,
        "observe": 4,
        "replace": 1,
        "share": 0,
        "signal": 2
      }
    },
    "spares": 0,
    "wear": 2,
    "eventCount": 66,
    "mutations": 131,
    "alignmentEvents": 4,
    "invalidCross": 0,
    "leakage": 0,
    "replayMatches": true,
    "uniqueIds": true
  }
]
```
Repeat of shift scenario byte-identical: true.

## Shift trace excerpt
```json
[
  {
    "t": 1,
    "actor": "Halden",
    "type": "action",
    "action": "share",
    "success": true,
    "recipients": []
  },
  {
    "t": 1,
    "actor": "Ashwell",
    "type": "action",
    "action": "cross",
    "actualAlignment": true,
    "wearBefore": 3,
    "success": true
  },
  {
    "t": 1,
    "actor": "Meridian",
    "type": "action",
    "action": "cross",
    "actualAlignment": true,
    "wearBefore": 2,
    "success": true
  },
  {
    "t": 1,
    "actor": "Company",
    "type": "action",
    "action": "cross",
    "actualAlignment": true,
    "wearBefore": 1,
    "success": true
  },
  {
    "t": 2,
    "actor": "Ashwell",
    "type": "action",
    "action": "cross",
    "actualAlignment": true,
    "wearBefore": 0,
    "success": false
  },
  {
    "t": 2,
    "actor": "Meridian",
    "type": "action",
    "action": "cross",
    "actualAlignment": true,
    "wearBefore": 0,
    "success": false
  },
  {
    "t": 2,
    "actor": "Company",
    "type": "action",
    "action": "replace",
    "success": true
  },
  {
    "t": 3,
    "actor": "Halden",
    "type": "action",
    "action": "share",
    "success": true,
    "recipients": [
      "Company"
    ]
  },
  {
    "t": 3,
    "actor": "Meridian",
    "type": "action",
    "action": "replace",
    "success": true
  },
  {
    "t": 3,
    "actor": "Company",
    "type": "action",
    "action": "cross",
    "actualAlignment": true,
    "wearBefore": 3,
    "success": true
  },
  {
    "0": "s",
    "1": "h",
    "2": "a",
    "3": "r",
    "4": "e",
    "5": "d",
    "6": " ",
    "7": "s",
    "8": "i",
    "9": "t",
    "10": "e",
    "11": " ",
    "12": "t",
    "13": "r",
    "14": "a",
    "15": "n",
    "16": "s",
    "17": "i",
    "18": "t",
    "19": "i",
    "20": "o",
    "21": "n",
    "t": 4,
    "actor": null,
    "type": "alignment"
  },
  {
    "t": 4,
    "actor": "Ashwell",
    "type": "action",
    "action": "cross",
    "actualAlignment": false,
    "wearBefore": 2,
    "success": false
  },
  {
    "t": 4,
    "actor": "Meridian",
    "type": "action",
    "action": "cross",
    "actualAlignment": false,
    "wearBefore": 2,
    "success": false
  },
  {
    "t": 4,
    "actor": "Company",
    "type": "action",
    "action": "cross",
    "actualAlignment": false,
    "wearBefore": 2,
    "success": false
  },
  {
    "0": "i",
    "1": "n",
    "2": "d",
    "3": "e",
    "4": "p",
    "5": "e",
    "6": "n",
    "7": "d",
    "8": "e",
    "9": "n",
    "10": "t",
    "11": " ",
    "12": "c",
    "13": "o",
    "14": "m",
    "15": "m",
    "16": "u",
    "17": "n",
    "18": "i",
    "19": "c",
    "20": "a",
    "21": "t",
    "22": "i",
    "23": "o",
    "24": "n",
    "25": " ",
    "26": "t",
    "27": "r",
    "28": "a",
    "29": "n",
    "30": "s",
    "31": "i",
    "32": "t",
    "33": "i",
    "34": "o",
    "35": "n",
    "t": 5,
    "actor": null,
    "type": "signal"
  },
  {
    "t": 5,
    "actor": "Halden",
    "type": "action",
    "action": "share",
    "success": false,
    "recipients": []
  },
  {
    "0": "i",
    "1": "n",
    "2": "d",
    "3": "e",
    "4": "p",
    "5": "e",
    "6": "n",
    "7": "d",
    "8": "e",
    "9": "n",
    "10": "t",
    "11": " ",
    "12": "c",
    "13": "o",
    "14": "m",
    "15": "m",
    "16": "u",
    "17": "n",
    "18": "i",
    "19": "c",
    "20": "a",
    "21": "t",
    "22": "i",
    "23": "o",
    "24": "n",
    "25": " ",
    "26": "t",
    "27": "r",
    "28": "a",
    "29": "n",
    "30": "s",
    "31": "i",
    "32": "t",
    "33": "i",
    "34": "o",
    "35": "n",
    "t": 6,
    "actor": null,
    "type": "signal"
  },
  {
    "0": "s",
    "1": "h",
    "2": "a",
    "3": "r",
    "4": "e",
    "5": "d",
    "6": " ",
    "7": "s",
    "8": "i",
    "9": "t",
    "10": "e",
    "11": " ",
    "12": "t",
    "13": "r",
    "14": "a",
    "15": "n",
    "16": "s",
    "17": "i",
    "18": "t",
    "19": "i",
    "20": "o",
    "21": "n",
    "t": 7,
    "actor": null,
    "type": "alignment"
  },
  {
    "t": 7,
    "actor": "Halden",
    "type": "action",
    "action": "share",
    "success": true,
    "recipients": [
      "Ashwell"
    ]
  },
  {
    "0": "s",
    "1": "h",
    "2": "a",
    "3": "r",
    "4": "e",
    "5": "d",
    "6": " ",
    "7": "s",
    "8": "i",
    "9": "t",
    "10": "e",
    "11": " ",
    "12": "t",
    "13": "r",
    "14": "a",
    "15": "n",
    "16": "s",
    "17": "i",
    "18": "t",
    "19": "i",
    "20": "o",
    "21": "n",
    "t": 9,
    "actor": null,
    "type": "alignment"
  },
  {
    "t": 9,
    "actor": "Halden",
    "type": "action",
    "action": "share",
    "success": true,
    "recipients": [
      "Ashwell"
    ]
  },
  {
    "t": 9,
    "actor": "Ashwell",
    "type": "action",
    "action": "cross",
    "actualAlignment": false,
    "wearBefore": 2,
    "success": false
  },
  {
    "t": 9,
    "actor": "Company",
    "type": "action",
    "action": "cross",
    "actualAlignment": false,
    "wearBefore": 2,
    "success": false
  },
  {
    "0": "s",
    "1": "h",
    "2": "a",
    "3": "r",
    "4": "e",
    "5": "d",
    "6": " ",
    "7": "s",
    "8": "i",
    "9": "t",
    "10": "e",
    "11": " ",
    "12": "t",
    "13": "r",
    "14": "a",
    "15": "n",
    "16": "s",
    "17": "i",
    "18": "t",
    "19": "i",
    "20": "o",
    "21": "n",
    "t": 10,
    "actor": null,
    "type": "alignment"
  },
  {
    "t": 10,
    "actor": "Meridian",
    "type": "action",
    "action": "cross",
    "actualAlignment": true,
    "wearBefore": 2,
    "success": true
  },
  {
    "t": 11,
    "actor": "Halden",
    "type": "action",
    "action": "share",
    "success": true,
    "recipients": [
      "Ashwell",
      "Company"
    ]
  },
  {
    "t": 11,
    "actor": "Ashwell",
    "type": "action",
    "action": "cross",
    "actualAlignment": true,
    "wearBefore": 1,
    "success": true
  },
  {
    "t": 11,
    "actor": "Meridian",
    "type": "action",
    "action": "cross",
    "actualAlignment": true,
    "wearBefore": 0,
    "success": false
  },
  {
    "t": 11,
    "actor": "Company",
    "type": "action",
    "action": "cross",
    "actualAlignment": true,
    "wearBefore": 0,
    "success": false
  },
  {
    "t": 12,
    "actor": "Meridian",
    "type": "action",
    "action": "replace",
    "success": true
  },
  {
    "t": 12,
    "actor": "Company",
    "type": "action",
    "action": "replace",
    "success": false,
    "reason": "no spare"
  }
]
```

## Interpretation
These counts depend on chosen policies, stock, turn order and environmental schedule. Not a forecast of magical adoption or balance. Replay, unique ID and leakage checks are structural assertions, not exhaustive proofs. The invalid-cross assertion is computed from the same model's logged inputs; independent oracle tests still required. Policy ordering allocates scarce resources sequentially; real simultaneous claims need explicit conflict resolution. Knowledge observations may be stale; the model preserves their timestamps. No-share switch is an experimental intervention, not universal communication failure. Future work: actual independent decision agents, property-based tests with independent oracle, randomized scenario sweeps, explicit simultaneous actions, richer local time/causal context, and human GM usability tests.

## Reproduction
Save the following analytical harness as a JavaScript file and run in Node or another standard JS environment. It has no external dependencies. This is recorded solely to reproduce the experiment, not an application architecture decision.
```javascript
function experiment(mode, order=["Halden","Ashwell","Meridian","Company"]) {
 const names=["Halden","Ashwell","Meridian","Company"], initial={turn:0,alignment:true,wear:3,spares:3,signal:true,knowledge:Object.fromEntries(names.map(n=>[n,{a:{v:true,t:0},w:{v:3,t:0},shared:-1}])),counts:Object.fromEntries(names.map(n=>[n,{cross:0,failed:0,observe:0,replace:0,share:0,signal:0}]))};
 let s=JSON.parse(JSON.stringify(initial)),events=[];
 function emit(type,actor,changes,detail){const e={id:events.length+1,turn:s.turn,type,actor,changes,detail};events.push(e);for(const [path,v] of changes){let p=s;for(const k of path.slice(0,-1))p=p[k];p[path.at(-1)]=v;} }
 const kpath=(n,key)=>["knowledge",n,key], cpath=(n,key)=>["counts",n,key];
 function policy(n,k,t){const oldA=t-k.a.t,oldW=t-k.w.t;switch(n){case "Halden":return oldA>=2?"survey":k.a.t>k.shared?"share":oldW>=3?"inspect":"signal";case "Ashwell":return oldA>=3?"survey":!k.a.v?"signal":k.w.v===0?"inspect":"cross";case "Meridian":return k.w.v===0?"replace":oldW>=2?"inspect":k.a.v?"cross":"survey";case "Company":return oldA>=2?"survey":!k.a.v?"signal":k.w.v===0?"replace":"cross";}}
 for(let t=1;t<=12;t++){emit("clock",null,[[["turn"],t]],"record-order test interval");
 if(mode!=="stable"&&[4,7,9,10].includes(t))emit("alignment",null,[[["alignment"],t===7||t===10]],"shared site transition");
 if([5,6].includes(t))emit("signal",null,[[["signal"],t===6]],"independent communication transition");
 for(const n of order){const k=s.knowledge[n],a=policy(n,JSON.parse(JSON.stringify(k)),t),changes=[];const inc=key=>changes.push([cpath(n,key),s.counts[n][key]+1]);const obs=(key,v)=>changes.push([kpath(n,key),{v,t}]);let detail={action:a};
 if(a==="survey"){obs("a",s.alignment);inc("observe");detail.observed=s.alignment;}
 if(a==="inspect"){obs("w",s.wear);inc("observe");detail.observed=s.wear;}
 if(a==="cross"){detail.actualAlignment=s.alignment;detail.wearBefore=s.wear;detail.success=s.alignment&&s.wear>0;obs("a",s.alignment);if(detail.success){changes.push([["wear"],s.wear-1]);obs("w",s.wear-1);inc("cross");}else{if(s.alignment)obs("w",s.wear);inc("failed");}}
 if(a==="replace"){detail.success=s.spares>0;if(detail.success){changes.push([["spares"],s.spares-1],[["wear"],3]);obs("w",3);inc("replace");}else{inc("failed");detail.reason="no spare";}}
 if(a==="share"){changes.push([kpath(n,"shared"),k.a.t]);detail.success=s.signal&&mode!=="no-share";detail.recipients=[];if(detail.success){for(const m of names)if(m!==n&&s.knowledge[m].a.t<k.a.t){changes.push([kpath(m,"a"),{...k.a}]);detail.recipients.push(m);}inc("share");}}
 if(a==="signal"){detail.success=s.signal;if(detail.success)inc("signal");else inc("failed");}
 emit("action",n,changes,detail);
 }}
 let replay=JSON.parse(JSON.stringify(initial));for(const e of events)for(const [path,v] of e.changes){let p=replay;for(const k of path.slice(0,-1))p=p[k];p[path.at(-1)]=v;}
 const invalidCross=events.filter(e=>e.type==="action"&&e.detail.action==="cross"&&e.detail.success&&(!e.detail.actualAlignment||e.detail.wearBefore<=0)).length;
 const leakage=events.filter(e=>e.type==="action"&&e.changes.some(([p])=>p[0]==="knowledge"&&p[1]!==e.actor)&&!(e.detail.action==="share"&&e.detail.success)).length;
 return {mode,order,counts:s.counts,spares:s.spares,wear:s.wear,eventCount:events.length,mutations:events.reduce((a,e)=>a+e.changes.length,0),alignmentEvents:events.filter(e=>e.type==="alignment").length,invalidCross,leakage,replayMatches:JSON.stringify(replay)===JSON.stringify(s),uniqueIds:new Set(events.map(e=>e.id)).size===events.length,events};
}
const runs=[experiment("stable"),experiment("shift"),experiment("no-share"),experiment("shift",["Company","Meridian","Ashwell","Halden"])];
console.log(JSON.stringify(runs.map(({events,...r})=>r),null,2));
console.log("repeat identical",JSON.stringify(experiment("shift"))===JSON.stringify(runs[1]));
```
