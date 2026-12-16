# Aevor specialized subagent execution briefs

Created 2026-12-16 for proposed December 19–20 kickoff. Companion to [lead program](../autonomous-playtest-agent-program.md), [master requirements](../playtest-readiness-register.md) and [integration matrix](../requirements/cross-system-integration.md). These are assignments and acceptance contracts, not evidence that agents have started. All requirement priorities are inherited. The lead reconciles latest main and validates paths at kickoff. Source shorthand in each brief means the preceding named directory where unambiguous; locate current source rather than assuming renamed files are missing. Proposed output paths are relative to design/playtest/ and may be adapted with lead approval. A primary owner is accountable for requirement closure; contributors must not claim overlapping ownership. Reviewers report evidence and conflicts, not merely approval. The lead owns acceptance and merge decisions.

## Mandatory prompt wrapper (apply to every agent)

You are a scoped Aevor development or verification agent. Read the current master register, detailed child requirements for your scope, the lead program, coordination protocol and applicable source authorities at the assigned commit. Record branch/worktree, actual input commit, candidate/interface version and owned IDs. First inventory existing artifacts and their actual verification; reuse rather than duplicate. Work only in assigned writable scope. Identify unowned dependencies with request, interface and severity. Specify, implement, test, revise and report concrete evidence. Do not claim a test was run unless it was; do not present synthetic trials as human sessions. Keep old experiments unchanged. Numerical defaults are provisional unless explicitly approved. Never change approved principles or another owner's contract without lead decision. If blocked, report the exact blocker and continue independent work. Return the handoff specified in coordination protocol with actual commit/paths and tests. Agents may split into smaller child tasks only with unique IDs and delegated scope recorded by lead; do not spawn redundant unbounded work.

## SA-01 — Rules reconciliation

**Primary ownership:** PT-001.

**Dependencies:** None; start immediately.

**Required source review:** design/playtest/aevor-0.1.md; design/mechanics/resolve-and-d20.md; design/mechanics/playtests/integrated-01.md; design/foundational-design-principle.md; all relevant owner decisions and supersession records.

**Assignment:** Inventory current rules and decisions; distinguish approved direction, prototype, superseded proposal and frozen historical experiment. Map conflicts with exact paths and commit identifiers. Identify requirements with existing satisfactory artifacts, not assumed closures.

**Mandatory artifacts:** coordination/source-authority.md; coordination/contradiction-register.md; coordination/migration-map.md.

**Acceptance and review:** Cover old 2d6 versus d20, d6 initiative, margin scale, Resolve pool/advancement, two deck architecture, hand capacity, injury modifier, magic rules and card trade boundaries. PT-001.01–05; IX-028.

**Reviewers:** SA-13 (source verification), SA-02 (mechanical consequences).

**Decision boundaries and handoff:** Publish authority map to SA-02 and lead before G0. May classify clear explicit supersession; must escalate conflicting owner decisions. Never edit historical fixtures.

## SA-02 — Core mechanics and Resolve

**Primary ownership:** PT-002–007.

**Dependencies:** SA-01 authority map; provisional drafts may begin immediately.

**Required source review:** design/mechanics/resolve-and-d20.md; design/mechanics/playtests/integrated-01.md; design/declarative-roleplaying.md; design/meaningful-uncertainty-and-dramatic-resolution.md; requirements/core-mechanics.md.

**Assignment:** Specify feasibility, action declaration, stakes, capability and target, d20 extensions, degree of outcome, cooperation, intervention windows, finality, Resolve economy, section boundaries and adversary eligibility. Publish one shared interface and provisional numerical choices with decision records. Supply exact worked examples and reject unsupported modifiers.

**Mandatory artifacts:** candidate/rules/core.md; candidate/rules/timing.md; candidate/rules/resolve.md; candidate/interfaces/common-contract.md; verification/core-fixtures.md.

**Acceptance and review:** PT-002–007 children; IX-001–005, IX-009–010, IX-017, IX-021, IX-025. Test certain/blocked/inert/uncertain cases, raw natural vs paid minimum, threshold and target boundaries, repeated spends, successful-roll extension, no negative Resolve and no duplicate modifier.

**Reviewers:** SA-12 (math), SA-13 (integration), SA-04/05/07 (interfaces).

