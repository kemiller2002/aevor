# EQT-066 — EQB-007 integration

Date: 2026-12-05. Integrator: coordinator (single agent). Scope: merge the six EQB-007 workstream additions (EQT-060 to EQT-065), link character-profile possessions, merge register candidates, rebuild. No new web research was done. Nothing is committed; all changes are in the working tree for review (EQT-067).

Pre-batch baseline: commit 5e0dcf6. Helper scripts (not part of the repository): `integrate.py`, `registers.py` and viewers in the coordinator's scratch directory.

## 1. Merges

Precedent: EQT-040. The losing record keeps its ID, gains `mergedInto`, and its description begins "Merged into …". Price, availability and relationship records move to the survivor by changing `equipmentId` (or `from`/`to`). They keep their own IDs, because the validator requires each ID to carry its file's prefix. Each moved item has the note "EQT-066: moved from merged X to its survivor Y". Each survivor's description ends with a provenance note naming the merged record. Relationships that would have duplicated an existing one were dropped rather than moved.

| Loser | Survivor | Reason | Evidence moved |
|---|---|---|---|
| EQ-OCC-0049 Brass instruments for band and dance orchestra | EQ-PER-0072 Brass and reed band instruments | Same items written in parallel by two workstreams. The registry already keeps instruments in PER (harmonica, ukulele, banjo, violin), and musicians owned their instruments. | PR-OCC-0034 to -0037; REL-OCC-0058 |
| EQ-OCC-0050 Saxophones and clarinets | EQ-PER-0072 | As above (PER-0072 covers reeds) | PR-OCC-0038 to -0042; AV-OCC-0008; REL-OCC-0060. REL-OCC-0059 dropped (duplicate of REL-OCC-0058 once repointed). |
| EQ-OCC-0051 Dance drummer's outfit | EQ-PER-0073 Drum outfit and traps | Same item | PR-OCC-0043 to -0045; REL-OCC-0061 |
| EQ-OCC-0053 Music stands and lyres | EQ-PER-0074, renamed "Folding music stand and instrument music rack (lyre)" | Same item; survivor widened to include the lyre | PR-OCC-0049, -0050; REL-OCC-0060 and -0062 repointed |
| EQ-OCC-0056 Commercial recording laboratory | EQ-COM-0093 Commercial recording studio | Same facility class | Evidence and citations; REL-OCC-0064 dropped (duplicated REL-COM-0071) |
| EQ-OCC-0059 Able seaman's certificate and lifeboat man's certificate | EQ-COM-0094 Seaman's certificate of service | Same documents | REL-OCC-0068. Survivor description corrected (see below). |
| EQ-OCC-0064 Sanborn atlases of Chicago | EQ-COM-0088 Sanborn fire-insurance atlas | Same item | REL-OCC-0072 |
| EQ-OCC-0071 Worker's lunch kit and dinner pail | EQ-PER-0063 Lunch kit and vacuum bottle | Same item | PR-OCC-0060; REL-OCC-0079. PR-OCC-0061 stays on the loser because it duplicates PR-PER-0088 (same catalogue line). |
| EQ-OCC-0068 Electric marcel waver and curling irons | EQ-PER-0068 Curling and Marcel irons | Same item | REL-OCC-0077 |
| EQ-ARM-0060 Signal pistol, war surplus | EQ-EXP-0082 Very signal pistol | Same item | PR-ARM-0064, -0065. Survivor's Chicago availability set to `inferred` to match the surplus evidence, with its basis updated. |
| EQ-EXP-0078 Canoe paddle and rowing oars | EQ-TRN-0073 Steel rowboat, oars and paddle | Survivor already covers oars and paddles | REL-EXP-0066, -0067 |

Two conflicts were resolved during the merges:

