# Artwork files

Status lives in `docs/art/asset-manifest.json`, not in directories. A file's location never implies approval.

| Directory | Contents |
|---|---|
| `incoming/` | New owner uploads awaiting inventory. Empty once reconciled. |
| `originals/` | Preserved original bytes, named by stable artwork ID. Never overwritten, re-encoded or edited. |
| `variants/` | Corrected variants with their own IDs and hashes (for example `-RT01` retouches). Each one records its parent in the manifest. |
| `vector/` | Editable SVG masters and vector reconstruction candidates (for example `-VR01`). |
| `derivatives/lossy/` | Lossy copies kept for provenance only, never presented as originals. |
| `masters/`, `derivatives/web/`, `derivatives/print/` | Reserved for `publication_approved` masters and their outputs. Not yet used. |

The repository is public by owner decision (ART-ORIG-011, 2026-12-03). Unapproved candidates are stored here as work in progress; they are not published, approved or licensed by being here. Original filenames and the commit that added them are recorded in the manifest and in `docs/art/reconciliation/organization-plan.json`.
