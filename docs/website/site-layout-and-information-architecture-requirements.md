# Website layout and information architecture requirements

Recorded 2026-12-07. Owner direction: develop the site layout first and return to the cinematic homepage hero later; build visibly and incrementally, using and extending Echelon systems wherever appropriate. This document records the preceding proposed layout, navigation and page families as a requirements baseline for review. Exact labels, route additions, proportions and creative treatment remain candidates until validated. It does not approve artwork, new game rules, final branding or public commercial release.

Live development preview: https://aevor.kevinmmiller.us/

## 1. Scope and relationship to existing requirements

- WEB-LAY-001 The website shall feel like a sophisticated editorial publishing house and an explorable fictional universe, not a development wiki, software dashboard, generic fantasy template or a single long marketing page.
- WEB-LAY-002 Build the shared shell, information architecture, responsive layout and editorial page families before producing or integrating the final cinematic hero. Hero stills, layers and animation are deferred, not cancelled. Independent artwork production may continue without blocking layout work.
- WEB-LAY-003 Preserve the existing working site, its navigation and deployment pipeline. Start with current main, inspect website/generate.fsx, website/pages, the pinned Forma release, the development records and existing routes. Do not restart from PR #11 or assume its original structure is still current.
- WEB-LAY-004 The website shall accommodate multiple campaign settings, historical periods and realities without a redesign. Chicago in 1927 is the initial setting, not the site taxonomy's limit.
- WEB-LAY-005 Apply visual-identity-requirements.md, sophisticated-occult-direction.md, component-design-system-requirements.md, interactive-editorial-navigation-requirements.md, design-implementation-acceptance.md, original-artwork-policy.md, first-impression-release-gate.md, incremental-echelon-integration.md and remaining-experience-roadmap.md. The layout-first order changes development sequencing, not final launch requirements. Preserve later owner amendments and document any conflicts.
- WEB-LAY-006 The public development preview remains noindex and identified as in development. Existing owner authorization OD-WEB-002 permits tested preview deployment via main; it does not authorize an indexable commercial launch or waive artwork, licensing or release gates. Never treat a public preview as private.

## 2. Information architecture

The following is the proposed destination taxonomy. Each section has a defined purpose and can expand through independently addressable child pages. Only links to implemented, eligible content appear in deployed navigation. Candidate paths are relative to the site root and must be reconciled with existing URLs.

| Section | Candidate route | Scope |
|---|---|---|
| Home | / | Product premise, discovery, concise introductions and meaningful next actions |
| The World | /world/ | Settings, places, history, factions, cosmology, supernatural ecology, expeditions as setting context |
| The Game | /play/ | Action declaration, dice, Resolve, cards, combat, investigation, social interaction, magic, advancement and gameplay teaching |
| Characters | /characters/ | Character concepts, attributes, skills, backgrounds, recurring characters, sample playable builds and eventual creation |
| Adventures | /adventures/ | Campaign settings as playable contexts, introductory adventures, expeditions and player-safe scenario descriptions |
| Library | /library/ | Equipment, artifacts, bestiary, cards, rulebooks, journal/editorial reference and other collections |
| Start Playing | /start/ | Quick start, playable encounter, group invitation, actual downloads and Aevor Virtual handoff |

- WEB-LAY-IA-001 Preserve the existing /, /world/ and /play/ routes. Use a centralized typed route inventory; do not create conflicting parallel URLs for equivalent content. Provide redirects or compatibility routes if a later approved migration changes a published path.
- WEB-LAY-IA-002 Organize top-level navigation by visitor intent (discover, learn, explore characters, find adventures, reference and play), not repository folder structure. Home is reachable through the brand link, with explicit accessible home labeling.
- WEB-LAY-IA-003 Define one primary owner for each content type and cross-link related material. The Game explains mechanics; Characters applies them to people and builds; Library provides reference entries; Adventures provides scenarios; Start Playing coordinates onboarding and available materials. Avoid duplicated rules or lore.
- WEB-LAY-IA-004 Use stable individual pages for topics, settings, characters, adventures, catalog entries and lessons. Support direct links, refresh, back/forward, bookmarks and meaningful URL titles.
- WEB-LAY-IA-005 Provide local topic navigation, breadcrumbs where helpful, previous/next lessons and contextual cross-links. Avoid redundant home breadcrumbs and navigational dead ends.
- WEB-LAY-IA-006 Keep Journal, Player Resources and GM Resources discoverable in suitable subordinate or footer navigation as eligible content becomes available; reconcile older proposed paths. GM-only spoilers require explicit separation and warning, not merely an obscure URL; genuinely private material must not be shipped.
- WEB-LAY-IA-007 Keep new sections hidden from deployed navigation until at least one useful reviewed destination exists. No empty pages, placeholder menus, fabricated download links or fake search controls.
- WEB-LAY-IA-008 Plan site-wide search as a later capability for the expanding library. Do not show a search control before a working accessible search exists. Evaluate a static index, client-only search and Limen boundaries; never index private or unreleased material.
- WEB-LAY-IA-009 Maintain a machine-readable route and content inventory mapping URL, section, page family, source, canon/version, publication eligibility, navigation visibility, assets, owner and acceptance evidence.

