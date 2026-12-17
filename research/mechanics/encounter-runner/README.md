# Integrated encounter runner: research pilot 0.1

2026-12-17. Executed bounded research prototype, not the final game engine, not G1 acceptance, not new approved mechanics. See PROTOCOL.md and STRESS-PROTOCOL.md. Uses dependency-free JavaScript for a research harness only; production F# direction unchanged. The existing adversary generator remains separate; the runner uses the source Warehouse That Remembered scene-3-inspired fixture rather than claiming to execute all 1,296 generated configurations.

## Reproduction

From the repository root with Node.js:

```sh
node research/mechanics/encounter-runner/runner.mjs --test
node research/mechanics/encounter-runner/runner.mjs --run 500
node research/mechanics/encounter-runner/runner.mjs --trace 1927
node research/mechanics/encounter-runner/stress.mjs
```

The pure functions were actually executed in the available V8 runtime; Node CLI/import wrappers were not separately executed. Stress used the same copied resolver logic (comments omitted) in V8; committed stress.mjs imports the shared resolver. Independent execution/review and cross-runtime equality remain open.

## Executed evidence

Pilot 01: 24 cells, 500 independent seeded histories within each cell, matched seeds across variants, 12,000 bounded histories. 11 targeted checks passed, plus per-transition conservation, nonnegative resource, cancellation cap and objective persistence assertions throughout the runs. 99,696 action resolutions, 163,076 d20 rolls, 6,192 Agency plays, 16,848 Agency reward draws, 4,928 applied World encounter modifiers, 11,064 enemy-to-PC cancellations, zero PC-to-enemy cancellations, 14,376 inert successful anchor executions and 4,696 serious injury events. These are event counts, not distinct characters or participants. No actual gameplay with people.

All compatible-anchor runs achieved all four safety objectives; all incompatible-anchor runs failed the anchor objective by construction while achieving the other three. This is saturation, not evidence of balanced difficulty or preference. With strategic courier and stakes-sensitive PC policy, compatible runs averaged PC remaining Resolve 21.168/20.064/20.048 and agreements 100%/96.2%/76.2% for A/B/C. These are conditional outcomes of the model and shared seed sample, not statistically independent comparisons of real play. Resource-policy effects were not observable in the initial sample. Ledger seizure rarely occurred (only 0.002 attempts/history in some cells); PC counter direction was unexercised in the scene distribution, although the fixed-die reciprocal check passed. Initial action order, resource abundance and early exit substantially constrain results.

Pilot 02: follow-up diagnostic stress fixture, 36 cells of 500 matched seed histories = 18,000 contested action-pair histories (not full warehouse encounters). Three resource pairs, two target values, two initiative orders, A/B/C. 5,019 player-to-courier and 4,816 courier-to-player cancellations; conservation and mutually exclusive outcome assertions passed. Equal two-point pools, target 25, PC-first: PC success A 100%, B 69%, C 25.4%; neither succeeds A 0%, B 11.8%, C 53.4%. Courier-first reverses much of the advantage (courier success 97.8%, 65.4%, 26.2%; neither 0%, 8.8%, 53.4%). The first actor often wins in A, while unlimited per-spend cancellation can consume both pools and stall the objective in C. B is promising as a bounded experimental comparison, not an adoption decision. Actual role ratings differ (+5/+3); this is not a pure symmetric-rate comparison. Both policies greedily cancel, cap of two paid attempts, no cards. An independent exact enumeration, selective counter policies and ordinary active-defense D remain outstanding.

## Coverage and known defects/limitations

- The deck identities are exact transcriptions (24 World, 36 Agency). Only five Agency effects implemented, and only seven authored World encounter modifier mappings. All World reward tags used with scenario-specific meaningful completed objectives. Most Agency cards remain held/unavailable; unsupported effects never played, not assumed to be genuine no-ops. 17,928 Resonance draws had unimplemented effects. Only one bounded observable Resonance effect is implemented; no Legacy, because section boundary is not modeled. No final card timing, effect, eligibility or balance validation. Full deck reshuffle/hand cap exercised in targeted test; no assumption that brief runs exercise all paths.
- Explicit player-first schedule, fixed targets, three-exchange horizon, automatic scripted player priorities, simplified courier decision policy, ordinary role access granted in fixture. Courier does not actually call the prior behavior-pilot policy, but uses a narrower authored immediate/strategic policy. Distinct opportunity rationale is fixture-level rather than a rich dynamic access model. No full social leverage, preparation, treatment, degree-of-success model, other NPC groups, or complex opposition; known-blocked action test is targeted, not encountered in bulk runs. Retreat is scoped to serious movement injury. Negotiation acceptance is a scripted offer policy, not a general automatic success rule.
- Trace records primary action rolls, spend and totals, select negotiation and Resonance events and final persistent state. It is not an exhaustive event-sourced log: helper card, rewards, all injury/draw transitions and initial shuffle need richer logging for complete independent replay. Final state preserves possessions, objectives, injuries, pools and decks but no multi-encounter continuation/resume implemented. No automatic award or replenishment.
- Hidden anchor condition is distinct from execution and manifestation, but full separately projected actor context and hidden/public evidence ledger not implemented. No measured GM workload, independent oracle, actual human evidence or production integration. Do not use results to assert G1, human fairness, final balance or complete card coverage.

## Card contract 0.2 follow-up

[Card effect contract](CARD-README.md) supplies executable operations for all 36 Agency and 72 World applications; 809 assertion checks and 240 rejected transactions passed in separate deterministic fixtures. This does not change the historical runner's five implemented Agency effects. Integrate the new sidecar with actual common action lifecycle, scenario authority, seeded deck shuffles and full trace before rerunning encounters. See CARD-README.md for known limitations and detailed assignments.

## Linked encounter pilot 03

[Linked encounter pilot](LINKED-README.md) integrates actual card engine operations into three sections of three scenes. 1,800 trajectories/16,200 encounter opportunities executed, with 5,400 session resumes, provisional award/investment and persistent state. Nine Agency effects observed; no player counters in bulk. See linked protocol and full results; prior pilots unchanged. Broader card/creature integration and independent review remain open.

## Agent next steps, ordered

1. SA-01/02 lock common candidate and independently verify exact d20/counter probabilities; compare with these code paths. Reconcile explicit temporary cap, target disclosure, timing, difficulty, consequence and optional counter rules. Add ordinary active-defense D only once defined.
2. SA-04/13 implement all remaining card effects or scope them out explicitly in a distinctly versioned playable deck candidate; validate complete timing, draw purpose, reward eligibility, finality and physical reference. Preserve the two-deck constraint. Add exhaustive event traces and replay; test hidden information projection and duplicate events.
3. SA-05/08/10/14 run harder scenario-specific fixtures with smaller and unequal Resolve budgets, distinct genuine opportunities, reversed order, richer intelligent opponents, differing actor goals, noncombat alternatives and changed access. Use generator and actual projected actor policy interface, not random eligibility. Run high-risk EN-15/16/18 plus cross-system IX and FS cases; report failures without modifying the oracle to pass.
4. SA-10/13 add state resume across scenes and actual section-boundary processing separately, campaign continuity and independent actors. Link nonlinear developmental profiles only after valid capability transitions and candidate semantics. No automatic power scaling or pool reset.
5. SA-11/15 prepare physical candidate and actual authorized facilitated tests. Lead accepts G1 only against full readiness criteria. All source revisions, protocols, results and traces retained.

Files: cards.json, runner.mjs, results-1927.json, trace-1927.json, stress.mjs, stress-results-1927.json. Existing research generators and earlier experiments preserved.
