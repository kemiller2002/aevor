# Worked examples

**Playtest Edition 1.** These show what the rules sound like at a real table. You don't need them to play. Read the first one, and look at the others when a rule puzzles you.

| Example | What it shows |
|---|---|
| [The first ten minutes](first-ten-minutes.md) | A new group starting, the first miss and the first success |
| [Investigation](investigation.md) | Clues without a roll, a search against the clock, a locked box |
| [Negotiation](negotiation.md) | A frightened woman, a careful clerk, a refusal no roll can change |
| [Magic](magic.md) | One working that works, one with something missing, one read from a notebook |
| [Combat](combat.md) | A full fight in five exchanges, with the rules pointed out |
| [Chase and hazard](chase-and-hazard.md) | A truck chase and a burning house |
| [A great opponent](great-foe.md) | A fight the players lose, and get away from |
| [The last stand](last-stand.md) | A great opponent beaten, and a dying character holding on |
| [Holding on, and armor](holding-and-armor.md) | Grabbing, breaking free, tying up and disarming, and a steel breastplate |
| [A long chase](long-chase.md) | Five exchanges in two vehicles, with something for every passenger to do |
| [A big battle](big-battle.md) | A hundred people fighting, and three things that would change it |
| [A character dies](death.md) | A death for good, a kind table and a new character the same evening |
| [The end of a section](section-end.md) | Resolve, treatment, healing and improvement |

The battle shows Lena making rulings where the rules say little. The page points those out. They're one GM's answers, and you can choose others.

**None of these examples gives away anything about the adventure The Warehouse That Remembered.** The people, places and creatures here were made up for the examples.

## Who is playing

Lena is the GM. The characters use the numbers from [Create a character](../characters/create-a-character.md): one +5, four +2 and +0 in anything else.

| Player | Character | +5 | +2 |
|---|---|---|---|
| Marcus | **Gus Wojcik**, a freight handler who used to box | Fighting | Athletics, Command, Driving, Streetwise |
| Dana | **Nell Pruitt**, a hospital nurse | Medicine | Athletics, Fighting, Investigation, Persuasion |
| Priya | **Ruth Adler**, a newspaper photographer | Investigation | Occult, Persuasion, Stealth, the silent flame |
| Owen | **Joe Tully**, a garage mechanic with his brother's old army pistol | Machinery | Burglary, Deception, Driving, Shooting |

All the examples follow one story, about a missing bookkeeper named Walter Pike. **Each example starts fresh, with 3 Resolve for everyone**, so that you can read them in any order. Joe dies in one of them and is alive in all the others. The section end example says what Resolve people have.

## How to read a roll

Every roll is written the same way:

> **Roll 7. Gus, Fighting.** Rolls 15 + 5 = 20 against 18. Free roll: 20 + 9 = 29. Success, 1 extra.

That is the die, then the rating, then any bonuses, and the target. A free roll follows any die that shows 15 or higher. When somebody spends Resolve, you see what the die really showed and the total after it. A bought die counts as at least 10.

## Where the dice came from

[dice.mjs](dice.mjs) makes the dice from a fixed starting number, called a seed, so anyone can run it and get the same ones. Each example has its own seed: 192701 for the first, 192702 for the second and so on. We printed dice for a few other combat seeds before writing that fight, then used the first one, 192705, after all. Each example uses its dice in order from the first one, with none skipped and none rerolled. The World cards come from the same script and are also in order.

Here is what was chosen by hand:

- **We could see the dice when we wrote the scenes.** We decided who acted when, and what they tried, so that the examples would cover the rules people ask about. Real players don't know what is coming.
- **The Agency cards** in people's hands were picked to show how certain cards work.
- **We chose where each scene ends.** The dice after that point aren't shown.
- **For the character's death, we chose the situation too.** We put Joe where his friends could hardly reach him, had Nell keep a point of Resolve she could have spent, and gave nobody a card that would have saved him. The target of 32 for the flooded drain was Lena's judgment. We knew the dice when we set it. Before the roll Nell had about a 56% chance, counting her last Resolve. At 25 the same dice would have saved him.

The combat dice include a roll of 87 by a man with a wrench, and the last stand ends with a roll of 93. That is how they fell. The last stand uses the next seed in the list, and we tried no others for it. The death, holding, chase and battle examples use the four seeds after that, 192710 to 192713, in that order. We looked at the dice for those four seeds only, and used every one.

So these examples show how rules work. They say nothing about how often things happen. The [GM rules](../gm/gm-rules.md#decide-before-the-dice) have a table of chances.

[check-examples.mjs](check-examples.mjs) reads these pages, checks every sum, success, miss and extra, follows everyone's Resolve, and compares each roll with the script.

```
node dice.mjs            print every roll
node dice.mjs combat     print one example
node check-examples.mjs  check the pages
```
