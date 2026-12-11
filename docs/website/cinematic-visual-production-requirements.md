# Aevor cinematic visual production requirements — baseline VP01

Recorded 2026-12-11. Status: proposed implementation baseline following owner review of the generated homepage concept and request to begin requirements. This records a visual target, not approval of the individual art, final logo, copy changes, rules, commercial launch or renderer.

## 1. Governing intent and existing work

The site should feel like an entrance into Aevor, rather than documentation about Aevor. The approved scholarly editorial identity remains the typography and structural foundation; the new direction adds cinematic depth, visual narrative, restrained ornament and discoverable pathways. Do not restart the site, replace the design system, or turn every page into the same cinematic hero.

Observed baseline: Aevor main 9f64cc540f9d30a14dbd9ac2e4e106c014e96587; PR #24 merged; website/forma.lock pins Forma 1.5.0, including the theme bootstrap asset. These are source observations, not verification of the live revision. Recheck main, deployed site, owner decisions and upstream releases before implementing.

Read and reconcile:
- player-experience-and-editorial-refinement-requirements.md (WEB-PX)
- forma-layout-css-and-icon-contract.md (WEB-FC)
- player-facing-copy-and-page-specification.md (WEB-COPY)
- site-layout-and-information-architecture-requirements.md
- visual-identity-requirements.md; sophisticated-occult-direction.md
- spatial-dissonance-and-living-worlds.md (SD)
- original-artwork-policy.md; docs/art/production-workflow.md; current asset/approval/QA registers
- first-impression-release-gate.md; design-implementation-acceptance.md; current owner decisions and capability register.

The 153 previously recorded requirements remain applicable. The homepage hero was deferred while layout was established. The proposed change in sequence is to build a static composition study now to establish the new visual direction, without authorizing expensive animation, public integration of unapproved art or an indexable launch. Record the owner review of the static result separately.

## 2. Visual target VP-REF-001

Original generated design study shown in the conversation on 2026-12-11, tool generation identifier 45db900e-ca25-4499-9f49-63f053e29586. Original filename a_detailed_cinematic_website_homepage_mockup_for.png; SHA256 e26d4f247690831029fef863db7180ab789d16d1f849b0512bd65daad4d59250. Image is preserved in the conversation; original bytes are not attached to this commit. Archive the original bytes under the existing art workflow as a nonpublication design study before claiming the reference is stored in the repository. Do not replace the original hash with a regenerated image. Recover available generation context and record any unavailable provenance. The image is not a production asset, approved visual continuity input, final wordmark, icon registry entry or approved artwork.

Observed composition (descriptive, not a pixel-perfect specification):
- Thin horizontal masthead across the top, AEVOR text identity at the left with an ornamental mark and Chicago dateline; destinations and utilities on the right.
- Wide panoramic hero below, dark copy-safe region at left and atmospheric Chicago riverfront at blue hour across center/right. Warm windows and desk lamp contrast with cool ink and petrol night tones. Foreground includes books, manuscript and scientific instrument; map fragments at edge.
- Large editorial italic display heading, short setting hook and two clear actions rendered as actual HTML in implementation.
- Fine brass section divider with a small central ornament.
- Three image-led, framed gateway panels introducing Characters, Adventures and Play a Scene, with each title and description integrated into its image field.
- A further editorial world section with contrasting typography, text and geometric detail rather than a wall of repeated cards.

Keep: immersive scale, compact masthead, layered depth, warm/cool lighting contrast, selective ornament, purposeful imagery, concise copy, clear routes into the experience.
Refine: reduce the heavy texture, exaggerated ornament, apparent occult-eye/compass logos, tentacle imagery in the notebook and static desk props that overwhelm human adventure. Avoid recognizable real architecture or marks under ART-ORIG-015, period errors and identifiable third-party visual references. No adoption of the generated emblem or typography embedded in the image. The depicted die/card details are illustrative only, not rules evidence. Search, menu, character and gameplay links are visual suggestions, not proof those features exist.

## 3. Nonnegotiable experience requirements

