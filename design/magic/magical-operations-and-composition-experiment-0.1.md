# Magical operations and typed composition experiment 0.1
Date: 2026-12-05. Experimental author-facing vocabulary; not approved universal laws, schools, player skills or spell construction arithmetic. Source fixtures verified directly on main: experimental-phenomenon-library-0.1.md, foundational-decisions.md, ../cosmology/magical-principles-techniques-procedures.md. All forty source fixtures remain independent unless compatible interfaces explicitly established.

## Decomposition
Ten candidate labels: P=Perception; T=Transfer; X=Transformation; C=Connection; E=Separation; R=Reconstruction; Z=Stabilization; D=Displacement; A=Amplification; S=Suppression. Labels describe effects, not automatically executable primitives; multiple labels may overlap. M28 and M40 include natural consequences rather than voluntary operations. M25 does not establish resurrection, M22 does not establish raw signal recording. This is a manual semantic classification, not proof of completeness.
| Fixture | Labels | Scope |
|---|---|---|
| M01 | S | combustion only |
| M02 | T,C | heat; contact and gradient |
| M03 | R,X | geometry; retained mass |
| M04 | X,C | optical only |
| M05 | A | existing crack and load |
| M06 | A,X | existing biological repair and inputs |
| M07 | T,C,P | living sensory response |
| M08 | S | metabolism not time |
| M09 | S | one aging process |
| M10 | T,C | specified environmental input |
| M11 | C,D | traversable adjacency; alignment |
| M12 | C,D | overlap volume |
| M13 | D,C | existing identity binding |
| M14 | D | temporary adjacency |
| M15 | D | existing momentum |
| M16 | D | relative temporal rate |
| M17 | T,D | light delay not event delay |
| M18 | R,X | surface only |
| M19 | T,P | other-plane signal not local prediction |
| M20 | R,P | sensory replay not event reset |
| M21 | T,C,P | selected sensory signal |
| M22 | T | record recalled image; encoding/preservation candidate |
| M23 | S | recognition not visual input |
| M24 | P,C | second viewpoint |
| M25 | C,Z,P | anchored conscious manifestation; no reconstruction established |
| M26 | P | residual disturbance |
| M27 | T,C | pair-specific signal |
| M28 | X,P | persistent property and detection; formation process unknown |
| M29 | A | existing accessibility; type unchanged |
| M30 | E | specific link interrupted |
| M31 | C,D | natural traversable opening |
| M32 | X,C | local effective property |
| M33 | T,C,P | light and conditional sound |
| M34 | T,D | matter; aperture and destination |
| M35 | C | multiple separately specified interfaces |
| M36 | Z,T | vibration; gradient supply |
| M37 | S | one interaction type |
| M38 | C | new independent relationship; not mere copying |
| M39 | A | bounded positive feedback |
| M40 | X | component relationship changes as consequence, not intentional operation |
Counts (nonexclusive): {"Perception":9,"Transfer":11,"Transformation":7,"Connection":16,"Separation":1,"Reconstruction":3,"Stabilization":2,"Displacement":9,"Amplification":4,"Suppression":5}.

## Findings and revisions
All 40 can be described, but descriptive coverage is weak evidence: transformation is broad, connection can mean establishing or merely exploiting an existing link, displacement can describe momentum or topology, and perception is often an application rather than a mechanism. Separate (1) actual state changes, (2) enabling conditions and interfaces, (3) observation/control and representation, (4) ordinary consequences. Candidate missing distinctions: encoding/translation between representations; storing/preserving information or resources; sourcing/allocating resources; directing/routing an interaction; conditional triggering. These may be techniques or control/resource layers rather than fundamental operations. Do not introduce additional primitives just to label every effect. Reconstruction must distinguish historical pattern reading from actual manifestation, identity and restoration of mass; suppression differs from severing a link; amplification cannot change transmission type. Natural occurrence and operator intention not required. An operation label grants no capability. Scope is typed by carrier, relation, target, direction, conditions, resources, capacity, provenance and effects; interfaces need actual evidence. Deterministic when complete conditions known. No universal unit cost or mandatory roll.

