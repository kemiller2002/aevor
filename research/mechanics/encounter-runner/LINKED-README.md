# Linked encounter pilot 03 — executed results and limitations

2026-12-17. See LINKED-PROTOCOL.md. Research-only; provisional rules, no G1 acceptance. Prior isolated runner and card contract preserved. The new linked runner directly uses the pinned card-engine exports rather than copying card effect arithmetic. Its common dice lifecycle is a new bounded adapter, not yet a unified production resolver across all pilots.

## Reproduction

From repository root: `node research/mechanics/encounter-runner/linked-runner.mjs`; trace: `node research/mechanics/encounter-runner/linked-runner.mjs --trace 1927`. Actual V8 execution used the fetched, pinned card-engine source with its Node imports/CLI wrapper removed, and directly executed linked runner functions. Node module wrapper and independent verification remain unexecuted. See linked-results-1927.json and linked-trace-1927.json.

## Actual results

18 cells, 100 matched seed histories per cell (1927–2026), 1,800 trajectories, 5,400 sections, 16,200 encounter opportunities, 17,400 rolled primary action resolutions, 63 blocked recovery opportunities, 25,054 d20 rolls, 5,400 serialized session resumes, 1,293 Agency plays, 5,419 Agency rewards, 1,029 World modifiers, 83 compatible Legacy development records, 1,106 serious injury events, 32 minor injury events, 377 treatments, 4,137 party records, 952 rival records, 311 unclaimed. 6,840 PC paid attempts, 680 NPC paid attempts, 1,085 NPC counters, zero PC counters in sampled runs. 10,851 Resolve awarded; 6,168 invested in 2,056 +1 upgrades. All section-level resource equations, card conservation, prior record persistence and outcome partition checks passed; exact replay of selected traced run passed. Counts are modeled events, not distinct people or independent samples across matched cells.

| Starting pool per PC | Policy | A mean records /3 | B mean records /3 | B ending party Resolve | B mean upgrades |
|---:|---|---:|---:|---:|---:|
|1|greedy|2.72|1.31|4.68|0|
|1|stakes|2.58|1.59|4.62|0|
|1|reserve|1.04|0.94|5.97|0|
|3|greedy|3.00|2.71|7.90|0.76|
|3|stakes|2.99|2.42|7.81|0.72|
|3|reserve|2.48|1.53|9.01|0.58|
|5|greedy|3.00|2.84|8.56|2.65|
|5|stakes|3.00|2.69|8.58|2.55|
|5|reserve|2.36|2.17|10.33|2.00|

A = no direct cancellation; B = one cancellation per primary action. At 1 Resolve with B, stakes-sensitive had higher mean records than greedy, but lower all-three success (14% vs 18%); do not equate mean benefit with dominance. At 3 Resolve with B, greedy achieved more records and slightly more advancement than reserve or stakes. This reflects the authored benefits of preparation and success-dependent awards, not a universal optimal policy. Awarding Resolve for success may create a reinforcing loop: success brings awards and future ability to succeed, while failures may reduce both immediate resources and future opportunities. Next experiment compare meaningful participation/learning awards including consequential failure against success-based awards, vary costs/award cadence, and test low-budget recovery without artificial rescue. No new rules adopted.

## Limits and deviations

- Nine scenes in one authored fictional fixture family, three core PC roles, one courier, two cancellation variants, fixed authored order. No broad 1,296-case generator integration, advanced creature histories or freeform GM decisions. A saturates at 3/5 starting pools for some policies; B creates stronger resource pressure but can be very punishing at 1. No general difficulty recommendation.
- Linked card resolver executes actual 0.2 operations. Nine distinct Agency IDs observed (A1,A2,A5,A7,A8,A20,A26,A31,A35); A3 supported by conditional code but not drawn/eligible and played in observed bulk runs. Twenty-seven Agency identities not exercised in linked runs; all 36 have separate contract tests. No all-card coverage claim. 10,790 held unsupported identities at final states counted across runs (unsupported by the selected scene code, not by contract). No actual reshuffles triggered in bulk; adapter exists but needs targeted test. Legacy W11 is a bounded relationship note, not autonomous faction activity. Other Legacy outcomes ineligible in this scope; no Resonance in mundane scenario, no trade in linked bulk run. Prior card engine's narrow timing, trusted scenario authorization and incomplete semantic verification remain applicable.
- No PC counters in bulk despite symmetric branch: failed recovery often injures holder and exhausts courier budget before return action. Prior reciprocal stress test exercised both directions; need actual linked fixture where capable PC contests funded rival. Do not claim symmetry verified by these runs alone. No variant C or ordinary active defense D in this pilot.
- Provisional section award of 1 per successful meaningful contributor, price 3, retain 2 after purchase, +7 short-run rating cap, treatment restores movement after authored interval; these are experimental settings, not approved rules. No general aptitude ceiling. No time-driven recovery, no automatic pool reset. Witness/route benefits apply to same section; stored history persists but future faction effects not simulated beyond note. Record ownership remains party/courier/unclaimed; no general possession transfer model. No human play, accessibility, measured GM burden, independent review or actual 1927 historical site claims.
- Trace includes card events, dice, cancellations, final actions, section awards/investments and session resumes plus final state; not a complete event-sourced log or proof of information-boundary security. Section facts and card payloads authored, not autonomous world simulation. Separate actor-view projection, full common resolver unification and independent oracle outstanding.

## Next work

SA-02/03/12 compare resource economy and award alternatives with same matched seeds, opportunity/learning-based awards including failure, optional advancement policy and varying prices. SA-04/13 verify actual card adapter, remaining eligible cards, empty decks, seeded recycling, all intervention windows, authorization, event replay and privacy. SA-05/08/10/14 attach curated generated opponents, actual opposition/withdrawal and harder linked situations; vary parties and goals, actual reciprocal cancellation, consequences and faction activity. SA-10/13 add meaningful offscreen actor actions and persistent relationships beyond same-section advantages. Preserve original protocols and results; new comparison version for changes. SA-15 actual human tests only when arranged and authorized. G1 remains open.
