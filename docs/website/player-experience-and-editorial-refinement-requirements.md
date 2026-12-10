# Website player experience and editorial refinement requirements

Recorded 2026-12-10 from the owner's request to formalize the latest website evaluation. Status: proposed implementation baseline for review, not a new creative approval, rules approval, artwork approval or public launch authorization.

## 1. Baseline, authority and objective

Live development preview: https://aevor.kevinmmiller.us/. Observed main at 09383746ff24b1d3295e1f5e0f45df03f34a02dc; latest successful deployment observed at a4fe54e3a0c260a91567984d2492c7f78344e830, run [48653598175](https://github.com/kemiller2002/aevor/actions/runs/48653598175), including build, Chromium, Firefox, WebKit and deploy. Review evidence: development/checkpoints.md and captures in checkpoints/v02 (homepage), v04 (Archive atlas), v05b (mobile occult article), v06 (live Midnight Game). Captures are from different checkpoints; do not imply all were independently recaptured from current live. Prior evaluation was visual/source review, not independent live interaction or human usability testing.

Existing foundation: Forma 1.4.0, F# static generator, six normal routes and branded 404, centered editorial masthead, World atlas, Chicago and Hidden Knowledge articles, Game learning layout, About, Midnight/Archive system preference. OD-WEB-008 approved A as primary identity with B for exploration/reference and C for mysteries; OD-WEB-004 approved Cormorant Garamond and Source Sans 3; OD-WEB-007 approved tracked Source Sans 3 labels; OD-WEB-003 requires upstream theme selection, no temporary local selector. OD-WEB-005 applies Praxis to upstream repos only. Artwork approval, final logo, commercial license and public launch remain separate gates.

This document refines, not replaces:
- site-layout-and-information-architecture-requirements.md (WEB-LAY-*).
- remaining-experience-roadmap.md (WEB-EXP-*).
- first-impression-release-gate.md (WEB-LAUNCH-*).
- player-acquisition-and-homepage.md, interactive-editorial-navigation-requirements.md, component-design-system-requirements.md, visual-identity-requirements.md, sophisticated-occult-direction.md, design-implementation-acceptance.md, original-artwork-policy.md, incremental-echelon-integration.md, spatial-dissonance-and-living-worlds.md.
- Current owner decision queue, canonical design/rules documentation, art workflow and manifest, research ethics decisions, release governance.

New requirement IDs WEB-PX-* are stable. Where older requirements overlap, link the same implementation evidence rather than implementing twice. Later explicit owner decisions govern. Resolve conflicts before claiming acceptance.

### Product outcome

- WEB-PX-001 The site shall progress from explaining Aevor to demonstrating the experience of playing Aevor. A first-time visitor should be able to discover the premise, find a character or situation that interests them, understand a meaningful decision, try the game, and find materials to share or start with friends.
- WEB-PX-002 Retain the established editorial identity and working shell. Improve specific shortcomings rather than initiate another wholesale redesign. Treat the site as a combination of an exceptional RPG sourcebook, explorable historical atlas and collection of mysterious documents, not a software product template.
- WEB-PX-003 Prioritize human adventure, discovery, agency, wonder and consequential choices; intellectual depth supports entertainment rather than replacing it. The experience should engage existing tabletop RPG players and newcomers without requiring D&D knowledge or disparaging other games.
- WEB-PX-004 Retain the approved design expressions as complementary registers of one brand, not distinct site themes: editorial default, atlas for exploration and reference, occult for magic, cosmology and mysteries. Midnight and Archive remain independent theme preferences applicable to all three registers.
- WEB-PX-005 Prioritize meaningful vertical slices with real content and functional navigation. Do not launch empty categories, fake controls, speculative rules, fabricated endorsements or artwork without approval. Preserve established routes and the noindex development preview.
- WEB-PX-006 Separate public preview, creative review, research testing, and commercial launch. A public noindex preview is not access-controlled. Keep confidential material, research data and GM secrets out of deployed artifacts and public repository material.

## 2. Responsive masthead and contextual layout refinement

