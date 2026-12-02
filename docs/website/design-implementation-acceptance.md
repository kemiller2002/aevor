# Website design implementation and acceptance specification
Status: requirements expansion; owner direction is sophisticated occult. Proposed measurable defaults are subject to validation, not claims of implemented compliance.
Read visual-identity-requirements.md and sophisticated-occult-direction.md first. Preserve existing IDs and reconcile conflicts explicitly. This specification governs all public pages and shared components.

## Implementation contract
Inspect repository, current Pages source, deployment workflows, existing requirements and actual rendered site before changing anything. Inventory routes, components, assets, tokens and dependencies. Establish baseline screenshots and test results. For every requirement record ID, applicability, current evidence, deficiency, root cause, proposed correction, implementation files, test method, result and remaining risk. Fix root causes in shared components rather than patching individual pages. Do not mark a requirement complete merely because a document, mockup or test exists. Verify actual behavior. Do not weaken tests to pass. Record blocked or not-applicable requirements with justification. Do not publish draft rules, private playtest material or placeholder content. Preserve existing content and URLs; document redirects where necessary. No deployment configuration changes without inspecting existing Pages configuration. No fabricated evidence.

## Brand
- WEB-BRAND-001: sophisticated occult primary identity; review every page against brand rubric.
- WEB-BRAND-002: restrained ornament; verify primary content and actions dominate.
- WEB-BRAND-003: early twentieth-century editorial and architectural influence without reenactment aesthetic.
- WEB-BRAND-004: distinct from generic fantasy and Lovecraftian branding; document comparative review.
- WEB-BRAND-005: identity works outside Chicago and 1927; demonstrate with a second setting mockup.
- WEB-BRAND-006: convey human agency, discovery and danger without nihilism.
- WEB-BRAND-007: no public placeholders, template branding or development artifacts.
- WEB-BRAND-008: subtle supernatural details reward observation. Avoid tentacles, skulls, blood, pentagrams, glowing runes, horror typography, excessive distress and steampunk as brand shorthand; fictional content is not prohibited.

## Color
Base tokens: Midnight Ink #171C22; Aged Brass #B89A60; Ivory Parchment #F1E8D6; Deep Petrol #23494D; Oxblood #783B40; Antique Silver #A6ADB2.
- WEB-COL-001: canonical palette source.
- WEB-COL-002: semantic background, surface, text, muted text, link, border, control, focus and status tokens.
- WEB-COL-003: all semantic tokens defined for both themes.
- WEB-COL-004: WCAG AA text contrast 4.5:1 normal, 3:1 qualifying large.
- WEB-COL-005: applicable nontext contrast 3:1.
- WEB-COL-006: no color-only information.
- WEB-COL-007: brass used selectively.
- WEB-COL-008: no independent hardcoded brand colors in components; document exceptions for artwork.
- WEB-COL-009: normal, hover, focus, active, selected, disabled states where applicable.
- WEB-COL-010: automated token and contrast tests; manual review of gradients, imagery and overlays.

## Themes
- WEB-THM-001: Midnight and Archive complete across all routes/components.
- WEB-THM-002: respect system preference initially.
- WEB-THM-003: explicit Midnight, Archive, system choices.
- WEB-THM-004: persist override when storage available.
- WEB-THM-005: correct theme before first visible paint; verify cold load and navigation.
- WEB-THM-006: theme-aware legible assets.
- WEB-THM-007: storage failure does not break page.
- WEB-THM-008: content and functionality parity.
- WEB-THM-009: native controls match theme where supported.
- WEB-THM-010: keyboard and assistive technology operable switch.

## Typography
- WEB-TYP-001: document brand/display/heading/body/caption/control hierarchy.
- WEB-TYP-002: justify each font family; eliminate redundancy.
- WEB-TYP-003: long-form default >=16 CSS px, prefer 18 where appropriate.
- WEB-TYP-004: target 60–75 characters per line on large screens.
- WEB-TYP-005: body line height 1.5–1.7.
- WEB-TYP-006: semantic heading hierarchy.
- WEB-TYP-007: responsive scaling without clipping/overflow.
- WEB-TYP-008: readable fallbacks.
- WEB-TYP-009: decorative fonts not used for lengthy or essential control text.
- WEB-TYP-010: usable at 200% text enlargement.
- WEB-TYP-011: commercial redistribution rights documented.
- WEB-TYP-012: optimized font loading; no unnecessary blocking.
- WEB-TYP-013: distinguishable numerals for statistics and dice.
- WEB-TYP-014: WCAG text spacing overrides do not lose content/functionality.

## Logo
- WEB-LOG-001: original identity; document preliminary similarity review, not legal clearance.
- WEB-LOG-002: SVG masters.
- WEB-LOG-003: standalone wordmark.
- WEB-LOG-004: standalone emblem.
- WEB-LOG-005: horizontal and stacked lockups.
- WEB-LOG-006: black and white single-color variants.
- WEB-LOG-007: simplified recognizable favicon at 16 and 32 px.
- WEB-LOG-008: documented clear space.
- WEB-LOG-009: minimum sizes established by testing.
- WEB-LOG-010: light/dark variants.
- WEB-LOG-011: print reproduction without effects.
- WEB-LOG-012: review unintended religious, political, extremist and commercial associations.
- WEB-LOG-013: provenance and rights.
- WEB-LOG-014: canonical references across site.
Logo concepts remain unapproved; do not treat exploratory geometry as final art.

