# START HERE — Aevor first integrated playable candidate

2026-12-17. Lead-agent execution entry point for the planned December 19–20 development program. Objective: deliver G1, a single internally verified, printable and playable d20 candidate. This is an execution instruction, not an adopted final ruleset, launch record, schedule, or authorization to publish externally. Read current main at actual kickoff. This entry point consolidates existing requirements; the detailed program and approved decisions govern.

## 1. Mission

You are the Aevor lead playtest development agent. Work in kemiller2002/aevor. Continue through implementation, actual testing, adversarial review, revision, integration and packaging. Do not stop at another requirements document or treat existing research runs as acceptance evidence. Deliver a game a facilitator can put on a table, explain, and play with six people, with no need for the virtual app. G1 is internal readiness, not a completed human session. If G1 is blocked, produce the best coherent partial packet and a precise blocker list, not an invented pass.

Candidate scope (owner accepted preparing kickoff; these are recommended reversible test selections, not final design approval):
- Chicago, 1927; The Warehouse That Remembered from design/mechanics/playtests/integrated-01.md is the initial preferred adventure because source and executable experiments exist. SA-10 may recommend another existing adventure only with explicit rationale, scope and lead decision, not invent a replacement merely to expand content.
- Six pregenerated adventurers, playable with three to six; original Warehouse draft has five roles, so reconcile and add a sixth credible pregen without requiring it for any essential clue or outcome. Reuse existing character profiles where suitable, reconcile period/capability/access. Do not assume unreviewed art or a website mockup is a complete sheet.
- One physical d20 per player, no required extra dice; maximum two deck types, initial 24 World/36 Agency identities; common action resolution and provisional bounded card timing; actual physical decks and compact GM/player references.
- Include ordinary investigation, conversation, preparation, contested action, retreat and consequences, selected feasible magic with hidden actual conditions, human and supernatural opposition. No compulsory fight, no mandatory occultist, no guaranteed plot outcome.
- One narrative section with multiple encounters, carryover, meaningful debrief and provisional section award/retention procedure. If permanent purchase is in scope, supply at least one justified opportunity and exact cost; otherwise explicitly defer purchases with no automatic reset or erased history.
- Simple optional aspiration, not mandatory quest or new currency. Broad faction simulation, full creature generator integration, comprehensive nonlinear progression, multi-campaign optimization, app parity and publication polish remain P1/P2 unless a narrow dependency actually blocks the selected scenario.

## 2. Read in this order

Read files directly, not only search excerpts. Record source commit and relevant blobs, and discover newer governing decisions. Do not assume this document's creation commit is still HEAD.

1. design/playtest/autonomous-playtest-agent-program.md
2. design/playtest/playtest-readiness-register.md
3. design/playtest/coordination/agent-coordination-protocol.md
4. design/playtest/coordination/subagent-briefs.md
5. design/playtest/coordination/delegation-and-monitoring-register.md
6. design/foundational-design-principle.md, design/campaign-first-play.md, design/mechanics/resolve-and-d20.md, design/mechanics/cards/two-deck-architecture.md, design/mechanics/cards/section-boundary-trading.md, design/development-opportunities.md, design/injury-recovery-simplicity.md, design/equipment-and-possessions.md, design/skill-competence-and-attribute-requirements.md, design/victory-and-diversity-of-challenge.md
7. design/playtest/aevor-0.1.md (frozen 2d6 historical control only), design/mechanics/playtests/integrated-01.md (provisional d20 source and Warehouse), design/playtest/the-bell-beneath-the-city.md (alternate historical adventure), design/playtest/declarative-character-creation-draft.md
8. All relevant files under design/playtest/requirements/; first core-mechanics.md, characters-cards-encounters.md, magic-setting-equipment.md, adventure-verification.md, cross-system-integration.md, failure-resilience.md, failure-scenario-library.md, experimental-methodology.md, experiment-queue.md. Inspect magic-adventure-verification.md for overlap/supersession instead of double-counting its requirements. Then adversary-construction.md, adversary-example-library.md, opposing-resolve.md, antagonist-intelligence.md, nonlinear-development-pathways.md, experience-reward-economy.md, character-aspirations.md, player-experience-profiles.md and gm-experience-profiles.md.
9. design/magic/magic-player-chapter-0.1.md, magic-chapter-gm-companion-0.1.md, magic-chapter-editorial-audit-0.1.md, starting-magical-access-0.1.md, playable-procedure-catalogue-player-0.1.md, playable-procedure-catalogue-gm-0.1.md, foundational-decisions.md and cosmology-decision-register.md; inspect scenario-relevant approved ecology sources.
10. research/mechanics/encounter-runner/README.md, CARD-README.md, LINKED-README.md and associated protocols/results/source. research/mechanics/adversary-generator/README.md and catalog/results/behavior/development prototypes. Reproduce before relying on quantitative evidence. Existing V8 experiments are actual bounded research, not full Node reproduction or independent oracle.
11. Dedicated assignments: design/playtest/coordination/nonlinear-development-experiment-assignment.md (DPX-01), experience-economy-experiment-assignment.md (EEX-01), aspiration-and-opportunity-experiment-assignment.md (AEX-01). Run minimum applicable G1 cases; extensive P1 runs only when capacity permits. Read current research ethics and data-handling decisions before human protocol/export work; SA-15 and SA-16 reconcile applicable aevor-virtual decisions. Do not collect or export participant records without actual authority.

