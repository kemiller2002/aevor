# Aevor experimental methodology and decision framework

Created 2026-12-16. Proposed operational requirements for the December 19–20 development program; not approved new mechanics or executed experiments. Applies to all agents; SA-12 owns mathematical methods, SA-13 evidence and reproducibility, SA-14 synthetic play, SA-15 human-test methodology, lead prioritization and candidate decisions. Read master register, coordination protocol, detailed requirements, PX/GX profiles and integration matrix. Preserve previous experiments; supersede only through explicitly versioned tests.

## Methodological sources and scope

- Morris, T. P., White, I. R., & Crowther, M. J. (2019). Using simulation studies to evaluate statistical methods. Statistics in Medicine 38, 2074–2102. https://doi.org/10.1002/sim.8086 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC6492164/ . Adapt ADEMP (aims, data-generating mechanisms, estimands, methods, performance measures) to simulations of mechanics; report Monte Carlo error and limitations.
- NIST/SEMATECH e-Handbook of Statistical Methods, Choosing an experimental design. https://itl.nist.gov/div898/handbook/pri/section3/pri3.htm . Adapt blocking, randomization and factorial comparisons where interaction effects matter.
- Using Common Random Numbers and Control Variates in Multiple-Comparison Procedures (1991). Operations Research. https://doi.org/10.1287/opre.39.4.583 . Motivates paired stochastic comparisons with appropriate analysis, not a guarantee that common streams reduce variance in all Aevor models.
- Eldridge et al. (2016). CONSORT 2010 statement: extension to randomised pilot and feasibility trials. BMJ 355:i5239. https://doi.org/10.1136/bmj.i5239 . Borrow the distinction between feasibility and definitive effectiveness, prespecified progression criteria and transparent reporting. This is a clinical research guideline; Aevor is not a clinical trial and this document does not assert CONSORT compliance.

Sources are methodological references, not empirical evidence that a particular Aevor rule works. Current project research/ethics decisions govern actual participant collection.

## 1. Experimental requirements

