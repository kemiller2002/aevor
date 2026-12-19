# Adoption fixes • W1.1 PROPOSED on a child branch

2026-12-19 • Lane A worker (tabletop rules and playable package), assigned by the master agent • branch `playtest/g1-warehouse-adoption-fixes`, created from `playtest/g1-warehouse-8e32c87` at 57b995897e3a3395d3c8bb843f653908f285b470 • local commits only, not pushed by this worker.

Claim: design/playtest/candidate/ on this child branch only. The Warehouse lead owns the parent branch, shared rules and work.json. Everything here is a proposal for the lead to take, change or drop. Claim released with this record.

G0 proposed, G1 open, unchanged. Nothing accepted, no row closed. **No physical print or cut test. No human trial. No preparation or play time measured.** Checks were run on Node v22.23.5 and Python 3.13.18 with ReportLab 4.4.10 and PyMuPDF. The preflight used Node v24.24.0.

## What changed

| File | Change |
|---|---|
| guide.txt | New first block "Run this tonight". Page tags and references moved up one. Six proposed rulings (X01–X06). Time statement, shared table page, closing step |
| print.py | Version mark W1.1 PROPOSED on every page. Page numbers on card sheets. `--nocut` builds the variant. Baseline card layout and cards.json unchanged |
| render_check.py | 23 pages. Version mark, sheet counts, closing step, GM-only terms off player pages. Checks the variant when present |
| README.md | Setup now matches the guide. W1.1 note, counts, rebuild and check commands |
| Warehouse.pdf | Rebuilt, 23 pages |
| handoff/rulings.mjs | New. Six findings as cases |
| handoff/check.mjs | Optional `proposed` argument. Default behaviour unchanged |
| handoff/inputs.proposed.sha256 | New. Fingerprints of this revision. inputs.sha256 is untouched |
| nocut.mjs, world-orders.json, guide-nocut.txt, Warehouse-nocut.pdf | New. Comparison variant only |
| handoff/adoption-cross-reference.md | New. Gap table, rulings and alternatives, variant assessment, counts |
| handoff/work.json | `proposals` note added to 32 rows. No state, owner, evidence or review field changed |

Unchanged: cards.json (same hash c4d0c335…), decks.html, characters.html, queue.tsv, verify.mjs, independent.mjs, ancient.mjs, results.txt, card-cases.json, inputs.sha256, blind-review.md and everything outside candidate/, including the frozen 2d6 files.

## Commands and actual results

Run from design/playtest/candidate.

```
$ node handoff/check.mjs
AssertionError [ERR_ASSERTION]: Warehouse.pdf changed. Review affected evidence before updating fingerprints.
[exit 1]
$ node handoff/check.mjs proposed
68 parents, 32 IX rows, four invalid queue mutations rejected. Inputs match PROPOSED, unreviewed fingerprints. No gate decision.
108 card operations match source, 216 signs planned only.
[exit 0]
$ node verify.mjs ; node ancient.mjs      concatenated output compared with results.txt: identical
10 deterministic checks passed
12 independent oracle values matched
400 seeded inventory rounds passed, sizes 3 through 6, forced draw stress only
42 party subsets have a possible roll on the common rescue route
Reciprocal counter costs passed with supplied eligibility
17 cases passed plus one hidden-state evidence comparison
[exit 0]
$ node independent.mjs
PASS: 16 reported W1 probabilities, 45 oracle stress gaps, degree boundaries and five negative controls. Counter invariants test the oracle, not candidate eligibility.
[exit 0]
$ python3 print.py ; python3 print.py --nocut     [exit 0] twice, rebuilt PDFs byte-identical to the committed ones
$ python3 render_check.py
23 rendered pages passed: 1 start, 6 guide, 6 roles, 4 World and 6 Agency sheets of 6 cards
25 rendered variant pages passed: 6 uncut World lists matching world-orders.json, 6 Agency sheets, pages 2-13 identical to baseline
[exit 0]
$ node handoff/rulings.mjs
A1  whistle timing             DETERMINED  PT-005 PT-023 PT-050 IX-032
B1  initial guide position     DETERMINED  PT-038 PT-050 PT-051 IX-017
C1  active defense             DETERMINED  PT-005 PT-007 PT-024 PT-027 IX-010 IX-011
B2  observation on severance   DETERMINED  PT-017 PT-038 PT-039 IX-006 IX-019
C2  delayed threat             DETERMINED  PT-005 PT-018 PT-020 IX-004
WB  witness benefit            DETERMINED  PT-004 PT-032 PT-052 PT-053 IX-028
PASS: 6 cases determined with expected outcomes and retests. 14 clause-removal controls each returned the case to ambiguous. Proposed rulings, unreviewed.
[exit 0]
$ git show 57b9958:design/playtest/candidate/guide.txt > W1.txt ; node handoff/rulings.mjs --guide W1.txt
FAIL: A1, B1, C1, B2, C2, WB admit more than one outcome under this guide text.
[exit 1]
$ node handoff/rulings.mjs --guide W1.txt --expect-ambiguous
All six findings reproduce as ambiguous under this guide text, as expected for W1.
[exit 0]
$ node nocut.mjs
PASS: 6 lists are each the 24 World cards once. 600 scripted runs, 33960 draws, 1200 refills: list marks and a physical pile agreed at every step, each card in exactly one place. 35 legitimate immediate returns after refill. 3 wrong procedures rejected. Uniformity after removing the active card shown exhaustively for 4 cards.
LIMIT: only 6 fixed arrangements exist, with 5 different first cards out of 24 and no position repeating a card more than 2 times. A real shuffle has 24! arrangements. Not printed, not used at a table.
[exit 0]
```

