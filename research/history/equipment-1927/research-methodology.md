# Equipment research methodology

Status: program standard, 2026-12-04. It extends [Historical worldbuilding methodology](../../../design/historical-worldbuilding-methodology.md) (approved 2026-11-30) and the evidence habits of the Great Lakes passes (`../great-lakes-1927/`). It applies to every file under `research/history/equipment-1927/`.

## 1. What a finding is

A finding is a claim about the material world of 1927 that someone could check. Each finding records three things:

1. **What the evidence shows**, at the level the source supports. An advertisement shows that a product was marketed. A museum record shows that an object existed. A patent shows that a concept was filed. None of these alone shows that ordinary people in Chicago owned the thing.
2. **Where and when.** Use the date and place of the source. A New York advertisement is not a Chicago price, and a 1924 catalog is not a 1927 catalog.
3. **How sure we are**, using the confidence scale in section 4.

Inferences are allowed. Label them as inferences and give their reasoning.

## 2. Temporal classes

| Class | Meaning |
|---|---|
| `primary` | Available or in ordinary use in 1927. |
| `supporting` | Introduced before 1927 and still in circulation in 1927: inherited, surplus, antique, obsolete but surviving. |
| `comparative` | Introduced after 1927. Recorded only to prevent anachronisms. Every comparative record must also appear in `anachronism-register.md`. |

## 3. Availability is not existence

See [availability-methodology.md](availability-methodology.md). The registry records `existedIn1927` and `chicagoAvailability` separately from the availability classification. Never assume that an object which existed could be bought in Chicago.

## 4. Confidence scale

| Value | Use when |
|---|---|
| `directly-documented` | A source the researcher actually read (`full-text-read`, `pages-read` or `excerpt-read`) states the claim for the relevant time and place. |
| `independently-corroborated` | Two or more independent sources that were read agree. |
| `strongly-inferred` | The claim follows from documented evidence with one small, stated step (for example, a 1926 national mail-order price used for 1927 Chicago). |
| `weakly-inferred` | The claim follows from indirect or distant evidence (another region, another decade, a later recollection). |
| `speculative` | A plausible reconstruction without direct evidence. Never used for prices or dates. |
| `unverified` | A lead, or a source seen only in search results or a catalog record. |
| `contradicted` | Sources disagree, or the popular claim is wrong. Preserve both sides. |

`search-result-only` and `catalog-record-only` sources cannot support `directly-documented` or `independently-corroborated` claims. The validator enforces this.

## 5. Source access honesty

Record in `accessLevel` what was actually examined:

- `full-text-read`: the whole relevant text was read, for example a full statute or a whole catalog section.
- `pages-read`: specific pages were read. Give them in `locator`.
- `excerpt-read`: an extract, OCR snippet or quoted passage was read, not the page image.
- `catalog-record-only`: only the library or museum's catalog entry was read.
- `search-result-only`: only a search engine summary was seen.

Never cite a page you did not see. Never fill in a document's contents from memory. Background knowledge can guide where to look. It is not a citation. If no source can be reached, record the claim as an unresolved question.

OCR of 1920s catalogs is often wrong about digits. Prices taken from OCR text without checking the page image are `excerpt-read`, and the price observation says so in `notes`.

## 6. Prices

- Keep the original currency and the original amount. Do not convert to modern dollars in the registry. `historical-economics.md` gives labor-time comparisons instead.
- One observation is one price, from one seller, on one date, in one place. Ranges use `amount` and `amountHigh`.
- `observationType: inferred` is for estimates. Inferred prices are `strongly-inferred` at best and say how they were derived.
- Mail-order prices (Sears, Montgomery Ward) are national, delivered or shipping-extra. Note which.

## 7. What not to write

The program is historical and descriptive. It does not produce:

