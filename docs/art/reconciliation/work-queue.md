# Artwork work queue: where to start (2026-12-03)

This page is generated from `docs/art/production-queue.json`. The JSON is canonical; read its `agentStart` block.

## Batches

- **Old (reconciled):** the 150 tasks of the original queue (`queueBatch: "baseline-2026-12-02"`). Each one carries `reconciliation: "done"`, meaning the 2026-12-03 reconciliation matched existing images, lifted holds and wrote briefs for it. **Reconciled is not finished:** `reconciliationOutcome` and `status` say what is still needed.
- **New 12-03:** 12 tasks added on 2026-12-03 (`queueBatch: "followup-2026-12-03"`, IDs `AEV-ART-FU-NNNN`) for work the reconciliation found.
- **New 12-04:** 13 tasks added on 2026-12-04 (`queueBatch: "followup-2026-12-04"`) from the review of intake batch 2026-12-04: corrections of the recommended attempts, a provenance check, a skyline fix and one owner question.
- **Reference sheets 12-05:** 7 internal reference sheets (`queueBatch: "followup-2026-12-05"`, AEV-ART-FU-0026 to -0032) accepted by the owner from the equipment research's brief index. They are unsequenced, priority 3 and internal only. The same decision widened AEV-ART-EQ-0005 (expedition outfit laid out) and AEV-ART-EQ-0006 (physician's bag open).

No task is approved. Approval comes only from the owner, through `approval-register.json`.

## Start here

Work in this order. Skip a task whose dependencies are not yet approved, and come back to it.