**Decision boundaries and handoff:** G0 contract must be accepted by lead before downstream finalization. Can select reversible candidate defaults after comparison; cannot change approved one-d20, Resolve or section principles. Coordinate every interface change through lead.

## SA-03 — Character systems

**Primary ownership:** PT-008–015.

**Dependencies:** SA-02 capability, action and section semantics; SA-09 access and period constraints; SA-04 hand rules.

**Required source review:** design/playtest/declarative-character-creation-draft.md; design/playtest/starting-character-fairness.md; design/development-opportunities.md; design/character-development-and-mechanical-simplicity.md; design/skill-competence-and-attribute-requirements.md.

**Assignment:** Create a single character record schema and readable sheet. Deliver six complete 1927 pregens with justified capability, motives, relationships, access, starting cards/Resolve and limitations. Preserve separation of ability, credential, knowledge and actual access. P1: creation equivalence, starting fairness, advancement, training, replacement and life history.

**Mandatory artifacts:** candidate/characters/schema.md; candidate/characters/pregens.md; candidate/characters/sheet-source.*; candidate/rules/character-development.md (P1); verification/character-fixtures.md.

**Acceptance and review:** PT-008–015; IX-002, IX-009, IX-012, IX-016, IX-021, IX-023–024, IX-027, IX-031. Verify each pregen against selected adventure; test loss of access, injury, equivalent biographies, absence of occult specialist and replacement without duplication.

**Reviewers:** SA-06 (participation), SA-07 (magical access), SA-13 (state), SA-12 (progression).

**Decision boundaries and handoff:** Give SA-10 pregen profiles early and final sheet data after contract lock. No new class gates, automatic age penalties or equal-rating-budget assumption. Candidate growth costs require SA-12 review.

## SA-04 — World and Agency cards

**Primary ownership:** PT-016–022.

**Dependencies:** SA-02 action/timing/section contract; SA-03 hand and eligibility; SA-07 Resonance interface.

**Required source review:** design/mechanics/cards/two-deck-architecture.md; design/mechanics/cards/section-boundary-trading.md; design/mechanics/playtests/integrated-01.md; existing card catalogues and disposition register.

**Assignment:** Create canonical candidate definitions, map each card to timing, eligibility, effect, target, visibility and destination. Choose and justify physical pile arrangement; specify World draw purposes, reward eligibility, hand limit, reshuffle, empty pile, duplicate/reward limits and interventions. P1: trading/evolution. Own card content and supply printable source; SA-11 owns package render.

**Mandatory artifacts:** candidate/cards/definitions.*; candidate/cards/rules.md; candidate/cards/print-source.*; verification/card-conservation.*; verification/card-timing.md.

**Acceptance and review:** PT-016–022; IX-003–009, IX-015, IX-022, IX-027, IX-031. Exercise every card's legal and illegal window, full hands, all held, active World card, ineligible Resonance, multiple helpers and no recursive rewards.

**Reviewers:** SA-02 (timing), SA-07 (causality), SA-12 (economy), SA-13 (conservation).

**Decision boundaries and handoff:** Do not silently add a third type, direct Resolve loop, contradiction of established fact or class gate. Reuse 24 World/36 Agency prototype if suitable; count changes are provisional decisions, not mandated final sizes.

## SA-05 — Encounters, combat and injury

**Primary ownership:** PT-023–030.

**Dependencies:** SA-02 action/timing; SA-03 ratings; SA-04 interventions; SA-09 equipment scope.

**Required source review:** design/injury-recovery-simplicity.md; design/playtest/aevor-0.1.md (historical reference); design/mechanics/playtests/integrated-01.md; design/equipment-and-possessions.md; design/victory-and-diversity-of-challenge.md.

**Assignment:** Define fiction-based or other justified candidate exchange order, action availability, surprise, interruption, movement, opposition, pursuit, combat intent and effects, injury conditions, critical danger, treatment, recovery and compact adversary profiles. P1: hazards and encounter calibration.

**Mandatory artifacts:** candidate/rules/encounters.md; candidate/rules/injury-recovery.md; candidate/rules/pursuit.md; candidate/adversaries/profiles.md; verification/encounter-fixtures.md.

**Acceptance and review:** PT-023–030; IX-004–005, IX-010–013, IX-018, IX-025. Test retreat, surrender, restraint, protection, irrelevant vs relevant impairment, critical stabilization, simultaneous actions and no mandatory damage roll.