- WEB-VP-001 Convey the tabletop RPG, initial setting, discovery and player agency immediately; make the site inviting before it becomes instructional.
- WEB-VP-002 Balance mystery, wonder, historical realism, human adventure and danger. Avoid generic horror, steampunk, ominous occult clichés, repetitive SaaS panels and excessive darkness.
- WEB-VP-003 Preserve approved Cormorant Garamond and Source Sans 3, palette and three editorial/atlas/occult expressions. Any change to approved identity follows existing governance.
- WEB-VP-004 Keep navigation and text useful without art, JS, WASM or animation. Never use a flattened screenshot as the site, image-based typography, invisible image-map controls, or mandatory cinematic intro.
- WEB-VP-005 All artwork, icons, decorative geometry, logos and map content follow applicable original-artwork, UI icon, provenance and release gates. A study is not publication approval.
- WEB-VP-006 Preserve functional current routes, player-experience requirements, noindex development preview and explicit launch/license gates. Never expose confidential or spoiler-sensitive content by hiding it with CSS.
- WEB-VP-007 Use Forma public presentation contracts and Aevor CSS for almost all layout. F# owns semantic content, route metadata and domain state, not visual coordinates. Do not implement JS-based ordinary layout.
- WEB-VP-008 Every increment must produce a reviewable visual or functional result; a requirements file, generic specimen or green build alone is insufficient.

## 4. First static homepage composition

These measurements are proposed prototype starting points, not immutable design tokens. Use existing released Forma values first. All text and controls must remain accessible at zoom, altered font settings and narrow screens; do not enforce fixed heights that clip content.

| Region | Wide starting composition | Narrow recomposition |
|---|---|---|
| Masthead | 4.5–5.5rem nominal natural height; identity left, real primary destinations and utility to right; one fine rule | Compact wordmark, functional wrapping/disclosure navigation using released contract; no duplicate hidden markup |
| Hero | ~80–96rem outer composition cap or established Forma shell max; 2–3rem fluid safe gutters; nominal 410–500 CSS px natural height at 1536x1024 default settings per VC; copy ~32–42% usable composition width and art integrated across remaining field; integrated scene behind/alongside copy | Copy first in reading order, separately composed image region below/behind with scrim as appropriate; natural content height; keep primary action visible; not a blind desktop crop |
| Hero copy | Eye line, display heading (~3–4.5rem fluid candidate), lead 2–3 sentences at ~1.1rem, two actions; readable measure ~30–42ch for heading and ~45–60ch for body | Display ~2–2.75rem candidate; body remains readable; wrap links naturally, do not shrink targets |
| Divider | Hairline plus optional small original geometry; does not interrupt reading order | Hairline or simplified ornament; decorative and noninteractive |
| Gateways | Up to three eligible content entries; comparable visual weight, distinct focal compositions; image ratios approximately 16:10; title, description and link in real HTML | Single column or two only where content fits; readable text over controlled scrim or separate ground |
| World editorial section | Asymmetric title/lead and supporting text or image, optional marginal detail | One natural reading column; no empty media reservation |
| Footer | Existing colophon, actual links, preview state | Natural wrapping, same content |