The first command fails on purpose. START.md says fingerprints change only after review, so inputs.sha256 still names W1. Four of its eleven inputs differ: Warehouse.pdf, guide.txt, print.py and render_check.py.

Under the W1 text the divergent outcomes were: A1 Tomas rescued or not from the same dice; B1 one wide opening or two outlines after the same 29; C1 courier escaped at 22 or stopped at 27; B2 signal escaped or not; C2 play refused with ignition, or accepted with a second action, or with an extra exchange; WB introduction at 18 or only at 23.

## What rulings.mjs is and is not

Each finding lists the readings a facilitator could defend from W1 and one fixed fixture. A ruling counts as in force only while its exact sentences are in the guide. Without them the case fails when the readings disagree. With them one reading is left and its expected state and retests are asserted. It ties rulings to printed sentences. It does not read English, and it is not evidence about what a real facilitator would rule. The fixtures and expected values were written by the same worker who wrote the rulings, so this is not independent review. SA-12 should derive expected outcomes before reading it.

## Negative controls

In a scratch copy, each restored afterwards:

| Control | Result |
|---|---|
| "Tomas is alive." added to the player page | render_check: `AssertionError: (2, 'Tomas')` |
| Old ending "Write the next lead below." restored | render_check: AssertionError |
| Start sheet says "3 players 23" | render_check: `AssertionError: 3` |
| One World row duplicated in list C | print.py --nocut: `AssertionError: C`. nocut.mjs: deep-equal assertion |
| One ruling sentence deleted from page 4 | rulings.mjs: `FAIL: B1 admit more than one outcome` |
| "Roll 2d6 once." on the player page | render_check: AssertionError. independent.mjs did not notice, since it checks five other phrases |
| Each of 13 ruling sentences deleted in turn, and the old witness sentence re-added | Built into rulings.mjs. All 14 returned their case to ambiguous |
| Refill without carrying the circle; skip applied on Encounter replacement; short or doubled list | Built into nocut.mjs. All rejected |

## Counterexamples tried against these fixes

- Hold rule: can holding buy a second action? No ordering gave a rescuer more than one action per exchange. A hold named after its trigger has passed gains nothing that exchange.
- Whistle: a whistler acting last with nobody holding wastes the whistle. The text has the GM say so before anyone commits, so the choice is informed. This exposed X22, whether one person may whistle and pull. Left open.
- Guide: a position changed with no table action. The model has no such input and the text forbids deciding after a roll. An early removal is still possible after the printed warning and is recorded, not undone.
- Active defense: the rope used twice. Without the cancellation the courier keeps a point, so the single cancellation is all the rope did. The narrow scope does not remove the player's success: a grab as the protector's own action stops him at 27.
- Severance: the review's fixture had W01 both active and privately drawn. One card cannot be in two places. Corrected to W02 active (X23).
- Delay: no combination of acted or unspent ally and reachable or unreachable controls produced a second action.
- Witness: 22 gives no key and 23 does. The player page does not name the key.
- Variant: two refill errors and correlated seeds, found and repaired (X13, X14). GM foresight and the fixed set of six lists are not repaired.
- Renumbering: characters.html and decks.html contain no page references. blind-review.md keeps W1 numbers and now reads one page low.

