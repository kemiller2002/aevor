# Rules reconciliation: Playtest Edition 1

27 December 2026, against main at d55994b and the Warehouse candidate W1.2d (`origin/playtest/g1-warehouse-8e32c87`).

This compares what Aevor's documents say with each other, and records what Playtest Edition 1 (PE1) does about each difference. Classes: **A** confirmed correction, following a decision you already made. **B** low-risk refinement. **C** material choice, on trial in PE1 and waiting for you in [owner-decisions.md](owner-decisions.md). **D** still unresolved.

## Where the documents disagreed

| # | Priority | What was wrong | Sources | PE1 | Class |
|---|---|---|---|---|---|
| 1 | P0 | W1.2d and the website tell players to stop rolling once they succeed. You decided on 22 December that a raw 15 or higher keeps going after success. | [resolve-and-d20](../../../mechanics/resolve-and-d20.md); W1.2d page 2 | Rolls continue after success | A |
| 2 | P0 | W1.2d has the player and GM agree on extra benefits and injury for each roll. You decided consequences must follow fixed profiles with no bargaining after the roll. | Same | Target, result, extra and miss are stated first. Attacks use one harm table. | A |
| 3 | P0 | Four versions of the rules were live: the frozen 2d6 baseline, a five-Resolve d20 prototype, W1.2a on the website and W1.2d on a branch. | [aevor-0.1](../../aevor-0.1.md), [integrated-01](../../../mechanics/playtests/integrated-01.md), website | One edition, one snapshot date. The older ones are kept, unchanged, as history. | A |
| 4 | P0 | The only complete playable packet was not on main. | Branch above | Carried forward here, not merged from that branch | A |
| 5 | P0 | The website's combat page gave injuries a −2 penalty. The approved direction is loss of function, with no stacking penalties. | [injury and recovery](../../../injury-recovery-simplicity.md) | Injuries limit what they affect | A |
| 6 | P1 | Defending could make things worse. In W1.2d a defender's roll replaced the attack, so a +5 defender with no Resolve let 60% of threats land. Doing nothing let 30% land against an ordinary attacker. | combat-event-01; `calibrate.mjs` | A missed block leaves the attack to roll as normal | C |
| 7 | P0 | No starting ratings outside the six printed roles, and no way to make a character. | R-01, R-05 in the book outlines | [Creation in seven steps](../characters/create-a-character.md) | C |
| 8 | P0 | Weapons and protection had no effect anyone had written down. | R-13 | Three kinds of weapon, one kind of protection | C |
| 9 | P0 | No rule for dying, stabilizing or replacing a character. | R-31 | Dying gives friends a full exchange. A replacement rule exists. | C |
| 10 | P1 | Resolve could be banked, but nothing said what it bought. | R-21 | Prices and awards | C |
| 11 | P1 | Recovery had direction but no times. | R-12 | Tied to the end of a section | C |
| 12 | P1 | Helping took 3 off the target, distractions took 2 off the roll, and impairment added 5 to the target. | W1.2d; injury document; R-29 | +3 once for help. Everything harmful is "one step harder". | B |
| 13 | P1 | Interrupts, held actions and nested reactions took half a page, and few new players would follow it. | W1.2d page 3; R-28 | Threats are announced, players act, threats land. Blocking is an action. | B |
| 14 | P1 | Card text was too terse to use without help ("+3 exploit opportunity", "resistance"). Two pairs of cards shared a name across the decks. | W1.2d cards | All 60 rewritten. The two Agency cards that shared a World card's name were renamed: I Know This Place, What Are We Missing? A third, A Debt Remembered, became Remember What You Owe. | B |
| 15 | P1 | The player magic chapter explains why magic wears out. You decided on 20 December that players only get a hint. | D-08, E-10 | [Player page](../rules/magic-for-players.md) gives the hint only | A |
| 16 | P2 | A miss by five made the result worse, which punished people without Resolve. | W1.2d | A miss costs exactly what the GM said | C |
| 17 | P2 | "The dockworker", "warehouse worker" and "the worker" are used for one man. | E-03 | "Tomas, a warehouse worker" throughout | B |

## What each significant rule now has

Every row was checked against fifteen questions: what starts it, who decides, what they know, the steps, the cost, success, partial results, failure, unusual results, what is written down, how others step in, disputes, GM guidance, a worked example and testing. "Model" means calculated or simulated. No row has been tested by people.

| Rule | Complete on paper | Example | Tested | Still thin |
|---|---|---|---|---|
| Rolling, targets, extras | Yes | Rules; [first ten minutes](../examples/first-ten-minutes.md) | Exact model, 18 checks | People may forget that a 15 keeps going |
| Resolve and counters | Yes | [Combat](../examples/combat.md) | Exact model | Counters are not in the fight simulation |
| Exchanges and threats | Yes | Combat | Fight model | Splitting a group between places |
| Attack, block, weapons | Yes | Combat | Fight model | Restraint and long fights are thin |
| Harm, dying, recovery | Yes | Combat; [section end](../examples/section-end.md) | Fight model; recovery not modeled | Long-term disability |
| Great opponents | Yes, GM only | [Great foe](../examples/great-foe.md) | Fight model | Only one shape of monster modeled |
| Things that can't be beaten | Guidance only | Great foe | No | Deliberate: there is nothing to roll |
| Large battles | Guidance only | None | Earlier branch research | Needs its own scenario |
| World and Agency cards | Yes | All examples | Read-through; no deck simulation in PE1 | How often the draw verbs match real actions |
| Investigation | Yes | [Investigation](../examples/investigation.md) | Walkthroughs | |
| Negotiation | Uses the core roll | [Negotiation](../examples/negotiation.md) | Walkthroughs | Reputation is left to the story |
| Chases, hazards | Uses exchanges | [Chase and hazard](../examples/chase-and-hazard.md) | Walkthroughs | Vehicles |
| Magic | Yes | [Magic](../examples/magic.md) | Worked rulings | Inventing a new working from nothing |
| Creation | Yes | [Creation tests](../characters/creation-tests.md) | Legality check | Real people's first attempts |
| Improvement | Yes | Section end | Average-value model | Three or more linked sections |

## Left alone on purpose

Planar travel, changed-person characters, classes, attribute lists, money tiers and fear have no PE1 rule. The introductory adventure doesn't need them. If one comes up, the GM uses the nearest rule and writes it down.