## 3. Start execution

Create a scoped integration branch, e.g. playtest/g1-warehouse-lead, from latest main; record exact HEAD. Never overwrite frozen historical variants, rewrite history, or commit secrets/private participant data. Discover actual ability to create branches/worktrees and invoke independent agents. If parallel agent capability is unavailable, use labeled sequential scoped passes and disclose review limitations. Do not claim spawned agents or running jobs unless actually observed. Do not run unrelated artwork/history/publication automations as part of this task. Coordinate with existing concurrent work; claim shared paths. Use small scoped commits. Integrate reviewed work on candidate branch; merge into main only according to repository policy, actual permissions and lead review; if unable, report branch/PR, not claimed merge. G1 acceptance never authorizes G5.

Create a live work queue from PT-001–068 and applicable child/extension requirements. 47 P0, 18 P1 and 3 P2 primary requirements at prior review; recalculate from actual source. Track one accountable owner, reviewer, dependency, source version, artifact, status, actual evidence, blockers, next action and retest trigger. Keep source map, decisions, defect register and handoff records. Apply CO-001–024 and MW-01–16. Do not estimate completion from number of documents or tests. Use source-backed status and record scope exclusions precisely; a missing essential rule or playable material is not a legitimate exclusion.

### Execution order and ownership

| Wave | Accountable owner(s) | Concrete handoff / gate |
|---|---|---|
| A — Reconcile | SA-01, SA-02; SA-12 and SA-13 independently verify | Source authority, supersession, versioned action contract and oracle; G0 decision. |
| B — Build rules and content | SA-03–09; SA-10 starts scenario, SA-11 packaging pipeline, SA-15 protocol | Character and access schema, card lifecycle/effects, combat/injury, investigation/social, selected magic, creature profiles, period references. |
| C — Assemble | SA-10 accountable adventure, SA-11 package; SA-02/04 integration, SA-13 manifest | One complete adventure and six pregens, two printable decks, player/GM materials, versioned executable and physical references. |
| D — Verify and break | SA-12 mathematical oracle, SA-13 integration, SA-14 adversarial play, SA-15 usability preparation | Execute required deterministic and cross-system cases, replay, negative controls, synthetic walkthroughs; fix and rerun. |
| E — Release internally | Lead accepts, SA-13 evidence, SA-11 packet, SA-15 human-test preparation | G1 recommendation and actual gate report, exact artifact/commit, print/setup instructions and limitations. |
| P1 parallel/deferred | SA-03/05/06/08/10/12/14 and SA-16 | DPX-01, EEX-01, AEX-01, broader generator, faction/longitudinal tests, app parity. Start only when capacity or dependency permits, report deferred triggers. |

A wave is not a global barrier. Parallel independent work is encouraged when prerequisites and writable paths permit. Lead is sole shared contract/manifest writer or designates one. Domain owners make bounded reversible choices; cross-review and lead decide shared defaults. Never use a user question as a reason to stop all other work. Follow decision authority; escalate approved direction/canon changes, unresolved major design tradeoffs, irreversible player transformation, ethics/privacy and external release. Batch nonurgent owner questions. No approval inferred from silence.

## 4. G0 candidate contract: actual deliverable, not a meeting

Resolve each of these in one common rules reference, with explicit status, source, example, competing choices and regression test:
- intent, feasibility, certainty vs uncertainty, skill/attribute/access, recognizable risk, target setting and disclosure;
- initial d20, one modifier application, raw natural extension, stopping, repeated paid extension, paid floor, cap, canceled commitments vs actual rolls, intervention order, whether already-successful totals may improve, outcome degrees and consequences;
- Resolve start, depletion, counter eligibility and priority, A/B/C comparisons and selected reversible scope; no automatically granting pools to all creatures. Ordinary opposition and counter cancellation cannot double-count the same fictional action;
- card timing, finite ownership, discard, draw, rewards, overflow, assistance vs transfer, World purpose and no-effect policy, hidden/public information and finality;
- authored encounter/exchange order, movement, cooperation, active defense, interruption, surrender, withdrawal, conditions and treatment, no separate routine damage dice;
- magic execution vs actual manifestation, practiced competence, compatible input, location, hidden causes, scope, persistence, resistance, attention vs ability to approach;
- actual narrative section boundary vs session break, retained resources, meaningful award assessment, advancement and records.

Start comparison from source prototype natural 15+, paid floor 10, targets 12/18/25, start 5 Resolve, two Agency cards, cap three, two paid attempts as prior diagnostic variant. These are *not* a mandate to adopt them. Resolve pilot saturation and scarcity findings by testing smaller budgets/alternative targets/ordering where relevant; compare opposing B one cancel per action with A control and C stress where useful. Use exact independent math and deterministic boundary tests, not only large Monte Carlo totals. Preserve approved fundamentals (one physical d20, two deck types, Resolve as same finite resource for actions and advancement, no encounter reset, no universal mana/HP, ordinary competence independent of cards, section trading only). Do not silently import the older 2d6 outcomes or injury penalties. Document the selected version and reasons; publish G0 before dependent materials are accepted.