- WEB-VP-HOME-001 Prototype the compact masthead and static hero together using semantic HTML, not a new runtime or scene engine. Preserve text wordmark until final logo approval. Use real destinations only; no duplicate Home if wordmark already serves it unless justified by navigation tests.
- WEB-VP-HOME-002 Render hero in a semantic section with independent copy, visual region, optional decorative layers, scrim and action group. Ensure text is a real heading and ordinary selectable text. Art behind text is decorative unless separately described.
- WEB-VP-HOME-003 Allow CSS configuration of content measure, overall region width, alignment, image aspect/focal position, opacity, scrim strength, decorative rule, spacing and approved type roles through documented APIs. No content-specific coordinates baked into F#.
- WEB-VP-HOME-004 The key visual hierarchy is identity → headline → player promise → primary action → gateway entries. Secondary ornament cannot compete with the primary action or imply unavailable interaction.
- WEB-VP-HOME-005 Use the compact identity/navigation treatment by default for the cinematic homepage and interior pages at all widths; the full editorial masthead is an optional distinct page-family treatment, not a substitute. Verify 320/390px, long labels, keyboard and no-script use.
- WEB-VP-HOME-006 Use a real static hero without animation first. The minimum prototype may use abstract CSS surfaces/neutral labeled development-only art regions; production must not show empty placeholders or unapproved asset imagery.
- WEB-VP-HOME-007 Build distinct image-led gateway entries, not generic dashboard cards. Each represents a real next destination, has coherent image crop, title, concise description and a single accessible link; avoid nested links. Omit unavailable entries and recompose the remaining layout.
- WEB-VP-HOME-008 Maintain an editorial continuation below the initial scene, including world discovery and human stakes; avoid a very long concatenated landing page. Link to substantive child pages.
- WEB-VP-HOME-009 Provide responsive source selection and focal positioning for approved imagery. Reserve dimensions before loading, avoid cumulative layout shift, and keep text legible over all crops and fallback surfaces.
- WEB-VP-HOME-010 Compare the static HTML/CSS result with VP-REF-001 in actual desktop and mobile captures; assess visual relationships, not exact pixels or literal imitation of flawed art.
- WEB-VP-HOME-011 No scroll-jacking, parallax dependency, loading delay for navigation, autoplay audio or required canvas. Motion remains a separate later milestone under SD.
- WEB-VP-HOME-012 The homepage must retain the same brand and promise as the interior pages. It may be more cinematic, not a separate visual product.

## 5. Copy for the prototype and conditional destinations

Use the current deployed copy as the prototype default to avoid unnecessarily changing the proposition; final wording is reviewed separately. Compare the alternative from the study as an editorial experiment; do not adopt image-generated lettering. All copy is editable, selectable HTML, American English, no em dashes.

Default eyebrow: A tabletop roleplaying game
Default headline: The world is stranger than you know.
Default lead: Discover its secrets. Defy its dangers. Decide what happens next.
Proposed supporting copy: Chicago, 1927. A city of industry, ambition and new ideas. Beneath familiar streets and everyday lives are questions that ordinary explanations cannot answer. You and your friends decide what to do when the world stops making sense.
Study headline alternative: Investigation, discovery and the unseen.
Prototype primary action: See how the game plays (existing /play/). Change to Start playing or Try an encounter only when a genuinely playable path exists.
Secondary action: Discover the world (existing /world/).
Gateway Characters: Different lives. Shared discoveries. / Meet the investigators, scholars and other capable people whose knowledge can change what the group discovers. / Meet the characters (only when eligible /characters/ exists).
Gateway Adventures: Every discovery opens another door. / Find mysteries, expeditions and opportunities to act in a world that extends beyond the familiar. / Discover adventures (only when eligible destination exists).
Gateway Play a Scene: What will you do next? / Make a choice and discover how Aevor resolves uncertainty and consequences. / Try an encounter (only when interactive experience exists; otherwise Learn how the game plays, with accurate static description).
World section: A familiar world with deeper currents. / Explore Chicago, its people and places, and the hidden knowledge that threads through familiar realities. This is where Aevor begins, not where it ends. / Explore the atlas.
Preview label and footer remain unchanged unless reviewed. Do not advertise features, characters, adventures or actual game materials that are not ready.

- WEB-VP-COPY-001 Each action label must accurately describe the actual destination and readiness. Reuse previously prepared dossier, card, adventure and learning copy rather than introduce conflicting versions.
- WEB-VP-COPY-002 Verify human agency, premise recognition, editorial tone and clear next step in all variants. Copy review includes canon, rules, spelling and claims.
- WEB-VP-COPY-003 Store copy in the existing content pipeline; do not embed labels in art, duplicate copy in CSS generated content or make alt text a substitute for headings.

## 6. Forma capability register: inspect, then extend only where needed

Baseline consumption is Forma 1.5.0. Verify existing published components, schema, CSS variables, catalog and tests before proposing new API names. These are capability needs, not assertions of missing features or authority to create an entire new framework.

