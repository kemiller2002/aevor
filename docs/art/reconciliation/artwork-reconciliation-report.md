# Artwork reconciliation report — 2026-12-03

Scope: every image file in the repository at commit `94af033` ("add artwork"). That covers the 147 files the owner committed to `artwork/incoming/` and 7 prototype card SVGs. Tooling: `src/Aevor.Artwork` (F#). This report is a reconciliation, **not a publication approval**. No original image was re-encoded, edited or deleted. After owner decision OR-01 the originals were moved by byte-identical git renames (see Organization). Six new variants were created under ART-ORIG-012 (see Owner decisions).

## Executive summary

- **154 image files** were inventoried from their contents: 142 lossless WebP, 4 JPEG, 1 PNG and 7 SVG. Every raster decoded. Every file has a verified SHA-256 and Git blob ID.
- **147 artwork files**, of which **143 are unique illustrations**. The other 4 are iOS-saved JPEG copies with a `.webp` name. There are **no byte-identical duplicates**. One PNG (`197D045F…png`) is a probable re-saved copy of the registered master AEV-ART-ENV-0004-V001. Its bytes differ and the master is not in the repository.
- **25 existing manifest records** match repository bytes exactly and are now linked to their paths. **122 files were new to the registry** and were registered as `AEV-ART-INC-0001`–`0122` with status `candidate`, unknown lineage and provisional assignments.
- **Every unique illustration was visually inspected** at full resolution with zoomed crops by one of 10 parallel specialist agents. A separate continuity review and an independent audit followed; the audit re-checked every Critical claim, key anachronisms, the registered-slot verdicts and the brand and ambiguous matches.
- **589 defects** are recorded: Critical 4, Major 70, Minor 295, Moderate 171, Observation 49. Recommended remediation per image: R0 4, R1 63, R2 56, R3 10, R4 2, R5 12.
- **Nothing is publication-eligible.** Every image lacks verified generation lineage (ART-ORIG-004/005/006), and none has continuity or publication approval.
- **Most urgent governance issue:** the repository is **public**, but policy requires that unapproved masters never be placed in a public repository (`spatial-dissonance-and-living-worlds.md`, `production-workflow.md`). See OR-01 in the [owner review queue](owner-review-queue.md).

## Inventory statistics

| Measure | Value |
|---|---|
| Image files in repository | 193 |
| Artwork files committed in `94af033` (now in `artwork/originals/` and `artwork/derivatives/lossy/`) | 147 |
| Prototype card SVGs (`assets/cards/`, exempt from the artwork registry) | 7 |
| Formats from content | jpeg 6, png 5, svg 13, webp 169 |
| Compression | jpeg-estimated-quality-94 6, png-lossless-truecolor-8bit 1, png-lossless-truecoloralpha-8bit 4, vector 13, webp-lossless 169 |
| Extension mismatches | 0 (JPEG data in `.webp` files) |
| Decode failures / integrity warnings | 0 / 0 |
| Embedded colour profiles | 0 (all raster files untagged; assume sRGB) |
| Transparency | none |
| Files with EXIF | 7 (the 4 JPEG copies and the PNG, all written by iOS) |
| Dimensions | 1024x1536 12, 1060x1484 2, 1086x1448 4, 1199x1312 7, 1213x1297 1, 1216x1293 1, 1224x1285 1, 1254x1254 2, 1312x1199 2, 1536x1024 64, 1670x941 19, 1670x942 10, 1671x941 22, 1672x941 33 |

Every raster is between 1.0 and 1.7 megapixels. At 300 dpi the long edge prints at most about 5.6 inches, so **no file is a print master** (see the [publication readiness report](publication-readiness-report.md)).

## Duplicates, derivatives and variants

| Relationship | Count | Detail |
|---|---|---|
| Exact byte duplicates | 0 | |
| Identical decoded pixels in different files | 0 | |
| Recompressed copies | 4 | `… (1).webp` files are JPEG q≈94 re-saves (iOS, 2026-12-02) of the lossless WebP of the same name. The lossless WebP is the higher-quality source; each JPEG is recorded with `derivativeOf`. |
| Probable re-save of an off-repository master | 1 | AEV-ART-INC-0008 (PNG) ↔ AEV-ART-ENV-0004-V001. Content matches visually; pixel identity cannot be verified without the master. |
| Edited revision | 1 pair | AEV-ART-ACT-0006-V003 is an edit of AEV-ART-ACT-0006-V001 (pHash distance 2, confirmed by audit): the statue is replaced and the mirror reflection diverges. |
| Near variant flagged by screening | 1 pair | AEV-ART-ACT-0002-V001 / V002 (pHash distance 10, mean difference 15) are separate generations of the same pursuit concept. |
| Independent generations of the same subject | many | e.g. speakeasy/jazz club (INC-0060, INC-0076), negotiation (ACT-0004-V002 and INC-0101), rift with floating chair (ACT-0010-V001 and INC-0108), and four logo and two card-back explorations. Recorded per image under `related` in `qa-register.json`. |

All distinct generation variants are preserved, and none was discarded.

## Reconciliation against the production queue

| Assignment relationship | Images |
|---|---|
| ambiguous | 55 |
| derivative | 5 |
| exact_match | 17 |
| failed_attempt | 5 |
| strong_probable | 50 |
| unassigned | 5 |
| useful_alternate | 10 |

| Matching confidence | Images |
|---|---|
| High | 40 |
| Low | 10 |
| Medium | 68 |
| Unassigned | 4 |
| Verified | 25 |

`Verified` is used only where an existing production record's SHA-256 matches the file. Visual similarity never produced a `Verified` rating. Version order is unknown for intake images, so matched intake images carry **provisional variant IDs** (`<task>-PV01`, …) that do not imply chronology.

- **70 queue tasks** now list `intakeCandidates` (High or Medium visual matches). **Task status was not changed**, because a visual match with unknown lineage does not fulfil a brief.
- **Registered slot checks:** 17 registered images fulfil their titles. These do not:
  - ACT-0005-V001: crime-scene brief failed, so reassign (R4).
  - ACT-0008-V001: tentacle rift, a Critical brand defect.
  - ACT-0009-V001: tentacle-like monster.
  - ACT-0004-V001: no visible criminal counterpart.
  - CHR-0001-V004 ("facial portrait") is a full-length figure; moved to CHR-0002 by owner decision OR-07.
- **Blocked reconciliation holds** (from `review-reconciliation-2026-12-02.md`). Candidates are now identified for owner confirmation:

| Hold | Candidate | Note |
|---|---|---|
| ENV-0005 jazz club | AEV-ART-INC-0060 | |
| ENV-0006 speakeasy | AEV-ART-INC-0030 | the library-titled "Botched Speakeasy Jazz Night" is INC-0076, a failed attempt |
| ENV-0016 residential neighbourhood | AEV-ART-INC-0037 | |
| ENV-0014 industrial district | none found | |

  The owner lifted the holds for ENV-0005, ENV-0006 and ENV-0016 (OR-06); those slots are now candidates. ENV-0014 still has no candidate.
- **Manifest records without repository bytes (12):** AEV-ART-CHR-0001-V001, AEV-ART-CHR-0001-V002, AEV-ART-CHR-0001-V003, AEV-ART-ENV-0001-V001, AEV-ART-ENV-0004-V001, AEV-ART-ENV-0015-V001, AEV-ART-ENV-0009-V001, AEV-ART-ENV-0009-V002, AEV-ART-ENV-0009-V003, AEV-ART-ACT-0003-V002, AEV-ART-ACT-0006-V002, AEV-ART-ACT-0007-V001. Their originals remain in the owner's private library or archives. The only one found in the repository is the probable ENV-0004-V001 re-save.
- **Previously unassigned library images:** 25 of the 27 saved images listed in the 2026-12-02 reconciliation are present and are now registered with their library titles. Two are absent: "Vintage-Inspired Woman in Teal Skirt" and "1920s Chicago Investigation Desk".
- **Missing artwork:** 65 of 150 queue tasks have no candidate in the registry or repository. 10 of those (AEV-ART-COS-0008, AEV-ART-COS-0009, AEV-ART-COS-0010, AEV-ART-COS-0011, AEV-ART-COS-0012, AEV-ART-ECO-0002, AEV-ART-ECO-0003, AEV-ART-ECO-0007, AEV-ART-ECO-0008, AEV-ART-ECO-0011) have private-archive recovery references in `recovery-crosswalk-2026-12-02.md` that are not in this repository. The rest are mostly card art (21 of 24 card slots), protector and secondary character portraits, and brand hero and social items.

## Quality assurance findings (highlights)

**Critical (4), all confirmed by the independent audit:**
- AEV-ART-ACT-0008-V001 (1877D1D6-DF54-4E7E-BDF6-63C933454E54.webp): Supernatural phenomenon depicted as a mass of coiling tentacles - an explicit brand 'avoid' item (cosmic-horror cliché).
- AEV-ART-ENV-0018-V001 (5676F800-CBD3-4322-B222-0F793073F86E.webp): The horizon skyline shows the Willis (Sears) Tower (1973, black bundled-tube profile with twin antennas) and other late-20th-century towers.
- AEV-ART-INC-0025 (42B6F118-0A83-43B0-A74D-F3F53DE535B0.webp): The window shows the Willis (Sears) Tower silhouette with twin antennas, completed 1973. It is unmistakable.
- AEV-ART-INC-0082 (A86A5FBF-6A6F-4C32-9F97-DB8226660CF1.webp): Landmark sign reads 'CHCAGO'.

**Systemic findings:**
1. **Speckle artifact.** Isolated 1–3 px bright gold or white flecks cover most scene illustrations. This is a real rendering artifact, harmonized as Minor for web and Moderate for print; it must be removed before any upscale.
2. **Unapproved recurring cast.** A consistent unnamed "cloche woman", a bespectacled man, a fedora man and a curly-haired man appear in dozens of scenes. None of them matches written characters (see the [character continuity report](character-continuity-report.md)).
3. **Brand drift.** Recurring problems are steampunk brass apparatus, glowing portals onto fantasy castles or floating islands, tentacle shorthand, pentagram-like sigils and a heavy sepia/gold grade.
4. **Skyline anachronisms.** The Willis Tower (1973) appears three times, and Empire State-like towers (1931) appear in several images. Streamlined trains and L cars, 1928–31 automobiles and post-1932 cameras also recur.
5. **Text.** There are many gibberish labels and dials. Real errors include "CHCAGO", "THE JAZZ SINGERS", a "750" voltmeter numeral, "Callibrated" and "ovrelap". Real trademarks appear: Chicago Tribune, The Drake, University of Chicago (OR-05).

Full detail is in the [QA register](quality-assurance-register.md) and actionable briefs are in the [remediation queue](remediation-queue.md). The source of truth is `docs/art/qa-register.json`.

## Provenance gaps

- None of the 122 intake images has a generation ID, prompt, tool record or input lineage. Under ART-ORIG-005 they stay quarantined until their lineage is reviewed or they are regenerated from text-only briefs (OR-03).
- The 25 linked records keep their existing lineage statements. The bytes are now verified in the repository, but that does not establish lineage.
- The SHA-256, Git blob, perceptual hash and generation identifiers are recorded separately and are never used interchangeably.

## Approval reconciliation

No approval was inferred or created. `approval-register.json` and `continuity-register.json` are unchanged. The only documented approvals are the owner's creative-direction approvals of CHR-0001 V001–V003 (face, hair, physique and style; clothing outstanding), and those images are not in the repository. Library titles and the owner's "liked" feedback (CHR-0006) are recorded as evidence, not approval. Approval stages are tracked separately per policy: generated candidate → creative direction → preferred variant → continuity → historical → lore → visual quality → provenance → technical → publication. Every intake image is at the first stage.

## Registry and schema changes

- `asset-manifest.json` keeps every existing field. New optional fields are documented under `schemaExtensions`. For the 25 linked records, `binaryTransferred` changed from `false` to `true`, because the owner's commit placed the verified bytes in GitHub; `binaryTransferNote` records the source.
- `production-queue.json`: added `intakeCandidates` per task and the `intakeReconciliation` pointer. No status changes.
- New files:
  - `qa-register.json`: inspection, defects, assignments, continuity, audit and briefs.
  - `artwork-inventory.json` and `artwork-variants.json`, both generated.
  - `reconciliation-config.json`.
  - `reconciliation/organization-plan.json`: proposed, not executed.

## Repository organization and storage

The layout (`artwork/README.md`) separates incoming, originals, variants, masters, derivatives (web, print, lossy), vector, archive and unassigned. Status lives in the manifest, not in directories. All 147 moves are mapped with their hashes in `organization-plan.json`. The moves were executed on 2026-12-03 after OR-01: 147 git renames with identical bytes (verified as 100% similarity renames). Original filenames remain in the manifest and in `organization-plan.json`.

Git LFS evaluation: the `.git` pack is 274 MiB, and 143 blobs are over 1 MB, all from one commit. That is within GitHub's limits: no file approaches 100 MB, and 1 GB is the recommended repository size. Future batches would grow history permanently. The owner decided to keep unapproved originals in the public repository (ART-ORIG-011). Recommendation: use Git LFS only for approved masters and derivatives that must be versioned with the site. Moving existing blobs out of history requires a history rewrite, which is destructive and owner-only, so it was not done.

## Tooling

See `src/Aevor.Artwork/README.md`. Running `dotnet run --project src/Aevor.Artwork -- all` inventories, screens variants, renders the reports and validates. `--check` verifies idempotency. Commands `cardbacks` and `despeckle` produce the ART-ORIG-012 variants. There are 36 automated tests (`dotnet test tests/Aevor.Artwork.Tests`). A second run against unchanged inputs writes nothing.

## Completion gates

| Gate | Status |
|---|---|
| Every available image inventoried | Met (160: 154 committed files plus 6 new variants) |
| Every image has a verified SHA-256 | Met |
| Exact duplicates and probable variants identified | Met (screening plus visual review) |
| Every unique illustration visually inspected or marked blocked | Met (143 inspected; 4 JPEG copies inspected and classified as derivatives) |
| Every illustration assigned or explicitly unresolved | Met (14 recorded as Low or Unassigned) |
| All material defects recorded | Met as far as inspection allows; the audit found 3 missed defects in a sample of 8 images, so later review may find more |
| Required corrections have actionable briefs | Met (143 briefs) |
| Provenance gaps documented | Met |
| Existing approval records preserved | Met (unchanged) |
| No original artwork lost | Met (every original keeps its bytes; the 147 moves are 100% similarity renames) |
| Registry references valid | Met (`validate`: 0 errors) |
| Automated tests pass | Met (36/36) |
| Independent audit completed | Met |

## Owner decisions of 2026-12-03

The owner answered OR-01 to OR-04. The answers are recorded as ART-ORIG-011 to 014 in `docs/website/original-artwork-policy.md` and summarised at the top of the [owner review queue](owner-review-queue.md).

- **OR-01:** the repository stays public. The originals were reorganized by renames.
- **OR-02:** six variants were created under the new correction rule. They are listed below; none is approved.
- **OR-03:** lineage is unrecoverable and is recorded on every intake record.
- **OR-04:** the owner's `recurring-character-bible.md` (RC-01 to RC-10) is the profile source. `docs/art/character-profiles/` holds image evidence and drift notes for RC-01 to RC-06. Figures matching no RC profile are extras.

| Variant | Parent | Method | Location |
|---|---|---|---|
| AEV-ART-INC-0021-RT01 | AEV-ART-INC-0021 | despeckle (non-generative) | `artwork/variants/` |
| AEV-ART-INC-0041-RT01 | AEV-ART-INC-0041 | despeckle (non-generative) | `artwork/variants/` |
| AEV-ART-INC-0054-RT01 | AEV-ART-INC-0054 | despeckle (non-generative) | `artwork/variants/` |
| AEV-ART-INC-0068-RT01 | AEV-ART-INC-0068 | despeckle (non-generative) | `artwork/variants/` |
| AEV-ART-INC-0045-VR01 | AEV-ART-INC-0045 (concept only) | vector from written specification, World deck | `artwork/vector/` |
| AEV-ART-INC-0120-VR01 | AEV-ART-INC-0120 (concept only) | vector from written specification, Agency deck | `artwork/vector/` |

Despeckling removes the speckle defect but can soften deliberate fine highlights; each variant carries that as an observation for re-review. No generative editing was done: this environment has no image-generation capability.

Reconciliation completion does not mean publication approval.
