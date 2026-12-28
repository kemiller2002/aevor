# Aevor playtest readiness requirements register

Created 2026-12-16. Initial execution requirements for the weekend development program. This is a planning document, not approval of new mechanics. P0 = required for integrated internal candidate and facilitated human testing; P1 = independent/campaign beta; P2 = nonblocking expansion. Every requirement begins open for verification; existing design work may satisfy some after review. IDs are stable; add child requirements without renumbering. The default priority is shown in the table unless an explicit P1/P2 override appears.

**Later work, 27 December 2026:** [Playtest Edition 1](edition-1/README.md) is a complete candidate edition. Its [readiness report](edition-1/reports/readiness-report.md) lists which findings here it gives evidence toward. It closes none of them.

## Lead kickoff

[First integrated playable candidate kickoff](KICKOFF.md) is the execution entry point for the planned December 19–20 program. Recommended reversible scope: Warehouse That Remembered, six pregens, one d20, two deck types, one linked narrative section, complete physical materials. It records G0/G1 requirements, read order, assignment sequence, verification and completion report. No gate closure, launch or final mechanics implied.

## Governing inputs

- aevor-0.1.md: frozen 2d6 experimental baseline, preserve unchanged.
- ../mechanics/resolve-and-d20.md: later approved d20 direction; numerical implementation remains provisional.
- ../mechanics/playtests/integrated-01.md: candidate integrated d20, 24 World and 36 Agency cards; do not treat as final balance.
- ../mechanics/cards/two-deck-architecture.md and section-boundary-trading.md: two deck types and section trading.
- ../campaign-first-play.md, ../foundational-design-principle.md, ../equipment-and-possessions.md, ../injury-recovery-simplicity.md and ../development-opportunities.md: approved directions.
- ../magic/magic-player-chapter-0.1.md, magic-chapter-gm-companion-0.1.md, magic-chapter-editorial-audit-0.1.md, starting-magical-access-0.1.md and playable-procedure catalogues: integrate and verify latest.
- the-bell-beneath-the-city.md and integrated-01.md: existing adventure candidates. Re-stat against a separate new integrated d20 candidate, do not overwrite historical fixtures.
- Research and owner-decision registers are supporting sources. Discover additional governing documents before changing behavior; record commit/path and decision status. Older README proposals do not override later approvals.

## Requirements

### Core rules and integration

Owning workstream: Core Mechanics.

| ID | Priority | Requirement | Acceptance evidence |
|---|---|---|---|
| PT-001 | P0 | Governing rules and provenance | Identify approved decisions, superseded proposals, frozen variants, dependencies and contradictory instructions. Build a source/decision register; never overwrite the frozen 2d6 0.1 or silently promote a prototype. |
| PT-002 | P0 | Common action procedure | Specify intent, professional competence, feasibility, automatic outcomes, recognizable risk, difficulty, roll, intervention and final effect. One-page flow works for mundane and magical actions. |
| PT-003 | P0 | D20 resolution | Specify modifiers once, natural extensions, threshold, paid minimum, stopping and caps, difficulties above 20 and disclosure. Verify exact probabilities and edge cases. |
| PT-004 | P0 | Degrees of success | Define clean, costly, partial, strong and exceptional outcomes, failure and consequences; establish whether and how already successful rolls can be improved. |
| PT-005 | P0 | Timing and precedence | Define cards, Resolve, rerolls, reactions, extensions, modifiers and finality; one timing reference resolves conflicts and retries. |
| PT-006 | P0 | Resolve economy | Specify starting amount, spend windows, repeated spends, eligible adversaries, carryover and section awards. No automatic encounter replenishment. Test scarcity, hoarding and guaranteed-success cases. |
| PT-007 | P0 | Cooperation | Define assistance, opposing actions, group tasks, interruption, protection, overlapping modifiers and when a supporting action is required. Test no repeated reward farming. |

### Character development

Owning workstream: Character Systems.

