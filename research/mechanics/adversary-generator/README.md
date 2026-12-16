# Aevor adversary and encounter fixture generator 0.1

Created 2026-12-16. Research-only executable prototype. This tool produces reproducible synthetic inputs for creature construction, adjudication and encounter experiments; it is not a complete combat engine, GM application, finalized stat system, historical verification or canon. It does not replace the existing F# product stack or introduce a production dependency. Source implementation uses a dependency-free JavaScript research harness because its pure functions could be executed in the available V8 tool runtime. Port to F# if integrating into Aevor Virtual; maintain a common fixture format and deterministic replay across implementations.

## Repository contents

- catalog.json: all 35 source profiles and 18 curated encounter families, 30 condition-bound action modules and four additional phenomenon descriptors. Retains source markdown blob provenance.
- generate.mjs: deterministic generator, catalog and case validators, event-keyed d20 tape function, self-tests and Node CLI.
- results-1927.json: actual generator-validation summary for seed 1927; not encounter results.

## Reproduction

From repository root, with Node.js installed (no npm dependencies):

```sh
node research/mechanics/adversary-generator/generate.mjs --test
node research/mechanics/adversary-generator/generate.mjs --generate 1927 > adversary-fixtures-1927.jsonl
node research/mechanics/adversary-generator/generate.mjs --sample EN-05 1927
```

The underlying functions were executed directly in a JavaScript V8 tool runtime, then serialized into the committed module. The Node command-line wrapper was not separately executed in this session; the commands above are intended reproduction commands, not a claim that the Node shell was run. Independent review and cross-runtime reproduction remain open.

## Design

Each family is curated from existing CR/EN IDs, not randomly mixed without explanation. The generator takes the Cartesian product of 18 encounter families, party sizes 3/4/5/6, three actual/known condition modes, three adversary budget modes, and two action competency modes: 1,296 configurations per seed, 72 per family. Each of the 72 family/party-size blocks matches party composition and event seed across 18 factor variants. Changing the root seed varies role assignment, motivational lenses, risk ordering, focus condition and event streams without changing the factorial structure.

Condition modes: intact encoded conditions, one disrupted condition with known absence, one disrupted condition with hidden absence. If no creature module/phenomenon is modeled, the disruption targets ordinary site route access. Intact does not imply every actual prerequisite of every action is satisfied: unmodeled circumstances, access and scope must be adjudicated. The conditional gate is explicitly labeled "not blocked by encoded conditions", not "guaranteed feasible." Hidden conditions remain in GM-only record; player brief contains only confirmed conditions and objective/context. A single full JSONL file is GM/research-only; do not distribute it to player agents. Construct separate player inputs from party record and playerBrief only, with observable cues adjudicated by GM.

Budget modes: zero-control, baseline catalog, high=5 for originally eligible actors. Nonagent, unknown and instinctive actors in this catalog remain zero; eligibility is distinct from remaining budget. Group/institution/distributed profiles use one scoped pool and do not duplicate member pools. Agency cards are explicitly absent for these NPC profiles pending a separate eligibility decision. Player Resolve=5 and provisional competencies=5 are diagnostic defaults, not final character sheets. Competency mode specialist raises only the first existing action by one band (+0/+2/+5/+8), capped at +8; it does not create new abilities or remove causal gates. Some already +8 actions do not change; do not treat those cells as independent evidence of a competency effect.

Every configuration includes three opposing-Resolve candidate variants A/B/C for subsequent paired testing, experimental target probes 12/18/25, and reproducible event-keyed random streams. The generator does not choose whether a given opponent can legally counter; actual direct causal interference must be established first. It does not execute either dice resolution or card draws. Dice tape example is a short demonstration; use eventDice with distinct stable actor, channel and event identifiers for actual test runs. Do not share the same event key across different occurrences. Full shuffle/finite deck and independent replications must be supplied by the integrated runner. Pairing across diverging trajectories follows experimental methodology, not blind reuse of unrelated rolls.

## Actual execution results

Seed 1927: 1,296 generated cases across 35 profiles and 18 families. All 1,296 case validations passed; 2,539 check invocations completed, including matching checks, coverage checks, deterministic replay, invalid-input rejection and deliberately injected negative pool/GM leakage cases. These are aggregate check invocations, not 2,539 independent playtests. 636 cases had at least one action blocked by an encoded condition; 720 had at least one positive adversary Resolve pool, 576 had none; 432 had hidden disruption; 288 lacked an occult specialist. Results are conditional on this curated generator, not estimates of real player/monster distributions. No full encounter, human session or integrated Resolve cancellation experiment was executed.

## Antagonist behavior pilot

Run `node research/mechanics/adversary-generator/behavior-pilot.mjs` to reproduce the bounded decision probes. [behavior-results.json](behavior-results.json) records the actual V8 run: 35 profiles, 889 decision probes and 5,703 passed check invocations; 29 feedback-driven decision changes. Seven policy lenses compare immediate needs, adaptation, experience, strategy, coordination, patience and nonagent patterns. The policy consumes a projected actor view, proposes an intent and conditional spend request, and never resolves an action, spends a point or reads sealed truth. These are hand-authored diagnostic options and synthetic scores; not calibrated creature behavior, complete feasibility, actual action outcomes or independent playtests. Generic options must be replaced with scenario-specific authored opportunities and actual access before runner integration. The Node wrapper and independent verification remain outstanding. See design/playtest/requirements/antagonist-intelligence.md.

## Remaining work

1. Independent review of catalog causal gates, including manifestation and environmental effects not fully encoded; extend per-action access, actual conditions, persistence and evidence without guessing canon. Correct any conflict against approved source.
2. Lock common d20 interface, degree/outcome rules, injury, opposition and timing; replace illustrative PC/NPC ratings with the chosen candidate. Populate actual scenario actor knowledge, access, position, stakes, resources, objectives and valid intervention opportunities. No numeric encounter difficulty is inferred solely from the threat profile.
3. Implement encounter runner using the existing rules, with finite World/Agency deck state, primary intents, conditional effects, event-keyed random streams, actual counter eligibility and outcome consequences. Initially run targeted EN-15/16/18 opposing Resolve fixtures A/B/C (and ordinary active-defense D once defined), then cover all encounter families. Record legitimate fictional failures and actual mechanical defects separately.
4. Add mixed player/GM profile configurations, more varied character capabilities, actual faction behavior, longitudinal persistence and scenario-specific countermeasures. Do not expand unsupported canonical mechanisms merely for combinatorial coverage.
5. Implement compact print rendering, structured schema validation, broader generator module composition and independent tests. No production app dependency; F# implementation if incorporated into application.
6. Perform real physical/human validation only when arranged and authorized. All generated cases remain NOT RUN for gameplay until actual execution and independent review.

See design/playtest/requirements/adversary-construction.md, adversary-example-library.md, opposing-resolve.md, experimental-methodology.md and master register. SA-05/08 own creature semantics, SA-03 shared attributes, SA-02 counterplay, SA-12 independent analysis, SA-13 validation, SA-14 synthetic encounter behavior and SA-10 scenario authoring. Lead accepts scope and exact candidate.
