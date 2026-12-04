# Historical weight and causal resistance experiment 0.1
Date: 2026-12-04. Status: experimental, noncanonical; executed finite Boolean dependency and consistency tests, not evidence of metaphysical laws. Owner-established baseline: reality ephemeral, information eternal; actual existence data persists through destruction and historical alteration; beings may access superseded histories. Existing causal weight direction retained; mechanisms unresolved.
Companions: eternal-existence-data-and-superseded-histories.md; superseded-history-retrieval-experiment-0.1.md; opposing-temporal-arrows-experiment-0.1.md; natural-laws-and-magical-phenomena.md; campaign-reality-ledger-prototype-0.1.md.

## Hypothesis and limits
Historical weight may arise from changing manifested causal dependencies and relationships, rather than erasing information (which is impossible under established axiom). Age, documentation, observation and human significance are not inherently equivalent to weight. Observation can establish real dependencies but is not a universal immunity. Distinguish extent of downstream causal change from actual difficulty of intervention; neither is derived from the other without an additional law. No universal entropy tax, mana, balancing cap, or mandatory numerical score.

## Six fictional cases
A isolated stone: fall and position change; if later landscape depends on fall, scale may expand. No claim ordinary small events are causally isolated in real physics.
B parents meeting: birth, physician, family, research depend; other physician may independently provide equivalent patient care. Equivalent outcome does not mean identical patient histories. Boolean model tracks only coarse outcome.
C publication: alternate independent discovery maintains knowledge, teaching, application; original publication and library copy absent. No automatic influence of number of records.
D Ashcroft funding: facility, birth of Miriam, discovery, manuscript, artifact, career, signal depend on funding through specified pathways; preserves H0 data under owner axiom. No assumption alteration affordable or feasible. Previously established fixture reused with added dependencies.
E planar contact: trade, settlements in both planes, exchange, joint research, artifacts depend on contact; independent alternate contact maintains coarse knowledge B. Both affected planes may experience consequences, not all planes universally. Local temporal ordering and inter-plane causality remain open.
F self-origin: meeting, birth, researcher, discovery, departure depend. Researcher intervenes to prevent meeting. Fixed single-history Boolean model with I=M and M=not I has no solutions. Versioned occurrence model retains H0 departure as source of H1 intervention, H1 meeting/birth/departure absent. This is a coherent provenance representation conditional on an interface that permits such revision; does not prove actual time travel, paradox elimination across all cases or traveler survival.

## Executed model
Topologically ordered Boolean nodes; null means independently true baseline; disjunction of conjunctions encodes sufficient causes. Force target false; recompute all nodes once. Count graph descendants excluding target and changed Boolean states including target; counts are not magical costs or difficulty. B sensitivity additionally removes independent doctor (an extra intervention, not matched single-target comparison). One outcome node can compress many actual events, and node granularity affects counts. Model has no stochasticity, feedback loops except separate exhaustive two-bit test, time evolution, partial probabilities or independent agents. No actual cosmological propagation simulated.

