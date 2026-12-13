# VP04 checkpoint: front page refinement, increment 1

2026-12-12. This increment implements the refinement requirements in `docs/website/front-page-art-direction-and-refinement-requirements.md` (WEB-FP-001–015), under OD-WEB-013.

## What can the owner visit and see now?

Until this branch is merged and the deploy workflow succeeds, https://aevor.kevinmmiller.us/ still shows the `before/` state. Once deployed, the same address shows the `art/` state: the refined layout with the first five approved images. The site stays noindex.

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

## Increment 2: first approved artwork (2026-12-12)

The owner attested that every image in the repository was generated with AI the owner ran (ART-ORIG-019). A private review build, never deployed, showed five candidates in place, and the owner then approved those exact files for publication. They are recorded in `docs/art/approval-register.json`.

| Slot | Original (SHA-256 prefix) | Published web file | Size |
|---|---|---|---|
| VP-A01 hero, wide | INC-0049 (`328b8bfb3ef2`) | INC-0049-WB01, cropped to remove generated shop-sign lettering (ART-ORIG-015) | 183 KiB of 500 |
| VP-A01 hero, phone | same | INC-0049-WB02, skyline and bridge crop | 89 KiB of 250 |
| VP-A03 Characters | INC-0140 (`c10211b0b578`) | INC-0140-WB01 | 116 KiB of 250 |
| VP-A04 Adventures | INC-0109 (`59ac6e31b180`) | INC-0109-WB01 | 115 KiB of 250 |
| VP-A05 The Game | INC-0123 (`39e2d9571e70`) | INC-0123-WB01 | 119 KiB of 250 |
| VP-A06 World | INC-0018 (`d34bd679f024`) | INC-0018-WB01 | 120 KiB of 250 |

The web files are mechanical derivatives: crop, resize and WebP encoding, with no generative edit. The manifest records each one with its parent and hash, and the build's gate checks those hashes.

Candidates I set aside, on policy grounds:
- INC-0048: listed under ART-ORIG-016 (an object from a real culture, used as a curio).
- INC-0133: shows part of the Chicago Theatre sign (ART-ORIG-015).

Measured with the art in place (local build; captures in `art/`):

- **Text contrast over the actual pixels:** I hid each text element, captured what lies behind it, and compared the text colour with every pixel.
  - The worst case for all hero and gateway text, in both themes at 1536, 1280 and 390 wide, is 5.49:1 (Archive eyebrow).
  - Gateway descriptions are at least 9.49:1, and titles at least 13.2:1.
  - The first measurement failed in Midnight on desktop: eyebrow 1.20:1, body 1.49:1, title 2.95:1. The fix holds the Midnight shade at 96% under the whole copy column.
- **Image downloads (Chromium and WebKit):**
  - At 390×844 the hero downloads only the phone file (90 KiB). At 1536×1024 it downloads only the wide file (183 KiB).
  - The four gateway and World images are lazy. Both browsers' look-ahead still fetched them on this short page: about 470 KiB more in total.
- **Browser acceptance:** 2618/2618 in both Chromium and WebKit.
- **Geometry:** unchanged from increment 1.

## Still blocked

- **Artwork beyond the homepage:** inner pages and the logo still have no approved art.
- **The VP03 briefs:** BRAND-0007, 0015, 0016 and 0017 were not used.
- **OD-WEB-012:** its conditions are moot for VP-A04, which now uses INC-0109.
- **Final art gate (§5 step 5):** needs the owner's review of the deployed page with art.
- **Licence, final logo and commercial launch:** not authorized.
