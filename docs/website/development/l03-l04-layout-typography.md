# L03 layout system and L04 typography

Date: 2026-12-10. Requirements: `docs/website/site-layout-and-information-architecture-requirements.md`. Based on main `928a638` (L01 and L02 deployed). Owner approved starting L03 and L04 on 2026-12-10. Pinned Forma 1.3.1 is unchanged.

## Approach

Forma 1.3.1 already provides the layout system that WEB-LAY-RSP-001 asks for. That covers:
- layout tokens: `--forma-layout-measure` (72ch), `-measure-narrow` (62ch), container widths `narrow`/`standard`/`wide`/`max`, a fluid gutter, section and block spacing;
- composition primitives: `forma-split`, `forma-rail`, `forma-responsive-grid`, `forma-mosaic`, `forma-stack`, `forma-cluster`, `forma-bounded-overflow`;
- type role tokens: `--forma-type-size-*`, `-leading-*`, `-weight-*`, heading measures, and typography roles through `data-forma-type`.

Aevor adds no CSS (`aevor.css` is only the compiled brand manifest). So these increments make that contract measurable and enforced in Aevor's pipeline, and evaluate the candidate fonts on the real shell. They do not create a second layout system. Page compositions per family (section landing, article, dossier, catalog) belong to L05 to L09 and will use these foundations.

## What changed

- **`website/tests/layout-typography.mjs` (new): 22 checks per route, added to `browser-acceptance.mjs`.** They run in every browser in the CI matrix.
  - L03 checks:
    - text-spacing overrides (WCAG 1.4.12) at 320 and 1440px;
    - text-only resize to 200% at 320 and 1280px;
    - full-page zoom of a 1280px window to 200% and 400% (640 and 320px layouts);
    - long unbreakable heading words and a long URL at 320px;
    - removal of optional content (hero aside, lead, eyebrow, actions, statement, callout, CTA);
    - focus order and reading order matching visual order at 320 and 1440px;
    - one shared container edge for the header, page title and footer at 1440 and 1920px.

    The containment checks fail on horizontal overflow, on text pushed outside the viewport, and on text cut off by an element that hides overflow.
  - L04 checks at 320 and 1440px:
    - semantic heading order with no skipped levels;
    - each role renders in its intended family;
    - the web fonts load;
    - body text is at least 16px with line height at least 1.4;
    - no uppercase body copy;
    - metadata is at least 12px;
    - body copy stays within the 72ch reading measure;
    - the display face is used only at 20px or larger;
    - when web fonts are blocked, the declared fallbacks keep every page whole.
- **`website/tests/harness.mjs` (new):** the shared result and browser-context helpers, moved out of `browser-acceptance.mjs`.
- **`website/tests/specimen.mjs` and `tests/fixtures/typography-specimen.html` (new), development only (DEL-003).**
  - The specimen covers every type role, long-form prose, lists, a quotation, numerals in both faces, and a table.
  - `specimen.mjs` injects it into a generated page, captures 320, 390 and 1440px in both themes, and writes the computed role metrics to `results/specimen/<browser>/roles.json`.
  - It is never copied to `dist`. CI runs it after the screenshots and uploads it with the evidence artifacts.

## Font evaluation (TYP-002)

Measured from the shipped WOFF2 files with fontTools 4.55.3, and from computed styles in Chromium 153.

| | Cormorant Garamond (display) | Source Sans 3 (body, controls) |
|---|---|---|
| Axes | wght 300–700 | wght 200–900 |
| Default figures | proportional, old-style; `lnum` and `tnum` available | tabular lining by default |
| x-height / cap height (per 1000) | 386 / 625 | 478 / 660 |
| Latin subset gaps | no № or → | no № or → |
| Licence | SIL OFL 1.1, provenance in `website/fonts/README.md` | same |

Rendered roles:

| Role | Element or class | Family | 320px | 1440px |
|---|---|---|---|---|
| Brand | `forma-site-header__name` | Source Sans 3 | 16px / 700 | 16px / 700 |
| Display, page title | `h1` | Cormorant Garamond | 47.2px | 114.4px |
| Section heading | `h2` | Cormorant Garamond | 24px | 38.4px |
| Subheadings | `h3`, `h4` | Source Sans 3 | 20px, 16px / 700 | same |
| Lead | `forma-lead` | Source Sans 3 | 18px | 24px |
| Body, list, table cell | `p`, `li`, `td` | Source Sans 3 | 16px / line 24px | same |
| Metadata | eyebrow, tagline, footer note | platform monospace | 12px (eyebrow uppercase) | same |
| Quotation | `blockquote` | Cormorant Garamond | 18px | 24px |
| Statement | `forma-statement` | Cormorant Garamond | 24px | 38.4px |
| Control labels | `forma-button`, navigation | Source Sans 3 | 14px / 700 and 600 | same |

