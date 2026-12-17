# Aevor autonomous playtest development program

Created 2026-12-16. Planned kickoff weekend December 19–20, 2026. This file specifies the lead agent's operating contract; it does not schedule or launch any agents. Repository: kemiller2002/aevor. Companion: playtest-readiness-register.md (PT-001–068). Goal: produce a version-locked, physically playable, internally verified candidate; then prepare actual human tests and independent campaign testing. Do not claim actual human testing or approval unless it occurred.

## Execution entry point

Begin actual execution at [KICKOFF.md](KICKOFF.md), which consolidates the read order, proposed Warehouse-first scope, work waves, G0 decisions, required G1 materials and verification, and copyable invocation. It does not supersede approved directions or the existing gate definitions. At actual launch reconcile latest main and record actual agent capacity; prepare a candidate branch and continue through implementation, testing, revision and packaging.

## Authority and scope

- Read latest main at kickoff, inventory existing work, record source commit and applicable owner decisions. Reconcile the register with additional work since creation.
- Preserve frozen 2d6 0.1 and historical experiments. Build a distinctly versioned integrated d20 candidate; one physical d20 per player, two deck types, Resolve as immediate resource and section-boundary advancement, no automatic encounter refill, campaign-first, ordinary competence independent of cards, no universal mana or HP. Agency trading at section boundaries only.
- Do not modify approved foundational decisions. Reversible experimental choices are permitted, including candidate numerical values, if logged with alternatives, rationale, risk, scope and retest. Escalate changes to approved direction, unresolved major design tradeoffs, ethical/privacy concerns and irreversible actions. Continue independent work while blocked; never fabricate owner approval.
- Reuse mature existing content before inventing replacements. No general research expansion unless needed to resolve a test blocker. No new physical deck, currency, counters, or independent casting mechanic unless owner explicitly approves a change.
- Optimize for enjoyable choices, character competence, meaningful uncertainty, multiple legitimate objectives and low GM burden, not just mathematical balance. Do not equate balance with identical capability or combat performance.

## Lead agent responsibilities

AG-001: maintain authoritative dependency graph, decision register, version manifest and requirement state. Assign a single accountable owner for each requirement. Record claim, branch/worktree, scope, expected deliverables and interface versions before work starts. Never assign overlapping writes without coordination.

AG-002: produce a common mechanical interface first: action feasibility, skill/rating, difficulty, result, degrees, intervention, effect, finality, exchange, section, Resolve, card events, conditions, hidden/public facts and persistent state. Publish example fixtures with the interface. Downstream teams may draft in parallel but cannot finalize against unapproved or undocumented incompatible assumptions.

AG-003: use separate branches/worktrees and scoped commits for subagents where tooling supports them. If the execution environment cannot spawn independent agents, use sequential isolated work passes with explicit provenance and disclose this limitation. Do not represent simulated roles or same-model reviews as independent human review.

AG-004: review changes and integrate in dependency order; resolve conflicts explicitly, preserve history, run repository checks, confirm actual merge and candidate commit. No direct concurrent edits to shared reference tables; one designated integration owner. No destructive history rewrites, unreviewed broad deletion or secrets in commits. Keep candidate isolated from public release until appropriate gate/approval.

AG-005: create durable handoffs, including completed/open requirements, current candidate version, exact test commands, actual results, evidence locations, blockers, next tasks, and owner questions. Maintain a single versioned packet rather than scattered contradictory documents.

## Detailed execution contracts

At kickoff, load [the 16 individual subagent briefs](coordination/subagent-briefs.md) and [the agent coordination and decision protocol](coordination/agent-coordination-protocol.md). They refine the assignments below with unique primary ownership for PT-001–068, mandatory artifacts, source review, dependencies, cross-review, decision boundaries, evidence and handoff requirements. The lead must apply the coordination protocol to disputes, contract revisions, integration and gate acceptance. Support assignments do not imply overlapping ownership; SA-11 owns PT-057 and packaging contributions, SA-13 owns PT-064 evidence, and the lead accepts the gate. The weekend target remains G1, not a claim of human validation or an instruction to publish externally.