| Candidate ID | Reusable capability | Acceptance demonstration |
|---|---|---|
| VP-F01 | Compact/full editorial masthead density, alignment and utility regions | Same canonical semantic children; responsive, keyboard, no-script; existing default consumers unchanged |
| VP-F02 | Layered media hero with content and independent decorative media | Real text and links, no-art variant, responsive crop/focal point, optional scrim and safe content measure |
| VP-F03 | Image-backed feature/gateway panel | Real link, focus, optional media, contrasting title/description, no nested controls, no media required |
| VP-F04 | Adaptive asymmetric editorial composition and optional rails | No reserved blank slots, reading order preserved, wide/narrow reflow |
| VP-F05 | Theme-aware scrims/surface treatment | Readability against varied images, semantic fallback, forced-colors behavior |
| VP-F06 | Generic restrained decorative frame/divider slots | Fine rule, optional corner/central geometry, no mandatory ornament or brand-specific glyph |
| VP-F07 | Layered background/foreground presentation and bounded overlap | Decorative layers cannot intercept controls or hide text; clipping, z-order and fallback documented |
| VP-F08 | Responsive media positioning, captions and focal region | Intrinsic sizing, image failure, source selection, text equivalent |
| VP-F09 | UI icon additions when needed | Existing registry first; original 24-unit geometry, catalog, accessibility, independent consumers, release |
| VP-F10 | Existing theme selector/bootstrap and print compatibility | Verify actual integration of released Forma 1.5.0 assets; no local duplicate selector; both themes and print |

- WEB-VP-FORMA-001 Classify each need as already supported, composable, brand-only, upstream gap or blocked. Link actual source and released API before any implementation.
- WEB-VP-FORMA-002 Prefer semantic HTML, existing public classes/attributes and CSS tokens. New APIs must be optional, brand-neutral, documented and reusable for at least one other plausible consumer.
- WEB-VP-FORMA-003 Preserve the existing consumer defaults; prove visual/functional nonregression with independent brand fixtures. Follow upstream Praxis, catalog, schema/compiler and site CSS policy.
- WEB-VP-FORMA-004 Aevor owns cinematic art, palette, unique ornamental vocabulary, focal selection and editorial composition. Forma owns generic layout and accessible presentation mechanisms. No Aevor imagery or fictional iconography in Forma.
- WEB-VP-FORMA-005 Verify released assets, hashes and consumed versions; upstream PR/issue alone does not satisfy delivery. Remove superseded local geometry overrides after actual visual parity review.
- WEB-VP-FORMA-006 Use the existing WEB-FC-ICO contract; expand Forma's icon library only for actual semantic needs (theme, navigation, book/library, dice/cards, play/pause/zoom when implemented). No third-party geometry or generic decorative icon clutter.
- WEB-VP-FORMA-007 Make visual configuration discoverable: development-only composition specimen with documented CSS control matrix, supported ranges, default/fallback, before/after renders and real examples. Prove layout/ornament/crop changes without rewriting content or F# domain logic.
- WEB-VP-FORMA-008 Preserve user preference independently of editorial expression. Midnight and Archive each need intentionally reviewed composition, text contrast and artwork treatment, not blanket CSS inversion.

## 7. Art production: first static collection

These are written brief candidates, not new queue entries or publication approvals. Reconcile existing art production queue, approved assets and exact IDs first, including City Between Perspectives and existing core-character briefs. Do not generate duplicates simply to satisfy this table. Use original written briefs grounded in verified historical and canonical research; VP-REF-001 is composition inspiration, not an image input for production under ART-ORIG-004/012. No external references.

