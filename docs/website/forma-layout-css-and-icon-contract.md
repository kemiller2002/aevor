# Forma-first layout, CSS and icon implementation contract

2026-12-10. Owner direction: control almost all layout through Forma and CSS; expand the icon library where needed; document the implementation rather than leave visual or content decisions to chance. Companion to player-experience-and-editorial-refinement-requirements.md and player-facing-copy-and-page-specification.md. These are proposed implementation specifications, not evidence of released capabilities or creative approval.

## 1. Architecture and boundaries

- WEB-FC-001 All reusable page geometry, alignment, responsive behavior, spacing, type roles, surfaces, control states, focus, icon presentation and print-related component presentation shall be controlled by Forma public semantic HTML/CSS contracts, brand/skin configuration and documented CSS extension points. Native semantic HTML supplies structure and reading order. Layout must not require runtime DOM measurement or JavaScript.
- WEB-FC-002 F# generates semantic content and typed page configuration (route, page family, subject expression, masthead density, permitted contextual regions, publication eligibility). It shall not generate CSS strings, inline styles, pixel coordinates, breakpoint-specific duplicated markup or imperative layout logic. Exceptions for genuinely dynamic diagrams/graphics require explicit documented rationale and accessible equivalent.
- WEB-FC-003 CSS controls geometry; domain state controls what actions/content exist. Never hide confidential, unapproved or unauthorized material with CSS. Never encode game legality or resource state in layout classes.
- WEB-FC-004 Reuse pinned Forma 1.4.0 or a verified later release; inspect actual patterns/catalog, package assets and schema first. Canonical class names, attributes and custom properties must exist in consumed release. Every proposed hook below is a capability candidate until shipped and tested.
- WEB-FC-005 The Aevor manifest owns semantic colors, font families and other supported brand roles; compiled CSS is generated, not hand edited. Aevor's CSS owns unique identity: lettering, dateline, ornament, editorial subject treatments, content-specific compositions. Shared layout algorithms and reusable component variants belong in Forma. Brand-specific SVG marks/illustrations are not Forma UI icons.
- WEB-FC-006 Use CSS Grid/Flexbox, logical properties, minmax, clamp, intrinsic sizing and container/media queries where appropriate. Use shared tokens, not fixed page coordinates. No absolute positioning to solve normal-flow layout; only bounded decorative overlays with no meaning or pointer obstruction.
- WEB-FC-007 No local forks of Forma components or second design system. Audit every direct .forma-* override in identity.css; classify legitimate identity vs reusable gap vs redundant release feature vs temporary documented exception. Apply upstream SiteCssPolicy using the version-matched tool and actual installed CSS where available; record results and exceptions. If a rule needs an exception, identify owner, issue, exact scope, justification, test and removal trigger. Do not weaken the policy or artificially reduce CSS line count.
- WEB-FC-008 Prefer documented public variables, variants, composition primitives and native HTML. When a capability is missing, extend Forma's public API, schema/compiler if applicable, documentation and tests, release and consume. Avoid arbitrary consumer-specific style switches, overly granular token proliferation or relying on undocumented internal selectors.
- WEB-FC-009 Keep layers deterministic: shipped Forma CSS, compiled Aevor brand CSS, Aevor identity and scoped editorial composition CSS. Declare cascade ordering explicitly; do not rely on !important specificity escalation. If splitting identity.css, preserve parity with screenshots and computed styles. Candidate files below are names, not mandated migration.
- WEB-FC-010 Layout changes must be reviewable independently from content changes. Demonstrate that the same semantic content can render different legitimate page compositions through documented CSS presets; preserve reading order, links and accessibility. Theme changes never alter game state or content.

