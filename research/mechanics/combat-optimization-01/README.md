# Combat optimization 01 • Who should defend?

Exploratory stress test against Warehouse W1.2d, commit 6ed626551e72df80bb1fb085ee0ae9255513f895. Run node test.mjs from this directory. Compare stdout with results.txt. Uses guide.txt pp. 2–3 and 6, characters.html, cards.json and handoff/contract.md under design/playtest/candidate. No candidate edits. This evaluates W1 replacement defenses, not the opposed-roll or mass-combat prototypes.

## Decision

Keep specialties and teamwork for now. The most reproducible strategy is sharing exposure across fresh Resolve pools. Trial one paid die on replacement defense only against the two-commitment control. Do not extend that limit to counterable actions without testing automatic denial. Preserve the paid floor. Check small parties and exhausted characters. A low chance of stopping six consecutive threats does not alone imply a bad game.

## Model

Full enumeration of weighted d20 branches with memoization and floating point arithmetic. Natural extensions on 15+ while short, then spend while short, paid minimum 10. Stop on success. Margin five is a strong result. Nine probability anchors, terminal mass checks, helper monotonicity and four independent product checks for simultaneous defenses. A cap of one and budget zero are stress conditions. Counter checks are separate from defense. Free rolls are accepted except the explicit margin comparison. No human behavior, mortality rates, player preferences or table timing measured.

A Courier-like force makes six distinct, ordered attempts to seize a ledger within reach. Everyone can see and legally intercept. Each replacement rolls instead of the attacker. Up to one different helper per defense committed before the roll with distinct plausible means, no stacking or nested interrupt. No-help column is the robust control when advance help is unavailable. Action availability refreshes each exchange. No Resolve refresh. Same position throughout, no skills beyond the sheets. Protector +5 physical defense, others +2 for ordinary feasible interventions. Damage, competing tasks, retreat, cards, World bonuses, surprise, geometry and consequential margins excluded from the team calculation. Failure ends the perfect-defense streak. Success means defending the ledger only. This is a worst-case stress fixture for defensive optimization.

Team search chooses among eligible defenders and unused helpers using visible remaining pools before dice. It maximizes all six stops with spending whenever needed. No clairvoyance. Extra resource use after failure cannot affect the chosen objective. Solo means the Protector alone covers six successive attacks. Ordinary is a capability control. Stack is a counterfactual six specialists, unavailable in W1. Cases with 6 threats in one exchange leave no actions for a rescue. At 18 even the lowest +2 total with two paid dice reaches 23. With six players mean total cost is 4.9025 points across the group. At 25 an ordinary defender with credible help needs 20 on dice, within the guaranteed 21 floor. Even three players facing two threats per exchange can almost always hold at 18 with help. No claim that players will actually face six attacks here.

## Card pressure

Conditional on the GM establishing a known exploitable weakness, A03 gives the lead +7. A31 spends an ally action and replaces the usual help reduction with +5. W19 adds +3 once. This gives an ordinary +2 lead +17 total. A raw 1 meets 18. A genuine physical defense specialist instead totals +20 before dice. No blanket +5 to attacks. No action becomes possible without its requirements. The calculated first-deal chance assumes two uniformly dealt cards each from 36 and one independent World reveal from 24, fixed lead, five eligible helpers. It excludes later draws, trades and selectable leads. It is not the chance of the setup arising at any time in a campaign.

## Incentive checks

At 25 with +5, initial 15–19 and one uncanceled point available, declining the earned free roll and immediately paying guarantees the extra margin. Taking the free die first and paying only if still short produces 75% strong results because a basic success closes spending. That may be a legitimate premium for a strong result. Test whether teaching it rewards system mastery or creates friction. The passive defense comparison assumes the same target for a +3 attacker and +5 defender and no counter. The opponent pool is not automatically public.

## Hypothetical character creation

No point-buy system was available on the six sheets. A separate sandbox tests all 55 ways to split nine points across interception, mobility and negotiation with every task feasible and no assistance. Sequences 000000, 000012 and 012012 mean six interceptions, four plus one of each other task and two of each. Each test requires six successes at 18 from a single three-point pool unless marked otherwise. The maximum-5 diagnostic is also hypothetical. Ties can show different permutations due to floating point rounding. Requiring a perfect streak rewards a different build than expected successes, cost or team value would. The 15+ threshold gives a free second die to weak characters who are still short on 15–17. Do not assume a linear return per bonus point.

## Next review

Replay a mixed objective fight with limited reach and simultaneous civilian danger. Compare rotate, defend with the expert, and save actions for progress. Measure objective loss, cards, contributions, Resolve reserves, and player understanding. Include unprepared groups, a one-handed defense, and a failed attempt to use the injured arm. Reject impossible actions before spending. Check any alternative against novice tracking effort and distinct GM rulings. Record independently observed evidence before adoption.