| Brief key | Asset / narrative job | Proposed master / crop | Specific constraints |
|---|---|---|---|
| VP-A01 | Panoramic city environment: the world beyond the familiar | ~3840x1800 master target, wide composition and separately reviewed mobile crop/variant | Fictional 1927 Chicago riverfront in period style; blue-hour atmosphere, warm windows, purposeful human activity, quiet left-side copy-safe ground, visual focal activity center/right; no proprietary landmarks, signage or logos; subtle anomaly only if reviewed |
| VP-A02 | Foreground investigation plate | ~2400x1600 or registered transparent layers where justified | Original desk, field notebook, period scientific instrument or map fragment; coherent viewpoint/lighting and scale with A01; no real sacred objects, tentacles, legible invented ritual or distracting clutter; optional, not necessary for copy |
| VP-A03 | Characters gateway illustration | ~1800x1125; focal subject and copy-safe crop | One reviewed core recurring character or approved ensemble acting purposefully; use confirmed identities and written briefs, no unnamed extra as recurring character; no final claim of playable build |
| VP-A04 | Adventures gateway illustration | ~1800x1125 | Human investigation at a location or discovery in progress, intrigue not solution; generic original period architecture; avoid recognizable protected property and spoiler leakage |
| VP-A05 | Gameplay gateway illustration | ~1800x1125 | Original tabletop materials or participants engaged in a decision; dice/cards only when geometry and rules representation accurate; no unapproved card faces or invented card mechanics |
| VP-A06 | World editorial plate | ~1600x1000 | Original map/street/instrument/field note conveying a real world subject; distinguish fictional geography and historical fact; readable accessible text equivalent if informative |
| VP-A07 | Ornament vocabulary | editable vector specification, multiple sizes | Fine brass rules, modest geometric corners, restrained central divider, optional low-contrast original paper grain; no final emblem or canonical magical meaning; review original geometry |
| VP-A08 | Archive appearance derivatives/alternatives | compatible reviewed master and crop | Warm daylight/parchment-friendly contrast, no mechanical inversion of night illustration; use same scene where appropriate rather than requiring duplicate art by default |

- WEB-VP-ART-001 Each brief records stable existing/new asset ID, narrative purpose, section placement, orientation, focal region, text-safe region, crop tests, historical/lore sources, originality/provenance and approval dependency.
- WEB-VP-ART-002 Master size targets are production goals, not claims of native generation resolution. Preserve exact native originals and label deterministic derivatives; do not invent high-resolution provenance or upscale contrary to ART-ORIG-012.
- WEB-VP-ART-003 Keep text, controls, decorative vectors and media as separate assets/elements. Do not embed wordmarks, CTA labels or page text in images. No one giant flattened mockup used as a website.
- WEB-VP-ART-004 Define a simple shot/lighting bible: cool ambient ink/petrol, selective warm practical light, convincing period materials, compatible perspective and scale, varied subjects. No gratuitous noise or texture over body text.
- WEB-VP-ART-005 Test focal areas at wide and narrow breakpoints, text contrast, image failure, forced colors, print and appropriate alternative text. Decorative assets have no redundant screen reader announcement.
- WEB-VP-ART-006 Preserve original bytes, asset ID, brief, tool, generation identifiers when available, input lineage, SHA256, revisions, edit method, rights status, independent review, QA and publication decision. No approval inferred from visual concept enthusiasm.
- WEB-VP-ART-007 No unapproved art in deployed pages. Keep development study separate from build output; use genuinely access-controlled review where private content is involved. Public repo storage is not publication clearance or private access.
- WEB-VP-ART-008 Production release uses responsive optimized derivatives and measured budgets. Initial candidate budget: <=500 KiB first-viewport hero derivative on representative mobile and <=900 KiB on desktop when quality permits; measure actual loading and justify exceptions rather than destructive compression. Below-fold media lazy loaded; text/navigation never await artwork.
- WEB-VP-ART-009 The first static collection does not require registered animation layers, depth masks or a real-time city. If later needed, use SD coordinate, projection and occlusion contracts after approving the static visual language.
- WEB-VP-ART-010 Resolve the art approval queue independently from component implementation. Use text-only or approved image alternatives until a particular asset passes gates. Do not relax hash validation to demonstrate the concept.

## 8. Interior pages: carry the identity without repeating the hero