| Concern | Owner | Example |
|---|---|---|
| Generic geometry and accessible component behavior | Forma | Masthead bands, optional rails, adaptive grid, focus, control targets |
| Brand data | Aevor manifest + Forma BrandCompiler | Semantic palettes, fonts, shape |
| Brand-specific editorial appearance | Aevor CSS | Brass rules, typography treatment, dateline, occult accents |
| Page family and subject semantics | Aevor F# | Dossier, atlas, learning, reference, occult |
| Theme preference runtime | Released Forma/Limen contract | Midnight/Archive/System, pre-paint, storage fallback |
| Interaction and legal state | F# domain/Limen/appropriate Ordo | Choices, dice, cards, feedback |
| Print geometry and reusable output | Folio with Forma where applicable | Sheets, cards, booklets |
| Approved visual content | Aevor artwork pipeline | Portraits, maps, plates, final logo |

## 2. Explicit page configuration and CSS composition

- WEB-FC-011 Keep typed F# configuration in the existing route inventory. Proposed dimensions: PageFamily = Discovery | AtlasLanding | Article | Dossier | Learning | Adventure | ReferenceIndex | ReferenceEntry | Encounter | Starter | Error; Expression = Editorial | Atlas | Occult; Masthead = Full | Compact; Regions = MainOnly | ContextMain | MainAside | ContextMainAside. Select by content, not arbitrary page name or viewport. Reconcile names with existing route record and public Forma variants; do not create incompatible parallel enum systems.
- WEB-FC-012 Define optional region markup in the generator: section navigation, main article/feature, contextual aside/outline. Absent content means absent region, not an empty reserved column. Generic grid adapts to actual regions; content-specific selection does not change DOM order across breakpoints.
- WEB-FC-013 Theme is independent of expression and page family: retain data-forma-brand="aevor", existing data-aevor-expression and released theme attribute contract. Select appropriate layout role via supported Forma API; no invented data-forma-* values passed off as supported. If additional brand attributes needed use data-aevor-* and document semantics.
- WEB-FC-014 Provide a development-only composition gallery: all page families, optional rail combinations, short/long titles, long navigation, missing images, sparse/full content, both themes, all three expressions, actual controls and static fallback. Label specimens; gallery must not deploy.
- WEB-FC-015 Candidate public Forma extensions: editorial density (full/compact), variable editorial masthead typography and spacing, optional rail sizing and placement, article openings, section/department rhythm, labeled context/related reading, ordered index, marginalia, captioned media, scene plate, numbered lesson, dossier header, card face/deck presentation, reference entry/table roles. Inventory existing capabilities first. Do not necessarily implement all as new components; prefer composition or extension of existing patterns.

### Candidate component/region matrix

| Page family | Ordered content regions | Wide composition | Narrow composition |
|---|---|---|---|
| Home/discovery | masthead, feature, character/game/adventure entry points, footer | full masthead, asymmetrical feature with future approved artwork, varied editorial modules | one reading column, functional links, no blank media slots |
| World atlas | section index, opening, contents, feature, related field notes | optional left index + main feature + useful aside | local index compact disclosure if released; title/lead early; inline contextual links |
| Article | topic navigation, title/lead, article, references/related | reading-measure main, optional local/outline rail; meaningful marginalia | title/lead early; in-page outline near start if useful; context after relevant text |
| Dossier | section nav, identity/hook, optional portrait, biography, capabilities/actions, connections | identity/portrait paired when approved, facts and reading column; no empty portrait slot | identity then portrait if present, readable content and actions |
| Learning | section nav, opening, scene, lessons, concrete example, next action | main lesson with optional outline/context; scene plate and numbered steps | full width reading sequence; reachable lesson links |
| Adventure | hook, initial situation, kinds of decisions, logistics/availability, related | editorial feature + concise metadata; no secret details | hook first; accessible facts and actions |
| Reference index/entry | categories, title, summary, entries or attributes, sources, related | index/entry geometry with optional filters and text/image plate | native links/list, reflowed attributes; no mandatory horizontal table |
| Encounter | title, situation, legal choices, resolution/feedback, exit/replay | readable scene/action area; stable visible outcome and control groups | one flow, choice targets full or naturally wrapped, no horizontal scroll |
| Starter | overview, actual resources, setup, compatibility, next steps | checklist/list and optional metadata | clear sequential order, real download links |
| Error | status, explanation, recovery | simple short text, navigation preserved | same content without excess header |