| ID | Priority | Requirement | Acceptance evidence |
|---|---|---|---|
| EXM-001 | P0 | Every material proposed change has a question, intended behavior, governing constraints and falsifiable hypothesis. | Protocol exists before outcomes; rationale links PT/PX/GX IDs. |
| EXM-002 | P0 | Identify existing candidate control, competing variants and where feasible a simpler or no-extra-rule comparator; no variant violates approved direction without owner approval. | Exact variant diffs and immutable version recorded; historical frozen 2d6 remains separate. |
| EXM-003 | P0 | Predeclare input space, experimental unit, outcomes, metrics, acceptance boundaries, stopping rule and analysis. | Protocol committed before execution; later changes separately timestamped and labeled exploratory. |
| EXM-004 | P0 | Control scenario, relevant actor state, stakes, GM instructions, card/dice process and policy when comparing one rule. | Confound log and matching plan; deviations visible. |
| EXM-005 | P0 | Test interactions between rules rather than assume isolated effects transfer. | Targeted factorial or sensitivity comparisons for Resolve × difficulty, cards × Resolve, advancement × rewards, magic × World draws; report interactions. |
| EXM-006 | P0 | Use independent derivation of expected behavior and implementation tests; review actual code/artifacts. | Oracle provenance, boundary fixtures and independent reviewer; same-model limitation stated. |
| EXM-007 | P0 | Preserve reproducible versions, environment, commands, inputs, seeds, raw results and failures; no fabricated runs. | Fresh-context rerun matches deterministic outputs or declared stochastic tolerance. |
| EXM-008 | P0 | Use meaningful matched random streams where possible, separate event channels, independent replications and appropriate paired analysis. | Report pairing semantics, divergent events, Monte Carlo uncertainty and seed sensitivity. |
| EXM-009 | P0 | Distinguish deterministic invariants, model predictions, synthetic behaviors and actual human experience. | Every claim tagged evidence class; no synthetic fun, time, retention or satisfaction scores. |
| EXM-010 | P0 | Include extreme, negative and unforeseen states, missing information, low resources, alternate solutions and adversarial behavior. | Minimal counterexamples saved; all applicable IX fixtures mapped. |
| EXM-011 | P0 | Evaluate complexity and opportunity cost of new rules, not merely whether they can be made to work. | Comparative steps/lookups/state records; human time not inferred; complexity justified by benefit. |
| EXM-012 | P0 | Report distributions and conditional differences rather than only means; identify harmed or underserved profiles and conditions. | Metrics by relevant scenario/strategy/profile, tails, sample denominators and exceptions. |
| EXM-013 | P0 | Avoid selective reporting, changing thresholds after seeing outcomes and declaring winner on noisy or trivial differences. | Full planned results, negative cases, effect sizes, uncertainty and protocol deviations. |
| EXM-014 | P0 | Use explicit retain/revise/reject/defer criteria; distinguish candidate acceptance from owner approval and human validation. | Decision record, evidence, tradeoffs, unresolved risk and revisit trigger. |
| EXM-015 | P0 | Regression-test changed governing rules and dependent references, fixtures, cards, sheets and scenarios. | New candidate revision and dependency audit; no stale pass claims. |
| EXM-016 | P0 | Define realistic weekend time/compute budgets, prioritize blocking uncertainty and stop low-value proliferation. | Queue ranks dependencies and decision value; incomplete work explicitly reported. |
| EXM-017 | P0 | Keep a held-out confirmation set when practical; adversarial reviewers derive fresh cases after lock. | Distinct development and confirmation fixtures; any leak disclosed. |
| EXM-018 | P1 | Test changes across multiple sections, party mixes, GM styles and scenario types; avoid universal claims from one warehouse. | Longitudinal and transfer results with scope limits. |
| EXM-019 | P1 | Design actual human comparisons with appropriate authorization, consent, clustering, counterbalancing and learning/carryover controls. | Approved protocol and actual observations; no unauthorized collection or fake participants. |
| EXM-020 | P1 | Separate feasibility, preference, accessibility, actual return and effectiveness questions. | Predeclared human pilot progression criteria and separate outcomes; no definitive population inference from small pilots. |
| EXM-021 | P0 | Make uncertainty and failure actionable: exact blocker, owner, alternatives, next test and expected decision. | Queue and handoff contain next actions, not merely recommendations. |
| EXM-022 | P0 | Maintain traceability of experimental claims to artifact and exact governing version; do not count exploratory work as gate evidence automatically. | SA-13 evidence matrix and lead-reviewed disposition. |

All requirements open pending applicable evidence. P0 pertains to the methodology used for G0/G1, not a demand to complete all long-term research before playing.

## 2. Evidence ladder (not one interchangeable quality score)

| Level | Evidence | Can establish | Cannot establish |
|---|---|---|---|
| E0 | Source and editorial inspection | Stated requirements, contradictions, missing definitions | Runtime behavior, usability |
| E1 | Exact mathematics / deterministic oracle | Behavior under specified assumptions; mathematical probabilities | Model validity, enjoyment |
| E2 | Executed deterministic/property tests | Specified transitions, conserved state, boundaries | Full creative play or human preferences |
| E3 | Stochastic simulation | Distribution under modeled actors, policies and inputs | Real player choice distributions or feelings |
| E4 | Independent adjudication and synthetic walkthrough | Ambiguities, counterexamples, plausible strategy conflict, scenario feasibility under modeled behavior | Measured human times, comprehension, satisfaction |
| E5 | Actual physical/readability/setup check | Observed physical usability for checked materials/conditions | General population experience |
| E6 | Actual facilitated and blind human sessions | Observed participant experiences, misunderstandings, GM use, actual choices under sampled conditions | Representative preferences or causal conclusions without suitable design |
| E7 | Actual repeated campaign sessions and appropriate comparison | Observed continuity, repeat participation and longer-term tradeoffs in sampled groups | Universal retention or balance claims |

An E7 anecdote does not replace a failed conservation test; an E1 proof does not replace actual human experience. Evidence requirements depend on the claim. Record independently authored vs same-model isolated review, and whether data are actual or simulated.

## 3. Protocol before execution

