# Testing register: Playtest Edition 1

Everything here was done by calculation, simulation or AI reading. **No person has played PE1.** Nothing below shows that people understand it or enjoy it.

| ID | What was tested | Method | Result | Where |
|---|---|---|---|---|
| T-01 | Chances for one roll | Exact, with two hand-worked cases | 18 of 18 checks pass | [test.mjs](../../../../research/mechanics/playtest-edition-1/test.mjs) |
| T-02 | Margin bands and injury | Exact, 3 sets of bands, 8 attackers | Every 10 chosen; see PE1-03 | calibrate-results.txt |
| T-03 | Blocking methods | Exact, 12 pairings | The W1.2d defense trap is confirmed and removed | calibrate-results.txt |
| T-04 | Fights | Seeded, 28 situations, 5 rule versions, 5,000 trials each | See below | skirmish-results.txt |
| T-05 | Exploits and sensitivity | Seeded, 16 situations, 3,000 trials each, plus exact card stacks | No runaway stack. Focused attacks by a great opponent are the harshest case tested. | stress-results.txt |
| T-06 | Awards and prices | Average-value model, 18 policies, 8 sections | Award 1 starves people who spend | economy-results.txt |
| T-07 | Rules, cards and adventure under attack | Independent AI red team that read only the play materials first | No P0, 9 P1, 15 P2. Disposition below. | This page |
| T-08 | Adventure | Four AI walkthroughs with seeded dice | Several text fixes | [walkthroughs](../adventure/walkthroughs.md) |
| T-09 | Creation | AI use of the player text; legality script | See report | [creation tests](../characters/creation-tests.md) |
| T-14 | 15 or 16 as the usual target | Seeded, 7 fights, 4,000 trials each | Danger about the same, less Resolve spent. Supports PE1-09 (d). | usual-target-results.txt |
| T-15 | How often players draw Agency cards | Seeded, 4 assumed mixes of actions, 20,000 evenings each | 0.9 to 1.4 cards an evening | deck-flow-results.txt |
| T-11 | A new GM using only the GM's materials | Simulated cold read, 13 situations | Nothing stopped them. Four or five small rulings had to be invented. All ten fixes applied. | This row |
| T-12 | New players using only player materials | Simulated cold read, 12 player types, 5 characters, 10 rules questions | 8 of 10 questions right from memory, 1 half right, 1 unanswered by the text. Its ten fixes applied, with one spoiler hint in Theodora's working softened instead of removed. | This row |
| T-13 | Printed pages | 14 automated checks on Letter and A4, plus a look at the main pages | All pass | `print/test.mjs` |
| T-10 | Edition consistency | Script: links, secrets, old rules, decks, named cards | 10 of 10 pass | [check-edition.mjs](../check-edition.mjs) |

## Fights in brief (T-04 and T-05)

Four players: two at +5, two at +2, 3 Resolve each, keeping one back.

| Fight | Exchanges begun after the first | Players win | Someone grievous | Someone dying | Resolve spent by the group |
|---|---|---|---|---|---|
| 4 thugs with clubs | 0.3 | 100% | 1% | 0% | 3.5 |
| 8 thugs | 1.2 | 100% | 16% | 0% | 5.9 |
| Lane-like courier (+5, 2 Resolve) and 2 thugs | 1.1 | 100% | 18% | 0% | 4.7 |
| 3 important opponents | 2.0 | 100% | 23% | 0% | 6.1 |
| Great opponent, 2 threats | 2.0 | 99% | 28% | 2% | 5.3 |
| Great opponent, 3 threats | 3.7 | 95% | 48% | 7% | 7.4 |
| Great opponent, everything aimed at one player | 2.6 | 94% | 31% | 9% | 5.4 |
| Great opponent, nobody spends Resolve | 4.3 | 82% | 75% | 54% | 0 |
| 4 thugs, nobody has Resolve | 2.2 | 100% | 25% | 15% | 0 |

"Win" means the other side is out or has run. The first column counts rounds of enemy threats faced, so a fight won before any threat lands counts as 0.

**Corrected on December 28.** An independent recheck found two faults in the model: great opponents softened serious harm, which the rules say they usually don't, and could spend the same Resolve twice. The great-opponent rows above are the corrected ones.

These figures were made before the red team's changes. Of those, only one touches this model: a second serious harm to the same thing now becomes grievous. The model doesn't track which part is hurt, so real groups may see slightly more grievous harm than this.

## Red-team findings and what happened to them (T-07)

| Finding | Priority | Outcome |
|---|---|---|
| Rescue possible from the quay with no danger; or danger starts before meeting anyone | P1 | Fixed: the signal starts the danger, and looking doesn't |
| State after being saved from dying | P1 | Fixed |
| Untrained friends saving a dying character | P1 | Fixed: anyone may try |
| Pinning had no duration and beat attacking | P1 | Fixed: holding has a rule |
| Threat cards after the roll changed the target | P1 | Fixed: Threat and Harm are separate moments |
| Two cards could never be played | P1 | Fixed: they borrow your next action |
| Standing in the fire froze the clock for free | P1 | Fixed: a second burn becomes grievous |
| Distraction could be claimed twice | P1 | Fixed |
| Buy Us Time and the fire clock | P1 | Fixed |
| Smoking straw, Walter's return, locks, odd numbers, minor harm loop, double softening, Second Chance timing, snatching, Lane's way in, waiting, vague World bonuses, minor harm on great opponents | P2 | Fixed |
| Help is weak for unskilled people | P2 | GM advice added. Recorded in PE1-07. |
| Fighters draw fewer cards than investigators | P2 | Reduced: Assault is on 4 World cards, up from 2. Watch in play. |
| Guns outclass other weapons | P2 | Noise, reach and reloading stated. The harm difference is deliberate. Watch in play. |
