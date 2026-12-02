# Gameplay showcase and visual asset requirements
Status: proposed implementation specification; preserve approved mechanics, distinguish prototypes from final rules. Read design/mechanics/resolve-and-d20.md, design/mechanics/cards/two-deck-architecture.md, design/mechanics/cards/prototype-catalog-01.md and current card research/disposition register. Reconcile newer decisions before publication.

## Gameplay showcase
Explain action-first play, common d20 resolution, additive extensions, finite Resolve competing with advancement, shared World cards and personal Agency cards, horizontal advancement and ordinary competence independent of cards. Two deck types approved; names, numerical effects and timing provisional. World draw purpose declared before reveal; only relevant Encounter, Resonance or Legacy section applies. No automatic supernatural effect in mundane encounters. Demonstrate investigation, combat, social and supernatural play. Do not expose GM-only information. Interactive examples must implement verified rules or explicitly identify simplifications; never present restricted random rolls as a full d20.

## Card requirements
WEB-CARD-001 display fully designed examples from actual catalogs.
WEB-CARD-002 distinguish World and Agency by text, layout and color.
WEB-CARD-003 canonical machine-readable card definitions.
WEB-CARD-004 generate mechanical text from canonical definitions.
WEB-CARD-005 original artwork with documented provenance.
WEB-CARD-006 print-resolution and optimized web assets.
WEB-CARD-007 evaluate 63 x 88 mm physical format, bleed and safe area with printer specifications.
WEB-CARD-008 consistent deck backs without revealing individual card identity.
WEB-CARD-009 actual-size printed readability test.
WEB-CARD-010 accessible HTML text equivalent.
WEB-CARD-011 prototype status and applicable rules version.
WEB-CARD-012 detect divergence from canonical mechanics.
WEB-CARD-013 showcase combat, investigation, social and supernatural examples.
WEB-CARD-014 verify interactive rules before release.
WEB-CARD-015 share definitions with Aevor Virtual without duplicating source of truth.
WEB-CARD-016 exclude restricted/GM-only information from public build.
Initial visual study: World: They Have Noticed, Fortune Smiles, The Missing Piece; Agency: Against the Odds, Just What I Needed, A Moment of Clarity. Source effects in two-deck-architecture.md and prototype-catalog-01.md. Proposed next showcase: 24 selected cards, not final deck size. Card artwork direction: sophisticated occult, engraved period illustrations, restrained brass framing, parchment text surface, distinct deck accents. Generated composite is a concept, not production master.

## Visual asset preservation
WEB-ASSET-001 Record every substantive image, illustration, card face/back, logo, icon, figure, diagram, chart, map, character sheet, layout mockup and gameplay visualization created or selected for Aevor, including rejected concepts where useful. Do not rely on chat history or temporary URLs.
WEB-ASSET-002 Store actual original bytes in a durable repository or approved versioned asset store; register stable path, content hash, format, dimensions and version. A description alone is not preservation.
WEB-ASSET-003 Preserve editable source where available (SVG, structured diagram source, chart data, layout source) alongside rendered exports; do not claim raster art is editable vector source.
WEB-ASSET-004 Register stable asset ID, title, type, description, creator/tool, creation date, provenance, generation instructions/reference inputs when available, rights/license, attribution, status, intended use, related requirement and rules version.
WEB-ASSET-005 Record source and license for external references; do not copy assets without rights. Distinguish inspiration references from owned production artwork.
WEB-ASSET-006 Separate concept, prototype, approved, published, superseded and rejected assets. Preserve prior versions and rationale; do not silently overwrite.
WEB-ASSET-007 Keep private research, spoilers and unpublished assets out of public Pages output; public repository is not a confidentiality boundary.
WEB-ASSET-008 For diagrams preserve labels, relationships, legend, underlying rules and accessible text description. For charts preserve data, units, methodology and source.
WEB-ASSET-009 For cards preserve individual art, canonical text, layout template, face/back exports and print proof; composite previews are not substitutes.
WEB-ASSET-010 For web assets provide appropriate responsive formats, alt text, captions and attribution; preserve high-resolution master separately.
WEB-ASSET-011 Maintain searchable manifest and asset gallery for internal review, with thumbnails, statuses and links to masters. Exclude internal gallery from public build.
WEB-ASSET-012 Validate manifest paths, hashes, required metadata, licensing status, duplicate IDs, broken links and publication eligibility in CI.
WEB-ASSET-013 Capture website before/after screenshots and test figures with route, viewport, theme, commit and date; link to defect and verification record.
WEB-ASSET-014 Review historical accuracy, unintended symbolism, readability and sophisticated occult brand alignment before approval.
WEB-ASSET-015 If actual asset cannot be transferred, record pending preservation explicitly, identify missing bytes and do not mark archived.
WEB-ASSET-016 Preserve generation prompts or design briefs when available; never invent missing generation metadata.
WEB-ASSET-017 Use stable versioned filenames and references; document storage policy for large binaries before introducing Git LFS or external storage.
WEB-ASSET-018 Every published visual must resolve to an approved manifest record and applicable source version.

## Acceptance
Inventory existing assets and missing masters; reconcile with current repository. For each deficiency record root cause, correction, test and evidence per design-implementation-acceptance.md. Verify all registered paths and hashes, render assets at target sizes, review accessibility and print proof where applicable. Do not claim preservation or deployment without verifying actual files. Initial six-card composite created in conversation on 2026-12-01: preservation pending actual binary transfer; no repository path or hash claimed.
