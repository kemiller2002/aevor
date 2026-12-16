# Failure handling and resilience requirements

Created 2026-12-16. Proposed requirements extending the master register and the 78-case [failure scenario library](failure-scenario-library.md). These specify how to distinguish fictional consequences from defects in game rules, content or facilitation. They do not adopt new numerical mechanics. All evidence initially NOT RUN.

| ID | Priority | Required behavior | Acceptance evidence |
|---|---|---|---|
| FR-001 | P0 | Treat refusal, retreat, partial success and defeat as valid fictional outcomes rather than automatically failed sessions. | FS-001/004/006/039/043: state changes respect established motives, choices and outcomes. |
| FR-002 | P0 | Support unexpected feasible intent through the common action procedure, without mandatory scene order or arbitrary penalties for creativity. | FS-002/003/50: GM identifies feasible effect, applicable rule and actual limitation. |
| FR-003 | P0 | Distinguish legitimately unavailable paths from scenario-authoring bottlenecks. No guaranteed replacement clue, rescue or victory. | FS-007/010/011/042: review actual dependency and prior opportunities; defect only where scope/authoring fails required playability. |
| FR-004 | P0 | Preserve actual truth, observations, claims and character beliefs separately; corrections do not silently alter established reality. | FS-009/012/013/016/054/075: no omniscience, invented evidence or contradictory state. |
| FR-005 | P0 | Adjudicate uncertainty and feasibility before resource spending where known; retain costly attempts under genuinely unknown conditions where appropriate. | FS-018–022/047–049: ordinary competence and real limits preserved. |
| FR-006 | P0 | Establish objective, stakes and intervention windows; preserve finality except transparent correction, agreed safety procedure or explicitly supported in-world mechanism. | FS-022–025/031/064: no opportunistic retroactive change; distinguish safety from game-state exploitation. |
| FR-007 | P0 | Validate card identity/ownership, Resolve balance, timing, reward qualification and event conservation. | FS-027–036: no negative resource, duplicate card, recursive reward or unauthorized trade. |
| FR-008 | P0 | Resolve incompatible concurrent actions, interruption and action availability through one coherent candidate contract. | FS-023/026/030/39: state cannot establish mutually exclusive facts without an explicit resolution. |
| FR-009 | P0 | Preserve meaningful injuries, death risk, access loss and opponent limits without arbitrary rescue, punishment or resource refresh. | FS-041–046: actual consequences and alternative feasible responses; no hidden reset. |
| FR-010 | P0 | Apply established magical dependencies, shared resistance, observation, attention and persistence even under unexpected actions. | FS-047–055: both valid and invalid substitutions; support interruption; no forced hostility or automatic insight. |
| FR-011 | P0 | Distinguish character conflict, player disagreement, facilitation problems, access needs and safety boundaries; no universal mechanical punishment for real-world behavior. | FS-058–067: applicable procedure and permission respected; no inference of actual experience from synthetic cases. |
| FR-012 | P0 | Provide clear correction and provisional ruling procedure for missing or misread rules, without silently changing locked test variant. | FS-024/062/063/075: identify version, state before/after, source, reason, defect or allowed discretion and rerun plan. |
| FR-013 | P0 | Make interruptions, early ending and physical component problems resumable with minimal state where possible. | FS-067/068/073–075: no automatic section boundary or duplicate state; exact packet version known. |
| FR-014 | P1 | Preserve consequences across character exits, GM changes, independent world activity, faction relations and planar separation. | FS-008/017/056/057/069–072: continuity and appropriate scope, no invented mechanism. |
| FR-015 | P0 | Classify failures by actual root cause, severity and evidence; fix at governing source and regression-test affected interfaces. | Every material failing FS fixture links to PT/PX/GX/IX/EXP and defect/decision record, with reproduction and actual rerun. |
| FR-016 | P0 | Include fresh adversarial scenarios and positive controls; distinguish accepted fictional loss from failed invariants. | SA-14 derives additional cases after lock, SA-13 reviews outcomes and does not count bad fictional outcome as implementation failure. |
| FR-017 | P0 | Stop affected testing when permission, consent or evidence integrity fails; continue unrelated authorized work. | FS-065/078: NOT RUN or blocked accurately recorded; no simulated human evidence or forced participation. |
| FR-018 | P1 | Digital app recovery/export failures are separately tested against physical contract and current governance. | FS-076/077: duplicate events rejected or resolved; unauthorized export blocked; app not a physical G1 dependency. |

## GM response framework

This is proposed guidance to incorporate into the eventual GM reference, not an extra mandatory procedure for each action. Use the ordinary action sequence for ordinary play. When a material unexpected action or breakdown occurs:

1. Clarify objective and immediate circumstances, including whether this is an in-character action, a real table concern, or a rules misunderstanding. Address safety, consent and accessibility first if applicable.
2. Consult established facts, actor capability/access, actual dependencies and known evidence. Distinguish impossible goal from uncertain feasible execution and from unknown feasibility. Do not invent a blocker to preserve plot.
3. Apply existing rule and declared stakes; allow legal intervention before finality. If genuinely undefined, use the provisional-ruling approach below and record the issue.
4. Establish consequences, including independent reactions only through actual motives, access and knowledge. Accept loss, partial success or unexpected success. Do not automatically relocate clues, reset resources or add a replacement antagonist.
5. Offer the next available opportunity, if any, grounded in actual circumstances. A legitimate ending, pause for preparation or group change of scope is acceptable. Record only consequential state.