- WEB-PX-LAY-001 Preserve the approved centered tracked AEVOR text identity, display/body typefaces, fine rules and editorial motto. Final logo and emblem remain subject to separate artwork and trademark decisions.
- WEB-PX-LAY-002 Provide a compact masthead expression for interior pages and small screens using the same recognizable identity and navigation; do not shrink the existing composition indiscriminately or switch to unrelated app chrome. The full expressive masthead may remain on discovery/home pages. Evaluate compact variants through actual renders.
- WEB-PX-LAY-003 Reduce excessive vertical space before article content. The reviewed 390px mobile Hidden Knowledge capture placed its opening approximately 410 CSS pixels down the page (estimate from capture). Proposed engineering targets: at 390x844 portrait, reduce baseline header-plus-local-nav footprint by at least 25% and expose the page title and opening lead in the initial viewport for representative article routes at default text size. At 320px and increased text sizes prioritize legibility/reflow and meaningful navigation over fixed height targets. Capture measured positions and justify exceptions rather than clipping.
- WEB-PX-LAY-004 Preserve working primary destinations, accurate current section, accessible home link, sufficient targets, keyboard order, visible focus, skip link and native links. If a disclosure is necessary for larger navigation sets, use a verified Forma contract with usable no-script fallback; no dead hamburger, search or theme controls.
- WEB-PX-LAY-005 Recompose local topic navigation on narrow screens so it does not displace the subject itself. Provide a clear relationship between title, section, current page, outline and related articles; avoid duplicating primary navigation or forcing the article outline to appear only after the entire article if it is needed to find sections.
- WEB-PX-LAY-006 Optimize desktop columns by content purpose. Compare two- and three-region editorial variants, using a readable main measure, proportionate gutters and deliberate alignment. Allow optional context rails to collapse or use space appropriately when absent. Do not simply make prose lines excessively long or fill space with decorations.
- WEB-PX-LAY-007 Use side regions for useful maps, marginal notes, glossary entries, citations, related characters/places, next reading, rules references or approved illustrations. Avoid empty rail reservations, arbitrary sticky content, repeated generic quotations and visually heavy boxes.
- WEB-PX-LAY-008 Preserve page-family differentiation: discovery features, atlas indexes, editorial prose, dossiers, reference entries, lesson/scene plates and interactive experiences must not all become the same grid or page template. Distinctiveness must survive absent artwork.
- WEB-PX-LAY-009 Improve section rhythm where large blank intervals impede flow. Preserve breathing room at significant transitions; compare actual full-page screenshots and first viewport. No global CSS changes that alter unrelated products.
- WEB-PX-LAY-010 Both Midnight and Archive must render each page family and subject expression coherently. Preserve approved typography and palette; verify accent contrast, muted text, link recognition, focus and forced-color behavior. Do not impose theme by subject or hide the user's preference.
- WEB-PX-LAY-011 Implement persistent Midnight/Archive/System choice only through the released upstream contract (Forma #223 and Limen as appropriate), including pre-paint correctness, storage denial handling, accessible labels and graceful system fallback without JS. No local exception (OD-WEB-003).
- WEB-PX-LAY-012 Introduce any new search, navigation utility, contextual control or action only with working functionality, relevant content and accessible semantics. Keep search optional until a real eligible corpus and index exist.

Acceptance: compare baseline and candidate for homepage, atlas, occult article, game and new dossier at 320/375/390/768/1024/1440/1920 CSS px, both themes. Measure masthead/title/lead visibility and main-column reading measure; confirm no overflow, keyboard obstruction, hidden destinations or lost article access. Review real screenshots, not mockups. Target values are proposed, not owner-established thresholds.

## 3. Characters: highest content priority

- WEB-PX-CHR-001 Establish a Characters landing page only when it contains meaningful, reviewed character entries. Provide independently addressable dossiers and links from relevant world, game and adventure pages. Use the proposed /characters/ route without breaking existing URLs.
- WEB-PX-CHR-002 Start with the established recurring adventurer roster and character bible. Reconcile names, physical identity, cultural/historical context, relationships, chronology and status with canonical records; do not invent background details to fill a template.
- WEB-PX-CHR-003 Each dossier shall give a recognizable identity, short narrative hook, personality, motivation, role, competencies, relationships and representative choices/actions where established. Distinguish a fictional recurring person, a character concept, a pregenerated playable character and a user-created character.
- WEB-PX-CHR-004 Present human situations, strengths, limitations and contrasting play styles instead of reducing people to statistical summaries or generic classes. Demonstrate how competence and different skills create distinct approaches to a common situation. Avoid stereotypes and anachronistic characterization.
- WEB-PX-CHR-005 Allow image-free dossiers with a deliberate text composition until portrait approval; integrate only approved portrait versions and responsive derivatives, with descriptive alt text and continuity QA.
- WEB-PX-CHR-006 For a character represented as playable, include a validated versioned character sheet, starting abilities, relevant skills/attributes, equipment, resources, applicable Agency cards, example actions and compatible rules version. Do not represent unfinished stats as a finished build.
- WEB-PX-CHR-007 Annotate representative choices to explain why different characters can contribute to exploration, social interaction, investigation, danger and other challenges; avoid claiming all challenges require combat.
- WEB-PX-CHR-008 Connect dossiers to adventures, setting notes, equipment, cards and gameplay examples through real links. Keep canonical data single-sourced and distinguish player-safe from GM-only material.
- WEB-PX-CHR-009 Printable character sheets shall use Folio where suitable, with actual downloadable/printable artifacts, tested pagination, readable monochrome output, accessible HTML equivalent and rules compatibility. No download control before the file exists.
- WEB-PX-CHR-010 Guided character creation is a later capability. Once the rules snapshot permits it, support revision, validation, local saving/export and account-free introductory use; use F# domain authority and compatible Aevor Virtual data rather than duplicate mechanics.
- WEB-PX-CHR-011 Initial slice: one substantive reviewed dossier, then expand to the existing core roster as source content and publication eligibility permit; do not block useful image-free narrative pages on art approval. First playable release still requires complete validated sample characters per WEB-EXP-004 and WEB-LAUNCH-015.

Acceptance: a visitor can identify who a character is, why they might want to play them, what they could attempt and whether they are actually playable. Verify source continuity, player-safe links, responsive layout and any printable artifact.

## 4. Gameplay cards and concrete examples

- WEB-PX-CARD-001 Establish a designed card-face presentation for Agency and World cards with clear distinct purpose, semantic naming and recognizable visual identity. Preserve a coherent family across the two decks without relying on color alone.
- WEB-PX-CARD-002 Use real reviewed card records from canonical game documentation. Include card title, deck, trigger/eligibility, effect, timing, cost, limits, duration or resolution when those fields exist in the approved rules snapshot; omit inapplicable fields, mark unresolved mechanics explicitly. Never invent a final effect or cost.
- WEB-PX-CARD-003 Show at least one eligible example of each deck, when available, within a worked situation: what decision the card enables, who controls it, how it changes the situation, and what consequences follow. Clearly distinguish a static example from an executable card.
- WEB-PX-CARD-004 Show Agency as personal exceptional agency and World as shared encounter context only as supported by current rules; ordinary character competence must not be presented as dependent on a card.
- WEB-PX-CARD-005 Design cards for actual reading and use at intended physical size, as screen specimens and in responsive full-size detail views. Define dimensions only from reviewed card requirements; no unreadably scaled thumbnail-only rules. Include accessible HTML text equivalents and keyboard-operable real controls.
- WEB-PX-CARD-006 Preserve versioned deck/card IDs, exact rules snapshot, revision, review/publication status and links to canonical records. Use the same data for website, printable cards and Aevor Virtual when available.
- WEB-PX-CARD-007 Produce printable cards through Folio when appropriate: trim/safe areas, bleed and sheet layout where relevant, print scaling, pagination, duplex alignment when required and legibility. Test physical-print output or clearly record what has not been verified.
- WEB-PX-CARD-008 Evaluate reusable card-face, deck differentiation, numeric typography and print capabilities in Forma/Folio; keep specific rules, nomenclature, narrative and original approved art local to Aevor. No competing generic card library.
- WEB-PX-CARD-009 Do not create a card draw/play simulator until the applicable deck rules and domain transitions are established. For interactive examples enforce actual legal actions in domain code rather than visual state.

Acceptance: reviewed Agency/World examples are readable, understandable without color, linked to their version, and demonstrate a concrete meaningful choice. Static example publication may precede an interactive simulator.

## 5. Adventure discovery and player-facing stories

- WEB-PX-ADV-001 Create Adventures as a meaningful discovery page when a reviewed scenario introduction exists; provide stable per-adventure routes and links from characters, world locations and gameplay examples.
- WEB-PX-ADV-002 Each preview shall communicate a compelling situation, human stakes, initial setting, genre/tone, the kinds of decisions characters may face and how to begin when a scenario is actually available. Label prototype status, intended group/character needs, experience and duration only when supported by evidence.
- WEB-PX-ADV-003 Lead with a human problem or intriguing event rather than an exhaustive lore explanation. Show different opportunities for investigation, social interaction, exploration, preparation and conflict where supported by the scenario.
- WEB-PX-ADV-004 Preserve mystery. Separate player-safe hooks from GM-only solutions, hidden motivations, maps, outcomes and secrets. Spoiler warnings are not access control; confidential material must not be included in public artifacts.
- WEB-PX-ADV-005 Reuse established campaign material, including the initial Chicago setting, only after checking canonical version and player-safe eligibility. No invented canonical event, final campaign mechanics or outcome for website purposes.
- WEB-PX-ADV-006 Support future settings, periods and realities through common adventure metadata rather than Chicago-specific assumptions. Cross-reference actual world articles and appropriate characters.
- WEB-PX-ADV-007 Provide direct links to real available starter materials and relevant learning resources. No fabricated adventure downloads, purchase availability, signup, or release dates.
- WEB-PX-ADV-008 The first runnable starter scenario must include preparation, characters, rules references, meaningful alternate outcomes, consequences, GM guidance, necessary handouts/maps and cold-start validation by an independent GM (WEB-EXP-007..012). A promotional page does not establish scenario completeness.

## 6. The Game and short playable encounter

- WEB-PX-PLAY-001 Preserve the V06 learning guide and expand it from explanation toward worked actions. Present what the player intends, what the character can reasonably do, whether meaningful uncertainty exists, what resource or card decisions are available, and how results change the situation.
- WEB-PX-PLAY-002 Organize modular gameplay topics, with stable links and contextual navigation: declaration and competence; resolution and d20; Resolve; Agency/World cards; investigation; social action; combat; magic; advancement, as approved. Do not publish unresolved mechanics as definitive.
- WEB-PX-PLAY-003 Use the existing private-library-after-dark scene as the candidate first interactive introduction; validate or replace it using approved source material. Keep it independent of a full starter solution and avoid new canon.
- WEB-PX-PLAY-004 Provide a short, optional, account-free playable experience (proposed target 3–5 minutes, not an established duration). Explain the situation and stakes quickly; provide at least two materially different legal approaches with observable feedback and a meaningful conclusion. The existing four illustrative choices are candidates, not mandatory final branches.
- WEB-PX-PLAY-005 Let the visitor make an actual decision, not merely click through explanation. Reveal character competence and resolution in context. When a roll is warranted, explain its purpose and show the result and consequences; routine success need not require a roll.
- WEB-PX-PLAY-006 Demonstrate a resource or card tradeoff only when its exact rules are established for the demonstration snapshot. Preserve player agency; do not manufacture guaranteed outcomes or claim arbitrary UI actions are legal game decisions.
- WEB-PX-PLAY-007 The encounter must have finite outcomes, replay/reset, clear progress and an exit to other content. Do not punish exploratory play with dead ends or require sign-in, external app, downloads or payment. Make any alternative endings consistent with approved scenario rules.
- WEB-PX-PLAY-008 Establish an explicit compatible demonstration rules snapshot with authoritative F# state, legal actions, randomness/resolution and consequences. Use Limen for browser effects, WASM for interactive domain execution, Forma for UI, appropriate Ordo capabilities if demonstrated. Reuse or extract shared game logic with Aevor Virtual; do not duplicate rule authority in JS or CSS.
- WEB-PX-PLAY-009 Provide accessible semantic controls, keyboard and touch access, visible focus, meaningful announcements of result/state changes, reduced motion, no mandatory audio, branded loading and actionable error handling. Include equivalent static worked explanation if runtime unavailable; do not present static fallback as interactive.
- WEB-PX-PLAY-010 Verify state transitions, legality, replay, boundary outcomes, random resolution handling and relevant seeded/reproducible tests; exercise full browser journeys. Track rule dependencies; when blocked, deliver reviewed static examples independently.
- WEB-PX-PLAY-011 On completion, offer real next steps: read a relevant character or adventure, learn more, replay or obtain an available starter. Add Start Playing navigation only when an appropriate working destination exists.
- WEB-PX-PLAY-012 Do not collect free-text responses, identity, analytics or research data by default. Respect adults-only research, consent, withdrawal and export requirements in existing playtest governance. Informal family feedback is not research data.

Acceptance: an independent visitor can complete the introduction, explain what they did and why the outcome changed, replay or leave, and identify a next action. Test both themes, mobile/no-script fallback, keyboard-only and failure paths; record measured duration and observations, not assumed engagement.

## 7. Library, World atlas and visual reference

- WEB-PX-LIB-001 Grow the Library as curated player-facing content, not a file browser or raw repository dump. Introduce substantive collections incrementally; use stable individual entries, useful summaries, metadata, related entries and consistent references.
- WEB-PX-LIB-002 Preserve atlas as the primary discovery expression for geography, historical settings, locations, institutions, history, expeditions and equipment. Distinguish documented fact, inference, reconstruction and fictional material clearly with appropriate source references.
- WEB-PX-LIB-003 Reuse reviewed historical research with editorial adaptation and provenance; verify period availability, dates, geographical scope, uncertainties and rights. Do not equate a research note or source inventory with a vetted public article.
- WEB-PX-LIB-004 Equipment reference shall include relevant period/category, description, plausible uses, availability, canonical mechanical status, related characters and source context. Rules and pricing values require approved sources; no fictional data implied historical fact.
- WEB-PX-LIB-005 Artifacts and supernatural ecology entries shall communicate folklore or observed evidence, uncertainty, relationships, limitations and possible approaches where eligible. Separate player-safe information from privileged GM knowledge. Preserve established classification and cosmology.
- WEB-PX-LIB-006 Use the occult expression for magic and cosmology: diagrams, structured evidence, marginal notes and unexplained relationships where appropriate. Distinguish in-world knowledge, actual canon and experimental hypotheses; do not finalize unresolved metaphysics.
- WEB-PX-LIB-007 Introduce informative maps, timelines, equipment plates, diagrams and glossary links when approved. Supply accessible text equivalents and avoid encoding essential information solely visually.
- WEB-PX-LIB-008 Implement search/filter/sort only when enough reviewed entries justify them; accessible labels, stable shareable state where appropriate, meaningful empty states and no indexing of private/unpublished content. Static index and browsable links must remain useful.
- WEB-PX-LIB-009 Keep editorial reference and game mechanics linked rather than copied. Use canonical identifiers, version, source, owner and publication eligibility; detect drift.
- WEB-PX-LIB-010 Initial slice: one genuine collection with enough substantive entries to demonstrate its navigation, then expand according to source readiness. Full encyclopedia is not a prerequisite for the first playable release.

## 8. Original visual storytelling and artwork

- WEB-PX-ART-001 Build a coherent visual storytelling vocabulary: character portraits, scenes of action and interaction, maps, diagrams, artifacts, equipment plates, designed cards and original illustrations that communicate meaning. Do not treat artwork merely as filler for empty columns.
- WEB-PX-ART-002 Define each asset's narrative or instructional purpose, subject, placement, intended audience, historical/canonical constraints, responsive crops, accessibility description and rights/provenance before publication.
- WEB-PX-ART-003 Follow original-artwork-policy.md and the art production workflow. Only publication-approved assets and verified derivatives may render in deployed artifacts. Owner's general layout approval is not artwork approval (OD-WEB-006). Do not use stock/third-party imagery or unapproved vector logo.
- WEB-PX-ART-004 Preserve recurring character faces, clothing, physical details, setting continuity and period authenticity. Review for malformed details, inappropriate visual associations, anachronisms, misleading maps/diagrams, illegible text and clichéd imagery.
- WEB-PX-ART-005 Favor composition that shows people acting, investigating and discovering, not exclusively posed portraits or grim supernatural subjects. Keep sophisticated occult restraint, human agency, mystery and wonder; avoid generic horror/steampunk.
- WEB-PX-ART-006 Use image-free alternatives and keep useful editorial text visible while individual approvals are pending. Do not ship fake image placeholders or empty artwork regions.
- WEB-PX-ART-007 Provide appropriate responsive formats, sizes, captions, alt text, decorative treatment where justified, lazy loading below fold and stable dimensions; measure loading costs and verify image failure fallback. Preserve original source and derivative hashes in manifest.
- WEB-PX-ART-008 Prioritize assets tied to initial character dossiers, two-deck examples, adventure hooks, first encounter and relevant atlas/reference entries. Art production and independent editorial work may proceed in parallel; publication is gated individually.

## 9. Homepage and living environment (deferred, not cancelled)

- WEB-PX-HOME-001 Preserve the current homepage hero during the next supporting-experience increments. Revisit after the shared layout is refined and characters, gameplay examples, adventure entry points and a meaningful playable path can support its promises.
- WEB-PX-HOME-002 At revision, communicate product type, opening setting, human agency and an inviting action in the first viewport. Prioritize one real primary path, a meaningful secondary path and links to characters or adventures; avoid giant text blocks and redundant CTAs. Test recognition and recall.
- WEB-PX-HOME-003 Develop the original City Between Perspectives and related approved composition studies under spatial-dissonance-and-living-worlds.md. Preserve local historical realism and subtle global contradiction, rather than explicit generic horror. Approve still concept and publication separately before integration.
- WEB-PX-HOME-004 Evaluate static art and small geometry/motion proof before production renderer. Maintain a complete static accessible alternative, pause/reduced motion, no autoplay audio, offscreen suspension, performance budgets and fallbacks; avoid making the living scene a mandatory gateway.
- WEB-PX-HOME-005 Evaluate reusable scene capability only after demonstrated need and second-scene proof; use F#/Limen and Forma controls where supported. Do not start a new generic Echelon system or complete an editor merely to deliver a hero.
- WEB-PX-HOME-006 The finished hero should connect directly to substantive experiences rather than simply create atmosphere. Do not claim a release-ready homepage before the original identity and publication gates are satisfied.

## 10. Sharing, starter, print and distribution

- WEB-PX-START-001 Provide an account-free group introduction with clear description of what Aevor is, what players need, what to expect, how to invite friends and available next steps. Links must lead to real resources.
- WEB-PX-START-002 Support stable direct links to eligible characters, adventures, cards, articles and demos. Provide accurate titles/descriptions and approved social imagery when available; preserve noindex until separately authorized.
- WEB-PX-START-003 Deliver a usable starter package from one compatible rules snapshot: quick-start guide, pregenerated characters, printable cards, scenario, GM setup, handouts/maps where required and preparation instructions. Use Folio appropriately and test actual downloads and printing.
- WEB-PX-START-004 Package real downloadable files with version, compatibility, provenance, licensing, checksum/changelog where relevant. Clearly separate preview from commercial release; no fake availability or checkout.
- WEB-PX-START-005 Cold-start review by an independent GM and full newcomer journey (shared link, first impression, encounter, character, starter and group setup) are mandatory first-playable release evidence. Record omissions and corrections, rerun critical failures.
- WEB-PX-START-006 Aevor Virtual integration uses shared versioned rule/data contracts, explicit availability, offline fallback as appropriate and no private playtest exposure. Defer until useful; do not force registration on the introductory site.

## 11. Echelon ownership and engineering

- WEB-PX-ECH-001 Maintain Forma-first reusable presentation, F# static editorial generation and WASM-first domain interaction; preserve tested Pages deployment, existing architecture and routes. Use Limen browser boundary and Folio print when needed; evaluate other Echelon systems by actual responsibility rather than nominal adoption.
- WEB-PX-ECH-002 Inspect pinned and current released Forma contracts before modifying UI. At baseline Aevor consumes 1.4.0 editorial masthead. Do not regress to the local replacement or duplicate reusable geometry. Verify actual release and pinned hashes.
- WEB-PX-ECH-003 Audit the 309-line identity.css baseline and classify rules as legitimate unique brand expression, Aevor-specific composition, reusable gap, released capability not consumed, or justified temporary exception. Line count alone is not a defect or target. Remove redundant overrides only after visual/functional parity.
- WEB-PX-ECH-004 Evaluate upstream capabilities for compact editorial mastheads, optional contextual rails, article/marginal notes, reference indexes, label and wordmark roles, scene/lesson layouts, card faces, table/number typography and print. Review existing Forma issues including #223/#225/#226 and their current status; do not open duplicate issues.
- WEB-PX-ECH-005 For a genuine reusable gap document evidence and consumer need, implement and test upstream using Praxis as required, verify independent consumers, release, pin and consume in Aevor, then remove superseded exceptions. Issue creation alone does not count as implementation. Keep other products unchanged by default.
- WEB-PX-ECH-006 Preserve Aevor-specific typography choices, identity, subject composition, original art and editorial content; no Aevor identity embedded in generic Echelon components. Do not make different products look alike to satisfy compliance.
- WEB-PX-ECH-007 No unrelated UI framework, duplicate rules engine, unnecessary new infrastructure or external dependency without governed decision. Reproducible build, unit tests for F# logic, browser tests, versioned source and documented failure behavior.
- WEB-PX-ECH-008 Keep a content/route inventory with ID, canonical source, version, subject expression, page family, owner, eligibility, navigation visibility, asset IDs and evidence. Use stable route links and compatibility when paths change.

## 12. Quality, evaluation and launch gates

- WEB-PX-QA-001 Every increment must demonstrate a real content or experience improvement. Record source/requirements addressed, actual code and rendered behavior, test results, screenshots, commit/PR, deployed version, remaining shortcomings and decisions. Separate proposed, implemented, verified, deployed, visually reviewed and owner approved.
- WEB-PX-QA-002 Run existing reproducible build, route/fragment checks, artwork hash gate, noindex checks, Chromium/Firefox/WebKit and applicable new F# domain tests. Add tests for actual interactions and domain outcomes, not only element existence. No test weakening to pass a design.
- WEB-PX-QA-003 Verify WCAG 2.2 AA applicable criteria, keyboard/focus order, reflow and 200%/400% zoom, text spacing, forced colors, reduced motion, font/image failure, no-script behavior, real mobile Safari and screen reader where available; report untested cases. Automated axe pass alone is not full accessibility conformance.
- WEB-PX-QA-004 Capture before/after actual renders at 320/375/390/768/1024/1440/1920 widths in both themes, including primary page families and meaningful interaction states. Inspect actual visual composition, legibility, perceived affordances and brand fit. Keep prototypes out of deployment.
- WEB-PX-QA-005 Test user journeys: new visitor from shared link, returning reader, potential GM, prospective player exploring characters, player completing a first action, group organizer retrieving starter materials. Measure task success, confusion and time where appropriate; record sample size and limits. No collection of minor research data.
- WEB-PX-QA-006 Proposed diagnostic targets (from existing launch gate): recognition of tabletop RPG within 5 seconds, hook recall within 30 seconds, useful next action within 60 seconds; test with independent adults without coaching. Not guarantees or substitutes for observing actual behavior.
- WEB-PX-QA-007 Use subjective visual rubric as structured review: distinct identity, typography, editorial composition, navigation, mobile, atmosphere, engagement and engineering quality. Previous evaluation (7.8/10 overall foundation; engagement 5/10) is an editorial assessment, not empirical performance. No numerical score overrides critical defects or owner's creative judgment.
- WEB-PX-QA-008 Independently verify actual deployment after authorized merge: successful build, all browser jobs, deployment job, correct commit/version, live routes, assets, navigation and noindex. Check rollback readiness. Report unavailable direct live inspection distinctly.
- WEB-PX-QA-009 Public launch requires WEB-LAUNCH-015..025: approved identity/art, compelling homepage, short playable demo, modular guide, complete sample characters, usable starter, GM setup, sharing, independent review, rights/commercial grant and explicit owner launch approval. Do not require exhaustive library, commerce or full builder first. Unsigned license draft is not a grant.
- WEB-PX-QA-010 Conduct editorial review for voice, accessible wording, claims, mechanical/canon consistency and historical accuracy; no unapproved final mechanics, inflated feature availability or placeholder marketing promises.

## 13. Delivery queue and dependencies

Ordering below is a proposed execution baseline following the evaluation, not a replacement for existing release gates or approved owner decisions. Continue independent work when a dependency blocks another slice.

| Increment | Deliverable | Minimum visible acceptance | Dependencies |
|---|---|---|---|
| PX01 | Compact masthead and mobile local navigation | Reviewed mobile/interior comparison, article title/lead closer to top, desktop identity preserved | Forma capabilities; no artwork required |
| PX02 | Characters and first dossier | One substantive reviewed character, real routes and cross-links; expand core roster | Canonical character bible; art optional until approved |
| PX03 | Agency and World card examples | At least one reviewed example per deck when eligible, designed faces, versioned explanatory text | Reviewed card snapshot; Forma/Folio as needed |
| PX04 | Adventures | One player-safe compelling scenario introduction with real next steps | Approved scenario material |
| PX05 | Short playable introduction | Meaningful decisions, feedback, ending, reset, static fallback, tested domain state | Approved bounded demonstration rules; Limen/F# |
| PX06 | Library/atlas growth | Curated substantive reference collection and articles | Reviewed source content |
| PX07 | Visual storytelling integration | First individually approved illustrations/diagrams/cards incorporated into relevant pages | Asset review and manifest gate; parallel art pipeline |
| PX08 | Theme selection and reusable presentation reconciliation | Released upstream selector consumed, persistent correct first paint; redundant overrides retired | Forma #223/Limen and related releases; can proceed in parallel |
| PX09 | Starter and group onboarding | Actual playable starter, sample characters, GM setup, download and print tests | Compatible rules and independent GM review; Folio |
| PX10 | Homepage/living environment | Owner-reviewed static hero and supporting paths; only then restrained motion proof | Layout/supporting experience review; original art approval |
| PX11 | First playable release acceptance | Independent adult player/GM journey and all launch blockers addressed | Separate license and explicit launch approval |

Parallel throughout: desktop layout improvements and marginal content; approved art production and selection; accessibility review; upstream Forma work; rule/canon validation and content inventory. Characters, cards, adventure previews and playable demo are the priority for visitor engagement. Do not turn the sequence into another long infrastructure-only programme. Use the smallest worthwhile vertical slice, then deploy eligible increments through existing preview governance.

## 14. Decision and evidence register

Record per requirement: ID, status, linked earlier requirement IDs, priority, dependency, owner, implementation locator, tests and evidence, deployed revision, open issue, next action. Use not-started/partial/implemented/verified/blocked/not-applicable with justification and separate creative approval. No simulated test result or unobserved deployment claim.

Proposed decisions to verify with owner as needed: compact masthead proportions and mobile reduction target, exact public dossier/adventure/card selection, playable encounter branch content and snapshot, final art selection, timing of return to hero. Reversible design refinements may proceed within existing approval boundaries; canon, rules, final branding, art publication, licensing and launch require their established separate approvals.

No implementation, merge, deployment, creative approval or new rule approval is implied by recording these requirements.

## 15. Mandatory implementation companions

The new player experience requirements are accompanied by two implementation contracts:
- [Forma-first layout, CSS and icon implementation contract](forma-layout-css-and-icon-contract.md): public layout ownership, responsive composition, concrete starting geometry, page-family mapping, CSS boundaries, icon demand register and release/asset-gate requirements.
- [Player-facing copy and page-by-page implementation specification](player-facing-copy-and-page-specification.md): actual draft copy for shared shell, home modules, central six character dossiers, card examples, proposed starter introduction, encounter interface states, Library and Start Playing.

Read both before implementing PX01–PX11. Treat proposed values and candidate component names as reviewable targets, not claims of existing released APIs. Do not implement generic layout in F# or JavaScript, invent content or expose incomplete routes. Extend Forma and its first-party icon registry when a demonstrated reusable gap exists, preserving the brand boundary. Existing requirements, owner decisions and release gates remain in force.