## Dedicated advanced development experiment (DPX-01)

The lead must load [the nonlinear development experiment assignment](coordination/nonlinear-development-experiment-assignment.md) at kickoff. SA-08 owns execution, with SA-03/05 supporting developmental and creature design, SA-12/13 independently verifying mathematics and state invariants, SA-14 challenging strategies, and SA-10 applying findings to campaign encounters. Execute bounded long-horizon histories in parallel as P1 where capacity permits, starting with graph validation and expanding to actual encounter simulations when the common candidate runner is ready. This must deliver executed results and counterexamples, not merely another specification. Protect G0/G1 critical work; report blockers or deferred execution explicitly. No agent launch, final mechanics or human validation is implied by this assignment.

## Antagonist decision and encounter runner handoff

Load [antagonist intelligence](requirements/antagonist-intelligence.md) and the research adversary-generator README and behavior pilot. SA-05 owns actor intent interface with SA-08/06; SA-02 owns common resolver and Resolve timing; SA-04 finite cards; SA-10 selects an actual scenario and authors options; SA-13 validates hidden/public projections, legality, state deltas, deterministic replay and source versions; SA-14 challenges actor decisions. At kickoff prioritize one complete encounter slice against the locked common candidate: ordinary action, legal resource intervention, consequence, noncombat or retreat alternative, next actor decision based only on observable feedback. Use actual catalog fixtures, not generic diagnostic scores as game mechanics. Then test eligible adversary Resolve cancellation A/B/C separately, with positive/negative controls, and integrate actual finite World/Agency state. Include a reproducible trace and exact command for each executed run. Broader behavior and long-horizon learning P1, ordinary coherent encounter G1. Do not treat generation or policy probes as gameplay simulations.

## Existing executable encounter slice (2026-12-17)

At kickoff read [encounter-runner research pilot](../../research/mechanics/encounter-runner/README.md) and both protocols. Reuse rather than rewrite the executed bounded d20 scene and reciprocal stress fixtures after independently verifying candidate authority, Node reproduction and exact oracle. 12,000 scene histories and 18,000 contested action-pair histories are historical synthetic evidence, not gate acceptance. Initial scene saturated; stress exposed order/pool effects and frequent unresolved objectives in repeated-cancel variant. SA-02/12 verify resolver and ordinary active-defense comparison, SA-04 complete scoped card effects, SA-05/08/10/14 connect generated creatures and projected behavior in harder actual scenarios, SA-13 own complete event traces, state resume, negative fixtures and regression. Preserve original results; protocol changes need new versions. No claim of full card/creature integration, human validation or approval. Prioritize coherent G1 slice and physical materials over large uninformative parameter sweeps.

## Card effect contract implementation handoff (2026-12-17)

Load [card effect contract 0.2](../../research/mechanics/encounter-runner/CARD-README.md) and its executable tests. Reuse all 36 Agency and 72 World operation contracts after independent review; 809 checks/240 rejected transactions are actual deterministic sidecar evidence, not full scene integration. SA-04/02 coordinate common action lifecycle and typed effects; SA-05/07/10 establish actual causal eligibility; SA-13 verifies source, timing, projections, conservation, replay, finality and integration; SA-14 tests exploits; SA-11 derives physical references. Use authoritative scenario conditions and actual bounded effects, not untrusted caller claims. Replace diagnostic deck recycling with seeded shuffle. Complete narrow integrated slice first, then broader card coverage; preserve historical results. No new approval or human validation.

## Linked encounter pilot and economy experiments (2026-12-17)

At kickoff load [linked pilot 03](../../research/mechanics/encounter-runner/LINKED-README.md). Reuse actual card adapter and persistent section state; 1,800 synthetic trajectories/16,200 encounter opportunities across 18 cells are historical evidence, not accepted mechanics. SA-02/03/12 compare award criteria (including meaningful failure/learning vs successful objectives), costs, investment policies and resource scarcity using matched histories; do not confuse success feedback with good balance. SA-04/13 independently verify card engine integration, replay, actual reciprocal intervention, seeded recycling and all card windows. SA-05/08/10/14 connect curated generated adversaries and actor views, vary goals and order, preserve relationships and consequences. Run narrow coherent G1 slice before broad longitudinal research. No approved award amount, skill ceiling, complete deck coverage, independent verification or human validation implied.