```javascript
function scenario(name,nodes,target,patch={}) {
  const old={}, revised={};
  for(const [id,clauses] of nodes) {
    const calc=(state)=>clauses===null?true:clauses.some(and=>and.every(k=>state[k]===true));
    old[id]=calc(old);
    revised[id]=id===target?false:Object.hasOwn(patch,id)?patch[id]:calc(revised);
  }
  const changed=nodes.map(([id])=>id).filter(id=>old[id]!==revised[id]);
  const reachable=new Set([target]);
  for(const [id,clauses] of nodes)if(clauses?.some(and=>and.some(k=>reachable.has(k))))reachable.add(id);
  return {name,target,descendants:reachable.size-1,changed:changed.length,changedIds:changed,old,revised};
}
const a=[["fall",null],["stonePosition",[["fall"]]]];
const b=[["meeting",null],["birth",[["meeting"]]],["physician",[["birth"]]],["otherDoctor",null],["patientCare",[["physician"],["otherDoctor"]]],["family",[["birth"]]],["research",[["physician"]]]];
const c=[["publish",null],["otherDiscovery",null],["knowledge",[["publish"],["otherDiscovery"]]],["libraryCopy",[["publish"]]],["teaching",[["knowledge"]]],["application",[["teaching"]]]];
const d=[["funding",null],["facility",[["funding"]]],["birth",[["funding"]]],["discovery",[["facility"]]],["manuscript",[["discovery"]]],["artifact",[["discovery"]]],["career",[["birth","facility"]]],["signal",[["artifact"]]]];
const e=[["connection",null],["trade",[["connection"]]],["settlementA",[["trade"]]],["settlementB",[["trade"]]],["exchange",[["settlementA","settlementB"]]],["jointResearch",[["exchange"]]],["alternateContact",null],["knowledgeB",[["jointResearch"],["alternateContact"]]],["artifactA",[["jointResearch"]]],["artifactB",[["jointResearch"]]]];
const f=[["meeting",null],["birth",[["meeting"]]],["researcher",[["birth"]]],["discovery",[["researcher"]]],["departure",[["discovery"]]]];
const results=[scenario("A isolated stone",a,"fall"),scenario("B birth",b,"meeting"),scenario("C publication",c,"publish"),scenario("D institute",d,"funding"),scenario("E planar contact",e,"connection"),scenario("F self-origin",f,"meeting"),scenario("B no alternate physician",b,"meeting",{otherDoctor:false})];
const fixed=[];for(const meeting of [false,true])for(const intervention of [false,true])if(intervention===meeting&&meeting===!intervention)fixed.push({meeting,intervention});
const versions=[{version:"H0",meeting:true,birth:true,departure:true},{version:"H1",meeting:false,birth:false,departure:false,interventionSource:"H0:departure"}];
console.log(JSON.stringify({results,fixedSolutions:fixed,versioned:versions},null,2));
```
Executed results:
```json
{
  "results": [
    {
      "name": "A isolated stone",
      "target": "fall",
      "descendants": 1,
      "changed": 2,
      "changedIds": [
        "fall",
        "stonePosition"
      ],
      "old": {
        "fall": true,
        "stonePosition": true
      },
      "revised": {
        "fall": false,
        "stonePosition": false
      }
    },
    {
      "name": "B birth",
      "target": "meeting",
      "descendants": 5,
      "changed": 5,
      "changedIds": [
        "meeting",
        "birth",
        "physician",
        "family",
        "research"
      ],
      "old": {
        "meeting": true,
        "birth": true,
        "physician": true,
        "otherDoctor": true,
        "patientCare": true,
        "family": true,
        "research": true
      },
      "revised": {
        "meeting": false,
        "birth": false,
        "physician": false,
        "otherDoctor": true,
        "patientCare": true,
        "family": false,
        "research": false
      }
    },
    {
      "name": "C publication",
      "target": "publish",
      "descendants": 4,
      "changed": 2,
      "changedIds": [
        "publish",
        "libraryCopy"
      ],
      "old": {
        "publish": true,
        "otherDiscovery": true,
        "knowledge": true,
        "libraryCopy": true,
        "teaching": true,
        "application": true
      },
      "revised": {
        "publish": false,
        "otherDiscovery": true,
        "knowledge": true,
        "libraryCopy": false,
        "teaching": true,
        "application": true
      }
    },
    {
      "name": "D institute",
      "target": "funding",
      "descendants": 7,
      "changed": 8,
      "changedIds": [
        "funding",
        "facility",
        "birth",
        "discovery",
        "manuscript",
        "artifact",
        "career",
        "signal"
      ],
      "old": {
        "funding": true,
        "facility": true,
        "birth": true,
        "discovery": true,
        "manuscript": true,
        "artifact": true,
        "career": true,
        "signal": true
      },
      "revised": {
        "funding": false,
        "facility": false,
        "birth": false,
        "discovery": false,
        "manuscript": false,
        "artifact": false,
        "career": false,
        "signal": false
      }
    },
    {
      "name": "E planar contact",
      "target": "connection",
      "descendants": 8,
      "changed": 8,
      "changedIds": [
        "connection",
        "trade",
        "settlementA",
        "settlementB",
        "exchange",
        "jointResearch",
        "artifactA",
        "artifactB"
      ],
      "old": {
        "connection": true,
        "trade": true,
        "settlementA": true,
        "settlementB": true,
        "exchange": true,
        "jointResearch": true,
        "alternateContact": true,
        "knowledgeB": true,
        "artifactA": true,
        "artifactB": true
      },
      "revised": {
        "connection": false,
        "trade": false,
        "settlementA": false,
        "settlementB": false,
        "exchange": false,
        "jointResearch": false,
        "alternateContact": true,
        "knowledgeB": true,
        "artifactA": false,
        "artifactB": false
      }
    },
    {
      "name": "F self-origin",
      "target": "meeting",
      "descendants": 4,
      "changed": 5,
      "changedIds": [
        "meeting",
        "birth",
        "researcher",
        "discovery",
        "departure"
      ],
      "old": {
        "meeting": true,
        "birth": true,
        "researcher": true,
        "discovery": true,
        "departure": true
      },
      "revised": {
        "meeting": false,
        "birth": false,
        "researcher": false,
        "discovery": false,
        "departure": false
      }
    },
    {
      "name": "B no alternate physician",
      "target": "meeting",
      "descendants": 5,
      "changed": 7,
      "changedIds": [
        "meeting",
        "birth",
        "physician",
        "otherDoctor",
        "patientCare",
        "family",
        "research"
      ],
      "old": {
        "meeting": true,
        "birth": true,
        "physician": true,
        "otherDoctor": true,
        "patientCare": true,
        "family": true,
        "research": true
      },
      "revised": {
        "meeting": false,
        "birth": false,
        "physician": false,
        "otherDoctor": false,
        "patientCare": false,
        "family": false,
        "research": false
      }
    }
  ],
  "fixedSolutions": [],
  "versioned": [
    {
      "version": "H0",
      "meeting": true,
      "birth": true,
      "departure": true
    },
    {
      "version": "H1",
      "meeting": false,
      "birth": false,
      "departure": false,
      "interventionSource": "H0:departure"
    }
  ]
}
```