## 3. Layout specification and provisional token values

These are starting measurements for actual comparison, not claimed owner-approved exact design values. All rem calculations assume default browser 16px for evaluation; use scalable units and test altered defaults. Map to the closest existing Forma public role before introducing another token.

| Property | Proposed design target / behavior |
|---|---|
| Main shell max width | existing Forma maximum (verify value); compare ~80–90rem if wide margins need adjustment |
| Fluid page gutter | clamp(1rem, 3.5vw, 3rem), preferably released Forma gutter |
| Reading measure | approx. 60–72 characters; 45–75 ch where practical; avoid long body lines |
| Wide context rail | ~11–15rem, only if content present |
| Wide marginal rail | ~12–16rem, only if useful; optional |
| Grid gap | clamp(1.25rem, 3vw, 3rem) |
| Three-region layout | enable only when main reading measure and both rails fit; candidate container threshold ~72rem |
| Two-region layout | main + useful rail when both fit; candidate threshold ~48rem |
| Narrow layout | one main column; no horizontal overflow; compact local navigation before relevant content |
| Full masthead wordmark | keep approved appearance; verify existing ~2.75–6.5rem clamp |
| Compact masthead wordmark | candidate clamp(1.65rem, 4vw, 3rem); preserve letter spacing and legibility |
| Compact navigation | native links, wrap naturally; no icon-only main destinations |
| Mobile top footprint | reduce reviewed baseline ~410px header+local nav by >=25% at 390x844 default settings; show title and lead; validate reflow at larger fonts |
| Section spacing | scale by content and hierarchy; candidate 2–3rem narrow, 3–5rem wide, less for closely related sections |
| Body type | approved Source Sans 3, use existing readable body role, target 1rem+ and ~1.5–1.7 line height |
| Display type | approved Cormorant Garamond, use hierarchy roles; no tiny display body; avoid unnecessarily forced line breaks |
| Metadata | Source Sans 3 tracked capitals, not monospace; maintain contrast and allow wrapping |
| Rules | semantic tone/brand accent; hairline 1px, double rule as brand ornament; forced colors override correctly |
| Controls | prefer 44px touch height for primary interactive controls; WCAG 2.2 target minimum and exceptions evaluated; no shrinking to fit |
| Surface shape | square or restrained corners; no default dashboard cards/shadows |
| Art | intrinsic aspect ratio, responsive derivatives, caption/alt, stable space only when approved asset exists |
| Motion | static default for editorial; use reduced-motion support; no autoplay audio; hero remains deferred |

- WEB-FC-016 Use CSS-driven responsive recomposition, not device-specific HTML or conditional rendering by screen size. Evaluate source order on desktop and mobile. Avoid CSS order or grid placement that contradicts tab/reading order.
- WEB-FC-017 Use design tokens and documented component custom properties for all repeatable layout controls. Candidate token families: container width/gutter, reading measure, rail widths/gap, section rhythm, masthead density, editorial heading/label roles, rule and control geometry. Reuse existing --forma-layout-* and --forma-type-* roles where possible; new names require upstream review and release.
- WEB-FC-018 Full masthead remains home/discovery option, compact on interior and narrow screens. Keep brand link, primary nav, focus and real destinations. Shorten/hide only genuinely supplementary dateline or motto when necessary; product context remains available on each page. Do not invent a compact menu until the released control supports all users, including no-script.
- WEB-FC-019 Avoid sticky obstruction. Test tall and short viewport, zoom, focused targets, anchors, collapsed/expanded nav. If compact sticky is used, use released offset mechanism and actual measured safe behavior; default editorial masthead can remain nonsticky.
- WEB-FC-020 Section and article spacing shall respond to semantic grouping, not an arbitrary universal gap. Use a feature opening, contiguous related material, clear section breaks, and useful context. No global page-specific patches to move individual headings.
- WEB-FC-021 Use actual text length and optional-region permutations in layout tests. Titles, translated/long labels, no artwork, small datasets and error states must be supported without clipping or artificial minimum content.

