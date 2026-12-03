# Owner review queue — artwork reconciliation 2026-12-03

This queue lists only decisions that need the owner's judgement. Each open entry has a recommendation. Decisions the owner has made are recorded first. Asset IDs refer to `docs/art/asset-manifest.json`; images are at the repository paths recorded there.

## Decided by the owner on 2026-12-03

| Item | Owner answer | Recorded as | Effect |
|---|---|---|---|
| OR-01 Public repository | "we need to keep public" | ART-ORIG-011 in `docs/website/original-artwork-policy.md` | The repository stays public, and unapproved candidates may be stored in it; storage is not approval. Conflicting clauses in `production-workflow.md` and `spatial-dissonance-and-living-worlds.md` are annotated. The 147 originals were moved from `artwork/incoming/` to `artwork/originals/` and `artwork/derivatives/lossy/` by byte-identical git renames (`organization-plan.json`). |
| OR-02 Editing inputs | "change the policy and do what you need to do" | ART-ORIG-012 | Non-generative retouching, masked text-only inpainting and vector reconstruction from a written specification are allowed. Each result is a new variant and needs independent re-review. Work done under it: despeckle variants AEV-ART-INC-0021/0041/0054/0068-RT01 and vector card backs AEV-ART-INC-0045-VR01 (World) and AEV-ART-INC-0120-VR01 (Agency). All are candidates. |
| OR-03 Lineage recovery | "I don't think I can" | ART-ORIG-013; manifest `lineage` of every AEV-ART-INC record | Intake images stay quarantined design studies (ART-ORIG-005). Approval needs text-only regeneration or a separate owner provenance decision (OR-11). |
| OR-04 Unnamed figures | Unnamed cast are extras; the recurring core figures need profiles. The owner then wrote `docs/art/recurring-character-bible.md` (RC-01 to RC-10), then said "do what you recommend" | ART-ORIG-014; image evidence in `docs/art/character-profiles/` | The bible is authoritative. The six evidence notes (RC-01 to RC-06) list each figure's images and drift from the bible's baseline. Figures matching no RC profile are extras. Faces were decided in the second round (OR-04b). |
| OR-04b Faces | "we want an older gentleman, a black man, and do what you can think is best"; overall rule "striking and engaging", and characters are not static | `recurring-character-bible.md` (direction section and per-character "Decided" and "Living character" paragraphs) | Eleanor keeps the CHR-0001-V004 face and her bob, so the ringlets are corrected. Jack stays 24, so the older fedora figures are corrected. Isaiah is the recurring Black man, about 38, in round spectacles. The older gentleman is Professor Edmund Hale (working name). Each character has a signature mark, an accent colour, hobbies and a tell. Details are marked proposed until the owner confirms them. |
| OR-11 Provenance path | "regenerate if you feel that's the better" | ART-ORIG-013; `docs/art/regeneration-briefs-2026-12-03.md` | Regenerate. There are 12 text-only briefs: seven character sheets, the ensemble, and four Spatial Dissonance scenes. The card-back vectors count as independent works. No image was generated, because this environment cannot generate images. |
| OR-12 Curly-haired man | "create one" (read as OR-12; there is no OR-13) | Bible RC-11 | New profile: Rory Fenwick (working name), a former illusionist who now exposes fake mediums. |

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

Logo directions: INC-0007 for BRAND-0001, INC-0085 for BRAND-0002, INC-0023 and INC-0089 for BRAND-0003. Pick the directions to reconstruct (R5); logos were not reconstructed because the direction is your choice. Card backs: vector candidates AEV-ART-INC-0045-VR01 and AEV-ART-INC-0120-VR01 are in `artwork/vector/` for review. The World back replaces the concept's three-fold figure with a woven square so the back is orientation-neutral and avoids a hexagram.

The strongest on-brand Spatial Dissonance scenes, all R1, are:

| Asset | Scene |
|---|---|
| INC-0021 | crystal casting the wrong shadow |
| INC-0100 | crystal with a human-silhouette shadow |
| INC-0041 | hotel floor reflecting an inverted city |
| INC-0068 | hand with a mismatched shadow |
| INC-0054 | street curling upward |

Choose which to take forward. Under OR-11 the production versions are regenerated: briefs R-09 to R-12 in `docs/art/regeneration-briefs-2026-12-03.md` cover INC-0100/0021, INC-0041, INC-0054 and INC-0068. Despeckled variants exist for INC-0021, INC-0041, INC-0054 and INC-0068 (`artwork/variants/`); INC-0100 has no speckle defect.

## OR-09 — Cultural sensitivity

Several images show non-European objects styled as trophies: ENV-0011-V001 and INC-0070 (African mask and figurine), INC-0094 and its JPEG copy (Aztec Sun Stone-like discs), INC-0115 (implied Indigenous site) and INC-0062 (idol in a display case). Should these be revised before any use?

## OR-10 — Print strategy

No file supports print or cover use. Choose either native high-resolution regeneration for print, or an approved upscale pipeline. ART-ORIG-012 allows deterministic resampling only for labelled derivatives, never as native resolution; generative upscaling needs this decision first.

## OR-13 — Confirm working names and proposed details (new)

- **Facts:** the working names Professor Edmund Hale (RC-06) and Rory Fenwick (RC-11) were proposed, along with proposed ages (Isaiah 38, Lillian 31, Hale 62, Rory 37) and the hobbies and tells marked *proposed 2026-12-03* in the bible.
- **Decide:** keep, rename or change them. Nothing proposed is canon until you confirm it.

