# Website notes for Playtest Edition 1

December 27, 2026. What changed on the site so that a new player can learn the game there. Nothing has been deployed.

## Where the rules live

`website/pe1.fsx` holds what the pages repeat from this edition. It reads `cards/cards.json` and `characters/pregens.json` at build time. The number tables are typed in and `website/pe1.test.fsx` compares them with `rules/rules.md` and `characters/create-a-character.md`. The build fails when they disagree. It caught one change to the improvement prices while the rules were being revised.

Prose is not compared. If a rule changes, read the pages under `website/pages/play/` as well.

## Pages

- New: learn to play, create a character, clues and workings, questions and glossary.
- Rewritten: combat, Resolve and cards, character sheet, running Aevor.
- Corrected: the rules overview, the Play Aevor pages, the Warehouse introduction, adventures, magic and discovery, about, and the editorial home page.

## What the verifier now refuses

- Superseded rules: five starting Resolve, a minus-two injury, stopping at the first success, an extra for five over, old trial names and prototype wording.
- Secrets: the missing man's name and where he is, how he is brought back, the other people in the building, and why magic can stop working.
- The Notice and Later lines of every World card.
- A rules page that does not name Playtest Edition 1.

`website/tests/negative-controls.sh` puts examples of these into a copy of the site and checks that they are caught.

## Tests whose expectations changed

All in `website/tests/browser-acceptance.mjs`, because the requirement changed from the old prototype to this edition.

- The two overview cards use the edition's wording.
- The combat example has eight new worked rolls.
- Resolve in that example goes from 3 to 2. It used to go from 5 to 4.
- The example is labeled Playtest Edition 1 and no longer prototype.

The canonical card definitions and `cards.test.fsx` are unchanged. They still supply the drawings.

## Differences found in the edition

- `cards/cards.json` says Exploit is using a weakness or opening "you have already found". `rules/rules.md` leaves those words out. The site shows the longer wording from the cards.

## For the owner

- Ready-made characters are shown as short summaries. The full pages are described as something the GM hands out, because the site offers no downloads.
- The playtest is described as not open, with no way to join. That depends on the open decision about inviting people.

## Open

- `website/tests/audit.mjs` reports one enlarged image on the adventures page at 1440 pixels (AEV-ART-INC-0109-WB01). This work did not change that image.