- **Seaman's certificate (EQ-COM-0094).** The COM text said the able seaman's rating needed 18 months' service at sea. The 1915 Seamen's Act text, already in the registry, says 3 years on deck at sea or on the Great Lakes for the general rating. The 18-month rule is for the rating limited to the Great Lakes and smaller waters. Graduates of school ships and men rated by examination need 12 months, and men rated that way are capped at a quarter of the able seamen a ship must carry. The description was rewritten from the statute and `geographicNotes` was added.
- **Lunch-kit price (EQ-PER-0063).** The same catalogue entry reads $1.78 on the page image (PR-OCC-0060, moved) and $1.58 in the OCR text (PR-PER-0089). The page-image reading is kept. PR-PER-0089 is set to `contradicted` with a note, and an unresolved question on the record asks for a recheck.

Pairs examined and kept distinct (no merge): EQ-OCC-0057 (no duplicate found); EQ-OCC-0065 and EQ-DOM-0023 (already linked by REL-OCC-0073); EQ-CER-0045 and EQ-CER-0016 (a type within the category); EQ-EDG-0031 and EQ-PRO-0045; EQ-ARM-0045 and EQ-ARM-0046; EQ-CER-0020 and EQ-DOM-0064; EQ-CER-0021 and EQ-CLO-0074; EQ-MED-0063 and EQ-PRO-0048; EQ-EXP-0006 and -0074; EQ-EXP-0034 and -0073; EQ-EXP-0057 and -0076; EQ-EXP-0044 and -0084.

Records related but distinct, linked instead of merged:

