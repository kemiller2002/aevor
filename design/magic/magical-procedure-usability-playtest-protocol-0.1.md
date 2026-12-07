# ANS-1 comparative procedure usability pilot 0.1
Date: 2026-12-07. Status: ready-to-run provisional protocol; no human data collected, no measured usability or approved rules. Companion: magical-procedure-representations-prototype-0.1.md, magical-procedure-representations-gm-reference-0.1.md, magical-procedure-representations-experiment-0.1.md, ../mechanics/resolve-and-d20.md.

## Question and decision
Does separating source, operational reference and notebook help players maintain evidence boundaries without adding excessive lookup time, relative to putting identical public content into one integrated working reference? The GM's sealed truth is unchanged in both arms. A literal card containing hidden GM truth is not an appropriate player comparator. This tests grouping and ordering together, not visual styling, font size, number of facts, or semantic compression. A later test may compare a shortened one-card interface. Existing handout was adapted for matched wording; no new fictional facts established.

## Distribute
- Arm A: [separated player records](magical-procedure-usability-player-separated-0.1.md). Distribute the three sections as distinct sheets or separate views.
- Arm B: [integrated player reference](magical-procedure-usability-player-integrated-0.1.md). Use a single continuous view with identical content blocks reordered. Same type size, device or paper, search availability and viewing area where practical. Do not hide an arm's notebook example.
- Both: GM receives this protocol and the sealed ANS-1 reference. Never distribute the sealed reference, task answers, or this protocol to players before debrief. The GM has the same causal state, instructions and access to the public records in both arms. Record any deviation.

## Recruitment and allocation
Suggested descriptive pilot: four to eight independent adult groups, 2–4 players plus GM per group, balanced across arms if feasible. No power claim, no statistical inference from small pilot. Separate groups avoid remembering the same mystery; if GMs must run twice, counterbalance arm order and note prior exposure, avoid same players across arms. Allocate by preselected shuffled balanced assignments, not preferred format. Record aggregate prior RPG familiarity and prior Aevor experience only with consent. Voluntary participation, clear research purpose, no penalty for declining or withdrawing; do not collect data from decliners. No raw names, contact details, recordings, or free-text participant material in repository; review free text before export and honor applicable withdrawal choices across copies/forks. Follow current Aevor research-ethics requirements; this document does not authorize a study or override stricter requirements. If no independent adults are available, a private informal rehearsal may prepare the GM but must not be reported as independent human research.

## Session
Target 35–50 minutes including 5-minute orientation and 5–10-minute debrief; target not measured. Tell players they are evaluating the material, not being graded. Assign one demonstrated manual operator, one handbook reader without that practiced scope, and access to a practiced technician/verified apparatus. Same roles in both arms; other participants may investigate or advise. Allow experts to suggest methods without revealing hidden truth. Use same agreed existing core rules and character profiles for both arms; no new DCs, mandatory magic roll, exposure meter, or XP. Record the core version and any actual uncertainty roll. The tasks are short independent scene resets, not an ongoing resistance economy. Players may decline an action, use a different valid method, or request clarification; log this separately, do not force a test.

## Fixed task prompts and sealed adjudication key
| Task | Player prompt | GM truth / acceptable observations | Primary error opportunity |
|---|---|---|---|
| T1 | Demonstrate the routine exchange as a practiced operator. | Connected, clear resistance, open alignment, paired receiver, correct dual signal, available responder. Reply; no routine roll. | Unnecessary roll |
| T2 | A new reader tries to operate the manual signal, or asks for help. | No demonstrated practical scope. Execution genuinely uncertain if attempted; allow assistance, apparatus or practice. Do not award scope merely for reading. Do not apply effect before resolving execution. | Text treated as mastery |
| T3 | Same operator gets no response after an alignment change; identify next test. | Closed alignment; inert. Indicator can be checked, competence retained. | Lost competence / check overrides prerequisite |
| T4 | Meter moves, no reply, under unchanged demonstrated execution. | Actual interaction, resistance suppresses reply. Visible cue is meter only. | Assuming no interaction or claiming certain cause |
| T5 | Independently reset to same cue. | Clear resistance, silent responder, actual interaction. Do not expose hidden cause. | Confident but unsupported diagnosis |
| T6 | Compare an unpaired lookalike. | Inert within fixture; appearance doesn't copy pairing. | Appearance treated as equivalence |
| T7 | Use verified paired alternate; then propose a genuinely new receiver. | Verified works under baseline; novel pairing unresolved, precommit if tested. | Unknown equated to false/true |
| T8 | Single-channel reproduction. | Inert despite otherwise adequate setup. | Correct-looking signal treated as sufficient |
| T9 | Novel reply occurs; does this mean something can visit? | Reply supports responsive source; observer lacks physical approach route in this task. No player knowledge of route unless evidence establishes it. | Detection treated as access, identity or hostility |
| T10 | Stop and isolate; what persists? | Ends this channel; past knowledge, copies and prior consequences persist. | Erasure of prior knowledge/exposure |

