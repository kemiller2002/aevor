# Owner review queue — artwork reconciliation 2026-12-03

This queue lists only decisions that need the owner's judgement. Each open entry has a recommendation. Decisions the owner has made are recorded first. Asset IDs refer to `docs/art/asset-manifest.json`; images are at the repository paths recorded there.

## Decided by the owner on 2026-12-03

| Item | Owner answer | Recorded as | Effect |
|---|---|---|---|
| OR-01 Public repository | "we need to keep public" | ART-ORIG-011 in `docs/website/original-artwork-policy.md` | The repository stays public, and unapproved candidates may be stored in it; storage is not approval. Conflicting clauses in `production-workflow.md` and `spatial-dissonance-and-living-worlds.md` are annotated. The 147 originals were moved from `artwork/incoming/` to `artwork/originals/` and `artwork/derivatives/lossy/` by byte-identical git renames (`organization-plan.json`). |
| OR-02 Editing inputs | "change the policy and do what you need to do" | ART-ORIG-012 | Non-generative retouching, masked text-only inpainting and vector reconstruction from a written specification are allowed. Each result is a new variant and needs independent re-review. Work done under it: despeckle variants AEV-ART-INC-0021/0041/0054/0068-RT01 and vector card backs AEV-ART-INC-0045-VR01 (World) and AEV-ART-INC-0120-VR01 (Agency). All are candidates. |
| OR-03 Lineage recovery | "I don't think I can" | ART-ORIG-013; manifest `lineage` of every AEV-ART-INC record | Intake images stay quarantined design studies (ART-ORIG-005). Approval needs text-only regeneration or a separate owner provenance decision (OR-11). |
| OR-04 Unnamed figures | Unnamed cast are extras; the recurring core figures need profiles. The owner then wrote `docs/art/recurring-character-bible.md` (RC-01 to RC-10), then said "do what you recommend" | ART-ORIG-014; image evidence in `docs/art/character-profiles/` | The bible is authoritative. The six evidence notes (RC-01 to RC-06) list each figure's images and drift from the bible's baseline. Figures matching no RC profile are extras. Faces were decided in the second round (OR-04b). |
| OR-04b Faces | "we want an older gentleman, a black man, and do what you can think is best"; overall rule "striking and engaging", and characters are not static | `recurring-character-bible.md` (direction section and per-character "Decided" and "Living character" paragraphs) | Eleanor keeps the CHR-0001-V004 face and her bob, so the ringlets are corrected. Jack stays 24, so the older fedora figures are corrected. Isaiah is the recurring Black man, about 38, in round spectacles. The older gentleman is Professor Edmund Hale. Each character has a signature mark, an accent colour, hobbies and a tell. Details are marked proposed until the owner confirms them. |
| OR-11 Provenance path | "regenerate if you feel that's the better" | ART-ORIG-013; `docs/art/regeneration-briefs-2026-12-03.md` | Regenerate. There are 12 text-only briefs: seven character sheets, the ensemble, and four Spatial Dissonance scenes. The card-back vectors count as independent works. No image was generated, because this environment cannot generate images. |
| OR-05 Real names | "Swap out with fictional names etc. we don't want to get caught up in something" | ART-ORIG-015; `docs/art/in-world-names.md` | No real names, mastheads, logos, vehicle badges, real people or identifiable landmark buildings in artwork. A fictional glossary replaces them: The Lakefront Clarion, The Evening Lantern, The Ashgrove, Calder University, The Aurelian, the Clarion Tower. Affected images carry the rule as a brief dependency, and the regeneration briefs use the glossary. Invented names need a clearance search before prominent commercial use. |
| OR-13 Proposed names and details | "Names look good, confirm OR-13" | Bible (status line, per-character paragraphs) and `in-world-names.md` | Professor Edmund Hale and Rory Fenwick are confirmed, along with the ages (Isaiah 38, Lillian 31, Hale 62, Rory 37), signature marks, hobbies and tells. The in-world names are approved, subject to a clearance search before prominent commercial use. |
| OR-06 Reconciliation holds | "lift location holds" | Manifest `ownerDecision`; production queue | INC-0060 is the ENV-0005 jazz club candidate, INC-0030 the ENV-0006 speakeasy and INC-0037 the ENV-0016 residential neighbourhood. The three slots move to `candidate`; their R1–R2 defects still need repair or regeneration before approval. ENV-0014 industrial district still has no candidate. |
| OR-07 Reassignments | "Move to other slots if they work" | Manifest `reassignedFrom`/`reassignedTo`, `ownerDecision` | CHR-0001-V004 moves to CHR-0002 (everyday full body); CHR-0001 still needs a true facial portrait (brief R-01), and the old worker claim is unverified. ACT-0005-V001 moves to EQ-0011 (unidentified historical artifact). ACT-0008-V001 fits no slot because of its tentacles, so it is rejected for ACT-0008 and kept as a file; ACT-0008 returns to `planned`. ACT-0009-V001 stays in its slot as `in_revision` for an R2 repaint of the ribbon creature. |
| OR-10 Print strategy | "well worry about that next" (read as "we'll") | Deferred | No print or cover use until decided. ART-ORIG-012 still allows deterministic resampling only for labelled derivatives. |
| OR-08a Logo direction | Shown four options; asked which is least over-used; then "Do D" | `artwork/vector/AEV-ART-INC-0089-VR01`–`VR04.svg` (`src/Aevor.Artwork/Logo.fs`) | Direction D, the woven "A" over a setback tower, was rebuilt as vector candidates: full colour, two colour, one colour and an app icon. The inner stroke is now one crossbar in a clear impossible weave, the apex is an open crossing, the tower has four setbacks and a lantern crown. The candidates need design review and a trademark image search before commercial use. Directions A, B and C stay as unused concepts. |
| OR-12 Curly-haired man | "13 create one" (read as OR-12; OR-13 did not exist yet) | Bible RC-11 | New profile: Rory Fenwick, a former illusionist who now exposes fake mediums. |

## OR-08 — Shortlist for priority production

The logo direction is decided (OR-08a above). Still open: the card backs and the scene shortlist. Card backs: vector candidates AEV-ART-INC-0045-VR01 and AEV-ART-INC-0120-VR01 are in `artwork/vector/` for review. The World back replaces the concept's three-fold figure with a woven square so the back is orientation-neutral and avoids a hexagram.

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

The owner asked for a plain explanation (2026-12-03); it was given, and the decision is open. Several images show non-European objects styled as trophies: ENV-0011-V001 and INC-0070 (African mask and figurine), INC-0094 and its JPEG copy (Aztec Sun Stone-like discs), INC-0115 (implied Indigenous site) and INC-0062 (idol in a display case). Should these be revised before any use?

