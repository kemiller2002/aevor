# Detailed requirements: common mechanics and integration (PT-001–007)

Created 2026-12-16. Child requirements of playtest-readiness-register.md. Required for G0/G1; all open pending implementation and evidence. These requirements specify behavior and questions to resolve, not adopted numerical mechanics. SA-01/02 own specification; SA-12/13 derive independent checks; lead owns cross-system interfaces.

## PT-001 — Rules authority and baseline

| ID | Required behavior/deliverable | Acceptance check |
|---|---|---|
| PT-001.01 | Inventory applicable owner decisions, approved directions, draft rules, superseded proposals and frozen experiments. Record path, source commit, status, dependencies and conflicts. | Every candidate mechanic links to a governing source or explicit provisional decision. |
| PT-001.02 | Preserve frozen 2d6 0.1, its scenarios and numerical results. Create a distinctly versioned d20 candidate. | Old files and experimental identifiers unchanged; new packet has no unexplained 2d6, d6 initiative, old target bands or old card/Resolve rules. |
| PT-001.03 | Reconcile approved d20 direction, integrated-01, injury simplicity, two-deck architecture, trading, campaign-first and equipment decisions. | Conflict matrix covers dice, success margins, initiative, hand size, replenishment, injury modifiers, magic and advancement. |
| PT-001.04 | Record experimental choice, alternatives, rationale, evidence, impact, revisit trigger and owner approval status for each open numerical or procedural rule. | Reviewers can distinguish approved principle from test default without guessing. |
| PT-001.05 | Publish canonical candidate ID, dependency interface version and document manifest. | Every card, scenario, character sheet and test names same compatible candidate; automated link/ID check detects stale references. |

## PT-002 — Common action procedure

| ID | Required behavior/deliverable | Acceptance check |
|---|---|---|
| PT-002.01 | Player declares intended change, optionally method and constraints; routine professional technique is implicit. GM asks only material clarifying questions. | A player saying “I stabilize her” and a technically detailed equivalent receive same feasible approach given same character knowledge. |
| PT-002.02 | Distinguish certain, impossible, and meaningful uncertain actions. Certain execution may still produce an unknown fixed causal outcome. | Reading acquired legible ledger succeeds without roll; unpaired magical device cannot become paired by rolling well; correctly executed but incompatible hidden conditions can yield inert result. |
| PT-002.03 | Communicate character-recognizable stakes, risk and material alternatives before commitment. Do not reveal unknown facts merely to explain a target. | Player can decline/change approach before roll; GM can preserve hidden opposition or magical mechanism. |
| PT-002.04 | Preparation may enable feasibility, improve probability, expand scope, or mitigate consequences. Avoid double counting same preparation. | Acquired key permits ordinary entry; securing access to a device permits repair attempt; one advantage does not generate several bonuses without distinct causal reasons. |
| PT-002.05 | Use one primary resolution per meaningful uncertainty; supporting rolls only for distinct uncertain objectives. | Attack has no mandatory damage roll; treatment has no mandatory sequence of separate checks; routine ritual steps do not each demand a roll. |
| PT-002.06 | Define final outcome and changed circumstances; prohibit consequence-free retries for the same unchanged situation. | Failed attempt creates concrete changed situation, or a new attempt requires changed method, resources, opportunity or stakes. |
| PT-002.07 | Ordinary competence is independent of card draw, class label and technical player narration. | Empty hand/zero Resolve does not disable trained character's ordinary feasible work. |
| PT-002.08 | Provide readable player flow, GM procedure and worked mundane, social, medical, combat and magical examples. | All examples use same interface and deterministic outcomes with fixed dice. |

## PT-003 — D20 resolution