## 4. Theme and brand behavior

- WEB-FC-022 Midnight and Archive share semantic color roles through the existing manifest, not separate layout implementations. Both support editorial/atlas/occult expressions. Retain approved typefaces and metadata. Verify text and nontext contrast; do not use faint brass for essential labels if the pairing fails.
- WEB-FC-023 Honor OD-WEB-003: no temporary local theme script. Complete Forma #223 with Limen as appropriate; released static attribute/control and pre-paint contract, storage-denial handling, persistence on navigation, system change behavior, accessible label/state, no-script system fallback. Do not expose control until real.
- WEB-FC-024 Every state uses noncolor cues where necessary; decorative accents never indicate game eligibility or category by themselves. Forced colors, reduced motion and print take precedence over decorative identity.

## 5. Forma icon library expansion

Observed release: Forma v1.4.0 icons/registry.json contains 86 first-party icons. docs/ICONS.md, requirements/ICON-SYSTEM.md, schemas/icon-registry.schema.json, tools/icons/build.mjs and catalog guidance govern contribution. Registry is source of truth; compiled SVG/HTML and hash metadata are generated. Inspect latest release before each implementation. The list below is a semantic demand register, not an order to draw every icon or a claim of gaps in future versions.

| Use | Existing IDs in v1.4.0 | Candidate gaps (only if needed) |
|---|---|---|
| Primary/section navigation | home, compass, map-pin, globe, menu, chevrons, arrows | map (area/atlas, not pin), book-open (reading), library/bookshelf (collection) |
| Characters / groups | user, users | identification-card (dossier) if user + label insufficient |
| Adventure and discovery | compass, map-pin, bookmark, search | binoculars (observation) only if clear distinct use; avoid generic quest icon proliferation |
| Theme | settings, eye (not appropriate theme substitutes) | sun, moon, monitor/system preference; verify explicit state labels |
| Gameplay | workflow (not a dice/card symbol), refresh, help-circle | die/dice, playing-card, card-stack/deck, hand-of-cards if distinguishable at small sizes |
| Reading / reference | file-text, file, folder, archive, bookmark | book-open, library, list-contents (if menu semantics differ), glossary if justified |
| Controls and feedback | add, minus, close, refresh, help-circle, info, success, error, warning, pending | replay/reset only if refresh guidance does not match; no duplicate aliases without semantic distinction |
| Export / print / share | download, print, share, copy, external-link | no new icon expected |
| Media / diagrams | image, camera, maximize, minimize | zoom-in/out or diagram if existing semantics insufficient |
| Accessibility / motion | settings, eye, help-circle | play, pause, volume-off/on if needed by living scene; actual control must work |