- operating, loading, modification, repair or manufacturing instructions for firearms, ammunition or explosives, or guidance on getting weapons unlawfully;
- construction, concealment or attack techniques for edged or improvised weapons;
- instructions for bypassing locks, safes or alarms, evading police, or concealing crime;
- dangerous obsolete medical treatments, drug preparations or hazardous chemical procedures as usable instructions;
- obsolete survival or safety practices presented as reliable modern advice;
- claims that historical protective equipment would protect anyone today.

Describing what an object was, who had it, what it cost, what the law said and how people saw it is in scope.

## 8. People, cultures and companies

- Treat living religious and cultural traditions respectfully. Describe documented beliefs as beliefs. Do not present occult claims as established fact.
- Do not accuse real companies or real people of occult or criminal conduct beyond what the historical record documents, such as court convictions.
- Social history includes discrimination and legal restrictions. Record them plainly, with sources, and distinguish law from practice.

## 9. Fiction stays out of the registry

The registry holds `registryClass: "historical"` records only. Historically plausible fictional objects, canonical Aevor supernatural equipment and proposals live in `supernatural-proposals/`, in prose, until a separate proposal schema exists. Game design notes in a record are labelled proposals and never set statistics. Aevor's established mechanics and cosmology are in `design/`. This program approves nothing there.

## 10. Artwork

Artwork briefs are original written descriptions. They follow `docs/website/original-artwork-policy.md`, in particular ART-ORIG-002 (text-only briefs, no third-party images as inputs), ART-ORIG-015 (no real brands, marks, mastheads, vehicle badges or proprietary landmarks: use `docs/art/in-world-names.md`) and ART-ORIG-016 (no sacred objects of real cultures as props). Archival photographs and catalogs may be consulted as historical evidence. They are never production inputs.

## 11. Identifiers

| Kind | Pattern | Example |
|---|---|---|
| Equipment | `EQ-<PFX>-<NNNN>` | `EQ-CLO-0001` |
| Source | `SRC-<PFX>-<NNN>` | `SRC-CLO-001` |
| Price observation | `PR-<PFX>-<NNNN>` | `PR-CLO-0001` |
| Availability observation | `AV-<PFX>-<NNNN>` | `AV-CLO-0001` |
| Relationship | `REL-<PFX>-<NNNN>` | `REL-CLO-0001` |
| Character profile | `CP-<NNN>` | `CP-001` |
| Research task | `EQT-<NNN>` | `EQT-001` |
| Research batch | `EQB-<NNN>` | `EQB-001` |

The prefix belongs to the workstream file that defines the identifier (see [equipment-taxonomy.md](equipment-taxonomy.md)). Identifiers are stable: never reuse or renumber one. A retired record stays in the file with a note in `unresolvedQuestions`, or is merged into another record, and the merge is logged in `research-log.md`. Records may refer to identifiers in other workstream files, for example a relationship from `EQ-COM-0003` to `EQ-PER-0010`.

## 12. Workflow for a batch

1. Take eligible tasks from `research-queue.md`.
2. Read the existing evidence: this directory, `../great-lakes-1927/`, `../chicago-1927/` and `../../economics/`.
3. Research. Record every source in the workstream file's `sources`.
4. Write the human-readable dossier in the workstream directory.
5. Update the workstream file in `registry/records/`.
6. Run the validator (below).
7. Independent review, recorded in `reviews/`.
8. Fix actionable findings. Preserve disagreements.
9. Commit. Update `research-queue.md`, `research-status.md` and `research-log.md`.

## 13. Validation

```sh
dotnet run --project src/Aevor.Equipment -- validate          # all workstream files
dotnet run --project src/Aevor.Equipment -- build             # writes the consolidated registry files
dotnet run --project src/Aevor.Equipment -- build --check     # fails if consolidated files are stale
dotnet test tests/Aevor.Equipment.Tests
```

The consolidated files (`equipment.json`, `sources.json`, `relationships.json`, `price-observations.json`, `availability-observations.json`, `character-equipment-profiles.json`) are generated. Edit `registry/records/*.json`, never the generated files.
