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

This is a **decision made without owner guidance**. It is recorded as **OD-WEB-008** in the owner decision queue, and the alternatives remain available in `website/prototypes/`.

## 4. Not done in V01

- **Firefox and WebKit captures of the prototypes.** These have not been run locally; only Chromium is installed here.
- **Forced-colors and screen-reader review of the prototypes.** Not executed. These will be run on the implemented pages instead.
