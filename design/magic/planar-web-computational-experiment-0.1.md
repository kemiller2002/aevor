# Planar web computational experiment 0.1
Date: 2026-12-04. Experimental noncanonical fixture, executed deterministic network model. Based on planar-reindexing-and-relational-interdependence.md, finite-surplus-and-planar-capacity.md, manifestation-cost-and-historical-repurposing.md, finite-information-and-epoch-transition.md. Owner constraints: reindex analogy, spiderweb interdependence, finite surplus, ordinary self-sustaining realities, additional manifestations require resources, Great Old Ones do not casually crush realities; they react to shift. Earlier eternal information superseded.

## Fixture
A Earth, B Meridian, C Threshold, D Archive, E Emergent. All naturally self-sustaining in baseline. Access edges undirected for fixture, not universal. Baseline AC, CB, BD; reindex AE, EC, BD. Separate support commitments AC 2, CB 3, BD 2, DE 1; reserve 12. Earth anchor supports C relay through AC; relay supports B ancient manifestation through CB; B manifestation supports D archive instrument through BD; D instrument supports E instrument through DE. Optional backup via E-B costs 3; matched backup scenario also adds 3 reserve to isolate redundancy from budget pressure. These are additional structures, not the entire realities. Historical information in D is distinguished from instrument accessing it: failure of instrument does not establish data erased; actual historical repurposing is not simulated. Explicit destruction of A/C is a counterfactual stress test, not an ancient-being strategy. Access loss alone cannot distinguish isolation from destruction. No universal clock; rounds are dependency propagation steps, not elapsed time. No autonomous agents, actual physics, human playtest or final game mechanics.