| Seq | Task | Batch | Status | Title | Depends on |
|---|---|---|---|---|---|
| 1 | AEV-ART-FU-0001 | new 12-03 | planned | Resolve the stale worker claim on Eleanor Voss facial portrait | — |
| 2 | AEV-ART-FU-0013 | new 12-04 | planned | Confirm each brief ran in its own conversation | — |
| 3 | AEV-ART-FU-0002 | new 12-03 | planned | Independent design review of the logo direction D vector candidates | — |
| 4 | AEV-ART-FU-0003 | new 12-03 | planned | Trademark image search for the logo | AEV-ART-FU-0002 |
| 5 | AEV-ART-FU-0004 | new 12-03 | planned | Design review and print proof of the vector card backs | — |
| 6 | AEV-ART-FU-0005 | new 12-03 | planned | Clearance search for the in-world names | — |
| 7 | AEV-ART-FU-0006 | new 12-03 | planned | Re-review the despeckled variants | — |
| 8 | AEV-ART-FU-0014 | new 12-04 | planned | Correct AEV-ART-INC-0145 for Eleanor Voss: facial portrait (R-01) | — |
| 9 | AEV-ART-CHR-0001 | old (reconciled) | claimed | Eleanor Voss: facial portrait | AEV-ART-FU-0001, AEV-ART-FU-0014 |
| 10 | AEV-ART-FU-0015 | new 12-04 | planned | Correct AEV-ART-INC-0147 for Jack Mercer: facial portrait (R-02) | — |
| 11 | AEV-ART-CHR-0006 | old (reconciled) | awaiting_review | Jack Mercer: facial portrait | AEV-ART-FU-0015 |
| 12 | AEV-ART-FU-0016 | new 12-04 | planned | Correct AEV-ART-INC-0131 for Isaiah Brooks: facial portrait (R-03) | — |
| 13 | AEV-ART-CHR-0011 | old (reconciled) | awaiting_review | Isaiah Brooks: facial portrait | AEV-ART-FU-0016 |
| 14 | AEV-ART-FU-0017 | new 12-04 | planned | Correct AEV-ART-INC-0141 for Isabel Reyes: character reference sheet (R-04) | — |
| 15 | AEV-ART-FU-0007 | new 12-03 | awaiting_review | Isabel Reyes: character reference sheet | AEV-ART-FU-0017 |
| 16 | AEV-ART-FU-0018 | new 12-04 | planned | Correct AEV-ART-INC-0124 for Dr. Lillian Chen: character reference sheet (R-05) | — |
| 17 | AEV-ART-FU-0008 | new 12-03 | awaiting_review | Dr. Lillian Chen: character reference sheet | AEV-ART-FU-0018 |
| 18 | AEV-ART-FU-0019 | new 12-04 | planned | Correct AEV-ART-INC-0136 for Professor Edmund Hale: character reference sheet (R-06) | — |
| 19 | AEV-ART-FU-0009 | new 12-03 | awaiting_review | Professor Edmund Hale: character reference sheet | AEV-ART-FU-0019 |
| 20 | AEV-ART-FU-0020 | new 12-04 | planned | Correct AEV-ART-INC-0128 for Rory Fenwick: character reference sheet (R-07) | — |
| 21 | AEV-ART-FU-0010 | new 12-03 | awaiting_review | Rory Fenwick: character reference sheet | AEV-ART-FU-0020 |
| 22 | AEV-ART-FU-0024 | new 12-04 | planned | Correct the skyline in AEV-ART-INC-0139 (alternate Isabel Reyes portrait) | — |
| 23 | AEV-ART-BRAND-0007 | old (reconciled) | brief_ready | Character ensemble | AEV-ART-CHR-0001, AEV-ART-CHR-0006, AEV-ART-CHR-0011, AEV-ART-FU-0007, AEV-ART-FU-0008, AEV-ART-FU-0009, AEV-ART-FU-0010 |
| 24 | AEV-ART-MAG-0015 | old (reconciled) | brief_ready | Controlled experiment observation | AEV-ART-FU-0008 |
| 25 | AEV-ART-FU-0021 | new 12-04 | planned | Correct AEV-ART-INC-0144 for Spatial impossibility interior (R-10) | — |
| 26 | AEV-ART-COS-0001 | old (reconciled) | awaiting_review | Spatial impossibility interior | AEV-ART-FU-0007, AEV-ART-FU-0021 |
| 27 | AEV-ART-FU-0023 | new 12-04 | planned | Correct AEV-ART-INC-0143 for They Have Noticed (R-12) | — |
| 28 | AEV-ART-CARD-0001 | old (reconciled) | awaiting_review | They Have Noticed | AEV-ART-CHR-0011, AEV-ART-FU-0008, AEV-ART-FU-0023 |
| 29 | AEV-ART-FU-0022 | new 12-04 | planned | Correct AEV-ART-INC-0132 for The Missing Piece (R-11) | — |
| 30 | AEV-ART-CARD-0003 | old (reconciled) | awaiting_review | The Missing Piece | AEV-ART-FU-0007, AEV-ART-FU-0009, AEV-ART-FU-0010, AEV-ART-FU-0022 |
| 31 | AEV-ART-ACT-0009 | old (reconciled) | in_revision | Civilian protection | — |
| 32 | AEV-ART-FU-0011 | new 12-03 | planned | Logo export set | AEV-ART-FU-0003 |
| — | AEV-ART-FU-0012 | new 12-03 | blocked | Print strategy (owner deferred) | — |
| — | AEV-ART-FU-0025 | new 12-04 | planned | Decide whether temporal displacement has game rules | — |

After these, take the remaining old tasks by `priority`. Scene and character briefs are in `docs/art/regeneration-briefs-2026-12-03.md`.

## Old tasks by reconciliation outcome

- 33 tasks: Existing images are registered in records; they still need review and approval.
- 50 tasks: Intake studies were found (intakeCandidates). They are design studies only; the production version is regenerated from a text-only brief (ART-ORIG-013).
- 67 tasks: No existing artwork was found; produce it from a text-only brief.

## Intake batch 2026-12-07

111 new images (AEV-ART-INC-0150 to 0260) were reviewed on 2026-12-07; see `batch-2026-12-07-review.md`. Each is listed on its best-matching task as an `intakeCandidates` entry with `intakeBatch: "2026-12-07"`. Their lineage is unknown, so none can be approved until the owner answers OR-16; do not start corrections of these images before then. Task order above is unchanged.
