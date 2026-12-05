# Magical resources and persistence lifecycle experiment 0.1
Date: 2026-12-05. Executed fictional deterministic test fixture, not approved universal laws or game mechanics. Companions: magical-principles-state-model-experiment-0.1.md; magical-systems-engineering-experiment-0.1.md; manifestation-cost-and-historical-repurposing.md; relationships-and-complexity.md; historical-information-repurposing-experiment-0.1.md.

## Purpose
Distinguish initiating a process, effect, continuing requirements, resistance, termination, resource recovery and residue. Seven application families: healing, curse, gate, machinery, dependent entity manifestation, independently recovered artifact, conditional disguise and residual imprint (eight fixture types). Shared representation, different local laws; not separate spell subsystems. No mandatory stages or universal durations. Existing ordinary competence and knowledge/components/location remain governing player framing.

## Fixture rules
Local tokens stand for compatible normalized inputs at specified ports; ordinary and stored inputs share activation port by stipulation; historical donor units exclusively supply manifestation port here. No universal fungibility, energy-information exchange rate or global resource stock. Each token has origin, port, status and commitment owner. Donor consumption destroys its original record in this fixture; released token retains donor provenance but not record. Protected donors cannot be allocated. Funding is atomic; no partial consumption on failed start. Natural gradient adds explicit ordinary input on tick when enabled; gradient not a perpetual motion source and not asserted to be ordinary energy. Startup may consume resources or hold a commitment. Sustenance consumes separate compatible inputs where required. Recovery releases committed capacity only when allowed; no historical restoration. Independent artifacts spend startup inputs into untracked durable alteration; spent is accounting category including retained physical structure, not destroyed energy. Healing abstract repair units, no real medical claims; not automatically full healing or recovery from grievous injury. Curse fixture assumes persistent binding independent of relic after formation (not canon for Chicago amulet). Severance of actual binding ends curse, no universal dispel. Gate wear three crossings is fixture-specific, not spell quota. Gate and machine each require one startup commitment and one additional unit per interval, gate needs alignment and viable pair; machine needs device. Tick order: replenish, reconcile support, service ongoing processes in creation order, then decay residue. Creation order is a deliberately stipulated local selector, not cosmic priority; released capacity may affect later actions. Termination of initiating procedure differs from undoing independent effect or severing binding. Summon requires accessible anchor during persistence and source pattern for startup; no identity continuity claim. Recovered artifact requires source at startup but not afterward; no automatic disappearance of historical descendants. Route and source existence independent; observation costs zero donor units here. Disguise depends on apparatus field; residual imprint dissipates over three test ticks by stipulation. Test tick not a mandatory game round or absolute time. No automatic reactivation when support returns. No full multi-domain cascade, probabilistic uncertainty or coupled actual history simulation. All thresholds, costs and laws authored; no final rules.

## Results
22 deterministic cases, 22 matched authored expectations; 67 invariant checks after actions (each checks ledger partition, unique tokens, live commitment owner, no erased record restored as donor, protected donor unchanged). These checks verify chosen rules, not empirical discovery. 
| ID | Scenario | Passed | Final relevant result |
|---|---|---|---|
| L01 | Healing persists after procedure ends | yes | elapsed |
| L02 | Healing lacks suitable resources | yes | insufficient resource |
| L03 | Amulet removed, binding persists | yes | elapsed |
| L04 | Actual binding severed | yes | changed |
| L05 | Gate loses alignment, commitment recovered | yes | changed |
| L06 | Gate crossing wears pair | yes | closed |
| L07 | Replacement does not restore alignment | yes | missing condition |
| L08 | Independent artifact survives source loss | yes | initiating procedure ended; result persists |
| L09 | Dependent entity loses anchor access | yes | changed |
| L10 | Recover and reuse without restoring history | yes | started |
| L11 | Partial availability protects donor | yes | insufficient resource |
| L12 | No automatic historical funding of ordinary mechanism | yes | insufficient resource |
| L13 | Machinery runs on replenishing gradient | yes | elapsed |
| L14 | Gradient ends then machine loses supply | yes | elapsed |
| L15 | Two devices compete, gate first | yes | elapsed |
| L16 | Reverse priority changes outcome | yes | elapsed |
| L17 | Residual imprint decays | yes | elapsed |
| L18 | Disguise depends on field, not practitioner | yes | changed |
| L19 | Read-only observation no donor consumed | yes | unavailable |
| L20 | Nonrecoverable commitment on termination | yes | ended |
| L21 | Reactivation requires new startup conditions | yes | changed |
| L22 | Source erasure prevents new retrieval | yes | missing source |

## Interpretation
An instantaneous initiating act may create ordinary physical change, a persistent new relation, a continuously supplied process, a dependent manifestation, or a dissipating trace; one phenomenon may combine several. Distinguish source knowledge, initial input, committed support, continuing throughput, resource recovery and residual consequences. Repetition alters conditions only when a specific mechanism does so. Loss of capacity differs from loss of procedure knowledge; restoring conditions does not universally restart an effect. Simultaneous competition is resolved by the actual physical allocation mechanism, not a universal priority. In L15/L16, local creation-order selector changes which device continues; do not infer that all magic uses this order. Recovery can permit further manifestation without reconstructing donor history. Underlying details remain author-facing. GM tracks only relevant active dependencies and material conditions, no universal upkeep bookkeeping.