Conclusions, which are candidate observations and not an approval:
- **Source Sans 3** suits long-form reading, tables and numbers. Its default figures are already tabular lining, so dice and card values should be set in it.
- **Cormorant Garamond** works as a display face from about 24px up. Its low x-height makes it weak below that, which is why the 20px floor check exists. Forma's quotation role puts it at 18px on narrow screens, which the current pages don't use but future articles might (GAP-WEB-009). Its old-style display figures ("1 7 11 17 20") read as prose, not as game values (forma#226).
- **Metadata** labels render in whatever monospace each platform has, because Forma ties metadata roles to the code family ([forma#225](https://github.com/kemiller2002/forma/issues/225)). Choosing a deliberate metadata face is now OD-WEB-007.
- **Fallbacks** (Georgia, serif; Segoe UI, Helvetica Neue, Arial, sans-serif) keep every route intact when the web fonts are blocked.

## Visual review of specimen and pages (QA-004)

This is not creative approval.
- At 1440px and wider, every page and the specimen keep content in the left half. The reading measure is correct, but the right half is empty because the interior heroes have no aside. Page compositions in L05 should use `forma-split`/`forma-rail` or a hero aside, not wider text.
- The page title reaches 114px at 1440px. That is dramatic and editorial, but it pushes body content well below the fold on the interior pages. Review together with L05.
- The tagline breaks onto two lines at wide widths because Forma caps it at 24ch on purpose. That is accepted as Forma's documented behaviour.
- In the specimen, an `h4` sits tight against the paragraph after it while `h3` has space below. This was observed in Chromium only and the root cause is not yet confirmed.
- Tables are unstyled ([forma#226](https://github.com/kemiller2002/forma/issues/226)).

## Requirement matrix (QA-001)

| Requirement | Evidence | Status |
|---|---|---|
| RSP-001 shared widths, measure, gutter, rhythm through Forma | Forma layout tokens only; `layout-shared-edge` at 1440/1920px; `type-reading-measure` | Verified in CI (three browsers) |
| RSP-002 widths 320–1920, zoom/reflow, text spacing, long headings, missing optional content | existing width matrix plus `layout-page-zoom`, `layout-text-200`, `layout-text-spacing`, `layout-long-content`, `layout-missing-optional` | Verified in CI (three browsers) |
| RSP-003 reflow keeps source order; tables scroll in a labelled region | `layout-source-order` at 320/1440px; specimen table in a labelled `forma-bounded-overflow` region | Implemented for current routes; local navigation not yet present (L06/L07) |
| RSP-004 shared foundations, composition varies by purpose | foundations shared; interior pages still repeat hero plus prose | Partial; L05 |
| RSP-005 negative space, focal points, alignment | shared-edge check; review above notes the empty right half | Partial; L05 |
| RSP-006 static routes useful without JS | existing no-script checks; no JavaScript shipped | Verified |
| TYP-001 semantic hierarchy (brand … control labels) | role table above; `type-heading-order`, `type-roles` | Implemented. Caption is not available: Forma has no marketing figure (GAP-MKT-06) |
| TYP-002 evaluate candidates for long-form, tables, numerals, small screens; licences and fallbacks | font evaluation above; specimen; `type-font-fallback`; licences unchanged | Implemented; owner approval pending (OD-WEB-004, OD-WEB-007) |
| TYP-003 deliberate type, no all-caps body, readable without texture or colour | `type-no-caps-body`, `type-body-size`, `type-body-leading`, `type-display-size-floor`; uppercase only on the 12px eyebrow metadata role | Implemented |
| QA-002 build, static checks, three-browser matrix, axe, screenshots | unchanged pipeline plus the new checks; CI run 48579616848: 543/543 in Chromium 153, Firefox 155 and WebKit 26.6 | Verified |
| QA-003 zoom, text spacing, reduced motion, font failure | as above; reduced motion already checked | Implemented. Manual screen-reader and real mobile Safari tests remain outstanding (GAP-WEB-005) |
| QA-006 no fake controls, no unapproved assets, no invented rules | specimen is development only and outside `dist`; numerals labelled as a type sample; artwork gate unchanged | Verified locally |

## Verification

- `website/build.sh` passed: 5 routes generated and verified.
- Local Chromium 153 acceptance: **543/543 checks** across 4 routes. Before the checks were corrected, 535 ran and 8 failed: statements had been classified as body text, and text-200 had measured the fluid lead. Both were check errors, not site defects. They are recorded under findings below.
- CI run [48579616848](https://github.com/kemiller2002/aevor/actions/runs/48579616848) on PR #18: **543/543 in each of Chromium 153.0.8010.12, Firefox 155.0 and WebKit 26.6**. The specimen captures and `roles.json` are in each `aevor-website-evidence-*` artifact.
- The first CI run failed `layout-text-200`: 1 route in Chromium and all 8 route/width combinations in WebKit, reading body copy at 1.0×. The cause was a stale computed style read straight after the test injected its style; the settled page was correct (reproduced locally in 7 of 40 Chromium loads). The check now waits for the style to take effect, up to 5 s, and still fails if it never does (60/60 local runs). The text-spacing check also now confirms the override is applied before it can pass.

Findings recorded as gaps rather than failures:
- Under text-only 200% at 1280px, body copy doubles (2.0×), the fluid lead grows 1.62× and the page title 1.27×. At 320px the lead reaches 2.0× and the title 1.69×. Full-page zoom scales everything and passes at both 640 and 320px (GAP-WEB-008).

Next: L05 (section landing composition) using these foundations.
