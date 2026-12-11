# VP02: Forma capability assessment and CSS configuration matrix

Date: 2026-12-11. Forma pinned at 1.5.0 (unchanged by VP02). Status of everything below: **Implemented in a development specimen** (`website/build-specimen.sh` → `website/dist-vp02/`). Not deployed and not owner approved.

## 1. Capability assessment per region

| Region | Forma 1.5.0 provides | Classification | What VP02 did | Upstream action |
|---|---|---|---|---|
| Compact masthead | Default `.forma-site-header`: identity start, nav end, wraps; theme control contract (1.5.0) | **Supported** | The specimen uses Forma's default header instead of the editorial variant. Aevor adds only the tracked wordmark, the "Chicago, 1927" setting label and the display face for nav links. | None for desktop. |
| Mobile masthead (56–72px target) | Forma 1.6.0: `data-forma-nav="disclosure"` with native `details` (forma#230). Before 1.6.0 the header wrapped. | **Closed upstream** (GAP-MKT-10, Forma 1.6.0); was an upstream gap | One row below 48rem: identity, theme, then a Menu toggle that opens the five links. 69px at 390×844 (was 113px, deviation D1, now resolved). | Delivered as Forma 1.6.0 (forma#230): native `details`, no script, closed links out of the tab order. |
| Integrated cinematic hero | `.forma-hero` is content plus aside. It has no layered-media layer, scrim or copy-safe field. | **Composable** now; **upstream gap** for a reusable contract | Aevor `section.aevor-scene-hero` with an absolutely placed decorative media layer, a scrim (`::after`) and a copy grid, all driven by custom properties. | Candidate Forma "layered media hero" contract once real art exists to prove it (crop, focal point and an art-direction `<picture>` contract). Not upstreamed yet: an unproven API would be speculative without approved media. |
| Ornamental transition | Nothing | **Brand-only** | `.aevor-divider`: a CSS hairline and lozenge, a placeholder for VP-A07 | None. Ornament is brand, not framework. |
| Three image-led gateways | `.forma-card` is a plain card; no image-backed feature | **Composable** now; **upstream gap** for a reusable image-backed feature | `.aevor-gateway` uses plate ink, its own scrim, a clipped-corner frame and per-subject text placement | Candidate Forma "image-backed feature" contract, deferred for the same reason as the hero. |
| Asymmetric editorial continuation | Container `forma-main`, layout tokens | **Composable** | A three-column grid at ≥56rem container width, using Forma layout tokens | None. |
| Interior page (no hero) | The whole shell | **Supported** | The same compact masthead on `world/` and every other route. No page markup changed. | None. |
| Themes (Midnight and Archive) | Theme bootstrap and tokens (1.5.0) | **Supported** | The bootstrap is kept. The scene is treated differently per theme (Midnight dissolve, Archive plate) with no inversion of media. | None. |
| Icons | Forma icon set | **Supported**; no missing icon demonstrated | No new icons. The reference's search, menu and compass marks are excluded by the mission. | None. |

No region is **blocked**. Forma is not changed or released in this increment. The three upstream gaps are recorded with the evidence that would justify each one: the mobile masthead deviation now, and real art for the hero and gateway contracts.

## 2. Architecture constraints met

- The F# generator chooses a composition (`AEVOR_COMPOSITION`) and a content source only. It emits no CSS strings, coordinates or sizes; `generate.fsx` contains no style values.
- The editorial (deployed) build is byte-identical to its pre-VP02 output apart from `build-info.json`, which gains `"composition"`.
- A release build refuses the cinematic composition. `verify.fsx` fails any non-cinematic build that contains `data-aevor-fixture` or `cinematic.css`, so fixtures cannot leak into the deployed site.
- No JavaScript layout. No duplicate HTML for mobile. All composition lives in `brand/cinematic.css`, scoped to `[data-aevor-composition="cinematic"]`.

## 3. CSS configuration matrix

The public configuration of the composition. Changing these values changes the composition without changing the markup.

| Property | Default | Controls | Theme override |
|---|---|---|---|
| `--aevor-mast-pad` | `0.5rem` | Masthead block padding (69px at 1536) | — |
| `--aevor-mast-wordmark` | `1.65rem` | Wordmark size | — |
| `--aevor-scene-min` | `26rem` | Minimum hero height (band 410–500px) | — |
| `--aevor-scene-pad-block` | `clamp(1.75rem, 2.8vw, 2.75rem)` | Hero vertical padding | — |
| `--aevor-scene-copy` | `clamp(20rem, 42%, 38rem)` | Copy-safe field width (32–42%) | — |
| `--aevor-scene-focus` | `68% 45%` | Focal point of the scene media | Per gateway subject |
| `--aevor-scrim` | `surface-primary` | Scrim color | Follows theme token |
| `--aevor-scrim-strength` | `92%` | Midnight dissolve opacity across the copy field | — |
| `--aevor-scene-inset-start` | copy field + 2rem | Where the media begins | Midnight: `0%` (full bleed) |
| `--aevor-scene-edge` | `0rem` | Horizontal fade length at the media start | — |
| `--aevor-scene-floor` | `0%` | Fade into the page at the bottom | Midnight: `22%` |
| `--aevor-scene-edge-rule` | `--aevor-rule` | Brass edge of the Archive plate | Midnight: `transparent` |
| `--aevor-plate-ink` / `-text` / `-muted` / `-label` | `#10181e` / `#f1e8d6` / `#cdbfa5` / `#d9b46a` | Gateway plate ink and text (the same in both themes, so art is never inverted) | — |
| `--aevor-title-size` | `clamp(2.35rem, 1.4rem + 2.6vw, 3.6rem)` | Hero heading: 2–3 lines at 1536, 2.25–2.75rem at mobile | — |
| `--aevor-gateway-height` | `clamp(15rem, 12rem + 4vw, 16.25rem)` | Gateway height (250–285px) | — |
| `--aevor-gateway-gap` | `clamp(1rem, 0.5rem + 1.2vw, 1.75rem)` | Gateway gap (24–32px desktop) | — |
| `--aevor-gateway-span` | `max(inset, 90%)` | Gateway row width (88–92%) | — |
| `--aevor-gateway-frame` | accent at 55% | Gateway frame color | Follows theme token |
| `--aevor-inset` | Forma width max minus gutters | Shared inset of the regions below the scene | — |

Breakpoints are container queries on `forma-main`:
- `< 48rem`: hero stacks with copy first, then a 4:3 media band; actions go full width.
- `< 56rem` header container: nav moves to the second row in the label face.
- `≥ 56rem`: three-column continuation.
- `< 30rem` header: the setting label is hidden and the theme label is visually hidden.

## 4. Flexibility proof

`website/tests/specimens/vp02-contrast.css` is a development-only contrast composition with these changes:
- the scene becomes a framed plate on the start side, with copy on the end side;
- gateways become a stacked ledger;
- the continuation becomes a single centered column.

`OVERLAY=tests/specimens/vp02-contrast.css node vp02-capture.mjs flex-contrast home` appends it to the served `cinematic.css` through Playwright routing. Each capture records the SHA-256 of the HTML actually served, so the claim that only CSS changed can be checked from `geometry.json`. Results are in `flexibility-proof.md`. The contrast specimen is not a design candidate.