## 3. Global header and navigation

- WEB-LAY-HDR-001 Use one reusable Forma-based shell on all public routes. The F# site generator shall populate shared navigation and metadata; no per-page duplicate shell.
- WEB-LAY-HDR-002 Header hierarchy: Aevor identity/home link; primary section navigation; optional functional utility controls for theme selection and search; prominent Start Playing action once there is an actual onboarding destination. Use a text wordmark until a publication-approved identity asset is available.
- WEB-LAY-HDR-003 Desktop navigation should have a deliberate editorial composition: a brand/utility row and a section navigation band are candidate treatments, not a mandatory fixed number of rows. Compare compact and expanded versions at actual widths and in both themes.
- WEB-LAY-HDR-004 Clearly distinguish the current section and primary action without relying on color alone; use semantic navigation landmarks, appropriate aria-current, native links for destinations and buttons for actions.
- WEB-LAY-HDR-005 On small screens, use an accessible responsive navigation pattern with readable labels, touch targets, predictable open/close state, Escape and focus handling when relevant. If scripting or WASM fails, core navigation remains available. Prefer a verified Forma pattern and progressive enhancement over a local menu framework.
- WEB-LAY-HDR-006 Reserve space for theme and search utilities without displaying inert icons. Use accessible names and documented icon provenance; do not invent final iconography.
- WEB-LAY-HDR-007 Preserve unobstructed visible keyboard focus, skip link, source order and text resizing. Sticky navigation, if justified, must not hide focused controls or consume excessive mobile reading space.
- WEB-LAY-HDR-008 Header design must work with long labels, narrower devices, both themes, no artwork, and a text wordmark; it cannot depend on the future hero.
- WEB-LAY-HDR-009 First delivery shall compare the current shell with at least one improved composition and capture before/after desktop and mobile evidence. Do not publish an incomplete seven-item navigation merely to match the proposed taxonomy.

## 4. Global footer and secondary navigation

- WEB-LAY-FTR-001 Provide a consistent footer containing brand identity, a concise description, useful existing section links and development/release status where applicable.
- WEB-LAY-FTR-002 Provide secondary links for player resources, GM resources, editorial journal, accessibility, licensing, contact and legal information only when appropriate and backed by real destinations.
- WEB-LAY-FTR-003 The footer shall harmonize with Midnight and Archive rather than invert automatically into a glaring band; maintain readable contrast, keyboard order and responsive wrapping.
- WEB-LAY-FTR-004 Do not add fake storefront, newsletter, social links, signup or tracking. Keep future commercial/community features independent of layout delivery.

## 5. Responsive layout and editorial hierarchy

- WEB-LAY-RSP-001 Define reusable page widths, reading measure, grid/column behavior, alignment, gutter, spacing, density and section rhythm through Forma's tokens and layout contracts. Do not create a second Aevor layout system.
- WEB-LAY-RSP-002 Support 320, 375, 390, 768, 1024, 1440 and 1920 px representative widths, natural scrolling, zoom/reflow, text-spacing overrides, long headings and missing optional content. No unintended horizontal overflow or clipped content.
- WEB-LAY-RSP-003 Reflow multi-column layouts into logical source order on narrow screens. Local navigation must remain reachable without obscuring content; tables may scroll within an appropriately labeled region.
- WEB-LAY-RSP-004 Use the same shared foundations for all page families, but allow composition to vary by purpose. Avoid uniform hero-plus-card-grid repetition, unnecessary framing, excessive ornamentation and dashboard styling.
- WEB-LAY-RSP-005 Provide meaningful negative space, deliberate focal points, readable lines, clear grouping and consistent alignment. Use typography and composition to create atmosphere before artwork is available.
- WEB-LAY-RSP-006 Keep static editorial routes useful without JS or WASM. Interactive features load progressively with branded nonblank loading, actionable failure handling and equivalent static information when applicable.
- WEB-LAY-TYP-001 Establish a shared semantic typography hierarchy: brand, display, page title, section heading, body, lead, metadata, caption, quotation and control labels. Headings retain semantic order regardless of visual scale.
- WEB-LAY-TYP-002 Evaluate the existing Cormorant Garamond and Source Sans 3 candidates, including long-form reading, tables, numeric dice/card values and small screens. Fonts remain subject to owner approval; preserve licenses, provenance and fallback behavior.
- WEB-LAY-TYP-003 Use typography, rules and spacing deliberately; limit decorative elements, avoid all-caps body copy, and ensure readability independent of texture, images or color.

