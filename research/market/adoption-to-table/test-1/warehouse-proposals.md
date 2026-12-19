# Proposals for the Warehouse lead

Two drafts for gates 3 and 4 of the Test 1 plan. Neither has been applied to the packet. Both are built only from the packet's setup instructions and table rules (playtest branch at 57b9958); they contain nothing from the GM-only scenario pages. Nobody has tried either at a table.

## 1. Draft run sheet

One page, placed in front of the packet. Wording is a suggestion.

> **Run this tonight · The Warehouse That Remembered**
>
> Three to six players and you. Allow 90–120 minutes. This is the opening session; it ends with a lead you can follow another night.
>
> **Print** (US Letter, actual size, one side)
>
> - Page 1 for each player, and one copy of page 2 for the table
> - Pages 3–6 once, for you only
> - One role sheet per player from pages 7–12
> - Pages 13–22 once, on paper you cannot see through
>
> For four players that is 23 sheets.
>
> **Cut**
>
> - The slip from page 6. It goes to one player only; the page says which.
> - The cards on pages 13–22: 24 World and 36 Agency. Keep the two kinds apart.
>
> **Put on the table**
>
> - The two decks, each shuffled, face down
> - One twenty-sided die and a pencil per player
> - A blank sheet to sketch where people are
>
> **Before you start**
>
> 1. Read pages 3–6. Keep them out of sight.
> 2. Players choose a role and a name, and say who they owe a favour.
> 3. Each player takes three Resolve and two Agency cards.
> 4. Sketch the four areas named on page 3.
> 5. Read the opening on page 1 aloud.
>
> **Time**
>
> | Part | About |
> |---|---|
> | Outside | 15 minutes |
> | Access | 20 minutes |
> | On the floor | 40 minutes |
> | Debrief | 10 minutes |
>
> **Before anyone leaves**
>
> Write down the next lead. Ask the table: do we meet again, and when?

Notes for the lead:

- The sheet follows the guide ("Give everyone page 1 and share page 2"). The README says to print pages 1–2 for each player. Pick one and make both agree.
- The four parts add to 85 minutes against "allow 90–120". The remainder is presumably setup and slack; say so or adjust.
- Preparation time is left off because nobody has measured it.
- The last block is the closing step recommended in DECISION.md. It replaces the blank line after "Write the next lead below".

## 2. Print-light options

The aim is fewer cards to cut for a first evening without changing what the cards do. Options are ordered from least to most change.

| Option | What changes | Cards left to cut | Card sheets printed | Rules risk | Needs |
|---|---|---|---|---|---|
| Current | Nothing | 60 | 10 | None | — |
| **A. World deck as a list** | The GM does not cut World cards. They keep the four World sheets whole as a reference and follow a printed draw order, crossing off each card as it is revealed | 36 | 10 (4 uncut, plain paper will do for those) | Low. The order is still random and hidden from players | A check that nothing requires a World card to be physically handed over or held |
| B. A plus starting hands on the role sheets | Each role's two starting Agency cards are printed with its sheet. The remaining 24 Agency cards form the draw pile | 24 | 8, plus a little more on each role sheet | Medium. Starting hands stop being random, and each role must be given suitable cards | A design decision on which cards go with which role. The queue already lists a "curated Agency" variant under PT-016 |
| C. Cards on a phone | Players read their hands on a screen | 0 | 0 | Unknown | Software. Out of scope here; the website brief defers digital play |

**Recommendation for Test 1: Option A.** It changes no card text and no odds, it can be undone by handing the GM scissors, and it removes 24 of the 60 cuts and the need for opaque stock on four sheets. It is a modest reduction. If the lead wants a sharper contrast between the two arms, B gives one, at the cost of a design decision that should be made on its merits and not for the sake of this test.

Why the Agency deck stays physical in A: players hold Agency cards privately and play them at chosen moments. A list would make the GM announce or pass each draw, which either exposes hands or adds a step at the table. The World deck has neither problem, because only the GM draws from it.

### How Option A would work at the table

- The GM prints pages with the World cards and keeps them uncut, face down or behind a screen.
- The run sheet carries three draw orders. The GM picks one before play without reading ahead, and reveals cards in that order, one per exchange, crossing each off.
- A private World draw takes the next card on the list in the same way.
- If the list runs out, continue with the next order, skipping any card that is still active.

Example draw orders, each a uniform random arrangement of W01–W24 (generated once with fixed seeds 1927, 1928 and 1929, so they can be reproduced):

| Order | Sequence |
|---|---|
| A | W22 W23 W10 W15 W14 W03 W04 W05 W11 W06 W09 W07 W19 W08 W12 W16 W17 W01 W20 W02 W13 W18 W21 W24 |
| B | W05 W07 W16 W20 W04 W09 W01 W12 W24 W14 W10 W02 W22 W03 W17 W06 W21 W23 W08 W19 W15 W18 W13 W11 |
| C | W18 W20 W23 W01 W24 W11 W13 W03 W08 W09 W21 W07 W19 W16 W05 W14 W17 W10 W15 W02 W04 W12 W06 W22 |

Open questions for the lead:

- Does any rule or card move a World card to a player, or ask the table to see its face as an object? If so A needs an exception or fails.
- With three fixed orders a GM who runs the adventure twice could recognise a sequence. That does not matter for a single cold run.
- Does reading from a list instead of turning a card lose something at the table? Only a played session can say. The log asks nothing about this directly; question 7 and the free comment would catch it.