**Reviewers:** SA-02 (resolution), SA-06 (noncombat pressure), SA-07 (magic interlock), SA-13 (state).

**Decision boundaries and handoff:** Provide profile templates to SA-08/10. Do not convert minor injury into routine penalty, introduce HP or extra die, or require defeat of enemies to end encounter. Any conflict over consequences goes through shared timing contract.

## SA-06 — Investigation, social and exploration

**Primary ownership:** PT-031–035.

**Dependencies:** SA-02 common action; SA-05 contested situations; SA-09 institutions; SA-07 knowledge semantics.

**Required source review:** design/declarative-roleplaying.md; design/meaningful-uncertainty-and-dramatic-resolution.md; design/mechanics/knowledge-reputation-networks.md; design/replayability-and-adventure-design.md; existing reference adventures.

**Assignment:** Specify clue access and consequences, inference versus truth, NPC motives/leverage, negotiation, refusal, concealment/detection, engineering and environmental obstacles, and unexpected approaches. P1: faction action, information transmission and persistent relationships.

**Mandatory artifacts:** candidate/rules/investigation-social.md; candidate/rules/exploration.md; candidate/rules/factions.md (P1); verification/noncombat-fixtures.md.

**Acceptance and review:** PT-031–035; IX-011, IX-014–015, IX-019, IX-024–025, IX-032. Remove witnesses, skip scenes, use ordinary competence, fail optional action, refuse hook and test incompatible social demands.

**Reviewers:** SA-10 (scenario), SA-07 (evidence), SA-13 (state), SA-03 (contribution).

**Decision boundaries and handoff:** Supply scenario author with actionable patterns rather than guaranteed success. No forced mind control, omniscient NPC, retroactive clue invention or arbitrary mandatory combat.

## SA-07 — Magic and experimentation

**Primary ownership:** PT-036–041.

**Dependencies:** SA-02 common contract; SA-03 capability and access; SA-04 World timing; SA-08 applicable ecology; SA-10 scenario scope.

**Required source review:** design/magic/magic-player-chapter-0.1.md; design/magic/magic-chapter-gm-companion-0.1.md; playable-procedure-catalogue-player/gm-0.1.md; starting-magical-access-0.1.md; foundational-decisions.md; campaign-reality-ledger-prototype-0.1.md.

**Assignment:** Integrate existing magic chapters and selected P01–P10 procedures. Separate instruction, practice, access, actual dependencies, execution uncertainty, manifestation, observable evidence, shared resistance, detection and response. Specify substitution, support, interruption, persistence and research. Create bounded GM-only records and player-facing references.

**Mandatory artifacts:** candidate/rules/magic-player.md; candidate/gm/magic-adjudication.md; candidate/magic/procedures-player.md; candidate/gm/procedures-sealed.md; verification/magic-fixtures.md.

**Acceptance and review:** PT-036–041; IX-006, IX-013, IX-016–021, IX-024–026. Test same observations from different causes, blocked/inert effects, independent completed vs sustained effect, shared resistance, no-magic contribution and learning.

**Reviewers:** SA-02 (ordinary resolution), SA-08 (canon), SA-04 (Resonance), SA-05 (injury), SA-13 (causal state).

**Decision boundaries and handoff:** No mana, spell slots, separate casting roll, automatic hostility or invented canon. Lock actual mechanism before outcome. If chosen adventure needs unsupported procedure, use bounded existing fixture or raise design decision.

## SA-08 — Supernatural ecology and cosmology

**Primary ownership:** PT-042–044.

**Dependencies:** SA-01 governing lore; SA-05 profile contract; SA-07 causal rules; SA-10 selected scenario.

**Required source review:** design/cosmology/supernatural-ecology.md; supernatural-ecology-rules.md; plane-topology.md; conditional-time.md; no-universal-clock.md; design/magic/cosmology-decision-register.md.

**Assignment:** Select only necessary representatives of established taxonomy. Describe actual limits, manifestations, motives, observation, reach, response, eligible agency and alternatives. P1: bounded crossing and temporal continuity; P2: defer advanced cosmology with source and trigger.

**Mandatory artifacts:** candidate/adversaries/supernatural-profiles.md; candidate/gm/ecology.md; candidate/gm/planar-crossing.md (P1); coordination/cosmology-deferrals.md; verification/ecology-fixtures.md.

