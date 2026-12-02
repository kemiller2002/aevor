# Component design system requirements
Status: proposed detailed engineering baseline. Read visual-identity-requirements.md, sophisticated-occult-direction.md and design-implementation-acceptance.md. Apply their inspect, fix, test, evidence and deployment verification contract. Sophisticated occult is primary; publishing-house editorial design, not an admin dashboard. No compliance is asserted.

## Design architecture
- WEB-DS-001: all public routes consume canonical design system; inventory and reconcile duplicates.
- WEB-DS-002: centralize color, spacing, typography, borders, shadows and motion.
- WEB-DS-003: use semantic tokens rather than raw palette values.
- WEB-DS-004: reuse repeated patterns; remove duplicate implementations after regression testing.
- WEB-DS-005: document supported variants; reject invalid combinations where feasible.
- WEB-DS-006: justify additional UI dependencies; evaluate Forma for suitable reuse; static public HTML must not require WASM.
- WEB-DS-007: document component purpose, inputs, variants, states, semantics and limitations.
- WEB-DS-008: development-only component gallery; exclude from public deployment.
- WEB-DS-009: gallery covers both themes and supported states.
- WEB-DS-010: trace design changes in version control.
- WEB-DS-011: document exceptions with reason, scope and review conditions.
- WEB-DS-012: shared component changes trigger relevant regression checks.

## Spacing
Proposed scale in CSS px: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128; implement using scalable units where appropriate.
- WEB-SPC-001: canonical spacing tokens; lint arbitrary values with documented exceptions.
- WEB-SPC-002: related elements closer than unrelated groups.
- WEB-SPC-003: consistent editorial vertical rhythm.
- WEB-SPC-004: responsive reduction of large gaps without loss of grouping.
- WEB-SPC-005: whitespace serves composition; review empty and sparse pages.
- WEB-SPC-006: comfortable reading margins at all supported widths.
- WEB-SPC-007: common alignment boundaries.
- WEB-SPC-008: reference density may differ from marketing; document density variants.

## Surfaces
- WEB-SRF-001: square or subtle corners by default.
- WEB-SRF-002: shadows only for meaningful layering.
- WEB-SRF-003: distinguish primary, secondary and elevated surfaces.
- WEB-SRF-004: shared fine ornamental rules.
- WEB-SRF-005: reserve frames for significant content.
- WEB-SRF-006: no unnecessary cards or containers.
- WEB-SRF-007: subtle textures preserve contrast.
- WEB-SRF-008: decoration independent of functionality.
- WEB-SRF-009: exclude neon glows, glass effects, excessive gradients from default identity.
- WEB-SRF-010: content legible when backgrounds omitted in print.

## Actions
- WEB-ACT-001: clear primary action per decision context.
- WEB-ACT-002: subordinate secondary actions.
- WEB-ACT-003: inline links distinguishable without color alone.
- WEB-ACT-004: native links for navigation, buttons for actions.
- WEB-ACT-005: applicable hover/focus/active/disabled/loading states.
- WEB-ACT-006: visible unobstructed focus.
- WEB-ACT-007: no essential hover-only behavior.
- WEB-ACT-008: descriptive action labels.
- WEB-ACT-009: identify downloads and external services where relevant.
- WEB-ACT-010: no dead controls; test advertised actions.
- WEB-ACT-011: no fake urgency, deceptive controls or disguised ads.
- WEB-ACT-012: accessible async feedback, no gratuitous motion.

