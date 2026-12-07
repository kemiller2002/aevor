# Magical procedure representations experiment 0.1
Date: 2026-12-07. Executed deterministic authored fixture, not a human playtest, finalized record format, approved mechanics, probability model or canon. Companions: magical-procedure-representations-prototype-0.1.md; magical-procedure-representations-player-packet-0.1.md; magical-procedure-representations-gm-reference-0.1.md; magical-observability-practice-and-attention-experiment-0.1.md.

## Questions
1. Can a compact procedure representation make practiced routine use automatic while preserving meaningful execution uncertainty for an unpracticed reader?
2. Can changing external conditions alter outcomes without erasing competence?
3. Can actual interaction, intended manifestation and inert attempts produce different exposure?
4. Can substitutions be distinguished by causal equivalence rather than appearance?
5. Can a manuscript, player notebook, practitioner handbook and GM reference carry different information without secret GM fields leaking into public records?

## Fixture and method
ANS-1 is a fictional bounded optical signaling fixture. A compatible historically paired receiver, accessible alignment and correct simultaneous dual signal produce actual interaction. Clear collective resistance plus an available responder produces a bounded reply. Resistance or responder silence can leave interaction without reply. Closed alignment, isolation, an unpaired lookalike or a single-channel signal is inert. A practiced human can supply the signal; a calibrated dual-signal apparatus can also supply it for a practiced operator. An untested receiver is deliberately unresolved. These are authored fixture facts, not inferred laws or additions to setting canon.

The dependency-free Node script evaluates twenty named cases. It does not roll dice. “Execution uncertain” stops before a causal outcome is applied; it identifies a place where existing core resolution or supported practice may matter. Routine practiced execution returns `routine-no-roll`. The test also creates four structured records and checks public records against allowlists and forbidden GM keys. Notebook projections receive an observation string but not the engine's `actualInteraction` truth flag.

## Executed cases
| ID | Area | Condition | Result |
|---|---|---|---|
| R01 | Routine | Practiced manual, demonstrated conditions | Reply; routine no roll |
| R02 | Routine | Stable repetition | Same bounded reply |
| R03 | Routine | Practiced calibrated-apparatus operation | Reply; routine no roll |
| K01 | Competence | Private reading | Information only; no exposure |
| K02 | Competence | Distributed copies | Human information exposure; no planar exposure |
| K03 | Competence | Handbook reader attempts manual technique | Execution uncertain; no outcome applied |
| K04 | Competence | Supported practice establishes narrow scope | Reply; routine no roll |
| C01 | Changed condition | Alignment closed | Inert; competence retained |
| C02 | Changed condition | Alignment restored | Reply; competence retained |
| C03 | Changed condition | Collective resistance suppresses reply | Actual residual interaction; planar exposure |
| C04 | Changed condition | Responder silent | Actual residual interaction; no proof of execution failure |
| C05 | Changed condition | Receiver isolated | No interaction; competence retained |
| S01 | Substitution | Unpaired lookalike receiver | Inert |
| S02 | Substitution | Separately verified paired alternate | Reply |
| S03 | Substitution | Calibrated dual-signal apparatus | Reply |
| S04 | Substitution | Single-channel apparatus | Inert |
| S05 | Substitution | Untested receiver | Unresolved before use; precommit truth or experiment |
| E01 | Exposure | Private resisted interaction | No modeled human witness; planar exposure remains |
| E02 | Exposure | Witnessed resisted interaction | Human and planar exposure |
| E03 | Exposure | Responder silent and planar observation interface inaccessible | Human witness sees the local cue; no modeled planar detection |

All 20/20 cases matched their authored expectations. The harness executed 98 case assertions, including two notebook-projection checks per case, and 65 structural information-boundary assertions: 163/163 total.

## Executed output
```json
{
  "fixture": "ANS-1",
  "deterministic": true,
  "cases": 20,
  "casesPassed": 20,
  "caseAssertions": 98,
  "boundaryAssertions": 65,
  "totalAssertions": 163,
  "groups": {
    "routine": {
      "cases": 3,
      "statuses": {
        "reply": 3
      }
    },
    "competence": {
      "cases": 4,
      "statuses": {
        "information-only": 2,
        "execution-uncertain": 1,
        "reply": 1
      }
    },
    "changing conditions": {
      "cases": 5,
      "statuses": {
        "inert": 1,
        "reply": 1,
        "interaction-without-reply": 2,
        "isolated": 1
      }
    },
    "substitution": {
      "cases": 5,
      "statuses": {
        "inert": 2,
        "reply": 2,
        "unresolved-substitution": 1
      }
    },
    "exposure": {
      "cases": 3,
      "statuses": {
        "interaction-without-reply": 3
      }
    }
  }
}
```

## Reproduce
Run from the repository root with a standard Node installation; no package install or network access is required.

```sh
node design/magic/magical-procedure-representations-experiment-0.1.cjs
```

The script asserts before printing the JSON summary and exits nonzero on a mismatch. Analytical JavaScript is used only for the experiment; it does not change the project's F# implementation direction.

## Findings
- One authoritative record is unsuitable. Source claim, observation, operational knowledge and fixture truth need different authority and visibility.
- Possessing text did not change practical scope in the model. Supported practice could establish a narrow scope without a universal rank or fixed quota.
- Routine competence and stable demonstrated conditions did not need a roll. The same competence survived alignment loss, isolation, resistance and responder silence.
- “No reply” was not a sufficient outcome category. It covered inert attempts and two kinds of actual interaction, with different exposure and investigative implications.
- Private operation changed ordinary witness exposure but not planar exposure when the observation interface remained accessible. Reading and copying affected human information boundaries without creating a magical signal.
- Appearance did not establish substitution. Verified pairing and equivalent dual signal worked; a lookalike and single channel did not. An unknown candidate stayed unresolved instead of being accepted or rejected after the proposal.
- A notebook could receive bounded evidence without engine truth. The handbook could remain useful while leaving remote identity, general receiver manufacture and exact resistance causes unresolved.

## Rejected defaults
- A manuscript is not an authoritative rules entry.
- A handbook is not proof of competence or complete theory.
- A failed intended manifestation does not automatically mean no interaction.
- A changed condition does not remove learned capability.
- A similar component is not automatically equivalent, and a different-looking mechanism is not automatically incompatible.
- Reading, practice and manifestation do not share one exposure counter.
- No mandatory roll, mishap, attention track, resistance score, per-use charge or detailed player ledger is introduced.

## Limitations and next test
The script checks internal consistency of one authored categorical fixture. It does not validate the truth assumptions, demonstrate fun, estimate probabilities, exercise the actual core dice procedure, model misleading instruments or false positives, measure GM workload, test typography, or show that players recognize the information boundaries. Allowlist checks prevent selected structural leaks, not every semantic hint a human author could accidentally include. The filled public packet and sealed GM reference were manually reviewed but not independently blinded.

Next run the separate player packet and GM reference with independent humans. Compare this four-record approach against a single combined procedure card using the same fixture. Record setup and lookup time, unnecessary rolls, incorrect claims treated as facts, secret leakage, valid substitutions, changed-condition diagnoses, notebook burden, player confidence calibration and GM contradictions. Include at least one routine operator, one unpracticed reader, an unexpected substitution, a resisted interaction and an observer with no physical approach route. Revise fields only after those results; do not promote ANS-1 details to canon through playtest use.