**Acceptance and review:** PT-042–044; IX-019, IX-026; cross-check IX-010 and IX-018. Verify unknown vs false, sensing without reach, distinct local conditions, and entity motives without forced hostility.

**Reviewers:** SA-07 (mechanism), SA-05 (opposition), SA-01 (canon provenance), SA-13 (continuity).

**Decision boundaries and handoff:** Do not invent universal topology, time direction or power scale. Keep player-facing observations separate from sealed GM truths. Escalate canon conflict; prefer smaller supported scenario scope.

**Dedicated DPX-01 assignment (P1):** SA-08 leads the [advanced developmental histories experiment](nonlinear-development-experiment-assignment.md), with SA-03/05 domain support and SA-12/13 independent verification. Execute the protocol, produce reachable and contrasting creature histories, test sacrifices and caps, report actual results and review status, and integrate with encounter fixtures when the runner is available. Do not substitute documentation for execution or block the G1 critical path.

## SA-09 — Historical setting and possessions

**Primary ownership:** PT-045–049.

**Dependencies:** SA-02 feasibility; SA-03 record schema; SA-10 required location/equipment shortlist.

**Required source review:** design/equipment-and-possessions.md; research/history/equipment-1927/owner-decisions.md; historical source and anachronism registers; research/history/chicago-1927/; design/historical-worldbuilding-methodology.md.

**Assignment:** Deliver concise 1927 Chicago orientation and scenario equipment references. Distinguish availability, means, credentials, permission, ownership, actual carrying and loss. Define assumed kit, significant possessions, drop/retrieve/transfer and access. P1: means and obligations. P2: defer unrelated research.

**Mandatory artifacts:** candidate/setting/chicago-1927.md; candidate/setting/equipment-reference.md; candidate/rules/possessions.md; candidate/setting/source-notes.md; verification/possession-fixtures.md.

**Acceptance and review:** PT-045–049; IX-022–023, IX-027. Cross-check every scenario-required historical fact, pregen tool and access path; test unique item loss/retrieval and assumed kit without cards.

**Reviewers:** SA-03 (character access), SA-05 (equipment effects), SA-10 (setting), SA-13 (ownership state).

**Decision boundaries and handoff:** Historical claims source-linked or clearly uncertain/fictional; no invented verified addresses, modern conveniences or exhaustive counters. Period access/constraints act through circumstances, not blanket modifiers.

## SA-10 — Adventure assembly and campaign

**Primary ownership:** PT-050–056.

**Dependencies:** All domain interfaces; early adventure shortlist may precede G0; final stats require locked candidate.

**Required source review:** design/playtest/the-bell-beneath-the-city.md; design/mechanics/playtests/integrated-01.md; design/campaign-first-play.md; design/replayability-and-adventure-design.md; design/campaigns/ opening material as relevant.

**Assignment:** Select one reference adventure by reuse, test coverage and causal clarity; build complete opening, truth, locations, NPCs, evidence, objectives, alternative approaches, pressure, endings and consequences. Own GM/player onboarding content and quickstart content manifest. P1: three linked sections, campaign records and reusable adventure template.

**Mandatory artifacts:** candidate/adventure/gm-scenario.md; candidate/adventure/player-handouts.md; candidate/gm/quick-reference-source.md; candidate/player/onboarding.md; candidate/manifest-content.*; candidate/campaign/linked-sections.md (P1); verification/scenario-walkthroughs.md.

**Acceptance and review:** PT-050–056; IX-007, IX-014, IX-020, IX-024–025, IX-027–028, IX-032. Run at least three materially distinct synthetic routes, including failure, retreat, absent specialist and skipped scene; do not label human.

**Reviewers:** SA-06 (alternative routes), SA-07/08 (causal truth), SA-09 (period details), SA-14 (adversarial), SA-15 (onboarding).

**Decision boundaries and handoff:** Supply complete playable content to SA-11; lead approves scenario choice. Do not force scene sequence, mandatory successful roll or predetermined victory. No scope creep to a whole campaign before first coherent scenario.

## SA-11 — Player materials and packaging

**Primary ownership:** PT-057; support PT-022,052–053,062,064.

**Dependencies:** SA-03/04/10 locked source artifacts; SA-02 canonical terms; SA-15 setup acceptance criteria.

