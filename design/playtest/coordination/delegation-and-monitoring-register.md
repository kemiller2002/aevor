# Lead delegation, deferred research and monitoring register

2026-12-17. Owner asks to push off work that agents can handle and have agents monitor it. This supplements, not supersedes, agent-coordination-protocol.md and autonomous-playtest-agent-program.md. The lead owns the register and review cadence during actual execution. This is a durable assignment, not an assertion that agents are currently running, that monitoring has begun, or that any external automation was created.

## Delegated authority

Within approved direction, let domain owners and lead make reversible implementation choices, temporary numerical values, experimental settings, test selection/scale, example content within verified canon, defect repairs, ordinary editorial/UI changes and scope decisions. Record rationale, evidence, alternatives, impact, risk, revisit trigger, reviewer and actual status. No owner question merely for a missing provisional value. A proposed default is not final approval. Independent QA may reopen any candidate. Use small scoped changes and actual regression evidence; do not broaden public releases or permissions.

Escalate only when an actual owner decision is required: change approved mechanics or canon, material design tradeoff not resolved by bounded experiments, irreversible transformation policy for players, ethics/privacy/consent and external release, incompatible approved directions, or genuinely necessary authority/access. Present decision-ready options, recommendation and evidence, impact of no decision, bounded reversible fallback if possible and independent work that can proceed. Batch nonurgent owner questions; safety/authorization or a critical blocker must not wait for batch. Never infer approval from silence.

## Workstreams and watch conditions

| ID | Accountable owner | Delegated work | Monitor and intervene when | Scope |
|---|---|---|---|---|
| MW-01 | SA-01 | Source reconciliation and version manifest | Conflicting approved decisions, stale rules, historical prototype imported | G0/G1 |
| MW-02 | SA-02 | Unified action lifecycle, d20, Resolve, opposed variants | Illegal spend, unbounded loop, feasibility bypass, saturation, excessive order advantage | G0/G1, broad sweeps P1 |
| MW-03 | SA-03 | Character creation, advancement, EEX-01 | Unsupported purchase, reward farming, persistent role exclusion, runaway success feedback | G1 contract, longitudinal P1 |
| MW-04 | SA-04 | Card engine integration, timing, finite decks and rewards | Duplicate ownership, stale authorization, retroactive effects, high dead-card rate, missing actual causal eligibility | G1 scoped effects, expanded coverage P1 |
| MW-05 | SA-05 | Creature construction, intelligence, encounters, calibration | Impossible actor action, implicit scaling, omniscience, unused counter direction, scripted saturation | G1 curated encounters, broad generator P1 |
| MW-06 | SA-06 | Social, investigation, factions and emergent interaction | Forced clues or outcome, universal reputation, unsupported offscreen access | G1 noncombat, faction generator P1 |
| MW-07 | SA-07 | Magic procedures and actual causal conditions | Correct roll falsely implies manifestation, missing prerequisite, attention without reach, secret leak | G1 selected magic |
| MW-08 | SA-08 | Ecology, cosmology, nonlinear pathways DPX-01 | Contradictory canon, invalid transformation, capability duplication, single dominant path, ordinary skill ceiling | G1 relevant bounded profiles, P1/P2 breadth |
| MW-09 | SA-09 | Historical verification, possessions, economy | Anachronism, missing provenance, unsupported prices/access, inventory burden | G1 essential setting, broad catalog P1/P2 |
| MW-10 | SA-10 | Scenario, aspirations AEX-01, linked campaign and opportunity design | Forced hook, unplayable bottleneck, stale state, missed refusal branch, invalid ambition/faction opportunity | G1 coherent adventure, broad emergence P1 |
| MW-11 | SA-11 | Candidate packaging, card/character/GM references | Mismatched version, missing inventory, inaccessible material, unusable layout | G1 |
| MW-12 | SA-12 | Exact oracle, simulation design, independent quantitative analysis | Model/oracle mismatch, biased comparison, invalid inference, low-information sweep, missing negative results | G1 critical, extended P1 |
| MW-13 | SA-13 | Integration QA, evidence, replay, regression and gate recommendation | Broken conservation, secret leakage, failed required invariant, stale evidence, missing reviewer | G1 |
| MW-14 | SA-14 | Adversarial strategies, failure library, held-out cases | Farming, forced plots, irreversible exploit, unsupported GM rescue, zero-resource lockout | G1 critical, expanded P1 |
| MW-15 | SA-15 | Actual human/physical protocol, usability and experience | Consent/access issue, unmeasured human claims, missing materials, unclear procedure | G1 preparation, G2+ actual observations |
| MW-16 | SA-16 | Virtual parity and optional digital tooling | Duplicate events, incompatible versions, privacy or state leak, digital-only physical dependency | P1 unless expressly in scope |

No new agent required. Each workstream keeps one accountable owner and follows existing shared-path and interface rules. Preserve detailed individual assignment IDs in the authoritative queue; this table monitors workstreams, not a replacement for task-level status.

## Explicit deferrals

After the narrow G1 candidate, agents may handle (a) broad creature and bestiary generation, advanced transformation graphs and long histories; (b) exhaustive 1,296-configuration encounter integration and richer behavior; (c) longitudinal reward/cost/campaign studies and advanced progression; (d) faction and emergent opportunity generation, aspirations beyond optional notes, economic breadth and adventure authoring tools; (e) broader setting coverage, optional app parity, usability polish and publication expansion. Defer only the breadth, not the minimum coherent rule, printable material, causal scenario or required safety/quality check. If G1 depends on one deferred mechanism, pull in the smallest necessary slice. Do not use deferral to hide material failures. No external beta/public release without appropriate authority. Actual human/physical tests require actual people/materials, not AI substitutes.

## Monitoring cadence and triggers

At kickoff record actual tools/agent capacity, main commit, candidate version, queue snapshot and critical path. At each assignment handoff, shared-interface change, failed test, or gate review, update evidence and dependency status. During active runs lead reviews at least once per execution wave and before stopping or merging; if continuous execution unavailable, checkpoint each resumed work pass. This is event-based agent cadence, not a promise of background monitoring outside active agent execution.

Maintain a machine-readable or compact Markdown queue with fields: assignment ID, owner, reviewer, requirement links, priority, status (ready/running/blocked/review/accepted/deferred), dependency, source commit, candidate version, actual test/evidence, last checked, next action, blocker/decision, risk, retest trigger. No automatic percent complete from file counts. A deferred entry has owner, specific reason, prerequisite, reactivation trigger and next test; never silently disappear. Escalate critical/high defects, invalid state, consent/privacy breach, contradiction with approved source, missing G1-critical dependency, failed independent oracle or material evidence mismatch. Stop affected path, preserve facts, reroute unaffected work. Record saturation, insufficient coverage, monotonicity failures, low-resource exclusion, duplicated rewards, counter lockouts and GM burden proxies; investigate with bounded comparisons rather than blindly optimizing success. Set quantitative thresholds per protocol before execution, not arbitrary universal cutoffs. Human satisfaction and fairness require actual human evidence.

## Lead report

One concise handoff report per wave/gate or stopping point: actual candidate/commit; what ran and did not; G0/G1 status and blocked requirements; material findings and defects; decisions made within authority and rationale; reviewed evidence and independence limitations; deferred queue/reactivation triggers; owner decisions genuinely needed; next executable work. Keep links to full artifacts rather than flooding owner with raw output. If nothing needs owner input, say so and proceed within active run. No fabricated tests, agents, scheduling, monitoring or acceptance. No need for owner to approve each local change. 