## Experience and reward economy assignment (EEX-01)

Load [experience and reward economy requirements](requirements/experience-reward-economy.md) and [EEX-01 execution assignment](coordination/experience-economy-experiment-assignment.md). SA-03 accountable, SA-02 co-owns Resolve lifecycle, SA-12/13 independent analysis and verification, SA-14 adversarial incentives, SA-04 cards and SA-10 linked scenarios. Establish a coherent boundary evaluation and purchase contract for G1 where applicable, then compare success-only, consequential participation, learning, hybrid and flat diagnostic awards in a versioned linked runner. Include meaningful failure, quiet support, opportunity prerequisites and anti-farming tests; no new XP currency, automatic reset or per-action bookkeeping. Preserve existing pilot results. Longitudinal comparison P1; report actual runs, decisions, uncertainty and blockers, not merely documentation. No launch or final economy approval implied.

## Aspiration research and delegated monitoring (2026-12-17)

Load [character aspirations](requirements/character-aspirations.md), [AEX-01 assignment](coordination/aspiration-and-opportunity-experiment-assignment.md) and [delegation and monitoring register](coordination/delegation-and-monitoring-register.md). SA-10 accountable for optional grounded opportunities; SA-03 character fields, SA-06 causal faction/social access, SA-12/13 verification, SA-14 challenge, SA-15 human protocol. Keep aspirations optional and no additional currency. Broad opportunity generation P1. The lead owns MW-01–16 monitoring during actual execution; domain owners make bounded reversible choices within established authority, review each wave/handoff and record deferrals with reactivation triggers. Batch genuine nonurgent owner decisions; escalate critical authority/safety blockers promptly. Preserve G1 critical path and existing coordination rules. No launch or outside-run monitoring implied.

## Parallel institutional worldbuilding (IWX-01)

[Institutional worldbuilding assignment](coordination/institutional-worldbuilding-assignment.md) extends [Chicago institutional ecosystem](../setting/chicago-1927/institutional-ecosystem-001.md). SA-06 accountable, SA-09 historical context, SA-10 scenarios, SA-07/08 causal constraints and SA-13/14 review. Twelve proposed institutions and interconnected people, knowledge and opportunities exist; structural authoring checks only, no independent review or executed campaign simulation. Broader worldbuilding is nonblocking parallel/deferred work. Do not alter G1 scope, lock canon without authority, or assume prior research experiment histories occurred. Monitor through MW-06/09/10. No launch or outside-run monitoring implied.

## Subagent assignments

| Agent | Scope | Mandatory output |
|---|---|---|
| SA-01 Rules reconciliation | PT-001, source and owner decisions | Source authority map, contradiction matrix, migration list |
| SA-02 Core mechanics | PT-002–007 | Common action/Resolve specification, timing reference, exact examples, test interfaces |
| SA-03 Character systems | PT-008–015 | Character sheet, six pregens, rating reference, creation and progression candidate |
| SA-04 Card systems | PT-016–022 | Card definitions, interaction matrix, printable decks, finite-deck tests |
| SA-05 Encounters and injury | PT-023–030 | Exchange rules, combat, conditions, healing, pursuit, NPC profiles |
| SA-06 Investigation and social | PT-031–035 | Noncombat adjudication, clues, social, exploration, alternate solutions, faction persistence |
| SA-07 Magic | PT-036–041 | Player chapter, GM reference, procedures, research, starting access and integration fixtures |
| SA-08 Supernatural world | PT-042–044 | Scenario ecology profiles and canon review; defer unnecessary advanced cosmology |
| SA-09 Historical setting and possessions | PT-045–049 | Compact period starter references, access rules, historically reviewed scenario details |
| SA-10 Adventure assembly and campaign | PT-050–056 | Complete first adventure, onboarding, linked campaign outline, GM toolkit, record templates |
| SA-11 Player materials and packaging | PT-022, 052–053, 057, 062, 064 (support; lead owns assembly) | Versioned physical packet, cards, sheets, references, print/readability check |
| SA-12 Mathematical verification | PT-058, support PT-003, 006, 019, 030 | Independent probability oracle, reproducible simulation, sensitivity and exploit tests |
| SA-13 Integration QA | PT-059, 063–064 | Cross-system fixtures, regression suite, defect register, gate report |
| SA-14 Adversarial play | PT-060 | Synthetic adversarial scenario transcripts and reproducible defects; no claim of human results |
| SA-15 Usability and human-test preparation | PT-061–062, 065–066, 068 | Blind-GM instructions, human protocol, consent and data handling checks; actual sessions only when arranged |
| SA-16 Virtual parity | PT-067 | Separate repository gap report, optional application integration plan; physical gate independent of app |