## Executed cases
[
  {
    "name": "baseline",
    "alive": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "reachable": [
      "A",
      "C",
      "B",
      "D"
    ],
    "active": [
      "AC",
      "CB",
      "BD",
      "DE"
    ],
    "structures": {
      "earthAnchor": true,
      "relay": true,
      "backup": false,
      "ancientManifestation": true,
      "archiveInstrument": true,
      "emergentInstrument": true
    },
    "failedStructures": [],
    "rounds": [
      {
        "round": 0,
        "failed": []
      }
    ],
    "initial": 12,
    "release": 0,
    "committed": 8,
    "allocated": 0,
    "remaining": 4,
    "accounting": true
  },
  {
    "name": "reindex only",
    "alive": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "reachable": [
      "A",
      "E",
      "C"
    ],
    "active": [
      "AC",
      "CB",
      "BD",
      "DE"
    ],
    "structures": {
      "earthAnchor": true,
      "relay": true,
      "backup": false,
      "ancientManifestation": true,
      "archiveInstrument": true,
      "emergentInstrument": true
    },
    "failedStructures": [],
    "rounds": [
      {
        "round": 0,
        "failed": []
      }
    ],
    "initial": 12,
    "release": 0,
    "committed": 8,
    "allocated": 0,
    "remaining": 4,
    "accounting": true
  },
  {
    "name": "cut AC",
    "alive": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "reachable": [
      "A",
      "C",
      "B",
      "D"
    ],
    "active": [
      "CB",
      "BD",
      "DE"
    ],
    "structures": {
      "earthAnchor": true,
      "relay": false,
      "backup": false,
      "ancientManifestation": false,
      "archiveInstrument": false,
      "emergentInstrument": false
    },
    "failedStructures": [
      "relay",
      "ancientManifestation",
      "archiveInstrument",
      "emergentInstrument"
    ],
    "rounds": [
      {
        "round": 0,
        "failed": []
      },
      {
        "round": 1,
        "failed": [
          "relay"
        ]
      },
      {
        "round": 2,
        "failed": [
          "relay",
          "ancientManifestation"
        ]
      },
      {
        "round": 3,
        "failed": [
          "relay",
          "ancientManifestation",
          "archiveInstrument"
        ]
      },
      {
        "round": 4,
        "failed": [
          "relay",
          "ancientManifestation",
          "archiveInstrument",
          "emergentInstrument"
        ]
      }
    ],
    "initial": 12,
    "release": 0,
    "committed": 6,
    "allocated": 0,
    "remaining": 6,
    "accounting": true
  },
  {
    "name": "remove Earth",
    "alive": [
      "B",
      "C",
      "D",
      "E"
    ],
    "reachable": [],
    "active": [
      "CB",
      "BD",
      "DE"
    ],
    "structures": {
      "earthAnchor": false,
      "relay": false,
      "backup": false,
      "ancientManifestation": false,
      "archiveInstrument": false,
      "emergentInstrument": false
    },
    "failedStructures": [
      "earthAnchor",
      "relay",
      "ancientManifestation",
      "archiveInstrument",
      "emergentInstrument"
    ],
    "rounds": [
      {
        "round": 0,
        "failed": [
          "earthAnchor"
        ]
      },
      {
        "round": 1,
        "failed": [
          "earthAnchor",
          "relay"
        ]
      },
      {
        "round": 2,
        "failed": [
          "earthAnchor",
          "relay",
          "ancientManifestation"
        ]
      },
      {
        "round": 3,
        "failed": [
          "earthAnchor",
          "relay",
          "ancientManifestation",
          "archiveInstrument"
        ]
      },
      {
        "round": 4,
        "failed": [
          "earthAnchor",
          "relay",
          "ancientManifestation",
          "archiveInstrument",
          "emergentInstrument"
        ]
      }
    ],
    "initial": 12,
    "release": 0,
    "committed": 6,
    "allocated": 0,
    "remaining": 6,
    "accounting": true
  },
  {
    "name": "remove Threshold",
    "alive": [
      "A",
      "B",
      "D",
      "E"
    ],
    "reachable": [
      "A"
    ],
    "active": [
      "BD",
      "DE"
    ],
    "structures": {
      "earthAnchor": true,
      "relay": false,
      "backup": false,
      "ancientManifestation": false,
      "archiveInstrument": false,
      "emergentInstrument": false
    },
    "failedStructures": [
      "relay",
      "ancientManifestation",
      "archiveInstrument",
      "emergentInstrument"
    ],
    "rounds": [
      {
        "round": 0,
        "failed": []
      },
      {
        "round": 1,
        "failed": [
          "relay",
          "ancientManifestation"
        ]
      },
      {
        "round": 2,
        "failed": [
          "relay",
          "ancientManifestation",
          "archiveInstrument"
        ]
      },
      {
        "round": 3,
        "failed": [
          "relay",
          "ancientManifestation",
          "archiveInstrument",
          "emergentInstrument"
        ]
      }
    ],
    "initial": 12,
    "release": 0,
    "committed": 3,
    "allocated": 0,
    "remaining": 9,
    "accounting": true
  },
  {
    "name": "redundant support",
    "alive": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "reachable": [
      "A",
      "C",
      "B",
      "D"
    ],
    "active": [
      "CB",
      "BD",
      "DE",
      "EB"
    ],
    "structures": {
      "earthAnchor": true,
      "relay": false,
      "backup": true,
      "ancientManifestation": true,
      "archiveInstrument": true,
      "emergentInstrument": true
    },
    "failedStructures": [
      "relay"
    ],
    "rounds": [
      {
        "round": 0,
        "failed": []
      },
      {
        "round": 1,
        "failed": [
          "relay"
        ]
      }
    ],
    "initial": 15,
    "release": 0,
    "committed": 9,
    "allocated": 0,
    "remaining": 6,
    "accounting": true
  },
  {
    "name": "shortage protect",
    "alive": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "reachable": [
      "A",
      "C",
      "B",
      "D"
    ],
    "active": [
      "AC",
      "CB",
      "BD",
      "DE"
    ],
    "structures": {
      "earthAnchor": true,
      "relay": true,
      "backup": false,
      "ancientManifestation": true,
      "archiveInstrument": true,
      "emergentInstrument": true
    },
    "failedStructures": [],
    "rounds": [
      {
        "round": 0,
        "failed": []
      }
    ],
    "initial": 12,
    "release": 0,
    "committed": 8,
    "allocated": 0,
    "remaining": 4,
    "accounting": true
  },
  {
    "name": "shortage preempt",
    "alive": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "reachable": [
      "A",
      "C",
      "B",
      "D"
    ],
    "active": [
      "BD",
      "DE"
    ],
    "structures": {
      "earthAnchor": true,
      "relay": false,
      "backup": false,
      "ancientManifestation": false,
      "archiveInstrument": false,
      "emergentInstrument": false
    },
    "failedStructures": [
      "relay",
      "ancientManifestation",
      "archiveInstrument",
      "emergentInstrument"
    ],
    "rounds": [
      {
        "round": 0,
        "failed": []
      },
      {
        "round": 1,
        "failed": [
          "relay",
          "ancientManifestation"
        ]
      },
      {
        "round": 2,
        "failed": [
          "relay",
          "ancientManifestation",
          "archiveInstrument"
        ]
      },
      {
        "round": 3,
        "failed": [
          "relay",
          "ancientManifestation",
          "archiveInstrument",
          "emergentInstrument"
        ]
      }
    ],
    "initial": 12,
    "release": 0,
    "committed": 3,
    "allocated": 7,
    "remaining": 2,
    "accounting": true
  },
  {
    "name": "new surplus",
    "alive": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "reachable": [
      "A",
      "C",
      "B",
      "D"
    ],
    "active": [
      "AC",
      "CB",
      "BD",
      "DE"
    ],
    "structures": {
      "earthAnchor": true,
      "relay": true,
      "backup": false,
      "ancientManifestation": true,
      "archiveInstrument": true,
      "emergentInstrument": true
    },
    "failedStructures": [],
    "rounds": [
      {
        "round": 0,
        "failed": []
      }
    ],
    "initial": 12,
    "release": 3,
    "committed": 8,
    "allocated": 7,
    "remaining": 0,
    "accounting": true
  },
  {
    "name": "dependent plane sensitivity",
    "alive": [
      "A",
      "C",
      "D",
      "E"
    ],
    "reachable": [
      "A",
      "C"
    ],
    "active": [
      "DE"
    ],
    "structures": {
      "earthAnchor": true,
      "relay": false,
      "backup": false,
      "ancientManifestation": false,
      "archiveInstrument": false,
      "emergentInstrument": false
    },
    "failedStructures": [
      "relay",
      "ancientManifestation",
      "archiveInstrument",
      "emergentInstrument"
    ],
    "rounds": [
      {
        "round": 0,
        "failed": []
      },
      {
        "round": 1,
        "failed": [
          "relay"
        ]
      },
      {
        "round": 2,
        "failed": [
          "relay",
          "ancientManifestation"
        ]
      },
      {
        "round": 3,
        "failed": [
          "relay",
          "ancientManifestation",
          "archiveInstrument"
        ]
      },
      {
        "round": 4,
        "failed": [
          "relay",
          "ancientManifestation",
          "archiveInstrument",
          "emergentInstrument"
        ]
      }
    ],
    "initial": 12,
    "release": 0,
    "committed": 1,
    "allocated": 0,
    "remaining": 11,
    "accounting": true
  }
]