## Executed composition fixture
20 deterministic tests; 20/20 matched authored expected status and selected final state. This is a regression check of deliberately specified local rules, not a discovery engine or independent empirical oracle. New candidate optical recorder C04/C06 is an explicitly stipulated compatible interface, not deduced from M22; gradient source M36 to M02, M36 to M33, filter behavior, crossing wear and all numerical quantities are fixture assumptions. Resource units and heat quantities are separate abstract state, no global energy conservation asserted. Stops at first non-ok step; earlier effects persist. Feedback limit combines tested range and resource insufficiency, not universal cap. C19 unknown explicitly not impossible. No human playtest or timing measured. Tests cover order dependence, independent effects, lack of compatibility, resource exhaustion, component replacement, source availability and novel candidate uses. Do not treat any resulting device as canon.
| Test | Scenario | Expected | Actual |
|---|---|---|---|
| C01 | Gradient powered heat transfer | success | success |
| C02 | No gradient input | insufficient input | insufficient input |
| C03 | Amplified optical observation does not permit matter | incompatible interface | incompatible interface |
| C04 | Optical relay to compatible hypothetical recorder | success | success |
| C05 | Filter before recording | condition missing | condition missing |
| C06 | Filter after recording | success | success |
| C07 | M22 memory recorder cannot accept raw light without interface | condition missing | condition missing |
| C08 | Sound requires separate condition | condition missing | condition missing |
| C09 | Compatible sustained vibration enables sound | success | success |
| C10 | Pair wear limits crossings | condition missing | condition missing |
| C11 | Replacement restores operation | success | success |
| C12 | Pair replacement cannot overcome bad alignment | condition missing | condition missing |
| C13 | Specific severance leaves optical path unchanged | success | success |
| C14 | Repair does not create mass | incompatible interface | incompatible interface |
| C15 | Missing history prevents repair | condition missing | condition missing |
| C16 | Existing crack propagates under load | success | success |
| C17 | Intact specimen not affected | condition missing | condition missing |
| C18 | Bounded feedback consumes resources | outside established range or insufficient input | outside established range or insufficient input |
| C19 | Unknown optical to historical identity interface | unknown mechanism | unknown mechanism |
| C20 | Observation order matters with filter and independent memory record | success | success |

## Practical GM proposal
Ask intended effect and method, identify known actual mechanism, check compatible interfaces and available conditions/resources, resolve genuine uncertainty once through existing core rules, update only relevant state. Established impossible under stated method vs unknown mechanism vs missing condition must be distinct. Known procedure automatic under complete conditions; no extra rolls for each operation. New combinations that follow established mechanisms may work immediately; unexplored interface requires evidence/experiment, not arbitrary veto. Keep operation labels optional author vocabulary, never player-facing mandatory algebra. Ordinary competence and technology remain meaningful.

