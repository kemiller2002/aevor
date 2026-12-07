# Magical principles and state model experiment 0.1
Date: 2026-12-05. Candidate author-facing representation, not canonical laws or player-facing algebra. Sources verified on main: foundational-decisions.md; magical-operations-and-composition-experiment-0.1.md; cosmology-decision-register.md.

## Purpose and representation
Compare operation vocabulary with a smaller descriptive state model, using 32 new application scenarios not enumerated in the original 40 as standalone entries (many deliberately reuse mechanisms). They are authored transfer tests, not independently held-out empirical evidence. Seven questions: state (entity and actual properties), relationship (typed directed interface, existence vs accessibility), information (source pattern, evidence, provenance and identity distinct), resources (available and committed, donor compatibility and cost), conditions (actual prerequisites, including location, operator and timing), change (explicit transition law and consequences), persistence (independent or dependent continuation). These are record dimensions, not seven fundamental forces. Conditions and persistence can be expressed as predicates over state and dependencies; information is itself state but actor knowledge must remain separate. Minimal candidate core: entities/state, relationships, conditional transitions; explicit evidence and resource/persistence annotations prevent loss of meaning. Do not replace knowledge/components/location player framing.

## Executable limited evaluator
Frozen generic feasibility evaluator checks known carrier mismatch, absent condition, missing required information, inadequate known resources; unknown inputs yield unknown unless established blocker already settles this method. Success means the stipulated interface permits the immediate intended transition, not automatically its persistence. Cases use abstract units and Boolean conditions; not universal mechanics. All cases require information by construction (true can mean instructions already sufficient); this is not a universal historical-source requirement. No knowledge cost. No new laws inferred from categorization. H32 deliberately records immediate success while persistence remains unresolved, exposing a limitation: the evaluator cannot represent maintenance, concurrency, identity equivalence or causal consequences beyond resource subtraction. H13 assumes established conversion interface; H14 does not. H08 restores inscription content, not original historical identity. H24 assumes donor compatibility; H25 reserves donor. H15 zero extra budget means existing natural conditions supply effect, not free creation. All case-specific interface declarations and expected outcomes authored; mutation tests are internal consistency checks, not discovery. No independent oracle, human playtest, measured timing or actual historical claims.
## Results
{
  "cases": 32,
  "counts": {
    "success": 13,
    "incompatible": 5,
    "condition": 3,
    "unknown": 7,
    "information": 1,
    "resource": 3
  },
  "expectedMatches": 32,
  "mutations": 52,
  "mutationPass": 52
}
| ID | Application | Expected | Actual |
|---|---|---|---|
| H01 | Cross-planar photograph | success | success |
| H02 | Remote radio relay | incompatible | incompatible |
| H03 | Doorway freight | success | success |
| H04 | Doorway freight during misalignment | condition | condition |
| H05 | Remote listening via untested mineral | unknown | unknown |
| H06 | Restore broken inscription | success | success |
| H07 | Restore inscription after source erasure | information | information |
| H08 | Restore inscription with independent copy | success | success |
| H09 | Recover original identity from copied pattern | incompatible | incompatible |
| H10 | Self-powered heat pump | resource | resource |
| H11 | Cold storage with natural gradient | success | success |
| H12 | Persistent vibration after gradient ends | resource | resource |
| H13 | Optical warning bell via established transducer | success | success |
| H14 | Optical warning bell without transducer | unknown | unknown |
| H15 | Word activates natural aperture | success | success |
| H16 | Recorded word as substitute for living signature | incompatible | incompatible |
| H17 | Unattended mechanical tone | success | success |
| H18 | Temporary optical disguise | success | success |
| H19 | Permanent optical disguise after field loss | condition | condition |
| H20 | Move momentum into stationary body | unknown | unknown |
| H21 | Signal through duplicate artifact | unknown | unknown |
| H22 | Diagnose unknown historical absence | unknown | unknown |
| H23 | Reconstruct missing mass from geometry alone | incompatible | incompatible |
| H24 | Power apparatus with compatible historical donor | success | success |
| H25 | Power apparatus with protected donor | resource | resource |
| H26 | Read alternate history without consuming donor | success | success |
| H27 | Unfamiliar plane biological survival | unknown | unknown |
| H28 | Slow metabolism without altering clock | success | success |
| H29 | Reverse time by replaying memory | incompatible | incompatible |
| H30 | Restore inaccessible historical route | condition | condition |
| H31 | Unknown resource cost for new effect | unknown | unknown |
| H32 | Unknown persistence after apparatus removed | success | success |
## Comparison
Operation labels communicate intent but cannot establish interface compatibility, resource availability, identity, or duration. Seven-property descriptions capture these distinctions, but do not generate a mechanism from an unknown effect. Three-core representation can encode the same dimensions if explicit annotations retained; no executed comparison of independent engines or proof of minimality. Unknown is an actionable research question, not an arbitrary veto. Missing conditions can be remedied; incompatible means this proposed mechanism cannot deliver requested carrier, not universal impossibility. Ordinary procedure automatic when actual conditions and execution established; uncertainty handled through existing core action resolution.
## Reproduce
```javascript
function evaluate(x){const [id,name,want,carrier,condition,information,stock,cost,interfaceKnown,expected]=x;const blockers=[];if(carrier!==null&&carrier!==want)blockers.push("incompatible");if(condition===false)blockers.push("condition");if(information===false)blockers.push("information");if(cost!==null&&stock<cost)blockers.push("resource");if(blockers.length)return {id,status:blockers[0],blockers,remaining:stock};if([carrier,condition,information,cost,interfaceKnown].includes(null))return {id,status:"unknown",remaining:stock};if(!interfaceKnown)return {id,status:"incompatible",remaining:stock};return {id,status:"success",remaining:stock-cost};}
const cases=[["H01","Cross-planar photograph","light","light",true,true,2,1,true,"success"],["H02","Remote radio relay","radio","light",true,true,2,1,true,"incompatible"],["H03","Doorway freight","matter","matter",true,true,3,2,true,"success"],["H04","Doorway freight during misalignment","matter","matter",false,true,3,2,true,"condition"],["H05","Remote listening via untested mineral","sound",null,true,true,3,1,true,"unknown"],["H06","Restore broken inscription","pattern","pattern",true,true,2,1,true,"success"],["H07","Restore inscription after source erasure","pattern","pattern",true,false,2,1,true,"information"],["H08","Restore inscription with independent copy","pattern","pattern",true,true,2,1,true,"success"],["H09","Recover original identity from copied pattern","identity","pattern",true,true,2,1,true,"incompatible"],["H10","Self-powered heat pump","heat","heat",true,true,0,1,true,"resource"],["H11","Cold storage with natural gradient","heat","heat",true,true,3,1,true,"success"],["H12","Persistent vibration after gradient ends","vibration","vibration",true,true,0,1,true,"resource"],["H13","Optical warning bell via established transducer","light","light",true,true,2,1,true,"success"],["H14","Optical warning bell without transducer","light","light",true,true,2,1,null,"unknown"],["H15","Word activates natural aperture","matter","matter",true,true,2,0,true,"success"],["H16","Recorded word as substitute for living signature","living","sound",true,true,2,0,true,"incompatible"],["H17","Unattended mechanical tone","sound","sound",true,true,2,0,true,"success"],["H18","Temporary optical disguise","light","light",true,true,2,1,true,"success"],["H19","Permanent optical disguise after field loss","light","light",false,true,2,1,true,"condition"],["H20","Move momentum into stationary body","momentum","momentum",true,true,2,1,null,"unknown"],["H21","Signal through duplicate artifact","signal","signal",null,true,2,1,true,"unknown"],["H22","Diagnose unknown historical absence","pattern","pattern",true,null,2,0,true,"unknown"],["H23","Reconstruct missing mass from geometry alone","matter","pattern",true,true,2,1,true,"incompatible"],["H24","Power apparatus with compatible historical donor","energy","energy",true,true,3,2,true,"success"],["H25","Power apparatus with protected donor","energy","energy",true,true,0,2,true,"resource"],["H26","Read alternate history without consuming donor","pattern","pattern",true,true,0,0,true,"success"],["H27","Unfamiliar plane biological survival","life",null,true,true,2,1,true,"unknown"],["H28","Slow metabolism without altering clock","metabolism","metabolism",true,true,2,1,true,"success"],["H29","Reverse time by replaying memory","time","pattern",true,true,2,1,true,"incompatible"],["H30","Restore inaccessible historical route","pattern","pattern",false,true,2,0,true,"condition"],["H31","Unknown resource cost for new effect","signal","signal",true,true,2,null,true,"unknown"],["H32","Unknown persistence after apparatus removed","light","light",true,true,2,1,true,"success"]];
const outcomes=cases.map(evaluate);
console.log(outcomes);
for(const x of cases.filter(x=>x[9]==="success"))for(const [field,value,expect] of [[3,"__different_carrier__","incompatible"],[4,false,"condition"],[5,false,"information"],[8,null,"unknown"]]){const a=x.slice();a[field]=value;console.log(x[0],field,evaluate(a).status===expect);}
```
Analytical JS only; F# production direction unchanged.
## Full outcomes
```json
{
  "outcomes": [
    {
      "id": "H01",
      "status": "success",
      "remaining": 1
    },
    {
      "id": "H02",
      "status": "incompatible",
      "blockers": [
        "incompatible"
      ],
      "remaining": 2
    },
    {
      "id": "H03",
      "status": "success",
      "remaining": 1
    },
    {
      "id": "H04",
      "status": "condition",
      "blockers": [
        "condition"
      ],
      "remaining": 3
    },
    {
      "id": "H05",
      "status": "unknown",
      "remaining": 3
    },
    {
      "id": "H06",
      "status": "success",
      "remaining": 1
    },
    {
      "id": "H07",
      "status": "information",
      "blockers": [
        "information"
      ],
      "remaining": 2
    },
    {
      "id": "H08",
      "status": "success",
      "remaining": 1
    },
    {
      "id": "H09",
      "status": "incompatible",
      "blockers": [
        "incompatible"
      ],
      "remaining": 2
    },
    {
      "id": "H10",
      "status": "resource",
      "blockers": [
        "resource"
      ],
      "remaining": 0
    },
    {
      "id": "H11",
      "status": "success",
      "remaining": 2
    },
    {
      "id": "H12",
      "status": "resource",
      "blockers": [
        "resource"
      ],
      "remaining": 0
    },
    {
      "id": "H13",
      "status": "success",
      "remaining": 1
    },
    {
      "id": "H14",
      "status": "unknown",
      "remaining": 2
    },
    {
      "id": "H15",
      "status": "success",
      "remaining": 2
    },
    {
      "id": "H16",
      "status": "incompatible",
      "blockers": [
        "incompatible"
      ],
      "remaining": 2
    },
    {
      "id": "H17",
      "status": "success",
      "remaining": 2
    },
    {
      "id": "H18",
      "status": "success",
      "remaining": 1
    },
    {
      "id": "H19",
      "status": "condition",
      "blockers": [
        "condition"
      ],
      "remaining": 2
    },
    {
      "id": "H20",
      "status": "unknown",
      "remaining": 2
    },
    {
      "id": "H21",
      "status": "unknown",
      "remaining": 2
    },
    {
      "id": "H22",
      "status": "unknown",
      "remaining": 2
    },
    {
      "id": "H23",
      "status": "incompatible",
      "blockers": [
        "incompatible"
      ],
      "remaining": 2
    },
    {
      "id": "H24",
      "status": "success",
      "remaining": 1
    },
    {
      "id": "H25",
      "status": "resource",
      "blockers": [
        "resource"
      ],
      "remaining": 0
    },
    {
      "id": "H26",
      "status": "success",
      "remaining": 0
    },
    {
      "id": "H27",
      "status": "unknown",
      "remaining": 2
    },
    {
      "id": "H28",
      "status": "success",
      "remaining": 1
    },
    {
      "id": "H29",
      "status": "incompatible",
      "blockers": [
        "incompatible"
      ],
      "remaining": 2
    },
    {
      "id": "H30",
      "status": "condition",
      "blockers": [
        "condition"
      ],
      "remaining": 2
    },
    {
      "id": "H31",
      "status": "unknown",
      "remaining": 2
    },
    {
      "id": "H32",
      "status": "success",
      "remaining": 1
    }
  ],
  "mutations": [
    {
      "id": "H01",
      "field": 3,
      "expected": "incompatible",
      "actual": "incompatible",
      "pass": true
    },
    {
      "id": "H01",
      "field": 4,
      "expected": "condition",
      "actual": "condition",
      "pass": true
    },
    {
      "id": "H01",
      "field": 5,
      "expected": "information",
      "actual": "information",
      "pass": true
    },
    {
      "id": "H01",
      "field": 8,
      "expected": "unknown",
      "actual": "unknown",
      "pass": true
    },
    {
      "id": "H03",
      "field": 3,
      "expected": "incompatible",
      "actual": "incompatible",
      "pass": true
    },
    {
      "id": "H03",
      "field": 4,
      "expected": "condition",
      "actual": "condition",
      "pass": true
    },
    {
      "id": "H03",
      "field": 5,
      "expected": "information",
      "actual": "information",
      "pass": true
    },
    {
      "id": "H03",
      "field": 8,
      "expected": "unknown",
      "actual": "unknown",
      "pass": true
    },
    {
      "id": "H06",
      "field": 3,
      "expected": "incompatible",
      "actual": "incompatible",
      "pass": true
    },
    {
      "id": "H06",
      "field": 4,
      "expected": "condition",
      "actual": "condition",
      "pass": true
    },
    {
      "id": "H06",
      "field": 5,
      "expected": "information",
      "actual": "information",
      "pass": true
    },
    {
      "id": "H06",
      "field": 8,
      "expected": "unknown",
      "actual": "unknown",
      "pass": true
    },
    {
      "id": "H08",
      "field": 3,
      "expected": "incompatible",
      "actual": "incompatible",
      "pass": true
    },
    {
      "id": "H08",
      "field": 4,
      "expected": "condition",
      "actual": "condition",
      "pass": true
    },
    {
      "id": "H08",
      "field": 5,
      "expected": "information",
      "actual": "information",
      "pass": true
    },
    {
      "id": "H08",
      "field": 8,
      "expected": "unknown",
      "actual": "unknown",
      "pass": true
    },
    {
      "id": "H11",
      "field": 3,
      "expected": "incompatible",
      "actual": "incompatible",
      "pass": true
    },
    {
      "id": "H11",
      "field": 4,
      "expected": "condition",
      "actual": "condition",
      "pass": true
    },
    {
      "id": "H11",
      "field": 5,
      "expected": "information",
      "actual": "information",
      "pass": true
    },
    {
      "id": "H11",
      "field": 8,
      "expected": "unknown",
      "actual": "unknown",
      "pass": true
    },
    {
      "id": "H13",
      "field": 3,
      "expected": "incompatible",
      "actual": "incompatible",
      "pass": true
    },
    {
      "id": "H13",
      "field": 4,
      "expected": "condition",
      "actual": "condition",
      "pass": true
    },
    {
      "id": "H13",
      "field": 5,
      "expected": "information",
      "actual": "information",
      "pass": true
    },
    {
      "id": "H13",
      "field": 8,
      "expected": "unknown",
      "actual": "unknown",
      "pass": true
    },
    {
      "id": "H15",
      "field": 3,
      "expected": "incompatible",
      "actual": "incompatible",
      "pass": true
    },
    {
      "id": "H15",
      "field": 4,
      "expected": "condition",
      "actual": "condition",
      "pass": true
    },
    {
      "id": "H15",
      "field": 5,
      "expected": "information",
      "actual": "information",
      "pass": true
    },
    {
      "id": "H15",
      "field": 8,
      "expected": "unknown",
      "actual": "unknown",
      "pass": true
    },
    {
      "id": "H17",
      "field": 3,
      "expected": "incompatible",
      "actual": "incompatible",
      "pass": true
    },
    {
      "id": "H17",
      "field": 4,
      "expected": "condition",
      "actual": "condition",
      "pass": true
    },
    {
      "id": "H17",
      "field": 5,
      "expected": "information",
      "actual": "information",
      "pass": true
    },
    {
      "id": "H17",
      "field": 8,
      "expected": "unknown",
      "actual": "unknown",
      "pass": true
    },
    {
      "id": "H18",
      "field": 3,
      "expected": "incompatible",
      "actual": "incompatible",
      "pass": true
    },
    {
      "id": "H18",
      "field": 4,
      "expected": "condition",
      "actual": "condition",
      "pass": true
    },
    {
      "id": "H18",
      "field": 5,
      "expected": "information",
      "actual": "information",
      "pass": true
    },
    {
      "id": "H18",
      "field": 8,
      "expected": "unknown",
      "actual": "unknown",
      "pass": true
    },
    {
      "id": "H24",
      "field": 3,
      "expected": "incompatible",
      "actual": "incompatible",
      "pass": true
    },
    {
      "id": "H24",
      "field": 4,
      "expected": "condition",
      "actual": "condition",
      "pass": true
    },
    {
      "id": "H24",
      "field": 5,
      "expected": "information",
      "actual": "information",
      "pass": true
    },
    {
      "id": "H24",
      "field": 8,
      "expected": "unknown",
      "actual": "unknown",
      "pass": true
    },
    {
      "id": "H26",
      "field": 3,
      "expected": "incompatible",
      "actual": "incompatible",
      "pass": true
    },
    {
      "id": "H26",
      "field": 4,
      "expected": "condition",
      "actual": "condition",
      "pass": true
    },
    {
      "id": "H26",
      "field": 5,
      "expected": "information",
      "actual": "information",
      "pass": true
    },
    {
      "id": "H26",
      "field": 8,
      "expected": "unknown",
      "actual": "unknown",
      "pass": true
    },
    {
      "id": "H28",
      "field": 3,
      "expected": "incompatible",
      "actual": "incompatible",
      "pass": true
    },
    {
      "id": "H28",
      "field": 4,
      "expected": "condition",
      "actual": "condition",
      "pass": true
    },
    {
      "id": "H28",
      "field": 5,
      "expected": "information",
      "actual": "information",
      "pass": true
    },
    {
      "id": "H28",
      "field": 8,
      "expected": "unknown",
      "actual": "unknown",
      "pass": true
    },
    {
      "id": "H32",
      "field": 3,
      "expected": "incompatible",
      "actual": "incompatible",
      "pass": true
    },
    {
      "id": "H32",
      "field": 4,
      "expected": "condition",
      "actual": "condition",
      "pass": true
    },
    {
      "id": "H32",
      "field": 5,
      "expected": "information",
      "actual": "information",
      "pass": true
    },
    {
      "id": "H32",
      "field": 8,
      "expected": "unknown",
      "actual": "unknown",
      "pass": true
    }
  ]
}
```
## Next
Implement a richer sparse transition/dependency model with separate immediate and persistent outcomes, ordinary vs stored vs historical inputs, donor selection and resource release. Compare equivalent procedures (voice, mechanical recording, natural trigger) only where actual mechanism admits substitution. Test unknown mechanism discovery through competing hypotheses with discriminating evidence, independent authors and genuine held-out tests; then GM playtest. No final taxonomy or universal mechanics adopted.