## Reproducible analytical JavaScript (not production implementation; F# remains application direction)
```javascript
function run({name,reindex=false,remove=[],cut=[],redundant=false,request=0,policy="protect",release=0,dependentPlane=false}){
 const planes=["A","B","C","D","E"], alive=new Set(planes.filter(x=>!remove.includes(x)));
 let access=reindex?[["A","E"],["E","C"],["B","D"]]:[["A","C"],["C","B"],["B","D"]];
 const edges=[{id:"AC",ends:["A","C"],cost:2},{id:"CB",ends:["C","B"],cost:3},{id:"BD",ends:["B","D"],cost:2},{id:"DE",ends:["D","E"],cost:1}];
 if(redundant)edges.push({id:"EB",ends:["E","B"],cost:3});
 const initial=12+(redundant?3:0),active=new Set(edges.filter(e=>e.ends.every(x=>alive.has(x))&&!cut.includes(e.id)).map(e=>e.id));
 const cost=()=>edges.filter(e=>active.has(e.id)).reduce((s,e)=>s+e.cost,0);
 let reserve=initial+release,allocated=0;
 if(policy==="preempt"&&request>reserve-cost()){for(const id of ["AC","CB","BD","DE","EB"]){if(active.has(id))active.delete(id);if(request<=reserve-cost())break;}}
 if(request<=reserve-cost())allocated=request;
 const rounds=[],structures={};let prev=null;
 for(let i=0;i<8;i++){
 const next={earthAnchor:alive.has("A"),relay:alive.has("C")&&alive.has("A")&&active.has("AC"),backup:redundant&&alive.has("E")&&active.has("EB")};
 next.ancientManifestation=alive.has("B")&&((next.relay&&active.has("CB"))||next.backup);
 next.archiveInstrument=alive.has("D")&&next.ancientManifestation&&active.has("BD");
 next.emergentInstrument=alive.has("E")&&next.archiveInstrument&&active.has("DE");
 // synchronous trace based on prior state, for illustration
 const stage=prev===null?{earthAnchor:next.earthAnchor,relay:true,backup:next.backup,ancientManifestation:true,archiveInstrument:true,emergentInstrument:true}:{earthAnchor:next.earthAnchor,relay:next.relay,backup:next.backup,ancientManifestation:alive.has("B")&&((prev.relay&&active.has("CB"))||prev.backup),archiveInstrument:alive.has("D")&&prev.ancientManifestation&&active.has("BD"),emergentInstrument:alive.has("E")&&prev.archiveInstrument&&active.has("DE")};
 if(prev&&JSON.stringify(stage)===JSON.stringify(prev))break;
 rounds.push({round:i,failed:Object.keys(stage).filter(k=>!stage[k]&&k!=="backup")});prev=stage;
 }
 Object.assign(structures,prev);
 if(dependentPlane&&!structures.ancientManifestation){alive.delete("B");for(const e of edges)if(e.ends.includes("B"))active.delete(e.id);}
 access=access.filter(e=>e.every(x=>alive.has(x)));
 const seen=new Set(alive.has("A")?["A"]:[]);let change=true;while(change){change=false;for(const [a,b] of access){if(seen.has(a)&&!seen.has(b)){seen.add(b);change=true;}if(seen.has(b)&&!seen.has(a)){seen.add(a);change=true;}}}
 return {name,alive:[...alive],reachable:[...seen],active:[...active],structures,failedStructures:Object.entries(structures).filter(([k,v])=>!v&&k!=="backup").map(([k])=>k),rounds,initial,release,committed:cost(),allocated,remaining:reserve-cost()-allocated,accounting:reserve===cost()+allocated+(reserve-cost()-allocated)};
}
const cases=[{"name":"baseline"},{"name":"reindex only","reindex":true},{"name":"cut AC","cut":["AC"]},{"name":"remove Earth","remove":["A"]},{"name":"remove Threshold","remove":["C"]},{"name":"redundant support","cut":["AC"],"redundant":true},{"name":"shortage protect","request":7},{"name":"shortage preempt","request":7,"policy":"preempt"},{"name":"new surplus","request":7,"release":3},{"name":"dependent plane sensitivity","cut":["AC"],"dependentPlane":true}];
console.log(JSON.stringify(cases.map(run),null,2));
```

