# Artwork work queue: where to start (2026-12-03)

This page is generated from `docs/art/production-queue.json`. The JSON is canonical; read its `agentStart` block.

## Two batches

- **Old (reconciled):** the 150 tasks of the original queue (`queueBatch: "baseline-2026-12-02"`). Each one carries `reconciliation: "done"`, meaning the 2026-12-03 reconciliation matched existing images, lifted holds and wrote briefs for it. **Reconciled is not finished:** `reconciliationOutcome` and `status` say what is still needed.
- **New:** 12 tasks added on 2026-12-03 (`queueBatch: "followup-2026-12-03"`, IDs `AEV-ART-FU-NNNN`) for work the reconciliation found.
- **Reference sheets (2026-12-05):** 7 internal reference sheets (`queueBatch: "followup-2026-12-05"`, AEV-ART-FU-0013 to -0019) accepted by the owner from the equipment research's brief index. They are unsequenced, priority 3 and internal only. The same decision widened AEV-ART-EQ-0005 (expedition outfit laid out) and AEV-ART-EQ-0006 (physician's bag open).

No task is approved. Approval comes only from the owner, through `approval-register.json`.

## Start here

Work in this order. Skip a task whose dependencies are not yet approved, and come back to it.

| Seq | Task | Batch | Status | Title | Depends on |
|---|---|---|---|---|---|
| 1 | AEV-ART-FU-0001 | new | planned | Resolve the stale worker claim on Eleanor Voss facial portrait | — |
| 2 | AEV-ART-FU-0002 | new | planned | Independent design review of the logo direction D vector candidates | — |
| 3 | AEV-ART-FU-0003 | new | planned | Trademark image search for the logo | AEV-ART-FU-0002 |
| 4 | AEV-ART-FU-0004 | new | planned | Design review and print proof of the vector card backs | — |
| 5 | AEV-ART-FU-0005 | new | planned | Clearance search for the in-world names | — |
| 6 | AEV-ART-FU-0006 | new | planned | Re-review the despeckled variants | — |
| 7 | AEV-ART-CHR-0001 | old (reconciled) | claimed | Eleanor Voss: facial portrait | AEV-ART-FU-0001 |
| 8 | AEV-ART-CHR-0006 | old (reconciled) | candidate | Jack Mercer: facial portrait | — |
| 9 | AEV-ART-CHR-0011 | old (reconciled) | planned | Isaiah Brooks: facial portrait | — |
| 10 | AEV-ART-FU-0007 | new | brief_ready | Isabel Reyes: character reference sheet | — |
| 11 | AEV-ART-FU-0008 | new | brief_ready | Dr. Lillian Chen: character reference sheet | — |
| 12 | AEV-ART-FU-0009 | new | brief_ready | Professor Edmund Hale: character reference sheet | — |
| 13 | AEV-ART-FU-0010 | new | brief_ready | Rory Fenwick: character reference sheet | — |
| 14 | AEV-ART-BRAND-0007 | old (reconciled) | planned | Character ensemble | AEV-ART-CHR-0001, AEV-ART-CHR-0006, AEV-ART-CHR-0011, AEV-ART-FU-0007, AEV-ART-FU-0008, AEV-ART-FU-0009, AEV-ART-FU-0010 |
| 15 | AEV-ART-MAG-0015 | old (reconciled) | brief_ready | Controlled experiment observation | AEV-ART-FU-0008 |
| 16 | AEV-ART-COS-0001 | old (reconciled) | brief_ready | Spatial impossibility interior | AEV-ART-FU-0007 |
| 17 | AEV-ART-CARD-0001 | old (reconciled) | brief_ready | They Have Noticed | AEV-ART-CHR-0011, AEV-ART-FU-0008 |
| 18 | AEV-ART-CARD-0003 | old (reconciled) | brief_ready | The Missing Piece | AEV-ART-FU-0007, AEV-ART-FU-0009, AEV-ART-FU-0010 |
| 19 | AEV-ART-ACT-0009 | old (reconciled) | in_revision | Civilian protection | — |
| 20 | AEV-ART-FU-0011 | new | planned | Logo export set | AEV-ART-FU-0003 |
| — | AEV-ART-FU-0012 | new | blocked | Print strategy (owner deferred) | — |

After these, take the remaining old tasks by `priority`. Scene and character briefs are in `docs/art/regeneration-briefs-2026-12-03.md`.

## Old tasks by reconciliation outcome

- 33 tasks: Existing images are registered in records; they still need review and approval.
- 50 tasks: Intake studies were found (intakeCandidates). They are design studies only; the production version is regenerated from a text-only brief (ART-ORIG-013).
- 67 tasks: No existing artwork was found; produce it from a text-only brief.