## Editorial components
Each component must have documented semantics, supported variants, both themes, responsive behavior, content limits, fallback and tests. Do not build unused components solely to satisfy inventory; specify before first use.
- WEB-EDC-001: article header supports title, subtitle, author, publication date, category; omit unavailable optional metadata.
- WEB-EDC-002: lead paragraph and semantic section headings with stable anchors.
- WEB-EDC-003: figures with caption, attribution, source and accessible alternative.
- WEB-EDC-004: distinguish pull quotes from attributed block quotations; avoid duplicate screen-reader content.
- WEB-EDC-005: historical notes distinguish evidence, inference, reconstruction and fiction.
- WEB-EDC-006: in-world documents explicitly identified as fictional; visual aging cannot impair readability.
- WEB-EDC-007: rules examples distinguish illustrative examples from normative rules and link applicable version.
- WEB-EDC-008: GM guidance labeled; spoilers collapsed or separate with explicit warning; not a security boundary.
- WEB-EDC-009: linked footnotes and return navigation; stable IDs and bibliography.
- WEB-EDC-010: related reading links are relevant and verified.
- WEB-EDC-011: revision notices identify material changes, dates and applicable versions.
- WEB-EDC-012: tables use semantic headers, captions where useful, responsive local scroll and accessible alternatives when needed.
- WEB-EDC-013: callouts distinguish note, example, warning and optional rule by text and appearance, not color alone.
- WEB-EDC-014: print styles omit navigation and decoration while preserving text, references and necessary figures.

## Navigation components
- WEB-NAVC-001: canonical header, wordmark home link and primary navigation.
- WEB-NAVC-002: current location indicated visually and semantically.
- WEB-NAVC-003: responsive menu supports keyboard, touch, Escape and appropriate focus restoration.
- WEB-NAVC-004: skip-to-content link and semantic landmarks.
- WEB-NAVC-005: breadcrumbs on deep hierarchical pages; no redundant home breadcrumb on home.
- WEB-NAVC-006: long-form contents navigation uses stable heading anchors and does not obscure focused content.
- WEB-NAVC-007: previous/next links identify destination; pagination exposes current page.
- WEB-NAVC-008: footer provides consistent essential links; no placeholders or unsupported services.
- WEB-NAVC-009: navigation and public content work without JavaScript; enhancement failure leaves usable fallback.

## Forms and feedback
- WEB-FRM-001: persistent visible labels and programmatic association; placeholders are not labels.
- WEB-FRM-002: required fields and constraints identified before submission.
- WEB-FRM-003: errors identify field and correction, announced accessibly; preserve entered data.
- WEB-FRM-004: clear success, failure, loading and empty states; never claim success without confirmation.
- WEB-FRM-005: minimize collected data; no personal data collection until provider and privacy requirements approved.
- WEB-FRM-006: GitHub Pages cannot process submissions itself; use approved external service only after requirements and consent review; no fake submission forms.
- WEB-FRM-007: dialogs only where necessary; manage focus, Escape and return focus.
- WEB-FRM-008: notices do not obscure content or rely on color alone.

## Icons and motion
- WEB-ICN-001: consistent stroke, optical sizing and alignment; use recognizable functional icons rather than invented occult glyphs for navigation.
- WEB-ICN-002: decorative icons hidden from assistive technology; icon-only controls have accessible names.
- WEB-ICN-003: document icon provenance and license; use canonical assets.
- WEB-ICN-004: no unnecessary icon decoration or emoji as core brand identity.
- WEB-MOT-001: motion communicates state or orientation, not spectacle.
- WEB-MOT-002: respect reduced-motion; disable nonessential motion and parallax.
- WEB-MOT-003: no scroll hijacking, forced intro, autoplay audio or flashing.
- WEB-MOT-004: interactions remain responsive during transitions; test interrupted transitions.

## Acceptance and remediation
Inventory actual components and routes; record existing behavior before modifications. For each ID record evidence, deficiency, root cause, correction, affected files, tests and result. Fix shared causes first. Build component state matrix covering both themes, keyboard, pointer, touch, narrow/wide viewports, long content, missing optional data and reduced motion. Verify no-script public navigation, print, asset failure, focus, contrast and reflow. Use automated tests plus independent visual review; do not assert accessibility or subjective brand compliance solely from automated scans. Capture before/after evidence for defects, exact test commands and commit. CI must fail on mandatory test failures. Keep blocked requirements explicit; no production placeholders or development gallery. Verify deployed site if authorized. Do not invent passing results.

## Open decisions
Final logo, font selection, exact spacing values, implementation technology and external form providers remain subject to validation/approval. No production artwork, deployment or implementation performed by this specification.
