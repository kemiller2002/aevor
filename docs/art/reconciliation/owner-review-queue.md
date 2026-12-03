# Owner review queue — artwork reconciliation 2026-12-03

This queue lists only decisions that need the owner's judgement. Each open entry has a recommendation. Decisions the owner has made are recorded first. Asset IDs refer to `docs/art/asset-manifest.json`; images are at the repository paths recorded there.

## Decided by the owner on 2026-12-03

| Item | Owner answer | Recorded as | Effect |
|---|---|---|---|
| OR-01 Public repository | "we need to keep public" | ART-ORIG-011 in `docs/website/original-artwork-policy.md` | The repository stays public, and unapproved candidates may be stored in it; storage is not approval. Conflicting clauses in `production-workflow.md` and `spatial-dissonance-and-living-worlds.md` are annotated. The 147 originals were moved from `artwork/incoming/` to `artwork/originals/` and `artwork/derivatives/lossy/` by byte-identical git renames (`organization-plan.json`). |
| OR-02 Editing inputs | "change the policy and do what you need to do" | ART-ORIG-012 | Non-generative retouching, masked text-only inpainting and vector reconstruction from a written specification are allowed. Each result is a new variant and needs independent re-review. Work done under it: despeckle variants AEV-ART-INC-0021/0041/0054/0068-RT01 and vector card backs AEV-ART-INC-0045-VR01 (World) and AEV-ART-INC-0120-VR01 (Agency). All are candidates. |
| OR-03 Lineage recovery | "I don't think I can" | ART-ORIG-013; manifest `lineage` of every AEV-ART-INC record | Intake images stay quarantined design studies (ART-ORIG-005). Approval needs text-only regeneration or a separate owner provenance decision (OR-11). |
| OR-04 Unnamed figures | Unnamed cast are extras; the Asian woman, the Hispanic figure, the white woman, two white men and the Black man need profiles | ART-ORIG-014; `docs/art/character-profiles/` | Six draft visual profiles (AEV-PROF-ENS-001 to 006). Extras get no profile and no use beyond appearing in scenes. Items 2 to 6 of the original OR-04 (named-character face references) stay open below as OR-04b. |

## OR-04b — Named-character references (still open)

Evidence is in `character-continuity-report.md`. Decide:

1. **Eleanor:** approve CHR-0001-V004 with INC-0035 and INC-0121 as face references? Are the curly or updo variants acceptable drift?
2. **Jack:** adopt CHR-0006-V001 with INC-0012 (same face)? The fedora man (AEV-PROF-ENS-004) is about ten years older and must stay visibly distinct.
3. **Isaiah:** adopt INC-0119 and INC-0095 (the pianist and the composer, same person)? The Black man in tweed (AEV-PROF-ENS-006) is not Isaiah.
4. **Clara:** INC-0020 (library title "Clara Whitmore Beside a Vintage Biplane") is the only candidate.
5. Confirm that the East Asian woman (ENS-001) is **Dr. Lillian Chen** and the Latina woman (ENS-002) is **Isabel Reyes**. Name the cloche woman, fedora man, bearded elder and Black man in tweed (ENS-003 to 006), or leave them unnamed for now.
6. Choose one canonical reading where a profile records two: the cloche woman's dark ringlets or auburn curls, and the Black man's glasses with stubble or moustache without glasses.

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

Choose which to take forward. They still need provenance (ART-ORIG-013). Despeckled variants exist for INC-0021, INC-0041, INC-0054 and INC-0068 (`artwork/variants/`); INC-0100 has no speckle defect.

## OR-09 — Cultural sensitivity

Several images show non-European objects styled as trophies: ENV-0011-V001 and INC-0070 (African mask and figurine), INC-0094 and its JPEG copy (Aztec Sun Stone-like discs), INC-0115 (implied Indigenous site) and INC-0062 (idol in a display case). Should these be revised before any use?

## OR-10 — Print strategy

No file supports print or cover use. Choose either native high-resolution regeneration for print, or an approved upscale pipeline. ART-ORIG-012 allows deterministic resampling only for labelled derivatives, never as native resolution; generative upscaling needs this decision first.

## OR-11 — Provenance path for intake images (new)

- **Facts:** generation IDs cannot be recovered (OR-03). Under ART-ORIG-013 no intake image or variant of one can be approved as it stands.
- **Options:**
  - (a) Regenerate the shortlisted images from text-only briefs. This is the policy default.
  - (b) Make a written owner provenance attestation: who generated each image, with which tool, from text-only prompts, without third-party image inputs. The agent cannot make or assume such a statement.
- **Also decide:** do vector reconstructions whose parent raster informed only the written specification (the two card backs) inherit the parent's lineage block?
- **Recommendation:** (a) for hero and cover art; (b) only where you can state the facts yourself. Treat the card backs as new works if you accept that no pixels were used.

## OR-12 — Confirm the profile interpretation (new)

- **Facts:** no recurring Hispanic **man** appears in the scenes. The recurring Hispanic figure is the Latina woman (ENS-002). She appears with the other five profiled figures in INC-0061, INC-0099 and INC-0108. The two white men in those scenes are the fedora man and the bearded elder.
- **Consequence:** the sandy curly-haired man from earlier images (about nine appearances; cloned twice in INC-0022) is classed as an **extra**.
- **Decide:** confirm, or name the figure you meant.