Each requirement has one primary accountable owner in the register or assignment above; lead resolves overlap, assigns child tasks and designates an independent reviewer. Packaging and testing agents must not silently redefine rules to make their materials pass.

## Required development loop

1. Investigate: fetch applicable canon, compare requirements and earlier experiments. Record what already exists, unresolved contradictions and why work is needed.
2. Specify: describe behavior, boundary conditions, dependencies, examples, alternatives and measurable acceptance criteria; distinguish approved direction from candidate choices.
3. Implement: create usable rule text, examples, card data, sheets, scenario content or executable fixtures. Keep machine-readable data and printable material aligned.
4. Test: author unit and property tests where applicable. An independent validation agent derives expected results from requirements, not from the implementation's outputs; preserve seed, code, inputs, outputs and failed cases.
5. Challenge: adversarial reviewer tries alternative approaches, invalid states, unusual party compositions, resource exploits, interruptions, hidden-information leakage and ambiguous wording.
6. Revise: classify defect, fix owning source, update downstream references, run targeted and regression checks. Do not lower requirements or modify expected results merely to pass; explain any legitimate oracle correction.
7. Integrate: merge reviewed work, rerun cross-system tests, confirm source and packet versions. Record accepted, failed or deferred evidence. Repeat until gate met or a real blocker prevents further progress.

An agent must never mark its own high-impact mechanics accepted without cross-review. If independence is limited to different contexts of the same model, label that honestly. A simulated conversation, authored fixture or probability experiment is not evidence of human fun, comprehension or retention.

## Test matrix

- Ordinary certain, impossible, risky and opposed actions; skill transfer; failure and degree-of-success boundaries; d20 long chains, repeated Resolve spending and resource depletion.
- Cards: empty piles, overflow, reward qualification, active World vs Resonance/Legacy, timing collisions, contradictory facts, trade boundaries, eligible assistance and conservation.
- Combat: protection, withdrawal, surrender, injury limitations, stabilization, simultaneous intentions, group opponents, no forced battle.
- Investigation/social: essential clue access, missing witness, alternate evidence, honest vs deceptive negotiation, player refusal of hooks, no magic required.
- Magic: instruction without practice, practiced but missing access, correct and incorrect conditions, apparently identical observations from different causes, component saturation, collective resistance, attention, interrupted vs completed effects and nonmagical solutions.
- Equipment: assumed kit, access loss, possessions dropped/recovered/transferred, period limitations and signature possessions.
- Campaign: session end without section end, actual section end, carryover, advancement, injury recovery, relationships, obligations, knowledge transfer and character replacement.
- Party and player strategies: cautious investigator, optimizer, aggressive fighter, cooperative support, improvisational roleplayer, magic specialist, mundane specialist, risk-averse hoarder, rule literalist, quiet participant. Treat synthetic archetypes as defect-finding tools only.
- Stress test unexpected actions, skipped scenes, failure of expected solutions, retreat, split party and GM uncertainty. Do not force a predetermined story outcome.
- Usability: physical setup, first-time reader, card legibility, references, action timing, number of lookups, intervention clarity and GM preparation; actual human timing requires actual observation.

