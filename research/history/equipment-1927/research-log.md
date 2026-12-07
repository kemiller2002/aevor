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

## 2026-12-04 — EQB-004 synthesis, reviews and fixes

- EQT-030: twenty character possession profiles CP-001–020 with 620 possessions, 599 linked to registry records. Recurring cast are linked as historical context only, with no canon change. RC-03 has no matching profile, because there is no musician profile (gap).
- EQT-032: shared registers merged. 84 anachronisms, 120 misconceptions, 182 unresolved questions (14 priority 1).
- EQT-033 and EQT-035: game-design synthesis and visual brief index. Conflicts with approved design documents were resolved in favour of the approved documents. Owner decisions OD-GDI-01–10 were added.
- EQT-040 and EQT-041 independent reviews. Neither found critical findings. Both found the same two systemic errors: the Montgomery Ward scans are Baltimore house editions, not Chicago ones, and the wage yardsticks were inconsistent. Both were resolved in the fix passes. All records whose Chicago availability rested only on mail-order evidence were downgraded from documented to inferred, and catalogue-only `ubiquitous` ratings were lowered to `common`. Labor-time comparisons now use the reference rates in `historical-economics.md` §4.1.
- Merges (methodology §11). The merged record keeps its ID and points at the survivor through `mergedInto` (validator E014/W014):
  - EQ-COM-0044 → EQ-PER-0049 (ballpoint; 1938 patent, October 1945 US retail)
  - EQ-COM-0070 → EQ-TRN-0049 (passport)
  - EQ-OCC-0028 → EQ-SEC-0038 (check writer)
  - EQ-OCC-0003 → EQ-SEC-0035 (police star)
  - EQ-PER-0017 → EQ-OCC-0030 (railroad watch)
  - EQ-CLO-0038 → EQ-PER-0018 and EQ-CLO-0039 → EQ-PER-0019 (wristwatches)
  - EQ-CLO-0041 → EQ-PER-0038 (spectacles)
  REL-SEC-0026 and REL-SEC-0038 were removed because they linked only pairs that are now merged. Character profiles were repointed to the survivors.
- Kept separate and linked: police radio (EQ-COM-0034 narrowed, EQ-OCC-0045), dry cells (EQ-COM-0023 radio, bell and telephone batteries; EQ-EXP-0038 flashlight cells and bulbs), physician (EQ-OCC-0009, EQ-MED-0001), razor, ice pick.
- Conflicts reconciled:
  - EQ-SEC-0037: the Illinois concealed-carry licence was repealed with the 1919 act by the 1925 act, so the record is now `contradicted` for 1927.
  - Driver licensing: Chicago licensed drivers for hire, a state chauffeur's licence covered paid drivers, and the state licensed all drivers only from 1939. Whom the 1899 ordinance covered stays open (UQ-003).