## Reproducibility
```javascript
function test(c){
 const s={energy:8,heatSource:6,heatReceiver:0,light:2,sound:0,matter:0,signal:1,record:0,gate:false,aligned:true,pair:3,repair:0,material:2,history:true,crack:1,load:2,...c.initial};
 const trace=[];let status="success";
 for(const step of c.steps){
 let result="ok";switch(step){
 case "vibration":if(s.energy>=2){s.energy-=2;s.vibration=2}else result="insufficient input";break;
 case "heat":if(s.vibration>=1&&s.heatSource>=2){s.heatSource-=2;s.heatReceiver+=2}else result="condition missing";break;
 case "optical":if(s.aligned)s.light=2;else result="condition missing";break;
 case "sound":if(s.aligned&&s.vibration>=2)s.sound=1;else result="condition missing";break;
 case "amplifyLight":if(s.light>0&&s.energy>=1){s.energy--;s.light*=2}else result="condition missing";break;
 case "amplifyMatter":result="incompatible interface";break;
 case "recordLight":if(s.light>0&&s.energy>=1){s.energy--;s.record=s.light}else result="condition missing";break;
 case "recordMemory":if(s.memory&&s.energy>=1){s.energy--;s.record=s.memory}else result="condition missing";break;
 case "filterLight":s.light=0;break;
 case "open":if(s.aligned&&s.pair>0&&s.energy>=1){s.energy--;s.gate=true}else result="condition missing";break;
 case "cross":if(s.gate&&s.aligned&&s.pair>0){s.matter++;s.pair--;if(!s.pair)s.gate=false}else result="condition missing";break;
 case "replacePair":if(s.spare){s.spare--;s.pair=3;s.gate=false}else result="condition missing";break;
 case "severSignal":s.signal=0;break;
 case "repair":if(s.history&&s.material>0&&s.energy>=1){s.energy--;s.repair=s.material}else result="condition missing";break;
 case "createMissingMass":result="incompatible interface";break;
 case "fracture":if(s.crack>0&&s.load>0)s.crack++;else result="condition missing";break;
 case "feedback":if(s.energy>=s.signal&&s.signal>0&&s.signal<=4){s.energy-=s.signal;s.signal*=2}else result="outside established range or insufficient input";break;
 case "unknown":result="unknown mechanism";break;
 default:throw Error("unknown test action");
 }
 trace.push({step,result,state:{...s}});if(result!=="ok"){status=result;break;}
 }
 return {id:c.id,status,pass:status===c.expected&&Object.entries(c.end||{}).every(([k,v])=>s[k]===v),trace};
}
const cases=[
  {
    "id": "C01",
    "description": "Gradient powered heat transfer",
    "steps": [
      "vibration",
      "heat",
      "heat"
    ],
    "expected": "success",
    "end": {
      "energy": 6,
      "heatSource": 2,
      "heatReceiver": 4
    }
  },
  {
    "id": "C02",
    "description": "No gradient input",
    "initial": {
      "energy": 0
    },
    "steps": [
      "vibration",
      "heat"
    ],
    "expected": "insufficient input"
  },
  {
    "id": "C03",
    "description": "Amplified optical observation does not permit matter",
    "steps": [
      "optical",
      "amplifyLight",
      "amplifyMatter"
    ],
    "expected": "incompatible interface",
    "end": {
      "matter": 0
    }
  },
  {
    "id": "C04",
    "description": "Optical relay to compatible hypothetical recorder",
    "steps": [
      "optical",
      "amplifyLight",
      "recordLight"
    ],
    "expected": "success",
    "end": {
      "record": 4,
      "energy": 6
    }
  },
  {
    "id": "C05",
    "description": "Filter before recording",
    "steps": [
      "optical",
      "filterLight",
      "recordLight"
    ],
    "expected": "condition missing",
    "end": {
      "record": 0
    }
  },
  {
    "id": "C06",
    "description": "Filter after recording",
    "steps": [
      "optical",
      "recordLight",
      "filterLight"
    ],
    "expected": "success",
    "end": {
      "record": 2,
      "light": 0
    }
  },
  {
    "id": "C07",
    "description": "M22 memory recorder cannot accept raw light without interface",
    "steps": [
      "optical",
      "recordMemory"
    ],
    "expected": "condition missing"
  },
  {
    "id": "C08",
    "description": "Sound requires separate condition",
    "steps": [
      "optical",
      "sound"
    ],
    "expected": "condition missing"
  },
  {
    "id": "C09",
    "description": "Compatible sustained vibration enables sound",
    "steps": [
      "vibration",
      "optical",
      "sound"
    ],
    "expected": "success",
    "end": {
      "sound": 1
    }
  },
  {
    "id": "C10",
    "description": "Pair wear limits crossings",
    "steps": [
      "open",
      "cross",
      "cross",
      "cross",
      "cross"
    ],
    "expected": "condition missing",
    "end": {
      "matter": 3,
      "pair": 0
    }
  },
  {
    "id": "C11",
    "description": "Replacement restores operation",
    "initial": {
      "spare": 1
    },
    "steps": [
      "open",
      "cross",
      "cross",
      "cross",
      "replacePair",
      "open",
      "cross"
    ],
    "expected": "success",
    "end": {
      "matter": 4,
      "pair": 2
    }
  },
  {
    "id": "C12",
    "description": "Pair replacement cannot overcome bad alignment",
    "initial": {
      "spare": 1,
      "aligned": false
    },
    "steps": [
      "replacePair",
      "open"
    ],
    "expected": "condition missing"
  },
  {
    "id": "C13",
    "description": "Specific severance leaves optical path unchanged",
    "steps": [
      "severSignal",
      "optical"
    ],
    "expected": "success",
    "end": {
      "signal": 0,
      "light": 2
    }
  },
  {
    "id": "C14",
    "description": "Repair does not create mass",
    "steps": [
      "repair",
      "createMissingMass"
    ],
    "expected": "incompatible interface",
    "end": {
      "repair": 2,
      "material": 2
    }
  },
  {
    "id": "C15",
    "description": "Missing history prevents repair",
    "initial": {
      "history": false
    },
    "steps": [
      "repair"
    ],
    "expected": "condition missing"
  },
  {
    "id": "C16",
    "description": "Existing crack propagates under load",
    "steps": [
      "fracture"
    ],
    "expected": "success",
    "end": {
      "crack": 2
    }
  },
  {
    "id": "C17",
    "description": "Intact specimen not affected",
    "initial": {
      "crack": 0
    },
    "steps": [
      "fracture"
    ],
    "expected": "condition missing"
  },
  {
    "id": "C18",
    "description": "Bounded feedback consumes resources",
    "steps": [
      "feedback",
      "feedback",
      "feedback",
      "feedback"
    ],
    "expected": "outside established range or insufficient input",
    "end": {
      "signal": 8,
      "energy": 1
    }
  },
  {
    "id": "C19",
    "description": "Unknown optical to historical identity interface",
    "steps": [
      "optical",
      "unknown"
    ],
    "expected": "unknown mechanism"
  },
  {
    "id": "C20",
    "description": "Observation order matters with filter and independent memory record",
    "initial": {
      "memory": 3
    },
    "steps": [
      "filterLight",
      "recordMemory"
    ],
    "expected": "success",
    "end": {
      "record": 3,
      "light": 0
    }
  }
];
console.log(JSON.stringify(cases.map(test),null,2));
```
Analytical JS scratch only; production F# preference unchanged.
## Full results
```json
[
  {
    "id": "C01",
    "status": "success",
    "pass": true,
    "trace": [
      {
        "step": "vibration",
        "result": "ok",
        "state": {
          "energy": 6,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2,
          "vibration": 2
        }
      },
      {
        "step": "heat",
        "result": "ok",
        "state": {
          "energy": 6,
          "heatSource": 4,
          "heatReceiver": 2,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2,
          "vibration": 2
        }
      },
      {
        "step": "heat",
        "result": "ok",
        "state": {
          "energy": 6,
          "heatSource": 2,
          "heatReceiver": 4,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2,
          "vibration": 2
        }
      }
    ]
  },
  {
    "id": "C02",
    "status": "insufficient input",
    "pass": true,
    "trace": [
      {
        "step": "vibration",
        "result": "insufficient input",
        "state": {
          "energy": 0,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      }
    ]
  },
  {
    "id": "C03",
    "status": "incompatible interface",
    "pass": true,
    "trace": [
      {
        "step": "optical",
        "result": "ok",
        "state": {
          "energy": 8,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      },
      {
        "step": "amplifyLight",
        "result": "ok",
        "state": {
          "energy": 7,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 4,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      },
      {
        "step": "amplifyMatter",
        "result": "incompatible interface",
        "state": {
          "energy": 7,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 4,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      }
    ]
  },
  {
    "id": "C04",
    "status": "success",
    "pass": true,
    "trace": [
      {
        "step": "optical",
        "result": "ok",
        "state": {
          "energy": 8,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      },
      {
        "step": "amplifyLight",
        "result": "ok",
        "state": {
          "energy": 7,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 4,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      },
      {
        "step": "recordLight",
        "result": "ok",
        "state": {
          "energy": 6,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 4,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 4,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      }
    ]
  },
  {
    "id": "C05",
    "status": "condition missing",
    "pass": true,
    "trace": [
      {
        "step": "optical",
        "result": "ok",
        "state": {
          "energy": 8,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      },
      {
        "step": "filterLight",
        "result": "ok",
        "state": {
          "energy": 8,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 0,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      },
      {
        "step": "recordLight",
        "result": "condition missing",
        "state": {
          "energy": 8,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 0,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      }
    ]
  },
  {
    "id": "C06",
    "status": "success",
    "pass": true,
    "trace": [
      {
        "step": "optical",
        "result": "ok",
        "state": {
          "energy": 8,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      },
      {
        "step": "recordLight",
        "result": "ok",
        "state": {
          "energy": 7,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 2,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      },
      {
        "step": "filterLight",
        "result": "ok",
        "state": {
          "energy": 7,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 0,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 2,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      }
    ]
  },
  {
    "id": "C07",
    "status": "condition missing",
    "pass": true,
    "trace": [
      {
        "step": "optical",
        "result": "ok",
        "state": {
          "energy": 8,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      },
      {
        "step": "recordMemory",
        "result": "condition missing",
        "state": {
          "energy": 8,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      }
    ]
  },
  {
    "id": "C08",
    "status": "condition missing",
    "pass": true,
    "trace": [
      {
        "step": "optical",
        "result": "ok",
        "state": {
          "energy": 8,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      },
      {
        "step": "sound",
        "result": "condition missing",
        "state": {
          "energy": 8,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      }
    ]
  },
  {
    "id": "C09",
    "status": "success",
    "pass": true,
    "trace": [
      {
        "step": "vibration",
        "result": "ok",
        "state": {
          "energy": 6,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2,
          "vibration": 2
        }
      },
      {
        "step": "optical",
        "result": "ok",
        "state": {
          "energy": 6,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2,
          "vibration": 2
        }
      },
      {
        "step": "sound",
        "result": "ok",
        "state": {
          "energy": 6,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 1,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2,
          "vibration": 2
        }
      }
    ]
  },
  {
    "id": "C10",
    "status": "condition missing",
    "pass": true,
    "trace": [
      {
        "step": "open",
        "result": "ok",
        "state": {
          "energy": 7,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": true,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      },
      {
        "step": "cross",
        "result": "ok",
        "state": {
          "energy": 7,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 1,
          "signal": 1,
          "record": 0,
          "gate": true,
          "aligned": true,
          "pair": 2,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      },
      {
        "step": "cross",
        "result": "ok",
        "state": {
          "energy": 7,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 2,
          "signal": 1,
          "record": 0,
          "gate": true,
          "aligned": true,
          "pair": 1,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      },
      {
        "step": "cross",
        "result": "ok",
        "state": {
          "energy": 7,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 3,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 0,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      },
      {
        "step": "cross",
        "result": "condition missing",
        "state": {
          "energy": 7,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 3,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 0,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      }
    ]
  },
  {
    "id": "C11",
    "status": "success",
    "pass": true,
    "trace": [
      {
        "step": "open",
        "result": "ok",
        "state": {
          "energy": 7,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": true,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2,
          "spare": 1
        }
      },
      {
        "step": "cross",
        "result": "ok",
        "state": {
          "energy": 7,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 1,
          "signal": 1,
          "record": 0,
          "gate": true,
          "aligned": true,
          "pair": 2,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2,
          "spare": 1
        }
      },
      {
        "step": "cross",
        "result": "ok",
        "state": {
          "energy": 7,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 2,
          "signal": 1,
          "record": 0,
          "gate": true,
          "aligned": true,
          "pair": 1,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2,
          "spare": 1
        }
      },
      {
        "step": "cross",
        "result": "ok",
        "state": {
          "energy": 7,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 3,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 0,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2,
          "spare": 1
        }
      },
      {
        "step": "replacePair",
        "result": "ok",
        "state": {
          "energy": 7,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 3,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2,
          "spare": 0
        }
      },
      {
        "step": "open",
        "result": "ok",
        "state": {
          "energy": 6,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 3,
          "signal": 1,
          "record": 0,
          "gate": true,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2,
          "spare": 0
        }
      },
      {
        "step": "cross",
        "result": "ok",
        "state": {
          "energy": 6,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 4,
          "signal": 1,
          "record": 0,
          "gate": true,
          "aligned": true,
          "pair": 2,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2,
          "spare": 0
        }
      }
    ]
  },
  {
    "id": "C12",
    "status": "condition missing",
    "pass": true,
    "trace": [
      {
        "step": "replacePair",
        "result": "ok",
        "state": {
          "energy": 8,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": false,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2,
          "spare": 0
        }
      },
      {
        "step": "open",
        "result": "condition missing",
        "state": {
          "energy": 8,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": false,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2,
          "spare": 0
        }
      }
    ]
  },
  {
    "id": "C13",
    "status": "success",
    "pass": true,
    "trace": [
      {
        "step": "severSignal",
        "result": "ok",
        "state": {
          "energy": 8,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 0,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      },
      {
        "step": "optical",
        "result": "ok",
        "state": {
          "energy": 8,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 0,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      }
    ]
  },
  {
    "id": "C14",
    "status": "incompatible interface",
    "pass": true,
    "trace": [
      {
        "step": "repair",
        "result": "ok",
        "state": {
          "energy": 7,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 2,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      },
      {
        "step": "createMissingMass",
        "result": "incompatible interface",
        "state": {
          "energy": 7,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 2,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      }
    ]
  },
  {
    "id": "C15",
    "status": "condition missing",
    "pass": true,
    "trace": [
      {
        "step": "repair",
        "result": "condition missing",
        "state": {
          "energy": 8,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": false,
          "crack": 1,
          "load": 2
        }
      }
    ]
  },
  {
    "id": "C16",
    "status": "success",
    "pass": true,
    "trace": [
      {
        "step": "fracture",
        "result": "ok",
        "state": {
          "energy": 8,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 2,
          "load": 2
        }
      }
    ]
  },
  {
    "id": "C17",
    "status": "condition missing",
    "pass": true,
    "trace": [
      {
        "step": "fracture",
        "result": "condition missing",
        "state": {
          "energy": 8,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 0,
          "load": 2
        }
      }
    ]
  },
  {
    "id": "C18",
    "status": "outside established range or insufficient input",
    "pass": true,
    "trace": [
      {
        "step": "feedback",
        "result": "ok",
        "state": {
          "energy": 7,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 2,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      },
      {
        "step": "feedback",
        "result": "ok",
        "state": {
          "energy": 5,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 4,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      },
      {
        "step": "feedback",
        "result": "ok",
        "state": {
          "energy": 1,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 8,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      },
      {
        "step": "feedback",
        "result": "outside established range or insufficient input",
        "state": {
          "energy": 1,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 8,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      }
    ]
  },
  {
    "id": "C19",
    "status": "unknown mechanism",
    "pass": true,
    "trace": [
      {
        "step": "optical",
        "result": "ok",
        "state": {
          "energy": 8,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      },
      {
        "step": "unknown",
        "result": "unknown mechanism",
        "state": {
          "energy": 8,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 2,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2
        }
      }
    ]
  },
  {
    "id": "C20",
    "status": "success",
    "pass": true,
    "trace": [
      {
        "step": "filterLight",
        "result": "ok",
        "state": {
          "energy": 8,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 0,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 0,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2,
          "memory": 3
        }
      },
      {
        "step": "recordMemory",
        "result": "ok",
        "state": {
          "energy": 7,
          "heatSource": 6,
          "heatReceiver": 0,
          "light": 0,
          "sound": 0,
          "matter": 0,
          "signal": 1,
          "record": 3,
          "gate": false,
          "aligned": true,
          "pair": 3,
          "repair": 0,
          "material": 2,
          "history": true,
          "crack": 1,
          "load": 2,
          "memory": 3
        }
      }
    ]
  }
]
```
## Next
Compare alternative smaller operation taxonomy and typed state model, test against held-out new phenomena (not retrofitting existing list), expand resource provenance and conversion with mundane inputs and historical donors. Test equivalent implementations, automation, nonhuman operator interfaces, order and simultaneous composition, failure/unknown distinction and actual GM usability. Preserve open questions; no final operation count or universal law adopted.