| ID | Priority | Requirement | Acceptance evidence |
|---|---|---|---|
| PT-008 | P0 | Character record | Define common profile for ratings, skills, attributes, knowledge, capabilities, relationships, resources, access, possessions, injuries, cards and Resolve; create accessible sheet. |
| PT-009 | P0 | Capability calibration | Specify provisional skill scale, natural capabilities, prerequisites, related skills, untrained actions and professional competence; verify consistent ratings. |
| PT-010 | P0 | Pregenerated party | Prepare six historically plausible, distinct pregens with justified capabilities, complete starting state and differing approaches; ensure ordinary/nonmagical specialists contribute. |
| PT-011 | P1 | Character creation | specify biography, guided experience and direct selection as equivalent interfaces; prevent verbosity, duplicated experience and unsupported mastery advantages. |
| PT-012 | P1 | Starting fairness | compare mixed age, profession, wealth, access and competence; measure meaningful contribution, spotlight and agency rather than equal rating sums. |
| PT-013 | P1 | Advancement | specify section-end Resolve awards, retain/spend choices, advancement prices, prerequisites, learning and card/hand development; test sustained play. |
| PT-014 | P1 | Life-history change | specify downtime, teachers, transfer, career changes, practical experience, relationships, traits and lasting transformation without per-use accounting. |
| PT-015 | P1 | Character departure | specify death, replacement, retirement, temporary absence, entry into an existing campaign and inheritance or transfer of consequential possessions. |

### World and Agency cards

Owning workstream: Card Systems.

| ID | Priority | Requirement | Acceptance evidence |
|---|---|---|---|
| PT-016 | P0 | Two deck types | Reconcile World and Agency architecture; specify physical pile arrangement and shared vs curated Agency test variant; no third required deck. |
| PT-017 | P0 | World deck | Review 24-card integrated prototype, encounter effects and optional rewards; specify Resonance/Legacy purposes, active card, extra draws, hidden information and invalid effects. |
| PT-018 | P0 | Agency deck | Review 36-card prototype; specify each legal target, timing, effect, duration, causality, discard and limits. Ordinary competence never requires a card. |
| PT-019 | P0 | Hand and reward economy | Define starting draw, capacity, overflow, depletion, reshuffling, meaningful qualifying actions and no reward farming; verify card conservation. |
| PT-020 | P0 | Card and Resolve interlock | Specify intervention, combined use, other-actor assistance, conflicts and finality; run interaction tests including unavailable or impossible targets. |
| PT-021 | P1 | Trading and evolution | trading only at section boundaries; specify voluntary transfers, gifts, eligibility, capacity, persistence, earned cards, burdens and hand advancement. |
| PT-022 | P0 | Physical deck deliverables | Produce all printable test cards with stable IDs, readable text, consistent backs, timing and effect references; validate against machine-readable definitions. |

### Encounters, combat and injury

Owning workstream: Encounter Systems.

| ID | Priority | Requirement | Acceptance evidence |
|---|---|---|---|
| PT-023 | P0 | Exchange and initiative | Reconcile fiction-based and alternating-side prototypes; specify turn order, surprise, interruptions, movement, meaningful actions and exchange ending; no additional die type. |
| PT-024 | P0 | Combat | Specify attack, defense, reach/range, cover, restraint, disarm, nonlethal intent, withdrawal and effects; use common action procedure, no routine damage roll. |
| PT-025 | P0 | Injury and conditions | Specify minor/serious/grievous, critical, incapacitation and death distinctions, functional restrictions, multiple wounds and intervention; avoid stacked global penalties. |
| PT-026 | P0 | Treatment and recovery | Specify deterioration, stabilization, treatment, recovery, permanent disability, rescue and death. One meaningful resolution where uncertain; no daily recovery counters. |
| PT-027 | P0 | Movement and pursuit | Specify travel within scene, obstacles, vehicles, chases, escape, split parties and failed movement; test beyond combat. |
| PT-028 | P0 | Adversaries | Create basic/group/individual profiles with motive, capability, conditions, morale, limitations, Resolve/card eligibility, withdrawal and surrender. |
| PT-029 | P1 | Hazards and survival | define fire, exposure, falls, drowning, fatigue, deprivation and equipment failure through circumstances and consequences rather than routine counters. |
| PT-030 | P1 | Encounter calibration | compare group sizes, objectives, opposition and risk; include nonviolent victories and credible withdrawal. |

### Investigation and other challenges

Owning workstream: Adventure Mechanics.

