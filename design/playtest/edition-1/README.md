# Aevor Playtest Edition 1

Everything for playing Aevor in Chicago, 1927, without needing to ask the designer anything: one evening to begin with, and two more sections if you want to go on. Rules snapshot: 28 December 2026.

**This is a trial edition.** Many numbers are guesses that calculation and simulation support, and nobody has played it. [What is settled and what isn't](reports/owner-decisions.md).

## I'm going to play

1. Read the [player quick start](player-quick-start.md). It takes five minutes.
2. Read about [tonight's adventure](adventure/warehouse-player.md). It's one page and gives nothing away.
3. Choose a [ready-made character](characters/README.md) or [make your own](characters/create-a-character.md).

Look things up during play in the one-page [player reference](print/out/player-reference.pdf). Everything else is optional: the full [rules](rules/rules.md), [magic](rules/magic-for-players.md), [examples](examples/README.md), [questions and answers](faq.md) and the [glossary](glossary.md).

**Please don't open** anything in `gm/`, `rules/magic-for-gms.md`, any adventure file apart from the player page, or anything in `campaign/` apart from the player page and Between sections.

## I'm going to run the game

Start with the [GM quick start](gm/gm-quick-start.md). It tells you what to read, in what order, what to print and how the first fifteen minutes go.

| Before the game | During the game | If you want more |
|---|---|---|
| [Rules](rules/rules.md) | [GM summary sheet](print/out/gm-summary.pdf) | [Magic for GMs](rules/magic-for-gms.md) |
| [GM rules](gm/gm-rules.md) | [Warehouse reference](adventure/warehouse-reference.md) | [Examples](examples/README.md) |
| [The Warehouse That Remembered](adventure/warehouse-gm.md) | [Player reference](print/out/player-reference.pdf) | [Three simulated runs of the adventure](adventure/walkthroughs.md) |

## If your group wants to go on

Aevor is meant for long campaigns, and [After the Warehouse](campaign/campaign-gm.md) gives the GM two more sections that follow from what the players did. Players get [their own page](campaign/campaign-player.md) and a guide to [what happens between sections](campaign/between-sections.md). It's trial material and has had less testing than the first evening. After that, [Make your own section](gm/make-your-own-section.md) takes a GM from nothing to an evening's play in about an hour.

## Printing

Start with [What to print](print/out/print-this.pdf). It lists every page for three to six players. All the PDFs are in [`print/out/`](print/out/), some in large print. [Which sheet to use and how to print it](sheets/README.md).

For each player: a character, the player reference and the player page for the adventure. For the table: both decks, the handouts and at least one twenty-sided die. For the GM: the adventure, its reference and the GM summary.

## I'm watching or collecting feedback

[Setting up the first session](feedback/first-session.md), [how to run the test](feedback/how-to-run-the-test.md), [observation guide](feedback/observation-guide.md), [questionnaire](feedback/questionnaire.md). The owner has approved two groups of people they already know.

## I work on Aevor

| Report | What it's for |
|---|---|
| [Readiness report](reports/readiness-report.md) | The fifteen gates, and what still stands in the way |
| [Owner decisions](reports/owner-decisions.md) | Choices waiting for the owner |
| [Rules reconciliation](reports/rules-reconciliation.md) | What disagreed and how PE1 settles it |
| [Testing register](reports/testing-register.md) | What was tested, and what that does and doesn't show |
| [Handoff](reports/handoff.md) | How to carry on |

Checks to run after any change, from this folder:

```
node check-edition.mjs
node examples/check-examples.mjs
node characters/check-pregens.mjs
print/build.sh && print/build.sh test
```

This edition doesn't change the frozen [2d6 baseline](../aevor-0.1.md) or the Warehouse W1.2d candidate on its own branch.
