# Test models for Playtest Edition 1

Small, pure JavaScript modules with no dependencies. Run them with Node 22 from this folder.

| File | What it does | Run |
|---|---|---|
| `roll.mjs` | Exact chances for one roll, including rolls that continue after success, two paid dice and counters | imported |
| `calibrate.mjs` | Exact comparison of margin bands, blocking methods and declining a free die | `node calibrate.mjs` |
| `skirmish.mjs` | Seeded fights: 28 situations under 5 versions of the rules | `node skirmish.mjs [trials]` |
| `stress.mjs` | Looks for exploits and tests how sensitive the results are | `node stress.mjs [trials]` |
| `economy.mjs` | Average-value comparison of awards and prices over eight sections | `node economy.mjs` |
| `usual-target.mjs` | The same fights with 18, 16 or 15 as the usual target | `node usual-target.mjs [trials]` |
| `deck-flow.mjs` | How many Agency cards players draw in an evening | `node deck-flow.mjs` |
| `usual-target-full.mjs` | All 28 fights with 18 beside 15 | `node usual-target-full.mjs` |
| `guns.mjs` | One person with a gun or fists against ordinary opponents, and three ways to rein guns in | `node guns.mjs` |
| `warehouse-danger.mjs` | How many exchanges the Warehouse's danger lasts, before and after the December 28 change | `node warehouse-danger.mjs` |
| `campaign-night.mjs` | How hard the last night of the campaign is, after a good day or a bad one | `node campaign-night.mjs` |
| `chase.mjs` | How chases end, under two rules for losing ground when level | `node chase.mjs` |
| `campaign.mjs` | Twelve linked sections with Resolve, prices, injuries and fights carried over, under 14 sets of rules | `node campaign.mjs [campaigns] [seed]` |
| `campaign-check.mjs` | A second campaign model, written from the rules by someone who hadn't seen the first. See [campaign-check.md](campaign-check.md) | `node campaign-check.mjs` |
| `test.mjs` | 18 checks, including hand calculations | `node test.mjs` |

Seed 1927. `skirmish.mjs` uses 5,000 trials for each situation, `stress.mjs` 3,000. At 5,000 trials a figure near 50% is accurate to about 1.4 points either way. Results are saved beside the scripts.

## What the fight model assumes

- Players attack the first opponent still standing. They spend Resolve on attacks while keeping one in reserve, and soften any grievous or worse harm.
- Ordinary opponents have +3 and make one threat for every two of them. They quit once more than half are out.
- Threats are shared among the players in turn unless a row says otherwise.
- Every player knows the rules and plays sensibly, and nobody rescues a dying friend.

## What the campaign model assumes

Eight important rolls for each person in each section, usually one fight, 12 as the target for three rolls in ten and 25 for one in ten. Four spending habits: a bold player spends on any miss, a balanced one keeps 1 back for things that matter, a careful one keeps 2 and a hoarder never spends on a roll. Serious harm lasts into the next section. These are guesses about people, so trust the order of the results and not the exact figures.

The recheck found six faults in `campaign.mjs` and `skirmish.mjs`, and the main ones are fixed: great opponents softened serious harm and could spend a Resolve point twice, a rescuer's Resolve was never deducted, and extra +2s did nothing. None changed which award came out best. The fix did make great opponents less deadly than first published. Still open: new characters who join late don't get the free first improvement, and cover stays at 25 when the usual target is 15.

## What it leaves out

Cards, counters, help, movement, escape, talking, rescue, weapon noise, and the effect of a serious injury on later rolls. It measures the attack and harm rules only. Leaving out injury effects and cards pushes the results in opposite directions, and I haven't measured by how much. Which body part is hurt is not tracked, so a second serious harm to the same thing is undercounted. It says nothing about whether a fight is fun.