## Reproduce
```javascript
function run(c){
 const s={t:0,tokens:[],sourcePattern:true,route:true,alignment:true,binding:true,relic:true,gradient:true,pair:3,device:true,repair:0,residue:0,crossings:0,objects:[],lostHistory:[],events:[],...c.initial};
 // all units are normalized compatible within named ports only, not a global currency
 const add=(kind,n,port)=>{for(let i=0;i<n;i++)s.tokens.push({id:s.tokens.length+1,origin:kind,port,status:kind==="historical"?"donor":"free",owner:null,protected:false})};
 add("ordinary",c.ordinary??3,"activation");add("stored",c.stored??2,"activation");add("historical",c.history??4,"manifestation");if(c.protected)s.tokens.find(t=>t.origin==="historical").protected=true;
 const types={
 heal:{port:"activation",cost:2,mode:"independent",effect:"repair"},
 curse:{port:"activation",cost:1,mode:"binding"},
 gate:{port:"activation",cost:1,mode:"gate",upkeep:1},
 machine:{port:"activation",cost:1,mode:"machine",upkeep:1},
 summon:{port:"manifestation",cost:2,mode:"anchor"},
 recovered:{port:"manifestation",cost:2,mode:"independent"},
 disguise:{port:"activation",cost:1,mode:"device"},
 imprint:{port:"activation",cost:1,mode:"residual"}
 };
 const fund=(port,n,id,hold)=>{const a=s.tokens.filter(t=>t.port===port&&(t.status==="free"||t.status==="donor"&&!t.protected));if(a.length<n)return false;for(const t of a.slice(0,n)){if(t.status==="donor")s.lostHistory.push(t.id);t.status=hold?"committed":"spent";t.owner=hold?id:null;}return true;};
 const stop=(o,reason)=>{o.active=false;o.stop=reason;for(const t of s.tokens.filter(t=>t.status==="committed"&&t.owner===o.id)){t.status=c.recover===false?"spent":"free";t.owner=null;}};
 const required=o=>o.mode==="binding"?s.binding:o.mode==="gate"?s.alignment&&s.pair>0:o.mode==="machine"?s.device:o.mode==="anchor"?s.route:o.mode==="device"?s.device:true;
 function reconcile(){for(const o of s.objects.filter(o=>o.active))if(!required(o))stop(o,"support removed");}
 function execute(a){const [action,arg]=a;
  if(action==="start"){const spec=types[arg];if(!spec)throw Error("unknown type");const o={id:arg+"-"+(s.objects.length+1),type:arg,...spec,active:true};if(!required(o))return "missing condition";if(["summon","recovered"].includes(arg)&&!s.sourcePattern)return "missing source";const hold=["gate","anchor","machine","device"].includes(o.mode);if(!fund(o.port,o.cost,o.id,hold))return "insufficient resource";s.objects.push(o);if(spec.effect==="repair")s.repair+=2;if(o.mode==="residual")s.residue=3;return "started";}
  if(action==="set"){s[arg[0]]=arg[1];reconcile();return "changed";}
  if(action==="end"){const o=s.objects.find(o=>o.type===arg&&o.active);if(!o)return "not active";if(["independent","binding","residual"].includes(o.mode))return "initiating procedure ended; result persists";stop(o,"terminated");return "ended";}
  if(action==="cross"){const o=s.objects.find(o=>o.type==="gate"&&o.active);if(!o)return "closed";s.crossings++;s.pair--;reconcile();return "crossed";}
  if(action==="tick"){s.t++;if(s.gradient&&c.replenish)add("ordinary",c.replenish,"activation");reconcile();for(const o of s.objects.filter(o=>o.active&&o.upkeep)){if(!fund(o.port,o.upkeep,o.id,false))stop(o,"upkeep unavailable");}if(s.residue>0){s.residue--;if(!s.residue)for(const o of s.objects.filter(o=>o.active&&o.mode==="residual"))stop(o,"dissipated");}return "elapsed";}
  if(action==="read")return s.sourcePattern&&s.route?"observed":"unavailable";
  throw Error("unknown action");
 }
 const snap=()=>({t:s.t,active:s.objects.filter(o=>o.active).map(o=>o.type),repair:s.repair,residue:s.residue,crossings:s.crossings,pair:s.pair,lost:s.lostHistory.length,free:s.tokens.filter(t=>t.status==="free").length,donor:s.tokens.filter(t=>t.status==="donor").length,committed:s.tokens.filter(t=>t.status==="committed").length,spent:s.tokens.filter(t=>t.status==="spent").length,total:s.tokens.length});
 let checks=0;for(const a of c.actions){const result=execute(a);const v=snap();if(v.free+v.donor+v.committed+v.spent!==v.total||new Set(s.tokens.map(t=>t.id)).size!==v.total||s.tokens.some(t=>t.status==="committed"&&!s.objects.some(o=>o.id===t.owner&&o.active))||s.tokens.some(t=>t.status==="donor"&&s.lostHistory.includes(t.id))||s.tokens.some(t=>t.protected&&t.status!=="donor"))throw Error("invariant "+c.id);checks++;s.events.push({a,result,...v});}
 const final=snap(), pass=Object.entries(c.expected).every(([k,v])=>JSON.stringify(final[k])===JSON.stringify(v))&&(!c.last||s.events.at(-1).result===c.last);
 return {id:c.id,pass,checks,final,events:s.events};
}
const cases=[
  {
    "id": "L01",
    "name": "Healing persists after procedure ends",
    "actions": [
      [
        "start",
        "heal"
      ],
      [
        "end",
        "heal"
      ],
      [
        "tick"
      ]
    ],
    "expected": {
      "repair": 2,
      "active": [
        "heal"
      ],
      "spent": 2
    }
  },
  {
    "id": "L02",
    "name": "Healing lacks suitable resources",
    "ordinary": 0,
    "stored": 1,
    "actions": [
      [
        "start",
        "heal"
      ]
    ],
    "expected": {
      "repair": 0,
      "lost": 0,
      "spent": 0
    },
    "last": "insufficient resource"
  },
  {
    "id": "L03",
    "name": "Amulet removed, binding persists",
    "actions": [
      [
        "start",
        "curse"
      ],
      [
        "set",
        [
          "relic",
          false
        ]
      ],
      [
        "end",
        "curse"
      ],
      [
        "tick"
      ]
    ],
    "expected": {
      "active": [
        "curse"
      ],
      "spent": 1
    }
  },
  {
    "id": "L04",
    "name": "Actual binding severed",
    "actions": [
      [
        "start",
        "curse"
      ],
      [
        "set",
        [
          "binding",
          false
        ]
      ]
    ],
    "expected": {
      "active": [],
      "spent": 1
    }
  },
  {
    "id": "L05",
    "name": "Gate loses alignment, commitment recovered",
    "actions": [
      [
        "start",
        "gate"
      ],
      [
        "tick"
      ],
      [
        "cross"
      ],
      [
        "set",
        [
          "alignment",
          false
        ]
      ]
    ],
    "expected": {
      "active": [],
      "crossings": 1,
      "committed": 0,
      "free": 4,
      "spent": 1
    }
  },
  {
    "id": "L06",
    "name": "Gate crossing wears pair",
    "actions": [
      [
        "start",
        "gate"
      ],
      [
        "cross"
      ],
      [
        "cross"
      ],
      [
        "cross"
      ],
      [
        "cross"
      ]
    ],
    "expected": {
      "active": [],
      "crossings": 3,
      "pair": 0
    },
    "last": "closed"
  },
  {
    "id": "L07",
    "name": "Replacement does not restore alignment",
    "actions": [
      [
        "start",
        "gate"
      ],
      [
        "set",
        [
          "alignment",
          false
        ]
      ],
      [
        "set",
        [
          "pair",
          3
        ]
      ],
      [
        "start",
        "gate"
      ]
    ],
    "expected": {
      "active": []
    },
    "last": "missing condition"
  },
  {
    "id": "L08",
    "name": "Independent artifact survives source loss",
    "actions": [
      [
        "start",
        "recovered"
      ],
      [
        "set",
        [
          "sourcePattern",
          false
        ]
      ],
      [
        "set",
        [
          "route",
          false
        ]
      ],
      [
        "end",
        "recovered"
      ]
    ],
    "expected": {
      "active": [
        "recovered"
      ],
      "lost": 2,
      "spent": 2
    }
  },
  {
    "id": "L09",
    "name": "Dependent entity loses anchor access",
    "actions": [
      [
        "start",
        "summon"
      ],
      [
        "set",
        [
          "route",
          false
        ]
      ]
    ],
    "expected": {
      "active": [],
      "lost": 2,
      "free": 7,
      "committed": 0
    }
  },
  {
    "id": "L10",
    "name": "Recover and reuse without restoring history",
    "history": 2,
    "actions": [
      [
        "start",
        "summon"
      ],
      [
        "end",
        "summon"
      ],
      [
        "start",
        "recovered"
      ]
    ],
    "expected": {
      "active": [
        "recovered"
      ],
      "lost": 2,
      "donor": 0,
      "spent": 2
    }
  },
  {
    "id": "L11",
    "name": "Partial availability protects donor",
    "history": 2,
    "protected": true,
    "actions": [
      [
        "start",
        "summon"
      ]
    ],
    "expected": {
      "active": [],
      "lost": 0,
      "donor": 2
    },
    "last": "insufficient resource"
  },
  {
    "id": "L12",
    "name": "No automatic historical funding of ordinary mechanism",
    "ordinary": 0,
    "stored": 0,
    "actions": [
      [
        "start",
        "machine"
      ]
    ],
    "expected": {
      "active": [],
      "lost": 0,
      "donor": 4
    },
    "last": "insufficient resource"
  },
  {
    "id": "L13",
    "name": "Machinery runs on replenishing gradient",
    "ordinary": 1,
    "stored": 0,
    "replenish": 1,
    "actions": [
      [
        "start",
        "machine"
      ],
      [
        "tick"
      ],
      [
        "tick"
      ],
      [
        "tick"
      ]
    ],
    "expected": {
      "active": [
        "machine"
      ],
      "spent": 3,
      "committed": 1
    }
  },
  {
    "id": "L14",
    "name": "Gradient ends then machine loses supply",
    "ordinary": 2,
    "stored": 0,
    "replenish": 1,
    "actions": [
      [
        "start",
        "machine"
      ],
      [
        "tick"
      ],
      [
        "set",
        [
          "gradient",
          false
        ]
      ],
      [
        "tick"
      ],
      [
        "tick"
      ]
    ],
    "expected": {
      "active": [],
      "spent": 2,
      "free": 1
    }
  },
  {
    "id": "L15",
    "name": "Two devices compete, gate first",
    "ordinary": 3,
    "stored": 0,
    "actions": [
      [
        "start",
        "gate"
      ],
      [
        "start",
        "machine"
      ],
      [
        "tick"
      ]
    ],
    "expected": {
      "active": [
        "gate"
      ],
      "spent": 1,
      "committed": 1,
      "free": 1
    }
  },
  {
    "id": "L16",
    "name": "Reverse priority changes outcome",
    "ordinary": 3,
    "stored": 0,
    "actions": [
      [
        "start",
        "machine"
      ],
      [
        "start",
        "gate"
      ],
      [
        "tick"
      ]
    ],
    "expected": {
      "active": [
        "machine"
      ],
      "spent": 1,
      "committed": 1,
      "free": 1
    }
  },
  {
    "id": "L17",
    "name": "Residual imprint decays",
    "actions": [
      [
        "start",
        "imprint"
      ],
      [
        "end",
        "imprint"
      ],
      [
        "tick"
      ],
      [
        "tick"
      ],
      [
        "tick"
      ]
    ],
    "expected": {
      "active": [],
      "residue": 0,
      "spent": 1
    }
  },
  {
    "id": "L18",
    "name": "Disguise depends on field, not practitioner",
    "actions": [
      [
        "start",
        "disguise"
      ],
      [
        "set",
        [
          "device",
          false
        ]
      ]
    ],
    "expected": {
      "active": [],
      "committed": 0,
      "free": 5
    }
  },
  {
    "id": "L19",
    "name": "Read-only observation no donor consumed",
    "actions": [
      [
        "read"
      ],
      [
        "set",
        [
          "route",
          false
        ]
      ],
      [
        "read"
      ]
    ],
    "expected": {
      "lost": 0,
      "donor": 4
    },
    "last": "unavailable"
  },
  {
    "id": "L20",
    "name": "Nonrecoverable commitment on termination",
    "recover": false,
    "actions": [
      [
        "start",
        "summon"
      ],
      [
        "end",
        "summon"
      ]
    ],
    "expected": {
      "lost": 2,
      "committed": 0,
      "spent": 2,
      "free": 5
    }
  },
  {
    "id": "L21",
    "name": "Reactivation requires new startup conditions",
    "actions": [
      [
        "start",
        "gate"
      ],
      [
        "set",
        [
          "alignment",
          false
        ]
      ],
      [
        "set",
        [
          "alignment",
          true
        ]
      ]
    ],
    "expected": {
      "active": [],
      "free": 5
    }
  },
  {
    "id": "L22",
    "name": "Source erasure prevents new retrieval",
    "actions": [
      [
        "start",
        "recovered"
      ],
      [
        "set",
        [
          "sourcePattern",
          false
        ]
      ],
      [
        "start",
        "recovered"
      ]
    ],
    "expected": {
      "active": [
        "recovered"
      ],
      "lost": 2
    },
    "last": "missing source"
  }
];
console.log(JSON.stringify(cases.map(run),null,2));
```
Analytical JavaScript scratch only; F# production preference unchanged.
## Full traces
```json
[
  {
    "id": "L01",
    "pass": true,
    "checks": 3,
    "final": {
      "t": 1,
      "active": [
        "heal"
      ],
      "repair": 2,
      "residue": 0,
      "crossings": 0,
      "pair": 3,
      "lost": 0,
      "free": 3,
      "donor": 4,
      "committed": 0,
      "spent": 2,
      "total": 9
    },
    "events": [
      {
        "a": [
          "start",
          "heal"
        ],
        "result": "started",
        "t": 0,
        "active": [
          "heal"
        ],
        "repair": 2,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 3,
        "donor": 4,
        "committed": 0,
        "spent": 2,
        "total": 9
      },
      {
        "a": [
          "end",
          "heal"
        ],
        "result": "initiating procedure ended; result persists",
        "t": 0,
        "active": [
          "heal"
        ],
        "repair": 2,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 3,
        "donor": 4,
        "committed": 0,
        "spent": 2,
        "total": 9
      },
      {
        "a": [
          "tick"
        ],
        "result": "elapsed",
        "t": 1,
        "active": [
          "heal"
        ],
        "repair": 2,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 3,
        "donor": 4,
        "committed": 0,
        "spent": 2,
        "total": 9
      }
    ]
  },
  {
    "id": "L02",
    "pass": true,
    "checks": 1,
    "final": {
      "t": 0,
      "active": [],
      "repair": 0,
      "residue": 0,
      "crossings": 0,
      "pair": 3,
      "lost": 0,
      "free": 1,
      "donor": 4,
      "committed": 0,
      "spent": 0,
      "total": 5
    },
    "events": [
      {
        "a": [
          "start",
          "heal"
        ],
        "result": "insufficient resource",
        "t": 0,
        "active": [],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 1,
        "donor": 4,
        "committed": 0,
        "spent": 0,
        "total": 5
      }
    ]
  },
  {
    "id": "L03",
    "pass": true,
    "checks": 4,
    "final": {
      "t": 1,
      "active": [
        "curse"
      ],
      "repair": 0,
      "residue": 0,
      "crossings": 0,
      "pair": 3,
      "lost": 0,
      "free": 4,
      "donor": 4,
      "committed": 0,
      "spent": 1,
      "total": 9
    },
    "events": [
      {
        "a": [
          "start",
          "curse"
        ],
        "result": "started",
        "t": 0,
        "active": [
          "curse"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 4,
        "donor": 4,
        "committed": 0,
        "spent": 1,
        "total": 9
      },
      {
        "a": [
          "set",
          [
            "relic",
            false
          ]
        ],
        "result": "changed",
        "t": 0,
        "active": [
          "curse"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 4,
        "donor": 4,
        "committed": 0,
        "spent": 1,
        "total": 9
      },
      {
        "a": [
          "end",
          "curse"
        ],
        "result": "initiating procedure ended; result persists",
        "t": 0,
        "active": [
          "curse"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 4,
        "donor": 4,
        "committed": 0,
        "spent": 1,
        "total": 9
      },
      {
        "a": [
          "tick"
        ],
        "result": "elapsed",
        "t": 1,
        "active": [
          "curse"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 4,
        "donor": 4,
        "committed": 0,
        "spent": 1,
        "total": 9
      }
    ]
  },
  {
    "id": "L04",
    "pass": true,
    "checks": 2,
    "final": {
      "t": 0,
      "active": [],
      "repair": 0,
      "residue": 0,
      "crossings": 0,
      "pair": 3,
      "lost": 0,
      "free": 4,
      "donor": 4,
      "committed": 0,
      "spent": 1,
      "total": 9
    },
    "events": [
      {
        "a": [
          "start",
          "curse"
        ],
        "result": "started",
        "t": 0,
        "active": [
          "curse"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 4,
        "donor": 4,
        "committed": 0,
        "spent": 1,
        "total": 9
      },
      {
        "a": [
          "set",
          [
            "binding",
            false
          ]
        ],
        "result": "changed",
        "t": 0,
        "active": [],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 4,
        "donor": 4,
        "committed": 0,
        "spent": 1,
        "total": 9
      }
    ]
  },
  {
    "id": "L05",
    "pass": true,
    "checks": 4,
    "final": {
      "t": 1,
      "active": [],
      "repair": 0,
      "residue": 0,
      "crossings": 1,
      "pair": 2,
      "lost": 0,
      "free": 4,
      "donor": 4,
      "committed": 0,
      "spent": 1,
      "total": 9
    },
    "events": [
      {
        "a": [
          "start",
          "gate"
        ],
        "result": "started",
        "t": 0,
        "active": [
          "gate"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 4,
        "donor": 4,
        "committed": 1,
        "spent": 0,
        "total": 9
      },
      {
        "a": [
          "tick"
        ],
        "result": "elapsed",
        "t": 1,
        "active": [
          "gate"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 3,
        "donor": 4,
        "committed": 1,
        "spent": 1,
        "total": 9
      },
      {
        "a": [
          "cross"
        ],
        "result": "crossed",
        "t": 1,
        "active": [
          "gate"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 1,
        "pair": 2,
        "lost": 0,
        "free": 3,
        "donor": 4,
        "committed": 1,
        "spent": 1,
        "total": 9
      },
      {
        "a": [
          "set",
          [
            "alignment",
            false
          ]
        ],
        "result": "changed",
        "t": 1,
        "active": [],
        "repair": 0,
        "residue": 0,
        "crossings": 1,
        "pair": 2,
        "lost": 0,
        "free": 4,
        "donor": 4,
        "committed": 0,
        "spent": 1,
        "total": 9
      }
    ]
  },
  {
    "id": "L06",
    "pass": true,
    "checks": 5,
    "final": {
      "t": 0,
      "active": [],
      "repair": 0,
      "residue": 0,
      "crossings": 3,
      "pair": 0,
      "lost": 0,
      "free": 5,
      "donor": 4,
      "committed": 0,
      "spent": 0,
      "total": 9
    },
    "events": [
      {
        "a": [
          "start",
          "gate"
        ],
        "result": "started",
        "t": 0,
        "active": [
          "gate"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 4,
        "donor": 4,
        "committed": 1,
        "spent": 0,
        "total": 9
      },
      {
        "a": [
          "cross"
        ],
        "result": "crossed",
        "t": 0,
        "active": [
          "gate"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 1,
        "pair": 2,
        "lost": 0,
        "free": 4,
        "donor": 4,
        "committed": 1,
        "spent": 0,
        "total": 9
      },
      {
        "a": [
          "cross"
        ],
        "result": "crossed",
        "t": 0,
        "active": [
          "gate"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 2,
        "pair": 1,
        "lost": 0,
        "free": 4,
        "donor": 4,
        "committed": 1,
        "spent": 0,
        "total": 9
      },
      {
        "a": [
          "cross"
        ],
        "result": "crossed",
        "t": 0,
        "active": [],
        "repair": 0,
        "residue": 0,
        "crossings": 3,
        "pair": 0,
        "lost": 0,
        "free": 5,
        "donor": 4,
        "committed": 0,
        "spent": 0,
        "total": 9
      },
      {
        "a": [
          "cross"
        ],
        "result": "closed",
        "t": 0,
        "active": [],
        "repair": 0,
        "residue": 0,
        "crossings": 3,
        "pair": 0,
        "lost": 0,
        "free": 5,
        "donor": 4,
        "committed": 0,
        "spent": 0,
        "total": 9
      }
    ]
  },
  {
    "id": "L07",
    "pass": true,
    "checks": 4,
    "final": {
      "t": 0,
      "active": [],
      "repair": 0,
      "residue": 0,
      "crossings": 0,
      "pair": 3,
      "lost": 0,
      "free": 5,
      "donor": 4,
      "committed": 0,
      "spent": 0,
      "total": 9
    },
    "events": [
      {
        "a": [
          "start",
          "gate"
        ],
        "result": "started",
        "t": 0,
        "active": [
          "gate"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 4,
        "donor": 4,
        "committed": 1,
        "spent": 0,
        "total": 9
      },
      {
        "a": [
          "set",
          [
            "alignment",
            false
          ]
        ],
        "result": "changed",
        "t": 0,
        "active": [],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 5,
        "donor": 4,
        "committed": 0,
        "spent": 0,
        "total": 9
      },
      {
        "a": [
          "set",
          [
            "pair",
            3
          ]
        ],
        "result": "changed",
        "t": 0,
        "active": [],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 5,
        "donor": 4,
        "committed": 0,
        "spent": 0,
        "total": 9
      },
      {
        "a": [
          "start",
          "gate"
        ],
        "result": "missing condition",
        "t": 0,
        "active": [],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 5,
        "donor": 4,
        "committed": 0,
        "spent": 0,
        "total": 9
      }
    ]
  },
  {
    "id": "L08",
    "pass": true,
    "checks": 4,
    "final": {
      "t": 0,
      "active": [
        "recovered"
      ],
      "repair": 0,
      "residue": 0,
      "crossings": 0,
      "pair": 3,
      "lost": 2,
      "free": 5,
      "donor": 2,
      "committed": 0,
      "spent": 2,
      "total": 9
    },
    "events": [
      {
        "a": [
          "start",
          "recovered"
        ],
        "result": "started",
        "t": 0,
        "active": [
          "recovered"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 2,
        "free": 5,
        "donor": 2,
        "committed": 0,
        "spent": 2,
        "total": 9
      },
      {
        "a": [
          "set",
          [
            "sourcePattern",
            false
          ]
        ],
        "result": "changed",
        "t": 0,
        "active": [
          "recovered"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 2,
        "free": 5,
        "donor": 2,
        "committed": 0,
        "spent": 2,
        "total": 9
      },
      {
        "a": [
          "set",
          [
            "route",
            false
          ]
        ],
        "result": "changed",
        "t": 0,
        "active": [
          "recovered"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 2,
        "free": 5,
        "donor": 2,
        "committed": 0,
        "spent": 2,
        "total": 9
      },
      {
        "a": [
          "end",
          "recovered"
        ],
        "result": "initiating procedure ended; result persists",
        "t": 0,
        "active": [
          "recovered"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 2,
        "free": 5,
        "donor": 2,
        "committed": 0,
        "spent": 2,
        "total": 9
      }
    ]
  },
  {
    "id": "L09",
    "pass": true,
    "checks": 2,
    "final": {
      "t": 0,
      "active": [],
      "repair": 0,
      "residue": 0,
      "crossings": 0,
      "pair": 3,
      "lost": 2,
      "free": 7,
      "donor": 2,
      "committed": 0,
      "spent": 0,
      "total": 9
    },
    "events": [
      {
        "a": [
          "start",
          "summon"
        ],
        "result": "started",
        "t": 0,
        "active": [
          "summon"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 2,
        "free": 5,
        "donor": 2,
        "committed": 2,
        "spent": 0,
        "total": 9
      },
      {
        "a": [
          "set",
          [
            "route",
            false
          ]
        ],
        "result": "changed",
        "t": 0,
        "active": [],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 2,
        "free": 7,
        "donor": 2,
        "committed": 0,
        "spent": 0,
        "total": 9
      }
    ]
  },
  {
    "id": "L10",
    "pass": true,
    "checks": 3,
    "final": {
      "t": 0,
      "active": [
        "recovered"
      ],
      "repair": 0,
      "residue": 0,
      "crossings": 0,
      "pair": 3,
      "lost": 2,
      "free": 5,
      "donor": 0,
      "committed": 0,
      "spent": 2,
      "total": 7
    },
    "events": [
      {
        "a": [
          "start",
          "summon"
        ],
        "result": "started",
        "t": 0,
        "active": [
          "summon"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 2,
        "free": 5,
        "donor": 0,
        "committed": 2,
        "spent": 0,
        "total": 7
      },
      {
        "a": [
          "end",
          "summon"
        ],
        "result": "ended",
        "t": 0,
        "active": [],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 2,
        "free": 7,
        "donor": 0,
        "committed": 0,
        "spent": 0,
        "total": 7
      },
      {
        "a": [
          "start",
          "recovered"
        ],
        "result": "started",
        "t": 0,
        "active": [
          "recovered"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 2,
        "free": 5,
        "donor": 0,
        "committed": 0,
        "spent": 2,
        "total": 7
      }
    ]
  },
  {
    "id": "L11",
    "pass": true,
    "checks": 1,
    "final": {
      "t": 0,
      "active": [],
      "repair": 0,
      "residue": 0,
      "crossings": 0,
      "pair": 3,
      "lost": 0,
      "free": 5,
      "donor": 2,
      "committed": 0,
      "spent": 0,
      "total": 7
    },
    "events": [
      {
        "a": [
          "start",
          "summon"
        ],
        "result": "insufficient resource",
        "t": 0,
        "active": [],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 5,
        "donor": 2,
        "committed": 0,
        "spent": 0,
        "total": 7
      }
    ]
  },
  {
    "id": "L12",
    "pass": true,
    "checks": 1,
    "final": {
      "t": 0,
      "active": [],
      "repair": 0,
      "residue": 0,
      "crossings": 0,
      "pair": 3,
      "lost": 0,
      "free": 0,
      "donor": 4,
      "committed": 0,
      "spent": 0,
      "total": 4
    },
    "events": [
      {
        "a": [
          "start",
          "machine"
        ],
        "result": "insufficient resource",
        "t": 0,
        "active": [],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 0,
        "donor": 4,
        "committed": 0,
        "spent": 0,
        "total": 4
      }
    ]
  },
  {
    "id": "L13",
    "pass": true,
    "checks": 4,
    "final": {
      "t": 3,
      "active": [
        "machine"
      ],
      "repair": 0,
      "residue": 0,
      "crossings": 0,
      "pair": 3,
      "lost": 0,
      "free": 0,
      "donor": 4,
      "committed": 1,
      "spent": 3,
      "total": 8
    },
    "events": [
      {
        "a": [
          "start",
          "machine"
        ],
        "result": "started",
        "t": 0,
        "active": [
          "machine"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 0,
        "donor": 4,
        "committed": 1,
        "spent": 0,
        "total": 5
      },
      {
        "a": [
          "tick"
        ],
        "result": "elapsed",
        "t": 1,
        "active": [
          "machine"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 0,
        "donor": 4,
        "committed": 1,
        "spent": 1,
        "total": 6
      },
      {
        "a": [
          "tick"
        ],
        "result": "elapsed",
        "t": 2,
        "active": [
          "machine"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 0,
        "donor": 4,
        "committed": 1,
        "spent": 2,
        "total": 7
      },
      {
        "a": [
          "tick"
        ],
        "result": "elapsed",
        "t": 3,
        "active": [
          "machine"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 0,
        "donor": 4,
        "committed": 1,
        "spent": 3,
        "total": 8
      }
    ]
  },
  {
    "id": "L14",
    "pass": true,
    "checks": 5,
    "final": {
      "t": 3,
      "active": [],
      "repair": 0,
      "residue": 0,
      "crossings": 0,
      "pair": 3,
      "lost": 0,
      "free": 1,
      "donor": 4,
      "committed": 0,
      "spent": 2,
      "total": 7
    },
    "events": [
      {
        "a": [
          "start",
          "machine"
        ],
        "result": "started",
        "t": 0,
        "active": [
          "machine"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 1,
        "donor": 4,
        "committed": 1,
        "spent": 0,
        "total": 6
      },
      {
        "a": [
          "tick"
        ],
        "result": "elapsed",
        "t": 1,
        "active": [
          "machine"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 1,
        "donor": 4,
        "committed": 1,
        "spent": 1,
        "total": 7
      },
      {
        "a": [
          "set",
          [
            "gradient",
            false
          ]
        ],
        "result": "changed",
        "t": 1,
        "active": [
          "machine"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 1,
        "donor": 4,
        "committed": 1,
        "spent": 1,
        "total": 7
      },
      {
        "a": [
          "tick"
        ],
        "result": "elapsed",
        "t": 2,
        "active": [
          "machine"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 0,
        "donor": 4,
        "committed": 1,
        "spent": 2,
        "total": 7
      },
      {
        "a": [
          "tick"
        ],
        "result": "elapsed",
        "t": 3,
        "active": [],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 1,
        "donor": 4,
        "committed": 0,
        "spent": 2,
        "total": 7
      }
    ]
  },
  {
    "id": "L15",
    "pass": true,
    "checks": 3,
    "final": {
      "t": 1,
      "active": [
        "gate"
      ],
      "repair": 0,
      "residue": 0,
      "crossings": 0,
      "pair": 3,
      "lost": 0,
      "free": 1,
      "donor": 4,
      "committed": 1,
      "spent": 1,
      "total": 7
    },
    "events": [
      {
        "a": [
          "start",
          "gate"
        ],
        "result": "started",
        "t": 0,
        "active": [
          "gate"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 2,
        "donor": 4,
        "committed": 1,
        "spent": 0,
        "total": 7
      },
      {
        "a": [
          "start",
          "machine"
        ],
        "result": "started",
        "t": 0,
        "active": [
          "gate",
          "machine"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 1,
        "donor": 4,
        "committed": 2,
        "spent": 0,
        "total": 7
      },
      {
        "a": [
          "tick"
        ],
        "result": "elapsed",
        "t": 1,
        "active": [
          "gate"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 1,
        "donor": 4,
        "committed": 1,
        "spent": 1,
        "total": 7
      }
    ]
  },
  {
    "id": "L16",
    "pass": true,
    "checks": 3,
    "final": {
      "t": 1,
      "active": [
        "machine"
      ],
      "repair": 0,
      "residue": 0,
      "crossings": 0,
      "pair": 3,
      "lost": 0,
      "free": 1,
      "donor": 4,
      "committed": 1,
      "spent": 1,
      "total": 7
    },
    "events": [
      {
        "a": [
          "start",
          "machine"
        ],
        "result": "started",
        "t": 0,
        "active": [
          "machine"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 2,
        "donor": 4,
        "committed": 1,
        "spent": 0,
        "total": 7
      },
      {
        "a": [
          "start",
          "gate"
        ],
        "result": "started",
        "t": 0,
        "active": [
          "machine",
          "gate"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 1,
        "donor": 4,
        "committed": 2,
        "spent": 0,
        "total": 7
      },
      {
        "a": [
          "tick"
        ],
        "result": "elapsed",
        "t": 1,
        "active": [
          "machine"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 1,
        "donor": 4,
        "committed": 1,
        "spent": 1,
        "total": 7
      }
    ]
  },
  {
    "id": "L17",
    "pass": true,
    "checks": 5,
    "final": {
      "t": 3,
      "active": [],
      "repair": 0,
      "residue": 0,
      "crossings": 0,
      "pair": 3,
      "lost": 0,
      "free": 4,
      "donor": 4,
      "committed": 0,
      "spent": 1,
      "total": 9
    },
    "events": [
      {
        "a": [
          "start",
          "imprint"
        ],
        "result": "started",
        "t": 0,
        "active": [
          "imprint"
        ],
        "repair": 0,
        "residue": 3,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 4,
        "donor": 4,
        "committed": 0,
        "spent": 1,
        "total": 9
      },
      {
        "a": [
          "end",
          "imprint"
        ],
        "result": "initiating procedure ended; result persists",
        "t": 0,
        "active": [
          "imprint"
        ],
        "repair": 0,
        "residue": 3,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 4,
        "donor": 4,
        "committed": 0,
        "spent": 1,
        "total": 9
      },
      {
        "a": [
          "tick"
        ],
        "result": "elapsed",
        "t": 1,
        "active": [
          "imprint"
        ],
        "repair": 0,
        "residue": 2,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 4,
        "donor": 4,
        "committed": 0,
        "spent": 1,
        "total": 9
      },
      {
        "a": [
          "tick"
        ],
        "result": "elapsed",
        "t": 2,
        "active": [
          "imprint"
        ],
        "repair": 0,
        "residue": 1,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 4,
        "donor": 4,
        "committed": 0,
        "spent": 1,
        "total": 9
      },
      {
        "a": [
          "tick"
        ],
        "result": "elapsed",
        "t": 3,
        "active": [],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 4,
        "donor": 4,
        "committed": 0,
        "spent": 1,
        "total": 9
      }
    ]
  },
  {
    "id": "L18",
    "pass": true,
    "checks": 2,
    "final": {
      "t": 0,
      "active": [],
      "repair": 0,
      "residue": 0,
      "crossings": 0,
      "pair": 3,
      "lost": 0,
      "free": 5,
      "donor": 4,
      "committed": 0,
      "spent": 0,
      "total": 9
    },
    "events": [
      {
        "a": [
          "start",
          "disguise"
        ],
        "result": "started",
        "t": 0,
        "active": [
          "disguise"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 4,
        "donor": 4,
        "committed": 1,
        "spent": 0,
        "total": 9
      },
      {
        "a": [
          "set",
          [
            "device",
            false
          ]
        ],
        "result": "changed",
        "t": 0,
        "active": [],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 5,
        "donor": 4,
        "committed": 0,
        "spent": 0,
        "total": 9
      }
    ]
  },
  {
    "id": "L19",
    "pass": true,
    "checks": 3,
    "final": {
      "t": 0,
      "active": [],
      "repair": 0,
      "residue": 0,
      "crossings": 0,
      "pair": 3,
      "lost": 0,
      "free": 5,
      "donor": 4,
      "committed": 0,
      "spent": 0,
      "total": 9
    },
    "events": [
      {
        "a": [
          "read"
        ],
        "result": "observed",
        "t": 0,
        "active": [],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 5,
        "donor": 4,
        "committed": 0,
        "spent": 0,
        "total": 9
      },
      {
        "a": [
          "set",
          [
            "route",
            false
          ]
        ],
        "result": "changed",
        "t": 0,
        "active": [],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 5,
        "donor": 4,
        "committed": 0,
        "spent": 0,
        "total": 9
      },
      {
        "a": [
          "read"
        ],
        "result": "unavailable",
        "t": 0,
        "active": [],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 5,
        "donor": 4,
        "committed": 0,
        "spent": 0,
        "total": 9
      }
    ]
  },
  {
    "id": "L20",
    "pass": true,
    "checks": 2,
    "final": {
      "t": 0,
      "active": [],
      "repair": 0,
      "residue": 0,
      "crossings": 0,
      "pair": 3,
      "lost": 2,
      "free": 5,
      "donor": 2,
      "committed": 0,
      "spent": 2,
      "total": 9
    },
    "events": [
      {
        "a": [
          "start",
          "summon"
        ],
        "result": "started",
        "t": 0,
        "active": [
          "summon"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 2,
        "free": 5,
        "donor": 2,
        "committed": 2,
        "spent": 0,
        "total": 9
      },
      {
        "a": [
          "end",
          "summon"
        ],
        "result": "ended",
        "t": 0,
        "active": [],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 2,
        "free": 5,
        "donor": 2,
        "committed": 0,
        "spent": 2,
        "total": 9
      }
    ]
  },
  {
    "id": "L21",
    "pass": true,
    "checks": 3,
    "final": {
      "t": 0,
      "active": [],
      "repair": 0,
      "residue": 0,
      "crossings": 0,
      "pair": 3,
      "lost": 0,
      "free": 5,
      "donor": 4,
      "committed": 0,
      "spent": 0,
      "total": 9
    },
    "events": [
      {
        "a": [
          "start",
          "gate"
        ],
        "result": "started",
        "t": 0,
        "active": [
          "gate"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 4,
        "donor": 4,
        "committed": 1,
        "spent": 0,
        "total": 9
      },
      {
        "a": [
          "set",
          [
            "alignment",
            false
          ]
        ],
        "result": "changed",
        "t": 0,
        "active": [],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 5,
        "donor": 4,
        "committed": 0,
        "spent": 0,
        "total": 9
      },
      {
        "a": [
          "set",
          [
            "alignment",
            true
          ]
        ],
        "result": "changed",
        "t": 0,
        "active": [],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 0,
        "free": 5,
        "donor": 4,
        "committed": 0,
        "spent": 0,
        "total": 9
      }
    ]
  },
  {
    "id": "L22",
    "pass": true,
    "checks": 3,
    "final": {
      "t": 0,
      "active": [
        "recovered"
      ],
      "repair": 0,
      "residue": 0,
      "crossings": 0,
      "pair": 3,
      "lost": 2,
      "free": 5,
      "donor": 2,
      "committed": 0,
      "spent": 2,
      "total": 9
    },
    "events": [
      {
        "a": [
          "start",
          "recovered"
        ],
        "result": "started",
        "t": 0,
        "active": [
          "recovered"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 2,
        "free": 5,
        "donor": 2,
        "committed": 0,
        "spent": 2,
        "total": 9
      },
      {
        "a": [
          "set",
          [
            "sourcePattern",
            false
          ]
        ],
        "result": "changed",
        "t": 0,
        "active": [
          "recovered"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 2,
        "free": 5,
        "donor": 2,
        "committed": 0,
        "spent": 2,
        "total": 9
      },
      {
        "a": [
          "start",
          "recovered"
        ],
        "result": "missing source",
        "t": 0,
        "active": [
          "recovered"
        ],
        "repair": 0,
        "residue": 0,
        "crossings": 0,
        "pair": 3,
        "lost": 2,
        "free": 5,
        "donor": 2,
        "committed": 0,
        "spent": 2,
        "total": 9
      }
    ]
  }
]
```
## Next
Compare equivalent acoustic, mechanical, living-signature and natural implementations with explicit substitutions and measurement of fidelity. Test genuine resource conversion, independently sourced interfaces and concurrent/cascading dependencies; develop compact practitioner/GM records. Conduct independent authored cases and actual timed human tabletop tests before finalizing mechanics. No empirical playtest or measured GM timing.