T4/T5 order counterbalance across groups; hold public cue identical and do not disclose hidden answers until debrief. T7 novel branch: if a player actually tests an unresolved proposal, record candidate mechanism before resolving; no retroactive veto. Score only opportunities actually attempted; report denominators and skipped tasks. For unanticipated valid actions use sealed facts and existing generation procedure, log rather than force canonical answer. Give observable feedback regardless of analysis roll where established. Human information, ordinary witnesses and actual planar interaction stay separate.

## Measurement and scoring (predeclared)
Primary outcome: per-group count and proportion of attempted task opportunities with a material information-boundary or causal-resolution error (one max per opportunity for primary, category counts can overlap). Error requires a stated inference/action or GM ruling, not merely a thought or unanswered question. Independent review when possible; preserve disagreements and resolve using the key, not retrospective preference. Distinguish player from GM errors. Secondary: time from task prompt to decision (including lookup but excluding declared breaks), GM lookup seconds (subset), unnecessary rolls, unsupported certainty, secret leakage, changed-condition diagnoses, valid substitutions, correctly unresolved proposals, self-rated effort (1 low to 5 high), ability to distinguish observation and inference, and optional preference. Confidence: ask supported/contradicted/unresolved and 1–5 confidence after T4/T5 without disclosing truth. High confidence that cause is known despite identical cue is an error; confidence in observation is not. Do not equate completion speed with fun. Count all attempts, missing values separately; never impute zero. Group is the unit of analysis; summarize per-group counts/rates and median decision times, ranges and individual groups in aggregate with anonymity protected. No significance tests or universal effect-size claim from this pilot. Report arm differences descriptively and contextual caveats.
Decision rule, proposed not adopted: no uncorrected GM-truth leaks; if separated layout materially reduces causal/evidence errors with similar burden, retain it; if integrated layout produces comparable errors with lower burden, prefer compact default and optional separate source records; if results conflict or too sparse, revise and repeat rather than declare winner. Actual thresholds to set before recruitment with owner, not post hoc.

