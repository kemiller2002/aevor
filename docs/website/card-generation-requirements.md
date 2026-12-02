# Canonical card generation requirements
Status: owner-approved requirement direction. Extends gameplay-and-visual-assets-requirements.md, especially WEB-CARD-003/004/012/015 and WEB-ASSET-003/009.

- WEB-CARD-GEN-001: All production card faces and backs shall be generated from shared, version-controlled SVG templates and canonical machine-readable card definitions. Deck-specific variants are permitted; manually duplicated production layouts or rules text are not.
- WEB-CARD-GEN-002: Canonical definitions shall contain stable card ID, deck type, title, mechanical effects, timing, eligibility, applicable rules version, status and artwork references as applicable. Aevor Virtual and the website shall consume the same authoritative definitions.
- WEB-CARD-GEN-003: A documented repeatable build command shall regenerate the entire card collection or selected cards from canonical definitions, templates, design tokens and artwork masters. Preserve editable source and provenance; generated outputs must not be manually patched.
- WEB-CARD-GEN-004: Generate scalable SVG masters and appropriate web and print derivatives. Preserve high-resolution illustration masters separately; embedded raster artwork must not be represented as vector artwork.
- WEB-CARD-GEN-005: Validate schema, unique IDs, required fields, asset references, publication eligibility, rules version, text fidelity, overflow, clipping, dimensions and accessible text equivalents. Fail CI on stale or inconsistent generated outputs.
- WEB-CARD-GEN-006: Test that changing a canonical effect updates every applicable output, and changing a shared template updates every applicable card without individual edits. Verify repeatability using identical inputs and pinned tooling.
- WEB-CARD-GEN-007: Render and visually inspect representative and worst-case cards; verify both deck identities, long titles and effects, actual-size print legibility, bleed and safe area against selected printer specifications. Record defects, corrections and evidence.
- WEB-CARD-GEN-008: Migrate the six existing standalone SVG prototypes into the generation pipeline while preserving their historical versions. Do not claim migration complete until regenerated cards pass validation.

Implementation shall follow design-implementation-acceptance.md: inspect, identify discrepancies, correct shared causes, test, document evidence and report blockers. No generator implementation, final artwork or print compliance is claimed by this requirement document.