| ID | Priority | Requirement | Acceptance evidence |
|---|---|---|---|
| PT-031 | P0 | Investigation | Specify essential clue access, skill relevance, corroboration, hidden truth, inference, false leads and failure costs; no single mandatory successful roll. |
| PT-032 | P0 | Social actions | Specify NPC goals, leverage, negotiation, persuasion, intimidation, deception, refusal and reputation consequences; no mind control from ordinary success. |
| PT-033 | P0 | Stealth and infiltration | Specify detection, concealment, access, preparation, alarms, response and alternate approaches. |
| PT-034 | P0 | Exploration and problem solving | Specify uncertain discovery, obstacles, engineering, preparation, environmental information and unanticipated player intent. |
| PT-035 | P1 | Factions and independent actors | specify contacts, obligations, reputation, information diffusion, independent NPC action and lasting victories. |

### Magic and cosmology

Owning workstream: Magic Systems.

| ID | Priority | Requirement | Acceptance evidence |
|---|---|---|---|
| PT-036 | P0 | Player magic procedure | Integrate existing player chapter with common d20 resolution; knowledge, practice, access, actual conditions, language and components; no universal mana. |
| PT-037 | P0 | Starter magical procedures | Select playable procedures from existing catalogue; provide inputs, requirements, capability, accessible effects, boundaries, examples and GM-only actual conditions. |
| PT-038 | P0 | GM adjudication | Specify automatic, uncertain, blocked and inert cases, observable evidence, substitution, execution mistakes, interruption, persistence and countermeasures; no retroactive truth changes. |
| PT-039 | P0 | Resistance and attention | Distinguish component saturation, collective historical resistance, recovery, human and planar attention; test causally eligible Resonance without mandatory supernatural intrusion. |
| PT-040 | P0 | Research and learning | Specify hypothesis, evidence, experiment, reproducibility, instruction vs understanding vs demonstrated practice, knowledge transfer and consequences. |
| PT-041 | P0 | Starting magical access | Integrate no-magic and trained starting profiles; separate instruction, practice and access; ensure rare equipment is not automatic and ordinary routes remain viable. |
| PT-042 | P0 | Supernatural ecology | Produce scenario-relevant profiles for representatives of established taxonomy with independent motivations, limits, manifestations and viable noncombat responses. |
| PT-043 | P1 | Planar travel and temporal mechanics | specify crossing, navigation, return, incompatible local laws, temporal relationships and persistence within established canon. |
| PT-044 | P2 | Advanced magic and cosmology | defer rare procedures, ancient beings and reality engineering beyond test scope unless selected adventure requires them. |

### Equipment and historical setting

Owning workstream: Setting and Equipment.

| ID | Priority | Requirement | Acceptance evidence |
|---|---|---|---|
| PT-045 | P0 | Possessions and access | Specify assumed occupational kit, signature possessions, loss/drop/retrieval/transfer, temporary access, borrowing and plausible item establishment; no exhaustive inventory. |
| PT-046 | P0 | Starter equipment | Create compact historically sourced 1927 references for clothing, communications, vehicles, professional/medical tools, protection, ordinary weapons, expedition and ritual supplies; use feasible effects. |
| PT-047 | P0 | Chicago starter setting | Deliver playable 1927 locations, institutions, transport, contacts, technology and social circumstances; label fictional locations vs verified history. |
| PT-048 | P1 | Money and obligations | means, major purchases, credit, legal standing, credentials, access and obligations; no routine small purchase ledger. |
| PT-049 | P2 | Expanded setting catalog | defer comprehensive worldwide equipment, history, maps and locations unless required for tested scenarios. |

### Adventure and campaign

Owning workstream: Adventure Assembly.

| ID | Priority | Requirement | Acceptance evidence |
|---|---|---|---|
| PT-050 | P0 | Integrated reference adventure | Reconcile Warehouse That Remembered and Bell Beneath the City candidates; select one for the new baseline, provide complete scenario with at least three plausible approaches and no compulsory fight. |
| PT-051 | P0 | GM toolkit | Provide scene framing, difficulty/stakes examples, NPC motivations, hidden information, improvisation, consequence guidance, adjudication references and setup steps. |
| PT-052 | P0 | Player onboarding | Explain setting, purpose, first actions, examples, cards, Resolve, group collaboration and magic; include content boundaries and pause/skip options. |
| PT-053 | P0 | Quickstart package | Assemble one coherent versioned player guide, GM guide, scenario, pregens, printable cards, sheets and references. No conflicting rule variants in primary packet. |
| PT-054 | P1 | Campaign continuity | create three linked sections with different encounter types, injuries, possessions, obligations, advancement, relationships, discovery and faction consequences. |
| PT-055 | P1 | Minimal campaign records | create handoff template for enduring facts, player goals, possessions, knowledge, relationships and GM secrets; no unnecessary clocks or counters. |
| PT-056 | P1 | Adventure design and replayability | provide scenario template, alternative solutions, variable consequences, connections and independent world developments. |
| PT-057 | P2 | Publication polish | final illustration, extensive layouts, website and publication materials do not block readable test packet. |