| ID | Required behavior/deliverable | Acceptance check |
|---|---|---|
| PT-003.01 | Every player needs one physical d20 only. One common numerical resolution for feasible uncertain actions. | No additional dice required for initiative, damage, magic, injuries or ordinary actions. |
| PT-003.02 | Define applicable capability rating, modifiers and exact order; apply capability and static modifiers once, not per additive roll. | Given fixed rolls and modifiers, manual and executable totals agree; adding a roll does not duplicate capability. |
| PT-003.03 | Define natural qualifying threshold (15+ existing prototype), raw die vs modified total, eligibility, successive extensions, stop rule and any experimental cap. | Boundary cases threshold−1, threshold, 20, successful initial roll, long chain and capped chain have explicit expected results. |
| PT-003.04 | Resolve-funded additional d20 contributes at least 10; define raw natural extension eligibility independently from contribution floor. | With existing candidate formula, paid raw 1 contributes 10, raw 10 contributes 10, raw 11 contributes 11; raw threshold triggers only if eligible. |
| PT-003.05 | Difficulties can exceed 20; define target scale and examples, including consequences of preparation and opposition. | Higher target never improves probability with identical policy; feasible extraordinary actions can succeed; impossible action cannot be bought. |
| PT-003.06 | Decide target disclosure versus hidden difficulty; make resource spending a meaningful informed decision while preserving character-unknown facts. | GM and player know what decision is required, without revealing hidden culprit or exact unseen mechanism. |
| PT-003.07 | Independently derive exact probability or bounded recurrence and compare seeded simulation across rating/target/threshold/Resolve grids. | Record expected probabilities, tolerance and tail bounds; account for truncation, ties, roll counts and policy. |
| PT-003.08 | Test monotonic capability, long tails, average and upper-percentile rolls, resource spend pressure, and automatic-success edge cases. | Report uncertainty and adverse outcomes; no universal guarantee of success for arbitrary feasible difficulties unless intentionally specified. |

## PT-004 — Degrees of success and consequences

| ID | Required behavior/deliverable | Acceptance check |
|---|---|---|
| PT-004.01 | Define candidate result categories and margins consistently with d20 scale; no importing old 2d6 margins without justification. | Every boundary total maps to exactly one defined outcome. |
| PT-004.02 | Separate objective achievement, quality/scope, cost and collateral consequence; failure need not grant a benefit. | Same numerical result can yield appropriately different feasible effects for rescue, investigation, negotiation and combat. |
| PT-004.03 | Strong/exceptional outcomes remain inside physical, magical and established fictional limits. | High roll cannot manufacture rare artifact, impossible movement, unknown knowledge or mind control. |
| PT-004.04 | Decide if an already successful roll may be extended or improved; specify when and at what cost. | No contradictory interaction between extension stop, degree-of-success bands and cards that improve effect. |
| PT-004.05 | Define when partial or costly success is available, when player consent is needed and how failure changes situation. | Player can reject optional cost without GM retroactively changing stated stakes; essential clue rules still hold. |
| PT-004.06 | Define relationship between action result and injury severity, not automatic numerical injury tier. | Minor action cannot cause implausible grievous effect by margin alone; clearly feasible decisive outcome need not pass arbitrary pressure track. |

## PT-005 — Timing and finality

| ID | Required behavior/deliverable | Acceptance check |
|---|---|---|
| PT-005.01 | Specify canonical timing windows: preparation/declaration, pre-roll, initial die, eligible reroll, natural chain, paid extension, post-roll intervention, provisional effect, consequence intervention, finality and reward. Resolve open ordering choices explicitly. | All cards map to named windows; timing chart matches examples and tests. |
| PT-005.02 | Specify reroll semantics: what is replaced, whether original chain/spend is invalidated, which result is kept and whether another reroll can occur. | Second Chance before extension works as specified; attempted reroll after disallowed window is rejected without resource loss. |
| PT-005.03 | Specify when other actor may intervene, priority, reaction cost, simultaneous effects and conflict resolution. | Two allies seek incompatible protection on one consequence; outcome is deterministic or explicitly adjudicated, no double application. |
| PT-005.04 | Define finality; once facts established, no ordinary card/Resolve undo. | Protection before injury finalizes can work; same play after injury becomes established is rejected or treated as different feasible treatment action. |
| PT-005.05 | Define handling of illegal or ineligible action/card/Resolve attempts, cancellation and interruption without accidental consumption. | Illegal play does not silently discard card or spend Resolve; interrupted legitimate operation follows explicit rule. |
| PT-005.06 | Define reward timing and whether rewarded card can affect triggering action. Prevent recursive reward loops. | Rewarded draw cannot reopen finalized action or repeatedly trigger itself. |

## PT-006 — Resolve and section economy