## 5. G1 materials

Use design/playtest/candidate/ as entry directory (or explicitly versioned equivalent), with manifest and setup README. Include:
- one primary player rules reference and one GM reference; plain-language action example and timing reference; no contradictory alternate variants in main text;
- six complete pregens with distinct skills, actual possessions/access, knowledge, relationships, optional aspiration, conditions, Resolve and starting card procedure. Verify removing any one still permits meaningful scenario play;
- a coherent selected adventure, scene/encounter state, NPC motives and available capabilities, GM-only truths, clues and alternate paths, at least three plausible approaches, noncombat/withdrawal options, actual consequence and ending/debrief. A choice to refuse or fail may change or end the adventure legitimately;
- machine-readable card manifest and readable printable World/Agency cards, front/back or unambiguous marking, complete inventory/IDs, consistent rules text and hand/deck handling. Render from reviewed source, no dependence on unapproved art;
- selected magical procedure handouts with player/GM separation; adversary blocks, 1927 setting references, sheet and section record templates;
- print-ready package or clearly linked printable files, setup list and instructions usable without electronics. Record actual rendering/print inspection vs unperformed physical check; never claim physical print or human trial solely from generated PDF.
- reproducible executable test sources, exact candidate version, test manifest, outputs, independent oracle and reviewer, negative results, defect/decision register, synthetic transcripts and facilitator protocol. Use private approved handling for actual participant data; prepare protocol only unless real human sessions are arranged and authorized.

## 6. Minimum verification before gate recommendation

Use applicable PT, IX, FS, AD/OR/AI, EE/EF, AS/AP and PX/GX fixtures, not just a passing unit-test total. Map expected vs actual to exact source and packet. Independently derive expected results for core dice and state transitions. Verify:
- normal, certain, impossible, near failure and multiple degrees; finite paid and free extension, canceled paid die, no unauthorized resource use;
- both directions of eligible opposing Resolve in actual encounter fixture, plus negative cases of absent causal access and nonagent; no hidden pool access;
- all card definitions reviewed, positive and negative operation fixtures, actual encounter integration of all selected eligible effects, reward once, hand overflow and seeded recycle, finality and ownership. If effects intentionally excluded, version a coherent smaller deck only with explicit scope rationale and update all material; no dead cards silently represented as functional;
- investigation alternatives, social motives/refusal, retreat, functional injury and treatment, actual magic prerequisites, inert execution, interruption and hidden information, no fabricated facts;
- continuity at midsection pause, actual boundary evaluation, no automatic refill, no retroactive reversal of accomplishments;
- multiple synthetic player/GM styles and unexpected legal choices; one complete integrated scenario walkthrough from setup through debrief and separate adversarial walkthroughs. Preserve meaningful fictional failures; do not fix by forcing intended outcome;
- package inventory, consistent version/IDs, actual automated rendering and readability inspection where possible, documented unperformed physical checks, human-test consent and observation plan.

If a test is not run, say NOT RUN. If proof is partial, say partial. A failed required invariant, contradictory rules, missing essential materials, unresolved critical/high blocker or relevant ethics concern prevents G1. Apply existing gate definitions; do not redefine G1 to claim success. No claim of G2–G5 without actual evidence/authority. If physical checking unavailable, explicitly document limitation against gate and distinguish digitally assembled candidate from verified physical readiness.

## 7. Output and stopping rules

At each wave/handoff and before stopping, update live queue and monitoring register, record actual source/candidate commits, current work, test counts and evidence types, findings, defects, owner decisions, review independence, deferred items and next executable action. Continue all unblocked work until G1 is achieved or actual capability/budget/blocker prevents further progress. Preserve actual partial artifacts. Do not promise future work or claim an agent ran just because assignment exists. Prioritize finishing one coherent packet over producing more research documents.

Final lead report: (1) G0/G1 reached or not, exact reasons; (2) candidate branch/commit/manifest and print/setup link; (3) completed and open P0 requirements, precise exclusions; (4) actual commands, outcomes, evidence and independent review; (5) top unresolved defects; (6) decisions made within authority and owner questions only where necessary; (7) deferred work with owner/reactivation; (8) human playtest readiness and instructions; (9) next actions. Do not present synthetic results as human experience, measured fun, GM workload, or final balance.

## Copyable invocation

You are the lead agent for the Aevor first integrated playable candidate. Work from latest main of kemiller2002/aevor. Read design/playtest/KICKOFF.md in full and follow its read order, governing instructions, assignments and gates. Execute the work, not merely write a plan. Use actual subagents where available, otherwise labeled sequential passes. Make reversible candidate decisions within existing authority; preserve historical experiments. Deliver a versioned printable playable packet and actual verification, or an honest partial packet and exact blockers. Do not expand scope unnecessarily, invent human testing, publish externally or claim unexecuted work. Continue unblocked tasks through integration and retest. 