## 6. Page families

Each family shall have a documented purpose, canonical Forma composition, source order, allowed optional regions, responsive behavior, both themes, accessible semantics, content model and working sample. Validate actual rendered pages rather than only diagrams or component inventories. Develop examples as existing approved content becomes available.

### A. Discovery landing page (Home, World, Adventures)

- WEB-LAY-PAG-001 Provide an introductory focal point, concise premise and clear primary action, then curated entry paths and contextual content. Use editorial sections, asymmetric or split compositions and relevant visual material as appropriate; do not require a grid of interchangeable cards.
- WEB-LAY-PAG-002 Keep the current homepage hero copy and non-artwork introduction usable while designing the shell. Reserve a future composition region without empty filler or fake artwork. Integrate the final cinematic hero only after the layout foundation is reviewed.
- WEB-LAY-PAG-003 Each section landing page shall orient the reader, explain why the subject matters and link to actual subordinate pages, not reproduce every full chapter.

### B. Illustrated editorial page (locations, lore, history, journal)

- WEB-LAY-PAG-004 Provide article title, lead, optional byline/date, illustration or figure, coherent reading column, captions, optional sidebar, contextual related reading and citations/footnotes with stable return links.
- WEB-LAY-PAG-005 Clearly distinguish documented history, reconstruction, inference and fictional in-world material. Do not require imagery to comprehend text. Only original, approved publication assets may be rendered; use plain editorial composition when assets are not ready.

### C. Learning and rules page (dice, cards, magic, combat, advancement)

- WEB-LAY-PAG-006 Provide local topic navigation, breadcrumbs where useful, title/question, early worked example or meaningful diagram, progressively disclosed explanation, versioned rules reference and previous/next learning destinations.
- WEB-LAY-PAG-007 Put the first useful example near the top of the page (target within two mobile viewports, not a clipping rule). Use static equivalents and explicitly distinguish prototypes from current approved mechanics. Never invent missing game rules.
- WEB-LAY-PAG-008 Keep explanatory learning content separate from dense reference material; allow deep links to rule sections and examples, preserving keyboard access and reading order.

### D. Character dossier (characters, NPCs, character concepts)

- WEB-LAY-PAG-009 Provide a prominent optional approved portrait, character identity and narrative hook, personality, history, role or affiliations, abilities, equipment, sample actions and playable statistics where approved.
- WEB-LAY-PAG-010 Separate narrative dossier from structured character data; do not imply a concept is an approved class or playable build. Protect GM spoilers. Generate printable sheets through Folio and share canonical versioned data with Aevor Virtual when available.

### E. Catalog and reference page (equipment, artifacts, bestiary, cards)

- WEB-LAY-PAG-011 Provide an editorial collection index with stable links, informative metadata, optional approved thumbnails and individual entry pages. Support search, meaningful filters, sorting, pagination and accessible empty states when actually implemented.
- WEB-LAY-PAG-012 Use domain-specific metadata (period availability, mechanical status, card deck, provenance, ecology or limitations as applicable). Present values from canonical sources; Forma owns presentation, not game meaning.
- WEB-LAY-PAG-013 Support image-free entries, text equivalents and readable designed card faces with versioned rules. Do not make filters, cards or export links decorative or inert.

### F. Interactive experience (playable encounters and demonstrations)

- WEB-LAY-PAG-014 Compose environmental scene or narrative, current situation, meaningful player choices, contextual controls, status and consequences, accessible outcome announcements, reset and navigation out of the experience.
- WEB-LAY-PAG-015 Use Limen for browser effects, F# WASM for domain authority, Forma for presentation, and Ordo or other applicable Echelon systems for state/validation. Do not duplicate the canonical gameplay engine or write application decisions in JS.
- WEB-LAY-PAG-016 Provide static worked equivalents, reduced-motion behavior, keyboard/touch support and graceful fallback. No registration or tracking required for introductory examples. This page family may be specified before implementation; no dummy playable experience is exposed.

