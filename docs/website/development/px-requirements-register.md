# Player experience requirements register (WEB-PX, WEB-FC)

This is the decision and evidence register required by `player-experience-and-editorial-refinement-requirements.md` §14.

Statuses: not-started, partial, implemented, verified, blocked, not-applicable. Creative approval is recorded separately. Requirements not listed here are not-started.

| ID | Status | Implementation | Evidence | Deployed | Next |
|---|---|---|---|---|---|
| WEB-PX-004 | implemented | Expressions model (`generate.fsx` `Expression`), OD-WEB-008 | V05b records | `cd49f74` | Apply to new page families |
| WEB-PX-LAY-001 | verified | Centred tracked wordmark, display and body faces, rules and motto kept; the compact masthead keeps the identity | `checkpoints/px01/` | pending | — |
| WEB-PX-LAY-002 | verified | `MastheadDensity` (`Full` on home, `Compact` on interior pages) emitted as `data-aevor-masthead`; compact rules in `brand/identity.css` | `masthead-density` browser check; `checkpoints/px01/` | pending | Owner review of the compact proportions |
| WEB-PX-LAY-003 | verified | Compact masthead and narrow local navigation | See the measurement below; `masthead-density` check (limit 369px) | pending | Re-measure at larger text sizes |
| WEB-PX-LAY-004 | verified | No disclosure added; all four destinations stay visible; existing navigation, focus and skip-link checks pass | Acceptance suite | pending | Compact menu only through a released Forma contract (GAP-MKT-10) |
| WEB-PX-LAY-005 | partial | Narrow local navigation set in the body face at body size; it sits above the subject in a shorter block | `checkpoints/px01/` | pending | Relationship to the "On this page" outline, which still follows the article on narrow screens |
| WEB-PX-LAY-011 | verified | Forma 1.5.0 theme contract (V07) | `theme-choice.mjs` | `c7b19f4` | — |
| WEB-FC-002 | partial | The masthead density and subject expression are typed F# route configuration; no CSS strings are generated | `generate.fsx` | pending | Page-family presets as families are added |
| WEB-FC-018 | verified | Full masthead on home, compact on interior pages, not sticky. On narrow interior pages the dateline is shortened to "A tabletop roleplaying game"; the colophon keeps the product context | Acceptance suite | pending | — |
| WEB-FC-019 | verified | The masthead stays non-sticky; anchors and focus are unaffected | Existing anchor and focus checks | pending | — |

## PX01 measurement

Measured with `website/tests/measure-top.mjs` in Chromium, default text size. The raw data is in `checkpoints/px01/top-*.json`.

| Route, 390x844 | Masthead + local nav (before → after) | h1 top (before → after) | Lead bottom (before → after) |
|---|---|---|---|
| world/hidden-knowledge/ | 493 → 354 (−28%) | 541 → 401 | 716 → 576 |
| world/ | 493 → 354 (−28%) | 557 → 417 | 663 → 524 |
| play/ | 537 → 354 (−34%) | 585 → 401 | 760 → 576 |
| about/ (no local nav) | 349 → 213 (−39%) | 440 → 305 | 674 → 538 |
| home (full masthead kept) | 349 → 280 | 440 → 372 | 711 → 642 |

The "before" column was measured after V07, so it includes the theme control. The requirement's reviewed estimate of about 410px predates that control. At 1440x900 the interior masthead drops from 275px to 154px, and the home masthead is unchanged at 275px.

**Decision made without owner guidance:** the compact proportions are the contract's candidate values: wordmark `clamp(1.65rem, 4vw, 3rem)`, motto withheld on interior pages, and a one-line dateline on narrow interior pages. They are reversible in `brand/identity.css`.
