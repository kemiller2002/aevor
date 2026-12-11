# Aevor visual conformance and product differentiation contract

2026-12-11. Proposed binding implementation supplement to cinematic-visual-production-requirements.md (VP01), WEB-PX, WEB-FC and WEB-COPY. Owner concern: our websites generally look the same; Aevor must break away from that. This is a visual acceptance contract, not a replacement design direction, asset approval, rules decision or authorization to release.

## 1. What must be recognizable

The December 11 study VP-REF-001 is the controlling composition target for the initial cinematic homepage prototype. The target is its visual relationships, hierarchy and atmosphere, not literal copying of its pixels, unapproved imagery, decorative marks or unsupported navigation. A static build must resemble that intended composition, not the prior scholarly text-heavy site with an illustration added. The concept's more excessive texture, overt symbolism, anachronisms and questionable landmarks are explicitly excluded from production. Preserve the approved identity and original-artwork restrictions.

- WEB-VC-001 Visual identity is a product requirement of equal standing with functionality and accessibility. A successful Forma build, component coverage or passing CI is not evidence of visual acceptance.
- WEB-VC-002 Share engineering, semantics, accessibility, layout primitives and public presentation mechanisms; do not require shared visual composition or styling across unrelated products. No product may be forced into a default template solely to maximize reuse.
- WEB-VC-003 When a generic default fails the target, first configure the documented contract; if insufficient, extend Forma with an opt-in layout or public presentation capability, then release and consume it. Do not quietly substitute the default or fork the component library.
- WEB-VC-004 Aevor-specific art direction, typography choices, ornamental vocabulary, composition and content remain in Aevor's brand configuration and CSS. No Aevor visual identity embedded in Forma. Preserve existing defaults for other consumers.
- WEB-VC-005 The first prototype is not complete until its rendered composition and image-free fallback have been reviewed against the concept. If art is unavailable, the layout may be proven with development-only neutral media placeholders; the atmospheric visual acceptance gate remains open until approved real art exists.
- WEB-VC-006 Do not consider the concept approved final art, logo, copy or exact dimensions. All actual publication and creative decisions remain governed by existing approval gates. Accessibility, honest navigation, rights and canonical correctness take precedence over literal visual matching.

## 2. Measured reference anatomy

VP-REF-001 is a 1536 x 1024 image; approximate observed horizontal boundaries are masthead bottom y=74, hero bottom y=515, gateway row y=547..807, and world editorial opening y=839. The hero begins directly below the masthead. Outer decorative art reaches the edges. The headline and actions occupy a relatively narrow left copy-safe area, while city/river/foreground imagery occupies the rest and visually continues behind or around the text. Main content is centered with meaningful gutters. Gateway row occupies about 90% of the image width. Three panels are separated by approximately 28px gaps, and each has a distinctive image integrated into its own surface, not an image thumbnail above a plain application card.

These are approximations of a design study, not absolute pixel commands or a full-page screenshot of a functional site. Reproduce the following relationships in a real 1536x1024 default desktop comparison viewport, with a 1440x900 secondary viewport and all existing responsive sizes. Provisional bands allow natural reflow; content, zoom and accessibility override exact heights.

| Region | Proposed desktop target | Reject |
|---|---|---|
| Masthead | approximately 64–88 CSS px at 1536, compact horizontal brand/navigation, fine bottom rule | large centered masthead consuming the first quarter of viewport; ordinary app bar with dashboard feel |
| Hero | begins immediately after header; nominal 410–500px tall at 1536 when copy fits; integrated panoramic visual ground | centered marketing slogan in empty space; isolated rectangular image next to a separate white/black content box; huge vertical gap after header |
| Copy | left aligned; starts roughly 12–17% across reference width; title 2–3 deliberate lines at default desktop width; 32–42% usable composition width; concise setting/agency hook and real actions | forced artificial line breaks at all widths; body text across full hero; text embedded in art; content too low to see primary action |
| Art | visual focal field in center/right, layered or blended at left; cool ambient field, warm selective illumination; no requirement to animate | stock-photo slab, unrelated collage, blank reserved art area in deployed site, art obscuring text or controls |
| Transition | close spatial relationship between hero bottom, fine rule/optional restrained ornament and gateways | oversized whitespace separating unrelated marketing sections; arbitrary generic icons |
| Gateways | up to three real destinations; nominal 250–285px panel height at 1536, 24–32px gap, approximately 88–92% outer width; artwork and text composed together; one real anchor per entry | tiny icons above generic identical cards, three empty boxes, detached thumbnails with repetitive button chrome |
| World section | begins near lower part of first 1024px viewport if all three eligible panels fit, with distinct asymmetric editorial composition | repeated equal cards, massive empty side columns or another identical hero |

