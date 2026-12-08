# L01 — global header and navigation (implementation candidate)

Date: 2026-12-07. Requirements: [PR #14](https://github.com/kemiller2002/aevor/pull/14), still open when this branch was created. Based on current main 66478bc0e4da554bd04eab39071dd7339655e821. Hero, artwork, typography and footer composition unchanged.

## Baseline and change

Existing 0.2 shell has a text wordmark and three links. Forma 1.3.1 already defines the MarketingShell, optional brand tagline, responsive wrapping links, minimum target size and persistent current-location rule. See `patterns/marketing-shell.html`, `src/marketing/components.css`, `src/marketing/layouts.css` at tag v1.3.1. Previous screenshots: [0.2 identity](../checkpoints.md).

Candidate uses the documented tagline ("A tabletop roleplaying game"), with Forma's built-in hiding at narrow widths; explicitly labels the brand link "Aevor home"; derives the header and footer destination lists from actual generated routes rather than an independent navigation list. Build-info now records primary destinations and section membership. Current page/section state follows Forma's page/true contract. Existing Home, The World and The Game routes are preserved. No fake search, theme or Start Playing controls; no future sections before content exists. No new CSS, no JavaScript, no artwork.

## Traceability

| Requirement | Candidate evidence | Status |
|---|---|---|
| WEB-LAY-HDR-001/002, IA-001/007/009 | generate.fsx, typed NavLabel and route inventory, canonical brand/tagline, real destinations only | Implemented; CI pending |
| HDR-004/005/007/008 | Forma 1.3.1 native links, current rule and wrapping; existing skip-link checks; expanded no-script tests at 320 and 1440 px in both themes | Implemented; CI pending |
| HDR-003/009 | compact canonical candidate; compare screenshots with existing 0.2, explicit two-tier variant under investigation | Partial; visual review pending |
| HDR-006, THM-004 | no inert utilities; theme selector tracked at forma#223; search and playable onboarding deferred | Blocked/deferred |
| ECH-001/002 | pinned Forma unchanged; upstream [forma#224](https://github.com/kemiller2002/forma/issues/224) records candidate two-tier composition and evidence, not a confirmed rendered defect | Recorded; upstream evaluation pending |

## Verification

The existing CI builds, validates and captures screenshots at all seven widths in both themes in three browsers. New checks cover actual generated primary destinations, current indicator, visible touch targets, brand home navigation, link clicks and history without JavaScript. No build, screenshot or browser test was executed by this authoring environment. Do not assert completion until CI results and rendered comparison are available. If CI reveals a reusable header defect, fix upstream and consume its release. Aevor cannot claim L01 complete merely because markup exists.

Next: inspect CI evidence, compare the compact header to baseline in both themes, evaluate the optional editorial two-tier header upstream, then proceed with L02 independent of unresolved creative or utility choices. No deployment from this branch.