## Layout and components
- WEB-LAY-001: shared responsive layout primitives and spacing scale; prohibit arbitrary page-specific spacing except documented exceptions.
- WEB-LAY-002: test 320, 375, 390, 768, 1024, 1440 and 1920 CSS px widths, both themes; no unintended horizontal scrolling.
- WEB-LAY-003: at 400% zoom equivalent to 320 CSS px, reflow except legitimately two-dimensional content; provide accessible local scroll for tables.
- WEB-LAY-004: consistent header, footer, content widths, alignment and heading spacing.
- WEB-LAY-005: navigation works with keyboard, touch, pointer; mobile menu closes with Escape and restores focus where applicable.
- WEB-LAY-006: define primary, secondary, tertiary actions and links; use native semantic elements.
- WEB-LAY-007: target 44x44 CSS px for primary touch controls; meet WCAG 2.2 AA target-size criteria including allowed exceptions.
- WEB-LAY-008: shared components for article, cards, callouts, tables, figures, quotes, breadcrumbs, pagination and notices; do not create unused components solely to satisfy inventory.
- WEB-LAY-009: no sticky element obscures focused content; verify at zoom and mobile.
- WEB-LAY-010: test long titles, long words, missing images, empty states, dense tables and short/long content.

## Imagery and ornament
- WEB-ART-001: editorial illustrations support actual content; avoid generic stock horror.
- WEB-ART-002: use subtle geometry, engraving, architecture and scholarly artifacts; do not assign canonical lore meaning without approval.
- WEB-ART-003: maintain asset register with creator, source, license, modifications and allowed usage; no unverified production assets.
- WEB-ART-004: historical imagery labeled accurately; distinguish reconstruction and fictional material from historical evidence.
- WEB-ART-005: responsive optimized images with explicit dimensions; lazy-load below-fold imagery, not primary hero.
- WEB-ART-006: meaningful alt text; decorative images ignored by assistive technology.
- WEB-ART-007: no essential text embedded solely in imagery.
- WEB-ART-008: decoration must not obstruct reading, focus, pointer events or contrast.
- WEB-ART-009: motion restrained; reduced-motion support; no autoplay audio or flashing.
- WEB-ART-010: no broken or stretched images; test crop and fallback in both themes.

## Public site delivery and quality
- WEB-QA-001: public editorial content, navigation and metadata available as static HTML without WASM or JavaScript; interactive features progressively enhance.
- WEB-QA-002: GitHub Pages project-relative assets and links; verify deployed base path and direct deep links.
- WEB-QA-003: meaningful branded 404 with navigation; no broken internal links.
- WEB-QA-004: unique title, description, canonical URL where known, social preview metadata, sitemap and robots policy; do not invent domain.
- WEB-QA-005: WCAG 2.2 AA automated and manual review; keyboard, focus, screen reader, reflow, contrast and reduced motion. Automated scan alone is insufficient.
- WEB-QA-006: provisional performance targets LCP <=2.5s, INP <=200ms, CLS <=0.1 at 75th percentile when field data exists; lab measurements are proxies and must be labeled. Record device/network/browser and test methodology.
- WEB-QA-007: test Chromium, Firefox and WebKit; include real mobile Safari review when available; document unavailable environments.
- WEB-QA-008: visual regression screenshots across representative routes, both themes and viewport sizes; human or independent agent review before accepting baseline changes.
- WEB-QA-009: build and tests run in CI; failures block completion; no silent skipped checks.
- WEB-QA-010: final deployed smoke test verifies content, links, theme, assets and absence of unexpected console errors. If deployment not authorized or accessible, report pending.

## Fix and evidence workflow
1. Discover actual implementation and reconcile existing requirements. Record baseline.
2. Build traceability matrix with one row per ID. Status: not assessed, failing, in progress, verified, blocked, not applicable.
3. Group failures by root cause; fix shared design system before individual pages.
4. Add regression tests for each reproducible defect. For subjective brand criteria use explicit rubric and independent review; do not pretend a screenshot proves taste.
5. Run all relevant tests, review diffs, inspect screenshots, correct failures and rerun.
6. Record exact commands, environment, commit, results, evidence locations and residual limitations. No invented passes.
7. Submit implementation and evidence together; follow repository merge policy. Verify deployment if authorized.
8. Keep unresolved items visible with owner, next action and reason. Do not mark overall complete while mandatory applicable requirements fail or lack evidence.

Required deliverables: design token reference; component inventory and state matrix; brand asset register; responsive/theme screenshots; accessibility and performance reports; requirement traceability matrix; defect and correction log; final verification report. Every defect entry includes expected versus actual, reproduction, severity, root cause, correction, regression test and verification result.
