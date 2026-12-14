# Claim and example status record (WEB-DQ-039)

Internal review record for substantive public claims on the descriptive website. It is not a public page. Each row says what the site now claims, what supports it and how settled it is. Update it when a claim changes.

## DQ01 corrections, 2026-12-14

Source of the findings: `docs/website/descriptive-site-editorial-quality-and-discovery-requirements.md` section 1 (PR #39; read from that branch, which was not yet merged when this work was done).

| Finding | Page | What the site says now | Basis | Status |
|---|---|---|---|---|
| E01 | The Game, conditions | Serious harm and death are real possibilities; injury and recovery rules are under development. No frequency is stated. | `design/mechanics/` injury drafts are unsettled | Direction only |
| E02 | The Game, conditions | Harm restricts according to the fiction; the prototype's severity levels and effects are still being tested. | Prototype drafts differ | Prototype, labelled |
| E03 | The Game; Resolve and the two decks | Resolve is one shared resource for immediate effort and permanent advancement. No automatic refill between encounters. Unspent Resolve carries forward. Awards and amounts are under test. | `design/mechanics/resolve-and-d20.md` | Approved direction; numbers open |
| E04 | Resolve and the two decks | Spending improves a result and does not guarantee one; holding back is a risk and can also go well. | Same | Approved direction |
| E05 | The Game (aside); Resolve and the two decks | "Resolve for the moments worth an extra effort." | Same | Wording |
| E06 | Magic and discovery | Repeated use of a property can make it less effective and may affect others who rely on it. Reach and recovery are open. | `design/magic/collective-resistance-and-defensive-saturation.md` | Owner-established effect; scope open |
| E07 | Magic and discovery | Four things decide feasibility: two belong to people, two to circumstances. Some procedures are routine for one person; others go better with help. | `design/magic/magic-player-chapter-0.1.md` (draft) | Draft |
| E08 | The Game; campaign copy | Ordinary injury limits what a character can do, not what they know. Consequences "keep mattering". No exceptionless law is stated. | Editorial | Wording |
| E09 | Adventures | Each premise has a different objective; most offer more than one way through. No comparison with other games and no universal outcome claim. | Editorial | Illustrative premises |
| E10 | Running Aevor | Roll when either result would change the situation. Access and competence find what they plausibly can; nothing hands a clue to someone with no way to reach it. | `design/declarative-roleplaying.md` | Approved direction |
| E11 | The character record; `sheet.fsx` | Resolve is the value most likely to change during play. Routine kit is ordinarily assumed. One page is a design target. | Sheet specimen S1 | Design specimen |
| E12 | Card specimens; `cards.fsx` | A definition whose text the renderer would alter fails the build. `cards.test.fsx` covers label parsing, unknown ids, deck, status, version and canonical text. | `assets/cards/definitions/prototypes.json` | Prototype, labelled |
| E13 | The Game, opening | States what is kept small and what is written as sentences, in place of a broad comparative claim. | Editorial | Wording |
| E14 | Six dossiers | Nine passages removed or reworded after a claim-by-claim check of the Draws, Company and Horizon text against the character bible. | `docs/art/recurring-character-bible.md` | Reconciled |

### E14 detail

No dossier claim contradicted a source. These had no source and were removed or reduced to what the bible supports:

- **Jack Mercer:** the invented case details ("the delivery nobody ordered, the tenant nobody has met"); "largely to annoy the professor" now reads "to annoy the scholar", as in the bible.
- **Isaiah Brooks:** "someone he cares about has found it first" (an invented pattern of past events); the silence habit, replaced by the bible's spectacles tell.
- **Isabel Reyes:** "that no client asked for".
- **Professor Edmund Hale:** an existing "list of accounts"; "answers every letter, remembers every student"; "knows precisely which archive to write to"; half-learned languages.
- **Eleanor Voss:** the price of borrowing her employer's bench; the implied friction with the investigator and the historian; "asks twice".

Kept as inference from supported facts, not as canon: the short characterisations of how each person works with others. The Horizon paragraphs remain marked on the page as possibilities.