- WEB-VC-GEO-001 Match the desktop reference hierarchy and region relationships before changing visual scope. Capture actual bounding boxes and annotate reference vs candidate, including masthead, hero, primary action, gateway row and world opening. Document intentional differences; avoid hardcoding pixel position or height to match the study.
- WEB-VC-GEO-002 Use fluid CSS and actual component/container constraints. Desktop target width and spacing are starting values. At 1024 and 768, adapt composition to readable content without squeezing navigation. At 390 and 320, use compact masthead, copy-first layout, naturally sized visual media, and sequential meaningful gateways. No duplicated markup, horizontal overflow, clipped copy or CSS order that contradicts reading/tab order.
- WEB-VC-GEO-003 Desktop artwork shall occupy a substantial integrated visual field; no unrelated image rectangle adjacent to a generic marketing template. Use real images only after approval. Provide a deliberate image-free version without visible empty slots.
- WEB-VC-GEO-004 Ensure a real primary action and product premise are visible on ordinary first viewports where reasonable, without compromising reflow or larger text. On mobile test that the opening title and useful action are not buried by masthead, decorative art or navigation.
- WEB-VC-GEO-005 Use visually related regions with varied rhythm; do not impose the same margin/padding/container width on every region. Selectively use full-bleed decorative media and inset readable content. No decoration may intercept pointer input or alter semantics.
- WEB-VC-GEO-006 Every departure from the measured composition is documented in a deviation record: observed issue, evidence, proposed change, effect on visual target, accessibility/technical rationale and reviewer. Do not silently replace the target because an existing component is easier to use.

## 3. Specific visual treatment, not generic brand recoloring

| Area | Aevor target | Unacceptable substitution |
|---|---|---|
| Identity | compact tracked serif AEVOR identity; elegant, understated | existing centered product masthead copied unchanged or new unapproved logo |
| Surface | ink and petrol atmospheric field, selective ivory/brass contrast; Archive independently composed | default neutral gray or flat monotone inversion; heavy texture beneath all text |
| Typography | Cormorant Garamond expressive display, Source Sans 3 functional reading; selective italic display and tracked labels | all headings and controls using default application hierarchy; decorative type at illegible small sizes |
| Hero | cinematic scene with copy inside a coherent visual composition | title/paragraph/button stacked in a stock hero followed by a rectangle |
| Gateways | editorial image-led invitations, subject-specific focal content and minimal chrome | generic icon cards, badges, repetitive round rectangles and equal CTA buttons |
| Ornament | thin rule, restrained corner geometry and limited original divider motifs | overdecorated gold borders everywhere, occult-eye/compass emblem adopted from study, random glowing runes |
| Navigation | refined editorial links, visible active state, functional utilities | admin toolbar, excessive icon-only controls, redundant fake search/hamburger |
| Interior | distinct atlas, dossier, learning, adventure and occult treatments | every page starts with the same hero and card grid |

- WEB-VC-DES-001 Brand differentiation includes composition, hierarchy, negative space, focal points, proportions, visual rhythm, media integration, shapes and interaction treatment. Recoloring, replacing fonts or adding logos alone does not meet the requirement.
- WEB-VC-DES-002 Preserve Aevor's sophisticated occult and human adventure balance. Avoid muddy contrast, repetitive faux-aged paper, generic horror/fantasy symbolism, overuse of grain and all-over decoration. Use a clear reading surface for long-form material.
- WEB-VC-DES-003 Treat Midnight and Archive as coherent, intentionally composed variants, not different page structures or automatic inversion of artwork. Reuse image when appropriate; review alternative crops/scrims/surfaces or approved daylight image where needed. User preference remains independent of subject expression.
- WEB-VC-DES-004 The gateway panel is a purposeful discovery feature, not a universal card template. Allow different crop focal points, image/text placement and local contrast treatment while preserving an understandable group. Use no placeholder gateway for nonexistent content.
- WEB-VC-DES-005 Add icons only for functional meaning where labels alone are insufficient or benefit. Follow WEB-FC-ICO and Forma contribution workflow; no separate Aevor UI icon library, no unapproved fictional artwork as an icon.
- WEB-VC-DES-006 No design concession because a generic component is convenient. An accessibility, performance, rights, content or upstream constraint may require a change, but document and review the revised composition. Do not treat a temporary fallback as final visual conformance.