- WEB-VP-INT-001 Atlas: purposeful map/feature plate, concise entries, navigation and evidence notes. Use imagery to inform location or discovery; no meaningless map backdrop or empty contextual rail.
- WEB-VP-INT-002 Characters: striking approved portrait or narrative illustration, real name/profession, human details and illustrative gameplay choice; dossier may work without art. Preserve core character continuity and distinguish fictional profile from validated playable sheet.
- WEB-VP-INT-003 Adventures: scene-led opening and concise player-safe hook, useful next steps and real availability. No revealed solutions or unsupported promises.
- WEB-VP-INT-004 Game: scene, actual choices, designed card specimens and outcome demonstrations. Preserve readability and rules versioning; no invented or decorative game mechanics.
- WEB-VP-INT-005 Magic/cosmology: illustrated research notes, restrained petrol/ink geometry, original diagrams and appropriate editorial typography. Distinguish knowledge, uncertainty, fictional observations and approved canon. No cliché occult iconography.
- WEB-VP-INT-006 Library/print: use curated reference composition, measured type, clear labels, source context and Folio when appropriate. Full-page artwork must not reduce legibility.
- WEB-VP-INT-007 Maintain compact interior navigation, optional regions and CSS-driven layout under WEB-FC. Do not repeat a panoramic hero on every page. Apply the three approved expressions, with Midnight and Archive independent.

## 9. Verification and visual acceptance

- WEB-VP-QA-001 Before implementation, capture the actual current live and local baseline, identify commit/version and inventory working routes and available assets. Report direct inspection failures; do not infer live rendering from source alone.
- WEB-VP-QA-002 Produce a development-only responsive static HTML/CSS specimen at 320/375/390/768/1024/1440/1920 CSS px, both themes, image-free and approved-media states. At least one desktop and mobile capture per theme for review. Do not present conceptual art as screenshot evidence.
- WEB-VP-QA-003 Assess visible resemblance to the intended visual direction: cinematic depth, restrained fine detail, purposeful focal hierarchy, human adventure, typography, compact navigation, legible real actions, independent Aevor identity. Do not compare by pixel similarity to flawed generated art.
- WEB-VP-QA-004 Review actual content order, line measure, contrast over worst image crop, focus, hit targets, keyboard, 200/400% zoom, text spacing, forced colors, no-script, reduced motion, missing images, device/browser failures and no unwanted horizontal overflow. Run existing Chromium/Firefox/WebKit pipeline and manual checks where possible; disclose unavailable checks.
- WEB-VP-QA-005 Evaluate initial viewport and real next actions on mobile, not just desktop aesthetics. Existing launch diagnostic targets (5-second recognition, 30-second hook recall, 60-second next-action discovery) remain proposed user-test measures.
- WEB-VP-QA-006 Measure page weight, loading and layout stability on representative mobile conditions. Prefer CSS and responsive media; do not add renderer or runtime just for ornament. Candidate Core Web Vitals design targets LCP <=2.5s, CLS <=0.1 and INP <=200ms when measurable; lab measurements and field observations are distinct. No performance claims without evidence.
- WEB-VP-QA-007 Inspect build output for unapproved art, prototype images, unlicensed icons, dummy links, embedded text art, inline styles, duplicate layout logic, unused code and accidental exposure of private material. Preserve existing hash/provenance and release gates.
- WEB-VP-QA-008 Record actual screenshots and visual review, sources, CSS/API configuration, upstream release/version, tests, defects and decisions. Owner reviews proposed creative shift and static composition before replacing approved live homepage. Verify deployed commit and actual routes only after eligible merge/deployment.
- WEB-VP-QA-009 A static prototype is not a complete player experience. Continue character dossiers, reviewed cards, adventure entry points, playable demo and starter package from WEB-PX in parallel; only expose functional pathways.

## 10. Delivery queue and gates

