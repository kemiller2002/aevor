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
| T-08 | Adventure, before its danger was redesigned | Four AI walkthroughs with seeded dice | Several text fixes | Replaced on December 28 by T-35 |
| T-35 | The redesigned adventure | Three simulated runs with seeded dice and shuffled decks. The second took three tries. | Tomas was saved in all three. The hook crushed one arm (grievous) in the first and broke another in the second. In the third it was never rolled. | [simulated runs](../adventure/walkthroughs.md) |
| T-09 | Creation | AI use of the player text; legality script | See report | [creation tests](../characters/creation-tests.md) |
| T-16 | Fifteen or eighteen in every fight | Seeded, 28 situations, 4,000 trials each | Two moved by 5 points or more, both easier at 15 | usual-target-full-results.txt |
| T-17 | A campaign of twelve sections | Seeded, 14 sets of rules, 1,500 campaigns each | Free spenders stay near zero under PE1's award; 3 helps everyone. See PE1-08. | campaign-results.txt |
| T-18 | The campaign model itself | A second model written blind, then a code review | Same order of results. Six faults found; the main ones fixed. | [campaign-check.md](../../../../research/mechanics/playtest-edition-1/campaign-check.md) |
| T-19 | Guns against fists | Seeded, one against ordinary opponents | An untrained pistol matches a +5 boxer. See PE1-14. | guns-results.txt |
| T-20 | The Warehouse, table A, target 18 | One AI GM, four separate AI players who saw only player pages | Nobody hurt, no Resolve spent, every roll made. The lever ended the danger for free. Adventure changed. | [blind table A](blind-table-a.md) |
| T-21 | The Warehouse, table B, target 15 | The same, three players, another seed | Nobody hurt, 7 of 7 rolls made. Same weak spots as A. | [blind table B](blind-table-b.md) |
| T-22 | The Warehouse, table C, target 18 | One AI GM, four separate AI players, played twice from different starts | The danger ended in the first exchange both times. Nobody was hurt. | [blind table C](blind-table-c.md) |
| T-27 | The Warehouse's danger | Seeded, groups of 3 to 6, 10,000 each, well-organized play | As it was on December 27, over in one exchange 97% to 100% of the time. After several changes, a group with full Resolve that holds the chain every time takes 2 to 3 exchanges, and somebody is seriously hurt about 45% of the time. Blocking for a friend isn't modeled and would lower that. Tomas is lost 0% to 1%, or 2% to 12% if they start with 1 Resolve. | warehouse-danger-results.txt |
| T-30 | The redesigned Warehouse, table E, target 18 | One AI GM, two groups of separate AI players (four, then three) | Three exchanges each, up from one. Still nobody hurt, because the rope skipped the two pulls. Rope changed, and the chain has to be held again every exchange. | [blind table E](blind-table-e.md) |
| T-33 | The Warehouse after editing, table G, target 18 | One AI GM; five separate AI players with beginners' habits, then four, two of them distracted | Two and four exchanges, nobody hurt, danger mostly 2 of 5. All nine would play again. Almost everyone went for the main switch, which prevented the fire for free. Pulling it now starts the danger. | [blind table G](blind-table-g.md) |
| T-34 | The Warehouse, table H, target 18 | One AI GM, two groups of separate AI players (four, then three) | Two exchanges each, nobody hurt. Danger 2 of 5, fun 4 of 5. One hold canceled the hook for two exchanges. Now the hook swings twice from the second exchange, a hold stops one swing, and saving Tomas doesn't stop a swing already announced. | [blind table H](blind-table-h.md) |
| T-36 | The Warehouse, table I, target 18 | One AI GM, two groups of separate AI players (four, then three) | Two exchanges each, nobody hurt: six swings announced and all stopped, two by one lucky hold in each game. Danger 2 of 5 with four players, mostly 3 with three. Fun 4 of 5. Staying to finish the pull felt brave. One hold no longer stops both swings. | [blind table I](blind-table-i.md) |
| T-37 | Contradictions across the whole edition | A fresh AI reader comparing every file with the rules, December 28 | Eight certain errors and four judgment calls, all fixed. No secrets found on player or website pages. | Fixed in place |
| T-38 | Campaign Sections 2 and 3 as revised, table J | One AI GM, four separate AI players, one continuous campaign | The clues and story worked: fun about 4 of 5. Still too easy: 19 rolls, none missed after Resolve, nobody hurt, danger 1 then 2 of 5. The dice were kind. Favors now have dates, holding the draft no longer clears the next exchange, and more pushes back. A head start on the clock was modeled and turned down, because it made a good day as hard as a bad one. | [blind table J](blind-table-j.md) |
| T-31 | The campaign's last night, rebuilt | Seeded, 10,000 nights each, 3 to 6 players with 3 Resolve | Good day: 3 exchanges with four players, somebody seriously hurt 39%, lost 7%. Bad day, with a friend along: 4 to 5 exchanges, 61%, 14%, or 28% if they start with 2 Resolve each. | campaign-night-results.txt |
| T-32 | The rebuilt last night, table F | One AI GM; four separate AI players after a good day, then three after a bad week | Good day still easy: danger 2 of 5, nobody hurt. Bad week: six exchanges, all Resolve spent, one serious and one grievous injury, latched on the last box, danger 3 of 5. The Tenant now takes longer to bring the door. | [blind table F](blind-table-f.md) |
| T-29 | Can a new GM make a section from one page? | Nine separate AI GMs in four rounds, each checked by a fresh reader | 6.7 of 10 checks passed on the first draft, 7.5 after changes. About two things in each section would still stop play. | [make your own](make-your-own-test.md) |
| T-28 | The campaign, Sections 2 and 3, target 18 | One AI GM, three separate AI players, one continuous campaign | Too easy: nobody hurt, all 10 rolls made, no Resolve spent. Since rebuilt: see T-31 and T-32. The players understood the story. | [blind campaign](blind-campaign.md) |
| T-23 | Do GMs rule alike on magic? | 16 questions to four AI GMs, then new wording on fresh ones, 32 runs | 15 of 16 alike. The adjacent door split them. Wording tested and applied. | [magic rulings](magic-rulings-test.md) |
| T-24 | 1927 Chicago, and what could hurt a player | AI desk research with sources | Nine factual fixes, a note on prejudice, several characters reworded | [history review](history-review.md) |
| T-25 | Chases | Seeded, 72 situations, 20,000 chases each | The first draft lost a level chase after one miss, about 80% of the time without Resolve. Being rammed replaced it. Now about two exchanges; a +5 driver starting level escapes 56% of the time without Resolve and 99% with it. Easy for a group with Resolve. | chase-results.txt |
| T-26 | The rules and adventure text added on December 28 | A hostile AI reader | 2 P0, 11 P1, 10 P2, all fixed. The worst: a page players may open said why magic wears out. The consistency check now covers that page. | This row |
| T-14 | 15 or 16 as the usual target | Seeded, 7 fights, 4,000 trials each | Danger about the same, less Resolve spent. Supports PE1-09 (d). | usual-target-results.txt |
| T-15 | How often players draw Agency cards | Seeded, 4 assumed mixes of actions, 20,000 evenings each | 0.9 to 1.4 cards an evening | deck-flow-results.txt |
| T-11 | A new GM using only the GM's materials | Simulated cold read, 13 situations | Nothing stopped them. Four or five small rulings had to be invented. All ten fixes applied. | This row |
| T-12 | New players using only player materials | Simulated cold read, 12 player types, 5 characters, 10 rules questions | 8 of 10 questions right from memory, 1 half right, 1 unanswered by the text. Its ten fixes applied, with one spoiler hint in Theodora's working softened instead of removed. | This row |
| T-13 | Printed pages | 31 automated checks on Letter and A4, plus a look at the main pages | All pass | `print/test.mjs` |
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
