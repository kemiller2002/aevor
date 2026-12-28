# Handoff

For whoever carries this on. Branch: `claude/laughing-franklin-jrfn93`. Start with the [readiness report](readiness-report.md).

## Where things are

| Need | File |
|---|---|
| The rules everything else must match | [rules.md](../rules/rules.md), [gm-rules.md](../gm/gm-rules.md) |
| Card source | `cards/build-cards.mjs`, which writes `cards.json` |
| Character source | `characters/pregens.json` |
| Print list | `print/manifest.json` |
| Campaign | `campaign/`, trial material that follows the Warehouse |
| Models | [playtest-edition-1](../../../../research/mechanics/playtest-edition-1/README.md) |
| Website | `website/`, with notes in [website-notes.md](website-notes.md) |

## When you change a rule

1. Change `rules.md` or `gm-rules.md` first.
2. Search the edition and `website/pages` for the old wording. The player reference is in `print/src/sheets.mjs`.
3. Run the four checks listed in the [edition README](../README.md#i-work-on-aevor), then the model tests, then `bash website/build.sh`.
4. If a number changed, rerun `skirmish.mjs` and `stress.mjs` and update the testing register.

`print/out` is generated and committed. Always rebuild it before a commit. The test fails if it is out of date.

## Not done

- Anything with real people, including a printed packet.
- The adventure's ladder, and the fourth exchange of the fire. The three [simulated runs](../adventure/walkthroughs.md) don't reach them, and they don't use the winch or a rope hauled by four people.
- A landed hook in front of separate players. It has only hit people in the calculations and the simulated runs.
- The campaign with a bad day in its second section. Nobody has missed enough rolls there to see one.
- Readers for the communities and history listed in the [history review](history-review.md).
- A fight with the usual target at 15 and hard things at 20.
- Telling the Warehouse lead that PE1 is now the edition (PE1-01). Their branch is unchanged.

## Merging and the website

Merging to main deploys the website automatically, and the site presents PE1 as the current rules. The owner chose PE1 and approved the merge on December 28. Later changes to main are published the same way, so check them first.

The website workflow only runs when `website/` changes, yet the site now reads the cards and characters from this folder. After changing those, start the workflow by hand or add this folder to its paths.

## Rules for working on this

Don't change [aevor-0.1.md](../../aevor-0.1.md) or the W1.2d branch. Don't merge to main, invite anyone or publish an indexable website without the owner's approval. Folio is fetched at a pinned commit and is licensed for noncommercial use. Its owner is Echelon Foundry, so check the license before anything is sold.