- Decision: EQ-COM-0072 (Chicago operator's licence) stays in `communications` (identity documents) for now. Moving it to `transportation` would change its identifier, and the gain is small. Revisit when the 1922 Municipal Code is read.
- Built the consolidated registry: 660 equipment records (8 merged), 426 sources, 581 price observations, 20 profiles. The validator reports 0 errors and 33 warnings (W001 shared URLs by design, W005 COM sources without a URL, W013 pre-1915 prices kept as comparative evidence).

## 2026-12-04 — EQB-006 gap research

- The owner asked for the research gaps in the executive summary (section 8) to be filled. Five tasks ran in parallel: EQT-050 (1922 Chicago Municipal Code), EQT-051 (police records), EQT-052 (race and access), EQT-053 (missing wages) and EQT-054 (CP-021–024).
- Ownership: the research agents wrote only in their own directories and listed registry changes as proposals. A single integrator (EQT-055) then applied them, so no two agents edited the same registry file.
- Access limits: HathiTrust page text and Google Books were blocked from the cloud environment. The 1922 code itself was not read; it was reconstructed from Moss's 1923 police manual, which cites code section numbers, cross-checked against court opinions and Council journals. Chicago Police annual reports for the 1920s were not found online; the City Council proceedings substituted for them.
- Integration (EQT-055): 112 proposals. 92 applied, 17 applied with weaker claims, 3 rejected. This added 17 equipment records, 32 sources and 13 relationships, and changed 54 records and 7 profiles. See reviews/integration-log.md. No records were merged.
- Coordinator correction: occupational-equipment/README.md no longer says that RC-03 belonged to Local 208. The bible assigns RC-03 no union, so the line now states setting context only.
- Shared registers updated (EQT-032b): 13 anachronisms, 26 misconceptions and 33 questions added, and question statuses changed.
- Review EQT-056 (8bf7c8e): 0 critical, 3 major and 11 minor findings across 59 spot checks. All were resolved (c22a4c9 and the following commit). The review was wrong in three places (R3-04, R3-06, R3-09); the resolution records each error against the source. The executive summary and dependency guide were recomputed against the current registry.
- Coordinator correction: REL-OCC-0054 changed from `alternative-to` to `commonly-carried-with`. A paid driver for hire fell under both the state chauffeur's licence and the city for-hire licence. That both were carried is still an inference.

## 2026-12-05 — Owner decisions

- The owner reviewed the decision list in executive-summary.md §7 and instructed: "Do what you recommend on them." Every open question (OD-EQ-01 to -19, OD-GDI-01 to -10, and the unnumbered items: narcotics, violence, sacramental wine, race-and-access context, police implications, the R3-06 schema question) was decided on the coordinator's recommendation. The record is [owner-decisions.md](owner-decisions.md).
- Documents created or changed in commit 6366542: `owner-decisions.md`; `design/campaign-first-play.md` (OD-EQ-19); `design/equipment-and-possessions.md` (mechanics, content and naming direction); `design/cosmology/supernatural-equipment-direction.md` (OD-EQ-01 to -03); ART-ORIG-017 in `docs/website/original-artwork-policy.md`; invented gunmaker names in `docs/art/in-world-names.md`; rulings for RC-01, RC-02 and RC-04 in `docs/art/recurring-character-bible.md`; an optional `practicalAccess` field on availability observations in `registry/equipment.schema.json`, used by AV-TRN-0016 and AV-TRN-0017, with a registry test.
- The same day the owner changed the art ruling on real products (commit 3c6d962, ART-ORIG-018): art may depict and name real firearms, vehicles and similar products, with no logos, badges, emblems or advertisements. The invented gunmaker names became optional.
- Main rulings: circumstance before item; sheet for signature possessions, credentials and obligations, a campaign ledger for possessions that gain history, routine kit with the GM; money as means plus obligations, with the NICB unskilled male wage ($24.13 a week, 49¢ an hour) as the labor-time reference and the Illinois male factory average ($31.12) alongside; occupational kit assumed, *Prepared Focus* for items outside it; conditions and feasibility only, no clocks; period law as setting, with the Chicago city line for knives and pistols; no default police blackjack; paid fortune-telling lawful in Chicago; discrimination as documented setting, never a penalty; personal devotional objects allowed in art, ritual and sacred objects not; RC-01 unmarried, a citizen, call sign never shown in full; RC-02 a strap wristwatch.
- EQT-057 propagated the rulings through this directory: research-status.md (decided table), executive-summary.md §4 to §7 and §9, the game design report and workstream files (campaign-first citations, adopted direction), the visual reference briefs (firearm and car notes resolved under ART-ORIG-018; devotional, real-culture and RC prop notes), supernatural-proposals/README.md, historical-economics.md §4.1, availability-methodology.md (`practicalAccess`), and the communications, municipal-code, police-records, race-and-access and character-profiles dossiers. No registry JSON or schema was changed by EQT-057.
- Still open: the state-level fortune-telling position (UQ-148), a research question. Points the rulings do not cover are noted where they arise: where institutional contacts are recorded (OD-GDI-03), disability equipment (OD-GDI-09), and household religious pictures, which are displayed rather than worn or carried.
- Follow-up rulings (owner, "Yes to all"):
  - knives count as products under ART-ORIG-018;
  - devotional pictures displayed at home are allowed in art;
  - institutional contacts go in the campaign ledger;
  - disability and mobility equipment are possessions, shown respectfully and never as a penalty;
  - RC-04 may own a pocket compass or pocket transit.
  Recorded in `owner-decisions.md`, ART-ORIG-018, `design/equipment-and-possessions.md` and the character bible.
- Scene sign-offs (owner, 2026-12-05): every brief scene that was waiting under ART-ORIG-016 and -017 is signed off as briefed. Scope and conditions are in `owner-decisions.md`.

## 2026-12-05 — EQB-007 integration (EQT-066)

- One integrator merged the six EQB-007 workstream additions. No new web research. Full record: [reviews/EQT-066-integration.md](reviews/EQT-066-integration.md).
- Cross-workstream duplicates: 11 records merged (`mergedInto` set, evidence and references moved to the survivor), following the EQT-040 precedent. Most were occupational-equipment records that duplicated personal-possessions or communications records written in parallel (band instruments, drums, music stands, recording studio, seaman's certificate, Sanborn atlases, lunch kit). Related but distinct records were kept and linked with 5 new relationships.
- Seaman's certificate (EQ-COM-0094): description corrected from the 1915 Seamen's Act text already in the registry. The 18-month service rule applies to the Great Lakes rating, not the ocean rating (3 years).
- Lunch kit (EQ-PER-0063): the two readings of the same catalogue price conflict ($1.78 from the page image, $1.58 from OCR). The page-image reading is kept; the OCR price is marked `contradicted`. Needs a recheck.
- 8 text-target relationships now point at records; others stay as text, with reasons in the review.
- 32 character-profile possessions linked to records (CP-001, -004, -005, -007, -008, -009, -012, -013, -014, -017, -019 to -024), with partial-match caveats kept.
- Hunting licence facts from Farmers' Bulletin 1550 were not added to EQ-ARM-0051: the bulletin is not a registry source. It stays a lead in UQ-208.
- Shared registers: ANA-098 to ANA-108, MIS-147 to MIS-172 and UQ-217 to UQ-253 added (new section 20 in unresolved-questions.md); several existing entries updated. The candidate files are marked as merged.
- Build: the consolidated registry files had not been rebuilt since EQB-006 and are now current. Validator: 0 errors, 38 warnings. The five new warnings are W013 prices dated before 1915, each with a note explaining why it is kept.


## 2026-12-05 — EQB-007 review and resolution (EQT-067)

- An independent review of batch EQB-007 and its integration found 0 blockers, 11 should-fix findings (R4-01 to R4-11) and 13 notes (R4-12 to R4-24). Full record and per-finding outcomes: [reviews/EQT-067-review.md](reviews/EQT-067-review.md) §6.
- Each finding was rechecked against its source before any change: page images on archive.org (V.L.&A. 1926, Ward 1927 Baltimore, Sears 1926-27, *Occult Digest* November 1927, Owasippe booklet), OCR (Moss; Council vol. 103), and loc.gov full text (*Indianapolis Times*, 1928).
- **Knife law.** EQ-EDG-0039 and -0054 now follow OD-GDI-07: Chicago's s. 1248 made concealed carry of any knife an offence in itself, with the state intent test on top.
- **Tear gas.** EQ-ARM-0061 now documents Chicago police holdings (squad cars, 1926; SRC-OCC-027 p. 4550). UQ-229 was narrowed and its police part folded into UQ-005.
- **Prices corrected from page images:**
  - the V.L.&A. skinning knife ($15.00, not $5.00);
  - the V.L.&A. 12-gauge shell cases ($19.36-$24.70, moved to the shells record; the review's "correct" was itself wrong, an OCR $22.38 for $22.18);
  - the Ward lunch kit ($1.78; the $1.58 belonged to the laundry case, so PR-PER-0089 was removed and the conflict closed);
  - Eckel's trumpets and luminous paint (Indiana mail order, not a Chicago dealer);
  - the Sears letter opener knife.
- **Confidence and access.** Eight OCR-only sources were lowered to `excerpt-read`, and SRC-EXP-024 became `pages-read` for p. 15 only. The five SEC records carried forward from the 1923 code were lowered to `strongly-inferred`.
- **Registers:** ANA-098 was narrowed to what its source says, MIS-172 was narrowed, and MIS-150 was extended.
- **Other changes:** REL-COM-0090 and the duplicate PR-OCC-0061 were removed, and four relationships and one availability observation were added.
- **Left open:** a merge or boundary decision for the axe and hatchet records (R4-14); about 80 V.L.&A. prices still OCR-only (R4-15); and a salary `priceType`, which is a schema question (R4-23, not applied).
- Validator: 0 errors, 38 warnings (unchanged set). `build` and `build --check` are clean. Not committed.

## 2026-12-05 — Summary documents refreshed after EQB-007

- The summary documents still gave pre-batch counts. Every figure was recounted with Python from `registry/records/*.json` and the three register files at commit `bc027fa`, after EQT-066, EQT-067 and the coordinator's follow-up, and checked against `registry/registry-summary.md`. No registry JSON, register or review file was changed.
- Counting convention kept from the earlier summaries and the registry summary: equipment totals include merged records, with the active number beside them. Now: 940 equipment records (921 active, 19 merged), 545 sources, 865 price observations, 193 availability observations, 764 relationships, 24 profiles with 806 possessions (802 linked). Registers: 108 anachronisms, 172 misconceptions, 253 unresolved questions (16 priority 1, unchanged). Active records with no relationship: 167 (224 before EQB-007).
- EQB-007 added 263 equipment records (11 merged as duplicates, so 252 active), 59 sources, 275 price observations, 34 availability observations and 333 relationships.
- `executive-summary.md`: all counts; new §1.2 on EQB-007 (coverage and unsourced gaps by workstream, the EQT-066 integration and the EQT-067 review and fixes); EQT-067 added to the review sections; five quick anachronism checks from ANA-099, -100, -102, -103 and -107; new §8.2 on gaps EQB-007 could not source (next batches renumbered §8.3). §7 (owner decisions) unchanged; its mention of `practicalAccess` names only the two transport observations, while four now use the field (§2 lists them).
- `research-status.md`: EQB-007 row and a paragraph of totals. `equipment-relationships/README.md`: all counts and tables, changed chains, and a new §3.9 on EQB-007 paper trails, services and kits. Workstream README header counts (twelve dossiers) and the `character-profiles/README.md` possession counts and unregistered list updated.
- `build --check` exit 0 after the edits. Not committed.

## 2026-12-05 — Wage price observations (EQT-068)

- The owner added `priceType: "wage"` to the registry schema ("Change the format and add it. Go back through the records and add what you can."; [owner-decisions.md](owner-decisions.md), Registry schema). This resolves review EQT-067 R4-23.
- **PR-COM-0071** (City of Chicago Addressograph operators, $1,740-$2,480) is now `wage`, with corrected locators: Bureau of Water about p. 5274 and Comptroller about p. 5183 of the ordinance passed 19 January 1927. The earlier "about p. 5446" is the 9 February 1927 tax levy's restatement. The Department of Health's two $1,500 posts are now PR-COM-0072.
- **42 new wage observations**, each attached to the equipment record whose operator, maintainer or supplier was paid: communications 6 (PR-COM-0072 to -0077), domestic and institutional 8 (PR-DOM-0047 to -0054), occupational equipment 15 (PR-OCC-0064 to -0078), security and investigation 2 (PR-SEC-0035, -0036), transportation 9 (PR-TRN-0080 to -0088), medical and scientific 1 (PR-MED-0055), clothing 1 (PR-CLO-0094). The registry now holds 907 price observations, 43 of them `wage`.
- **Sources, all already registered; no new sources:** the 1927 appropriation ordinance (SRC-ECO-007; Council Journal vol. 103 OCR, pp. 5171-5306, with the Mayor's veto of 26 January checked for changed posts), BLS Bulletin 457 (SRC-ECO-001; FRASER PDF text, printed page = PDF page minus 4), the *Monthly Labor Review* for November 1926 (SRC-ECO-028, pp. 94-95, PDF text), *Household Employment in Chicago* (SRC-CHP-004, pp. 39-40, archive.org reprint) and *The Negro in Chicago* (SRC-DOM-005, pp. 369-370 and 390-391, archive.org OCR). Locators were extended on SRC-ECO-001 and SRC-DOM-005 and the summary of SRC-ECO-007.
- Most figures are OCR readings and their notes say so; page numbers in the ordinance are approximate. The 1920 (Urban League, Pullman) and 1930 (household employment) figures are recorded with their own dates as comparators, not as 1927 rates.
- **Not attached:** taxicab drivers', commercial projectionists', Illinois Bell operators', private chauffeurs' and private night watchmen's pay (not found); patrolmen's pay was not repeated on the squad car or patrol wagon; the Pullman porter's $72.50 for 1926 rests only on Wikipedia (EQ-OCC-0034) and was not used.
- `historical-economics.md` §2.12 explains where wage observations live and how they relate to the reference wage. Executive summary, research status, research queue (EQT-068 under EQB-007), workstream README counts and `reviews/EQT-067-review.md` §6 updated.
- Validator: 0 errors, 38 warnings (unchanged set; no W013 from the new observations). `build` and `build --check` clean. Not committed.

## 2026-12-05 — Professional fees checked and integrated (EQT-069, EQT-070)

- EQT-069 researched what Chicagoans paid detective agencies, lawyers and doctors around 1927 and left its results in `professional-fees/` (dossier, sources, proposed registry changes, register candidates) without editing the registry.
- EQT-070 checked it against the sources before applying it. All 25 proposed prices were traced: the CAP opinions were re-read in the static.case.law case files; the 1920 bar schedule on its page images (leaves n94, n98-n102); the dispensary, Presbyterian, Fifield, NICB, medical-journal, banking-journal, *Daily Worker*, Train, Interchurch, Crime Survey and appropriation-ordinance figures in the archive.org OCR. None was dropped. Corrections: the store-detective rate dated to the 1920 arrest instead of the 1907 contract (avoids a misleading 1907 date; note says why); the felony fee placed in Cook County, because the schedule's foreword says the third-class column is the Cook average; the Greenberg costs dated 8 January 1920; the agreed divorce dated 1924, not July; the divorce-award range dated 1926, its latest ordinary order; the special-nurse rate attributed to the American Hospital and qualified (most Chicago hospitals listed $7 a duty); medical court-record dates to the injury month; and unverified page numbers replaced by leaf locators. The Fall River source is the Bureau of Applied Economics compilation, not an NICB volume; Fifield's "2nd ed." and Presbyterian's 1928 cost figure were not confirmed and were removed; the Crime Survey's bond court opening is at pp. 410-411, not 407-409; Harrison Street had "at least half a dozen" regulars, not "about seven"; the CCMC phrase "largely a thing of the past" was not found, and MIS-176 quotes what was read.
- Registry: SRC-SEC-038 to -047, SRC-MED-043 to -051; EQ-SEC-0069, EQ-SEC-0070, EQ-MED-0079 to -0081; PR-SEC-0037 to -0051, PR-MED-0056 to -0066 (one hospital ambulance fee added beyond the proposal); REL-SEC-0070 to -0074, REL-MED-0068 to -0073. EQ-SEC-0036, EQ-SEC-0063, EQ-MED-0025 and EQ-OCC-0010 extended as proposed, after checking.
- Registers: ANA-109; MIS-173 to MIS-176; UQ-254 to UQ-261 in a new section 21 (priority 1 summary now section 22); updates to ANA-034, MIS-055, MIS-139, UQ-104, UQ-175, UQ-176, UQ-205 and UQ-241.
- `historical-economics.md` §2.11.6 rewritten for agency charges, new §2.13 on professional fees; executive summary (§1.3 and counts), research status and queue updated. Details: [reviews/EQT-070-integration.md](reviews/EQT-070-integration.md).
- Validator: 0 errors, 39 warnings (one new, W013 on PR-SEC-0040, justified in its note). `build` and `build --check` clean. Not committed.

## 2026-12-06 — EQB-008 integrated (EQT-086)

- Six research folders, none of which had edited the registry, were checked against their sources and applied: EQT-080 `professional-fees/eqb008/`, EQT-081 `verification-eqb008/`, EQT-082 `character-profiles/eqb008/`, EQT-083 `thin-areas-eqb008/`, EQT-084 `luxury-goods/personal/`, EQT-085 `luxury-goods/lifestyle/`.
- Spot checks were made on page images (archive.org hOCR to locate the line, then a crop of the image) and in the full case opinions. Corrections before applying:
  - the 1400 Lake Shore Drive top equity is $18,700, not $18,760;
  - 25 EQT-084 *Tribune* identifiers had a doubled year;
  - the used-Lincoln seller, Triangle Automobile Company, is now named;
  - *Weinstein v. Lotsoff* is noted as reversed and remanded.
- Registry: 34 equipment records, 93 sources, 127 price observations (7 `wage`), 11 availability observations, 48 relationships and CP-025 to CP-028.
  - One source merge: the 13 March 1927 *Tribune*, SRC-DOM-042. No equipment merges.
  - Nine V.L.&A. corrections from page images.
  - The detective-licensing date changed from 1937 to the act of 26 June 1933 everywhere.
  - EQ-SEC-0037 is no longer `contradicted`.
  - The fortune-telling evidence is on seven CER records.
- Registers:
  - ANA-110 to ANA-114;
  - MIS-177 to MIS-189;
  - UQ-262 to UQ-286 in a new §22, with the priority 1 summary now §23;
  - UQ-002, UQ-003, UQ-088, UQ-148 and UQ-254 answered or answered in substance.
- Owner documents were not edited. Flags for the owner are in the integration review and in executive summary §7:
  - fortune telling against OD-GDI-07 and OD-EQ-15;
  - knives against OD-GDI-07;
  - blackjacks against OD-EQ-13;
  - the 1925 act's date in force;
  - the E010 schema gap.
- Documents updated:
  - executive summary (new §1.4 and all counts);
  - research status and queue;
  - historical-economics §2.14;
  - the dependency guide and character-profiles README;
  - the workstream README counts;
  - the survival README prices;
  - an EQT-067 erratum.
- Details: [reviews/EQT-086-integration.md](reviews/EQT-086-integration.md).
- Validator: 0 errors, 39 warnings (unchanged set). `build` and `build --check` are clean. Not committed.

## 2026-12-06 — Record-level review resolved (EQT-087, EQT-088)

- EQT-087: three independent reviewers covered all 979 equipment records (A: firearms, edged weapons, protective, security, occult; B: clothing, personal possessions, domestic, economics, profiles; C: communications, transportation, occupational, medical, survival). 56 should-fix findings, 29 notes, no blockers.
- EQT-088 checked each should-fix finding against its source where it turned on one (archive.org page images and OCR, static.case.law, the Buchanan library PDF) and resolved it. Outcomes are in a "Resolution" section of each report:
  - A: 20 should-fix fixed; notes 21-24 and 26-28 applied or closed with reasons; R5-A-29 left open for EQ-PRO-0015/-0016 only.
  - B: 19 should-fix fixed (R5-B-08 partly: AV-CLO-0005 left open, the December Berrien County Record issues could not be reached); R5-B-17's reviewer claim was wrong (the Parker advertisement is in the 1 April issue, leaf n17); R5-B-26 and R5-B-29 left open.
  - C: 17 should-fix fixed, except PR-TRN-0029 (R5-C-13, page not found) and EQ-MED-0050's introduction date (a sourced date, kept); R5-C-20 (PR-OCC-0072) and part of R5-C-22 left open.
- Owner rulings of 2026-12-06 carried into the occult records, the knife and blackjack records, UQ-001, UQ-148, MIS-178, the game-design register, the municipal-code study, research status and executive summary §7. owner-decisions.md and the design document were not edited.
- Registry: +1 equipment record (EQ-DOM-0077, household sewing machine), +3 sources, +5 and -3 prices, -10 and +2 relationships. Totals: 980 equipment records, 660 sources, 1,062 prices, 204 availability observations, 816 relationships.
- `reviewStatus` set on every record: 946 `reviewed`, 33 `reviewed-with-findings`, 1 `unreviewed` (EQ-DOM-0077). Eleven records that lacked the field now have it.
- Validator: 0 errors, 39 warnings (unchanged set). `build` and `build --check` are clean. Not committed.

## 2026-12-06 — Open questions triaged and worked (EQT-090 to EQT-097, batch EQB-009)

- EQT-090 routed every non-answered entry of the unresolved-questions register: 240 R1 (online from the container), R2 and R3 library requests for the owner, 12 R4a (accept as unknown) and R4b defaults. The owner recorded defaults for UQ-151 and UQ-193 the same day.
- EQT-091 to EQT-096 worked the 240 R1 questions in six packages (A Tribune advertisements, B Tribune and Defender news, C law and official statistics, D trade and professional journals, E catalogues and trade serials, F statistics and surveys), each writing only in `open-questions-triage/answers/<package>/`.
- EQT-097 integrated them ([reviews/EQT-097-integration.md](reviews/EQT-097-integration.md)): at least three key claims per package checked against the sources (22 checks, none failed); 3 equipment records, 112 sources, 101 prices, 19 availability observations and 5 relationships added with real IDs; 4 proposed sources folded into existing sources with the same URL (no new W001); 2 availability observations replaced; 70 existing records and sources changed. 29 new prices read from OCR text only were entered as `weakly-inferred`. 26 changed records and the 3 new ones are `unreviewed`.
- Registers: every R1 question carries an "Update (EQT-09x)" line and its status where it rose (36 answered, 87 partly answered, 41 narrowed, 76 open); 12 R4a "do not depend on this" lines; UQ-017 and UQ-086 settled; ANA-115, ANA-116, MIS-190 to MIS-200 added; ANA-014 (Kleenex from 1924), ANA-092 (Douglass receiver 21 May 1932) and ANA-052 (GE in Chicago from mid-July 1927) corrected.
- Documents: protective-equipment README (body armour sold, not "mostly legend"; no claim about protection), historical-economics.md §2.10 (Illinois women's wages), library-requests.md (REQ-CENSUS-1930-OCC added; REQ-DEFENDER narrowed; REQ-HOMICIDE and REQ-HATHI-POSTAL no longer needed), executive summary §1.6, research status, research queue (EQB-009 section; ID collision with legacy rows EQT-090 to EQT-094 noted).
- Totals: 983 equipment records, 772 sources, 1,163 prices, 223 availability observations, 821 relationships; registers 116 anachronisms, 200 misconceptions, 286 unresolved questions.
- Validator: 0 errors, 40 warnings (the new one is a justified W013 on PR-CER-0042). `build` and `build --check` are clean. Not committed.