Create one immutable protocol per comparison, containing:
- ID, revision, authors/reviewer, parent requirements, decision to inform, current candidate commit, exact variant manifests.
- Question, expected mechanism, alternative and null/no-material-benefit hypothesis; direction of expected effect and what would falsify it.
- Approved constraints and permissible experimental choices.
- Experimental unit (action, encounter, independent simulated history, adjudication case, table or campaign); population/input grid; scenario and actor initial states; known vs sealed facts; strategy policy and profile parameters.
- Control(s), variants, matching/randomization/blocking, manipulated and held-constant factors, possible confounds; exact random stream specification.
- Primary measure(s), secondary/exploratory measures, denominators, meaningful difference or equivalence margin, invariant failure conditions, precision/stopping rule, budget and missing-data handling.
- Evidence type, independent oracle and review, confirmation cases, artifact paths, analysis plan, reporting and decision criteria.
- For actual humans: appropriate authority, consent/withdrawal, access and retention rules, unit of assignment, feasible sample rationale, safety and accessibility, no identifiable data in general repository.

Protocol changes after examining results create a new revision with reason; retain old results and label new analysis exploratory unless confirmed independently. Do not backdate or fabricate preregistration. No requirement that every small editorial fix warrants a large experiment; deterministic regression suffices for simple equivalence.

## 4. Design and randomization

A. Isolated comparison: same fixed actor, objective, stakes, factual state and inputs, one varied rule. Use for timing, deterministic consequences and rule interpretation.

B. Matched stochastic comparison: model the same independently generated histories in each variant. Use event-keyed random channels for world/agency shuffles, primary dice, natural extensions, paid extensions, NPC choices and modeled player decisions. Same seed alone is insufficient when a variant consumes a different number of rolls. Key by replication, stable actor/action/event purpose and attempt index, not sequential global consumption. Derive deterministic stream keys via documented stable hash or RNG splitting; avoid language-process-randomized hashes. Shuffle finite deck per variant respecting actual state; do not force illegal matching after hands/discards diverge. If paths diverge, compare matched initial histories and declare loss of event-level matching, never inject nonexistent actions. Check marginal dice distribution and independence across replications, pairing effectiveness; if no defensible pairing, analyze independent runs.

C. Interaction study: select small crossed factors. For example natural threshold × target × capability; starting Resolve × spend cap × strategy; World reward rate × hand cap × card use policy; section awards × investment cost × stakes policy. Use full small factorial or justified screening design; label aliased effects and confirm important interactions. Do not run entire Cartesian product of all profile factors.

D. Adjudication study: independent readers receive only locked packet and fixture, not favored result or each other's output. Score feasibility, roll requirement, difficulty/conditions, legality/timing, semantic compatibility of effects and unresolved information. Compare pairwise and unanimous agreement, conditional denominators and unresolved rates. Use blinded additional review for narrative semantic equivalence. Agreement on incorrect outcomes or shared ambiguity does not count as successful adjudication. Adapt prior research/mechanics/adjudication/PROTOCOL.md without changing frozen 2d6 fixtures. Recalibrate difficulty agreement for d20; old numerical tolerance is not transferable by default.

E. Synthetic profile study: specify primary/secondary player and GM lenses, risk/resource/participation and experience axes, scenario and candidate. Preserve information boundaries: player never receives sealed GM facts in independent context; if environment cannot separate, document limitation and avoid claiming blind result. Use fixed-intent cases to isolate adjudication; open-ended trajectories to detect unanticipated behavior; avoid asserting that model-generated actions predict actual humans. Rotate character role, change one axis when feasible, retain disagreements.

F. Human pilot: actual small feasibility studies test setup, explanation, playable session, rule interpretation, participant acceptability and practical measures; not definitive proof one variant is more fun. Separate table/campaign from player/action as statistical unit; account for nested observations and shared GM influence. Do not treat many rolls from one table as independent participants. When comparing variants, prefer table-level allocation if contamination likely; counterbalance A/B order where suitable, use matched scenarios with different secrets, document learning, fatigue, order and carryover. Randomize if feasible and approved; otherwise transparently describe selection. No coercion, unauthorized data collection, or assumption of consent. SA-15 confirms current ethics before collection.

## 5. Simulation precision and analysis

