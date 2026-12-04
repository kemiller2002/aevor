# Research log

Chronological record of batches, merges and coordinator decisions. Newest last.

## 2026-12-04 — EQB-001 program foundation

- Inspected the repository: design methodology (`design/historical-worldbuilding-methodology.md`), original artwork policy and amendments, in-world names, recurring character bible, Great Lakes passes 01–14, Chicago dossiers, economics notes, everyday-systems and luggage plans, and the F# artwork tooling conventions. No CLAUDE.md or agent governance file exists; conventions were taken from the existing tooling and research files.
- Decided to extend `research/history/` with `equipment-1927/` rather than restructure the Great Lakes passes, which stay authoritative for what they cover.
- Decided on one registry file per workstream in `registry/records/`, owned by one agent each, compiled into the six consolidated files the program brief names. This lets agents work in parallel without merge conflicts and keeps one schema for all.
- Wrote the JSON Schema and an F# validator (`src/Aevor.Equipment`) that interprets the schema itself and adds integrity rules: identifiers, references, chronology, confidence against evidence, price provenance, and exclusion of fictional equipment. Python was available but the repository's tooling convention is F#.
- The registry forbids game statistics by construction (no fields for them; `additionalProperties: false`), and `gameDesignNotes` are flagged unless labelled as proposals.