| ID | Required behavior/deliverable | Acceptance check |
|---|---|---|
| PT-006.01 | Candidate starting pool, spend window, allowed repeat spending, affordability, exhaustion and any cap are explicit. | Zero balance cannot spend; each paid extension deducts exactly once; no negative balance. |
| PT-006.02 | Spending now competes with investing in long-term development; no parallel universal advancement currency or automatic encounter refill. | Character retains unspent Resolve into next encounter/session; expenditures are not refunded at end of encounter. |
| PT-006.03 | Define narrative section boundary independent of session break; boundary and award criteria are known to GM/player. | Mid-section session ends and restarts without award; completed section triggers exactly one documented award evaluation. |
| PT-006.04 | Specify provisional award amount/criteria and exceptional immediate awards if permitted, then permanent advancement/retention order. | Early human test may defer purchases only if declared; linked campaign test exercises actual award, retention and purchase. |
| PT-006.05 | Advancement uses evidence and prerequisites; spent Resolve never erases experience, facts, skills already learned or possessions. | Character who spends all Resolve rescuing ally still remembers events and retains existing competence. |
| PT-006.06 | Define which adversaries may possess Resolve and compact group/individual accounting; same fundamentals without symmetric bookkeeping. | Ordinary opponent no pool; eligible named adversary spends and exhausts its stated pool; GM cannot invent replenishment mid-action. |
| PT-006.07 | Compare hoarding, greedy spending, stakes-aware spending and advancement policies; model finite encounters and multi-section feedback loops. | Report success, cost, spend distribution, advancement, depletion, contribution, and whether one strategy dominates under assumptions. |
| PT-006.08 | No repeated award from trivial or unchanged action; no uncontrolled loop involving card rewards, spends and advancement. | Adversarial loops terminate or yield no meaningful reward; no unbounded resource creation from cycling actions. |

## PT-007 — Cooperation and opposition

| ID | Required behavior/deliverable | Acceptance check |
|---|---|---|
| PT-007.01 | Distinguish assistance enabling a task, improving probability, mitigating consequence and performing independent task. | Holding equipment steady can enable repair; treating witness while another negotiates is distinct action, not duplicate roll. |
| PT-007.02 | Specify eligibility, action cost, timing and multiple helpers; avoid duplicate bonuses from same causal contribution. | Five players cannot all claim identical assistance merely to farm rewards or guarantee success. |
| PT-007.03 | Specify group task and opposition model including static difficulty vs active response, competing objectives, mutual success/failure and ties. | Pursuit, negotiation and physical struggle resolve coherently without two incompatible final facts. |
| PT-007.04 | Support meaningful contribution from different competencies, including nonmagical characters in magical situations. | Investigator, mechanic and ordinary protector each have feasible distinct routes in occult scenario. |
| PT-007.05 | Distinguish support by card, physical intervention, and transfer of card ownership. | Eligible ally card can be played during encounter; actual trade cannot occur mid-section. |
| PT-007.06 | Define split party and parallel action coordination, communication limits and order without creating excessive GM bookkeeping. | Two locations progressing independently do not share inaccessible information or create double turns for same actor. |

## Common interface contract (G0)

Publish a concise rule contract with terminology and candidate values before downstream finalization. The following are semantic fields, not a mandate to expose technical state to players or create extra counters:

- Action: actor, objective, optional method/constraints, capability, access/prerequisites, known and actual circumstances, opposition, feasible scope, stakes, uncertainty classification.
- Resolution: target or explicit automatic/blocked/inert mode, modifiers, natural dice, paid rolls, intervention windows, provisional result, final effect, costs and established facts.
- Encounter/exchange: scope, eligible participants, action availability/order, active World card, meaningful reward qualification, closure reason.
- Actor: capabilities, access, conditions, current Resolve, Agency hand/eligibility and history; GM-only facts separated from public state.
- Card event: deck type, draw purpose, card ID, timing, eligibility, target, effect, destination and reward reason.
- Section: start/end criteria, award/advancement/trading windows, persistent records and version.
- Consequence: affected actor/world fact, scope, severity and relevant limitations, whether provisional or established, recovery/countermeasure conditions.

For each field document author, visibility, transition, allowed modification and test examples. Use one shared glossary. No extra bookkeeping unless a demonstrated problem justifies it. Human-facing rules must be readable without the technical schema.

## Evidence requirement

Each child ID must link to a candidate artifact, at least one acceptance fixture with expected and actual result, an independent reviewer or declared independence limitation, and version. Numerical defaults remain provisional. No human timing, enjoyment or balance claims from synthetic fixtures.
