# Research log

Chronological record of batches, merges and coordinator decisions. Newest last.

## 2026-12-04 — EQB-001 program foundation

- Inspected the repository: design methodology (`design/historical-worldbuilding-methodology.md`), original artwork policy and amendments, in-world names, recurring character bible, Great Lakes passes 01–14, Chicago dossiers, economics notes, everyday-systems and luggage plans, and the F# artwork tooling conventions. No CLAUDE.md or agent governance file exists; conventions were taken from the existing tooling and research files.
- Decided to extend `research/history/` with `equipment-1927/` rather than restructure the Great Lakes passes, which stay authoritative for what they cover.
- Decided on one registry file per workstream in `registry/records/`, owned by one agent each, compiled into the six consolidated files the program brief names. This lets agents work in parallel without merge conflicts and keeps one schema for all.
- Wrote the JSON Schema and an F# validator (`src/Aevor.Equipment`) that interprets the schema itself and adds integrity rules: identifiers, references, chronology, confidence against evidence, price provenance, and exclusion of fictional equipment. Python was available but the repository's tooling convention is F#.
- The registry forbids game statistics by construction (no fields for them; `additionalProperties: false`), and `gameDesignNotes` are flagged unless labelled as proposals.

## 2026-12-04 — EQB-002 and EQB-003 research waves

- Dispatched fourteen workstream agents (eight Priority 1, six Priority 2/3), each owning one registry file and one directory under the shared schema. All fourteen completed and validate with zero errors: 660 equipment records, 578 price observations, 417 sources, 396 relationships across `registry/records/`.
- Workstream files were committed as they arrived, marked pre-review. Snapshot commits preserved in-progress files when the repository's stop hook required a clean tree; each workstream's final state is in its own commit.
- Corrections that surfaced during research: the Theosophical Society moved to Wheaton in 1927, not 1926 (the program brief was wrong; `../chicago-1927/occult-institutions-and-publishing.md` already had the right dates). Illinois had no driver's licence until 1939. The 1925 Illinois deadly weapons act, not the 1919 act, governed in 1927.
- Known reconciliation items, deferred to EQT-031 and the review rounds: shared sources across workstreams (validator W001, chiefly the Montgomery Ward 1927 catalogue), duplicate records (ballpoint pen, passport, police radio, check writer, police star, railroad watch, dry cells), and cross-workstream relationships recorded as `toText` pending target IDs.
- Started EQT-030 (character profiles), EQT-032 (shared registers), EQT-033/035 (design report and visual index), EQT-040 and EQT-041 (independent reviews).