### Verification, release and tooling

Owning workstream: Independent Validation.

| ID | Priority | Requirement | Acceptance evidence |
|---|---|---|---|
| PT-058 | P0 | Exact math and simulations | Reproduce existing relevant results; compare exact probability, seeded runs, long tails, resource policies, finite deck behavior and exploit strategies. Record code, assumptions and limitations. |
| PT-059 | P0 | Integration fixtures | Execute deterministic examples and scenario walkthroughs across mundane/magical, investigation, social, combat, chase, injury, card and Resolve interactions; record inputs/expected/actual. |
| PT-060 | P0 | Adversarial review | Independent reviewers attempt ambiguous actions, contradictory card use, infinite reward loops, impossible magic, clue dead ends, spotlight monopolization and campaign resource runaway. |
| PT-061 | P0 | Human test protocol | Lock packet version; define consent, applicable ethics requirements, anonymized observations, action time, lookups, confusion, agency, fairness, contributions and feedback; no synthetic human results. |
| PT-062 | P0 | Physical setup and usability | Verify print, legibility, one d20 per player, two deck types, shuffle, deal, tracking and complete physical setup without app. |
| PT-063 | P0 | Defect/decision registers | Record stable IDs, source, severity, reproduction, owning agent, dependencies, proposed fix, version and retest; no silent closure. |
| PT-064 | P0 | Candidate release gate | All P0 deliverables present, blockers reconciled, consistent examples and reproducible internal tests; scoped experimental uncertainties explicit. Candidate-ready is not human-validated. |
| PT-065 | P1 | Independent blind GM test | independent GM and players use packet without designer guidance; log omissions, confusion, timings and blockers. Actual human session required. |
| PT-066 | P1 | Campaign tests | run linked sections with real groups; examine progression, spending, persistence, fairness, player engagement and GM prep; no invented results. |
| PT-067 | P1 | Aevor Virtual parity | audit separate aevor-virtual repo against locked rules; flexible manual overrides, private/public state, offline recovery, two deck types, possessions, section carryover and export/consent. Optional for physical tests. |
| PT-068 | P1 | External beta readiness | independent human and campaign tests completed, blocking defects fixed and retested, accessibility/privacy checks; no unsupported claim of final balance. |

## Detailed requirements and execution order

The initial decomposition contains 215 child requirements under all 68 parent IDs. These are specifications awaiting implementation and verification, not completed work.

| Parent IDs | Detailed requirements | Child count |
|---|---|---:|
| PT-001–007 | [Core mechanics](requirements/core-mechanics.md) | 47 |
| PT-008–035 | [Characters, cards and encounters](requirements/characters-cards-encounters.md) | 56 |
| PT-036–049 | [Magic, setting and equipment](requirements/magic-setting-equipment.md) | 48 |
| PT-050–068 | [Adventure and verification](requirements/adventure-verification.md) | 64 |

[Cross-system integration acceptance matrix](requirements/cross-system-integration.md): 32 planned fixtures, separate from child requirement count; all initially NOT RUN.

Dependency order (inventory and preparation may run in parallel; finalization waits for prerequisite interfaces):

1. PT-001: authority and version reconciliation; PT-002–007: common action and timing contract; PT-058: independent mathematical oracle starts alongside core specification.
2. PT-008–010, PT-016–020, PT-023–028, PT-031–034, PT-036–042 and PT-045–047: domain implementations against the common interface; coordinate cross-system fixtures and resolve interface conflicts before locking.
3. PT-050–053: adventure, GM/player instructions and packet assembly; preparation can precede interface lock, but final stats, cards, rules and examples must match. PT-022 and PT-062: physical components and usability checks.
4. PT-059–064: integration, adversarial checks, human-test protocol, defects and candidate gate. Verification and defect tracking run throughout; final gate uses exact candidate commit.
5. P1 campaign work (PT-011–015, PT-021, PT-029–030, PT-035, PT-043, PT-048, PT-054–056, PT-065–068) proceeds on stable interfaces, with actual human evidence required where specified. P2 items are nonblocking unless required by the selected scenario.

