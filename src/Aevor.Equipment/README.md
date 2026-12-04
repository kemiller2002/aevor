# Aevor equipment registry tool

F# command-line tool that validates the 1927 historical equipment registry in `research/history/equipment-1927/registry/` and compiles its consolidated files. It reads the workstream files in `registry/records/` and never modifies them.

Requires the .NET 8 SDK. No package dependencies.

## Commands

Run from the repository root:

```sh
dotnet run --project src/Aevor.Equipment -- validate        # schema and integrity checks; exits 1 on errors
dotnet run --project src/Aevor.Equipment -- build           # validate, then write the consolidated files
dotnet run --project src/Aevor.Equipment -- build --check   # fail if a consolidated file is stale
dotnet test tests/Aevor.Equipment.Tests
```

`build` writes `equipment.json`, `sources.json`, `price-observations.json`, `availability-observations.json`, `relationships.json`, `character-equipment-profiles.json` and `registry-summary.md`. Output is sorted by identifier, carries the source workstream on each record and contains no timestamps, so unchanged input gives identical bytes.

## Design

- `Schema.fs` interprets the subset of JSON Schema used by `equipment.schema.json`, so the schema file is the single definition of the record format.
- `Registry.fs` holds the integrity rules as pure functions over parsed documents.
- `Build.fs` is pure: it returns file names and text, and `Program.fs` does the writing.

## Validation codes

| Code | Level | Rule |
|---|---|---|
| E000 | error | File is not valid JSON. |
| E001 | error | Schema violation: missing or unexpected property, wrong type, unknown enum value, bad identifier or date pattern. `registryClass` must be `historical`, so fictional and supernatural equipment cannot enter. |
| E002 | error | File name, workstream and prefix disagree with the taxonomy, or two files claim one workstream. |
| E003 | error | An identifier is defined in a file whose prefix it does not carry. |
| E004 | error | Duplicate identifier anywhere in the registry. |
| E005 | error | Unknown source referenced. |
| E006 | error | Price or availability observation references unknown equipment. |
| E007 | error | Relationship with an unknown endpoint, no target, or a self-reference. |
| E008 | error | Character profile possession references unknown equipment. |
| E009 | error | Introduction date conflicts with the temporal class, or production period runs backwards. |
| E010 | error | Temporal class, `existedIn1927` and the `anachronistic` classification disagree. |
| E011 | error | Confidence not supported by citations: any claim above `unverified`/`speculative` needs a citation; `directly-documented` needs a source that was read; `independently-corroborated` needs two. |
| E012 | error | Availability classified without supporting evidence. |
| E013 | error | Price provenance: documented prices need a read source; inferred prices need notes and cannot claim strong confidence; amount ranges must be ordered. |
| E014 | error | `mergedInto` names an unknown record, itself, or a record that is itself merged. |
| W001 | warning | Two sources share a URL (possible duplicate across workstreams). |
| W002 | warning | Two equipment records share a canonical name. |
| W004 | warning | `gameDesignNotes` not labelled as a proposal. |
| W005 | warning | Source has neither URL nor archival identifier. |
| W009 | warning | Production starts before the recorded introduction date. |
| W013 | warning | Price dated before 1915 or after 1935. |
| W014 | warning | A relationship or character profile refers to a merged record instead of its survivor. |
| W015 | warning | Two relationships record the same link (same endpoints and type). |

Integrity rules run only when the documents are structurally valid, so a schema error is reported first.