Use exact enumeration/recurrence where tractable. For uncapped natural chains, use analytical tail bounds or explicit truncation tolerance; do not silently cap simulation and call it exact. Check probabilities sum to one, monotonicity under fixed strategy, edge cases and independent oracle. For Monte Carlo estimate precision by independent histories (not actions if correlated); for binary independent replications estimated SE sqrt(p(1-p)/n), report suitable interval including rare or zero-event cases (zero observed is not impossible). For paired contrasts use distribution of per-history differences and corresponding uncertainty. For continuous/quantile outcomes justify uncertainty method, tail sample adequacy and clustering. Record number of replications and effective units, timeouts, failed trials, excluded runs and reasons. Never discard adverse outcomes as outliers solely because undesirable.

Proposed engineering pilot: 2,000–10,000 independent histories per cell as affordable, expand to meet predeclared precision. For a binary proportion, 10,000 independent histories gives worst-case approximate 95% normal half-width 0.98 percentage points; this does not establish precision for paired effects, rare events, clustered outcomes or tail percentiles. Use target precision, not a fixed ritual sample size. For decisive comparisons predefine minimum meaningful difference and ensure precision is adequate, or report inconclusive. If using adaptive stopping, predeclare checkpoints and appropriate uncertainty procedure; otherwise fixed run size and no repeated significance peeking.

Report means, median, relevant quantiles (e.g., p90/p95), distribution, maximum observed with sample size, failures, confidence/uncertainty and conditional contrasts. Separate stochastic sampling error from structural uncertainty about behavior model. Use sensitivity scenarios for assumptions, not only additional simulations. Multiple comparisons: predeclare limited primary contrasts; label exploratory comparisons, adjust inference when claiming formal simultaneous effects, or avoid inferential claims. No single weighted score hides tradeoffs. Present per-profile and worst-case concerns with denominators; do not present synthetic lens frequencies as population weights.

## 6. Decision criteria

Hard constraints: no violation of approved direction, invalid resource/card ownership, hidden truth leak, illegal finality reversal, impossible action bypass, unresolved ethical blocker, or other material critical/high defect. An invariant violation rejects the current implementation for acceptance even if aggregate outcomes are attractive; distinguish repairable bug from irreparable design choice.

Compare viable variants across:
- integrity and causal consistency;
- meaningful choice, tension and outcome consequences (mechanical proxies only until human observation);
- role/profile coverage and cooperation;
- procedural/GM workload, reference complexity and accessibility;
- short- and long-horizon economy, strategy sensitivity and campaign continuity;
- compatibility with existing rules/materials and migration cost.

Retain candidate: hard invariants pass, evidence relevant to phase supports benefit or satisfactory baseline, no material regression, unresolved risks documented. Prefer simpler option if practically indistinguishable on measured relevant outcomes and no contrary evidence; do not infer equivalence from nonsignificance. Revise: fixable defect, unclear rule, exploitable interaction, excessive cost or material profile problem; rerun. Reject variant: conflicts with approved design or fails essential outcomes with no plausible bounded repair; retain negative results. Defer: insufficient evidence, uncertainty only resolvable by human or long-run tests, or nonblocking expansion; assign next test and review trigger. Inconclusive is a legitimate result, not failure to decide. Lead can choose a clearly labeled reversible candidate for G1 despite unresolved comparative preference if invariants and gate hold. Owner retains approval of changes to approved principles.

## 7. Reporting and revision

For each run save protocol revision, code/artifacts, commands, environment, raw outputs or authorized aggregate human evidence, result report, reviewer, deviations, limitations, defect/decision IDs, disposition and next test. Preserve prior variants. Use exact candidate manifest and dependency map. Reproduce important earlier experiments before relying on them; do not rerun obsolete tests indiscriminately. Run targeted regression then cross-system suite after fixes. Keep confirmation cases separate when practical and add every material defect as a regression fixture. Human records only in authorized storage per current ethics decisions.

At G1, report actual mathematical, integration and synthetic evidence, separate actual physical checks from render inspections, and explicitly list unresolved human-only questions. No claim of human enjoyment, market fit, retention or final balance before applicable observation. Lead links all adopted candidate decisions to evidence and owners, with revisit at human testing.