## PDF inspection

All 23 baseline and 25 variant pages were rendered to PNG at 1.25 scale with PyMuPDF. Pages 1, 3, 5, 7, 14 and 23 of the baseline and 1, 14 and 15 of the variant were looked at. The rest were checked by word bounds: all text lies within x 36–569 and y 40–763 pt on a 612 × 792 page. No text is cut off. Lowest text baseline on a guide page is 56 pt on page 3, which is now full. An earlier build of the variant ran its footer into the page number. That was fixed and re-rendered.

| Page | Baseline content |
|---|---|
| 1 | GM START. Run this tonight |
| 2 | PLAYER. Opening, roll rules, example |
| 3 | TABLE. Exchange order, hold, help, active defense, cards |
| 4–6 | GM ONLY. Setup, outside, access; floor, rescue, combination; opposition, stakes, private draws |
| 7 | CUT APART. Researcher's slip above the dotted line; GM record, debrief, closing step below |
| 8–13 | Six role sheets |
| 14–17 | World cards W01–W24, six per sheet |
| 18–23 | Agency cards A01–A36, six per sheet |

Sheets, cards and cuts are in adoption-cross-reference.md: baseline 22, 24, 26, 28 sheets for 3 to 6 players, 60 cards, 71 cut lines or 91 single-piece cuts; variant 20, 22, 24, 26 sheets, 36 cards, 43 or 55. These come from PDF geometry. Nobody has printed or cut anything.

Seen on the rendered pages and not changed: the dotted cut line on page 7 runs only about half the page width; card backs are blank, so the two decks look alike from behind; the cards are 2.5 × 4.25 in.

## Coverage, read-only

Recounted from queue.tsv, work.json and the four requirement files. Nothing was closed.

- queue.tsv: 68 parents. 47 P0 open, 18 P1 deferred, 3 P2 deferred.
- Child requirements PT-xxx.yy: 215 (47 + 56 + 48 + 64), under all 68 parents. Child IDs referenced in queue.tsv or work.json: 0.
- work.json: 100 rows. 47 PT ready, 21 PT deferred, 29 IX ready, 3 IX deferred. Rows with an evidence entry: 0. Accepted: 0.
- Rows touched by a proposal here: 22 PT parents carrying 72 child requirements, and 10 IX rows. A proposal is not coverage. Parent and child coverage with accepted evidence remains 0 of 68 and 0 of 215.

## For the Warehouse lead

1. Review X01–X06 in adoption-cross-reference.md. X01–X04 are design decisions with a listed alternative. Rule on X22.
2. Have SA-12 derive expected outcomes for the six fixtures before reading rulings.mjs, then compare.
3. Decide whether the start sheet as page 1 and the renumbering stand. If not, the alternative is an unnumbered cover, which keeps W1 numbers but makes printer page numbers differ from printed ones.
4. Confirm or change "No second session is written yet" on page 1 (owner decision 6 in TEST-1-PLAN).
5. Decide whether Warehouse-nocut.pdf is the print-light arm. The owner confirms it against the approved card decisions.
6. If accepted, replace inputs.sha256 with inputs.proposed.sha256, refresh the guide fingerprint in card-cases.json, re-derive the A36 pair (X25) and reopen evidence that depended on W1 text.
7. Give a fresh facilitator the PDF only, as START.md requires, before showing them these rulings.
8. Arrange the physical check: print both kits, cut, shuffle, deal, count and time it (PT-062).

Unverified: browser printing of the HTML sources, any printer's handling of the margins, legibility on paper, shuffling of 2.5 × 4.25 in paper cards, every time figure, and all human behaviour.
