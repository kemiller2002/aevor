# V01: baseline, Echelon comparison and editorial compositions

Status: **Implemented** (captures and prototypes) · **Visually reviewed** by the agent · **Owner approval pending** for the selected direction.

## 1. Live baseline

Captured from https://aevor.kevinmmiller.us/ at deployed commit `928a638` on 2026-12-10, in Chromium 153 (Playwright 1.63):

- 5 routes: `/`, `/world/`, `/play/`, `/about/` and the 404 page.
- 7 widths: 320, 375, 390, 768, 1024, 1440 and 1920 px.
- 2 themes: Midnight (dark) and Archive (light).
- 70 screenshots in total.

Representative captures are kept in `checkpoints/v01/`, including `baseline-world--dark--1440.png` and `baseline-home--dark--390.png`.

### Defect classification

| Class | Observation | Severity |
|---|---|---|
| Identity | The site name is a small sans-serif "Aevor" beside a mono tagline. Nothing about the masthead says "Aevor" rather than "an Echelon product site". | High |
| Echelon resemblance | The header, the mono uppercase eyebrows, the giant left-aligned serif display with an empty right half, and the outline buttons all follow the same pattern as limen.echelonfoundry.com (`echelon-limen--dark--1440.png`). | High |
| Composition | At ≥1024 px, the right 45–55% of every content page is empty. This reads as unfinished, not as deliberate whitespace. | High |
| Editorial structure | There is no contents, no section index, no local navigation, and no secondary reading paths. Sections are stacked headings over single paragraphs. | Medium |
| Typography | Mono metadata (GAP-WEB-007, OD-WEB-007) and SaaS-style buttons conflict with the historical-editorial direction. | Medium |
| Navigation | The primary navigation has 3 items and About is reachable only from the footer. There is no contextual navigation inside a section. | Medium |
| Themes | Midnight and Archive differ only in palette inversion. There is no theme control (Forma #223). | Low (tracked in V07) |

## 2. Compositions

The three compositions are development-only prototypes under `website/prototypes/`. They are never copied into `dist/`.

- Each one renders the same World landing content inside a Forma shell.
- Each one uses the real fonts, Forma 1.3.1 and the compiled Aevor brand.
- They contain no artwork.

To render them, run `node tests/prototypes.mjs` from `website/tests`. This writes 42 captures per browser (3 compositions × 7 widths × 2 themes). None showed horizontal overflow at any width.

| | A: Scholarly editorial | B: Explorers' atlas | C: Sophisticated occult publication |
|---|---|---|---|
| Masthead | Centred, tracked uppercase wordmark between a double rule and a hairline. The dateline is split left and right, the motto is set below, and the navigation sits in a separate band. | Left-aligned wordmark with an italic atlas line, over a ruled index bar. | A volume line above a split band, with the wordmark left and the navigation right. |
| Body | Feature with a drop cap and two columns, an "In this atlas" contents with roman numerals, and three departments separated by hairlines. | Subject index on the left, a framed "plate" with a fine graticule, entries, a route itinerary, and field notes in the margin. | A hanging numeral on a single brass axis, a spread with an italic heading, an inverted epigraph band, and a full-width contents table. |
| Capture | `a-scholarly--dark--1440.png` | `b-atlas--dark--1440.png` | `c-occult--dark--1440.png` |

### Rubric (weights from the redesign brief; agent scores 1–10)

| Criterion | Weight | A | B | C |
|---|---|---|---|---|
| Distinctive identity | 20% | 9 | 7 | 9 |
| Editorial quality | 20% | 9 | 7 | 8 |
| Hierarchy and typography | 15% | 8 | 7 | 9 |
| Navigation and wayfinding | 15% | 7 | 9 | 7 |
| Mobile | 10% | 8 | 6 | 8 |
| Accessibility | 10% | 8 | 8 | 7 |
| Atmosphere | 5% | 6 | 7 | 9 |
| Extensibility | 5% | 8 | 8 | 7 |
| **Weighted** | | **8.15** | **7.35** | **8.10** |

Notes on the scores:

- **B: mobile and atmosphere.**
  - On mobile, the subject index pushes the plate below the fold.
  - The graticule risks becoming the "texture" the brief warns against.
  - Its strength is wayfinding.
- **C: accessibility.** The inverted epigraph band and the decorative petrol numeral need contrast review in forced colors. Its axis system is the most atmospheric.
- **A: atmosphere and navigation.** A reads as the most clearly *editorial* and the least like an Echelon product page. Its weaknesses are atmosphere and the absence of in-section navigation.

## 3. Selected direction (reversible)

**A, Scholarly editorial, as the base, with two borrowed elements:**

1. From B: the subject index becomes the local "World atlas" navigation on documentation-layout pages. PR #19 already introduced that navigation.
2. From C: the hanging brass axis and the italic spread heading, used for article and section openings.

Why this is reversible:

- The masthead is expressed through the Forma editorial masthead variant (Forma #224 / PR #227) plus an Aevor identity layer (`website/brand/identity.css`).
- Composition rules live in Aevor CSS, not in Forma.
- Switching to B or C means replacing that layer, not regenerating content.

This was a **decision made without owner guidance**, recorded as **OD-WEB-008**. **Owner approved with refinement on 2026-12-10:** A is the primary identity; B's atlas concepts serve discovery, navigation, historical material and reference collections; C's occult presentation serves magic, cosmology, supernatural subjects and mysteries. The approval covers the overall direction, not every design decision or the final logo. See WEB-LAY-THM-007..010. The prototypes remain in `website/prototypes/` as the reference for B and C expressions.

## 4. Not done in V01

- **Firefox and WebKit captures of the prototypes.** These have not been run locally; only Chromium is installed here.
- **Forced-colors and screen-reader review of the prototypes.** Not executed. These will be run on the implemented pages instead.

## 5. V02/V03 increment: editorial masthead, colophon and identity layer

Status: **Implemented** and **Verified** in Chromium locally (941/941 acceptance checks). Three-browser CI and deployment are recorded in `checkpoints.md` when complete.

### What changed

**`generate.fsx`**
- The header is emitted with `data-forma-variant="editorial"`. It has three parts:
  - a dateline: "A tabletop roleplaying game" and "The opening setting: Chicago, 1927";
  - the centred text wordmark with the motto beneath it;
  - the primary navigation in its own ruled band.
- About is now a primary destination. It is a real route, so the planned IA exposes it.
- The footer leads with a colophon wordmark.

**`brand/identity.css`** (the Aevor identity layer, replaceable as a whole)
- Masthead: double brass rule; the masthead is static rather than sticky, and scroll padding is reset accordingly.
- Labels: Source Sans 3 tracked capitals replace the platform monospace (interim for OD-WEB-007).
- Sections: hairline section rules; statements set as italic display with a single hairline axis.
- Controls: square typeset buttons.
- Documentation layout: the subject index is set in the display face, and ruled panels replace boxed surfaces.
- Forced-colors rule colours are handled.

**PR #19 content** (World atlas, Chicago, Hidden knowledge and the Game learning guide) is merged into this branch.

### Test changes (no coverage reduced)

- **`layout-shared-edge`:** with the editorial masthead, the shell edge is measured on the ruled navigation band instead of the brand link.
- **`layout-masthead-centred` (new):** checks that the wordmark is centred on that band, within 2 px.
- **Two style fixes found by the existing checks:**
  - `type-display-size-floor` caught Cormorant used below 20 px for the motto and the subject index. Both were raised to 20 px.
  - `footer-preview-status` caught uppercase text-transform changing the footer note's rendered text. The transform was removed.

### Captures

The before/after captures are in `checkpoints/v02/`. The full set is 84 captures (6 routes × 7 widths × 2 themes), regenerated with `node tests/screenshots.mjs v02`.

### Known shortcomings

- At 320 px the masthead occupies about 290 px before content begins.
- The homepage hero is preserved as instructed, so it keeps its left-weighted composition.
- Theme selection (V07, forma#223) is not implemented, so no theme control is shown.

## 6. V04/V05 increment: atlas contents and article openings

**Status:** Implemented. Verified in Chromium locally: 941/941 checks pass.

**World landing.** It now has an "In this atlas" contents list. Each entry has a roman numeral, the destination's title set in the display face, and a one-line description. All three entries link to real routes.

**Openings.** The World landing and both field notes (Chicago, 1927 and Hidden knowledge) open with direction C's single brass rule beside the label, title and lead.

**Type checks caught two problems before commit.** I had set the lead paragraph in italic display, and the contents label as a heading. The L04 role checks (`type-roles`, `type-body-leading`) rejected both, because the lead is a body-text role. I reverted both rather than weakening the checks.

**Captures:** `checkpoints/v04/`.

## 7. V05b increment: subject expressions (OD-WEB-008)

Status: **Implemented** and **Verified** in Chromium locally (941/941). Three-browser CI and deployment are recorded in `checkpoints.md`.

- `generate.fsx` gains an `Expression` type (`Editorial | Atlas | Occult`) on each route. The body carries `data-aevor-expression` for Atlas and Occult; editorial pages carry none. World atlas and Chicago are Atlas; Hidden knowledge is Occult.
- Occult treatment (`brand/identity.css`): a petrol axis instead of brass; a hanging roman numeral left of the axis from 48rem (decorative, `aria-hidden`); italic display headings; the statement becomes an epigraph band, inverted ink in Archive and a petrol-tinted night ground in Midnight (an inverted parchment block glared on the dark page in the first capture); forced-colors borders.
- Atlas pages keep the V04 contents index; further atlas treatments come with V09 (library and reference).
- Evidence: `checkpoints/v05b/`.

## 8. V06 increment: Game learning layout

Status: **Implemented** and **Verified** in Chromium locally (941/941). CI and deployment are recorded in `checkpoints.md`.

- The opening uses the shared `aevor-opening` axis.
- The illustrative scene becomes a scene plate: double brass rules, a tinted ground, an italic display heading, and the four choices from the existing copy set as a dashed list (decorative dashes are hidden from assistive technology). No new rules or lore were added.
- The three steps become an ordered list of lessons. The numerals 01–03 come from a CSS counter in the display face (hidden from assistive technology; the list itself conveys order), so the headings no longer carry "01." text. The heading ids are unchanged, so the learning-guide links still work.
- First run: the choices were set in the display face, which broke the body-role contract (`type-roles`). They now use the body face in italic.
- Evidence: `checkpoints/v06/`.

## 9. Forma 1.4.0: the released editorial masthead

Status: **Implemented** and **Verified** in Chromium locally (941/941). CI and deployment are recorded in `checkpoints.md`.

Forma #224 was completed upstream on PR #227 (merge `a332bca`) and released as **v1.4.0**.

Release hashes, checked against the downloaded files:
- tgz sha256: `a629571421e8feb6a59ebede6025b80f1cb70b6811d9ed24df07b4620b9207b2`
- `forma-marketing.css` sha256: `411505ecbb465521fb92598691079e592632d08d37b7eea79a346f1919e1174d`

Aevor changes:
- **Pins.** `build.sh`, `forma.lock` and `formaVersion` are at 1.4.0.
- **Header attributes.** The header carries `data-forma-variant="editorial" data-forma-align="center"`.
- **Rules now taken from Forma.** The interim Aevor rules are removed for the band grid, centring, non-sticky positioning and `html` scroll padding.
- **Rules Aevor keeps.** These are identity only: the transparent ground, the dateline, the double brass rule, the display wordmark and motto, the ruled navigation band and the label typography.
- **Dateline placement.** The dateline now sits in the header above `.forma-site-header__inner`, not inside Forma's grid, so the band areas stay intact.
- **Not adopted yet.** The name custom properties (`--forma-site-header-name-*`) are not used yet, because the wordmark is styled by `.aevor-wordmark`, which the footer shares.

Evidence: `checkpoints/forma-1.4.0/`.

## 10. V07: theme choice (Forma 1.5.0, forma#223)

Status: **Implemented** and **Verified** in Chromium locally (980/980). CI and deployment are recorded in `checkpoints.md`.

**Upstream.** Forma #223 was implemented in Forma PR #228, released as **v1.5.0**, and the issue is closed. The contract has two parts:
- the `.forma-theme-choice` control, a hidden native select;
- an opt-in classic bootstrap script, `forma-theme-bootstrap.js`. It is published as a release asset beside the package, so Forma's package stays zero-runtime.

The bootstrap applies `data-forma-theme` to `<html>` before `<body>` exists. It stores `light` or `dark` (System removes the key), tolerates storage that throws, re-syncs on `storage` and `pageshow`, and unhides the control only when it runs. Limen is not involved, because Limen loads after parsing and cannot act before first paint.

Release hashes:
- tgz: `ce1cf51a…ea73a4`
- `forma-marketing.css`: `16b894e4…0d1446` (matches the release's `forma-marketing.sha256`)
- `forma-theme-bootstrap.js`: `8b1d93ca…10ee8ee`

**Aevor integration**
- **Pins.** `build.sh`, `forma.lock` and `formaVersion` are at 1.5.0. `build.sh` downloads the bootstrap and requires its sha256 to match both `forma.lock` and the `dist/theme-bootstrap.json` manifest inside the digest-pinned package.
- **Loading.** Each page loads the bootstrap first in `<head>`, after the charset and viewport metas. Its `integrity` value is read from the package manifest by `generate.fsx`, not hand-copied. The storage key is `aevor-theme`.
- **Control.** The control sits in the masthead's utility region as `<label>Theme</label>` and a select:
  - System is the operating-system preference;
  - Archive is Forma `light`;
  - Midnight is Forma `dark`.
  These are Aevor's brand labels (WEB-LAY-THM-001). The utility element itself carries `data-forma-theme-choice hidden`, so without script it takes no space. That is an Aevor composition choice; Forma's pattern nests the control inside the utility region.
- **Identity styling.** The label uses the label face in tracked capitals; the select is square with a transparent ground. It sits inline beside the wordmark from 40rem and is centred when the masthead stacks.
- **Build gate.** `verify.fsx` allows exactly one script per page: the bootstrap tag with the integrity value from the package manifest. Inline script content, any other script, or a theme control not shipped `hidden` fails the build.
- **Gate bug fixed.** Writing the gate exposed DEF-WEB-006: the page-level checks had not been running at all. That is fixed, and negative tests confirm the gates now fail.
- **Browser checks** (`tests/theme-choice.mjs`):
  - the control is shown with the brand labels;
  - choosing the opposite of the OS theme applies the brand surface and stores the choice;
  - the choice is on `<html>` when `<body>` is inserted, after navigation and after reload;
  - System resets both the attribute and the storage;
  - storage that throws is harmless;
  - the select is reachable by keyboard with a visible focus indicator;
  - with no script the control is hidden and the OS theme applies (every route, both themes);
  - no horizontal overflow at 320px with the control shown.
  The existing JavaScript-enabled checks (axe WCAG 2.2 AA, theme surface and overflow at every width) now include the visible control.
- **Evidence:** `checkpoints/v07/`.
