# Can six players shut down a fight?

December 21, 2026. Research only. Run `node check.mjs` with Node 24. Rules inspected at [Warehouse W1.2d](https://github.com/kemiller2002/aevor/tree/6ed626551e72df80bb1fb085ee0ae9255513f895/design/playtest/candidate) in guide.txt pp. 2–7, cards.json and handoff/contract.md. These are synthetic fixtures and a manual rules audit. No game implementation or human session was exercised.

## Strongest repeatable tactic

At target 18 a +5 lead with a useful helper faces 15. Even a 1 plus 5 plus the paid minimum 10 reaches 16. One available Resolve guarantees ordinary success absent a counter. The actor actually spends on 45% of attempts. A +2 lead without help can also guarantee 18 with two available. Even target 25 falls to +5 and two paid dice. Raising targets alone is a poor fix.

Consider three lanes, each with one new actionable threat per exchange. The six PCs form pairs. Alternate leaders within each pair starting with the stronger. All start with three Resolve, use free chains and then pay while short up to twice. No refills, preparation, counters, cards, bonus objectives from margins or position changes. Leads act before threats and a success removes exactly one. Useful help is feasible before each assisted roll. A missed preemption leaves the threat in play and ends a perfect run. This measures prevention, not casualties or eventual victory. Each job is a separate certain action in reach, such as leading someone through a stabilized opening. No credit for repeating solved tasks.

| Chance all 18 threats prevented over six exchanges | All help, no jobs | Rotate one job per exchange | Three jobs per exchange |
|---|---:|---:|---:|
| Both +5 in every pair | 100% | 93.79% | 71.13% |
| +5 and +2 in every pair | 84.34% | 71.96% | 43.69% |
| Both +2 in every pair | 71.13% | 55.21% | 26.83% |

The +5/+5 row is a ceiling requiring six credible specialty applications in every exchange. No claim that the printed sheets always permit it. With all helping that row falls to 77.78% over eight exchanges and 17.06% over twelve. Capping paid rolls at one leaves the six-exchange guarantee intact. Prior preparation that stays genuinely useful can remove the action cost of help, so name exactly what it changes and reassess when circumstances change. Prep and help never stack.

## Six checks

1. Active defense replaces the attack and costs an unused action. A36 can redirect timing but requires a fresh intervening actor. No nested interruption or repeated action. At 18 a +3 attack with no spend lands 30%. A +5 interception without spending lets the threat land 60%, with one available 5.25%, with two 0%. The defender needs to understand the risk before choosing.
2. A coordinated disarm can end an unresolved weapon threat. It does not erase the opponent's future actions. Events already underway go first. A distinct feasible counter to a proactive assisted +5 check cuts its one-point success to 55%, but two available restore certainty. No attacker counter on active defense.
3. No in-exchange Resolve gain found. Paid extensions and counters consume points. The section award is zero or one for learning. Solved achievements cannot farm cards. The danger is efficient conservation.
4. For a known exploitable weakness A03 plus a different actor's A31 plus W19 gives +20 including specialty. Target 25 succeeds 80% free and 100% with one available absent counters. With a random opening deal, the specified lead holding A03, a teammate holding A31 and W19 showing has probability 1/1512 before feasibility. A01 cannot stack on that lead. A20 needs an ordinary plausible possession. A35 substitutes only a nonessential tool. Neither can declare the original guide seated.
5. Trace success, stopped drive and seated guide together sustain the opening in one of eight Boolean combinations. These are conditions, not equally likely outcomes. A separate action still leads Tomas out. Two held pulls cannot duplicate a rescue. Removing the guide with drive stopped too early strands him. A genuine combination deserves its payoff. No inference about all possible future spells.
6. Pair rotation conserves points but competes with simultaneous objectives. The middle row above is a useful mixed-specialty trial. Do not force every scene to invalidate a specialty.

## Reproduction and next table test

results.json holds exact d20 enumeration, opening odds, helper counts and condition checks. waves.json keys give the pair, help flag and paid cap. jobs.json rotates the lane giving up help every exchange. Arrays start at exchange one. Each actor's probability of succeeding on paid die n is the difference between success at caps n and n−1. Propagate remaining balances for successful branches only, then multiply independent lane probabilities. Results rounded for display. State assertions encode interpretations and cannot discover an omitted rule.

Run two matched warehouse openings with the same deal and declared risks. Start with the echo moving, the drive slipping and the courier heading for the quay. In the second opening establish a secured line through earlier player preparation. Ask who spends an action, who gets left exposed and which consequence actually changes a decision. Watch for automatic defense when the ordinary attack would be safer. Preserve earned rescues. Never add a surprise threat just to cancel a good plan.