- WEB-FC-ICO-001 Map every icon use to an existing stable semantic ID or a documented missing need. Use text-only links when they are clearer; do not add icons simply to decorate every heading or navigation item. No unrelated icon package or copied external geometry.
- WEB-FC-ICO-002 Before drawing new geometry, inspect registry and guidance, compare related symbols and establish a nonduplicative semantic meaning, two plausible generic consumers where practical, intended sizes, accessibility name examples and avoid/use guidance. Candidate names above are not final IDs.
- WEB-FC-ICO-003 Extend Forma upstream through the original icon contribution process: stable lower-kebab-case ID, allowed semantic category (extend category schema/catalog only if justified), original source geometry in icons/registry.json, 24-unit grid, 1.8-unit strokes, round caps/joins, origin original, keywords and catalog guidance. No third-party path tracing, icon font, embedded script/filter/external href or hand edits to dist.
- WEB-FC-ICO-004 Preserve consistent visual weight, optical centering, distinct silhouettes, negative space and legibility; evaluate related pairs (sun/moon/system, single card/deck, book/library, dice/other actions). Never use a die face to communicate an actual roll without a numeric accessible equivalent.
- WEB-FC-ICO-005 Verify compiler and registry schema, generated per-icon SVG and HTML, catalog pages, release metadata and sha256, no duplicate IDs, valid related links, package exports. Run icons:check, build, site:check, release:check and applicable browser tests; record actual results. Follow upstream Praxis.
- WEB-FC-ICO-006 Visually review at 16/20/24/32/48px, light/dark, Aevor and independent brand, forced colors, grayscale/print, 320px reflow. Icon-only controls require an accessible name and appropriate visible text where unclear. Decorative inline SVG is aria-hidden; meaningful image requires alt/accessible label. Interactive action belongs to native button/link, never SVG.
- WEB-FC-ICO-007 Consume pinned generated icon assets/snippets from the released Forma package; verify hashes and package version, no CDN/runtime dependency. Prefer generated decorative inline SVG for currentColor; meaningful static img where appropriate. Use documented --forma-icon-size; do not recolor paths or rewrite geometry locally.
- WEB-FC-ICO-008 Reconcile Aevor artwork hash gate explicitly: ordinary released Forma UI glyphs are functional design-system assets, not fictional original artwork. Before introducing them, define a narrow separate allowlist based on exact released registry IDs, pinned SVG/hash and declared UI purpose; verify positive and negative cases. Keep existing publication-approved hash gate for all Aevor artwork, diagrams, maps, logos, card imagery and derivatives. No blanket exemption by SVG extension, directory or inline markup. Until the contract and tests are reviewed, use text-only controls.
- WEB-FC-ICO-009 Distinguish reusable UI icons from in-world marks, magical notation, heraldry, deck illustrations, character signatures and original visual storytelling assets. The latter are Aevor art with canonical/provenance approval; never add to Forma's generic library merely because they are SVG.
- WEB-FC-ICO-010 Prioritize actual gaps when associated feature is ready: theme controls, reading/reference, gameplay cards/dice, media controls when hero work resumes. Release independently where useful; continue content while upstream blocked. Record IDs, source hashes, version, consuming locations, review evidence and remaining gaps.

## 6. Upstream workflow and acceptance

- WEB-FC-025 For each reusable gap: reproduce in released Forma, inspect issue/PR, classify component vs composition vs brand token vs interaction, make a narrowly scoped upstream change, document canonical patterns and Figma contracts where applicable, verify independent consumers/defaults unchanged, merge and release according to Praxis, update Aevor lock and consume, remove replaced local overrides. Do not claim a capability complete on issue creation alone.
- WEB-FC-026 Audit page generator and stylesheets for presentation embedded in F#, JS-driven layout, inline styling, duplicated mobile markup, arbitrary overrides, unused tokens/classes and unsupported attributes. Record exceptions rather than blindly deleting valid brand work. Existing approved pages must retain or improve appearance.
- WEB-FC-027 Run actual desktop/tablet/mobile captures at 320/375/390/768/1024/1440/1920, both themes and relevant subject expressions; include optional regions, long content, missing images, high zoom, forced colors, no-script, focus, print and new icon use. Record actual geometry at selected widths and visual differences. Test default behavior across distinct Forma consumers.
- WEB-FC-028 Require implementation evidence per capability: released API/source, consumed lock/hash, actual generated markup, CSS controlling geometry, screenshots, tested responsive/focus/semantic behavior, owner review when needed, removal of redundant override. Build success is not visual acceptance.
- WEB-FC-029 Record every deliberate design deviation, unresolved decision and blocked capability in existing development records. Keep approved noindex preview, original art, rule, licensing and launch gates. No new approval inferred.

## 7. Suggested execution order

Audit current CSS and canonical contracts; implement compact masthead/optional editorial rails via Forma where needed; establish typed page composition presets; develop Characters and card page content using companion copy; add only genuinely missing icons through Forma; implement adventure, learning and reference variants; consume verified theme contract; integrate reviewed art and Folio outputs; revisit living hero last. Use actual incremental renders, not requirements-only milestones. Maintain shared library independence and Aevor's distinct design.
