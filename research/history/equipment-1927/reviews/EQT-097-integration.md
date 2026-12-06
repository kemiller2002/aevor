# EQT-097: Batch EQB-009 check and integration

**Date.** 2026-12-06.

**Integrator.** One agent, which did not write the research.

**Scope.** Integrate the six answer packages of batch EQB-009. Each package worked one share of the 240 R1 questions from the [open-questions triage](../open-questions-triage/README.md) (EQT-090), and none edited the registry or the shared registers:

| Package | Task | Folder | Questions |
|---|---|---|---:|
| A | EQT-091 | [answers/A/](../open-questions-triage/answers/A/README.md): Tribune 1927 advertisements | 40 |
| B | EQT-092 | [answers/B/](../open-questions-triage/answers/B/README.md): Tribune and Defender news | 42 |
| C | EQT-093 | [answers/C/](../open-questions-triage/answers/C/README.md): law, case law, official statistics | 33 |
| D | EQT-094 | [answers/D/](../open-questions-triage/answers/D/README.md): trade and professional journals | 44 |
| E | EQT-095 | [answers/E/](../open-questions-triage/answers/E/README.md): catalogues, trade serials, occult dealers | 36 |
| F | EQT-096 | [answers/F/](../open-questions-triage/answers/F/README.md): statistics, surveys, almanacs | 45 |

The work had six parts:

- spot-check at least three key claims per package against the sources;
- assign real IDs and apply the proposals to `registry/records/*.json`;
- update every R1 question in [unresolved-questions.md](../unresolved-questions.md), add the R4a "do not depend on this" lines and settle UQ-017 and UQ-086;
- merge the register candidates into the anachronism and misconceptions registers;
- update the library requests and the summary documents;
- validate and rebuild.

**Status.** This is an integration check, not an independent review. New records and records whose substance changed are `reviewStatus: unreviewed`. Nothing is committed.

**Owner documents.** [owner-decisions.md](../owner-decisions.md) and `design/equipment-and-possessions.md` were not edited.