## Weekend execution phases

Phase A: reconcile sources and priority, freeze provisional common rules interface. Run SA-01/02 first; other agents may inventory and prepare content in parallel.
Phase B: develop interlocking rules and card/character/encounter/magic references. Start mathematical checks as soon as candidate mechanics are explicit.
Phase C: assemble selected reference adventure and packet; cross-check all examples, card IDs, difficulty scales, starting state, NPCs, rewards and advancement hooks.
Phase D: execute integration fixtures, independent math and adversarial walkthroughs. Fix defects at their governing source and regenerate affected materials. Repeat regression suite.
Phase E: produce a candidate release report and versioned downloadable/printable packet if gate met; otherwise produce honest partial package and blockers with exact next actions. Prepare facilitator and independent GM materials for human testing, not fictitious playtest results.
Phase F: after actual human sessions, collect authorized observations, triage, revise, and retest. Then extend to multi-section campaign and optional virtual parity. No assumption that these human sessions occur during the weekend.

## Proposed output layout (adapt to existing repository conventions)

- design/playtest/candidate/ : authoritative versioned rules and manifest, player and GM references, adventure, pregens, cards, printable packet sources.
- design/playtest/verification/ : fixture index, exact math and executable tests or links to existing research tests, results, synthetic walkthroughs, limitations, release report.
- design/playtest/coordination/ : requirements state, dependency graph, source and decision register, defect register, work assignments, handoffs.
- Human participant records: only authorized storage under applicable ethics and privacy constraints. Do not commit identifiable responses or private information to a repository merely to satisfy a documentation requirement. Inspect current project ethics decisions before collecting or exporting any data.

## Required release gates

G0 (interface): source map complete for relevant mechanics; d20 candidate distinguished from old baseline; all dependent agents use same version.
G1 (internal candidate): one playable scenario, six supplied pregens, two printable deck types, one d20 per player, sheets/references, player and GM text, no incompatible rules, P0 acceptance evidence linked or explicit scope exclusions that do not prevent a complete session; no ethical blocker or unresolved critical/high defect that prevents safe coherent play. Independent reviewers cross-check.
G2 (facilitated human test): actual consent and session, version recorded, real observations captured per protocol, no fabricated metrics. Existing provisional targets include ordinary player action under 30 seconds, monster action under 15 seconds, card reveal under 5 seconds, injury recording under 10 seconds; measure rather than assume.
G3 (blind GM): independent GM completes an actual session using packet without designer coaching; log deviations and blockers, revise and retest.
G4 (campaign beta): proposed minimum three linked sections tested, advancement and carryover verified with actual play, critical/high blocking issues resolved, ongoing risks disclosed. This is a proposed operational minimum, not a statistical claim of balance.
G5 (external release): separate owner decision; accessibility, ethics, privacy, packaging and applicable publication checks. Art/website polish does not block G1.

## Defects and decisions

Severity: critical = cannot complete session or invalid core state, serious ethical/privacy issue; high = major system unusable or substantial contradictory adjudication; medium = localized ambiguity or balance/usability concern; low = editorial or cosmetic. Define reproduction and affected versions. Record expected vs actual, root cause, fix, regression and independent review. Do not close on proposed fix alone.

Decision record: ID, question, governing source, alternatives, evidence, selected reversible candidate, rationale, consequences, status (approved / provisional / requires owner), owner if applicable, version and revisit trigger. Keep unresolved questions distinct from implementation defects.

## Completion report

Provide exact commit/branch and candidate identifier; requirements by state and priority; merged deliverables; tests executed with real outcomes and commands; known limitations and owner decisions; unresolved defects and blocked dependencies; readiness gate reached; how to print/setup and run; next work order. Say what was not done. Do not claim a future run or launch has occurred. The lead must keep working through unblocked items rather than stopping after documentation or the first experiment.