## 7. Theme and identity requirements

- WEB-LAY-THM-001 Midnight and Archive are complete expressions of the same Aevor brand. Midnight is atmospheric and immersive; Archive is scholarly and editorial. Both support every route, page family, state and interaction.
- WEB-LAY-THM-002 Preserve the base palette: Midnight Ink #171C22; Aged Brass #B89A60; Ivory Parchment #F1E8D6; Deep Petrol #23494D; Oxblood #783B40; Antique Silver #A6ADB2. Use contrast-validated semantic derivatives rather than requiring every combination of base colors.
- WEB-LAY-THM-003 Use the current Forma brand manifest and compiler. Typography, color and visual identity are Aevor-owned; reusable presentation belongs upstream.
- WEB-LAY-THM-004 Default to OS preference on first visit. Provide explicit Midnight, Archive and System selection with persistence through the upstream contract. **OD-WEB-003 (decided 2026-12-10):** no temporary Aevor-specific selector; implement and resolve forma#223 (with Limen where needed), release it and integrate it. Do not display a theme control until it works, and do not add a second state mechanism.
- WEB-LAY-THM-004a The upstream contract shall provide: an explicit choice of light, dark and system; persistence across navigation and reload; correct first paint with no flash of the wrong theme on a cold load; harmless behaviour when storage is unavailable; a native, keyboard- and screen-reader-operable control with an accessible name and announced state; no-script fallback to the system preference with no inert control shown; and brand-owned labels (Aevor names them Midnight and Archive).
- WEB-LAY-THM-005 Test all layout families in both themes, including focus, contrast, forced colors, imagery, print where appropriate, and static or failure states. Maintain readable content if images or web fonts fail.
- WEB-LAY-THM-006 Avoid generic occult motifs, unnecessary icon decoration and artificial aging. Final wordmark, emblem, fonts and imagery remain subject to creative, provenance and publication approvals.

### Visual direction (OD-WEB-008, approved with refinement 2026-12-10)

- WEB-LAY-THM-007 Direction A, Scholarly editorial, is the primary identity: the masthead, shell, reading typography, rules and default page compositions.
- WEB-LAY-THM-008 Direction B, explorers' atlas, is the expression for discovery, navigation, historical material and reference collections: subject indexes, atlas contents, local navigation, place and period pages, catalogues and the library.
- WEB-LAY-THM-009 Direction C, sophisticated occult, is the expression for magic, cosmology, supernatural subjects and mysteries: those pages may use C's axis, darker grounds, measured asymmetry and restrained ornament, within WEB-LAY-THM-006.
- WEB-LAY-THM-010 The three are complementary expressions of one brand. They share the wordmark, palette, type families, rules and component vocabulary, are expressed by subject (not by route accident), and are documented and tested together. Preserve atmosphere, visual variety and deliberate composition; avoid an excessively academic site and any resemblance to a generic Echelon site. The approval covers the overall creative direction only, not every design decision or the final logo.

## 8. Echelon integration and ownership

- WEB-LAY-ECH-001 Inspect the actual pinned Forma release, canonical markup, tokens, brand compiler and layout/component inventory before implementing any shell or layout. Consume released features; do not copy or fork generic CSS, markup behavior, responsive utilities or components.
- WEB-LAY-ECH-002 For every confirmed reusable gap, add evidence to the existing capability register, link the Aevor requirement, create or update the appropriate upstream issue/work item, implement and test upstream, obtain a release, update the pinned dependency and verify in Aevor. Do not create unnecessary new Echelon systems.
- WEB-LAY-ECH-003 Keep Aevor-specific routes, content, approved artwork and brand values local. Use documented Forma composition mechanisms; temporary local exceptions require explicit authorization, narrow scope and removal conditions.
- WEB-LAY-ECH-004 Use the existing F# static generator for editorial routes, Limen for browser interoperability when interaction is justified, and Folio for printable layouts. Evaluate other Echelon capabilities on actual need, not nominal adoption.
- WEB-LAY-ECH-005 Maintain explicit dependency/version records, commercial licensing blockers and the applicable upstream governance process. Do not expand this milestone into an unrelated framework migration.

## 9. Layout-first delivery queue