Use [autonomous-playtest-agent-program.md](autonomous-playtest-agent-program.md) for assignment, escalation, review, integration and evidence rules. Lead must reconcile this order with actual dependency graph at kickoff, and split work into independent scoped assignments. No agent may mark a requirement closed based solely on existence of a document.

## Player experience extension

[Player experience and profile requirements](requirements/player-experience-profiles.md) adds 16 overlapping synthetic motivation lenses, 18 cross-cutting PX requirements (separate from the original 215 child IDs), four initial mixed-table test configurations and two P1 comparisons. [Initial source evidence review](../../research/player-experience/player-motivation-evidence-001.md) records sources, evidence limits and further research. SA-14 runs synthetic mixed tables, SA-13 tracks evidence, SA-10 maps scenario opportunities, SA-15 owns actual human protocol, and domain agents revise affected rules. P0 PX criteria supplement G1; actual enjoyment and retention evidence requires real authorized sessions. No population prevalence or market fit inferred from synthetic trials.

## GM experience extension

[GM experience and profile requirements](requirements/gm-experience-profiles.md) adds 12 overlapping synthetic GM lenses, 18 GX requirements and seven proposed matched comparisons (minimum four P0), separate from the original 215 child IDs and 18 PX requirements. [GM evidence review](../../research/player-experience/gm-experience-evidence-001.md) records seven sources and limitations. SA-10 owns GM guidance, SA-11 packaging, SA-13 integration evidence, SA-14 matched synthetic comparisons and SA-15 actual GM observation. Compare common-rule invariants rather than forcing identical fiction, and distinguish rules, materials, scenario information, facilitation and legitimate discretion. Human GM workload, experience and retention require actual evidence; all comparisons are initially NOT RUN. P0 GX requirements supplement G1, with real human evidence following at G2+.

## Experimental methodology extension

[Experimental methodology](requirements/experimental-methodology.md) adds 22 EXM requirements, with evidence types, protocol design, controlled comparisons, reproducible randomization, independent review, decision criteria and limitations. [Prioritized experiment queue](requirements/experiment-queue.md) defines 20 experiment families (14 pre-G1, six post-G1), all initially NOT RUN. These are separate from PT/PX/GX and IX counts. SA-12 owns mathematical verification methods, SA-13 reproducibility and traceability, SA-14 synthetic comparisons, SA-15 human-test protocol, and the lead sets candidate defaults and priorities. Reuse prior evidence with appropriate verification; choose reversible provisional mechanics rather than delay a playable candidate for exhaustive research. Actual human experience requires actual authorized observations.

## Failure resilience extension

[Failure and unexpected behavior scenario library](requirements/failure-scenario-library.md) specifies 78 FS cases (66 P0, 12 P1), separate from 32 initial IX fixtures; all initially NOT RUN. [Failure handling and resilience requirements](requirements/failure-resilience.md) adds 18 FR criteria, GM response and correction guidance, defect triage and a proposed reference-adventure stress sequence. SA-13 maintains traceability, SA-14 executes synthetic cases and creates fresh counterexamples, SA-10 owns adventure content, SA-15 owns actual facilitation/consent protocols, and domain owners repair defects. Reuse equivalent IX/EXP evidence rather than duplicate tests. Distinguish legitimate fictional failure, real table concerns, mechanical defects and execution limitations; neither guaranteed success nor arbitrary rescue is required. Applicable P0 invariants supplement G1; actual human and physical observations remain separate evidence.

## Adversary construction and opposing Resolve extension

[Adversary construction framework](requirements/adversary-construction.md) adds 15 AD criteria, a modular construction procedure and compact GM profile contract based on existing supernatural ecology, human capability and contextual victory decisions. [Adversary example library](requirements/adversary-example-library.md) supplies 35 provisional creature/NPC/group profiles and 18 planned encounter fixtures (NOT RUN). Ratings and budgets are candidate examples, not final attributes or balance. [Opposing Resolve](requirements/opposing-resolve.md) adds 10 OR criteria and alternative reciprocal counterplay mechanisms, with an executed narrow exact 27-cell conditional pilot and reproduction code; no human or integrated encounter validation and no rule adoption. SA-05/08 own creature and adversary design with SA-03 common capability semantics; SA-02/04/12/13 coordinate timing and counterplay validation; SA-10/14 own encounter application and adversarial testing. Link to PT-008/009/023–030/035/042–049/050–060 and EXP-02/03/05/06/10–13/15/17; preserve existing taxonomy, one-d20/finite Resolve direction and no mandatory enemy scaling. Lead prioritizes curated runnable profiles for G1, then generator and broader bestiary expansion. Direct cancellation remains experimental pending review and decision.

