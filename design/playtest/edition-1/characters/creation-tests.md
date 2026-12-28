# Creating characters: what happened

27 December 2026. **This is a simulated test.** One designer's assistant made the twelve [ready-made characters](README.md) using only [Create a character](create-a-character.md), the [rules of play](../rules/rules.md) and [Magic for players](../rules/magic-for-players.md). No new player has done this yet, and nobody has timed it.

The characters are in [pregens.json](pregens.json). Run `node check-pregens.mjs` in this folder to check them against the guide and to print their chances.

## Results

All twelve are legal: one skill at +5, four others at +2, and no more than one working. Each has a different +5, chosen from the guide's own list. Nobody needed a skill that wasn't on it.

| | |
|---|---|
| Where a group is thin | Nobody has Shooting, Driving, Burglary or Deception at +5. Shooting at +2 belongs only to Ottilie. |
| Dead ends | None found. Every person has something to do in danger, when talking and when finding things out. |
| Overlaps | Cora, Beatrice, Theodora and Henry can all find things out at +5, in different places: rooms and records, old documents, strange marks, and people who talk. |

## Where I hesitated

1. **What do you add when you block?** The rules give the target but don't say which rating applies. This decided how to build Hannah. I first gave her a made-up skill called Protection, then saw that Fighting would probably block as well as attack, so Protection was simply worse. She has Fighting. Someone else could easily have kept the worse choice.
2. **Is +2 worth anything?** The guide says you are "capable" at +2. At the usual target in danger, 18, a +2 succeeds 30 percent of the time and a +0 succeeds 29 percent. The difference appears at target 12, with help or with Resolve. A player who works this out will feel that the four choices at +2 matter less than they expected.
3. **Which skill lets me lie well, or scare someone?** Persuasion, Deception and Command all sit close together. I chose by asking what the person would really do. The guide could say that this is allowed.
4. **Naming a field for Scholarship.** "History, languages, law, science" are very different sizes. I named two related things each time, such as "history and Latin", and assumed that was as broad as the other skills.
5. **Is the thing that matters to me useful?** A rifle or a cab is useful in play. A diary is a story. The guide lets both be chosen for the same price, which is nothing. That was fine for these twelve, but a player who names a rifle gets a hit that does serious harm and a player who names a watch does not. The guide answers this with a social cost: people remember who carries a weapon.
6. **Someone you owe.** This was the slowest question and the best one. Each answer gave the GM something to use.
7. **A working for a beginner.** I first made one up for Agnes. The magic page was easier, and it means the GM already has the hidden details. New players should be pointed to the list first.

## Do they play differently?

In the calculation, two characters with the same rating have the same chances. The difference comes from what they can attempt. I took one moment and asked what each person would do: a man with a crowbar stands between the group and a door.

| Character | First action | Roll |
|---|---|---|
| Hannah | Hits him, or stands in his way | Fighting +5 |
| Rosa | Asks what he is being paid, and offers better | Persuasion +5 |
| Elena | Tells him to put it down, in the voice she uses on lodgers | Command +5 |
| Wojtek | Drops the loading hook between them | Machinery +5 |
| Agnes | Puts out his lantern, if it burns with an open flame | Her working, no roll if it is calm |
| Samuel | Goes over the crates and opens the door from behind him | Athletics +5 |
| Ottilie | Fires past him from the back of the room | Shooting +2, serious harm on a hit |
| Cora, Beatrice, Theodora | Help somebody else, or look for another way | +3 for a friend |

That looks healthy. The weakest seat in a pure fight belongs to Cora, Beatrice, Theodora, Rosa, Henry and Agnes, who attack at +0. They can still help, leave, block or do something else, and their sheets say so.

## Is any build too strong?

- **Shooting +5 with a gun** is the strongest thing a new character can do in a fight. It has the same chance to hit as Fighting +5 and does one more level of harm. The rules balance it with noise, reloading and what people think. Those only work if the GM uses them. None of the ready-made characters has this build. It should be watched in play.
- **Persuasion +5** covers a lot of an ordinary evening. It never felt like the only choice.
- **Fighting** covers attacking, holding and probably blocking, so it is a better choice for a protector than anything narrower.
- **A practiced working** costs a quarter of your +2 choices and does one thing. That seemed fair for the trace, which matters in the first adventure. The silent flame is small and mostly charming.

## Chances, in short

Exact percentages from the edition's own model: first with no Resolve, then spending up to 1.

| Rating | Target 12 | Target 18 | Target 25 |
|---|---|---|---|
| +0 | 45 / 97 | 29 / 78 | 20 / 52 |
| +2 | 55 / 100 | 30 / 85 | 23 / 60 |
| +5 | 70 / 100 | 40 / 95 | 27 / 71 |

Resolve matters much more than ratings for one important roll. Ratings matter more over an evening, because everybody has only 3 Resolve.

## Suggestions for the guide

These are for whoever owns [Create a character](create-a-character.md). I haven't changed it.

- Say which rating you use to block. Fighting or Athletics would suit most cases.
- After the skill list, add: "If two skills could fit, choose the one that sounds like your character."
- Tell new players to take a working from the list before making one up.