**Required source review:** Existing approved artwork policy, available original assets and candidate source artifacts; use current repository conventions.

**Assignment:** Package one versioned paper-first candidate: player guide, GM-only guide, adventure, sheets, six pregens, printable cards, references, setup and required materials. Generate from authoritative source where practical. Keep future polish separate. Own output artifacts; cannot change rule content to fit layout.

**Mandatory artifacts:** candidate/packet/ (printable files and editable generation source); candidate/packet/manifest.*; candidate/packet/setup.md; verification/packaging-report.md; coordination/publication-polish-backlog.md (P2).

**Acceptance and review:** PT-057 and support IDs; IX-008, IX-028, IX-030. Check card counts, backs, no GM-secret leak, readable references, version match, paper-only setup. Distinguish actual print/read test from rendered inspection.

**Reviewers:** SA-13 (version and references), SA-15 (usability), SA-04 (deck fidelity), SA-10 (scenario completeness).

**Decision boundaries and handoff:** If physical print not available, report digital inspection and outstanding human check. No app requirement, external publication or placeholder presented as completed asset. SA-04 owns card meaning; SA-10 owns adventure meaning.

## SA-12 — Mathematical verification

**Primary ownership:** PT-058; support PT-003,006,019,030.

**Dependencies:** SA-01 approved constraints; SA-02 proposed parameters; SA-04 finite deck and SA-03 advancement contracts when available.

**Required source review:** research/mechanics/ existing experiments and simulations; design/mechanics/resolve-and-d20.md; detailed core/card requirements.

**Assignment:** Derive independent oracle from written candidate rather than implementation outputs. Compare exact and seeded simulation for d20 tails, success margins, spent Resolve, policy choice, finite deck, rewards and progression. Reproduce relevant prior results; model assumptions and limitations explicitly.

**Mandatory artifacts:** verification/math/oracle.*; verification/math/simulations.*; verification/math/run-instructions.md; verification/math/results.md; verification/math/raw/ as appropriate.

**Acceptance and review:** PT-058; IX-003, IX-008–010, IX-031. Report exact vs sampled tolerance, truncation, percentiles, monotonicity, conservation, exploit policies and sensitivity; preserve actual commands/seeds.

**Reviewers:** SA-13 (reproduction), SA-14 (strategy assumptions); SA-02/04/05 respond to findings but do not self-certify.

**Decision boundaries and handoff:** No declaring enjoyment, universal balance or empirical timing from math. Raise failed invariant as defect; distinguish candidate parameter tradeoff from implementation error. Do not select parameters unilaterally.

## SA-13 — Integration QA and gate evidence

**Primary ownership:** PT-059,063–064.

**Dependencies:** SA-01/02 contract; each domain artifact; starts fixture design immediately.

**Required source review:** requirements/cross-system-integration.md; all detailed child requirements; candidate interface and manifest.

**Assignment:** Maintain traceability from requirements to candidate artifacts, independent expected results, actual test evidence and defects. Convert all 32 planned IX scenarios to reproducible fixtures against locked version. Run regression after merges; own defect register and G1 recommendation, not final signoff.

**Mandatory artifacts:** verification/integration/fixture-index.*; verification/integration/fixtures/; verification/integration/results.md; coordination/defect-register.md; coordination/requirements-state.*; verification/gate-G1.md.

**Acceptance and review:** PT-059,063–064 and all relevant IX. Detect stale example, invalid card/Resolve, hidden information leak, contradictory ownership, broken causal transition, missing material. Explicitly distinguish unrun and failed checks.

**Reviewers:** SA-12 (numeric checks), SA-14 (counterexamples), SA-15 (human-only boundaries); lead accepts gate.

**Decision boundaries and handoff:** No rewriting oracle simply to pass. Block gate for material P0 failures or missing required evidence; disclose unverified physical/human checks. Lead resolves ownership and accepts/rejects candidate.

## SA-14 — Adversarial synthetic play

**Primary ownership:** PT-060.

**Dependencies:** SA-02 interface; SA-10 playable draft; SA-03/04/05/07 available content.

**Required source review:** requirements/cross-system-integration.md; candidate rule packet; existing playtest protocols.

