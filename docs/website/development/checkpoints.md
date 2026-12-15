# Website checkpoint history

Visual and verification history for the Aevor website preview. Each entry separates implementation, verification, creative approval and public release. Screenshots are actual Chromium renders captured by `website/tests/screenshots.mjs`; the full matrix (every route × 7 widths × 2 themes × 3 browsers) is in each CI run's `aevor-website-evidence-<browser>` artifact.

Records kept alongside: [capability register](capability-register.json), [owner decision queue](owner-decision-queue.md), [known defects](known-defects.md). Route inventory: `dist/build-info.json` (generated).

---

## 0.1 — PR #11 baseline, verified and corrected (2026-12-07)

**Baseline found.** PR #11 (`chatgpt/website-foundation-01`, 2 commits on main `15040f7`) built unchanged once a .NET 10 SDK was present: both pinned Forma 1.3.1 hashes match the published release, BrandCompiler passed its contrast gates, and the three pages rendered. Its workflow had never run (the repository had no Actions runs at all). Browser checks on the unchanged build: 60/61 in Chromium; the only failure was the missing 404.

| PR #11 as built, Midnight, 1440 px | PR #11 as built, Archive, 390 px |
|---|---|
| ![PR #11 homepage, dark, 1440 px](checkpoints/0.1-pr11-baseline/home--dark--1440.png) | ![PR #11 homepage, light, 390 px](checkpoints/0.1-pr11-baseline/home--light--390.png) |

Visible defects in the baseline: system fonts (Georgia/Arial), an empty right half in the hero, a doubled rule above the index (Forma defect, [forma#222](https://github.com/kemiller2002/forma/issues/222)), and an inverse footer that renders as a bright parchment band in Midnight.

**Corrections (implemented, commits `4ef715f`, `836d9b8`).**
- One Forma shell for all pages (`website/generate.fsx`), branded `404.html`, `noindex` on non-release builds, generated route inventory.
- `verify.fsx` artwork gate: every image or media file in the output must hash to a `publication_approved` manifest entry (negative-tested with a logo candidate SVG: build fails).
- Browser acceptance in Chromium, Firefox and WebKit in CI; actions pinned to commit SHAs; SDK pinned in `website/global.json`. No Pages deployment anywhere.

**Verification (actual runs).**

| Check | Result |
|---|---|
| Local build (`bash website/build.sh`, .NET SDK 10.0.404) | pass |
| CI run [47920195282](https://github.com/kemiller2002/aevor/actions/runs/47920195282) at `836d9b8` | build pass |
| Browser acceptance, CI: Chromium 153.0.8010.12 / Firefox 155.0 / WebKit 26.6 | 61/61, 61/61, 61/61 |
| Checks per browser | axe-core 4.10.3 WCAG 2.0–2.2 A/AA tags in both themes (0 violations), theme surface colours, console and request errors, horizontal overflow at 320/375/390/768/1024/1440/1920 px, skip link first and visible, focus indicator, skip link moves focus, no-script content and navigation, no running animations under reduced motion, branded 404 |

Not verified: real mobile Safari, screen readers, 200%/400% zoom and text-spacing overrides, performance budgets.

---

## 0.2 — First Aevor identity (2026-12-07)

**Implemented (commit `d21fa16`).** Candidate brand typography (Cormorant Garamond display, Source Sans 3 reading and controls, self-hosted, SIL OFL 1.1) through Forma's brand manifest; a recomposed homepage using only Forma components (hero with aside statement, split, steps, callout, surface-toned section, statement, CTA); page-tone footer with navigation. Every gameplay statement is limited to approved design documents (`design/mechanics/resolve-and-d20.md`, `design/mechanics/cards/two-deck-architecture.md`, `design/declarative-roleplaying.md`, `design/campaign-first-play.md`, `design/victory-and-diversity-of-challenge.md`) and the page says the numbers and cards are prototypes.

| Midnight, 1440 px | Archive, 390 px | Midnight, 320 px |
|---|---|---|
| ![0.2 homepage, dark, 1440 px](checkpoints/0.2-identity/home--dark--1440.png) | ![0.2 homepage, light, 390 px](checkpoints/0.2-identity/home--light--390.png) | ![0.2 homepage, dark, 320 px](checkpoints/0.2-identity/home--dark--320.png) |

Interior pages pick up the identity but keep PR #11's thin copy: [World, Midnight](checkpoints/0.2-identity/world--dark--1440.png), [Game, Archive](checkpoints/0.2-identity/play--light--1440.png).

**Visual change.** Above the fold the page now says what Aevor is, where it starts and what you do, and the empty right half carries a statement that sets up the Spatial Dissonance idea without artwork. Below it, a worked four-step sequence explains play in place of the PR #11 directory index. Section rhythm alternates page and surface tones, and the doubled rule is gone because the composition no longer pairs the two Forma components.

**Verification.** Local Chromium acceptance 61/61; CI results for this commit are reported on PR #12.

**Self-review against the governing documents (not creative approval).**
- WEB-HOME-001/004/007/011/012: met as written. WEB-HOME-005 (character concepts) and WEB-HOME-006 (real card examples) not yet: no approved card faces or character art.
- WEB-HOME-008: the primary action goes to the gameplay explanation, not to a playable introduction, because none exists (no dead CTA).
- Brand rubric: typographic restraint, no occult clichés, no card grid. Still generic: plain text wordmark, no ornament, no imagery. These need approved assets (WEB-LOG, WEB-LAUNCH-009).
- WEB-ID-019 (three homepage composition studies) not yet delivered; the current homepage is closest to the mystery-led direction.

**Not done: creative approval, publication, public release.** Fonts, copy, wordmark and composition are candidates for owner review.

---

## L01/L02 — Shared shell progression (2026-12-08)

L01 merged in PR #15. [Pre-merge CI](https://github.com/kemiller2002/aevor/actions/runs/47970235395) passed build and Chromium/Firefox/WebKit; deploy skipped for PR. Main run was in progress when L02 began. See [L01 record](l01-header-navigation.md). L02 candidate: [footer implementation and evidence requirements](l02-footer-navigation.md). Visual review and new CI results pending.

---

## L03 / L04: layout system and typography (2026-12-10)

Forma's layout and type contracts are now enforced with 22 more browser checks per route, and the candidate fonts are evaluated in a development-only specimen. There is no new CSS and no change to page content. Details, requirement matrix and findings: [l03-l04-layout-typography.md](l03-l04-layout-typography.md).

| Specimen, Midnight, 390 px | Specimen, Archive, 1440 px |
|---|---|
| ![Typography specimen, dark, 390 px](checkpoints/l03-l04/specimen--dark--390.png) | ![Typography specimen, light, 1440 px](checkpoints/l03-l04/specimen--light--1440.png) |

**Verification.** CI run 48579616848: 543/543 checks in each of Chromium 153, Firefox 155 and WebKit 26.6.

**Not done: creative or typography approval.** The fonts and metadata face await OD-WEB-004 and OD-WEB-007.

## V01–V03 visual redesign: deployed 2026-12-10

**Status:** Implemented, Verified and Deployed; owner approval of the direction is pending (OD-WEB-008; since approved with refinement on 2026-12-10).

- **Merge:** PR #18 merged as `4e1d13c`. PR #19's commits came in with it, so GitHub closed #19 as merged.
- **Pre-merge CI:** run 48611710373 passed the build, Chromium, Firefox and WebKit jobs.
- **Deploy:** run 48613417373 on `main` passed build, all three browser jobs and deploy.
- **Live check:** the following routes all return HTTP 200, carry the editorial masthead and are `noindex`:
  - `/`
  - `/world/`
  - `/world/chicago/`
  - `/world/hidden-knowledge/`
  - `/play/`
  - `/about/`
- **Live capture:** `checkpoints/v02/live-world--dark--1440.png`.
- **Before/after:** `checkpoints/v01/baseline-*.png` against `checkpoints/v02/*.png`.

## V04/V05: deployed 2026-12-10

**Status:** Implemented, Verified, Deployed. Owner approval of the direction was pending at the time (OD-WEB-008; approved with refinement on 2026-12-10).

- **Merge:** PR #20 was merged as `b9e3222`.
- **CI before merge:** run 48618392433 passed in Chromium, Firefox and WebKit.
  - It includes the fix for the blocked-web-font check, which now reads each font's load status instead of relying on `FontFaceSet.check()`.
- **Deploy:** run 48619942119 on `main` succeeded.
- **Live check:** these three pages return HTTP 200 and include the atlas contents and the ruled openings:
  - `/world/`
  - `/world/chicago/`
  - `/world/hidden-knowledge/`

## V05b: subject expressions and owner decisions (2026-12-10)

**Status:** Implemented, Verified, Deployed. The overall direction is owner approved (OD-WEB-008, with refinement); this increment's individual treatment awaits visual review.

- PR #21 merged as `cd49f74`, after three-browser CI run 48640786194 passed (Chromium, Firefox, WebKit).
- Deploy run 48642265241 succeeded.
- Live check: `/`, `/world/`, `/world/chicago/`, `/world/hidden-knowledge/`, `/play/` and `/about/` all return 200 with `noindex`.
  - The World atlas and Chicago carry `data-aevor-expression="atlas"`.
  - Hidden knowledge carries `data-aevor-expression="occult"` and the hanging numeral.

## V06 and Forma 1.4.0 (2026-12-10)

**Status:** Implemented, Verified and Deployed. Visual review of these individual treatments by the owner is pending.

- **Merge.** PR #22 was merged as `a4fe54e`. Before the merge, three-browser CI run 48651844300 passed in Chromium, Firefox and WebKit.
- **Deploy.** Run 48653598175 succeeded.
- **Live pages.** `/`, `/world/`, `/world/chicago/`, `/world/hidden-knowledge/`, `/play/` and `/about/` all return 200 with `noindex` and `data-forma-align="center"`.
- **Game page.** `/play/` carries `aevor-lessons`.
- **Forma stylesheet.** The live `assets/forma/forma-marketing.css` sha256 is `411505ec…174d`, which matches the Forma v1.4.0 release.
- **Evidence.** Live screenshot: `checkpoints/v06/live-play--dark--1440.png`.

## Owner visual review (2026-12-10)

The owner wrote "I approve everything" after reviewing the deployed preview.

**Recorded as Visually reviewed and Owner approved** (deployed at `a4fe54e`):
- V02/V03 editorial masthead, colophon and identity layer, now on the Forma 1.4.0 editorial variant;
- V04 World atlas contents;
- V05 article openings;
- V05b subject expressions, including the occult treatment of Hidden knowledge;
- V06 Game learning layout.

Also recorded as approved: OD-WEB-004 (typography).

**Not covered by this approval:**
- The owner was asked to confirm the items that need a specific choice. Answers:
  - OD-WEB-007: Source Sans 3 capitals.
  - OD-WEB-005: Praxis upstream only.
  - OD-WEB-006: artwork not yet; a shortlist is prepared.
  - OD-WEB-001: draft the commercial grant (done; unsigned).
  - Public launch: the site stays `noindex`.
- The final logo stays excluded under OD-WEB-008.

## V07: theme choice on Forma 1.5.0 (2026-12-11)

**Status:** Implemented, Verified and Deployed. Visual review of the control by the owner is pending.

- **Merge.** PR #25 was merged as `c7b19f4`. Before the merge, three-browser CI run 48687052614 passed in Chromium, Firefox and WebKit.
- **Deploy.** Run 48688188193 succeeded.
- **Live pages.** All six routes return 200 with `noindex`. Each loads `forma-theme-bootstrap.js` and ships the control `hidden`.
- **Bootstrap file.** The live `forma-theme-bootstrap.js` sha256 is `8b1d93ca…10ee8ee`, which matches the Forma v1.5.0 release.
- **Live behaviour.** In a light-OS browser, choosing Midnight on `/world/` and then opening `/play/` gives `data-forma-theme="dark"`, a body surface of `rgb(23, 28, 34)` and `aevor-theme` = `dark` in storage.
- **Evidence.** Live screenshot: `checkpoints/v07/live-play--chose-midnight--1440.png`.

## PX01: compact masthead (2026-12-11)

**Status:** Implemented, Verified and Deployed. The owner has not yet reviewed the compact proportions.

- **Merge.** PR #26 was merged as `9f64cc5`. Before the merge, three-browser CI run 48778878588 passed in Chromium, Firefox and WebKit.
- **Deploy.** Run 48780410380 succeeded.
- **Live pages.** All six routes return 200 with `noindex`. Home carries `data-aevor-masthead="full"` and the five interior routes carry `compact`.
- **Live measurement.** At 390x844 on `/world/hidden-knowledge/`, the local navigation ends at 354px and the h1 starts at 401px. Both match the local measurement.
- **Evidence.** Live screenshot: `checkpoints/px01/live-hk--dark--390.png`.

## DS1 to DS5: descriptive website for experienced players (2026-12-14)

**Status:** Implemented, Verified and Deployed. The owner has not yet reviewed the new pages. No independent player review has taken place.

- **Merge.** PR #36 (documentation baseline) was merged as `d86162a`. PR #37 was merged as `9a9c4bf` from head `faca2b2`. Before the merge, three-browser CI passed in Chromium, Firefox and WebKit on both the site and specimen builds.
- **Deploy.** Run 49192127520 succeeded.
- **Live pages.** Thirteen routes were checked and return 200 with `noindex`: home, `play/`, `play/resolve-and-cards/`, `play/character-sheet/`, `play/running-aevor/`, `characters/`, `characters/eleanor-voss/`, `world/`, `world/chicago/`, `world/hidden-knowledge/`, `adventures/`, `adventures/campaigns/` and `about/`. `assets/brand/editorial.css` returns 200.
- **Live measurement.** Five routes were loaded at 390px and 1440px in the Midnight theme with no horizontal overflow.
- **Corrections made during CI.** Firefox overflowed at 200% root text on the Resolve timeline and on the Characters roster. Both were fixed before the merge (`066d34a`, `faca2b2`).
- **Evidence.** Local captures: `checkpoints/desc01/` and `checkpoints/desc02/`. Live captures: `checkpoints/desc03/`.
- **Unchanged.** The cinematic homepage, its approved artwork and the `noindex` controls.

**Open for the owner:**
- Deck colours on the card specimens follow the existing prototype definitions and are provisional.
- The character record is a blank S1 layout specimen. No Folio print output was produced; the page has a print stylesheet instead.
- Interior pages carry no artwork. Needs are queued as AEV-ART-FU-0033 to 0035.
- All numbers remain undecided and none are published beyond what the prototype card definitions already state.

## Artwork approval: 27 assets (2026-12-14)

**Status:** Owner approved and recorded. Nothing new is placed on a page or deployed by this entry.

The owner wrote "I approve the artwork" and, when asked which artwork, chose the 27 assets that were `awaiting_review`. Each now has its own entry in `docs/art/approval-register.json` and is `publication_approved` in `docs/art/asset-manifest.json` (38 approved assets in total).

- **In the repository (21):** AEV-ART-INC-0124, 0125, 0127 to 0133, 0136 to 0138 and 0141 to 0149.
- **In the private owner archive only (6):** AEV-ART-ENV-0001-V001, ENV-0004-V001, ENV-0015-V001 and ENV-0009-V001 to V003. These cannot be published until their bytes are transferred and verified.

**Not covered by this approval:**
- Page placement, crops, web derivatives and alt text. Each placement still needs a slot and its own review.
- Licence, rights review or commercial release (ART-ORIG-010).
- The open QA recommendations. The QA register still recommends localized correction (R1) for 7 of the 21, substantial revision (R2) for 11, and complete regeneration (R3) for INC-0127, INC-0138 and INC-0142. The owner's approval stands over those recommendations; they are listed so the choice is visible.

## ART01: interior artwork placements (2026-12-14)

**Status:** Implemented, Verified, Deployed and Owner approved (crops approved 2026-12-14).

- **Merge.** PR #38 was merged as `52e91bb` after three-browser CI passed on `7baae8b`.
- **Deploy.** Run 49200407210 succeeded.
- **Live pages.** The five pages and six dossiers each serve their approved derivative with a 200.

The owner wrote "Do placements for interior pages" after approving the parent assets the same day. Eleven web derivatives were made by crop and resize only (`scripts/web-derivatives.py`, no generative edit) and placed through the existing art-slot gate.

| Slot | Page | Derivative | Parent brief |
|---|---|---|---|
| IN-GAME | The Game | AEV-ART-INC-0132-WB01 | Examining an instrument |
| IN-GM | Running Aevor | AEV-ART-INC-0137-WB01 | A shadow that does not match |
| IN-ROSTER | Characters | AEV-ART-INC-0133-WB01 | Character ensemble |
| IN-WORLD | World | AEV-ART-INC-0144-WB01 | Spatial impossibility interior |
| IN-MAGIC | Magic and discovery | AEV-ART-INC-0146-WB01 | Controlled experiment observation |
| CH-eleanor-voss | Eleanor Voss | AEV-ART-INC-0145-WB01 | Portrait crop of her reference sheet |
| CH-jack-mercer | Jack Mercer | AEV-ART-INC-0147-WB01 | Portrait crop of his reference sheet |
| CH-isaiah-brooks | Isaiah Brooks | AEV-ART-INC-0131-WB01 | Portrait crop of his reference sheet |
| CH-isabel-reyes | Isabel Reyes | AEV-ART-INC-0141-WB01 | Portrait crop of her reference sheet |
| CH-lillian-chen | Dr. Lillian Chen | AEV-ART-INC-0124-WB01 | Portrait crop of her reference sheet |
| CH-edmund-hale | Professor Edmund Hale | AEV-ART-INC-0136-WB01 | Portrait crop of his reference sheet |

- **Decorative.** Every plate is `aria-hidden` with empty alternative text, and no text depends on a picture.
- **Test change.** The dossier check used to require zero images. It now allows at most one approved, decorative slot image.
- **Not placed.** INC-0127, INC-0138 and INC-0142 (QA recommends regeneration); INC-0149 (it has a printed age and "Magical Researcher", which conflict with the character bible); the performer sheets INC-0125, 0128 and 0129 (not one of the six roster characters); and the six archive-only ENV assets.
- **Open QA.** Seven of the placed parents carry an R2 recommendation and four carry R1. The crops avoid sheet labels and neighbouring panels but do not correct anything.
- **Evidence.** `checkpoints/art01/`.

## ART02: artwork on the remaining pages (2026-12-14)

**Status:** Implemented, Verified, Deployed and Owner approved (crops approved 2026-12-14).

- **Merge.** PR #40 was merged as `c2f8915` after three-browser CI passed on `4657bc7`.
- **Deploy.** Run 49208799984 succeeded.
- **Live pages.** All six pages serve their approved derivative with a 200 and keep `noindex`.
- **Test correction.** WebKit raised an internal error twice in the footer link test when the test left a page that was still fetching its image. The test now waits for the destination to settle; the check is unchanged.

The owner wrote "Add art to the remaining pages". Six more web derivatives were made the same way as ART01 (crop and resize only) from already approved parents.

| Slot | Page | Derivative | What it shows |
|---|---|---|---|
| IN-CHICAGO | Chicago, 1927 | AEV-ART-INC-0141-WB02 | Sketching a facade with the skyline behind |
| IN-RESOLVE | Resolve and the two decks | AEV-ART-INC-0147-WB02 | A hand of cards at a cafe table |
| IN-SHEET | The character record | AEV-ART-INC-0147-WB03 | A satchel, notebook, watch, camera and bundled papers |
| IN-CAMPAIGNS | Long campaigns | AEV-ART-INC-0136-WB02 | Watching the city from a rooftop apiary |
| IN-ABOUT | About Aevor | AEV-ART-INC-0145-WB02 | Taking notes at an instrument bench |
| IN-WAREHOUSE | The Warehouse That Remembered | AEV-ART-INC-0143-WB01 | A hand whose shadow does not match |

- **Coverage.** Every page of the site now carries at least one approved image.
- **Size.** Five of the six are panels cut from reference sheets, about 600px wide, so they are shown as inset plates no wider than 30rem.
- **Repetition.** IN-WAREHOUSE and IN-GM show two versions of the same subject. Each recurring character now appears in more than one picture.
- **Still not placed.** INC-0127, INC-0138, INC-0142, INC-0149, the performer sheets and the archive-only ENV assets, for the reasons given under ART01.
- **Evidence.** `checkpoints/art01/local-remaining--dark--1440.jpg` and `--390.jpg`.

## Crop approval (2026-12-14)

The owner wrote "I approve the crops" after the ART01 and ART02 placements were live. All 17 web derivatives placed on interior pages are recorded as crop-approved in `docs/art/approval-register.json`.

**Not covered by this approval:** the open QA recommendations on the parent assets, and any licence, rights review or commercial release (ART-ORIG-010).

## DQ01 to DQ03: editorial corrections and decision examples (2026-12-14)

**Status:** Implemented, Verified and Deployed. The owner has not yet reviewed the new copy. No cold-reading review by a player or GM has taken place.

Source: the requirements in PR #39 (`docs/website/descriptive-site-editorial-quality-and-discovery-requirements.md`), read from its branch. PR #39 and PR #42 were still open when this was deployed.

- **Merge.** PR #41 was merged as `5954ad6` after three-browser CI passed on `85f5210`.
- **Deploy.** Run 49293460679 succeeded.
- **Live check, text present.** `play/` carries "Aevor at a glance", "The pump house, in four decisions" and the table relating the five parts of the system. `characters/` carries the five further concepts, the dossiers carry a reason to play each person, `play/character-sheet/` carries the harbor pilot entries and `adventures/campaigns/` carries the before and after record.
- **Live check, text gone.** "Death is possible and uncommon", "refuse to leave to chance" and "for everyone, everywhere it is used" no longer appear.
- **Unchanged.** The homepage, artwork, routes and `noindex`.
- **Record.** Each changed claim and each new example is listed with its basis in `claim-source-record.md`.

**Still open from the same requirements:** the cold-reading review (WEB-DQ-040), the first-viewport and both-theme audit of every route with new captures (WEB-DQ-033, 035, 037), and card backs or further specimens (WEB-DQ-022).

## DQ04: every-route audit and cold-reading corrections (2026-12-14)

**Status:** Implemented and Verified locally and in CI. The merge and deployment revisions are in the pull request that carries this entry. The owner has not reviewed the new wording.

- **Audit.** `website/tests/audit.mjs` loads all 19 routes at 390, 844 (landscape phone) and 1440 pixels in both themes: 114 cases. It checks horizontal overflow, that the page title and some body text sit in the first viewport, that long text stays under 80 characters per line and at 15 pixels or more, that no image is broken or enlarged past its file size, and that heading levels do not skip.
- **Audit result.** 108 of 114 clean on the first run. Fixed: body text ran to 96 and 98 characters per line on About (desktop) and Adventures (landscape phone). After the fix 112 of 114 are clean.
- **Audit finding left open.** On Adventures at 1440 pixels the starter-adventure image (`AEV-ART-INC-0109-WB01`, 960 pixels wide, slot VP-A04) is shown about 1320 pixels wide. A larger derivative would be a new asset and needs the owner's approval, so none was made.
- **Evidence.** `checkpoints/dq04/first-viewports-light-1440.jpg`, `-light-390.jpg` and `-dark-844.jpg` show the first viewport of every route.
- **Cold reading (WEB-DQ-040).** One independent reading of the 18 interior pages from an experienced player's and an experienced GM's point of view, done by a reviewing agent and not by a person. It found no em dashes and no purchase or download claims. It is not a substitute for the independent player review, which is still open.
- **Corrections made from it.** A comparison with "most games" removed; "shared resource" explained as shared between two uses with each player keeping their own tally; "No arithmetic at the table" replaced, since a roll adds a rating to the die; "no mandatory class ladder" made consistent with "no classes"; a broken sentence in the first paragraph of The Game repaired; "section" explained where The Game first uses it; two review-style disclaimers removed from character prose; four phrases that pointed at other games' tools softened; two untested claims restated as intent; "ledger" contradiction removed; "die" and "dice" made consistent; six British spellings and one date format changed to American usage.

**Raised by the reading and not changed, because each needs the owner or an unsettled rule:**

- Whether the six recurring characters will be ready-made playable characters. The roster says they are "examples, not a list to choose from" while each dossier says "Choose Eleanor if".
- The headline "Depth without the bookkeeping." The reading called it stronger than the page supports.
- The World card specimen cannot be understood without knowing who draws, when, and what a rewarded action earns. None of that is settled, and no procedure was invented.
- Questions the pages do not answer: how Resolve is regained, how Agency cards are obtained and whether they are used up, who sets difficulty, how a fight is sequenced, whether other characters spend Resolve, group size and session length, how Prohibition, organized crime and segregation figure in 1927 Chicago, and how a visitor can follow development.
- Repetition inside each dossier (the same detail in two or three fields) and the repeated example labels. Changing these means rewriting character prose against the character bible.
- The frequent "this, not that" headings.
- Only Jack Mercer has a stated age.
- The starter-adventure page is short and generic.

## Status wording removed (2026-12-15)

The owner wrote: "Remove all text that talks about prototype or not playable. This is the beginning of the marketing site and not needs to explain what is usable and not at the moment." PR #45 removed the status callouts, the About development table, the footer preview note, the card status mark and the per-page caveats, and was merged as `fd60ea0` after three-browser CI passed. Labels that mark an example as an illustration were kept. `noindex` is unchanged.

This instruction is later than, and takes precedence over, earlier requirement text that asks for visible prototype, version or "not playable" wording (for example WEB-IMAG-015, 034 and the About row of the WEB-IMAG matrix).

## IM01 and IM02: invitations to imagine (2026-12-15)

**Status:** Implemented and Verified locally. Merge and deployment revisions are in the pull request that carries this entry. Human response is unvalidated: no reader has been asked what they would play or run.

Source: `docs/website/player-imagination-and-adventure-inspiration-requirements.md`, read from the branch of PR #46, which was still open.

| Requirement | Route | What changed |
|---|---|---|
| WEB-IMAG-034 | `play/#decks` | Both card faces (The Missing Piece, A Moment of Clarity) are rendered inline with a caption each, from the canonical definitions. Adapted from PR #42, without status wording. Checked at 320, 390 and 1440 pixels, both themes, without JavaScript. |
| WEB-IMAG-037 | `play/`, `play/character-sheet/`, `characters/` | "No classes" replaced with the non-gating specialization direction from `design/character-development-and-mechanical-simplicity.md`. No implementation decided. |
| WEB-IMAG-037 | `world/` | "Their own natural laws" replaced: the same fundamental laws hold, under different conditions (`design/cosmology/immutable-laws.md`). |
| WEB-IMAG-007 to 009 | `/` | Hero artwork and layout unchanged. The four-step tutorial is replaced by four pursuits (build, travel, find out, reconcile), each linked to a substantive page. Gateway and world copy now invite the visitor's own character and campaign. |
| WEB-IMAG-010, 011, 013 | `characters/` | The original-character invitation and five sparks now follow the roster directly, before the essays. One spark is an ordinary non-specialist with a family motive; two have no uncanny element. "Choose Eleanor if" became "Play someone like Eleanor if". |
| WEB-IMAG-016, 018 | `world/chicago/` | A fictional possibility beside three field notes (tunnels, radio, libraries). The first needs nothing uncanny. The ledger says these are fiction. |
| WEB-IMAG-017 | `world/#beyond-title` | Four ways out of the city: an apprentice exchange, an expedition, a passage, a negotiation. Labeled as illustrations with no route promised. |
| WEB-IMAG-021 to 025 | `world/hidden-knowledge/` | Opens with what four different people want from the extraordinary. Adds "Two open questions" (conditions of an observed effect; a new use for a known one) as observed, supposed and next, and "Whose knowledge is it?" on sharing and selling. All effects are labeled hypothetical. Nothing was taken from the provisional procedure catalogue. |
| WEB-IMAG-038 | Home to Chicago to Magic | The radio technician on the homepage links to Chicago; the radio note links to the first open question on the Magic page. |

**Checks.** `bash website/build.sh` verified 20 pages. Chromium acceptance: 1210 of 1210 on six changed routes and 866 of 866 on the world routes and home.

**Not done yet from these requirements:** inline links in each dossier (014), the filled-in sheet in the real sheet structure (015), the Warehouse rewrite (027), GM springboards (028, 031), campaign directions and group ambitions (029, 030), the Game page restructure (033, 035, 036), the remaining journeys (038), the 390 by 844 first-viewport review (040), the acceptance matrix review (042) and reader feedback (041). PR #42 is superseded by the card pair here and can be closed by the owner.

## IM03: springboards, campaign directions and journeys (2026-12-15)

**Status:** Implemented and Verified locally. IM01 and IM02 (PR #47) were merged as `5b5c08f` after three-browser CI passed; PR #45 was deployed by run 49591273105. Human response is unvalidated.

| Requirement | Route | What changed |
|---|---|---|
| WEB-IMAG-027 | `adventures/the-warehouse-that-remembered/` | The introduction now names the circumstance (a warehouse worker has not come home; someone has asked for help), the people with a stake, and two approaches: through the people or through the place. Only facts already cleared as player-facing were used (`docs/website/player-facing-copy-and-page-specification.md`). No solution, no scene detail from the playtest script. |
| WEB-IMAG-028, 031 | `play/running-aevor/` | A second compact situation, "The ballroom without a band", with four independent motives and nothing uncanny. The cold store stays. Both link onward to the premises on Adventures. |
| WEB-IMAG-029 | `adventures/campaigns/#directions-title` | Three campaigns that could follow the surveyor's discovery: a business, a return expedition, a reconciliation. Each changes what the group does, with a constraint. |
| WEB-IMAG-030 | `adventures/campaigns/#ambitions-title` | Three group ambitions: an enterprise, an inquiry, a community, each noting how an earlier gain enables it. |
| WEB-IMAG-014 | Six dossiers | Each dossier ends its horizon with one inline link to a concrete possibility elsewhere: Eleanor to the radio note, Jack to the Warehouse, Isaiah to the ballroom, Isabel to the tunnels, Lillian to medicine, Edmund to the bequest. |
| WEB-IMAG-038 | Journeys | Character first: Eleanor, Chicago radio note, first open question on Magic, and back from the radio note to Eleanor. GM first: the ballroom, Isaiah, and back from his dossier. World first: the libraries note to Adventures. |

**Checks.** `bash website/build.sh` verified 20 pages. Chromium acceptance: 1370 of 1370 on seven routes after one reading-order failure on Running Aevor was fixed by giving each onward link its own line.

**Still open:** the filled-in sheet in the real sheet structure (015), the Game page restructure (033, 035, 036), the 390 by 844 first-viewport review (040), the acceptance matrix review (042) and reader feedback (041).

## IM04, first part: the filled-in record and the phone first screen (2026-12-15)

**Status:** Implemented and Verified locally. IM03 (PR #49) was merged as `b823baf` after three-browser CI passed. Human response is unvalidated.

| Requirement | Route | What changed |
|---|---|---|
| WEB-IMAG-015 | `play/character-sheet/` | The harbor pilot's lines are now written into the real record, rendered by the same `sheet.fsx` structure as the blank one (`renderSheet`), replacing the separate prose box. Capability and scope, a condition, knowledge, a possession, access and an obligation sit in their labeled fields. Rating and Resolve are left unwritten. The text below names the decisions each line enables and her own objective. The blank sheet stays, and printing still produces the blank sheet alone. |
| WEB-IMAG-040 | Home, Characters, World, Magic, Adventures, Game at 390 by 844 | Read from captures in both themes. Home, World, Magic and Adventures already put a concrete opportunity in the first screen and an example within two. Characters did not: its opening paragraph now invites the visitor to bring someone of their own and links to the sparks. The Game's first screen states the proposition without an opportunity, and its first exhibit ("Aevor at a glance") begins in the second screen; left for the Game restructure. |

**Evidence.** `checkpoints/im04/local-first-two-viewports-390x844-dark.jpg` (local build, dark theme; the light theme was read and not kept).

**Checks.** `bash website/build.sh` verified 20 pages. Chromium acceptance: 822 of 822 on four routes, after the written lines were raised to the display-type size floor.

**Still open:** the Game page restructure (033, 035, 036), the acceptance matrix review (042), an independent editorial review and reader feedback (041).

## IM04, second part: The Game led by a decision (2026-12-15)

**Status:** Implemented and Verified locally. The first part of IM04 (PR #50) was merged as `e2f7066` after three-browser CI passed. IM01 to IM03 were verified live after deploy run 49605665055. Human response is unvalidated.

| Requirement | Route | What changed |
|---|---|---|
| WEB-IMAG-033, 035 | `play/` | "The pump house, in four decisions" and the table relating the five parts now follow "Aevor at a glance" directly, ahead of the eight principles. Anchors `#scene` and `#together` are unchanged. The opening line now says what players do: go after what they want. |
| WEB-IMAG-036 | `play/#development`, `#knowledge`, `#campaign` | Each gains one concrete aspiration: an engineer who wants a laboratory of her own, a group making an unreliable effect dependable (linked to the open questions on the Magic page), and a link to what a group might build. The other five propositions already carried a decision. |
| WEB-IMAG-033, 036 | `play/#glance` | Three repeated statements of what the game lacks were removed from the summary; each is still said once in its own section. |
| Owner wording | `play/#uncertainty` | Heading changed to "Cast the die when nobody knows." (in PR #50). |

**Checks.** `bash website/build.sh` verified 20 pages. Chromium acceptance: 542 of 542 on `play/` and `world/`.

**Still open:** the acceptance matrix review of every route (042), an independent editorial review, and reader feedback (041).

## IM05: acceptance matrix and independent editorial review (2026-12-15)

**Status:** Implemented and Verified locally. IM04 (PR #50 as `e2f7066`, PR #52 as `946f47e`) is merged; PR #50 was verified live. Human response is unvalidated: no reader outside the project has been asked, and none is claimed.

**Method.** A reviewer that did not write the pages read the built output of all 19 routes against the page-level matrix in the WEB-IMAG requirements, checked every in-content link and anchor, and searched text, metadata and alternative text. Status, version and availability labels were excluded by the owner's later instruction to remove that wording. This is a synthetic review. It can find defects and cannot establish how readers respond.

| Matrix row | Result | Exhibit relied on |
|---|---|---|
| `/` | Pass | "Bring someone with something to want", four pursuits; hero and three entrances kept |
| `/characters/` | Pass | "Who would you bring?" directly after the roster |
| Eleanor, Isaiah, Edmund | Pass | Three futures each; links to the station, the ballroom and the bequest |
| Jack, Isabel | Pass, minor | Jack's draw is a method more than a want; Isabel's link text now matches its destination |
| Lillian | Partial, corrected | Her link led to facts with no possibility; a clinic possibility now stands under Medicine |
| `/world/` | Pass | Four ways out of the city, one of them an exchange of apprentices |
| `/world/chicago/` | Pass | Four possibilities beside the facts, one with nothing uncanny in it |
| `/world/hidden-knowledge/` | Pass | The lamp maker, two open questions, the notebook |
| `/adventures/` and the Warehouse | Partial | Eight pitches; five turn on an unexplained effect and none is a venture. A link to the ballroom premise was added; recasting a pitch is an owner decision |
| `/adventures/campaigns/` | Pass | "One beginning, three campaigns" and group ambitions |
| `/play/` | Pass | Pump house scene early; both card faces inline |
| `/play/resolve-and-cards/` | Pass | The Resolve fork; card text matches `/play/` |
| `/play/character-sheet/` | Pass | Blank and written record in one structure, ratings unset |
| `/play/running-aevor/` | Pass | Cold store and ballroom situations |
| `/about/` | Pass | Four next destinations, no purchase or play claims |

**Corrected in this increment.** A sentence on Adventures promising that entries state whether a scenario exists (none does) was replaced. The Game page no longer says the pump house used all five parts. Running Aevor no longer mentions experience totals, which the sheet says do not exist. The About list of characters is no longer professions only. Remaining development wording was removed from the 404 page, the Magic page, the Chicago ledger and the chronicle caption. The home "Win someone over" link now lands on the scene.

**Open, for the owner.** The same three motifs recur across pages (an unexplained signal, plans that disagree with the ground, an effect that works in one place only). Five of eight adventure pitches are strange phenomena, and "The Room That Never Burned" mentions no fire. The chronicle on Characters follows a second engineer. Jack and Isaiah lack a concrete want in "What draws". Some dossiers repeat a phrase between sections. `AEV-ART-INC-0109-WB01` is still shown above its native size on Adventures at 1440.

**Evidence.** Local captures of 13 routes at 390 and 1440 in both themes (52 images, not committed). Viewport audit: 112 of 114 cases clean; the two findings are the Adventures image above.

**Checks.** `bash website/build.sh` verified 20 pages. Chromium acceptance: 1046 of 1046 on five routes.