Implement in this order, with visible previews and independent work proceeding when dependencies are blocked. Hero work is intentionally placed after the structural foundation; this is an implementation sequence, not an obligation to finish every content entry before starting the hero. Page-family samples may use approved text and existing content without artwork.

| Stage | Deliverable | Minimum visible acceptance |
|---|---|---|
| L01 | Global header and navigation | Shared, functioning header on every existing route, current state, keyboard/mobile behavior, desktop/mobile comparisons |
| L02 | Footer and secondary navigation | Consistent, useful footer; no dead links |
| L03 | Desktop and mobile layout system | Shared responsive composition; width, reflow and source-order evidence |
| L04 | Typography and editorial hierarchy | Legible shared hierarchy in both themes; candidate fonts and reading samples reviewed |
| L05 | Section landing page template | Real World or Game landing page with meaningful paths into available content |
| L06 | Illustrated article template | One useful editorial sample with optional figure/caption and source labeling |
| L07 | Rules and learning template | One approved worked gameplay example, topic navigation and deep links |
| L08 | Character dossier template | One approved character or concept sample with optional portrait and appropriate data |
| L09 | Catalog and reference template | One meaningful collection and entry; only functional filters/controls exposed |
| L10 | Interactive encounter template | A reviewable accessible experience structure; playable behavior only when rules and Echelon contracts permit |
| L11 | Homepage hero and living environment | Revisit existing spatial-dissonance-and-living-worlds.md, artwork approvals and rendering experiments after structural review |

- WEB-LAY-DEL-001 Each increment must improve the actual existing site or produce a reviewable working preview, not merely add specs. Build and test before claiming implementation. Preserve working routes and avoid blank intermediate pages.
- WEB-LAY-DEL-002 Record stage status, requirement IDs, affected routes, Forma component contracts, upstream gaps, screenshots, exact test results, commit/PR, blockers and next action in the existing development records.
- WEB-LAY-DEL-003 Development-only design gallery/fixtures and unfinished content must not enter deployment artifacts. Deploy eligible preview increments through the existing tested main-branch workflow subject to repository governance.
- WEB-LAY-DEL-004 The next independently actionable increment is L01, not hero generation, artwork layer production or a new renderer. Prepare L02-L04 alongside it only where doing so improves the shared shell without delaying a visible result.

## 10. Verification and definition of done

- WEB-LAY-QA-001 Reconcile with design-implementation-acceptance.md; record an implementation-to-requirement matrix with statuses not started, partial, implemented, verified, blocked or not applicable with justification.
- WEB-LAY-QA-002 Run the existing reproducible build, static route/link/artwork checks, Chromium/Firefox/WebKit browser matrix, automated accessibility tests and screenshot jobs. Include every new route/page family, both themes, 320–1920 px required widths and no-script navigation.
- WEB-LAY-QA-003 Add checks for responsive menu/utility behavior, current section, direct links, back/forward, keyboard and focus, zoom/text-spacing, contrast, reduced motion, image/font failure and graceful degradation as applicable. Keep unavailable manual screen-reader and real mobile Safari tests explicitly outstanding.
- WEB-LAY-QA-004 Review actual desktop and mobile screenshots for editorial hierarchy, composition, typography, readability, visual consistency and brand fit. Automated pass is not creative approval.
- WEB-LAY-QA-005 Verify deployed preview after authorized merge, including build identity, navigation, custom-domain routing and noindex. Do not claim a deployment based on a PR artifact alone.
- WEB-LAY-QA-006 Require no fake controls, no unapproved assets, no duplicated generic Echelon implementation, no invented rules, and no regression of an existing working route. Document unresolved upstream and owner decisions rather than misrepresenting completion.

## Open design decisions

- Exact top-level labels, routes and placement of Journal, GM and Player Resources; taxonomy is a proposed baseline.
- Header composition (single row, two-level editorial band or other tested Forma layout), mobile navigation pattern and precise spacing.
- Explicit theme utility: resolved by OD-WEB-003 (upstream implementation through forma#223; no temporary exception).
- Visual direction: resolved by OD-WEB-008 (A primary, B for discovery and reference, C for the occult). Individual design decisions and the final logo remain open.
- Search infrastructure and its information scope.
- Final typography and wordmark/emblem; publication approvals remain separate.
- Detailed composition, breakpoints and sample content for each page family; use the documented constraints and evidence to refine them.
- Final cinematic hero remains deferred by owner direction.

No new layout implementation, visual verification or deployment is implied by this requirements record.