**Assignment:** Run isolated GM/player strategy passes without coaching beyond supplied rules where practical. Try optimization, hoarding, reckless action, quiet participant, improvisation, rules literalism, nonmagical and magical routes, cooperation and conflict. Seek ambiguity and mechanical exploits.

**Mandatory artifacts:** verification/adversarial/run-plan.md; verification/adversarial/transcripts/; verification/adversarial/findings.md.

**Acceptance and review:** PT-060; IX-001, IX-005, IX-008, IX-014, IX-015, IX-022, IX-024–025, IX-031–032. Provide exact scenario, choices, dice/cards, expected/actual and reproduction; preserve counterexamples.

**Reviewers:** SA-13 (reproduction), SA-15 (evidence limits); domain owners fix defects.

**Decision boundaries and handoff:** Synthetic sessions are not human playtests or independent human review. Do not invent player ratings, emotional reactions or actual timings. Do not change rule text mid-run; report defect then rerun changed version.

## SA-15 — Usability and human-test preparation

**Primary ownership:** PT-061–062,065–066,068.

**Dependencies:** Current ethics decisions before collection; SA-11 candidate packet for physical review; G1 before facilitated session; G2 evidence before blind/campaign gate as appropriate.

**Required source review:** design/playtest/aevor-0.1.md protocol; applicable Aevor Virtual ethics/research decisions; current project research governance; candidate packet.

**Assignment:** Create facilitator protocol, blind-GM handoff, observation sheets, data handling and consent/withdrawal procedure consistent with applicable governance, accessibility and physical readiness checklist. Prepare linked-section test method. Execute actual human sessions only if arranged and authorized; otherwise report not run.

**Mandatory artifacts:** verification/human/protocol.md; verification/human/blank-observation-form.md; verification/human/blind-GM-instructions.md; verification/human/physical-checklist.md; verification/human/readiness-report.md.

**Acceptance and review:** PT-061–062,065–066,068; IX-029–030, IX-032. No data collection without verified appropriate authority; no identifiable results committed to public/general repository. Actual printing, human timings, consent and observations require actual evidence.

**Reviewers:** SA-13 (traceability), SA-11 (materials), SA-10 (scenario); lead/owner retain release authority.

**Decision boundaries and handoff:** No recruiting or contacting people without authorization; no false claim of human test. G1 may include explicitly outstanding human-only verification only where lead documents scope; must not call a physical check passed without observation. Owner decides external release.

## SA-16 — Aevor Virtual compatibility

**Primary ownership:** PT-067.

**Dependencies:** Locked common physical candidate contract; separate repository access and current ethics rules.

**Required source review:** kemiller2002/aevor-virtual actual current files and requirements; current privacy/ethics decisions; candidate common interface; card and possession rules.

**Assignment:** Inventory app state and map candidate behavior to digital implementation. Identify manual override, private/public separation, real-time/offline sync, card ownership, duplicate event prevention, reconnect, possessions, Resolve and section boundaries. P1 compatibility plan; implement only scoped authorized repo changes.

**Mandatory artifacts:** coordination/virtual-parity.md in aevor; proposed app issue/branch in aevor-virtual only with explicit lead scope and access; verification/virtual-parity-fixtures.md.

**Acceptance and review:** PT-067; IX-008–009, IX-022, IX-025, IX-029. Test reconnection, duplicate/replayed events, out-of-order state, privacy, opt-out/withdrawal and export where applicable.

**Reviewers:** SA-13 (parity), SA-15 (research/privacy), SA-04 (deck state), SA-03 (character state).

**Decision boundaries and handoff:** Optional app is not physical G1 blocker. No inferred access, no exposure of GM data or unauthorized export; no silently changing physical rules to suit implementation. Report actual app access limitations.

## Ownership audit

SA-01 owns PT-001; SA-02 PT-002–007; SA-03 PT-008–015; SA-04 PT-016–022; SA-05 PT-023–030; SA-06 PT-031–035; SA-07 PT-036–041; SA-08 PT-042–044; SA-09 PT-045–049; SA-10 PT-050–056; SA-11 PT-057; SA-12 PT-058; SA-13 PT-059,063–064; SA-14 PT-060; SA-15 PT-061–062,065–066,068; SA-16 PT-067. The lead owns integration, merge and release-gate acceptance; owner retains approval of fundamental changes and external release. Support assignments do not transfer primary accountability.