| Increment | Concrete output | Acceptance / dependency |
|---|---|---|
| VP01 | This specification, design study reference record, capability/asset demand and review plan | Owner reviews visual target and proposed sequencing; preserve exact concept bytes via art workflow |
| VP02 | Real compact masthead and static HTML/CSS homepage composition specimen plus one distinct interior page | Paired actual desktop/mobile renders, both themes, three-gateway development fixture, controlled CSS variation; no unapproved assets or fixtures in deployment |
| VP03 | Necessary reusable Forma enhancements and optional original UI icon additions | Existing APIs used first; generic gaps verified/released/consumed; independent default regression checks |
| VP04 | Written asset briefs reconciled and first original art collection produced/reviewed | Static art, historical/canon/provenance QA and individual owner publication decisions |
| VP05 | Approved artwork integrated into reviewed static homepage and both themes | Actual rendered visual review, accessibility, asset and performance gates; conditional functional links |
| VP06 | Eligible development preview deployment | Verified build/browser/deploy, noindex, live visual check and rollback reference |
| VP07 | First interior page treatments and genuine player pathways | Atlas/article, dossier, adventure, cards and learning slices, with distinct purposeful compositions |
| VP08 | Static visual language owner acceptance | Correct remaining flaws; no assumption that commercial launch is approved |
| VP09 | Small optional environmental motion proof | Separate authorization after static success; SD constraints and reduced-motion fallback |
| VP10 | Spatial Dissonance/living-city experiment | Prove simple localized geometry before renderer/editor or generalized Echelon scene capability |

VP02 and VP03 can iterate together; VP04 and existing player-experience work can proceed independently. Do not wait for the entire art collection or renderer to demonstrate the basic page composition. First implementation checkpoint is VP02, not another requirements-only milestone.

## 11. Explicit open decisions

- Review VP-REF-001 as direction only, with reductions in texture and overt symbolism. Final logo and ornament geometry remain separate approvals.
- Confirm static homepage design study now, preserving the prior deferral of actual hero production and animation until appropriate review. No public homepage replacement authorized by recording this document alone.
- Choose actual masthead proportions, copy variant, media focal treatments and which real gateway paths to expose through evidence, not guesses.
- Reconcile current art queue; no new asset ID assigned here, no artwork generated or approved by this document.
- Confirm actual released Forma capabilities before extending; no claim that listed candidate gaps remain missing.
- Archive exact original design study bytes under existing workflow. Done: bytes archived and verified in commit 976d612 (see visual-design-study-archive.md).
- Retain existing licensing, research ethics, rules/canon, publication and commercial launch governance.

Trace requirements to the existing capability and development registers; record status distinctly as proposed, implemented, verified, deployed, visually reviewed and owner approved. This is a requirements-only change; no code, art, release, or deployment is implied.

## 12. Mandatory visual conformance supplement

Read [visual-conformance-and-product-differentiation-contract.md](visual-conformance-and-product-differentiation-contract.md) before VP02. It makes the reference's composition relationships, differentiation from other Echelon sites, CSS control and binary visual acceptance gates explicit. A generic site with art or new colors is not an acceptable substitute. Rendered visual evidence and actual owner review remain separate from technical verification.

## 13. Mandatory mobile-first companion

Read [mobile-cinematic-experience-requirements.md](mobile-cinematic-experience-requirements.md) before VP02. The first working prototype must include intentional desktop and mobile compositions in the same increment; neither is a fallback for the other. Mobile is a separate blocking visual gate. Use responsive Forma/CSS and approved responsive artwork; do not shrink desktop or defer phone design.

## 14. Red-team reconciliation and execution precedence

Apply [red-team-review-and-vp02-execution-baseline.md](red-team-review-and-vp02-execution-baseline.md) before implementation. It reconciles conflicting older requirements, fixes the first static composition scope and distinguishes geometry review, artwork-integrated visual acceptance, noindex homepage replacement and commercial release. This is the controlling proposed VP02 execution baseline for conflicting presentation/sequence details, subject to established owner decisions and mandatory rights/accessibility/rules/publication gates. Do not add broad requirements instead of rendering the paired specimen.

## 15. Design-study archival record

See [visual-design-study-archive.md](visual-design-study-archive.md) for the verified original file inventory, exact hashes and import instructions. Original bytes are now archived at artwork/originals/VP-REF-001.png (commit 976d612, blob c3241596, hash verified); still a nonpublication design study.
