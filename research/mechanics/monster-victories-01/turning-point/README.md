# Did the players create the turning point?

Research branch off fa3dd920. Read TABLE.md for the playable scene. Run node turns.mjs with Node 24 to reproduce turns.json. The script uses the parent fight.mjs model for the Returning Drowned, with added counters and alternatives. See parent README for dice, policies and limitations.

11 conditions × 20,000 paired seed indices. These are scripted runs. Emotional responses, actual creativity, mortality and the value of the register are unmeasured. The three parallel pairs have +5 leads, +2 substitutes and three Resolve each unless low (one). No cards. Every test fixes the scene and actions in advance. The guard partner can use an otherwise spare action. A blocked rescue can cost an exchange. Crossing pressure ends upon delivery. No new foe spawns.

| Policy | Both goals | Recovered after a missed objective check | Register exposed to flooding |
|---|---:|---:|---:|
| Four exchanges, first knock the body down | 14676 | 0 | 0 |
| Five from outset | 16162 | 1303 | 0 |
| Four plus discretionary diversion | 16162 | 1303 | 4816 |
| Diversion also exposes clapper | 17258 | 2399 | 4816 |
| Prior clue, four exchanges | 17727 | 685 | 0 |
| Rotate depleted leads, diversion buys time only | 19615 | 1895 | 1957 |

The first tactic uses one exchange to drop the body and three to stop recurrence. Every full win is on the deadline by construction. In the five-exchange treatment only 1486 of 16162 wins finish on the last turn. Treating last-turn success as excitement would reward scripting.

The diversion policy acts at the end of exchange four if unfinished but both tracks have at most one step left and the lever operator is free. The rig changes final base target 25 to 18 when the water drops. Across the same 4816 uses, the time-only option turned 1486 incomplete results into full victories and the rig turned 2582. An opened sluice can still cost the register without securing both goals. Model outcomes count people delivered and recurrence stopped only. At the table let players define the worth of each. With only one starting point each the time-only option yields just 3104 complete victories. Never assume resources reset.

JSON counts use both for full victory, all for rescue, local for recurrence ended, last for completion on actual deadline, failedWork for any failed objective-lane check, recovered for both after such a failure, hurt for lost grip. Opened counts uses. Changed and saved count additional full wins and rescues against an identical rerun without diversion for optional policies only. Example is the first matching time-only recovery, deliberately selected. All assertions passed. No human test or canonical change.
