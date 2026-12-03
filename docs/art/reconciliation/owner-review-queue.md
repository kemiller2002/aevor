# Owner review queue — artwork reconciliation 2026-12-03

This queue lists only decisions that need the owner's judgement. Each entry has a recommendation. Nothing here has been decided. Asset IDs refer to `docs/art/asset-manifest.json`; images are at the repository paths recorded there.

## OR-01 — Unapproved originals in a public repository (Critical)

- **Facts:** commit `94af033` placed 147 unapproved images in `artwork/incoming/` of the **public** repository `kemiller2002/aevor`. Policy says unapproved masters belong "in verified private storage, never public preview or public repo" (`spatial-dissonance-and-living-worlds.md`), and `production-workflow.md` says to "store unresolved assets privately". Assets ART-ORIG-005 quarantines are now publicly downloadable.
- **Options:**
  - (a) Make the repository private.
  - (b) Keep it public and record an explicit policy exception.
  - (c) Move originals to private storage and rewrite history. This is destructive and needs coordination.
- **Recommendation:** (a) now, then decide on (c). The agent removed nothing and moved nothing. Removing files in a new commit would not remove them from history.

## OR-02 — Policy conflict: may existing Aevor candidates be used as editing inputs?

- **Facts:** most defects are localized (R1/R2): speckle, misspelled signs, a skyline tower, hands. ART-ORIG-004 allows only *approved* Aevor assets as visual inputs, and ART-ORIG-005 quarantines prototypes of unknown lineage. Fixing them with generative inpainting would use an unapproved image as input.
- **Proposed narrowly scoped decision:**
  1. Allow non-generative retouching (manual paint-over, cloning, hand lettering, global denoise) of a candidate's own pixels, recorded as a new variant with its parent ID.
  2. Allow generative inpainting only inside a recorded mask, with a text-only prompt, no other images, the parent ID and mask stored, and independent re-review.
  3. Allow vector logo and card-back reconstruction from a written geometric specification without tracing.
- **Until decided:** R1/R2/R5 briefs that would need these methods are blocked. R3 text-only regeneration is unaffected.

## OR-03 — Lineage of 122 intake images

- **Facts:** no generation ID, prompt or tool record exists for the AEV-ART-INC images. The recovery crosswalk mapped generation IDs only for private-archive PNG names, and none of those names are in this batch.
- **Decision:**
  - Can you recover generation IDs from the generating conversations?
  - If not, accept that intake images serve as design studies and brief inputs only, with production art regenerated text-only (ART-ORIG-005).
- **Recommendation:** recover IDs for the shortlisted images in OR-08 first.

## OR-04 — Character continuity

Evidence is in `character-continuity-report.md`. Decide:

1. Is the **recurring cloche woman** (dark ringlets, oxblood cloche, fur collar, in dozens of scenes) a named character, an NPC, or to be phased out? She is effectively an unapproved protagonist, and her face is close to Eleanor's.
2. **Eleanor:** approve CHR-0001-V004 (`35E9E75C…webp`) with INC-0035 and INC-0121 as face references? Are the curly or updo variants acceptable drift?
3. **Jack:** adopt CHR-0006-V001 with INC-0012 (same face)? If so, the older fedora man needs his own identity, or those scenes need rework.
4. **Isaiah:** adopt INC-0119 and INC-0095 (the pianist and the composer, same person)? The recurring bespectacled man (about 35–45) is not Isaiah.
5. **Clara:** INC-0020 (library title "Clara Whitmore Beside a Vintage Biplane") is the only candidate.
6. Promote the consistent **Lillian Chen** and **Isabel Reyes** designs beyond development personas, or keep them anonymous?
7. Who is the curly-haired man? INC-0022 shows him twice at one table.

## OR-05 — Real names and trademarks in artwork

Real names appear as follows:

| Name | Where |
|---|---|
| "Chicago Tribune" masthead or sign | INC-0113 (newsroom), INC-0082, INC-0079, ENV-0013-V001 |
| "The Chicago Daily News" | INC-0106 |
| "The Drake" | INC-0015 |
| "THE UNIVERSITY OF CHICAGO" | ENV-0008-V001 |
| Chicago Theatre-style vertical sign | INC-0082, INC-0039, INC-0035, INC-0105, INC-0106, INC-0026, ACT-0002-V001 |
| "The Jazz Singer / Al Jolson / Vitaphone" | INC-0082, INC-0106 |

**Recommendation:** use fictional names for newspapers and businesses, and allow public landmarks only after rights review (ART-ORIG-010).

## OR-06 — Lift reconciliation holds?

The candidates are INC-0060 for ENV-0005 jazz club, INC-0030 for ENV-0006 speakeasy and INC-0037 for ENV-0016 residential. Confirm that these were the intended attempts (they carry R1–R2 defects), or authorize text-only regeneration. ENV-0014 industrial district still has no candidate.

## OR-07 — Reassignments

1. CHR-0001-V004 is a full-length figure. Move it to CHR-0002 (everyday full body) and commission a true facial portrait? The record has an active worker claim, which must be reconciled first.
2. ACT-0005-V001 fails the crime-scene brief. Reassign it to an alternate artifact-investigation use (R4)?
3. ACT-0008-V001 and ACT-0009-V001 use tentacle imagery that the brand forbids. Reject them for those slots and regenerate?

## OR-08 — Shortlist for priority production

Logo directions: INC-0007 for BRAND-0001, INC-0085 for BRAND-0002, INC-0023 and INC-0089 for BRAND-0003. Card backs: INC-0045 and INC-0120. Pick the directions to reconstruct (R5).

The strongest on-brand Spatial Dissonance scenes, all R1, are:

| Asset | Scene |
|---|---|
| INC-0021 | crystal casting the wrong shadow |
| INC-0100 | crystal with a human-silhouette shadow |
| INC-0041 | hotel floor reflecting an inverted city |
| INC-0068 | hand with a mismatched shadow |
| INC-0054 | street curling upward |

Choose which to take forward; all still need provenance (OR-03).

## OR-09 — Cultural sensitivity

Several images show non-European objects styled as trophies: ENV-0011-V001 and INC-0070 (African mask and figurine), INC-0094 and its JPEG copy (Aztec Sun Stone-like discs), INC-0115 (implied Indigenous site) and INC-0062 (idol in a display case). Should these be revised before any use?

## OR-10 — Print strategy

No file supports print or cover use. Choose either native high-resolution regeneration for print, or an approved upscale pipeline. Upscaling needs OR-02.
