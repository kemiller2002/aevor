# Combat as an event • experiment 01

2026-12-20. Exploratory branch from Warehouse W1.2d 6ed626551e72df80bb1fb085ee0ae9255513f895. Read design/playtest/candidate/guide.txt pp. 2, 3 and 6 and handoff/contract.md at that revision. No change to published rules, candidates or gates. The design question is whether danger produces a decision before a combatant is removed. Death is only one possible stake. W1.2d does not require lethal hits.

## What to put on the table next

Before an exchange, state what each side wants, what currently prevents the worst outcome and what is about to change. Keep the facts in the description. Do not add a universal defense pool.

1. If a credible obstacle separates a combatant from a decisive result, a success can remove it or force a change of position. Say exactly what became possible. A high margin can confer a separate benefit, without silently skipping a declared obstacle. Honor existing exposure and completed preparation.
2. Immediately before the next actor exploits the change, ask the threatened player whether they stand or give something up to change the situation. A concession requires an available, consequential alternative named before the choice. It cannot grant an attack, free task or another standard action. Keep the cost. Recheck reach for each pending threat. Let a player facing the same choice know if the offered retreat visibly will not help. No automatic immunity, repeatable sidestep or automatic new protection next exchange.
3. On standing, ordinary defense and available interventions still apply. If a later attack can reach the exposed target, use the announced stakes. Severe injury, incapacity, critical danger and death remain distinct. Allow an ally, a held action or a credible change of means to matter. Stop once the objectives have been resolved or abandoned.
4. When nobody has a credible defense or concession, do not manufacture one. For the next comparison, test a last decision about another objective before irreversible removal, and explicitly compare an exposed ambush. This draft still permits rapid losses. If every participant needs a guaranteed response, the designer must explicitly decide that boundary.

## Methods and limits

In this directory run node opening.mjs, node defense.mjs and node scenes.mjs. Compare stdout with results.txt, defense.txt and scenes.json respectively. Node built-ins only. These are local stress probes of the action rules, not end-to-end sessions. No humans or player satisfaction measurements.

**Focus fire.** 42 configurations of 20,000 seeded trials each, matched random inputs across variants. Threats act first in fixed order, one to three actors with +3 and two Resolve each focus on a single +5 holder with three Resolve. Base target 18. For separate sensitivity runs attack difficulty becomes 12 or 25. Spend no points or spend up to two whenever short until depleted. Free extensions accepted. No counter opportunity, cards, evolving goals, helpers, initiative changes or margin effects. Hard stop after six exchanges. One action available to the target per exchange. The hold policy saves that action for a separate task. The defend policy uses it on the first decisive threat each exchange via replacement defense. Free turns count only unused actions of a still-present holder. The separate task never stops the threats, deliberately exaggerating sustained pressure. All rates describe these policies alone.

- Direct permits the first successful threat to end participation. It is one severe W1 adjudication, not a mandated rule.
- Opening requires one success to strip the initial protection and a subsequent success to end participation.
- Choice is a deliberately naive control. Always pay one extra finite concession to absorb a decisive success while staying reachable. This behaves like one extra hit point. Reject it as a general solution.
- With eager spending at 18 and no active defense, two attackers remove the holder in exchange one in 100% of direct and opening runs. The extra concession drops this to zero against two, but three restore 100%. These extreme results follow from the paid floor. With no spending the two-attacker results are 52.01%, 9.16% and 0%. No claim about typical party lethality follows.
- In the single-attacker opening case, eager defense leaves 58.19% still in after six exchanges. The extra concession raises this to 85.94%. More time in the fight need not provide more interesting decisions.

**Defense.** Exact first-action enumeration for one reachable attack at 18, ordinary +3 attack vs optional +5 active defense also at 18. Zero Resolve gives 30% threat success normally, but 60% if the defender takes the replacement roll. W1's GM can set different difficulties. The hazard arises from reusing the same target, and active defense also removes the attacker's spend. A second independent defense check only after a successful attack gives 18% danger without spending. With two points on both sides the latter and replacement both give 0% on that action. The extra roll adds friction and does not fix guaranteed results. Compare a positional reaction and a recalibrated defense target before adopting either. Do not treat active defense as universally worse.

**Situational choices.** scenes.mjs replays five fixed openings under direct, stand and leave, with changed reach controls. All initial threats succeed on predetermined faces. The fiction determines whether an enemy retains access. These are worked counterexamples, not five measured win rates. The last scene concerns a group losing a traveler, not combatant death. Follow-up totals show available choices, not a simulated whole battle. No eligibility engine or complete deck simulation. A separate W23 and A01 arithmetic check assumes legal use.

| Scene | Change and choice | Consequence to play onward |
|---|---|---|
| Barroom | Jack loses his footing. Hold the exit or give up the chase. | The courier can escape. Ask Isabel to cover the street. |
| Knife hallway | Isabel is driven to a doorway. Stay with the evidence or bolt the door behind her. | A closed door prevents immediate follow-up. The neighbor may demand a promise for access. |
| Gunfight | Jack loses the desk. Keep contesting the ledger or retreat into the lift. | Both opponents lose sight behind a solid partition. The ledger stays behind. Moving the witness on a later available action gives 10 + 5 vs 18. Spend one for a raw 1 worth 10 to reach 25, use a legal A01 to reach 20 instead, or accept the stalled lift. |
| Superior creature | The gate breaks. Keep the specimen or leave it and pull the guard into a narrow refuge. | The creature cannot enter. A later 15 + 5 + 3 is short of 25 to isolate the wing. Decide whether to spend. |
| Overwhelming presence | Give up the return key or hold the disappearing refuge. | The threat crosses the threshold too. Losing the key does not stop it. A separate prearranged exit is a different goal. A +5 ally rolling 7 needs help or Resolve at 18. |

## Independent retest requested

Run a fresh GM with the same initial state and no expected endings. Swap sides, allow partial spending, include no Resolve, change attacker count, alternate who acts first, and compare meaningful cover against two independent angles. Test a defender who already acted and an opponent with the same concession rights. Check that two declarations cannot duplicate a defense or refund a cost. Run an active opponent trying to seize the ledger rather than incapacitate Jack. Include movement, morale, retreat, counter eligibility, margins, injuries and legal card sequences. Record decisions before removal, objective changes, repeated states, turns without useful agency, time, disputed rulings and consequences surviving the exchange. Censor unfinished fights. Ask real players whether the lost objective felt worth the choice. No approval or human evidence is implied.