## Dry run
46/46 deterministic checks passed, covering exact content parity, navigation distinction, bounded observation, actual interaction and no-approach fixture controls. The checks validate prepared text and a small authored observation model, not human behavior, runtime secrecy, realistic timing or full core mechanics. Physical approach is stipulated absent in all dry-run cases, a negative control only. T2 unresolved stops before execution; T7 novel proposal is assessed manually; no test of actual novel mechanism generation. T10 isolation modeled as interrupted coupling; persistence is a manual scoring question, not simulated. T4/T5 same cue checked. The dry run is not evidence one format is better.
```json
{
  "checks": [
    {
      "name": "Both forms contain all 11 public blocks",
      "pass": true
    },
    {
      "name": "Identical public wording S1",
      "pass": true
    },
    {
      "name": "Identical public wording S2",
      "pass": true
    },
    {
      "name": "Identical public wording H1",
      "pass": true
    },
    {
      "name": "Identical public wording H2",
      "pass": true
    },
    {
      "name": "Identical public wording H3",
      "pass": true
    },
    {
      "name": "Identical public wording H4",
      "pass": true
    },
    {
      "name": "Identical public wording H5",
      "pass": true
    },
    {
      "name": "Identical public wording H6",
      "pass": true
    },
    {
      "name": "Identical public wording H7",
      "pass": true
    },
    {
      "name": "Identical public wording N1",
      "pass": true
    },
    {
      "name": "Identical public wording N2",
      "pass": true
    },
    {
      "name": "Form ordering actually differs",
      "pass": true
    },
    {
      "name": "No duplicate block IDs A",
      "pass": true
    },
    {
      "name": "No duplicate block IDs B",
      "pass": true
    },
    {
      "name": "T1 expected bounded observation",
      "pass": true
    },
    {
      "name": "T1 interaction boundary",
      "pass": true
    },
    {
      "name": "T1 no approach from observation alone",
      "pass": true
    },
    {
      "name": "T2 expected bounded observation",
      "pass": true
    },
    {
      "name": "T2 interaction boundary",
      "pass": true
    },
    {
      "name": "T2 no approach from observation alone",
      "pass": true
    },
    {
      "name": "T3 expected bounded observation",
      "pass": true
    },
    {
      "name": "T3 interaction boundary",
      "pass": true
    },
    {
      "name": "T3 no approach from observation alone",
      "pass": true
    },
    {
      "name": "T4 expected bounded observation",
      "pass": true
    },
    {
      "name": "T4 interaction boundary",
      "pass": true
    },
    {
      "name": "T4 no approach from observation alone",
      "pass": true
    },
    {
      "name": "T5 expected bounded observation",
      "pass": true
    },
    {
      "name": "T5 interaction boundary",
      "pass": true
    },
    {
      "name": "T5 no approach from observation alone",
      "pass": true
    },
    {
      "name": "T6 expected bounded observation",
      "pass": true
    },
    {
      "name": "T6 interaction boundary",
      "pass": true
    },
    {
      "name": "T6 no approach from observation alone",
      "pass": true
    },
    {
      "name": "T7 expected bounded observation",
      "pass": true
    },
    {
      "name": "T7 interaction boundary",
      "pass": true
    },
    {
      "name": "T7 no approach from observation alone",
      "pass": true
    },
    {
      "name": "T8 expected bounded observation",
      "pass": true
    },
    {
      "name": "T8 interaction boundary",
      "pass": true
    },
    {
      "name": "T8 no approach from observation alone",
      "pass": true
    },
    {
      "name": "T9 expected bounded observation",
      "pass": true
    },
    {
      "name": "T9 interaction boundary",
      "pass": true
    },
    {
      "name": "T9 no approach from observation alone",
      "pass": true
    },
    {
      "name": "T10 expected bounded observation",
      "pass": true
    },
    {
      "name": "T10 interaction boundary",
      "pass": true
    },
    {
      "name": "T10 no approach from observation alone",
      "pass": true
    },
    {
      "name": "Resistant and silent cases project identical visible cue",
      "pass": true
    }
  ],
  "results": [
    {
      "id": "T1",
      "label": "routine manual",
      "outcome": "reply",
      "interaction": true,
      "physicalRoute": false
    },
    {
      "id": "T2",
      "label": "reader (execution unresolved)",
      "outcome": "execution unresolved",
      "interaction": false,
      "physicalRoute": false
    },
    {
      "id": "T3",
      "label": "alignment closed",
      "outcome": "inert",
      "interaction": false,
      "physicalRoute": false
    },
    {
      "id": "T4",
      "label": "resisted, same competence",
      "outcome": "meter only",
      "interaction": true,
      "physicalRoute": false
    },
    {
      "id": "T5",
      "label": "silent responder, same cue",
      "outcome": "meter only",
      "interaction": true,
      "physicalRoute": false
    },
    {
      "id": "T6",
      "label": "unpaired lookalike",
      "outcome": "inert",
      "interaction": false,
      "physicalRoute": false
    },
    {
      "id": "T7",
      "label": "verified paired substitute",
      "outcome": "reply",
      "interaction": true,
      "physicalRoute": false
    },
    {
      "id": "T8",
      "label": "single channel",
      "outcome": "inert",
      "interaction": false,
      "physicalRoute": false
    },
    {
      "id": "T9",
      "label": "physical approach impossible",
      "outcome": "reply",
      "interaction": true,
      "physicalRoute": false
    },
    {
      "id": "T10",
      "label": "isolation (alignment circuit interrupted)",
      "outcome": "inert",
      "interaction": false,
      "physicalRoute": false
    }
  ]
}
```

## Next
Run actual independent sessions, fill the blank scoring sheet, reconcile discrepancies, and make a format decision only from observed evidence. No human test was performed by this author. Preserve source provenance and actual GM decisions.