## Interpretation and limitations
Reindex alone changes reachable set, not support commitments or manifestations in this fixture. Cutting AC demonstrates cascade through actual support relations; independent planes remain manifested. Earth or Threshold removal demonstrates indirect importance to B despite no direct Earth-B edge. This is a constructed counterexample to power determining structural importance, not evidence Earth is cosmologically central or that all networks behave this way. Backup prevents downstream failure here, at cost of extra commitment; comparison grants extra reserve and does not establish free resilience. Protect policy rejects new request when insufficient; preempt releases edges in fixed arbitrary order with full recoverability, satisfying request at expense of linked structures. Failed structures do not automatically release all their support commitments; accounting is deliberately conservative and actual recovery unknown. Release scenario assumes an extra 3 units from completed history, does not simulate loss of source detail. Dependent-plane sensitivity assumes B has altered itself so its continued ordinary manifestation now depends on ancient manifestation; B removed after cascade and B commitments released. This is a deliberately different premise, not universal plane collapse rule. Cascade trace uses synchronous steps with previously active structures assumed at intervention; not a physical propagation speed. Reindex may alter support too in other fixtures, not simulated here. No causal feedback cycles, competing distributed allocators, history decay, temporal reversal or dynamic creation of realities. Access undirected and abstract. Budget units hypothetical; no universal conserved energy total. No actual historical information destruction inferred from failed observation.

## Campaign consequences and further tests
Distinguish failure of access, loss of capability, cessation of manifestation and irreversible historical repurposing. Ancient being may be unable to tell which happened from a failed ritual. A mundane reality may host a structurally important relation; importance can be regional, conditional and invisible, not a human destiny or chosen-one premise. Great Old Ones may choose observation, redundancy, local repair, negotiation and migration rather than crushing a reality because indirect dependencies can matter. Test alternative networks and independent oracle, causal loops, local surplus routing, partial recoverability, donor-history depletion, opposed observer order and emergent connections before deciding any universal failure order. No assumption shift caused by surplus exhaustion; reindex is separate from redistribution and dissolution. Preserve actual owner direction; model assumptions pending review.
