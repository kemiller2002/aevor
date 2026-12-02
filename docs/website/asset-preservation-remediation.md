# Asset preservation remediation
Mandatory operational extension to gameplay-and-visual-assets-requirements.md and commercial-identity-and-art-direction.md.
## Immediate backlog
- Inventory all recoverable Aevor conversation artwork, historical references, character portraits, logos, diagrams, maps, sheet mockups, website concepts and interactive examples. Record source conversation/date where known, description, original vs reference, and recovery status.
- Import the four original generated images from aevor-original-illustrations.zip when supplied to an authorized repository workspace. Preserve original bytes, calculate SHA-256, verify dimensions and archive integrity. Do not claim transfer before verification.
- Inventory six existing SVG card prototypes and shared generator inputs; preserve their history and validate rendering.
- Recover exact earlier assets where possible; otherwise mark missing. Reconstructed diagrams or replacement artwork must receive new IDs and be explicitly labeled, never represented as recovered originals.
- Recreate missing logo sketches, encounter maps, magic diagrams, evidence graphs, advancement diagrams, character sheets and homepage mockups as editable sources where sufficient specification exists. Preserve uncertainty and review against prior decisions.
- For historical/reference imagery record exact source URL, creator, date, rights and permitted use when recoverable. Do not redistribute unlicensed images; use link-only records where necessary.
## Creation workflow
WEB-PRES-001 Assign stable asset ID before or at creation; record purpose, creator, date, source, generation/edit lineage, rights, status and related requirement/rules version.
WEB-PRES-002 Save actual original bytes immediately, including rejected concepts; do not rely on chat rendering, transient URLs or screenshots as sole source.
WEB-PRES-003 Save editable SVG/source for diagrams, logos, layouts and cards; preserve underlying data, code and interaction fixtures for visualizations.
WEB-PRES-004 Preserve raster masters without recompression; derivatives separate, with parent ID and transformation metadata.
WEB-PRES-005 Store assets in appropriate repository directories or approved durable asset store; record exact path, SHA-256, MIME type, dimensions and version in machine-readable manifest.
WEB-PRES-006 If binary upload unavailable, produce verified transfer archive with manifest and mark pending ingestion; do not silently omit or claim committed. Authorized workspace imports and verifies hashes.
WEB-PRES-007 Reference searches are not production assets. Capture exact source metadata when available; respect rights, privacy and redistribution constraints.
WEB-PRES-008 Separate internal/rejected/private material from public release assets. Public repository is not private storage.
WEB-PRES-009 Every visual-producing task ends with asset inventory, actual storage evidence and outstanding failures; task not complete until preservation verified or explicit blocker recorded.
WEB-PRES-010 CI checks manifest schema, unique IDs, referenced files, hashes, missing assets, derivative lineage and publication eligibility; fail release for missing required assets.
WEB-PRES-011 Generate browsable contact sheet/gallery and downloadable versioned archive of redistributable assets with manifest, checksums and README. Verify archive contents and integrity.
WEB-PRES-012 Run historical reconciliation before further large-scale artwork production; document recovered, missing, reconstructed, rights-restricted and pending assets separately.
## Acceptance
Agent must inspect actual files, implement manifest and validation, ingest available originals, correct defects and record commands/results/commit. Do not invent source URLs, rights, hashes or recovery counts. Owner's provisional choice of first adventure hero as primary direction retained; mystery library and world exploration retained as supporting concepts. No production approval inferred. Current document records requirements only, not completed recovery or binary transfer.