## Executable adversary generator and nonlinear development extension

[Adversary generator](../../research/mechanics/adversary-generator/README.md) implements 35 profiles, 18 curated encounter families, 30 conditional action modules and four phenomenon descriptors. The seed-1927 run generated 1,296 configurations; all 1,296 case validations passed (2,539 total check invocations). This is input verification, not encounter simulation. Underlying JavaScript functions ran in V8; Node CLI wrapper, independent review, integrated encounter runner, full card state, final attribute calibration and human validation remain outstanding. AD-011 is partially implemented, not accepted. Research-only harness does not alter F# production direction.

[Nonlinear developmental pathways](requirements/nonlinear-development-pathways.md) records the owner's direction on divergent growth rates, dead ends and possible sacrifice of advantages for greater potential. Adds 12 DP requirements and a proposed advanced development experiment. Preserve ordinary skill access and no permanent aptitude ceiling; exceptional mechanism/form limits are distinct. [Developmental graph pilot](../../research/mechanics/adversary-generator/development-pilot.mjs) is an executed small illustrative enumeration with nine nodes, nine transitions, seven opportunity-budget horizons, two contextual capability dimensions and an invalid-sacrifice rejection check. It confirms the toy graph permits costly path switching with capability loss and knowledge retention, not balance or canon. Costs are diagnostic opportunity units, not new spendable currency. SA-03/08/05 own design, SA-12/13 verification, SA-10/14 campaign/behavior; advanced progression remains P1 unless selected scenario requires bounded examples. Integrate developmental histories into the generator after independent review of mechanisms and actual candidate rules; no claim this integration is completed.

## Assigned nonlinear development experiment

[DPX-01 agent execution contract](coordination/nonlinear-development-experiment-assignment.md) explicitly assigns the long-horizon experiment to SA-08, with SA-03/05, SA-12/13, SA-14 and SA-10 supporting independent work and review. Proposed initial design: at least four mechanism families, six behavioral policies, 1,000 seeded histories per family/policy pairing, checkpoints at 10/50/100/500/1,000 abstract opportunities. These are planned settings, not executed evidence. P1 work can proceed in parallel without blocking G0/G1; the lead must preserve scope and report actual execution, findings and limitations. This is a dedicated extension to EXP-15/17, not a change to the original 20 experiment-family count.

## Antagonist intelligence extension

[Antagonist intelligence and decision interface](requirements/antagonist-intelligence.md) adds 12 AI requirements and seven behavioral lenses. [Behavior pilot](../../research/mechanics/adversary-generator/behavior-pilot.mjs) and [actual results](../../research/mechanics/adversary-generator/behavior-results.json) record 889 decision probes across all 35 profiles and 5,703 check invocations, with 29 feedback-driven changes. Underlying V8 functions ran; Node wrapper and independent review not performed. These are diagnostic choices, not completed encounters or calibrated behavior. SA-05 owns actor decision contract, SA-08 causal/agency limits, SA-06 faction/social behavior, SA-10 authored opportunities, SA-12/13 independent checks and SA-14 adversarial strategies. Link actual common resolver to projected actor views and legal intents; no hidden fact access, automatic Resolve expenditure, unsupported coordination or artificial scaling. The remaining critical technical dependency is the integrated encounter runner; protect G1 scope, run a narrow end-to-end slice first, then expand. No newly approved rules or human validation.

## Executed integrated encounter runner extension

[Encounter runner research pilot](../../research/mechanics/encounter-runner/README.md) executes a bounded Warehouse-inspired scene with common d20, actual finite deck identities, five implemented Agency effects, selected World effects, finite Resolve A/B/C variants, simple adversary choices, functional injury and durable objectives. 12,000 scene histories (99,696 action resolutions), 11 targeted checks plus per-transition assertions; compatible safety outcomes saturated, zero player counter expenditures in bulk scene. Separate follow-up 18,000 contested action-pair stress histories exercised both directions (5,019 PC counters, 4,816 courier counters) and exposed order/pool effects. Results and source pins preserved. These are actual synthetic research runs, not full generator integration, complete card effects, calibrated balance, independent verification or human play. G1 remains open. SA-02/04/05/08/10/13/14 must reconcile candidate, independently verify, implement remaining card effects or explicitly scope deck, connect generator and projected actor behavior, improve scenario/trace, and retest hard cases. See README for limits and ordered work. No production F# direction change.