**Scripts.** The scripts are in the session scratchpad, `eqt097/`, and are not part of the repository: `integrate.py` (IDs, URL dedupe, helpers), `edits.py` (per-package edits to existing records), `run.py` (applies everything from git HEAD, so runs repeat exactly), `uq.py` (unresolved questions), `reg.py` (anachronism and misconceptions registers), `regtables.py` (reads each package's register-updates table).

## For the owner

No package finding conflicts with an owner decision. Packages D, E and F say so explicitly. A, B and C have no such statement; the integrator checked their findings against [owner-decisions.md](../owner-decisions.md) and found no conflict:

- **B, police shotguns and Thompsons (UQ-005).** The city's 1926-27 purchase ordinances and the Thompson count of five in November 1927 fit the police defaults (Thompsons only from November 1927; ANA-089).
- **B, no police blackjack found (UQ-045).** Consistent with OD-EQ-13 as clarified on 2026-12-06 (an officer's blackjack is unlawful but tolerated).
- **A, spectacles over the counter.** Consistent with the follow-up ruling that spectacles are possessions shown accurately.
- **C, syringes and narcotics.** Recorded without procurement or dosing detail (owner ruling on narcotics).
- **E, occult dealers and AMORC.** Consistent with the UQ-151 default (no Golden Dawn successor; AMORC, Theosophy, Spiritualist churches and mail-order dealers are the real organised occultism).

Points the owner may want to know about, none of which needs a decision:

1. **When the 1925 weapons act took effect (UQ-002, ANA-024).** *People v. Saltis*, 328 Ill. 494 (20 April 1927; SRC-ARM-043, read in full) says Senate Bill 348 "became a law" on 3 July 1925, when the Governor filed it without signature after the session ended. That supports 3 July (EQ-SEC-0037) against *Sheldon*'s 1 July. It is evidence, not the session laws; recorded in UQ-002 and Appendix B of the anachronism register, not settled.
2. **An unverified licence line (UQ-116).** The 1926 *Chicago Daily News Almanac* has an "Operators (city and state fees)" line, originals $5 and renewals $3, read only as OCR. It sits badly with EQ-COM-0072 (city operator's licence) and EQ-TRN-0051 (no state driver's licence until later). EQT-096 did not propose it and it was not applied; it is recorded here and in the package README.
3. **Research-queue ID collision.** The legacy rows under "Carried over from earlier plans" in [research-queue.md](../research-queue.md) already use EQT-090 to EQT-094 for other topics (baggage, city directories, Sears pages, Hartmann, jewellery). The EQB-009 tasks reuse those IDs. They are not renumbered here; the queue says so.
4. **Body armour wording.** The protective-equipment README called 1927 body armour "mostly legend on the evidence found". That was a research judgement, not an owner decision. It now says vests were sold by Chicago dealers and found in gangsters' hands in 1926-27, with no police purchase or price found, and that these reports say nothing about how well a vest protected. EQ-PRO-0001's Chicago availability is `documented`; its confidence stays `weakly-inferred`.

## 1. What was checked

At least three key claims per package were checked against the source, from the archive.org text layer or page image, dangerouspress.org, static.case.law or the cited PDF. None failed.

| Package | Claim | Source and locator | How read | Result |
|---|---|---|---|---|
| A | Barney's Army Store prices: tents $7.45, cots $2.95, field glasses $5.75, boots $4.95, stoves $3.45, blankets $3.95, stools 49c | Tribune 14 July 1927, leaf n17 (SRC-CLO-040) | page image | confirmed |
| A | American Express travellers' cheques at 75c per $100 | Tribune 17 July 1927 (SRC-PER-031) | OCR | confirmed |
| A | GE refrigerator at 824 Tower Court, Chicago | Tribune 14 July and 3 August 1927 (SRC-DOM-056) | OCR | confirmed |
| A | Hertz Driv-ur-self 18c and 16c a mile; weekly $36 and $32 | Tribune 18 February 1927 (SRC-TRN-076) | OCR | confirmed |
| B | 438 stars at $1.75; cartridges $13.98 per thousand; rule books $675 | Council *Journal* vol. 103 p. 5080 (SRC-OCC-027) | OCR | confirmed |
| B | Weisbrod and the Police Equipment company held over vests, 10 April 1927 | Tribune reports (SRC-PRO-034) | OCR | confirmed |
| B | Palmer House: a Black physician turned away at the elevator, guests "vouched for by a white person" | *Defender* 26 February 1927 (SRC-DOM-058) | dangerouspress.org text | confirmed |
| B | Uniform letter: $10.50, "star, shield and club" | Tribune 3 November 1927 (SRC-CLO-041) | OCR | confirmed |
| C | *People v. Saltis* | 328 Ill. 494 (SRC-ARM-043) | full text | confirmed; also gives 3 July 1925 (see "For the owner") |
| C | Small Loan Act: 3½% a month, act approved 14 June 1917 | *Snow v. Anderson*, 270 Ill. App. 453 (SRC-ECO-050) | full text | confirmed |
| C | *Forsyth* cites Cahill 1927 | 339 Ill. 381 (SRC-ARM-044) | full text | confirmed |
| C | Crime Survey Table 2 percentages | *Illinois Crime Survey* p. 603 (SRC-ARM-008) | text | confirmed: the percentages match 242, 45, 235 and 52 of 380 |
| D | Kleenex 25c, "in place of handkerchiefs for bad colds", 166 W. Jackson | *Mid-Week Pictorial* 25 December 1924 (SRC-PER-033) | page image | confirmed |
| D | NAT carried mail and express New York-Chicago, passengers only Chicago-Dallas | *Railway Age* 14 January 1928 (SRC-TRN-081) | text | confirmed |
| D | Registered nurses: median $6 a day, three-quarter point $7 | Burgess 1928 (SRC-MED-057) | OCR | confirmed |
| E | Steinway "$875 and up" | *Vanity Fair* January 1927, leaf n126 (SRC-DOM-061) | page image | confirmed |
| E | AMORC National Lodge dues $2.00 a month | *Mystic Triangle* May 1927 (SRC-CER-060) | OCR | confirmed |
| E | Hartmann's directory identifier `bim_early-english-books-1641-1700_1930` | archive.org metadata (SRC-CER-057) | metadata and text | confirmed; the odd identifier is genuine |
| F | Illinois women $18.32 a week against men $31.20, September 1926 | *American Labor Year Book 1927* p. 35 (SRC-ECO-052) | text | confirmed |
| F | Douglass National Bank of Chicago: capital $250,000, receiver 21 May 1932 | Comptroller 1932, Table 43 p. 260, row 2025, image n267 (SRC-PER-043) | page image | confirmed |
| F | 842,578 Chicago families; 532,729 with radio | 1930 Census *Abstract* (SRC-DOM-062) | text | confirmed |
| F | Passport $10 plus $1 for executing the application | *World Almanac 1928* pp. 205-206 (SRC-COM-063) | OCR | confirmed |

The package texts were also read for safety: weapons, police and crime material is historical and descriptive only; the race-and-access evidence from the *Defender* is recorded factually with attribution; the occult material is described as belief and commerce, not as science; no vest is presented as giving protection.

## 2. Changes made to the proposals

- **Four proposed sources had a URL already in the registry.** They were not added. Their summary, locator and limitations were merged into the existing source, which the proposals now cite, so no new W001 warning arose:

  | Package | Proposed | Merged into |
  |---|---|---|
  | B | SRC-CLO-NEW-1 (Tribune 3 November 1927, uniform letters) | SRC-CLO-041 (A's source for the same issue; retitled to cover both) |
  | B | SRC-SEC-NEW-1 (Tribune 6 March 1927) | SRC-CLO-026 |
  | F | SRC-TRN-NEW-1 (*Chicago Daily News Almanac* 1926) | SRC-OCC-029 |
  | F | SRC-COM-NEW-4 (*Talking Machine World* vol. 23) | SRC-COM-041 |

- **OCR-only prices.** 29 new prices whose digits were read only as OCR text, on an `excerpt-read` source or with an "OCR" locator and no page-image check, were entered as `weakly-inferred` with a note, not as the packages proposed (mostly `directly-documented`): C 5 (PR-ARM-0075, -0076; PR-OCC-0087 to -0089), D 4 (PR-MED-0072 to -0074; PR-COM-0093), E 13 (PR-PER-0132 to -0134; PR-EDG-0079 to -0081; PR-CER-0041 to -0045; PR-COM-0094; PR-OCC-0093), F 7 (PR-COM-0095, -0096, -0099; PR-ARM-0077; PR-DOM-0094; PR-CLO-0134, -0135). Prices whose locator or notes record a page-image reading kept the package's confidence (for example PR-ARM-0074, read on the page image). Package A's prices were all image-read. A spot check that confirms an OCR figure is not a page-image check, so the spot-checked nurse and passport prices stay `weakly-inferred`.
- **`reviewStatus`.** The 3 new equipment records are `unreviewed`. 26 existing records whose fields changed beyond citations, unresolved questions or representative examples were set from `reviewed` to `unreviewed`: EQ-TRN-0008, EQ-PER-0038, EQ-CLO-0048, EQ-DOM-0018, EQ-PER-0024, EQ-PER-0062, EQ-PRO-0001, EQ-CLO-0018, EQ-OCC-0001, EQ-MED-0038, EQ-MED-0007, EQ-MED-0008, EQ-EXP-0028, EQ-ARM-0003, EQ-ARM-0017, EQ-COM-0092, EQ-SEC-0062, EQ-TRN-0031, EQ-PER-0037, EQ-CLO-0050, EQ-PER-0041, EQ-PER-0018, EQ-EXP-0079, EQ-EXP-0030, EQ-COM-0091, EQ-PER-0060.
- **Package D's "old value" fields.** Six of D's structured edits (EQ-MED-0007 and -0008 introduction; EQ-EXP-0028, EQ-COM-0092 and EQ-SEC-0062 availability; EQ-PER-0037 availability basis) gave an old value that did not match the file exactly. Each was checked: the old values were abbreviated placeholders, and the replacement text is what D's README supports. Applied.
- **Package F's full replacements.** AV-DOM-0003 and AV-DOM-0014 were replaced in full with F's 1929-dated, `directly-documented` versions.
- **PR-COM-0053 and PR-TRN-0048** (the earlier inferred passport fee) were kept, with a note that the *World Almanac 1928* observations supersede them.
- **Not applied:** F's "Operators (city and state fees)" line (unverified OCR; see "For the owner"); F's Owasippe camp fee ($15 for two weeks), which no equipment record fits and which F did not propose as a price (recorded in UQ-245 only); B's "Chicago typewriter" caution as a register entry (absence in OCR is weak; it stays a dialogue caution under UQ-036); D's halazone note; E's two "considered and not proposed" items.
- **Character profiles.** Stale notes were updated where a package answered the gap they described: CP-003 (EQ-PER-0038 spectacles, EQ-PER-0041 walking stick), CP-008 (EQ-CLO-0018 police uniform) and CP-017 (EQ-PER-0062 travellers' cheques). No profile link was added or removed.
- **Kept as bracketing evidence:** PR-CER-0042, the de Laurence tarot *Key* at $3.50 "with cards" in the 1938-42 *Cumulative Book Index*. It shows the 1916-17 price unchanged; it raises a W013 (see section 6).

## 3. IDs assigned

New IDs follow the highest ID in each workstream file; sources first, then the other objects in the package's order.

| Package | Equipment | Sources | Prices | Availability | Relationships |
|---|---|---|---|---|---|
| A | EQ-DOM-0078 | SRC-CLO-040 to -048, SRC-COM-054, SRC-DOM-052 to -057, SRC-PER-030, -031, SRC-TRN-076 to -080 | PR-CLO-0121 to -0129, PR-COM-0088, PR-DOM-0080 to -0092, PR-EXP-0081 to -0084, PR-PER-0124 to -0128, PR-TRN-0111 to -0117 | AV-CLO-0012, AV-COM-0016, AV-DOM-0025, -0026, AV-PER-0012, -0013 | REL-DOM-0063, REL-TRN-0074 |
| B | — | SRC-CLO-049, SRC-ARM-038, -039, SRC-PRO-034, SRC-COM-055, SRC-DOM-058, -059 | PR-CLO-0130 to -0132, PR-SEC-0067, -0068, PR-ARM-0073, -0074, PR-OCC-0086, PR-COM-0089, -0090 | AV-PRO-0019, AV-ARM-0024, AV-DOM-0027 | REL-PRO-0040 |
| C | — | SRC-ARM-040 to -046, SRC-EDG-044, SRC-OCC-040, -041, SRC-ECO-050, SRC-MED-054 to -056, SRC-PER-032, SRC-DOM-060 | PR-ARM-0075, -0076, PR-COM-0091, -0092, PR-OCC-0087 to -0089 | AV-MED-0011 | — |
| D | EQ-TRN-0087 (Chicago Union Station), EQ-PER-0085 (Kleenex) | SRC-OCC-042, -043, SRC-MED-057 to -063, SRC-EXP-025, -026, SRC-ARM-047, -048, SRC-COM-056 to -059, SRC-SEC-066, SRC-TRN-081 to -083, SRC-PER-033, -034, SRC-CLO-050 | PR-OCC-0090 to -0092, PR-MED-0072 to -0074, PR-COM-0093, PR-PER-0129 | AV-MED-0012, AV-EXP-0015, AV-SEC-0020 | REL-PER-0057 |
| E | — | SRC-PER-035 to -040, SRC-EDG-045, -046, SRC-EXP-027, SRC-CER-057 to -063, SRC-COM-060 to -062, SRC-OCC-044, SRC-DOM-061, SRC-TRN-084, -085, SRC-ECO-051 | PR-PER-0130 to -0135, PR-EDG-0079 to -0082, PR-EXP-0085 to -0088, PR-PRO-0057, PR-CER-0041 to -0045, PR-COM-0094, PR-OCC-0093, PR-DOM-0093, PR-CLO-0133 | AV-PER-0014, AV-CER-0012, AV-COM-0017, AV-ECO-0001 | REL-PRO-0041 |
| F | — | SRC-COM-063 to -066, SRC-ECO-052, -053, SRC-DOM-062, SRC-EXP-028 to -033, SRC-PER-041 to -043, SRC-ARM-049, SRC-TRN-086 | PR-COM-0095 to -0099, PR-PER-0136, -0137, PR-TRN-0118, -0119, PR-ARM-0077, PR-DOM-0094, PR-CLO-0134, -0135 | AV-DOM-0028, -0029 (and AV-DOM-0003, -0014 replaced) | — |

EQ-DOM-0078 is A's neighbourhood picture house. The full provisional-to-real map is in the scratchpad `result.json`; every provisional ID in the package text that was carried into the registry or the registers was replaced, and no `-NEW-` ID remains in the records.

**Counts applied per package**

| Package | Sources added | Prices | Availability | Equipment | Relationships | Existing records or sources changed |
|---|---:|---:|---:|---:|---:|---:|
| A | 23 | 39 | 6 | 1 | 2 | 20 |
| B | 7 (+2 merged) | 10 | 3 | 0 | 1 | 5 |
| C | 16 | 7 | 1 | 0 | 0 | 8 |
| D | 24 | 8 | 3 | 2 | 1 | 15 |
| E | 24 | 24 | 4 | 0 | 1 | 15 |
| F | 18 (+2 merged) | 13 | 2 (+2 replaced) | 0 | 0 | 3 |
| **Total** | **112** | **101** | **19** | **3** | **5** | **66** |

With the four sources that took merged content, 70 existing records and sources were changed. 15 of the 101 prices are `wage` observations.

## 4. Registers

**Unresolved questions** ([unresolved-questions.md](../unresolved-questions.md)):

- Each of the 240 R1 questions has an "Update (EQT-09x)" line with the package's finding and real IDs. Its status line gives the new status where it rose, keeping the earlier status text; a package verdict never lowered a status.
- R1 outcomes by package:

  | Package | Answered | Partly answered | Narrowed | Open | Status rose |
  |---|---:|---:|---:|---:|---:|
  | A | 4 | 17 | 6 | 13 | 26 |
  | B | 2 | 17 | 12 | 11 | 22 |
  | C | 10 | 10 | 4 | 9 | 19 |
  | D | 7 | 6 | 2 | 29 | 14 |
  | E | 8 | 16 | 10 | 2 | 31 |
  | F | 5 | 21 | 7 | 12 | 27 |
  | **Total** | **36** | **87** | **41** | **76** | **139** |

- The 12 R4a questions (UQ-001, -023, -046, -079, -081, -085, -133, -135, -197, -210, -242, -276) carry a "Do not depend on this" line with the triage's wording.
- UQ-017 is answered: the overlaps are already handled (EQ-PER-0017 into EQ-OCC-0030, EQ-COM-0044 into EQ-PER-0049; the police-radio records differ in scope and are linked by REL-OCC-0048); duplicate sources with different access levels stay as W001 warnings. Appendix A of the anachronism register records it.
- UQ-086 is answered: EQ-CLO-0054 (white uniform dresses) already covers nurses' uniforms and REL-CLO-0016 links it to EQ-OCC-0010, so no second record was added.
- UQ-151 and UQ-193 carry the owner's defaults of 2026-12-06, which the register had not yet recorded.
- UQ-002 carries the *Saltis* date; UQ-186 and UQ-189 carry package B's new questions (the 1926 rule-book order; policewomen's revolvers), folded in rather than added as new entries.
- The priority 1 summary table (§23) is refreshed for UQ-001, -002, -004, -010, -018, -023, -115 and -190.

| Status (all 286 entries) | Before | After |
|---|---:|---:|
| answered | 8 | 46 |
| partly answered | 28 | 92 |
| open, narrowed | 8 | 44 |
| open | 242 | 104 |

**Anachronism register** ([anachronism-register.md](../anachronism-register.md)): 114 to 116 entries.

- New: ANA-115 liquor prescription books with duplicate stubs in 1927 (C; the stub book is from the order of 26 October 1928), filed under Medicine and science; ANA-116 maroon Illinois licence plates in a 1927 scene (F; low priority, may be dropped), filed under Transport.
- Corrected: ANA-014 (Kleenex on sale from 1924, from a Chicago maker, promoted for colds; tissues now `commercially-available`, `uncommon` as an everyday handkerchief); ANA-092 (Douglass National Bank receiver 21 May 1932; confidence `directly-documented`, no longer `contradicted`); ANA-052 (on show in Chicago from mid-July 1927; "first completely self-contained" kept as the advertiser's claim).
- Updated: ANA-001 (zip flies about 1936; Locktite pouch fastener), ANA-002 and ANA-058 (nylon 1939-40 from the trade press), ANA-021 (1927 Canadian carry permit), ANA-041 (Chicago handset charge from 4 April 1927), ANA-051 (stewardesses 1930; no New York-Chicago air passengers in 1927), ANA-053 (no change, comparator noted), ANA-078 (de Laurence prices).
- Appendix A: the UQ-017 decision. Appendix B: the *Saltis* date for ANA-024.

**Misconceptions register** ([misconceptions-register.md](../misconceptions-register.md)): 189 to 200 entries.

| New entry | From |
|---|---|
| MIS-190 Corrective glasses needed a doctor's prescription, or were hard to get | A, MIS-NEW-A |
| MIS-191 An "army store" sold war-surplus weapons and helmets | A, MIS-NEW-B (`strongly-inferred`) |
| MIS-192 Renting a car needed a driver's licence, a credit check or a large deposit | A, MIS-NEW-C |
| MIS-193 The city issued Chicago patrolmen their uniforms | B |
| MIS-194 Most Chicago murders were gangland shootings | C, C-MIS-1 |
| MIS-195 Chicago newsboys wore a city badge or licence | C, C-MIS-2 |
| MIS-196 Buying a hypodermic syringe needed a prescription | C, C-MIS-3 (`strongly-inferred`) |
| MIS-197 Small loans in 1927 Illinois were unregulated loan-sharking | C, C-MIS-4 |
| MIS-198 A private nurse at $6 a day was well paid | D, MIS-NEW-1 |
| MIS-199 Every glowing dial in 1927 was radium paint | E, MIS-NEW-1 |
| MIS-200 The Douglass National Bank failed with the Binga State Bank in 1930 | F, MIS-F-1 |

Updated: MIS-015 (flapper: the word predates the galoshes fad; snippet-level), MIS-018 (knife base rate), MIS-020 (Ronson $5), MIS-030 (no Illinois machine-gun statute in 1927, `strongly-inferred`), MIS-046 (DCM sales needed NRA membership at $2 a year), MIS-056 (repairers in Gas and Electricity, operators police), MIS-088 (F's radio candidate folded in: 63.2% of Chicago families in 1930), MIS-089 (no change), MIS-096 (Pyrex 1915), MIS-132 (1923 lake scale figures), MIS-149 (American Express 75c per $100), MIS-164 (neighbourhood Vitaphone houses from early 1927).

Each package's `register-candidates.md` now says where its candidates went.

## 5. Documents updated

- [protective-equipment/README.md](../protective-equipment/README.md) key finding 4, and the matching sentence in [executive-summary.md](../executive-summary.md) §3 (finding 10): body armour sold and possessed in 1926-27 Chicago; no claim about protection or modern safety.
- [historical-economics.md](../historical-economics.md) §2.10: Illinois women's and men's average weekly earnings, September 1926; the Chicago relief sample; Black women's earnings still open.
- [open-questions-triage/library-requests.md](../open-questions-triage/library-requests.md): REQ-CENSUS-1930-OCC added (UQ-211, -213, -214, -265; www2.census.gov rejects the container, although the EQT-090 probe had returned 200); REQ-DEFENDER narrowed (the 1927 national edition is readable at dangerouspress.org); REQ-HOMICIDE and REQ-HATHI-POSTAL no longer needed; REQ-HATHI-IL and REQ-CPD narrowed.
- [executive-summary.md](../executive-summary.md): headline counts, the confidence table and new §1.6.
- [research-status.md](../research-status.md), [research-queue.md](../research-queue.md) (EQB-009 section, EQT-090 to EQT-097) and [research-log.md](../research-log.md).

**Research cautions from the packages**, recorded here for later passes:

- Tribune OCR misreads digits in bold display type (A: 25c read as 23c; $1,875 as $1,873). Check prices on the page image.
- archive.org identifiers `per_chicago-daily-tribune_1926-12-0x_92_*` are 1933 issues filed under December 1926 dates; volume 92 gives them away (1926 is volume 85). Items from them must not be used as 1926 evidence (B).
- "Moorish" cosmetic advertisements in the 1927 *Defender* are E. Lechler (New York) products, unrelated to the Moorish Science Temple (B).
- The *Defender*'s machine text at dangerouspress.org is garbled in places; check negations on the page image (B).
- The Council *Journal*'s "authority for purchases" tables give city unit prices for police items (B).

## 6. Final counts and validation

| | Before | After |
|---|---:|---:|
| Equipment records | 980 (961 active) | 983 (964 active) |
| Sources | 660 | 772 |
| Price observations | 1,062 (53 `wage`) | 1,163 (68 `wage`) |
| Availability observations | 204 | 223 |
| Relationships | 816 | 821 |
| Character profiles | 28 | 28 |
| Anachronisms | 114 | 116 |
| Misconceptions | 189 | 200 |
| Unresolved questions | 286 | 286 |

Equipment confidence after EQT-097: 470 `directly-documented`, 221 `independently-corroborated`, 215 `strongly-inferred`, 57 `weakly-inferred`, 20 `unverified`. Prices: 1,044 `directly-documented`, 4 `independently-corroborated`, 67 `strongly-inferred`, 48 `weakly-inferred`. Record status: 920 `reviewed`, 33 `reviewed-with-findings`, 30 `unreviewed`.

Validation (`aevor-equipment validate --root /home/user/aevor`): **15 workstream files, 0 errors, 40 warnings.** The baseline at HEAD was 0 errors and 39 warnings (W001, W005, W013). The one new warning:

- **W013 on PR-CER-0042**, dated far from 1927: the de Laurence *Illustrated Key to the Tarot* at $3.50 "with cards" in the 1938-42 *Cumulative Book Index*. It is kept on purpose as bracketing evidence with the 1916-17 listing at the same price (PR-CER-0041), and is `weakly-inferred` (OCR).

`build` regenerated the consolidated files and [registry-summary.md](../registry/registry-summary.md); `build --check` exits 0.

## 7. Open

- 29 new prices await a page-image check before they can be `directly-documented` (section 2).
- 30 equipment records are `unreviewed` (3 new, 26 changed, EQ-DOM-0077).
- 76 R1 questions are still open after their package, with next steps in each package README; R2 and R3 routes are in the library requests.
- The research-queue ID collision with the legacy rows EQT-090 to EQT-094.
- The 1925 act's date in force (*Saltis* 3 July against *Sheldon* 1 July) and F's "Operators" line need the session laws or a page image.
