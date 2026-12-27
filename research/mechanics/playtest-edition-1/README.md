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
| `test.mjs` | 18 checks, including hand calculations | `node test.mjs` |

Seed 1927. `skirmish.mjs` uses 5,000 trials for each situation, `stress.mjs` 3,000. At 5,000 trials a figure near 50% is accurate to about 1.4 points either way. Results are saved beside the scripts.

## What the fight model assumes

- Players attack the first opponent still standing. They spend Resolve on attacks while keeping one in reserve, and soften any grievous or worse harm.
- Ordinary opponents have +3 and make one threat for every two of them. They quit once more than half are out.
- Threats are shared among the players in turn unless a row says otherwise.
- Every player knows the rules and plays sensibly, and nobody rescues a dying friend.

## What it leaves out

Cards, counters, help, movement, escape, talking, rescue, weapon noise, and the effect of a serious injury on later rolls. It measures the attack and harm rules only. Leaving out injury effects and cards pushes the results in opposite directions, and I haven't measured by how much. Which body part is hurt is not tracked, so a second serious harm to the same thing is undercounted. It says nothing about whether a fight is fun.