## 4. CSS configuration and composition proof

- WEB-VC-CSS-001 Reconcile the current Forma/CSS contract and release before implementation. Use semantic HTML, public Forma APIs and brand configuration. F# may select page family/semantic variant, but ordinary layout remains CSS, not generated inline coordinates, JavaScript DOM measurement or duplicated responsive HTML.
- WEB-VC-CSS-002 Document public component options for layout geometry, density, region sizing, typography roles, media fit/focus, gradient/scrim, foreground/background layer stacking, border/ornament slots, gap, container width, alignment, contrast fallback and responsive behavior. Map each option to actual released API or explicitly proposed gap. No fake data-forma-* attributes or undocumented internal hooks.
- WEB-VC-CSS-003 Demonstrate same semantic page content rendered in two materially different compositions via supported CSS/configuration without rewriting body copy, changing F# domain logic, replacing the component library or changing accessibility order. Store both actual captures. One is the Aevor target; the other is a development-only contrast specimen, not a new public brand direction.
- WEB-VC-CSS-004 Maintain a public-contract matrix listing each variable/variant, owning package, allowed values/ranges, default, responsive behavior, applicable page families, theme behavior, fallback, source and verification. Choose a limited semantic contract rather than arbitrary per-pixel tokens.
- WEB-VC-CSS-005 Check all direct local component overrides against current Forma policy. Use local CSS for truly distinctive product design only. If reusable geometry is missing, implement upstream with independent consumer fixtures. Preserve the visual target when removing superseded local rules.
- WEB-VC-CSS-006 Create a development-only visual specimen for full/compact masthead, layered hero, plain hero fallback, image-backed gateway, asymmetric section, optional media/rails, ornamental rules, both appearances, three subject expressions and real controls. Demonstrate configuration with actual renders, not a list of API names. Exclude specimen from public artifact.
- WEB-VC-CSS-007 Every new upstream capability must be optional and retain the compact/default behavior of existing sites. Test a representative unrelated consumer against before/after and demonstrate distinct compositions using the same shared library. Release and pin before claiming consumption.

## 5. Comparative acceptance, including the other Echelon sites

- WEB-VC-QA-001 Capture the current Aevor baseline and at least two representative accessible Echelon public sites at matched desktop/mobile widths and themes where available. Record URL/revision/date and screenshot evidence; if a site cannot be reached, record blocker and use an explicitly identified existing repository capture or neutral Forma consumer fixture. Do not invent comparisons.
- WEB-VC-QA-002 Prepare a side-by-side review with reference concept, previous Aevor, candidate Aevor and comparison sites. Compare at 1536x1024, 1440x900, 390x844 and relevant additional widths. Include actual full-page and initial viewport renders, not mockups alone.
- WEB-VC-QA-003 Compare visual hierarchy and skeleton independently of brand: use a grayscale review and a development-only view with wordmark/art temporarily neutralized while retaining geometry. If candidate still mirrors an existing Echelon site in header, hero, section sequence, card treatment and rhythm, revise the layout. This is a diagnostic, not a requirement to make familiar native controls unrecognizable.
- WEB-VC-QA-004 Require structural differences in hero geometry/media relationship, gateway/feature anatomy AND section rhythm/asymmetry compared with the generic product compositions, judged from actual evidence. Assess masthead proportions, typography and ornament too; the former four-of-six count is diagnostic only and cannot compensate for a failed structural invariant. A color/font-only change fails. This is a proposed review standard, not empirical proof of uniqueness.
- WEB-VC-QA-005 Review actual output against the following binary gates. Any failure blocks visual completion; do not average away a critical defect.

| Gate | Evidence required |
|---|---|
| G1 target fidelity | reference/candidate annotation; recognizable compact masthead, integrated cinematic field, image-led gateways and editorial continuation; fixture may prove geometry only, not full visual conformance; unresolved actual content/art leaves final gate pending |
| G2 differentiation | comparison sheet and specific observable differences from current Echelon product layouts |
| G3 functional honesty | real links/actions, no unapproved art, no fake controls, no placeholder content in deployed artifact |
| G4 responsiveness | actual captures at 320/375/390/768/1024/1440/1536/1920, both themes; mobile content-first path and natural reflow |
| G5 accessibility | real semantic content, keyboard/focus, contrast, zoom, text spacing, forced colors, no-script, reduced motion and browser evidence; unavailable manual checks explicitly listed |
| G6 architecture | current Forma contracts, CSS ownership, version/hash, no ordinary imperative layout, no generic component forks, opt-in upstream change |
| G7 artistic quality | meaningful original art with confirmed provenance/publication eligibility, restraint, coherent focal points, lighting and crops; if art pending this gate remains pending |
| G8 creative review | owner sees the actual candidate and recorded deviations before live homepage replacement; no approval inferred from CI |

