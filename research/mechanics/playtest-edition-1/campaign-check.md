# Independent check of the campaign model

`campaign-check.mjs` was written from the rules text before `campaign.mjs` was opened. Everything here is simulated. No person played it, and spending habits are guesses.

Run `node campaign-check.mjs 1000`. The table uses 1,000 campaigns of 12 sections, four seats, 8 rolls a section outside fights, and a fight in 70% of sections.

**Blind order.** The first run used only rules sections 2, 4 and 6 and two GM sections. Afterwards fights were changed to follow section 3, habits were rotated through the seats, and more habits and awards were added. No blind conclusion changed. In the blind run a free spender made 3.3 improvements as written and 8.0 with a top-up to 3.

**Players.** *Free* spends on any miss. *Steady* spends on rolls that matter. *Saver* spends only on grievous harm or worse.

## Awards over 12 sections

"Top up to 3": below 3, go up to 3, then take 2 (+1 for a costly lesson). Start = average Resolve when a section begins. Income = Resolve received per section. Early / late = success in the first and last third.

| Award | Player | Start | Ends at 0 | Income | Bought by 4 / 8 / 12 | Early / late | Starts hurt | Deaths |
|---|---|---|---|---|---|---|---|---|
| Written | free | 2.0 | 95% | 2.5 | 3.0 / 3.2 / 3.3 | 56 / 67 | 11% | .08 |
| | steady | 2.2 | 59% | 2.5 | 2.7 / 3.6 / 4.4 | 55 / 59 | 8% | .06 |
| | saver | 4.0 | 1% | 2.6 | 1.6 / 3.0 / 4.7 | 43 / 53 | 12% | .00 |
| Award 3 | free | 1.3 | 94% | 3.5 | 3.9 / 6.7 / 7.7 | 57 / 69 | 12% | .08 |
| | saver | 3.9 | 1% | 3.6 | 2.0 / 4.1 / 7.2 | 44 / 56 | 12% | .00 |
| Top up to 2 | free | 2.1 | 87% | 4.3 | 3.9 / 7.8 / 8.0 | 60 / 77 | 10% | .06 |
| | saver | 4.2 | 1% | 2.7 | 1.9 / 3.5 / 5.4 | 43 / 53 | 11% | .00 |
| Top up to 3 | free | 3.0 | 79% | 5.0 | 3.9 / 7.8 / 7.9 | 67 / 83 | 9% | .07 |
| | steady | 3.2 | 44% | 4.2 | 4.0 / 7.9 / 8.2 | 57 / 65 | 6% | .04 |
| | saver | 4.1 | 1% | 3.1 | 2.0 / 4.0 / 6.6 | 44 / 55 | 12% | .00 |

## Which conclusions hold

Tested with 4, 8 and 16 rolls, 20% to 70% of rolls mattering, lesson chance 20% to 80%, parties of 3 and 5, and 24 sections.

- **(a) Free spenders stay near zero: holds everywhere.** As written they end 79% to 99% of sections empty and stop improving at three or four cheap purchases, because 2 or 3 Resolve never reaches the price of 4.
- **(b) "Saving never catches up": true only for someone who never spends on rolls.** A player who saves for half the campaign and then spends freely reaches 78% late in a 24-section campaign, against 67% for a free spender who buys nothing. Over the whole campaign the saver is still behind, 61% to 66%.
- **(c) Topping up to 3 helps the spender most: holds everywhere.** Nobody ends worse off than as written. By section 24 the average purse stays under 6.5. The warning sign is success: a free spender wins 90% of late rolls (written 68%, award 3 82%).
- **(d) Prices are high as an investment.** Moving a skill used for a fifth of your rolls from +2 to +5 costs 4 and takes about 20 sections to earn back in extra successes. Cutting prices alone leaves the spender poorer: at 2/3/6 the free player starts sections with 0.8.

A new skill at +2 gains almost nothing at 18: +0 succeeds 29% of the time and +2 succeeds 30%, because free rolls start at 15. The gain appears with Resolve (78% to 85%) or at 12 (45% to 55%).

## Exploits of a top-up

*Dumping* is burning the last 3 points in the final quarter of a section. Against the same player who doesn't, it adds 3 points of success over 12 sections and costs nothing. As written, the same habit costs one improvement in five. So the loophole is real and small. The bigger effect is uneven pay: 5.0 a section to a free spender and 3.1 to a saver.

Improving first and topping up last is worse: the free player always starts with 3 but makes only 3.6 improvements.

**No tested award beats both award 3 and the top-up to 3.** Award 3 pays everyone alike and can't be dumped. The top-up gives a spender more to start with. If 90% late success feels too easy, topping up to 2 gives 86%.

## Faults found in the existing models

Lines are at commit `0cee31a`. Effects come from patched copies.

1. **`campaign.mjs` 76, 82-83: improvements that do nothing.** Extra +2s raise `extra`, which no roll reads. The bold player spends about 5 Resolve on them. Without them, bold goes from 64% early to 66% late, where the published table shows a fall to 61%.
2. **`skirmish.mjs` 87-88: a great opponent's Resolve is refunded.** Both threats read the old value, so the second overwrites the first.
3. **`skirmish.mjs` 57: great opponents soften serious harm.** The GM rules say they usually let it through. With 2 and 3 fixed, "someone dying" against the usual great foe falls from 9% to 2%, and wins rise from 93% to 99%.
4. **`campaign.mjs` 57: a free Resolve point in every rescue.** The helper spends it but nobody pays. Without it bold deaths rise from .10 to .26, so the true figure lies between.
5. **`campaign.mjs` 63: hoarders spend in fights.** Everyone uses `keep1`. Hoarders buy 6.0 improvements with fights, 10.3 without.
6. Smaller: new characters miss their section 8 improvement (`campaign.mjs` 67). Cover stays at 25 when the usual target is 15 (`skirmish.mjs` 48, 85).

With 1 to 4 fixed, the ranking of awards doesn't change. `usual-target-full.mjs` inherits 2 and 3 in its great-foe rows. I found no fault of their own in `guns.mjs`, `usual-target-full.mjs` or `deck-flow.mjs`.

## Hand checks

All agree with the published output.

- Pistol at +0, +2, +5: hit chances .2925, .30, .40 give 3.4, 3.3 and 2.5 exchanges.
- Bold as written: a cheap first buy, two waits, then a half chance each section gives 1.5 improvements by section 4 and 3.4 by 12 (published 1.5 and 3.5).
- Bold topped up to 3: buys in sections 1, 2, 5, 8 and 11 make 5.0.
- Hoarder in section 1: 41.5% success (42 over the first four).
- Fighter's cards: 10 x .49 x .18 = 0.9.