### Unexpected action beyond the prepared adventure

A module need not contain every location, person or magical method. Use bounded improvisation for ordinary feasible actions consistent with established facts. Ask about intent where clarification is necessary. When genuinely new setting or causal content is required, acknowledge the limits of the module and prepare more material rather than force an arbitrary answer. Preserve options to conclude or change the adventure. A stop for preparation is not necessarily a rules defect, but repeated need for outside guidance within advertised scope is a scenario/reference defect.

### Provisional ruling and correction

A provisional ruling resolves a practical ambiguity for that table, not universal canon. During a comparative test, predeclare whether to pause for clarification, adjudicate as allowed discretion, or record a bounded deviation and proceed. Do not silently modify the candidate to keep a test running. If material state has already changed, record the actual rule, mistaken interpretation, affected state and transparent correction agreed under table/test procedure. Preserve original evidence. Do not conflate correction with in-world temporal magic or a player's ordinary card intervention. Safety boundaries and consent may require stopping, reframing or retconning content; those take precedence over fictional finality and experimental completeness. No new mechanic is needed simply to handle a real-life pause.

## Triage categories

| Code | Category | Example | Response |
|---|---|---|---|
| FIC | Legitimate fictional outcome | Important artifact destroyed; objective no longer possible | Preserve consequence; no repair unless actual rule defect also exists |
| RULE | Missing, inconsistent or exploitable mechanic | Two legal interventions generate incompatible effects | Governing domain owner repairs and retests |
| CONTENT | Scenario or reference gap | Required route depends on inaccessible clue without intended alternative | SA-10 repairs scenario, SA-11 updates package |
| STATE | Invalid or contradictory recorded state | Negative Resolve or duplicated unique card | SA-13 reproduction; relevant owner repairs; test all dependent transitions |
| CLARITY | Misread or hard-to-find rule | Reader imports old initiative procedure | Improve wording or reference; compare same behavior after change |
| TABLE | Facilitation, scope, expectation or context problem | Player wants a different campaign direction | Discuss table expectations; avoid mechanical punishment; record only allowed evidence |
| SAFETY | Boundary, consent, accessibility or privacy issue | Participant declines data collection | Stop/adjust affected activity, follow applicable authority, no unsafe waiver |
| OPS | Tool, artifact or execution limitation | No physical print access or independent context | Report limitation, actual evidence type and next test; never fabricate completion |

Classification can be multiple or unresolved. Severity follows agent coordination protocol: critical/high if coherent session, material rule integrity or safety is blocked; medium if localized ambiguity or meaningful burden; low if editorial. An ended adventure is not automatically critical. A single defective core rule may warrant high severity even if expert GM improvisation hides it. Safety issues are not opportunities to collect additional participant details.

## Proposed reference-adventure stress sequence (NOT RUN)

Source inspiration: The Bell Beneath the City frozen 2d6 reference and The Warehouse That Remembered d20 prototype. This is a test design, not a new canonical adventure or actual walkthrough. Do not reuse historical numbers; adapt to selected version. If Bell is selected, preserve its hidden truth that the bell/geometry maintains protection and the criminal operation has an additional purpose. Lock actual supporting relationships and evidence before play.

- A: Party declines shipment recovery, but agrees to protect neighborhood. Check separate goals and actual NPC response.
- B: Party misses witness, finds existing ledger via ordinary access, infers wrong motive. Check evidence vs hypothesis, no manufactured replacement.
- C: Party negotiates with guards instead of fighting. Check independent interests and feasible agreement; no forced conflict.
- D: Party damages the bell or its necessary support. Check precommitted causal outcome, current barrier state, known warning cues, and actual alternatives. Do not require catastrophe or guarantee recovery.
- E: Party retreats while one character is injured and a signature possession remains behind. Check actual access, treatment, protection and pursuit; preserve loss where it occurs.
- F: Session stops mid-section. Check current resources, cards, public/GM knowledge, consequences and unresolved objective; no automatic award or reset.
- G (P1): A new GM resumes and party pursues a new goal. Check consequences, access and independent actor response without resurrecting the earlier objective artificially.

Run each branch as an independent fixture first; only then chain compatible events into a synthetic scenario. Preserve the exact fixed event inputs and any divergences. Compare legitimate different outcomes rather than prescribing one correct story. Include matched positive controls (e.g., a genuinely compatible substitution vs incompatible one; lawful timely intervention vs late one).

## Execution and gate

SA-13 maintains FS mapping, SA-14 executes synthetic scenarios and adds fresh adversarial cases, SA-10 owns scenario content, SA-15 owns actual human facilitation and privacy procedures, domain owners repair rules. Integrate FS cases into existing experiment families EXP-05–14 and EXP-15–20 as applicable. Avoid redundant test runs; link a single actual evidence artifact to multiple IDs if its setup/assertions cover them. Start with highest-risk subset FS-001,004,007,010,018,023,024,027–031,034–036,041,043,048,050,052,053,061,064–065,068,073,078, then cover remaining applicable P0 cases within scope. All required invariants must be verified for G1 or explicitly scoped out without preventing a coherent session; do not claim an unrun case passed. Human-only experience and actual physical checks remain separately outstanding until observed. P1 tests do not block G1 unless chosen scenario depends on them.

Report each fixture's exact expected invariant, actual outcome, applicable evidence type and version, defect classification, reviewer, remediation and rerun. A synthetic agent's narrative success, failure, speech count or reaction is not a measured human experience.
