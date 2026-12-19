# Adoption proposals against the Warehouse packet

2026-12-19 • Lane A worker • child branch `playtest/g1-warehouse-adoption-fixes` from 57b9958 • W1.1 PROPOSED

Compares `research/market/adoption-to-table/` (DECISION.md, TEST-1-PLAN.md, test-1/warehouse-proposals.md, read at the coordinator's checkout, not edited) and `blind-review.md` with the packet. Every fix below is applied on this child branch only and is **proposed, unreviewed**. No row in queue.tsv or work.json is closed or accepted. No physical print or cut test and no human trial has been done.

Page numbers are W1.1 numbers. The new start sheet is page 1, so each W1 page number, including every one in blind-review.md, is one lower than here.

## Gaps and dispositions

| ID | Gap and source | Disposition | Rows | Fix on this branch | Reviewer needed | Regression case |
|---|---|---|---|---|---|---|
| X01 | A1. How long the whistle's opening lasts and what waiting costs (blind-review A; TEST-1 gate 1) | Adopt the review's default as a PROPOSED ruling | PT-005, PT-023, PT-050, IX-032 | Pages 3 and 5: opening lasts to the end of that exchange, announced before commitment. An action may be held for a named trigger. An expired opening is not rolled and costs nothing | SA-02 rules, SA-12 and SA-13, then Warehouse lead | `node handoff/rulings.mjs` case A1: held pull rescues in exchange 1 on raw 13 + 5, reversed order, expired opening, second whistle |
| X02 | B1. Whether the guide starts seated (blind-review B; gate 1) | Adopt the review's default as a PROPOSED ruling. Clue wording changed to match | PT-038, PT-050, PT-051, IX-017 | Page 4: mark the guide seated before entry. Page 5: it moves only by an action described at the table, never after a roll, and anyone looking sees where it sits. Page 7 record has a seated box. Page 4 scrape clue no longer says the guide "once sat" there | SA-10 scenario, SA-07 and SA-08, SA-06 review, then lead | Case B1: seated gives the certain rescue. A logged shift keeps the successful 29 trace and leaves whistle or refit. Early removal strands Tomas, recorded |
| X03 | C1. What an active defense can answer, who rolls and spends, and whether one obstruction can also cancel (blind-review C; gate 1) | Adopt, most conservative reading, PROPOSED | PT-005, PT-007, PT-024, PT-027, IX-010, IX-011 | Page 3: only against harm, capture or seizure aimed at you or within reach. Declared before the attacker rolls. Defender alone rolls, extends and spends at the GM's target. Attacker neither rolls nor counters. The means of defense cannot also cancel. Getting away is not a threat to intercept | SA-02 rules, SA-05 combat, SA-12 and SA-13, then lead | Case C1: courier escapes at 22 after one cancellation, 0 and 2 Resolve left. A grab as the protector's own action still stops him at 27. A declared defense against seizure holds the ledger at 27 |
| X04 | B2. Whether the observer is sampled before or after the overlap is severed (blind-review B) | Adopt the review's default as a PROPOSED ruling | PT-017, PT-038, PT-039, IX-006, IX-019 | Page 6: the closing operation is observed at that instant through the still-live channel. Resolve the draw, record whether a signal escaped, close. No later draw for this overlap | SA-07 magic, SA-08 ecology, SA-04 decks, then lead | Case B2: W01 records an escaped signal and no identity. W08 records none. No draw after closure |
| X05 | C2. What Buy Us Time (A36) delays and for how long (blind-review C) | Adopt the review's default. Read as a clarification, since page 3 already bars a second primary action | PT-005, PT-018, PT-020, IX-004 | Page 3: one feasible intervention by an actor who has not yet acted, using that action. Then the threat resolves if still present. No extra exchange or action. Card text unchanged | SA-04 decks, SA-05, SA-13, then lead | Case C2: an ally who has acted makes the play illegal and free, ignition counts as burning 1. An unspent ally in reach stops the drive |
| X06 | Player example on W1 p.1 gives the introduction as the margin-of-five extra. GM page gives it on a plain 18 (blind-review handoff) | Adopt | PT-004, PT-032, PT-052, PT-053, IX-028 | Page 2 example: 24 against 18 gains trust and the introduction, and the margin earns "the extra the GM named before you rolled". The key is not named on the player page | SA-11 packet, SA-10 scenario, then lead | Case WB: totals 17, 18, 22, 23, 24 give leave, introduction, introduction, introduction plus key, introduction plus key |
| X07 | README says print W1 pp.1–2 per player. Guide says give everyone p.1 and share p.2 (proposals note 1; DECISION; TEST-1 gate 3) | Adopt the guide's instruction | PT-053, PT-062, IX-030 | README, guide page 4 and the start sheet now all say one player page each and one shared table page | SA-11, SA-15, then lead | `python render_check.py` asserts the start sheet's counts equal 2n + 16 for n = 3 to 6 |
| X08 | No single page tells a cold GM what to print, cut, lay out and read first (proposals draft 1; DECISION; gate 3) | Adopt modified | PT-051, PT-053, PT-062, IX-030 | New page 1 "Run this tonight", built from guide.txt. Differences from the draft: sheet counts for 3, 4, 5 and 6 players; cards cut clear of the outer margins; role sheets noted; reading order; says no second session is written yet; no GM-only term on the page | SA-11, SA-15, a fresh facilitator, then lead | render_check: page 1 tagged GM START, nine GM-only terms absent from pages 1–3 and 8–13, with the same list required to match on page 4 |
| X09 | Debrief ends on a blank "next lead" line. Nothing asks about meeting again (DECISION barrier 3; gate 3) | Adopt | PT-050, PT-051 (PT-054 stays deferred) | Page 7 "Before anyone leaves": name the lead aloud, ask whether and when to meet again, with a line for lead, yes or no and date. Start sheet points to it | SA-10, SA-15, then lead | render_check asserts "Meet again?" is on page 7 and the old sentence is gone |
| X10 | Timed parts total 85 minutes against "allow 90–120" (proposals note 2) | Adopt | PT-051, PT-053 | Page 4 and page 1: the four parts total about 85, the rest is choosing roles, the opening and slack. Stated as targets, not observed | SA-15, then lead | render_check requires the start sheet text. A measured session is still needed (PT-065) |
| X11 | Preparation time is unknown (DECISION; proposals note 3) | Adopt | PT-062, PT-065 | Page 1 and README: "has not yet been measured" | Lead | render_check asserts the phrase |
| X12 | Print-light option A, World deck as a printed draw order (proposals 2; gate 4) | Adopt modified, as a separately labeled comparison variant only | PT-016, PT-017, PT-019, PT-022, PT-062, IX-006, IX-008 | `python print.py --nocut` builds Warehouse-nocut.pdf. See "No-cut World variant" below | SA-04 decks, SA-05, SA-13, SA-15, then lead. Owner confirms against approved card decisions (TEST-1 decision 7) | `node nocut.mjs`, and the variant half of render_check |
| X13 | Option A's refill wording, "continue with the next order, skipping any card that is still active" | Adopt modified. Counterexample found | PT-017, PT-019 | Skipping is wrong when the Encounter itself is being replaced: the old card is discarded first and may legitimately return, as after a reshuffle. Printed rule: cross the old Encounter first. For a private draw at exhaustion, carry the circle to the new list | SA-04, SA-12 | nocut.mjs controls a and b |
| X14 | Option A's three example orders from seeds 1927–1929 | Replace | PT-017, PT-058 | Generator not recorded in the proposal. Six lists are regenerated from one stream. Using neighbouring seeds separately with the repository generator put W24 last in all six lists | SA-12 | nocut.mjs position guard, at most two lists share a card at any position |
| X15 | Option B, starting Agency hands printed on role sheets | Reject for this packet | PT-016, PT-018, PT-019 | Not built. It fixes each role's hand and shrinks the shared pile to 24, which changes the deck's distribution and is the curated-Agency design decision under PT-016 | Owner and lead, if reopened | None |
| X16 | Option C, cards on a phone | Reject | PT-067 | Out of scope for a paper packet | — | None |
| X17 | Agency cards without cutting | Reject. No mechanism found that keeps private hands and one finite shared deck | PT-018, PT-019, PT-022 | See "Agency without cutting" below | Lead | None |
| X18 | Version mark on every page (TEST-1 gate 2, PT-061) | Partly done | PT-061 | Every page of both PDFs carries W1.1 PROPOSED. Card sheets now also carry their page number. Locking a version is the lead's act and is not done | SA-15, lead | render_check asserts the mark on all 23 and 25 pages |
| X19 | Physical check of the kit (TEST-1 gate 5, PT-062) | Open. Not done | PT-062, PT-065, IX-030 | Only rendered pages were inspected. Counts below are from PDF geometry | Someone with a printer and scissors | Print, cut, shuffle, deal, time it |
| X20 | TEST-1-PLAN sheet table uses 2n + 15 and 3n + 14 | Superseded if X07 and X08 are accepted | — | Baseline is 2n + 16. Variant is 2n + 14. Research owns the plan and was not edited | Research lead | — |
| X21 | Whether GMs are told that only the opening session exists (TEST-1 owner decision 6) | Applied provisionally, owner decision still open | PT-054 | Page 1 says "No second session is written yet" | Owner | — |
| X22 | New. The packet does not say whether sounding the whistle is an action or can be part of the same person's pull | Open, not ruled | PT-023, PT-050 | None. With the whistle as a separate action a lone rescuer cannot use this route without help. Options: (a) whistle is always an action; (b) a rescuer may whistle as part of their own pull | SA-02, SA-10, lead | Add to rulings.mjs once chosen |
| X23 | New. blind-review B2 uses W01 as the private draw while W01 is the active Encounter in walkthrough B | Fixture corrected | PT-017, PT-019 | One card cannot be in two places. The B2 case keeps W02 active | SA-04 | Case B2 asserts the drawn card is not the active one |
| X24 | Cards are 2.5 × 4.25 in, a size standard sleeves do not fit (DECISION barrier 1) | Open, unchanged | PT-022 | None. Card geometry and text are untouched | SA-04, SA-11 | — |
| X25 | card-cases.json A36 fixture assumes the holder has an unused action. X05 puts the requirement on the intervening actor | Open | PT-018, PT-020 | card-cases.json unchanged. Its guide fingerprint is the W1 one and is stale by design | SA-04 | Re-derive the A36 pair after the lead rules on X05 |
| X26 | Website block and forwardable invitation (DECISION) | Out of lane | — | No action | Website lead | — |

## Proposed rulings and their alternatives

All six need Warehouse-lead review. None is accepted. X01 to X04 are design decisions. X05 and X06 read as clarifications.

| Ruling | Why this reading | Alternative not applied | What each player choice still gets |
|---|---|---|---|
| X01 whistle | Closest to "for one exchange each time". The hold only names what the unspent-action interrupt already allowed | Opening lasts through the end of the next exchange. No hold is needed, the rescue is easier and the fire clock bites less | Waiting is now a real option. A late whistle is warned about before commitment and an expired opening costs no die or Resolve |
| X02 guide | Fixes the state before any roll so that a 29 cannot be undone afterwards | Start shifted, announced on the record, with what displaced it established and inspection offered before the trace | The successful trace is kept in both. Shifted leaves inspection, refit or the whistle |
| X03 defense | Narrowest scope that still matches "intercept a threat" and "already counted resistance cannot counter" on page 6 | Let a defender replace any opposed action, flight included. In the fixture that reverses the result: protector rolls 17, pays one, courier stopped | Stopping a runner stays available as the protector's own action or one cancellation. An NPC attacker loses the chance to spend on a defended attack, which the lead should weigh |
| X04 severance | Keeps the Resonance draw for the removal meaningful. Sampling afterwards would make it always empty | Sample after closure: nothing ever escapes from a removal | The printed rescue warning is unchanged. No identity is inferred and nothing is restored |
| X05 delay | Page 3 already says no card grants a second primary action | A bonus action for an ally who has acted, or a whole extra exchange | The card still saves the floor when an unspent ally can reach the stop. An impossible play is refused and kept |
| X06 witness | The GM page and the README walkthrough already agree | Make the introduction the margin extra and move the key elsewhere | A plain 18 gets what the player asked for |

Counterexamples tried against each fix are in the case comments of rulings.mjs and in the run record. Two findings came out of them: X22 and X23.

## No-cut World variant

Separately labeled, built only by `python print.py --nocut`, never replacing Warehouse.pdf. Pages 2–13 are text-identical to the baseline. Only the start sheet and the World pages differ.

Mechanism. Pages 14–19 are six GM-only lists, A to F. Each row is one whole World card: ID, name, Encounter, Reward, Resonance, Legacy, with a box. The GM rolls for two lists, prints them on any paper, and keeps the page covered, sliding the cover down a row per draw. Top unmarked row is the next card. Circle for the active Encounter, cross when replaced. Private draws are read silently and crossed. When no row is unmarked, start the second list and circle there the card still circled on the first.

| Criterion | Verdict | Basis | Weakness |
|---|---|---|---|
| Deck identity: same 24 cards, same distribution | Holds for identity. Holds for distribution only in a limited sense | Every list is W01–W24 once, taken from the same card source as the cut sheets. Removing the active card from a uniform order leaves a uniform order of the rest, shown exhaustively for 4 cards | Six fixed arrangements, not a shuffle. A GM running it again could recognise a list |
| Hidden information: players cannot see upcoming or private draws | Holds for players | Lists are tagged GM ONLY and stay covered. Private rows are read silently. No guide rule and none of the 60 card texts moves a World card to a player or has a player draw one | The GM can read ahead, which a face-down pile prevents. The cover sheet is a convention, not a control. Players no longer see the active card's face, so the GM reads it aloud and writes name, bonus and rewards on the table sheet |
| Finite ownership and conservation through reshuffle | Holds | nocut.mjs: 600 scripted runs, 33,960 draws, 1,200 refills. At every step the marks and a physical pile stacked in the same order held the same cards in the same places | A GM who skips a mark breaks it, as a misplaced card would |

Rules touching World cards, each checked against the list procedure: reveal one per exchange and read Encounter and Reward (page 3); World bonus once per matching roll (page 3); private draws with declared purpose, Resonance, discard privately leaving the Encounter active, replace the Encounter next exchange, refill from own discards alone, skip without redraw (page 6); optional Legacy draw at the debrief and keeping the active card across a pause (page 7). The approved two-deck architecture says "no third deck or mandatory lookup". The lists add no deck type, and rows carry the full card so nothing is looked up.

Counterexamples found and repaired: X13 (two refill errors) and X14 (correlated lists). Not repaired: GM foresight and the fixed set of six lists. Whether reading from a list loses something at the table is unknown without play.

## Agency without cutting

Assessed, not built. Agency cards are drawn at random from one finite shared pile, held privately, played at a chosen moment, discarded to a common pile and traded only at a section boundary.

- A GM-held list would make the GM know every hand and announce or pass each draw. That exposes hands or adds a written slip per draw, which is a card by another name.
- Hands printed on role sheets (option B) fix the starting hands and still need 24 cut cards for rewards.
- A private uncut strip per player lets each player read their own future draws and splits the shared pile into fixed personal ones.

None keeps hidden hands, one finite shared deck and random draws together on paper. The 36 Agency cards stay cut in both the baseline and the variant.

## Packet counts from the rendered PDFs

Not a print test. Counting method for cuts: a "cut line" is one straight edge-to-edge line. Every card sheet has seven, four vertical at 0.5, 3.0, 5.5 and 8.0 in and three horizontal at 1.25, 5.5 and 9.75 in from the top, read from the card rectangles in the PDF. A "single-piece cut" is one straight scissor cut through one piece of paper with no stacking. Each such cut adds one piece, and a sheet ends as six cards plus at least four margin offcuts, so nine per sheet. The researcher's slip on page 7 adds one.

| | Baseline Warehouse.pdf | Variant Warehouse-nocut.pdf |
|---|---|---|
| Pages in the PDF | 23 | 25, of which two of the six lists are printed |
| Layout | 1 start, 1 player, 1 table, 4 GM, 6 roles, 4 World sheets, 6 Agency sheets | 1 start, 1 player, 1 table, 4 GM, 6 roles, 6 World lists, 6 Agency sheets |
| Sheets for 3, 4, 5, 6 players | 22, 24, 26, 28 (2n + 16) | 20, 22, 24, 26 (2n + 14) |
| Opaque sheets | 10 | 6 |
| Cards to cut, per sheet | 60, six per sheet, 2.5 × 4.25 in | 36, six per sheet |
| Cut lines | 71 | 43 |
| Single-piece cuts | 91 | 55 |
| Words on pages 1–7, the GM's reading | 2,989 | 3,066, plus 435 on each list |

Equipment and setup, both kits: a printer and US Letter paper, opaque stock for the card sheets, scissors or a trimmer, one d20 and one pencil per player, a blank sheet. Card backs are blank and identical for both decks, so the two kinds are told apart only by their faces and must be kept apart by hand. Setup steps: print, cut, sort, shuffle, deal two Agency cards each, hand out one slip, sketch four areas, read four GM pages. The variant removes 24 cards and one shuffle and adds one die roll before printing, a cover sheet and a written note of the active card each exchange.

## Still open

- No physical print, cut, shuffle or legibility test. No human trial. No preparation or play time measured.
- Rulings X01 to X06 await review. X22 is unruled.
- `node handoff/check.mjs` fails on fingerprints by design. card-cases.json still carries the W1 guide fingerprint.
- Read-only coverage count is in the run record.