## Executable card contract extension

[Card effect contract 0.2](../../research/mechanics/encounter-runner/CARD-README.md) covers all 36 Agency operations and 72 World applications (24 cards x three purposes), with 809 executed assertion checks and 240 rejected transactions. The contract is a separate research sidecar, with typed scenario-authorized effects, transactional ownership/timing checks, finite deck/reward rules and section trade. No complete scene integration, independent review, autonomous causal inference or final balance claimed. SA-04 owns contract, SA-02 common lifecycle, SA-05/07/10 actual scenario eligibility and consequences, SA-13 independent verification, SA-14 adversarial play, SA-11 packaging. Prior runner remains unchanged; integrate using new version, actual scenario authority, seeded shuffles and explicit projections, then rerun harder scenes and cross-system checks. See card README limitations. PT-016–022 remain open pending applicable evidence.

## Executed linked encounter and attrition extension

[Linked pilot 03](../../research/mechanics/encounter-runner/LINKED-README.md) integrates actual card contract operations into nine-encounter/three-section histories. 1,800 trajectories, 16,200 encounter opportunities, 5,400 session resumes, 17,400 action resolutions, 2,056 provisional advancement purchases; resource/card conservation and replay passed. Nine Agency IDs observed in linked runs, zero PC counters, no general creature generator integration, independent review or human evidence. Award/price/cap remain provisional. Success-dependent awards create a possible reinforcing advantage; compare participation/learning awards including meaningful failure, advancement costs and recovery strategies. SA-02/03/12 economy, SA-04/13 integration, SA-05/08/10/14 broader opponents/conditions, SA-15 human testing. Preserve existing experiments and G1 gate scope.

## Experience and reward economy extension

[Experience, accomplishment and development economy](requirements/experience-reward-economy.md) adds 20 EE requirements (11 P0, 9 P1) and 20 planned EF fixtures. [EEX-01 execution assignment](coordination/experience-economy-experiment-assignment.md) compares five candidate award models, starting pools, spending policies, counterplay and later cost/horizon variants; all new comparisons NOT RUN. SA-03 accountable, SA-02 Resolve lifecycle, SA-12/13 independent analysis and verification, SA-14 exploit tests, SA-04/10 integration. Existing linked pilot 03 suggests success-conditioned award feedback; test meaningful failure and support without automatic failure reward, extra currency, automatic refill or unsupported purchases. Provisional boundary contract supports G1, broad comparison P1. EXP-15/17 extension, not additional original family count.

## Aspiration and delegated monitoring extension

[Character aspirations](requirements/character-aspirations.md) adds 15 AS criteria (8 P0, 7 P1) and 20 planned AP cases; [AEX-01](coordination/aspiration-and-opportunity-experiment-assignment.md) compares optional presentation and grounded opportunities, all NOT RUN. SA-10 accountable, SA-03 character record, SA-06 relationships, SA-12/13 verification. No mandatory aspiration, quest, currency or reward. [Delegation and monitoring register](coordination/delegation-and-monitoring-register.md) assigns monitoring for all 16 workstreams, records deferrals, escalation conditions and lead reporting cadence during actual execution. Lead may select reversible candidate choices within existing authority, not change approved direction or claim acceptance without evidence. Protect narrow G1 scope; broad campaigns, generators and advanced progression P1/P2. Neither agent launch nor scheduled monitoring is implied.

## Closure requirements

For each ID the owning agent records current source(s), approved/provisional distinction, dependencies, deliverable paths, acceptance tests, actual results, open issues and review disposition. State transitions: open → specified → implemented → internally verified → human-tested where applicable → accepted for version. Existing drafts and simulations never automatically count as accepted. Failed or missing evidence keeps requirement open. Independent reviewers must check actual artifacts. Test variant, assumptions, code and seed are preserved. Mark owner approval needed only for changes to established decisions or high-impact unresolved design tradeoffs; reversible experimental choices may be made and logged. See autonomous-playtest-agent-program.md for execution coordination and gates.