| New relationship | Link |
|---|---|
| REL-OCC-0084 | EQ-OCC-0054 venue piano `alternative-to` EQ-DOM-0058 home piano |
| REL-DOM-0048 | EQ-DOM-0065 hotel guest room `maintenance-resource` EQ-OCC-0066 hotel linen and laundry (pointer also added to DOM-0065's description) |
| REL-CLO-0043 | EQ-CLO-0054 white uniforms and coats `alternative-to` EQ-MED-0056 white laboratory coat (pointer added to CLO-0054) |
| REL-OCC-0085, -0086 | EQ-OCC-0067 butcher's tools `commonly-carried-with` EQ-EDG-0039 butcher knife and EQ-EDG-0040 boning and sticking knives |

Dossiers and `profile-links.md` files written by the research agents still name some loser IDs. They were not edited. The loser records resolve through `mergedInto`, and this table gives the survivors.

## 2. Text-target relationships repointed

`toText` was removed and `to` set. Each has the note "EQT-066: linked to X (former text target: …)".

| Relationship | New target |
|---|---|
| REL-EDG-0015 | EQ-CER-0050 Knights Templar uniform |
| REL-OCC-0017 | EQ-CLO-0054 White uniform dresses and professional white coats |
| REL-EDG-0019 | EQ-EXP-0071 Boy Scout camping outfit |
| REL-ARM-0017 | EQ-TRN-0078 Freight and express shipment |
| REL-SEC-0045 | EQ-TRN-0078 |
| REL-PRO-0009 | EQ-OCC-0072 Oxy-acetylene welding and cutting outfit |
| REL-OCC-0034 | EQ-EXP-0079 Cold-blast kerosene lantern |
| REL-CER-0029 | Already pointed at a record, but `part-of` ran the wrong way; changed to `commonly-carried-with` |

Left as text, with reasons: REL-CER-0018 and -0025 (the target is knowledge of a policy, not an item); REL-TRN-0046 (EQ-SEC-0054 is a category of diversion, not the target item); REL-COM-0075 (EQ-DOM-0063 does not cover sound equipment); REL-TRN-0011 and REL-ARM-0033 (composite text naming several things). The remaining text targets have no matching record yet. No W015 (duplicate relationship) warnings were added.

## 3. Character-profile links

Applied in `registry/records/character-profiles.json`. Each link carries an EQT-066 note; partial matches keep a caveat saying what the record does not cover.

| Profile | Possession | Record | Fit |
|---|---|---|---|
| CP-001 | Jewellery | EQ-CLO-0072 | Partial. EQ-CLO-0073 rejected: not her grade of jewellery. |
| CP-004 | Sun helmet and field clothing | EQ-EXP-0061 | Partial |
| CP-004 | Rented rooms | EQ-DOM-0048 | Partial |
| CP-004 | Expedition house | EQ-EXP-0062 | Split from the combined house-and-railway possession |
| CP-004 | Light railway and dump cars | EQ-EXP-0063 | As above |
| CP-005 | White coat | EQ-MED-0056 | Full |
| CP-007 | Pencils and copy paper | EQ-OCC-0057 | Full |
| CP-008 | Patrol wagon | EQ-TRN-0055 | Full |
| CP-009 | Lunch | EQ-PER-0063 | Full |
| CP-012 | Seaman's papers | EQ-COM-0094 | Full |
| CP-012 | Furnished room | EQ-DOM-0048 | Full |
| CP-013 | Hunting licence | EQ-ARM-0051 | Full |
| CP-013 | Gun club or gallery | EQ-ARM-0045 | Full |
| CP-014 | Rural free delivery | EQ-COM-0081 | Partial |
| CP-017 | Travellers' cheques | EQ-PER-0062 | Full |
| CP-019 | Livery | EQ-CLO-0055 | Full |
| CP-019 | Room | EQ-DOM-0048 | Partial |
| CP-020 | Hotel linens | EQ-OCC-0066 | Full |
| CP-021 | Band uniforms | EQ-CLO-0056 | Full |
| CP-021 | Instruments | EQ-PER-0072 | Full (survivor of OCC-0049 and -0050) |
| CP-021 | Drums | EQ-PER-0073 | Full (survivor of OCC-0051) |
| CP-021 | Cases | EQ-OCC-0052 | Full |
| CP-021 | Arrangements | EQ-OCC-0055 | Partial |
| CP-021 | Recording studio | EQ-COM-0093 | Full (survivor of OCC-0056) |
| CP-021 | Venue piano | EQ-OCC-0054 | Full |
| CP-021 | Stands | EQ-PER-0074 | Partial |
| CP-022 | Handbooks | EQ-OCC-0061 | Partial |
| CP-022 | Society membership | EQ-OCC-0062 | Full |
| CP-023 | Drafting supplies | EQ-OCC-0063 | Partial |
| CP-023 | Sanborn atlases | EQ-COM-0088 | Full (survivor of OCC-0064) |
| CP-024 | Cleaning supplies | EQ-OCC-0065 | Partial |
| CP-024 | Servant's room | EQ-DOM-0052 | Full |

32 links in all. Not linked:

- No suitable record exists for CP-003's personal library, CP-011's employee pass, CP-014's hired man or CP-018's discharge certificate.
- Suggested extra links were not applied because they did not fit the profile as written: EQ-MED-0067 and EQ-MED-0059 for CP-005, and EQ-EXP-0069 and EQ-EXP-0070 for CP-013.

**Hunting licence facts (task 4).** The security-and-investigation candidates cite Farmers' Bulletin 1550 for Illinois licence facts. That bulletin is not a registry source, so nothing from it was added to EQ-ARM-0051. An unresolved question on EQ-ARM-0051 and UQ-208 record it as a lead.

## 4. Shared registers

| Register | New entries | Existing entries updated |
|---|---|---|
| anachronism-register.md | ANA-098 to ANA-108 | ANA-056 (wall outlets), ANA-076 (Theosophical Society), ANA-082 (kitchenettes) |
| misconceptions-register.md | MIS-147 to MIS-172 | MIS-034 (spring-opening knives), MIS-093 (vapor bath), MIS-110 (de Laurence tarot) |
| unresolved-questions.md | UQ-217 to UQ-253, in a new section 20 (the priority summary is now section 21) | UQ-015, -020, -053, -067, -109, -117, -137, -148, -164, -168, -208, -209, -210, -212 |

Totals are now 108 anachronisms, 172 misconceptions and 253 unresolved questions. Each new entry names its candidate file in its "Raised by" line. Duplicate candidates were folded into one entry. Communications question 5 and occupational-equipment question 17 became UQ-221, and the small availability gaps from several workstreams were gathered in UQ-253. Each of the 13 EQB-007 `register-candidates.md` files now opens with a "Merged (EQT-066)" note that maps every candidate to its entry.

## 5. Validation and build

```
15 workstream files, 0 errors, 38 warnings
```

The warnings are 20 W001 (shared URLs, by design), 7 W005 (sources without a URL) and 11 W013 (prices dated outside 1915 to 1935). The pre-batch records gave 33 warnings. EQB-007 added five, all W013, and each note says why the price is kept:

- PR-ARM-0036: the 1905 licence fee.
- PR-CER-0038: 1913.
- PR-DOM-0043, -0044 and -0045: about 1910, used as supporting evidence for 1927.

No W014 (merged-record) or W015 warnings remain.

`build` and `build --check` both succeed. Before this run, the consolidated files (`equipment.json`, `sources.json`, `price-observations.json`, `availability-observations.json`, `relationships.json`, `character-equipment-profiles.json` and `registry-summary.md`) had not been rebuilt since EQB-006, so they show large diffs.

## 6. Final counts per workstream

`Merged` counts equipment records that carry `mergedInto`. The equipment column includes them. The figures in brackets are the pre-batch counts at 5e0dcf6.

| Workstream | Sources | Equipment | Merged | Prices | Availability | Relationships |
|---|---:|---:|---:|---:|---:|---:|
| character-profiles | 11 (11) | 0 | 0 | 0 | 0 | 0 |
| clothing | 19 (17) | 75 (53) | 3 | 93 (68) | 9 (6) | 43 (15) |
| communications | 46 (36) | 97 (75) | 2 | 71 (54) | 13 (13) | 93 (61) |
| domestic-and-institutional | 33 (29) | 65 (47) | 0 | 46 (32) | 21 (17) | 48 (27) |
| edged-weapons | 43 (41) | 60 (38) | 0 | 78 (46) | 19 (16) | 42 (23) |
| firearms | 36 (34) | 62 (42) | 1 | 70 (30) | 22 (18) | 49 (23) |
| historical-economics | 48 (48) | 2 (2) | 0 | 0 | 0 | 0 |
| medical-and-scientific | 42 (41) | 78 (55) | 0 | 54 (36) | 10 (8) | 67 (34) |
| occult-and-ceremonial | 55 (41) | 55 (40) | 0 | 40 (26) | 11 (7) | 34 (20) |
| occupational-equipment | 37 (31) | 72 (48) | 11 | 63 (33) | 9 (7) | 84 (57) |
| personal-possessions | 20 (18) | 80 (61) | 1 | 105 (87) | 10 (8) | 52 (31) |
| protective-equipment | 32 (32) | 61 (44) | 0 | 55 (33) | 18 (14) | 36 (22) |
| security-and-investigation | 37 (36) | 68 (56) | 0 | 34 (30) | 18 (17) | 66 (44) |
| survival-and-expedition | 24 (21) | 84 (60) | 1 | 79 (59) | 14 (11) | 83 (37) |
| transportation | 62 (50) | 81 (56) | 0 | 79 (56) | 18 (17) | 64 (37) |
| **Total** | **545** | **940** | **19** | **867** | **192** | **761** |

The merged column counts records by the file that holds the loser. Merged records went from 8 to 19, so 921 equipment records are active. There are 24 character profiles.

## 7. Open items

- Farmers' Bulletin 1550 needs to be found and registered as a source before its Illinois licence facts can be used (UQ-208, EQ-ARM-0051).
- The lunch-kit catalogue page needs a recheck: $1.78 on the page image against $1.58 in the OCR (EQ-PER-0063).
- Profile possessions with no record: CP-003 personal library, CP-011 employee pass, CP-014 hired man, CP-018 discharge certificate.
- The rows for EQT-060 to EQT-065 in research-queue.md still read `in-progress`. The coordinator should close them.
