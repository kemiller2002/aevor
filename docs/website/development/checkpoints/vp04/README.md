# VP04 checkpoint: front page refinement, increment 1

2026-12-12. This increment implements the refinement requirements in `docs/website/front-page-art-direction-and-refinement-requirements.md` (WEB-FP-001–015), under OD-WEB-013.

## What can the owner visit and see now?

Until this branch is merged and the deploy workflow succeeds, https://aevor.kevinmmiller.us/ still shows the `before/` state. Once deployed, the same address shows the `after/` state. The site stays noindex, and no image file is published.

## Fresh captures of the live homepage (WEB-FP-014, first task)

Captured 2026-12-12 17:05 UTC from https://aevor.kevinmmiller.us/, the deploy of `3cdfc2a`. Taken in Chromium emulation, at 1536×1024, 1440×900, 390×844, 320×568 and 430×932, in both themes, with both the first screen and the full page. The data is in `before/geometry.json`, together with the site's own `build-info.json` (composition `site`, Forma 1.6.0, release false).

The current state confirms what the review inferred: no preview banner, a 69px header and the gateway contrast fix in place. Measured problems:

- At 320×568 the main action ends at 604px, below the first screen.
- At 390×844 a decorative scene band of about 230px comes before the eyebrow (heading at 311px).

## Changes

| Requirement | Change |
|---|---|
| WEB-FP-007 copy | Adopted the §4 copy study:<br>• eyebrow "A tabletop roleplaying game · Chicago, 1927";<br>• headline and lead kept;<br>• the engineer/investigator body text;<br>• new gateway sentences;<br>• new World paragraph. |
| WEB-FP-008 actions | The primary hero action uses the brass accent through Forma's action tone (6.39:1 Midnight, 6.9:1 Archive). The secondary action stays a restrained outline. |
| WEB-FP-009 gateways | Each gateway has a title plus one concrete sentence; the italic second line is removed. Body text is start-aligned on every card, the Game card included. Every card has the same forward arrow. |
| WEB-FP-010 phone opening | The scene band is shorter (50vw, was 72vw), with a solid fade under the eyebrow so it never sits on the drawing. Phones shorter than 40rem get an 8rem band. |
| WEB-FP-005 responsive images | A slot may name an approved `narrowAsset`. Both crops must pass the gate, otherwise the whole slot stays unfilled. They render as one `<picture>` with a phone `<source>`. |

Things deliberately left as they were:

- **Header, navigation, theme control and desktop geometry:** WEB-FP-001, 012 and 013.
- **The lower page (WEB-FP-011):**
  - "How a moment plays" already does the job of a worked moment that links to rules, and the campaign section already gives the long-term promise.
  - There are no duplicate action groups.
  - The World plate is still the drawn atlas scene until VP-A06 art exists.

## Measured result (local build, Chromium; `after/geometry.json`)

| Viewport | Heading top | Main action bottom | Second action bottom | Characters top | Main action in first screen |
|---|---|---|---|---|---|
| 1536×1024 | 140 | 497 | 497 | 581 | yes |
| 390×844 | 260 | 591 | 655 | 692 | yes |
| 430×932 | 260 | 591 | 655 | 691 | yes |
| 320×568 | 204 | 559 | 623 | 659 | yes (was no) |

- The desktop hero is 471px high, inside the 410–500px target.
- The phone header is still 69px.
- At 844×390 (landscape phone) the header is still two rows (113px) and the main action is below the first screen. This is not solved.

## Verification

- **Browser acceptance (axe contrast, layout, typography, navigation, both themes):** 2618/2618 checks in both Chromium and WebKit, local build. Firefox runs in CI.
- **Art slot resolver:** `artslots.test.fsx` 18/18. New cases cover unapproved or over-budget narrow crops, a narrow crop without wide art, and the picture markup.
- **Picture selection:** a scratch page with two synthetic files (not artwork, not committed) confirmed that Chromium and WebKit each download only the narrow file at 390px and only the wide file at 1536px.
- **Not done:** physical devices and screen readers. All results above come from browser emulation.

## Still blocked

- **Artwork (WEB-FP-002–004, 006 on real art):**
  - 0 of 198 assets are publication approved, and every in-repository candidate has unverified lineage, which `docs/art/production-workflow.md` says blocks approval.
  - The hero candidate with recorded clean lineage, ENV-0004-V001, exists only in the private archive (`binaryTransferred: false`).
  - OD-WEB-012's conditions are unmet.
  - BRAND-0007, 0015, 0016 and 0017 have no candidates yet.
- **Final art gate (§5 step 5):** open until approved hero and feature art is in place.
- **Licence, final logo and commercial launch:** not authorized.