## Candidate resistance models
R1 dependency burden: difficulty rises with number/strength of causal relationships requiring actual change, not all reachable relationships; simple counts inadequate and granularity-dependent. R2 structural persistence: redundant causes can preserve outcomes even after successful target alteration, making changing the target potentially easier than eliminating the outcome. R3 interface scope: alteration mechanism may operate on specific relationships or planes; scope/access may dominate downstream complexity. R4 contextual stability: strong mutually dependent networks may resist reconfiguration, but this is an untested mechanism, not a universal rule. These may coexist. Distinguish feasibility, execution, propagation, persistence and consequence. No quantified weights approved.

## Traveler outcomes
T1 continuity across revision: if traveler has established physical/identity continuity independent of revised origin, remains physically manifested, retains memories if their state preserved, no birth record in H1. Intervention source H0:departure persists as eternal occurrence data. T2 dependent manifestation: traveler disappears if ongoing manifestation actually depends on now-absent H1 origin; H0 data persists, H1 intervention may persist under stipulated cross-history causation. T3 local re-manifestation: traveler no longer present, later retrieval may restore a manifestation with identity continuity unresolved. T4 revision fails: actual interface cannot support requested alteration or required conditions absent; not a universal paradox veto. Eternal information by itself entails none of these physical outcomes. Separate existence data, memory, identity, manifestation and causal provenance. H0 need not remain physically instantiated. An H1 descendant can later access H0 if compatible mechanism established. No universal traveler immunity or disappearance.

## Further stress cases
Same event altered twice: preserve actual versions; repeated alteration may change components/relations if mechanism supports resistance, no mandatory universal escalating cost. Restore H0-like configuration: subsequent actual alteration events remain in eternal information, even if present world looks identical; exact identity/continuity open. A change with independently sufficient cause may leave intended result unchanged; investigators can seek alternate target. An observer outside affected interface may retain state if established, not automatic planar immunity. Alteration across multiple planes may propagate through actual relationships; no global synchronization assumed. Chronological age is not a proxy for causal count. Multiple interventions can interact; causal loops and simultaneous changes require separate semantics.

## GM application and next experiment
Track actual target, intended outcome, relevant dependencies, alternate causes, interface scope, and changes to current manifestation with source version. Reveal observations not omniscient causal facts. Use qualitative local/linked/entrenched/cross-planar scope as optional preparation labels only, not difficulty ladder. Existing core checks only for meaningful execution uncertainty. Do not roll to override absent prerequisites. A successful intervention may produce different result than intended through actual redundancy. Test persistence of traveler, carried object, memories, and intervention when returning after revision; compare direct cross-history continuity vs reconstruction and investigate whether same method can re-enter superseded history. No human playtest or numerical resistance model established. Earlier cost reconciliation remains unresolved.