- WEB-VC-QA-006 Assess first impression separately with actual readers when eligible: what product is it, what emotion/genre does it suggest, what action would they take, and can they distinguish it from a software product site? Follow adult research/consent governance and no minor research data. Do not claim human validation from agent scores.
- WEB-VC-QA-007 Keep a clear distinction between geometry prototype accepted, visual composition accepted, production artwork approved, technically verified, deployed preview and final commercial release. A geometry specimen without art can pass geometry but cannot claim complete visual conformance.
- WEB-VC-QA-008 Do not stop at a prettier mockup. After approval, deploy eligible actual HTML/CSS through existing preview pipeline, verify live artifact and retain before/after evidence. Current noindex, license, artwork and launch gates remain.

## 6. Agent execution instructions

1. Read VP01, this contract, WEB-PX, WEB-FC, WEB-COPY and current owner decisions. Verify current main and actual deployed revision; do not restart prior completed work.
2. Archive/reconcile VP-REF-001 exact original bytes under existing art workflow (hash in VP01), with design-study status; do not use the image itself as an approved production asset or generation input. If unavailable, record blocker.
3. Capture real Aevor/Echelon comparison baseline and annotate the reference anatomy. Determine which existing Forma contracts can implement the actual target, not which existing template most resembles it.
4. Build a development-only HTML/CSS specimen of compact masthead, integrated hero, gateways and editorial continuation. Real text, native links, semantic structure, no runtime layout. Use eligible content and approved media, or explicitly labeled neutral development media regions.
5. Compare actual rendered viewport against reference at desktop and mobile. Fix hierarchy, density, image/text relationship and visual rhythm before spending time on additional pages. Do not stop after documentation or tests.
6. Implement necessary reusable Forma gaps using upstream Praxis; release and pin; preserve defaults; demonstrate CSS composition flexibility. Expand original icons only for verified gaps. Continue independent artwork brief reconciliation and content work.
7. Produce or select appropriate original art via existing approved workflow, integrate after individual approval, rerender both appearances, review contrast and performance.
8. Deliver visual evidence pack and binary gate statuses; unresolved art or creative review remains blocked, not passed. Obtain owner review of actual visual candidate before replacing existing homepage. Merge/deploy eligible increments through existing governance.
9. Extend successful visual vocabulary to distinct interior page families, with meaningful content and player pathways. Do not repeat the homepage everywhere. Animation and Spatial Dissonance remain deferred until static success.

Proposed evidence pack (reconcile existing paths): docs/website/development/checkpoints/vp02/ with reference locator/hash, comparison captures, desktop/mobile candidates, grayscale diagnostic, CSS/geometry measurements, API matrix, deviation log, review summary, test and deployment links. Keep art candidates and private content outside deployed output.

## 7. Cross-Echelon implication

This contract identifies a reusable design-system requirement for Forma and Visual Engineering: product-specific composition and public presentation flexibility, independently testable from semantic and accessibility invariants. It does not authorize changing unrelated Echelon product designs. Consider a separate upstream proposal only after the Aevor implementation demonstrates an actual reusable gap or default-style constraint. No generic mandatory cinematic template. Different products should feel distinct while sharing reliable engineering.

No code, rendered specimen, asset approval, upstream change, comparative screenshots or deployment is claimed by recording this supplement.

## 8. Independent mobile acceptance gate G9

Apply [mobile-cinematic-experience-requirements.md](mobile-cinematic-experience-requirements.md) in full. G9 is an independent blocking gate for mobile composition, touch/navigation, crop and legibility, actual viewport evidence, measured performance and disclosed physical-device/manual coverage. G4 responsive reflow alone is insufficient. Desktop and mobile must both be reviewed before the existing homepage is replaced.

## 9. Red-team reconciliation

Use [red-team-review-and-vp02-execution-baseline.md](red-team-review-and-vp02-execution-baseline.md) for stage-specific acceptance, hard rejection counterexamples, reference and comparative evidence, and actual default composition. A geometry-only specimen is not accepted as the final visual redesign. Mandatory structural differences cannot be replaced by a score or superficial ornament. Actual owner review of desktop and mobile is required before replacing the existing homepage.
