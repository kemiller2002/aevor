# EQT-087 (group C) — Record-level review of communications, transportation, occupational equipment, medical and scientific, and survival and expedition

**Status:** review complete; findings open for the integrator. No registry, register or dossier file was edited by this review. Nothing was committed.
**Reviewer:** independent review agent, EQT-087 group C
**Date:** 2026-12-06
**Scope:** every record in `registry/records/communications.json`, `transportation.json`, `occupational-equipment.json`, `medical-and-scientific.json` and `survival-and-expedition.json`: 425 equipment, 431 price observations, 68 availability observations, 413 relationships, 244 sources. Checked against `research-methodology.md` §7, `availability-methodology.md`, `equipment-taxonomy.md`, `registry/equipment.schema.json`, `owner-decisions.md`, `design/equipment-and-possessions.md`, `docs/website/original-artwork-policy.md` (ART-ORIG-015..018), and the precedents in EQT-056, EQT-067 and EQT-086.

## Method

- **Pass 1 (every record).** Scripts in the reviewer's scratchpad (`eqt087/C/`: `load.py`, `checks.py`, `dups.py`, `av.py`, `dump.py`) checked every record for: Chicago "documented" without a Chicago source; low confidence with Chicago documented; pre-1926-only citations on directly-documented or independently-corroborated records; independently-corroborated on non-independent sources; OCR notes on pages-read or full-text-read sources; price date, priceType against seller and notes, observationType against confidence; prices and relationships on merged records; duplicate relationships; sources without URL; canonical-name near-duplicates across all fifteen files. Every record was then read in a per-record dump (description, basis, citations with locators, prices, availability observations and relationships together), and the flags were judged by hand.
- **Validator:** not run. `aevor-equipment validate` needs `dotnet`, which is not installed in this container.
- **Pass 2 (sources opened).** 125 records were source-checked: their cited source was opened and the claim compared with it. Page images were viewed unless marked OCR.
  - Smith v. Illinois Bell, transcript of record (SRC-COM-047), https://archive.org/details/micro_IA40386007_0431: page images n1262, n1263, n1266, n1267 (printed pp. 64-69). The hOCR page index of this item is 50 leaves ahead of the image leaf.
  - Montgomery Ward Catalogue 106, Baltimore edition (SRC-COM-001, SRC-OCC-001, SRC-EXP-001, SRC-TRN-028), https://archive.org/details/montgomery-ward-catalogue-106-1927: page images n267 (p. 266), n335 (p. 334), n421 (p. 418), n452 (p. 449), n454 (p. 451), n512 (p. 499). Image leaf equals the OCR page index in this item.
  - Chicago City Council Proceedings vol. 103 (SRC-OCC-027, SRC-ECO-007), https://archive.org/details/proceedingsofcit103chic (OCR): police cars and patrols, teletype maintenance, the mayor's message of 3 Nov 1926 on the fire department, the 1927 appropriation ordinance.
  - Chicago City Council Proceedings vol. 104 (SRC-SEC-036), https://archive.org/details/proceedingsofcit104chic (OCR): police and fire vehicle purchases, May and Dec 1927.
  - BLS Bulletin 457, Union Scales of Wages and Hours of Labor, May 15, 1927 (SRC-ECO-001, SRC-OCC-006), https://fraser.stlouisfed.org/files/docs/publications/bls/bls_0457_1928.pdf (PDF text layer).
  - Saturday Evening Post, 22 Jan 1927 (SRC-COM-053), page image n98.
  - Chicago Tribune 27 Mar 1927 n60, 28 Oct 1927 n18, 6 Nov 1927 n185 (SRC-TRN-072, -064, -073), OCR; Christian Science Monitor 11 Feb 1927 n11 (SRC-TRN-070), OCR.
  - Von Lengerke & Antoine 1926 (SRC-EXP-003), https://archive.org/details/von-lengerke-antoine-sporting-goods-1926: page image n50 (p. 98).
  - Boys' Life, June 1927 (SRC-EXP-023), https://archive.org/details/sim_boys-life_1927-06_17_6: OCR leaves n33, n34, n39.
  - Owasippe 1927 booklet (SRC-EXP-024), OCR leaves n14-n15.
  - Fifield, American Physicians and Surgeons, 1931 (SRC-MED-046), OCR leaves n1571-n1574.
  - Rush Central Free Dispensary report 1929 (SRC-MED-043), OCR leaves n25, n26, n30.
  - Fitzgerald v. Davis, 237 Ill. App. 488 (SRC-MED-049), https://static.case.law/ill-app/237/cases/0488-01.json.
  - Illinois Motor Vehicle Laws 1919 (SRC-TRN-048), https://archive.org/details/illinoismotorveh00unse (OCR).
  - Talking Machine World vol. 23 (SRC-COM-041), OCR leaves n153, n328.
  - Keuffel & Esser 1921 (SRC-MED-002), https://archive.org/details/1921-ke-catalogue (OCR leaf n394 and title page; the price list was not checked).
- **Not opened or not reachable.** Nothing that relies only on these is counted as source-checked: HathiTrust and Google Books (blocked); Central Scientific 1922 (SRC-MED-001; no searchable text on archive.org); the other K&E copy (SRC-MED-003) and its price list; the Betz 1916 and 1924 surgical catalogues (SRC-MED-009, -010); Ward Portland edition (SRC-EXP-022) and Ward 105 (SRC-EXP-002); Kephart (SRC-EXP-004); Rush 1925-26 report (SRC-MED-044); the search-snippet sources SRC-COM-016, -018 to -020, -023 to -025 (no URL); the repository research passes (secondary by nature); Literary Digest; weather.gov; the patents.

## 1. Verdicts by area

| Area | Verdict |
|---|---|
| Source fidelity (prices) | Sound. 81 prices compared with the source: all amounts correct; 1 mislabelled item (R5-C-01), 4 wrong page locators (R5-C-12), 2 itemAsListed details (R5-C-20). |
| Source fidelity (records) | Mostly sound. 4 records have bases or descriptions made stale by evidence already in the registry (R5-C-06, R5-C-07); unattributed secondary figures in 5 records (R5-C-15, R5-C-23). |
| Introduction dates | Systemic should-fix: 62 records give the evidence date as the introduction date (R5-C-02). |
| Confidence | Should-fix: pre-1926 evidence at DD/IC (R5-C-03), repository passes as evidence (R5-C-04), non-independent IC (R5-C-08), garbled OCR at DD (R5-C-11). |
| Chicago availability | 6 records "documented" without Chicago evidence (R5-C-05); 2 with weakly-inferred confidence (R5-C-15). Ward and Sears are treated as national evidence throughout, correctly. |
| Access levels | 5 OCR-only sources at pages-read (R5-C-10); 3 full-text-read that are page reads (R5-C-22). |
| Classification | BSA inconsistency (R5-C-09); wider R4-16 pattern (R5-C-18). |
| Prices: type, unit, date | Mostly consistent; one Ward price typed retail (R5-C-16); fares and city purchases typed inconsistently (R5-C-19); 11 prices without locator (R5-C-13). |
| Relationships | Direction and types correct in the sample read; 6 duplicates (R5-C-21); 1 to a merged record (R5-C-14). |
| Taxonomy and duplicates | Subcategories fit. Three cross-file near-duplicates without a link (R5-C-24). |
| Safety and policy | No finding. No operational weapon, construction, concealment, evasion or dangerous-substance detail. EQ-TRN-0054 quotes "shotguns, tear gas" as listed equipment only; EQ-EXP-0056 gives no composition; EQ-EXP-0082 is signal use only; EQ-MED-0067 gives no dosing; EQ-EXP-0041 and -0057 carry hazard statements only; the Radithor record states the harm. Game-design notes are labelled "Proposal". |
| Owner decisions | No new conflict. Existing EQT-086 tensions present in EQ-OCC-0004 and EQ-OCC-0067 (R5-C-26). |

## 2. Spot-check table

| Source (opened) | Records and prices | Result |
|---|---|---|
| Smith v. Illinois Bell, images n1262-n1267 | PR-COM-0078 to -0084; EQ-COM-0005, -0009, -0010 | Rates correct ($4.00/80, $3.75/75, $2.75/55 msgs; 1 CB 20c/4; 4 CR 9c/1.8; handset $.50 from 4 Apr 1927). Locators wrong (R5-C-12); bases stale (R5-C-06). |
| Ward 106, n421 (p. 418) | PR-COM-0001 to -0007 | Correct (Model F $67.50/$40.50, Enchanter $29.20, Model A $41.75/$72.75, Model C $81.50/$99.50, express rates). |
| Ward 106, n267 (p. 266) | PR-OCC-0034 to -0040 | Correct (trumpet $19.95/$29.55, cornet $12.45, trombone $14.95, saxophones). |
| Ward 106, n512 (p. 499) | PR-OCC-0062, -0063; REL-OCC-0080 | Correct (welding outfit $41.85, cutting torch $19.95). |
| Ward 106, n454 (p. 451) | PR-EXP-0011 to -0018, PR-OCC-0033, PR-TRN-0073 to -0076 | Correct; PR-TRN-0074 item size (R5-C-20). |
| Ward 106, n452 (p. 449) | PR-EXP-0003 to -0006, EQ-EXP-0004 | Prices correct; PR-EXP-0005 mislabelled (R5-C-01). |
| Ward 106, n335 (p. 334) | PR-OCC-0053, PR-OCC-0060 | Correct (Ticonderoga 6 for 25c; lunch kit $1.78). |
| Council vol. 103 (OCR) | PR-TRN-0051, -0054, PR-COM-0054, PR-COM-0073, PR-MED-0064, PR-OCC-0083, -0084, EQ-OCC-0073, -0074 | Correct ($4,002.50 Cadillac; $4,367.40 GMC; $17/month teletype, passed 2 Feb 1927; Sanborn expert $3,660; police surgeons 18 at $2,100; hose 96c/ft vs $1.30). |
| Council vol. 104 (OCR) | PR-TRN-0052, -0053, -0055, -0056 | Correct ($3,974.50, $3,450, $2,100 chassis, $2,262 body). |
| BLS 457 | PR-OCC-0069, PR-OCC-0075, PR-TRN-0081 | Correct (barbers $30 + 60% over $42; carpenters 150c; surface lines 70/73/75c). |
| Saturday Evening Post n98 | PR-COM-0085 to -0087 | Correct (list $1000, $600, $625). |
| Chicago Tribune / CSM (OCR) | PR-TRN-0089 to -0091, -0102, -0103, -0107 to -0109 | Correct; PR-TRN-0091 (45c) is derived and labelled so. |
| V.L.&A. n50 (p. 98) | EQ-EXP-0042, -0043, PR-EXP-0053 | Correct; locators and confidence (R5-C-17). |
| Boys' Life June 1927 | PR-EXP-0069, -0071 to -0076; EQ-EXP-0071 to -0076; EQ-EXP-0026 | Prices correct; Chicago branch 37 So. Wabash confirmed; R5-C-07, R5-C-09. |
| Owasippe 1927 booklet | EQ-EXP-0077, AV-EXP-0013 | Correct ($15.00 two weeks, $7.50 extra week, $8.80 one week; Goodrich boat). |
| Fifield 1931 | PR-MED-0058, -0059, -0066 | Correct; PR-MED-0058 item name (R5-C-20). |
| Rush dispensary 1929 | EQ-MED-0081, PR-MED-0056, -0057, REL-MED-0073 | Correct (107,187 visits, 15.8% free; 50/35/15c; $4.00 ward). |
| 237 Ill. App. 488 | PR-MED-0062 | Correct (about ten visits; bill about $25). |
| Illinois MVA 1919 | EQ-OCC-0043 | Correct ($5.00 fee; under 18 barred; badge). |
| Talking Machine World | EQ-COM-0093, EQ-OCC-0056 | Correct (50,000 Vocalion race record; Chicago recording laboratory). |
| K&E 1921 n394 | EQ-MED-0045 | Description correct; price not checked; R5-C-08. |

## 3. Findings

### R5-C-01 (should-fix) PR-EXP-0005 and EQ-EXP-0004 call the Knockabout tent the "Ideal Khaki Rain-Shed"

- **File(s):** survival-and-expedition.json
- **Records:** PR-EXP-0005, EQ-EXP-0004
- **Evidence:** Ward 1927 (Baltimore), printed p. 449, page image https://archive.org/download/montgomery-ward-catalogue-106-1927/page/n452_w1600.jpg: the $8.98 / $10.65 tent is "The Knockabout" (460F9512, 460F9513). The "Ideal Khaki Rain-Shed Auto Tent" is 460F9514, 7 x 7 ft, $11.95, and 460F9515, 7 x 9 ft, $14.95. The DeLuxe prices $18.95 / $26.85 (PR-EXP-0006) are correct.
- **Fix:** PR-EXP-0005.itemAsListed: "Ideal Khaki Rain-Shed auto tent, 7 x 7 and 7 x 9 ft" -> "The Knockabout auto tent, two sizes" (amount 8.98, amountHigh 10.65 unchanged). Either add a new price for the Rain-Shed ($11.95-$14.95, p. 449) or drop the name. EQ-EXP-0004.description: "Ward's 'Ideal Khaki Rain-Shed' cost $8.98 or $10.65" -> "Ward's 'Knockabout' cost $8.98 or $10.65 and the 'Ideal Khaki Rain-Shed' $11.95 or $14.95".

### R5-C-02 (should-fix) introduction.date holds the date of the evidence, not of the introduction (systemic)

- **File(s):** all five files
- **Records:** EQ-COM-0026, EQ-COM-0100, EQ-TRN-0004, EQ-TRN-0005, EQ-TRN-0083, EQ-TRN-0084, EQ-TRN-0085, EQ-TRN-0086, EQ-OCC-0046, EQ-OCC-0074, EQ-MED-0002, EQ-MED-0004, EQ-MED-0005, EQ-MED-0006, EQ-MED-0007, EQ-MED-0008, EQ-MED-0009, EQ-MED-0010, EQ-MED-0011, EQ-MED-0013, EQ-MED-0014, EQ-MED-0015, EQ-MED-0016, EQ-MED-0018, EQ-MED-0019, EQ-MED-0020, EQ-MED-0022, EQ-MED-0023, EQ-MED-0024, EQ-MED-0026, EQ-MED-0031, EQ-MED-0050, EQ-MED-0054, EQ-MED-0055, EQ-MED-0060, EQ-MED-0061, EQ-MED-0062, EQ-MED-0063, EQ-MED-0064, EQ-MED-0065 and 22 more (see table)
- **Evidence:** Examples: EQ-MED-0060 to -0065 and -0075 take intro 1927 from Ward Catalogue 106 (SRC-MED-007); EQ-EXP-0064 to -0067 and -0079 take 1927 from the Portland Ward catalogue; EQ-EXP-0072 to -0076 take 1927 from the June 1927 Boys' Life advertisements; EQ-MED-0004/-0009/-0014/-0015 take 1916 from the Betz 1916 catalogue. None of these sources says the item was introduced then. The schema field is the date of introduction; EQ-EXP-0004 shows the accepted pattern (date null, note "A 1910s-1920s motor-camping pattern").
- **Fix:** Set introduction.date to null and keep or add a note. Per record:

| Record | introduction.date now | Proposed |
|---|---|---|
| EQ-COM-0026 | 1927-01 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-COM-0100 | 1927-01 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-TRN-0004 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-TRN-0005 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-TRN-0083 | 1927-02-24 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-TRN-0084 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-TRN-0085 | 1927-02 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-TRN-0086 | 1927-03 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-OCC-0046 | 1920 | null; note the 1926 ordinance (s. 3512) as the regulatory date |
| EQ-OCC-0074 | 1926 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0002 | 1924 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0004 | 1916 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0005 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0006 | 1916 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0007 | 1924 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0008 | 1917 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0009 | 1916 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0010 | 1920 | null; note: string-galvanometer ECG from 1901-03 (Einthoven); 1920 is a hospital purchase |
| EQ-MED-0011 | 1920 | null; note: X-ray apparatus from 1896, Coolidge tube 1913; 1920 is the evidence date |
| EQ-MED-0013 | 1911 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0014 | 1916 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0015 | 1916 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0016 | 1918 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0018 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0019 | 1925 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0020 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0022 | 1918 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0023 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0024 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0026 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0031 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0050 | 1926-01-01 | null; 1926-01-01 is the date the observation site moved |
| EQ-MED-0054 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0055 | 1924 | null or 1897 (Braun tube); 1924 is the patent application |
| EQ-MED-0060 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0061 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0062 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0063 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0064 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0065 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-MED-0075 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-EXP-0003 | 1920 | null (1920 has no cited source) |
| EQ-EXP-0005 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-EXP-0061 | 1916 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-EXP-0064 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-EXP-0065 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-EXP-0066 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-EXP-0067 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-EXP-0068 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-EXP-0069 | 1926 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-EXP-0070 | 1926 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-EXP-0072 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-EXP-0073 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-EXP-0074 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-EXP-0075 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-EXP-0076 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-EXP-0077 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-EXP-0079 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-EXP-0080 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-EXP-0082 | 1927 | null; the Very signal pistol dates from the 1870s-80s |
| EQ-EXP-0083 | 1927 | null; keep the note and add "in use by <date> (<source>)" |
| EQ-EXP-0084 | 1927 | null; keep the note and add "in use by <date> (<source>)" |

### R5-C-03 (should-fix) Pre-1926 evidence carried as directly-documented or independently-corroborated for a 1927 claim (R3-03 / R4-06 pattern)

- **File(s):** communications, occupational-equipment, medical-and-scientific, survival-and-expedition
- **Records:** EQ-COM-0078, EQ-COM-0095, EQ-COM-0098, EQ-COM-0099, EQ-OCC-0006, EQ-OCC-0017, EQ-OCC-0031, EQ-OCC-0032, EQ-OCC-0035, EQ-OCC-0058, EQ-MED-0001, EQ-MED-0002, EQ-MED-0003, EQ-MED-0006, EQ-MED-0008, EQ-MED-0009, EQ-MED-0014, EQ-MED-0015, EQ-MED-0017, EQ-MED-0019, EQ-MED-0029, EQ-MED-0030, EQ-MED-0037, EQ-MED-0039, EQ-MED-0040, EQ-MED-0041, EQ-MED-0042, EQ-MED-0043, EQ-MED-0044, EQ-MED-0045, EQ-MED-0046, EQ-MED-0047, EQ-MED-0048, EQ-MED-0049, EQ-MED-0051, EQ-MED-0052, EQ-MED-0053, EQ-MED-0056, EQ-MED-0057, EQ-MED-0059 and 15 more (see table)
- **Evidence:** The only citations are dated before 1926: e.g. K&E 1921 (SRC-MED-002/-003), Betz 1916 (SRC-MED-010), the 1924 surgical catalogue (SRC-MED-009), Kephart 1921 (SRC-EXP-004), the 1923 Bell forms (COM), the 1920-1925 rule books and Moss (OCC). Precedent EQT-056 R3-03 and EQT-067 R4-06: an inference from earlier text to 1927 is strongly-inferred. Records already at strongly-inferred are shown as "no change" in the table for completeness.
- **Fix:** confidence -> strongly-inferred, with the basis saying the 1927 position is inferred from the dated source. chicagoAvailability "documented" stays only where the pre-1926 source is a Chicago branch or Chicago document (K&E Chicago branch, Betz Hammond/Chicago).

| Record | confidence now | chicagoAvailability now | Proposed confidence |
|---|---|---|---|
| EQ-COM-0078 | independently-corroborated | inferred | strongly-inferred |
| EQ-COM-0095 | directly-documented | inferred | strongly-inferred |
| EQ-COM-0098 | directly-documented | inferred | strongly-inferred |
| EQ-COM-0099 | directly-documented | documented | strongly-inferred |
| EQ-OCC-0006 | directly-documented | documented | strongly-inferred |
| EQ-OCC-0017 | directly-documented | documented | strongly-inferred |
| EQ-OCC-0031 | independently-corroborated | documented | strongly-inferred |
| EQ-OCC-0032 | directly-documented | documented | strongly-inferred |
| EQ-OCC-0035 | independently-corroborated | documented | strongly-inferred |
| EQ-OCC-0058 | strongly-inferred | documented | strongly-inferred (no change) |
| EQ-MED-0001 | directly-documented | documented | strongly-inferred |
| EQ-MED-0002 | directly-documented | inferred | strongly-inferred |
| EQ-MED-0003 | directly-documented | documented | strongly-inferred |
| EQ-MED-0006 | independently-corroborated | inferred | strongly-inferred |
| EQ-MED-0008 | independently-corroborated | inferred | strongly-inferred |
| EQ-MED-0009 | directly-documented | documented | strongly-inferred |
| EQ-MED-0014 | independently-corroborated | documented | strongly-inferred |
| EQ-MED-0015 | independently-corroborated | documented | strongly-inferred |
| EQ-MED-0017 | directly-documented | inferred | strongly-inferred |
| EQ-MED-0019 | directly-documented | inferred | strongly-inferred |
| EQ-MED-0029 | directly-documented | inferred | strongly-inferred |
| EQ-MED-0030 | directly-documented | inferred | strongly-inferred |
| EQ-MED-0037 | directly-documented | documented | strongly-inferred |
| EQ-MED-0039 | directly-documented | documented | strongly-inferred |
| EQ-MED-0040 | directly-documented | documented | strongly-inferred |
| EQ-MED-0041 | directly-documented | documented | strongly-inferred |
| EQ-MED-0042 | independently-corroborated | documented | strongly-inferred |
| EQ-MED-0043 | directly-documented | documented | strongly-inferred |
| EQ-MED-0044 | directly-documented | inferred | strongly-inferred |
| EQ-MED-0045 | independently-corroborated | documented | strongly-inferred |
| EQ-MED-0046 | directly-documented | documented | strongly-inferred |
| EQ-MED-0047 | directly-documented | documented | strongly-inferred |
| EQ-MED-0048 | directly-documented | documented | strongly-inferred |
| EQ-MED-0049 | directly-documented | documented | strongly-inferred |
| EQ-MED-0051 | directly-documented | inferred | strongly-inferred |
| EQ-MED-0052 | directly-documented | documented | strongly-inferred |
| EQ-MED-0053 | directly-documented | documented | strongly-inferred |
| EQ-MED-0056 | directly-documented | documented | strongly-inferred |
| EQ-MED-0057 | directly-documented | inferred | strongly-inferred |
| EQ-MED-0059 | directly-documented | inferred | strongly-inferred |
| EQ-MED-0067 | directly-documented | inferred | strongly-inferred |
| EQ-MED-0068 | directly-documented | documented | strongly-inferred |
| EQ-MED-0069 | directly-documented | documented | strongly-inferred |
| EQ-MED-0070 | directly-documented | documented | strongly-inferred |
| EQ-MED-0071 | directly-documented | documented | strongly-inferred |
| EQ-MED-0072 | directly-documented | documented | strongly-inferred |
| EQ-MED-0073 | directly-documented | documented | strongly-inferred |
| EQ-MED-0076 | directly-documented | documented | strongly-inferred |
| EQ-MED-0077 | directly-documented | documented | strongly-inferred |
| EQ-MED-0078 | directly-documented | inferred | strongly-inferred |
| EQ-EXP-0007 | directly-documented | inferred | strongly-inferred |
| EQ-EXP-0027 | directly-documented | inferred | strongly-inferred |
| EQ-EXP-0028 | directly-documented | unknown | strongly-inferred |
| EQ-EXP-0054 | directly-documented | inferred | strongly-inferred |
| EQ-EXP-0055 | directly-documented | inferred | strongly-inferred |

### R5-C-04 (should-fix) Repository research passes counted as primary or independent evidence

- **File(s):** transportation, communications, medical-and-scientific
- **Records:** PR-TRN-0007, PR-TRN-0008, PR-TRN-0009, PR-TRN-0010, PR-TRN-0011, PR-TRN-0012, PR-TRN-0013, PR-TRN-0034, PR-TRN-0035, PR-TRN-0036, PR-TRN-0038, PR-TRN-0039, EQ-COM-0029, EQ-COM-0061, EQ-TRN-0022, EQ-TRN-0023, EQ-TRN-0033, EQ-TRN-0046, EQ-TRN-0037, EQ-TRN-0045, EQ-MED-0010
- **Evidence:** SRC-TRN-001 to -005 are "Research pass 09: Automobiles", "Research pass 12: Luggage" etc. (github.com/kemiller2002/aevor/.../great-lakes-1927/research-pass-*.md); SRC-COM-033 and SRC-MED-035 are project dossiers. They are secondary summaries written in this project. PR-EXP-0058/-0059, which cite the same kind of pass (SRC-EXP-018), are rightly strongly-inferred; the transportation prices are directly-documented. EQ-TRN-0037 (hatbox) and EQ-TRN-0045 rest on a pass alone yet are directly-documented with Chicago documented; the IC records count a pass as the second, independent source.
- **Fix:** PR-TRN-0007..0013, -0034..0036, -0038, -0039: confidence directly-documented -> strongly-inferred (or replace sourceId with the primary the pass quotes, after opening it). EQ-COM-0029, EQ-COM-0061, EQ-TRN-0022, -0023, -0033, -0046: confidence independently-corroborated -> directly-documented (one primary) or strongly-inferred where the remaining primary does not state the claim. EQ-TRN-0037, EQ-TRN-0045: directly-documented -> strongly-inferred. EQ-MED-0010: drop SRC-MED-035 as a support for the purchase date or cite the primary.

### R5-C-05 (should-fix) chicagoAvailability "documented" with no Chicago evidence

- **File(s):** transportation, survival-and-expedition
- **Records:** EQ-TRN-0029, EQ-TRN-0037, EQ-TRN-0047, EQ-TRN-0048, EQ-TRN-0050, EQ-EXP-0060, AV-EXP-0005
- **Evidence:** EQ-TRN-0029 cites only Literary Digest ads for New York/Boston/Montreal sailings (SRC-TRN-039/-040); EQ-TRN-0037 a New York (Macy's) item via a research pass; EQ-TRN-0047 Milwaukee and state sources; EQ-TRN-0048 a Detroit/national advertisement; EQ-TRN-0050 no Chicago source read (Cook County figure flagged "search lead"). EQ-EXP-0060 cites Camp Cookery (Oregon, 1918; SRC-EXP-011) and Andrews, On the Trail of Ancient Man (Mongolia; SRC-EXP-006), and is classed ubiquitous, while AV-EXP-0005 classes it institutional.
- **Fix:** availability.chicagoAvailability: documented -> inferred for all six. EQ-EXP-0060 availability.classification: ubiquitous -> common at most, and reconcile with AV-EXP-0005. EQ-TRN-0047 can keep "documented" if Moss, Chicago Police Manual ss. 253-259 (garages) is added as a citation.

### R5-C-06 (should-fix) Stale bases on three telephone records contradict evidence already cited

- **File(s):** communications.json
- **Records:** EQ-COM-0005, EQ-COM-0009, EQ-COM-0010
- **Evidence:** Smith v. Illinois Bell transcript (SRC-COM-047), Plaintiff's Exhibit 8: p. 68 (https://archive.org/download/micro_IA40386007_0431/page/n1266_w1600.jpg) "2 MR $2.75" (two-party residence monthly rate, 55 messages); p. 64 front page (https://archive.org/download/micro_IA40386007_0431/page/n1262_w1600.jpg) Sheet 16 effective April 4, 1927 "Hand Set ... monthly rate $.50", reduced to $.25 from Feb 16, 1928; p. 65 (https://archive.org/download/micro_IA40386007_0431/page/n1263_w1600.jpg) coin-box regulations with the five-cent local message. All three records already cite SRC-COM-047 in their descriptions, but their bases still say "search-result leads only" (COM-0010), "Search-result evidence only" (COM-0005), and that Chicago party lines are not documented (COM-0009).
- **Fix:** EQ-COM-0009: classification unverified -> common (or commercially-available); chicagoAvailability unknown -> documented; confidence weakly-inferred -> directly-documented; basis rewritten to cite Exhibit 8. EQ-COM-0010: chicagoAvailability inferred -> documented; confidence weakly-inferred -> strongly-inferred (the rule is the company regulation, the slug history is still search-only). EQ-COM-0005: chicagoAvailability unknown -> documented (handset charge in Chicago from 4 April 1927); confidence weakly-inferred -> directly-documented for the charge; basis rewritten.

### R5-C-07 (should-fix) Canteen record says no 1927 Chicago price exists while one is in the registry

- **File(s):** survival-and-expedition.json
- **Records:** EQ-EXP-0026, PR-EXP-0074, REL-EXP-0055
- **Evidence:** EQ-EXP-0026 description: "No 1927 Chicago price was found"; basis: "no 1927 catalogue listing examined". PR-EXP-0074 is the BSA Supply Department canteen at $2.75 in Boys' Life, June 1927 (SRC-EXP-023, https://archive.org/details/sim_boys-life_1927-06_17_6, leaf n34), and the BSA Supply Department had a Chicago branch at 37 So. Wabash Ave. (leaf n33). REL-EXP-0055 already links them.
- **Fix:** EQ-EXP-0026.description: delete "No 1927 Chicago price was found" and add "the BSA Supply Department sold one at $2.75 in 1927 (PR-EXP-0074)". Add citation SRC-EXP-023, leaf n34. basis: rewrite; confidence strongly-inferred -> directly-documented for the 1927 sale; chicagoAvailability inferred -> documented (Chicago branch store).

### R5-C-08 (should-fix) independently-corroborated on two editions from the same publisher

- **File(s):** survival-and-expedition, medical-and-scientific
- **Records:** EQ-EXP-0012, EQ-EXP-0013, EQ-EXP-0014, EQ-EXP-0015, EQ-EXP-0016, EQ-EXP-0020, EQ-MED-0045
- **Evidence:** EQ-EXP-0012 to -0016 and -0020 cite Ward Catalogue 106 (spring 1927, SRC-EXP-001) and Ward Catalogue 105 (fall 1926, SRC-EXP-002): the same firm's copy, not independent. EQ-MED-0045 cites two copies of the same K&E 1921 36th edition (SRC-MED-002, SRC-MED-003).
- **Fix:** confidence independently-corroborated -> directly-documented (EXP). EQ-MED-0045 -> strongly-inferred (one 1921 source; see R5-C-03). Source check: K&E 1921, https://archive.org/details/1921-ke-catalogue, leaf n394 "No. 5368-1 Pocket Transit (after Brunton)" and title page "Branches ... Chicago 516-20 S. Dearborn Street" confirm the description.

### R5-C-09 (should-fix) BSA items classed common although the sister record says the same advertisements do not support "common"

- **File(s):** survival-and-expedition.json
- **Records:** EQ-EXP-0072, EQ-EXP-0073, EQ-EXP-0075, EQ-EXP-0076
- **Evidence:** EQ-EXP-0071 basis: "common" is not used because the evidence is advertisements (R4-16). EQ-EXP-0072, -0073, -0075, -0076 rest on the same Boys' Life page (SRC-EXP-023) and are classed common. EQT-067 R4-16: advertisements alone do not support "common".
- **Fix:** availability.classification common -> commercially-available for the four records.

### R5-C-10 (should-fix) OCR-only sources recorded as pages-read (R4-05)

- **File(s):** occupational-equipment, survival-and-expedition, communications, transportation
- **Records:** SRC-OCC-027, SRC-OCC-030, SRC-EXP-010, SRC-EXP-013, SRC-COM-036, SRC-TRN-028
- **Evidence:** Their own notes say the text was read in OCR: SRC-OCC-030 "OCR text"; SRC-EXP-010 "Read through the archive.org OCR text"; SRC-EXP-013 "Read through OCR text of Rule III"; SRC-COM-036 "OCR text". SRC-OCC-027 (Council vol. 103) is read through the djvu text, while SRC-ECO-007 (the same volume) is correctly excerpt-read. SRC-TRN-028 (Ward 106) mixes image-checked and OCR-only prices.
- **Fix:** accessLevel pages-read -> excerpt-read for SRC-OCC-027, SRC-OCC-030, SRC-EXP-010, SRC-EXP-013, SRC-COM-036. SRC-TRN-028: keep pages-read only if its notes list the image-checked pages (n452, n454 verified in this review); otherwise excerpt-read.

### R5-C-11 (should-fix) Prices read from garbled OCR marked directly-documented

- **File(s):** medical-and-scientific.json
- **Records:** PR-MED-0009, PR-MED-0010, PR-MED-0012, PR-MED-0013, PR-MED-0020, PR-MED-0028, PR-MED-0017, PR-MED-0031
- **Evidence:** Notes: PR-MED-0009 "price attribution likely but should be checked"; PR-MED-0012 "scrambled columns; the range is approximate"; PR-MED-0013 "width-price pairing unreliable"; PR-MED-0020 "Price row badly garbled"; PR-MED-0028 "Partly garbled line"; PR-MED-0031 "Price list may postdate 1921". Locators are section names only ("Catalogue 106, drug pages", "Catalogue 106, crutches"). PR-MED-0017 is observationType documented with confidence weakly-inferred and no locator.
- **Fix:** confidence directly-documented -> strongly-inferred for PR-MED-0009, -0012, -0013, -0020, -0028, -0031. locator for PR-MED-0009, -0010, -0012, -0013: section name -> printed page and leaf. PR-MED-0017: observationType documented -> inferred, or add the dated source.

### R5-C-12 (should-fix) Smith transcript locators point at the wrong page

- **File(s):** communications.json
- **Records:** PR-COM-0081, PR-COM-0082, PR-COM-0083, PR-COM-0084
- **Evidence:** Page images: 1 CB 20c a day with 4 messages and 4 CR 9c a day with 1.8 messages are on printed p. 69 (https://archive.org/download/micro_IA40386007_0431/page/n1267_w1600.jpg), not p. 68. The handset charge (Sheet 16, April 4, 1927, $.50) is on the front page, printed p. 64 (https://archive.org/download/micro_IA40386007_0431/page/n1262_w1600.jpg). The five-cent message rule is at https://archive.org/download/micro_IA40386007_0431/page/n1263_w1600.jpg (p. 65). Note: the hOCR page index of this item is offset by +50 from the image leaf (hOCR n1312 = image n1262).
- **Fix:** PR-COM-0081, -0082 locator "... printed p. 68 (image n1266)" -> "... printed p. 69 (image n1267)"; notes "Checked against page image n1266" -> "n1267". PR-COM-0084 locator "front page ..., printed p. 68 (image n1266)" -> "front page ..., printed p. 64 (image n1262)". PR-COM-0083 locator "printed p. 68 or 69 (images n1266-n1267)" -> "printed p. 65 (image n1263)".

### R5-C-13 (should-fix) Eleven transportation prices have no locator

- **File(s):** transportation.json
- **Records:** PR-TRN-0023, PR-TRN-0024, PR-TRN-0025, PR-TRN-0026, PR-TRN-0027, PR-TRN-0028, PR-TRN-0029, PR-TRN-0030, PR-TRN-0031, PR-TRN-0032, PR-TRN-0033
- **Evidence:** PR-TRN-0023 to PR-TRN-0033: locator is null.
- **Fix:** locator null -> the page or leaf of the cited source for each price.

### R5-C-14 (should-fix) Prices on merged records and a relationship to a merged record

- **File(s):** communications, occupational-equipment
- **Records:** PR-COM-0053, PR-OCC-0026, REL-COM-0031
- **Evidence:** PR-COM-0053 is on EQ-COM-0070, PR-OCC-0026 on EQ-OCC-0028, REL-COM-0031 references EQ-COM-0044; all three equipment records carry mergedInto (EQT-067 R4-09/R4-19 pattern).
- **Fix:** equipmentId -> the mergedInto survivor for PR-COM-0053 and PR-OCC-0026; REL-COM-0031 endpoint -> survivor, or delete if it then duplicates.

### R5-C-15 (should-fix) Chicago documented on records with weakly-inferred confidence, with unattributed figures

- **File(s):** transportation, occupational-equipment
- **Records:** EQ-TRN-0053, EQ-OCC-0034
- **Evidence:** EQ-TRN-0053: confidence weakly-inferred, chicagoAvailability documented. EQ-OCC-0034: weakly-inferred, documented, and the description states Pullman figures ($33.82, $72.50) that come from a Wikipedia summary without attribution.
- **Fix:** Either raise confidence by citing the Chicago source for the claim or set chicagoAvailability documented -> inferred. EQ-OCC-0034.description: attribute the figures ("according to a secondary summary") or remove them.

### R5-C-16 (should-fix) Ward record typed retail

- **File(s):** communications.json
- **Records:** PR-COM-0023
- **Evidence:** PR-COM-0023 ("Electrically recorded double-face record", $0.75) cites the Ward 1927 catalogue; every other Ward price is priceType mail-order.
- **Fix:** priceType retail -> mail-order.

### R5-C-17 (should-fix) Sun watch can be raised; stale OCR caveat and wrong page

- **File(s):** survival-and-expedition.json
- **Records:** EQ-EXP-0043, EQ-EXP-0042, PR-EXP-0053
- **Evidence:** V.L.&A. 1926, printed p. 98, page image https://archive.org/download/von-lengerke-antoine-sporting-goods-1926/page/n50_w1600.jpg: "SUN WATCH A Compass and Sundial combined ... C6379 ... $0.83 net"; Marble's compasses C6428-6433 at $1.00-$2.00 on the same page. EQ-EXP-0043 says "apparently" and "OCR uncertain" and cites p. 99; EQ-EXP-0042 also cites p. 99.
- **Fix:** EQ-EXP-0043: confidence weakly-inferred -> directly-documented; description remove "apparently" and the OCR caveat; citation locator p. 99 -> p. 98 (leaf n50). EQ-EXP-0042 citation locator p. 99 -> p. 98. PR-EXP-0053 is correct.

### R5-C-18 (note) Supply and mail-order advertisements used for "common" or "ubiquitous" (R4-16)

- **File(s):** medical-and-scientific, survival-and-expedition, transportation, communications, occupational-equipment
- **Records:** EQ-MED-0060, EQ-MED-0066, EQ-MED-0075, EQ-MED-0031, EQ-MED-0061, EQ-MED-0063, EQ-MED-0065, EQ-MED-0077, EQ-EXP-0008, EQ-EXP-0012, EQ-EXP-0019, EQ-EXP-0020, EQ-EXP-0053, EQ-EXP-0059, EQ-EXP-0064, EQ-EXP-0065, EQ-EXP-0066, EQ-EXP-0067, EQ-EXP-0079, EQ-EXP-0080, EQ-EXP-0084, EQ-TRN-0034, EQ-TRN-0035, EQ-TRN-0068, EQ-COM-0095, AV-OCC-0001
- **Evidence:** These rest on Ward catalogue listings or advertisements only. EQT-067 R4-16: a listing shows that an item was sold, not how many people had one.
- **Fix:** Lower the class or add non-advertising evidence:

| Record | classification now | Proposed |
|---|---|---|
| EQ-MED-0060 | ubiquitous | commercially-available (or cite non-advertising evidence of ubiquitous) |
| EQ-MED-0066 | ubiquitous | commercially-available (or cite non-advertising evidence of ubiquitous) |
| EQ-MED-0075 | ubiquitous | commercially-available (or cite non-advertising evidence of ubiquitous) |
| EQ-MED-0031 | common | commercially-available (or cite non-advertising evidence of common) |
| EQ-MED-0061 | common | commercially-available (or cite non-advertising evidence of common) |
| EQ-MED-0063 | common | commercially-available (or cite non-advertising evidence of common) |
| EQ-MED-0065 | common | commercially-available (or cite non-advertising evidence of common) |
| EQ-MED-0077 | common | commercially-available (or cite non-advertising evidence of common) |
| EQ-EXP-0008 | common | commercially-available (or cite non-advertising evidence of common) |
| EQ-EXP-0012 | common | commercially-available (or cite non-advertising evidence of common) |
| EQ-EXP-0019 | common | commercially-available (or cite non-advertising evidence of common) |
| EQ-EXP-0020 | common | commercially-available (or cite non-advertising evidence of common) |
| EQ-EXP-0053 | common | commercially-available (or cite non-advertising evidence of common) |
| EQ-EXP-0059 | common | commercially-available (or cite non-advertising evidence of common) |
| EQ-EXP-0064 | common | commercially-available (or cite non-advertising evidence of common) |
| EQ-EXP-0065 | common | commercially-available (or cite non-advertising evidence of common) |
| EQ-EXP-0066 | common | commercially-available (or cite non-advertising evidence of common) |
| EQ-EXP-0067 | common | commercially-available (or cite non-advertising evidence of common) |
| EQ-EXP-0079 | ubiquitous | commercially-available (or cite non-advertising evidence of ubiquitous) |
| EQ-EXP-0080 | common | commercially-available (or cite non-advertising evidence of common) |
| EQ-EXP-0084 | common | commercially-available (or cite non-advertising evidence of common) |
| EQ-TRN-0034 | common | commercially-available (or cite non-advertising evidence of common) |
| EQ-TRN-0035 | common | commercially-available (or cite non-advertising evidence of common) |
| EQ-TRN-0068 | common | commercially-available (or cite non-advertising evidence of common) |
| EQ-COM-0095 | common | commercially-available (or cite non-advertising evidence of common) |
| AV-OCC-0001 | common (region Chicago) | commercially-available, or add a non-advertising source |

### R5-C-19 (note) priceType applied inconsistently to like cases

- **File(s):** transportation, occupational-equipment
- **Records:** PR-TRN-0108, PR-TRN-0109, PR-TRN-0046, PR-TRN-0047, PR-TRN-0051, PR-TRN-0052, PR-TRN-0053, PR-TRN-0054, PR-TRN-0055, PR-TRN-0056, PR-OCC-0083, PR-OCC-0084
- **Evidence:** Liner fares: PR-TRN-0108/0109 (Leviathan $290, George Washington $231; Chicago Tribune 27 Mar 1927) are retail, PR-TRN-0046/0047 (Cunard tourist third cabin) fee. City purchases: cars and trucks bought by the city (PR-TRN-0051..0056) are retail; fire hose bought by the city (PR-OCC-0083/0084) is wholesale. All prices themselves check out (see §4).
- **Fix:** Choose one priceType for passenger fares and one for municipal contract purchases, and apply it to all twelve.

### R5-C-20 (note) itemAsListed and locator details

- **File(s):** transportation, occupational-equipment, medical-and-scientific
- **Records:** PR-TRN-0074, PR-OCC-0031, PR-MED-0058, PR-MED-0064, PR-OCC-0072
- **Evidence:** PR-TRN-0074: Ward p. 451 (https://archive.org/download/montgomery-ward-catalogue-106-1927/page/n454_w1600.jpg) Cantsink $23.95 is the 12 ft boat, $35.80 the 16 ft. PR-OCC-0031: amountHigh $4.20 is a three-tine fork, not in itemAsListed. PR-MED-0058: Fifield 1931 rates are Presbyterian Hospital's; itemAsListed does not name it. PR-MED-0064: Council vol. 103 OCR shows "Police Surgeon, 18 at $2,100.00 37,800.00" under page header 5192. PR-OCC-0072: a musicians' wage settlement is attached to the venue-piano record EQ-OCC-0054.
- **Fix:** PR-TRN-0074.itemAsListed "Cantsink steel rowboat, 12 feet" -> "Cantsink steel rowboat, 12 to 16 feet". PR-OCC-0031.itemAsListed add "and three-tine". PR-MED-0058.itemAsListed prefix "Presbyterian Hospital:". PR-MED-0064.locator "(page not established)" -> "(about p. 5192)". PR-OCC-0072: consider moving to an occupation or labour record.

### R5-C-21 (note) Reciprocal duplicate relationships

- **File(s):** communications, occupational-equipment, medical-and-scientific, survival-and-expedition
- **Records:** REL-COM-0058, REL-COM-0059, REL-COM-0060, REL-COM-0061, REL-OCC-0055, REL-COM-0057, REL-MED-0034, REL-OCC-0021, REL-EXP-0037, REL-COM-0053, REL-EXP-0071, REL-EXP-0031, REL-COM-0073
- **Evidence:** Each pair repeats the same link between the same two records (scripted check); the second of each pair adds nothing. REL-COM-0073 has observationType documented with confidence weakly-inferred.
- **Fix:** Delete the second of each pair (REL-COM-0059, -0061, REL-OCC-0055, REL-MED-0034, REL-EXP-0037, REL-EXP-0071). REL-COM-0073: observationType documented -> inferred.

### R5-C-22 (note) Access level and duplicate source records

- **File(s):** survival-and-expedition, occupational-equipment, communications, medical-and-scientific
- **Records:** SRC-EXP-004, SRC-EXP-006, SRC-EXP-008, SRC-OCC-027, SRC-OCC-006, PR-COM-0071, PR-COM-0072, SRC-COM-016, SRC-COM-018, SRC-COM-019, SRC-COM-020, SRC-COM-023, SRC-COM-024, SRC-COM-025
- **Evidence:** SRC-EXP-004, -006, -008 are full-text-read but their locators are page lists. SRC-OCC-027 and SRC-ECO-007 are the same Council volume with different access levels; SRC-OCC-006 and SRC-ECO-001 are both BLS Bulletin 457 (excerpt-read vs pages-read); PR-COM-0071/0072 cite the two Council records inconsistently. SRC-COM-016, -018 to -020, -023 to -025 are search snippets with no URL.
- **Fix:** SRC-EXP-004/-006/-008 accessLevel full-text-read -> pages-read. Merge the duplicate source pairs or cross-reference them in notes. Add URLs or the search query and date to the snippet sources.

### R5-C-23 (note) Unattributed secondary figures in descriptions

- **File(s):** communications, transportation
- **Records:** EQ-COM-0016, EQ-COM-0062, EQ-COM-0099, EQ-TRN-0052
- **Evidence:** EQ-COM-0016 is directly-documented from a 1934 form for 1927 class names; EQ-COM-0062 "Chicago was a major centre of that recording" has no source; EQ-COM-0099 (PBX) rests on 1923 evidence; EQ-TRN-0052 cites SRC-TRN-046 (Wikipedia) for the 1899 licence while EQ-COM-0072 uses SRC-COM-017 for the same fact.
- **Fix:** Label as inferred or attribute in the description; EQ-COM-0016 confidence -> strongly-inferred; align EQ-TRN-0052 with SRC-COM-017.

### R5-C-24 (note) Near-duplicates across files without relationships

- **File(s):** communications, survival-and-expedition, transportation
- **Records:** EQ-COM-0047, EQ-EXP-0029, EQ-TRN-0027
- **Evidence:** EQ-COM-0047 and EQ-PER-0044 describe the same Ward pocket diaries and memo books (only REL-PER-0027 compatible-with links them). EQ-EXP-0029 (vacuum bottle) and EQ-PER-0063 (lunch kit with vacuum bottle) have no link. EQ-TRN-0027 and EQ-DOM-0046 have no link.
- **Fix:** Owner or integrator: merge EQ-COM-0047 / EQ-PER-0044 or state the split; add part-of or compatible-with relationships for the other two pairs.

### R5-C-25 (note) Other record-level points

- **File(s):** all
- **Records:** EQ-TRN-0083, AV-EXP-0003, AV-TRN-0013, EQ-MED-0081, PR-OCC-0031
- **Evidence:** EQ-TRN-0083 has no reviewStatus field. AV-EXP-0003 gives region "Upper Great Lakes north woods" from a Chicago retailer, Kephart and Ward, none of which names that region. AV-TRN-0013 is directly-documented while its notes say two prices conflict in the OCR (not opened by this review). EQ-MED-0081 is directly-documented but the fee scale is from the 1929 Rush report; the 1925-26 report (SRC-MED-044) was not opened here.
- **Fix:** EQ-TRN-0083: add reviewStatus. AV-EXP-0003: region -> "Chicago" or cite a regional source. AV-TRN-0013: strongly-inferred until the page image is checked. EQ-MED-0081: note that the scale is 1929, or strongly-inferred.

### R5-C-26 (note) Owner-decision tensions present, not resolved here

- **File(s):** occupational-equipment.json
- **Records:** EQ-OCC-0004, EQ-OCC-0067
- **Evidence:** EQ-OCC-0004 (blackjack) and the knife legal note on EQ-OCC-0067 carry the tensions with OD-GDI-07 / OD-EQ-13 already recorded in EQT-086 §2 and §3. No new conflict was found. Police radio from 1929 (EQ-OCC-0045) is consistent with the decisions.
- **Fix:** None by the review. Left to the owner as in EQT-086.

## 4. Checked and found correct

- All prices listed in §2 match their source in amount, unit and date.
- Ward and Sears are consistently treated as national mail-order evidence in the five files (EQT-041 R2-01).
- Wage records (priceType wage, added 2026-12-05) are used for pay (PR-OCC-0069, -0075, PR-TRN-0081 to -0083, PR-MED-0064, PR-COM-0071) and fee for professional and service charges (PR-MED-0056 to -0059, -0062, -0066).
- Police radio is dated 1929 (EQ-OCC-0045), consistent with the owner decisions.
- Prices dated 1916-1919 and 1931 (PR-MED-0001 to -0008, -0035, -0038, -0046, -0058, -0059, -0066, PR-EXP-0057, -0060) carry their real dates; the records that use them for 1927 are covered by R5-C-03.
- No safety or artwork-policy problem was found.

## 5. Finding counts

| Severity | Count |
|---|---|
| blocker | 0 |
| should-fix | 17 |
| note | 9 |
| total | 26 |

## 6. Per-record status

| Kind | Records | reviewed | reviewed-with-findings | source-checked |
|---|---|---|---|---|
| Equipment | 425 | 270 | 155 | 21 |
| Price observations | 431 | 371 | 60 | 81 |
| Availability observations | 68 | 64 | 4 | 1 |
| Relationships | 413 | 398 | 15 | 2 |
| Sources | 244 | 227 | 17 | 20 |

### Equipment (425)

| Record | Proposed reviewStatus | Source-checked |
|---|---|---|
| EQ-COM-0001 | reviewed | no |
| EQ-COM-0002 | reviewed | no |
| EQ-COM-0003 | reviewed | no |
| EQ-COM-0004 | reviewed | no |
| EQ-COM-0005 | reviewed-with-findings (R5-C-06) | yes |
| EQ-COM-0006 | reviewed | no |
| EQ-COM-0007 | reviewed | no |
| EQ-COM-0008 | reviewed | no |
| EQ-COM-0009 | reviewed-with-findings (R5-C-06) | yes |
| EQ-COM-0010 | reviewed-with-findings (R5-C-06) | yes |
| EQ-COM-0011 | reviewed | no |
| EQ-COM-0012 | reviewed | no |
| EQ-COM-0013 | reviewed | no |
| EQ-COM-0014 | reviewed | no |
| EQ-COM-0015 | reviewed | no |
| EQ-COM-0016 | reviewed-with-findings (R5-C-23) | no |
| EQ-COM-0017 | reviewed | no |
| EQ-COM-0018 | reviewed | no |
| EQ-COM-0019 | reviewed | no |
| EQ-COM-0020 | reviewed | no |
| EQ-COM-0021 | reviewed | no |
| EQ-COM-0022 | reviewed | no |
| EQ-COM-0023 | reviewed | no |
| EQ-COM-0024 | reviewed | no |
| EQ-COM-0025 | reviewed | no |
| EQ-COM-0026 | reviewed-with-findings (R5-C-02) | no |
| EQ-COM-0027 | reviewed | no |
| EQ-COM-0028 | reviewed | no |
| EQ-COM-0029 | reviewed-with-findings (R5-C-04) | no |
| EQ-COM-0030 | reviewed | no |
| EQ-COM-0031 | reviewed | no |
| EQ-COM-0032 | reviewed | no |
| EQ-COM-0033 | reviewed | no |
| EQ-COM-0034 | reviewed | no |
| EQ-COM-0035 | reviewed | no |
| EQ-COM-0036 | reviewed | no |
| EQ-COM-0037 | reviewed | no |
| EQ-COM-0038 | reviewed | no |
| EQ-COM-0039 | reviewed | no |
| EQ-COM-0040 | reviewed | no |
| EQ-COM-0041 | reviewed | no |
| EQ-COM-0042 | reviewed | no |
| EQ-COM-0043 | reviewed | no |
| EQ-COM-0044 | reviewed | no |
| EQ-COM-0045 | reviewed | no |
| EQ-COM-0046 | reviewed | no |
| EQ-COM-0047 | reviewed-with-findings (R5-C-24) | no |
| EQ-COM-0048 | reviewed | no |
| EQ-COM-0049 | reviewed | no |
| EQ-COM-0050 | reviewed | no |
| EQ-COM-0051 | reviewed | no |
| EQ-COM-0052 | reviewed | no |
| EQ-COM-0053 | reviewed | no |
| EQ-COM-0054 | reviewed | no |
| EQ-COM-0055 | reviewed | no |
| EQ-COM-0056 | reviewed | no |
| EQ-COM-0057 | reviewed | no |
| EQ-COM-0058 | reviewed | no |
| EQ-COM-0059 | reviewed | no |
| EQ-COM-0060 | reviewed | no |
| EQ-COM-0061 | reviewed-with-findings (R5-C-04) | no |
| EQ-COM-0062 | reviewed-with-findings (R5-C-23) | no |
| EQ-COM-0063 | reviewed | no |
| EQ-COM-0064 | reviewed | no |
| EQ-COM-0065 | reviewed | no |
| EQ-COM-0066 | reviewed | no |
| EQ-COM-0067 | reviewed | no |
| EQ-COM-0068 | reviewed | no |
| EQ-COM-0069 | reviewed | no |
| EQ-COM-0070 | reviewed | no |
| EQ-COM-0071 | reviewed | no |
| EQ-COM-0072 | reviewed | no |
| EQ-COM-0073 | reviewed | no |
| EQ-COM-0074 | reviewed | no |
| EQ-COM-0075 | reviewed | no |
| EQ-COM-0076 | reviewed | no |
| EQ-COM-0077 | reviewed | no |
| EQ-COM-0078 | reviewed-with-findings (R5-C-03) | no |
| EQ-COM-0079 | reviewed | no |
| EQ-COM-0080 | reviewed | no |
| EQ-COM-0081 | reviewed | no |
| EQ-COM-0082 | reviewed | no |
| EQ-COM-0083 | reviewed | no |
| EQ-COM-0084 | reviewed | no |
| EQ-COM-0085 | reviewed | no |
| EQ-COM-0086 | reviewed | no |
| EQ-COM-0087 | reviewed | no |
| EQ-COM-0088 | reviewed | no |
| EQ-COM-0089 | reviewed | no |
| EQ-COM-0090 | reviewed | no |
| EQ-COM-0091 | reviewed | no |
| EQ-COM-0092 | reviewed | no |
| EQ-COM-0093 | reviewed | yes |
| EQ-COM-0094 | reviewed | no |
| EQ-COM-0095 | reviewed-with-findings (R5-C-03, R5-C-18) | no |
| EQ-COM-0096 | reviewed | no |
| EQ-COM-0097 | reviewed | no |
| EQ-COM-0098 | reviewed-with-findings (R5-C-03) | no |
| EQ-COM-0099 | reviewed-with-findings (R5-C-03, R5-C-23) | no |
| EQ-COM-0100 | reviewed-with-findings (R5-C-02) | no |
| EQ-TRN-0001 | reviewed | no |
| EQ-TRN-0002 | reviewed | no |
| EQ-TRN-0003 | reviewed | no |
| EQ-TRN-0004 | reviewed-with-findings (R5-C-02) | no |
| EQ-TRN-0005 | reviewed-with-findings (R5-C-02) | no |
| EQ-TRN-0006 | reviewed | no |
| EQ-TRN-0007 | reviewed | no |
| EQ-TRN-0008 | reviewed | no |
| EQ-TRN-0009 | reviewed | no |
| EQ-TRN-0010 | reviewed | no |
| EQ-TRN-0011 | reviewed | no |
| EQ-TRN-0012 | reviewed | no |
| EQ-TRN-0013 | reviewed | no |
| EQ-TRN-0014 | reviewed | no |
| EQ-TRN-0015 | reviewed | no |
| EQ-TRN-0016 | reviewed | no |
| EQ-TRN-0017 | reviewed | no |
| EQ-TRN-0018 | reviewed | no |
| EQ-TRN-0019 | reviewed | no |
| EQ-TRN-0020 | reviewed | no |
| EQ-TRN-0021 | reviewed | no |
| EQ-TRN-0022 | reviewed-with-findings (R5-C-04) | no |
| EQ-TRN-0023 | reviewed-with-findings (R5-C-04) | no |
| EQ-TRN-0024 | reviewed | no |
| EQ-TRN-0025 | reviewed | no |
| EQ-TRN-0026 | reviewed | no |
| EQ-TRN-0027 | reviewed-with-findings (R5-C-24) | no |
| EQ-TRN-0028 | reviewed | no |
| EQ-TRN-0029 | reviewed-with-findings (R5-C-05) | no |
| EQ-TRN-0030 | reviewed | no |
| EQ-TRN-0031 | reviewed | no |
| EQ-TRN-0032 | reviewed | no |
| EQ-TRN-0033 | reviewed-with-findings (R5-C-04) | no |
| EQ-TRN-0034 | reviewed-with-findings (R5-C-18) | no |
| EQ-TRN-0035 | reviewed-with-findings (R5-C-18) | no |
| EQ-TRN-0036 | reviewed | no |
| EQ-TRN-0037 | reviewed-with-findings (R5-C-04, R5-C-05) | no |
| EQ-TRN-0038 | reviewed | no |
| EQ-TRN-0039 | reviewed | no |
| EQ-TRN-0040 | reviewed | no |
| EQ-TRN-0041 | reviewed | no |
| EQ-TRN-0042 | reviewed | no |
| EQ-TRN-0043 | reviewed | no |
| EQ-TRN-0044 | reviewed | no |
| EQ-TRN-0045 | reviewed-with-findings (R5-C-04) | no |
| EQ-TRN-0046 | reviewed-with-findings (R5-C-04) | no |
| EQ-TRN-0047 | reviewed-with-findings (R5-C-05) | no |
| EQ-TRN-0048 | reviewed-with-findings (R5-C-05) | no |
| EQ-TRN-0049 | reviewed | no |
| EQ-TRN-0050 | reviewed-with-findings (R5-C-05) | no |
| EQ-TRN-0051 | reviewed | no |
| EQ-TRN-0052 | reviewed-with-findings (R5-C-23) | no |
| EQ-TRN-0053 | reviewed-with-findings (R5-C-15) | no |
| EQ-TRN-0054 | reviewed | no |
| EQ-TRN-0055 | reviewed | no |
| EQ-TRN-0056 | reviewed | no |
| EQ-TRN-0057 | reviewed | no |
| EQ-TRN-0058 | reviewed | no |
| EQ-TRN-0059 | reviewed | no |
| EQ-TRN-0060 | reviewed | no |
| EQ-TRN-0061 | reviewed | no |
| EQ-TRN-0062 | reviewed | no |
| EQ-TRN-0063 | reviewed | no |
| EQ-TRN-0064 | reviewed | no |
| EQ-TRN-0065 | reviewed | no |
| EQ-TRN-0066 | reviewed | no |
| EQ-TRN-0067 | reviewed | no |
| EQ-TRN-0068 | reviewed-with-findings (R5-C-18) | no |
| EQ-TRN-0069 | reviewed | no |
| EQ-TRN-0070 | reviewed | no |
| EQ-TRN-0071 | reviewed | no |
| EQ-TRN-0072 | reviewed | no |
| EQ-TRN-0073 | reviewed | no |
| EQ-TRN-0074 | reviewed | no |
| EQ-TRN-0075 | reviewed | no |
| EQ-TRN-0076 | reviewed | no |
| EQ-TRN-0077 | reviewed | no |
| EQ-TRN-0078 | reviewed | no |
| EQ-TRN-0079 | reviewed | no |
| EQ-TRN-0080 | reviewed | no |
| EQ-TRN-0081 | reviewed | no |
| EQ-TRN-0082 | reviewed | no |
| EQ-TRN-0083 | reviewed-with-findings (R5-C-02, R5-C-25) | no |
| EQ-TRN-0084 | reviewed-with-findings (R5-C-02) | no |
| EQ-TRN-0085 | reviewed-with-findings (R5-C-02) | no |
| EQ-TRN-0086 | reviewed-with-findings (R5-C-02) | no |
| EQ-OCC-0001 | reviewed | no |
| EQ-OCC-0002 | reviewed | no |
| EQ-OCC-0003 | reviewed | no |
| EQ-OCC-0004 | reviewed-with-findings (R5-C-26) | no |
| EQ-OCC-0005 | reviewed | no |
| EQ-OCC-0006 | reviewed-with-findings (R5-C-03) | no |
| EQ-OCC-0007 | reviewed | no |
| EQ-OCC-0008 | reviewed | no |
| EQ-OCC-0009 | reviewed | no |
| EQ-OCC-0010 | reviewed | no |
| EQ-OCC-0011 | reviewed | no |
| EQ-OCC-0012 | reviewed | no |
| EQ-OCC-0013 | reviewed | no |
| EQ-OCC-0014 | reviewed | no |
| EQ-OCC-0015 | reviewed | no |
| EQ-OCC-0016 | reviewed | no |
| EQ-OCC-0017 | reviewed-with-findings (R5-C-03) | no |
| EQ-OCC-0018 | reviewed | no |
| EQ-OCC-0019 | reviewed | no |
| EQ-OCC-0020 | reviewed | no |
| EQ-OCC-0021 | reviewed | no |
| EQ-OCC-0022 | reviewed | no |
| EQ-OCC-0023 | reviewed | no |
| EQ-OCC-0024 | reviewed | no |
| EQ-OCC-0025 | reviewed | no |
| EQ-OCC-0026 | reviewed | no |
| EQ-OCC-0027 | reviewed | no |
| EQ-OCC-0028 | reviewed | no |
| EQ-OCC-0029 | reviewed | no |
| EQ-OCC-0030 | reviewed | no |
| EQ-OCC-0031 | reviewed-with-findings (R5-C-03) | no |
| EQ-OCC-0032 | reviewed-with-findings (R5-C-03) | no |
| EQ-OCC-0033 | reviewed | no |
| EQ-OCC-0034 | reviewed-with-findings (R5-C-15) | no |
| EQ-OCC-0035 | reviewed-with-findings (R5-C-03) | no |
| EQ-OCC-0036 | reviewed | no |
| EQ-OCC-0037 | reviewed | no |
| EQ-OCC-0038 | reviewed | no |
| EQ-OCC-0039 | reviewed | no |
| EQ-OCC-0040 | reviewed | no |
| EQ-OCC-0041 | reviewed | no |
| EQ-OCC-0042 | reviewed | no |
| EQ-OCC-0043 | reviewed | yes |
| EQ-OCC-0044 | reviewed | no |
| EQ-OCC-0045 | reviewed | no |
| EQ-OCC-0046 | reviewed-with-findings (R5-C-02) | no |
| EQ-OCC-0047 | reviewed | no |
| EQ-OCC-0048 | reviewed | no |
| EQ-OCC-0049 | reviewed | no |
| EQ-OCC-0050 | reviewed | no |
| EQ-OCC-0051 | reviewed | no |
| EQ-OCC-0052 | reviewed | no |
| EQ-OCC-0053 | reviewed | no |
| EQ-OCC-0054 | reviewed | no |
| EQ-OCC-0055 | reviewed | no |
| EQ-OCC-0056 | reviewed | yes |
| EQ-OCC-0057 | reviewed | no |
| EQ-OCC-0058 | reviewed-with-findings (R5-C-03) | no |
| EQ-OCC-0059 | reviewed | no |
| EQ-OCC-0060 | reviewed | no |
| EQ-OCC-0061 | reviewed | no |
| EQ-OCC-0062 | reviewed | no |
| EQ-OCC-0063 | reviewed | no |
| EQ-OCC-0064 | reviewed | no |
| EQ-OCC-0065 | reviewed | no |
| EQ-OCC-0066 | reviewed | no |
| EQ-OCC-0067 | reviewed-with-findings (R5-C-26) | no |
| EQ-OCC-0068 | reviewed | no |
| EQ-OCC-0069 | reviewed | no |
| EQ-OCC-0070 | reviewed | no |
| EQ-OCC-0071 | reviewed | no |
| EQ-OCC-0072 | reviewed | no |
| EQ-OCC-0073 | reviewed | yes |
| EQ-OCC-0074 | reviewed-with-findings (R5-C-02) | yes |
| EQ-MED-0001 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0002 | reviewed-with-findings (R5-C-02, R5-C-03) | no |
| EQ-MED-0003 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0004 | reviewed-with-findings (R5-C-02) | no |
| EQ-MED-0005 | reviewed-with-findings (R5-C-02) | no |
| EQ-MED-0006 | reviewed-with-findings (R5-C-02, R5-C-03) | no |
| EQ-MED-0007 | reviewed-with-findings (R5-C-02) | no |
| EQ-MED-0008 | reviewed-with-findings (R5-C-02, R5-C-03) | no |
| EQ-MED-0009 | reviewed-with-findings (R5-C-02, R5-C-03) | no |
| EQ-MED-0010 | reviewed-with-findings (R5-C-02, R5-C-04) | no |
| EQ-MED-0011 | reviewed-with-findings (R5-C-02) | no |
| EQ-MED-0012 | reviewed | no |
| EQ-MED-0013 | reviewed-with-findings (R5-C-02) | no |
| EQ-MED-0014 | reviewed-with-findings (R5-C-02, R5-C-03) | no |
| EQ-MED-0015 | reviewed-with-findings (R5-C-02, R5-C-03) | no |
| EQ-MED-0016 | reviewed-with-findings (R5-C-02) | no |
| EQ-MED-0017 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0018 | reviewed-with-findings (R5-C-02) | no |
| EQ-MED-0019 | reviewed-with-findings (R5-C-02, R5-C-03) | no |
| EQ-MED-0020 | reviewed-with-findings (R5-C-02) | no |
| EQ-MED-0021 | reviewed | no |
| EQ-MED-0022 | reviewed-with-findings (R5-C-02) | no |
| EQ-MED-0023 | reviewed-with-findings (R5-C-02) | no |
| EQ-MED-0024 | reviewed-with-findings (R5-C-02) | no |
| EQ-MED-0025 | reviewed | no |
| EQ-MED-0026 | reviewed-with-findings (R5-C-02) | no |
| EQ-MED-0027 | reviewed | no |
| EQ-MED-0028 | reviewed | no |
| EQ-MED-0029 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0030 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0031 | reviewed-with-findings (R5-C-02, R5-C-18) | no |
| EQ-MED-0032 | reviewed | no |
| EQ-MED-0033 | reviewed | no |
| EQ-MED-0034 | reviewed | no |
| EQ-MED-0035 | reviewed | no |
| EQ-MED-0036 | reviewed | no |
| EQ-MED-0037 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0038 | reviewed | no |
| EQ-MED-0039 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0040 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0041 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0042 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0043 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0044 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0045 | reviewed-with-findings (R5-C-03, R5-C-08) | yes |
| EQ-MED-0046 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0047 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0048 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0049 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0050 | reviewed-with-findings (R5-C-02) | no |
| EQ-MED-0051 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0052 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0053 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0054 | reviewed-with-findings (R5-C-02) | no |
| EQ-MED-0055 | reviewed-with-findings (R5-C-02) | no |
| EQ-MED-0056 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0057 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0058 | reviewed | no |
| EQ-MED-0059 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0060 | reviewed-with-findings (R5-C-02, R5-C-18) | no |
| EQ-MED-0061 | reviewed-with-findings (R5-C-02, R5-C-18) | no |
| EQ-MED-0062 | reviewed-with-findings (R5-C-02) | no |
| EQ-MED-0063 | reviewed-with-findings (R5-C-02, R5-C-18) | no |
| EQ-MED-0064 | reviewed-with-findings (R5-C-02) | no |
| EQ-MED-0065 | reviewed-with-findings (R5-C-02, R5-C-18) | no |
| EQ-MED-0066 | reviewed-with-findings (R5-C-18) | no |
| EQ-MED-0067 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0068 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0069 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0070 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0071 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0072 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0073 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0074 | reviewed | no |
| EQ-MED-0075 | reviewed-with-findings (R5-C-02, R5-C-18) | no |
| EQ-MED-0076 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0077 | reviewed-with-findings (R5-C-03, R5-C-18) | no |
| EQ-MED-0078 | reviewed-with-findings (R5-C-03) | no |
| EQ-MED-0079 | reviewed | no |
| EQ-MED-0080 | reviewed | no |
| EQ-MED-0081 | reviewed-with-findings (R5-C-25) | yes |
| EQ-EXP-0001 | reviewed | no |
| EQ-EXP-0002 | reviewed | no |
| EQ-EXP-0003 | reviewed-with-findings (R5-C-02) | no |
| EQ-EXP-0004 | reviewed-with-findings (R5-C-01) | yes |
| EQ-EXP-0005 | reviewed-with-findings (R5-C-02) | no |
| EQ-EXP-0006 | reviewed | no |
| EQ-EXP-0007 | reviewed-with-findings (R5-C-03) | no |
| EQ-EXP-0008 | reviewed-with-findings (R5-C-18) | no |
| EQ-EXP-0009 | reviewed | no |
| EQ-EXP-0010 | reviewed | no |
| EQ-EXP-0011 | reviewed | no |
| EQ-EXP-0012 | reviewed-with-findings (R5-C-08, R5-C-18) | no |
| EQ-EXP-0013 | reviewed-with-findings (R5-C-08) | no |
| EQ-EXP-0014 | reviewed-with-findings (R5-C-08) | no |
| EQ-EXP-0015 | reviewed-with-findings (R5-C-08) | no |
| EQ-EXP-0016 | reviewed-with-findings (R5-C-08) | no |
| EQ-EXP-0017 | reviewed | no |
| EQ-EXP-0018 | reviewed | no |
| EQ-EXP-0019 | reviewed-with-findings (R5-C-18) | no |
| EQ-EXP-0020 | reviewed-with-findings (R5-C-08, R5-C-18) | no |
| EQ-EXP-0021 | reviewed | no |
| EQ-EXP-0022 | reviewed | no |
| EQ-EXP-0023 | reviewed | no |
| EQ-EXP-0024 | reviewed | no |
| EQ-EXP-0025 | reviewed | no |
| EQ-EXP-0026 | reviewed-with-findings (R5-C-07) | yes |
| EQ-EXP-0027 | reviewed-with-findings (R5-C-03) | no |
| EQ-EXP-0028 | reviewed-with-findings (R5-C-03) | no |
| EQ-EXP-0029 | reviewed-with-findings (R5-C-24) | no |
| EQ-EXP-0030 | reviewed | no |
| EQ-EXP-0031 | reviewed | no |
| EQ-EXP-0032 | reviewed | no |
| EQ-EXP-0033 | reviewed | no |
| EQ-EXP-0034 | reviewed | no |
| EQ-EXP-0035 | reviewed | no |
| EQ-EXP-0036 | reviewed | no |
| EQ-EXP-0037 | reviewed | no |
| EQ-EXP-0038 | reviewed | no |
| EQ-EXP-0039 | reviewed | no |
| EQ-EXP-0040 | reviewed | no |
| EQ-EXP-0041 | reviewed | no |
| EQ-EXP-0042 | reviewed-with-findings (R5-C-17) | yes |
| EQ-EXP-0043 | reviewed-with-findings (R5-C-17) | yes |
| EQ-EXP-0044 | reviewed | no |
| EQ-EXP-0045 | reviewed | no |
| EQ-EXP-0046 | reviewed | no |
| EQ-EXP-0047 | reviewed | no |
| EQ-EXP-0048 | reviewed | no |
| EQ-EXP-0049 | reviewed | no |
| EQ-EXP-0050 | reviewed | no |
| EQ-EXP-0051 | reviewed | no |
| EQ-EXP-0052 | reviewed | no |
| EQ-EXP-0053 | reviewed-with-findings (R5-C-18) | no |
| EQ-EXP-0054 | reviewed-with-findings (R5-C-03) | no |
| EQ-EXP-0055 | reviewed-with-findings (R5-C-03) | no |
| EQ-EXP-0056 | reviewed | no |
| EQ-EXP-0057 | reviewed | no |
| EQ-EXP-0058 | reviewed | no |
| EQ-EXP-0059 | reviewed-with-findings (R5-C-18) | no |
| EQ-EXP-0060 | reviewed-with-findings (R5-C-05) | no |
| EQ-EXP-0061 | reviewed-with-findings (R5-C-02) | no |
| EQ-EXP-0062 | reviewed | no |
| EQ-EXP-0063 | reviewed | no |
| EQ-EXP-0064 | reviewed-with-findings (R5-C-02, R5-C-18) | no |
| EQ-EXP-0065 | reviewed-with-findings (R5-C-02, R5-C-18) | no |
| EQ-EXP-0066 | reviewed-with-findings (R5-C-02, R5-C-18) | no |
| EQ-EXP-0067 | reviewed-with-findings (R5-C-02, R5-C-18) | no |
| EQ-EXP-0068 | reviewed-with-findings (R5-C-02) | no |
| EQ-EXP-0069 | reviewed-with-findings (R5-C-02) | no |
| EQ-EXP-0070 | reviewed-with-findings (R5-C-02) | no |
| EQ-EXP-0071 | reviewed | yes |
| EQ-EXP-0072 | reviewed-with-findings (R5-C-02, R5-C-09) | yes |
| EQ-EXP-0073 | reviewed-with-findings (R5-C-02, R5-C-09) | yes |
| EQ-EXP-0074 | reviewed-with-findings (R5-C-02) | yes |
| EQ-EXP-0075 | reviewed-with-findings (R5-C-02, R5-C-09) | yes |
| EQ-EXP-0076 | reviewed-with-findings (R5-C-02, R5-C-09) | yes |
| EQ-EXP-0077 | reviewed-with-findings (R5-C-02) | yes |
| EQ-EXP-0078 | reviewed | no |
| EQ-EXP-0079 | reviewed-with-findings (R5-C-02, R5-C-18) | no |
| EQ-EXP-0080 | reviewed-with-findings (R5-C-02, R5-C-18) | no |
| EQ-EXP-0081 | reviewed | no |
| EQ-EXP-0082 | reviewed-with-findings (R5-C-02) | no |
| EQ-EXP-0083 | reviewed-with-findings (R5-C-02) | no |
| EQ-EXP-0084 | reviewed-with-findings (R5-C-02, R5-C-18) | no |

### Price observations (431)

| Record | Proposed reviewStatus | Source-checked |
|---|---|---|
| PR-COM-0001 | reviewed | yes |
| PR-COM-0002 | reviewed | yes |
| PR-COM-0003 | reviewed | yes |
| PR-COM-0004 | reviewed | yes |
| PR-COM-0005 | reviewed | yes |
| PR-COM-0006 | reviewed | yes |
| PR-COM-0007 | reviewed | yes |
| PR-COM-0008 | reviewed | no |
| PR-COM-0009 | reviewed | no |
| PR-COM-0010 | reviewed | no |
| PR-COM-0011 | reviewed | no |
| PR-COM-0012 | reviewed | no |
| PR-COM-0013 | reviewed | no |
| PR-COM-0014 | reviewed | no |
| PR-COM-0015 | reviewed | no |
| PR-COM-0016 | reviewed | no |
| PR-COM-0017 | reviewed | no |
| PR-COM-0018 | reviewed | no |
| PR-COM-0019 | reviewed | no |
| PR-COM-0020 | reviewed | no |
| PR-COM-0021 | reviewed | no |
| PR-COM-0022 | reviewed | no |
| PR-COM-0023 | reviewed-with-findings (R5-C-16) | no |
| PR-COM-0024 | reviewed | no |
| PR-COM-0025 | reviewed | no |
| PR-COM-0026 | reviewed | no |
| PR-COM-0027 | reviewed | no |
| PR-COM-0028 | reviewed | no |
| PR-COM-0029 | reviewed | no |
| PR-COM-0030 | reviewed | no |
| PR-COM-0031 | reviewed | no |
| PR-COM-0032 | reviewed | no |
| PR-COM-0033 | reviewed | no |
| PR-COM-0034 | reviewed | no |
| PR-COM-0035 | reviewed | no |
| PR-COM-0036 | reviewed | no |
| PR-COM-0037 | reviewed | no |
| PR-COM-0038 | reviewed | no |
| PR-COM-0039 | reviewed | no |
| PR-COM-0040 | reviewed | no |
| PR-COM-0041 | reviewed | no |
| PR-COM-0042 | reviewed | no |
| PR-COM-0043 | reviewed | no |
| PR-COM-0044 | reviewed | no |
| PR-COM-0045 | reviewed | no |
| PR-COM-0046 | reviewed | no |
| PR-COM-0047 | reviewed | no |
| PR-COM-0048 | reviewed | no |
| PR-COM-0049 | reviewed | no |
| PR-COM-0050 | reviewed | no |
| PR-COM-0051 | reviewed | no |
| PR-COM-0052 | reviewed | no |
| PR-COM-0053 | reviewed-with-findings (R5-C-14) | no |
| PR-COM-0054 | reviewed | yes |
| PR-COM-0055 | reviewed | no |
| PR-COM-0056 | reviewed | no |
| PR-COM-0057 | reviewed | no |
| PR-COM-0058 | reviewed | no |
| PR-COM-0059 | reviewed | no |
| PR-COM-0060 | reviewed | no |
| PR-COM-0061 | reviewed | no |
| PR-COM-0062 | reviewed | no |
| PR-COM-0063 | reviewed | no |
| PR-COM-0064 | reviewed | no |
| PR-COM-0065 | reviewed | no |
| PR-COM-0066 | reviewed | no |
| PR-COM-0067 | reviewed | no |
| PR-COM-0068 | reviewed | no |
| PR-COM-0069 | reviewed | no |
| PR-COM-0070 | reviewed | no |
| PR-COM-0071 | reviewed-with-findings (R5-C-22) | no |
| PR-COM-0072 | reviewed-with-findings (R5-C-22) | no |
| PR-COM-0073 | reviewed | yes |
| PR-COM-0074 | reviewed | no |
| PR-COM-0075 | reviewed | no |
| PR-COM-0076 | reviewed | no |
| PR-COM-0077 | reviewed | no |
| PR-COM-0078 | reviewed | yes |
| PR-COM-0079 | reviewed | yes |
| PR-COM-0080 | reviewed | yes |
| PR-COM-0081 | reviewed-with-findings (R5-C-12) | yes |
| PR-COM-0082 | reviewed-with-findings (R5-C-12) | yes |
| PR-COM-0083 | reviewed-with-findings (R5-C-12) | yes |
| PR-COM-0084 | reviewed-with-findings (R5-C-12) | yes |
| PR-COM-0085 | reviewed | yes |
| PR-COM-0086 | reviewed | yes |
| PR-COM-0087 | reviewed | yes |
| PR-TRN-0001 | reviewed | no |
| PR-TRN-0002 | reviewed | no |
| PR-TRN-0003 | reviewed | no |
| PR-TRN-0004 | reviewed | no |
| PR-TRN-0005 | reviewed | no |
| PR-TRN-0006 | reviewed | no |
| PR-TRN-0007 | reviewed-with-findings (R5-C-04) | no |
| PR-TRN-0008 | reviewed-with-findings (R5-C-04) | no |
| PR-TRN-0009 | reviewed-with-findings (R5-C-04) | no |
| PR-TRN-0010 | reviewed-with-findings (R5-C-04) | no |
| PR-TRN-0011 | reviewed-with-findings (R5-C-04) | no |
| PR-TRN-0012 | reviewed-with-findings (R5-C-04) | no |
| PR-TRN-0013 | reviewed-with-findings (R5-C-04) | no |
| PR-TRN-0014 | reviewed | no |
| PR-TRN-0015 | reviewed | no |
| PR-TRN-0016 | reviewed | no |
| PR-TRN-0017 | reviewed | no |
| PR-TRN-0018 | reviewed | no |
| PR-TRN-0019 | reviewed | no |
| PR-TRN-0020 | reviewed | no |
| PR-TRN-0021 | reviewed | no |
| PR-TRN-0022 | reviewed | no |
| PR-TRN-0023 | reviewed-with-findings (R5-C-13) | no |
| PR-TRN-0024 | reviewed-with-findings (R5-C-13) | no |
| PR-TRN-0025 | reviewed-with-findings (R5-C-13) | no |
| PR-TRN-0026 | reviewed-with-findings (R5-C-13) | no |
| PR-TRN-0027 | reviewed-with-findings (R5-C-13) | no |
| PR-TRN-0028 | reviewed-with-findings (R5-C-13) | no |
| PR-TRN-0029 | reviewed-with-findings (R5-C-13) | no |
| PR-TRN-0030 | reviewed-with-findings (R5-C-13) | no |
| PR-TRN-0031 | reviewed-with-findings (R5-C-13) | no |
| PR-TRN-0032 | reviewed-with-findings (R5-C-13) | no |
| PR-TRN-0033 | reviewed-with-findings (R5-C-13) | no |
| PR-TRN-0034 | reviewed-with-findings (R5-C-04) | no |
| PR-TRN-0035 | reviewed-with-findings (R5-C-04) | no |
| PR-TRN-0036 | reviewed-with-findings (R5-C-04) | no |
| PR-TRN-0037 | reviewed | no |
| PR-TRN-0038 | reviewed-with-findings (R5-C-04) | no |
| PR-TRN-0039 | reviewed-with-findings (R5-C-04) | no |
| PR-TRN-0040 | reviewed | no |
| PR-TRN-0041 | reviewed | no |
| PR-TRN-0042 | reviewed | no |
| PR-TRN-0043 | reviewed | no |
| PR-TRN-0044 | reviewed | no |
| PR-TRN-0045 | reviewed | no |
| PR-TRN-0046 | reviewed-with-findings (R5-C-19) | no |
| PR-TRN-0047 | reviewed-with-findings (R5-C-19) | no |
| PR-TRN-0048 | reviewed | no |
| PR-TRN-0049 | reviewed | no |
| PR-TRN-0050 | reviewed | no |
| PR-TRN-0051 | reviewed-with-findings (R5-C-19) | yes |
| PR-TRN-0052 | reviewed-with-findings (R5-C-19) | yes |
| PR-TRN-0053 | reviewed-with-findings (R5-C-19) | yes |
| PR-TRN-0054 | reviewed-with-findings (R5-C-19) | yes |
| PR-TRN-0055 | reviewed-with-findings (R5-C-19) | yes |
| PR-TRN-0056 | reviewed-with-findings (R5-C-19) | yes |
| PR-TRN-0057 | reviewed | no |
| PR-TRN-0058 | reviewed | no |
| PR-TRN-0059 | reviewed | no |
| PR-TRN-0060 | reviewed | no |
| PR-TRN-0061 | reviewed | no |
| PR-TRN-0062 | reviewed | no |
| PR-TRN-0063 | reviewed | no |
| PR-TRN-0064 | reviewed | no |
| PR-TRN-0065 | reviewed | no |
| PR-TRN-0066 | reviewed | no |
| PR-TRN-0067 | reviewed | no |
| PR-TRN-0068 | reviewed | no |
| PR-TRN-0069 | reviewed | no |
| PR-TRN-0070 | reviewed | no |
| PR-TRN-0071 | reviewed | no |
| PR-TRN-0072 | reviewed | no |
| PR-TRN-0073 | reviewed | yes |
| PR-TRN-0074 | reviewed-with-findings (R5-C-20) | yes |
| PR-TRN-0075 | reviewed | yes |
| PR-TRN-0076 | reviewed | yes |
| PR-TRN-0077 | reviewed | no |
| PR-TRN-0078 | reviewed | no |
| PR-TRN-0079 | reviewed | no |
| PR-TRN-0080 | reviewed | no |
| PR-TRN-0081 | reviewed | yes |
| PR-TRN-0082 | reviewed | no |
| PR-TRN-0083 | reviewed | no |
| PR-TRN-0084 | reviewed | no |
| PR-TRN-0085 | reviewed | no |
| PR-TRN-0086 | reviewed | no |
| PR-TRN-0087 | reviewed | no |
| PR-TRN-0088 | reviewed | no |
| PR-TRN-0089 | reviewed | yes |
| PR-TRN-0090 | reviewed | yes |
| PR-TRN-0091 | reviewed | yes |
| PR-TRN-0092 | reviewed | no |
| PR-TRN-0093 | reviewed | no |
| PR-TRN-0094 | reviewed | no |
| PR-TRN-0095 | reviewed | no |
| PR-TRN-0096 | reviewed | no |
| PR-TRN-0097 | reviewed | no |
| PR-TRN-0098 | reviewed | no |
| PR-TRN-0099 | reviewed | no |
| PR-TRN-0100 | reviewed | no |
| PR-TRN-0101 | reviewed | no |
| PR-TRN-0102 | reviewed | yes |
| PR-TRN-0103 | reviewed | yes |
| PR-TRN-0104 | reviewed | no |
| PR-TRN-0105 | reviewed | no |
| PR-TRN-0106 | reviewed | no |
| PR-TRN-0107 | reviewed | yes |
| PR-TRN-0108 | reviewed-with-findings (R5-C-19) | yes |
| PR-TRN-0109 | reviewed-with-findings (R5-C-19) | yes |
| PR-TRN-0110 | reviewed | no |
| PR-OCC-0001 | reviewed | no |
| PR-OCC-0002 | reviewed | no |
| PR-OCC-0003 | reviewed | no |
| PR-OCC-0004 | reviewed | no |
| PR-OCC-0005 | reviewed | no |
| PR-OCC-0006 | reviewed | no |
| PR-OCC-0007 | reviewed | no |
| PR-OCC-0008 | reviewed | no |
| PR-OCC-0009 | reviewed | no |
| PR-OCC-0010 | reviewed | no |
| PR-OCC-0011 | reviewed | no |
| PR-OCC-0012 | reviewed | no |
| PR-OCC-0013 | reviewed | no |
| PR-OCC-0014 | reviewed | no |
| PR-OCC-0015 | reviewed | no |
| PR-OCC-0016 | reviewed | no |
| PR-OCC-0017 | reviewed | no |
| PR-OCC-0018 | reviewed | no |
| PR-OCC-0019 | reviewed | no |
| PR-OCC-0020 | reviewed | no |
| PR-OCC-0021 | reviewed | no |
| PR-OCC-0022 | reviewed | no |
| PR-OCC-0023 | reviewed | no |
| PR-OCC-0024 | reviewed | no |
| PR-OCC-0025 | reviewed | no |
| PR-OCC-0026 | reviewed-with-findings (R5-C-14) | no |
| PR-OCC-0027 | reviewed | no |
| PR-OCC-0028 | reviewed | no |
| PR-OCC-0029 | reviewed | no |
| PR-OCC-0030 | reviewed | no |
| PR-OCC-0031 | reviewed-with-findings (R5-C-20, R5-C-25) | no |
| PR-OCC-0032 | reviewed | no |
| PR-OCC-0033 | reviewed | yes |
| PR-OCC-0034 | reviewed | yes |
| PR-OCC-0035 | reviewed | yes |
| PR-OCC-0036 | reviewed | yes |
| PR-OCC-0037 | reviewed | yes |
| PR-OCC-0038 | reviewed | yes |
| PR-OCC-0039 | reviewed | yes |
| PR-OCC-0040 | reviewed | yes |
| PR-OCC-0041 | reviewed | no |
| PR-OCC-0042 | reviewed | no |
| PR-OCC-0043 | reviewed | no |
| PR-OCC-0044 | reviewed | no |
| PR-OCC-0045 | reviewed | no |
| PR-OCC-0046 | reviewed | no |
| PR-OCC-0047 | reviewed | no |
| PR-OCC-0048 | reviewed | no |
| PR-OCC-0049 | reviewed | no |
| PR-OCC-0050 | reviewed | no |
| PR-OCC-0051 | reviewed | no |
| PR-OCC-0052 | reviewed | no |
| PR-OCC-0053 | reviewed | yes |
| PR-OCC-0054 | reviewed | no |
| PR-OCC-0055 | reviewed | no |
| PR-OCC-0056 | reviewed | no |
| PR-OCC-0057 | reviewed | no |
| PR-OCC-0058 | reviewed | no |
| PR-OCC-0059 | reviewed | no |
| PR-OCC-0060 | reviewed | yes |
| PR-OCC-0062 | reviewed | yes |
| PR-OCC-0063 | reviewed | yes |
| PR-OCC-0064 | reviewed | no |
| PR-OCC-0065 | reviewed | no |
| PR-OCC-0066 | reviewed | no |
| PR-OCC-0067 | reviewed | no |
| PR-OCC-0068 | reviewed | no |
| PR-OCC-0069 | reviewed | yes |
| PR-OCC-0070 | reviewed | no |
| PR-OCC-0071 | reviewed | no |
| PR-OCC-0072 | reviewed-with-findings (R5-C-20) | no |
| PR-OCC-0073 | reviewed | no |
| PR-OCC-0074 | reviewed | no |
| PR-OCC-0075 | reviewed | yes |
| PR-OCC-0076 | reviewed | no |
| PR-OCC-0077 | reviewed | no |
| PR-OCC-0078 | reviewed | no |
| PR-OCC-0079 | reviewed | no |
| PR-OCC-0080 | reviewed | no |
| PR-OCC-0081 | reviewed | no |
| PR-OCC-0082 | reviewed | no |
| PR-OCC-0083 | reviewed-with-findings (R5-C-19) | yes |
| PR-OCC-0084 | reviewed-with-findings (R5-C-19) | yes |
| PR-OCC-0085 | reviewed | no |
| PR-MED-0001 | reviewed | no |
| PR-MED-0002 | reviewed | no |
| PR-MED-0003 | reviewed | no |
| PR-MED-0004 | reviewed | no |
| PR-MED-0005 | reviewed | no |
| PR-MED-0006 | reviewed | no |
| PR-MED-0007 | reviewed | no |
| PR-MED-0008 | reviewed | no |
| PR-MED-0009 | reviewed-with-findings (R5-C-11) | no |
| PR-MED-0010 | reviewed-with-findings (R5-C-11) | no |
| PR-MED-0011 | reviewed | no |
| PR-MED-0012 | reviewed-with-findings (R5-C-11) | no |
| PR-MED-0013 | reviewed-with-findings (R5-C-11) | no |
| PR-MED-0014 | reviewed | no |
| PR-MED-0015 | reviewed | no |
| PR-MED-0016 | reviewed | no |
| PR-MED-0017 | reviewed-with-findings (R5-C-11) | no |
| PR-MED-0018 | reviewed | no |
| PR-MED-0019 | reviewed | no |
| PR-MED-0020 | reviewed-with-findings (R5-C-11) | no |
| PR-MED-0021 | reviewed | no |
| PR-MED-0022 | reviewed | no |
| PR-MED-0023 | reviewed | no |
| PR-MED-0024 | reviewed | no |
| PR-MED-0025 | reviewed | no |
| PR-MED-0026 | reviewed | no |
| PR-MED-0027 | reviewed | no |
| PR-MED-0028 | reviewed-with-findings (R5-C-11) | no |
| PR-MED-0029 | reviewed | no |
| PR-MED-0030 | reviewed | no |
| PR-MED-0031 | reviewed-with-findings (R5-C-11) | no |
| PR-MED-0032 | reviewed | no |
| PR-MED-0033 | reviewed | no |
| PR-MED-0034 | reviewed | no |
| PR-MED-0035 | reviewed | no |
| PR-MED-0036 | reviewed | no |
| PR-MED-0037 | reviewed | no |
| PR-MED-0038 | reviewed | no |
| PR-MED-0039 | reviewed | no |
| PR-MED-0040 | reviewed | no |
| PR-MED-0041 | reviewed | no |
| PR-MED-0042 | reviewed | no |
| PR-MED-0043 | reviewed | no |
| PR-MED-0044 | reviewed | no |
| PR-MED-0045 | reviewed | no |
| PR-MED-0046 | reviewed | no |
| PR-MED-0047 | reviewed | no |
| PR-MED-0048 | reviewed | no |
| PR-MED-0049 | reviewed | no |
| PR-MED-0050 | reviewed | no |
| PR-MED-0051 | reviewed | no |
| PR-MED-0052 | reviewed | no |
| PR-MED-0053 | reviewed | no |
| PR-MED-0054 | reviewed | no |
| PR-MED-0055 | reviewed | no |
| PR-MED-0056 | reviewed | yes |
| PR-MED-0057 | reviewed | yes |
| PR-MED-0058 | reviewed-with-findings (R5-C-20) | yes |
| PR-MED-0059 | reviewed | yes |
| PR-MED-0060 | reviewed | no |
| PR-MED-0061 | reviewed | no |
| PR-MED-0062 | reviewed | yes |
| PR-MED-0063 | reviewed | no |
| PR-MED-0064 | reviewed-with-findings (R5-C-20) | yes |
| PR-MED-0065 | reviewed | no |
| PR-MED-0066 | reviewed | yes |
| PR-MED-0067 | reviewed | no |
| PR-MED-0068 | reviewed | no |
| PR-MED-0069 | reviewed | no |
| PR-MED-0070 | reviewed | no |
| PR-MED-0071 | reviewed | no |
| PR-EXP-0001 | reviewed | no |
| PR-EXP-0002 | reviewed | no |
| PR-EXP-0003 | reviewed | yes |
| PR-EXP-0004 | reviewed | yes |
| PR-EXP-0005 | reviewed-with-findings (R5-C-01) | yes |
| PR-EXP-0006 | reviewed | yes |
| PR-EXP-0007 | reviewed | no |
| PR-EXP-0008 | reviewed | no |
| PR-EXP-0009 | reviewed | no |
| PR-EXP-0010 | reviewed | no |
| PR-EXP-0011 | reviewed | yes |
| PR-EXP-0012 | reviewed | yes |
| PR-EXP-0013 | reviewed | yes |
| PR-EXP-0014 | reviewed | yes |
| PR-EXP-0015 | reviewed | yes |
| PR-EXP-0016 | reviewed | yes |
| PR-EXP-0017 | reviewed | yes |
| PR-EXP-0018 | reviewed | yes |
| PR-EXP-0019 | reviewed | no |
| PR-EXP-0020 | reviewed | no |
| PR-EXP-0021 | reviewed | no |
| PR-EXP-0022 | reviewed | no |
| PR-EXP-0023 | reviewed | no |
| PR-EXP-0024 | reviewed | no |
| PR-EXP-0025 | reviewed | no |
| PR-EXP-0026 | reviewed | no |
| PR-EXP-0027 | reviewed | no |
| PR-EXP-0028 | reviewed | no |
| PR-EXP-0029 | reviewed | no |
| PR-EXP-0030 | reviewed | no |
| PR-EXP-0031 | reviewed | no |
| PR-EXP-0032 | reviewed | no |
| PR-EXP-0033 | reviewed | no |
| PR-EXP-0034 | reviewed | no |
| PR-EXP-0035 | reviewed | no |
| PR-EXP-0036 | reviewed | no |
| PR-EXP-0037 | reviewed | no |
| PR-EXP-0038 | reviewed | no |
| PR-EXP-0039 | reviewed | no |
| PR-EXP-0040 | reviewed | no |
| PR-EXP-0041 | reviewed | no |
| PR-EXP-0042 | reviewed | no |
| PR-EXP-0043 | reviewed | no |
| PR-EXP-0044 | reviewed | no |
| PR-EXP-0045 | reviewed | no |
| PR-EXP-0046 | reviewed | no |
| PR-EXP-0047 | reviewed | no |
| PR-EXP-0048 | reviewed | no |
| PR-EXP-0049 | reviewed | no |
| PR-EXP-0050 | reviewed | no |
| PR-EXP-0051 | reviewed | no |
| PR-EXP-0052 | reviewed | no |
| PR-EXP-0053 | reviewed-with-findings (R5-C-17) | yes |
| PR-EXP-0054 | reviewed | no |
| PR-EXP-0055 | reviewed | no |
| PR-EXP-0056 | reviewed | no |
| PR-EXP-0057 | reviewed | no |
| PR-EXP-0058 | reviewed | no |
| PR-EXP-0059 | reviewed | no |
| PR-EXP-0060 | reviewed | no |
| PR-EXP-0061 | reviewed | no |
| PR-EXP-0062 | reviewed | no |
| PR-EXP-0063 | reviewed | no |
| PR-EXP-0064 | reviewed | no |
| PR-EXP-0065 | reviewed | no |
| PR-EXP-0066 | reviewed | no |
| PR-EXP-0067 | reviewed | no |
| PR-EXP-0068 | reviewed | no |
| PR-EXP-0069 | reviewed | yes |
| PR-EXP-0070 | reviewed | no |
| PR-EXP-0071 | reviewed | yes |
| PR-EXP-0072 | reviewed | yes |
| PR-EXP-0073 | reviewed | yes |
| PR-EXP-0074 | reviewed-with-findings (R5-C-07) | yes |
| PR-EXP-0075 | reviewed | yes |
| PR-EXP-0076 | reviewed | yes |
| PR-EXP-0077 | reviewed | no |
| PR-EXP-0078 | reviewed | no |
| PR-EXP-0079 | reviewed | no |

### Availability observations (68)

| Record | Proposed reviewStatus | Source-checked |
|---|---|---|
| AV-COM-0001 | reviewed | no |
| AV-COM-0002 | reviewed | no |
| AV-COM-0003 | reviewed | no |
| AV-COM-0004 | reviewed | no |
| AV-COM-0005 | reviewed | no |
| AV-COM-0006 | reviewed | no |
| AV-COM-0007 | reviewed | no |
| AV-COM-0008 | reviewed | no |
| AV-COM-0009 | reviewed | no |
| AV-COM-0010 | reviewed | no |
| AV-COM-0011 | reviewed | no |
| AV-COM-0012 | reviewed | no |
| AV-COM-0013 | reviewed | no |
| AV-COM-0014 | reviewed | no |
| AV-COM-0015 | reviewed | no |
| AV-TRN-0001 | reviewed | no |
| AV-TRN-0002 | reviewed | no |
| AV-TRN-0003 | reviewed | no |
| AV-TRN-0004 | reviewed | no |
| AV-TRN-0005 | reviewed | no |
| AV-TRN-0006 | reviewed | no |
| AV-TRN-0007 | reviewed | no |
| AV-TRN-0008 | reviewed | no |
| AV-TRN-0009 | reviewed | no |
| AV-TRN-0010 | reviewed | no |
| AV-TRN-0011 | reviewed | no |
| AV-TRN-0012 | reviewed | no |
| AV-TRN-0013 | reviewed-with-findings (R5-C-25) | no |
| AV-TRN-0014 | reviewed | no |
| AV-TRN-0015 | reviewed | no |
| AV-TRN-0016 | reviewed | no |
| AV-TRN-0017 | reviewed | no |
| AV-TRN-0018 | reviewed | no |
| AV-TRN-0019 | reviewed | no |
| AV-OCC-0001 | reviewed-with-findings (R5-C-18) | no |
| AV-OCC-0002 | reviewed | no |
| AV-OCC-0003 | reviewed | no |
| AV-OCC-0004 | reviewed | no |
| AV-OCC-0005 | reviewed | no |
| AV-OCC-0006 | reviewed | no |
| AV-OCC-0007 | reviewed | no |
| AV-OCC-0008 | reviewed | no |
| AV-OCC-0009 | reviewed | no |
| AV-OCC-0010 | reviewed | no |
| AV-MED-0001 | reviewed | no |
| AV-MED-0002 | reviewed | no |
| AV-MED-0003 | reviewed | no |
| AV-MED-0004 | reviewed | no |
| AV-MED-0005 | reviewed | no |
| AV-MED-0006 | reviewed | no |
| AV-MED-0007 | reviewed | no |
| AV-MED-0008 | reviewed | no |
| AV-MED-0009 | reviewed | no |
| AV-MED-0010 | reviewed | no |
| AV-EXP-0001 | reviewed | no |
| AV-EXP-0002 | reviewed | no |
| AV-EXP-0003 | reviewed-with-findings (R5-C-25) | no |
| AV-EXP-0004 | reviewed | no |
| AV-EXP-0005 | reviewed-with-findings (R5-C-05) | no |
| AV-EXP-0006 | reviewed | no |
| AV-EXP-0007 | reviewed | no |
| AV-EXP-0008 | reviewed | no |
| AV-EXP-0009 | reviewed | no |
| AV-EXP-0010 | reviewed | no |
| AV-EXP-0011 | reviewed | no |
| AV-EXP-0012 | reviewed | no |
| AV-EXP-0013 | reviewed | yes |
| AV-EXP-0014 | reviewed | no |

### Relationships (413)

| Record | Proposed reviewStatus | Source-checked |
|---|---|---|
| REL-COM-0001 | reviewed | no |
| REL-COM-0002 | reviewed | no |
| REL-COM-0003 | reviewed | no |
| REL-COM-0004 | reviewed | no |
| REL-COM-0005 | reviewed | no |
| REL-COM-0006 | reviewed | no |
| REL-COM-0007 | reviewed | no |
| REL-COM-0008 | reviewed | no |
| REL-COM-0009 | reviewed | no |
| REL-COM-0010 | reviewed | no |
| REL-COM-0011 | reviewed | no |
| REL-COM-0012 | reviewed | no |
| REL-COM-0013 | reviewed | no |
| REL-COM-0014 | reviewed | no |
| REL-COM-0015 | reviewed | no |
| REL-COM-0016 | reviewed | no |
| REL-COM-0017 | reviewed | no |
| REL-COM-0018 | reviewed | no |
| REL-COM-0019 | reviewed | no |
| REL-COM-0020 | reviewed | no |
| REL-COM-0021 | reviewed | no |
| REL-COM-0022 | reviewed | no |
| REL-COM-0023 | reviewed | no |
| REL-COM-0024 | reviewed | no |
| REL-COM-0025 | reviewed | no |
| REL-COM-0026 | reviewed | no |
| REL-COM-0027 | reviewed | no |
| REL-COM-0028 | reviewed | no |
| REL-COM-0029 | reviewed | no |
| REL-COM-0030 | reviewed | no |
| REL-COM-0031 | reviewed-with-findings (R5-C-14) | no |
| REL-COM-0032 | reviewed | no |
| REL-COM-0033 | reviewed | no |
| REL-COM-0034 | reviewed | no |
| REL-COM-0035 | reviewed | no |
| REL-COM-0036 | reviewed | no |
| REL-COM-0037 | reviewed | no |
| REL-COM-0038 | reviewed | no |
| REL-COM-0039 | reviewed | no |
| REL-COM-0040 | reviewed | no |
| REL-COM-0041 | reviewed | no |
| REL-COM-0042 | reviewed | no |
| REL-COM-0043 | reviewed | no |
| REL-COM-0044 | reviewed | no |
| REL-COM-0045 | reviewed | no |
| REL-COM-0046 | reviewed | no |
| REL-COM-0047 | reviewed | no |
| REL-COM-0048 | reviewed | no |
| REL-COM-0049 | reviewed | no |
| REL-COM-0050 | reviewed | no |
| REL-COM-0051 | reviewed | no |
| REL-COM-0052 | reviewed | no |
| REL-COM-0053 | reviewed-with-findings (R5-C-21) | no |
| REL-COM-0054 | reviewed | no |
| REL-COM-0055 | reviewed | no |
| REL-COM-0056 | reviewed | no |
| REL-COM-0057 | reviewed-with-findings (R5-C-21) | no |
| REL-COM-0058 | reviewed-with-findings (R5-C-21) | no |
| REL-COM-0059 | reviewed-with-findings (R5-C-21) | no |
| REL-COM-0060 | reviewed-with-findings (R5-C-21) | no |
| REL-COM-0061 | reviewed-with-findings (R5-C-21) | no |
| REL-COM-0062 | reviewed | no |
| REL-COM-0063 | reviewed | no |
| REL-COM-0064 | reviewed | no |
| REL-COM-0065 | reviewed | no |
| REL-COM-0066 | reviewed | no |
| REL-COM-0067 | reviewed | no |
| REL-COM-0068 | reviewed | no |
| REL-COM-0069 | reviewed | no |
| REL-COM-0070 | reviewed | no |
| REL-COM-0071 | reviewed | no |
| REL-COM-0072 | reviewed | no |
| REL-COM-0073 | reviewed-with-findings (R5-C-21) | no |
| REL-COM-0074 | reviewed | no |
| REL-COM-0075 | reviewed | no |
| REL-COM-0076 | reviewed | no |
| REL-COM-0077 | reviewed | no |
| REL-COM-0078 | reviewed | no |
| REL-COM-0079 | reviewed | no |
| REL-COM-0080 | reviewed | no |
| REL-COM-0081 | reviewed | no |
| REL-COM-0082 | reviewed | no |
| REL-COM-0083 | reviewed | no |
| REL-COM-0084 | reviewed | no |
| REL-COM-0085 | reviewed | no |
| REL-COM-0086 | reviewed | no |
| REL-COM-0087 | reviewed | no |
| REL-COM-0088 | reviewed | no |
| REL-COM-0089 | reviewed | no |
| REL-COM-0091 | reviewed | no |
| REL-COM-0092 | reviewed | no |
| REL-COM-0093 | reviewed | no |
| REL-COM-0094 | reviewed | no |
| REL-COM-0095 | reviewed | no |
| REL-COM-0096 | reviewed | no |
| REL-COM-0097 | reviewed | no |
| REL-COM-0098 | reviewed | no |
| REL-TRN-0001 | reviewed | no |
| REL-TRN-0002 | reviewed | no |
| REL-TRN-0003 | reviewed | no |
| REL-TRN-0004 | reviewed | no |
| REL-TRN-0005 | reviewed | no |
| REL-TRN-0006 | reviewed | no |
| REL-TRN-0007 | reviewed | no |
| REL-TRN-0008 | reviewed | no |
| REL-TRN-0009 | reviewed | no |
| REL-TRN-0010 | reviewed | no |
| REL-TRN-0011 | reviewed | no |
| REL-TRN-0012 | reviewed | no |
| REL-TRN-0013 | reviewed | no |
| REL-TRN-0014 | reviewed | no |
| REL-TRN-0015 | reviewed | no |
| REL-TRN-0016 | reviewed | no |
| REL-TRN-0017 | reviewed | no |
| REL-TRN-0018 | reviewed | no |
| REL-TRN-0019 | reviewed | no |
| REL-TRN-0020 | reviewed | no |
| REL-TRN-0021 | reviewed | no |
| REL-TRN-0022 | reviewed | no |
| REL-TRN-0023 | reviewed | no |
| REL-TRN-0024 | reviewed | no |
| REL-TRN-0025 | reviewed | no |
| REL-TRN-0026 | reviewed | no |
| REL-TRN-0027 | reviewed | no |
| REL-TRN-0028 | reviewed | no |
| REL-TRN-0029 | reviewed | no |
| REL-TRN-0030 | reviewed | no |
| REL-TRN-0031 | reviewed | no |
| REL-TRN-0032 | reviewed | no |
| REL-TRN-0033 | reviewed | no |
| REL-TRN-0034 | reviewed | no |
| REL-TRN-0035 | reviewed | no |
| REL-TRN-0036 | reviewed | no |
| REL-TRN-0037 | reviewed | no |
| REL-TRN-0038 | reviewed | no |
| REL-TRN-0039 | reviewed | no |
| REL-TRN-0040 | reviewed | no |
| REL-TRN-0041 | reviewed | no |
| REL-TRN-0042 | reviewed | no |
| REL-TRN-0043 | reviewed | no |
| REL-TRN-0044 | reviewed | no |
| REL-TRN-0045 | reviewed | no |
| REL-TRN-0046 | reviewed | no |
| REL-TRN-0047 | reviewed | no |
| REL-TRN-0048 | reviewed | no |
| REL-TRN-0049 | reviewed | no |
| REL-TRN-0050 | reviewed | no |
| REL-TRN-0051 | reviewed | no |
| REL-TRN-0052 | reviewed | no |
| REL-TRN-0053 | reviewed | no |
| REL-TRN-0054 | reviewed | no |
| REL-TRN-0055 | reviewed | no |
| REL-TRN-0056 | reviewed | no |
| REL-TRN-0057 | reviewed | no |
| REL-TRN-0058 | reviewed | no |
| REL-TRN-0059 | reviewed | no |
| REL-TRN-0060 | reviewed | no |
| REL-TRN-0061 | reviewed | no |
| REL-TRN-0062 | reviewed | no |
| REL-TRN-0063 | reviewed | no |
| REL-TRN-0064 | reviewed | no |
| REL-TRN-0065 | reviewed | no |
| REL-TRN-0066 | reviewed | no |
| REL-TRN-0067 | reviewed | no |
| REL-TRN-0068 | reviewed | no |
| REL-TRN-0069 | reviewed | no |
| REL-TRN-0070 | reviewed | no |
| REL-TRN-0071 | reviewed | no |
| REL-TRN-0072 | reviewed | no |
| REL-OCC-0001 | reviewed | no |
| REL-OCC-0002 | reviewed | no |
| REL-OCC-0003 | reviewed | no |
| REL-OCC-0004 | reviewed | no |
| REL-OCC-0005 | reviewed | no |
| REL-OCC-0006 | reviewed | no |
| REL-OCC-0007 | reviewed | no |
| REL-OCC-0008 | reviewed | no |
| REL-OCC-0009 | reviewed | no |
| REL-OCC-0010 | reviewed | no |
| REL-OCC-0011 | reviewed | no |
| REL-OCC-0012 | reviewed | no |
| REL-OCC-0013 | reviewed | no |
| REL-OCC-0014 | reviewed | no |
| REL-OCC-0015 | reviewed | no |
| REL-OCC-0016 | reviewed | no |
| REL-OCC-0017 | reviewed | no |
| REL-OCC-0018 | reviewed | no |
| REL-OCC-0019 | reviewed | no |
| REL-OCC-0020 | reviewed | no |
| REL-OCC-0021 | reviewed-with-findings (R5-C-21) | no |
| REL-OCC-0022 | reviewed | no |
| REL-OCC-0023 | reviewed | no |
| REL-OCC-0024 | reviewed | no |
| REL-OCC-0025 | reviewed | no |
| REL-OCC-0026 | reviewed | no |
| REL-OCC-0027 | reviewed | no |
| REL-OCC-0028 | reviewed | no |
| REL-OCC-0029 | reviewed | no |
| REL-OCC-0030 | reviewed | no |
| REL-OCC-0031 | reviewed | no |
| REL-OCC-0032 | reviewed | no |
| REL-OCC-0033 | reviewed | no |
| REL-OCC-0034 | reviewed | no |
| REL-OCC-0035 | reviewed | no |
| REL-OCC-0036 | reviewed | no |
| REL-OCC-0037 | reviewed | no |
| REL-OCC-0038 | reviewed | no |
| REL-OCC-0039 | reviewed | no |
| REL-OCC-0040 | reviewed | no |
| REL-OCC-0041 | reviewed | no |
| REL-OCC-0042 | reviewed | no |
| REL-OCC-0043 | reviewed | no |
| REL-OCC-0044 | reviewed | no |
| REL-OCC-0045 | reviewed | no |
| REL-OCC-0046 | reviewed | no |
| REL-OCC-0047 | reviewed | no |
| REL-OCC-0048 | reviewed | no |
| REL-OCC-0049 | reviewed | no |
| REL-OCC-0050 | reviewed | no |
| REL-OCC-0051 | reviewed | no |
| REL-OCC-0052 | reviewed | no |
| REL-OCC-0053 | reviewed | no |
| REL-OCC-0054 | reviewed | no |
| REL-OCC-0055 | reviewed-with-findings (R5-C-21) | no |
| REL-OCC-0056 | reviewed | no |
| REL-OCC-0057 | reviewed | no |
| REL-OCC-0058 | reviewed | no |
| REL-OCC-0060 | reviewed | no |
| REL-OCC-0061 | reviewed | no |
| REL-OCC-0062 | reviewed | no |
| REL-OCC-0063 | reviewed | no |
| REL-OCC-0065 | reviewed | no |
| REL-OCC-0066 | reviewed | no |
| REL-OCC-0067 | reviewed | no |
| REL-OCC-0068 | reviewed | no |
| REL-OCC-0069 | reviewed | no |
| REL-OCC-0070 | reviewed | no |
| REL-OCC-0071 | reviewed | no |
| REL-OCC-0072 | reviewed | no |
| REL-OCC-0073 | reviewed | no |
| REL-OCC-0074 | reviewed | no |
| REL-OCC-0075 | reviewed | no |
| REL-OCC-0076 | reviewed | no |
| REL-OCC-0077 | reviewed | no |
| REL-OCC-0078 | reviewed | no |
| REL-OCC-0079 | reviewed | no |
| REL-OCC-0080 | reviewed | yes |
| REL-OCC-0081 | reviewed | no |
| REL-OCC-0082 | reviewed | no |
| REL-OCC-0083 | reviewed | no |
| REL-OCC-0084 | reviewed | no |
| REL-OCC-0085 | reviewed | no |
| REL-OCC-0086 | reviewed | no |
| REL-OCC-0087 | reviewed | no |
| REL-OCC-0088 | reviewed | no |
| REL-MED-0001 | reviewed | no |
| REL-MED-0002 | reviewed | no |
| REL-MED-0003 | reviewed | no |
| REL-MED-0004 | reviewed | no |
| REL-MED-0005 | reviewed | no |
| REL-MED-0006 | reviewed | no |
| REL-MED-0007 | reviewed | no |
| REL-MED-0008 | reviewed | no |
| REL-MED-0009 | reviewed | no |
| REL-MED-0010 | reviewed | no |
| REL-MED-0011 | reviewed | no |
| REL-MED-0012 | reviewed | no |
| REL-MED-0013 | reviewed | no |
| REL-MED-0014 | reviewed | no |
| REL-MED-0015 | reviewed | no |
| REL-MED-0016 | reviewed | no |
| REL-MED-0017 | reviewed | no |
| REL-MED-0018 | reviewed | no |
| REL-MED-0019 | reviewed | no |
| REL-MED-0020 | reviewed | no |
| REL-MED-0021 | reviewed | no |
| REL-MED-0022 | reviewed | no |
| REL-MED-0023 | reviewed | no |
| REL-MED-0024 | reviewed | no |
| REL-MED-0025 | reviewed | no |
| REL-MED-0026 | reviewed | no |
| REL-MED-0027 | reviewed | no |
| REL-MED-0028 | reviewed | no |
| REL-MED-0029 | reviewed | no |
| REL-MED-0030 | reviewed | no |
| REL-MED-0031 | reviewed | no |
| REL-MED-0032 | reviewed | no |
| REL-MED-0033 | reviewed | no |
| REL-MED-0034 | reviewed-with-findings (R5-C-21) | no |
| REL-MED-0035 | reviewed | no |
| REL-MED-0036 | reviewed | no |
| REL-MED-0037 | reviewed | no |
| REL-MED-0038 | reviewed | no |
| REL-MED-0039 | reviewed | no |
| REL-MED-0040 | reviewed | no |
| REL-MED-0041 | reviewed | no |
| REL-MED-0042 | reviewed | no |
| REL-MED-0043 | reviewed | no |
| REL-MED-0044 | reviewed | no |
| REL-MED-0045 | reviewed | no |
| REL-MED-0046 | reviewed | no |
| REL-MED-0047 | reviewed | no |
| REL-MED-0048 | reviewed | no |
| REL-MED-0049 | reviewed | no |
| REL-MED-0050 | reviewed | no |
| REL-MED-0051 | reviewed | no |
| REL-MED-0052 | reviewed | no |
| REL-MED-0053 | reviewed | no |
| REL-MED-0054 | reviewed | no |
| REL-MED-0055 | reviewed | no |
| REL-MED-0056 | reviewed | no |
| REL-MED-0057 | reviewed | no |
| REL-MED-0058 | reviewed | no |
| REL-MED-0059 | reviewed | no |
| REL-MED-0060 | reviewed | no |
| REL-MED-0061 | reviewed | no |
| REL-MED-0062 | reviewed | no |
| REL-MED-0063 | reviewed | no |
| REL-MED-0064 | reviewed | no |
| REL-MED-0065 | reviewed | no |
| REL-MED-0066 | reviewed | no |
| REL-MED-0067 | reviewed | no |
| REL-MED-0068 | reviewed | no |
| REL-MED-0069 | reviewed | no |
| REL-MED-0070 | reviewed | no |
| REL-MED-0071 | reviewed | no |
| REL-MED-0072 | reviewed | no |
| REL-MED-0073 | reviewed | yes |
| REL-EXP-0001 | reviewed | no |
| REL-EXP-0002 | reviewed | no |
| REL-EXP-0003 | reviewed | no |
| REL-EXP-0004 | reviewed | no |
| REL-EXP-0005 | reviewed | no |
| REL-EXP-0006 | reviewed | no |
| REL-EXP-0007 | reviewed | no |
| REL-EXP-0008 | reviewed | no |
| REL-EXP-0009 | reviewed | no |
| REL-EXP-0010 | reviewed | no |
| REL-EXP-0011 | reviewed | no |
| REL-EXP-0012 | reviewed | no |
| REL-EXP-0013 | reviewed | no |
| REL-EXP-0014 | reviewed | no |
| REL-EXP-0015 | reviewed | no |
| REL-EXP-0016 | reviewed | no |
| REL-EXP-0017 | reviewed | no |
| REL-EXP-0018 | reviewed | no |
| REL-EXP-0019 | reviewed | no |
| REL-EXP-0020 | reviewed | no |
| REL-EXP-0021 | reviewed | no |
| REL-EXP-0022 | reviewed | no |
| REL-EXP-0023 | reviewed | no |
| REL-EXP-0024 | reviewed | no |
| REL-EXP-0025 | reviewed | no |
| REL-EXP-0026 | reviewed | no |
| REL-EXP-0027 | reviewed | no |
| REL-EXP-0028 | reviewed | no |
| REL-EXP-0029 | reviewed | no |
| REL-EXP-0030 | reviewed | no |
| REL-EXP-0031 | reviewed-with-findings (R5-C-21) | no |
| REL-EXP-0032 | reviewed | no |
| REL-EXP-0033 | reviewed | no |
| REL-EXP-0034 | reviewed | no |
| REL-EXP-0035 | reviewed | no |
| REL-EXP-0036 | reviewed | no |
| REL-EXP-0037 | reviewed-with-findings (R5-C-21) | no |
| REL-EXP-0038 | reviewed | no |
| REL-EXP-0039 | reviewed | no |
| REL-EXP-0040 | reviewed | no |
| REL-EXP-0041 | reviewed | no |
| REL-EXP-0042 | reviewed | no |
| REL-EXP-0043 | reviewed | no |
| REL-EXP-0044 | reviewed | no |
| REL-EXP-0045 | reviewed | no |
| REL-EXP-0046 | reviewed | no |
| REL-EXP-0047 | reviewed | no |
| REL-EXP-0048 | reviewed | no |
| REL-EXP-0049 | reviewed | no |
| REL-EXP-0050 | reviewed | no |
| REL-EXP-0051 | reviewed | no |
| REL-EXP-0052 | reviewed | no |
| REL-EXP-0053 | reviewed | no |
| REL-EXP-0054 | reviewed | no |
| REL-EXP-0055 | reviewed-with-findings (R5-C-07) | no |
| REL-EXP-0056 | reviewed | no |
| REL-EXP-0057 | reviewed | no |
| REL-EXP-0058 | reviewed | no |
| REL-EXP-0059 | reviewed | no |
| REL-EXP-0060 | reviewed | no |
| REL-EXP-0061 | reviewed | no |
| REL-EXP-0062 | reviewed | no |
| REL-EXP-0063 | reviewed | no |
| REL-EXP-0064 | reviewed | no |
| REL-EXP-0065 | reviewed | no |
| REL-EXP-0066 | reviewed | no |
| REL-EXP-0067 | reviewed | no |
| REL-EXP-0068 | reviewed | no |
| REL-EXP-0069 | reviewed | no |
| REL-EXP-0070 | reviewed | no |
| REL-EXP-0071 | reviewed-with-findings (R5-C-21) | no |
| REL-EXP-0072 | reviewed | no |
| REL-EXP-0073 | reviewed | no |
| REL-EXP-0074 | reviewed | no |
| REL-EXP-0075 | reviewed | no |
| REL-EXP-0076 | reviewed | no |
| REL-EXP-0077 | reviewed | no |
| REL-EXP-0078 | reviewed | no |
| REL-EXP-0079 | reviewed | no |
| REL-EXP-0080 | reviewed | no |
| REL-EXP-0081 | reviewed | no |
| REL-EXP-0082 | reviewed | no |
| REL-EXP-0083 | reviewed | no |
| REL-EXP-0084 | reviewed | no |
| REL-EXP-0085 | reviewed | no |

### Sources (244)

| Record | Proposed reviewStatus | Source-checked |
|---|---|---|
| SRC-COM-001 | reviewed | yes |
| SRC-COM-002 | reviewed | no |
| SRC-COM-003 | reviewed | no |
| SRC-COM-004 | reviewed | no |
| SRC-COM-005 | reviewed | no |
| SRC-COM-006 | reviewed | no |
| SRC-COM-007 | reviewed | no |
| SRC-COM-008 | reviewed | no |
| SRC-COM-009 | reviewed | no |
| SRC-COM-010 | reviewed | no |
| SRC-COM-011 | reviewed | no |
| SRC-COM-012 | reviewed | no |
| SRC-COM-013 | reviewed | no |
| SRC-COM-014 | reviewed | no |
| SRC-COM-015 | reviewed | no |
| SRC-COM-016 | reviewed-with-findings (R5-C-22) | no |
| SRC-COM-017 | reviewed | no |
| SRC-COM-018 | reviewed-with-findings (R5-C-22) | no |
| SRC-COM-019 | reviewed-with-findings (R5-C-22) | no |
| SRC-COM-020 | reviewed-with-findings (R5-C-22) | no |
| SRC-COM-021 | reviewed | no |
| SRC-COM-022 | reviewed | no |
| SRC-COM-023 | reviewed-with-findings (R5-C-22) | no |
| SRC-COM-024 | reviewed-with-findings (R5-C-22) | no |
| SRC-COM-025 | reviewed-with-findings (R5-C-22) | no |
| SRC-COM-026 | reviewed | no |
| SRC-COM-027 | reviewed | no |
| SRC-COM-028 | reviewed | no |
| SRC-COM-029 | reviewed | no |
| SRC-COM-030 | reviewed | no |
| SRC-COM-031 | reviewed | no |
| SRC-COM-032 | reviewed | no |
| SRC-COM-033 | reviewed | no |
| SRC-COM-034 | reviewed | no |
| SRC-COM-035 | reviewed | no |
| SRC-COM-036 | reviewed-with-findings (R5-C-10) | no |
| SRC-COM-037 | reviewed | no |
| SRC-COM-038 | reviewed | no |
| SRC-COM-039 | reviewed | no |
| SRC-COM-040 | reviewed | no |
| SRC-COM-041 | reviewed | yes |
| SRC-COM-042 | reviewed | no |
| SRC-COM-043 | reviewed | no |
| SRC-COM-044 | reviewed | no |
| SRC-COM-045 | reviewed | no |
| SRC-COM-046 | reviewed | no |
| SRC-COM-047 | reviewed | yes |
| SRC-COM-048 | reviewed | no |
| SRC-COM-049 | reviewed | no |
| SRC-COM-050 | reviewed | no |
| SRC-COM-051 | reviewed | no |
| SRC-COM-052 | reviewed | no |
| SRC-COM-053 | reviewed | yes |
| SRC-TRN-001 | reviewed | no |
| SRC-TRN-002 | reviewed | no |
| SRC-TRN-003 | reviewed | no |
| SRC-TRN-004 | reviewed | no |
| SRC-TRN-005 | reviewed | no |
| SRC-TRN-006 | reviewed | no |
| SRC-TRN-007 | reviewed | no |
| SRC-TRN-008 | reviewed | no |
| SRC-TRN-009 | reviewed | no |
| SRC-TRN-010 | reviewed | no |
| SRC-TRN-011 | reviewed | no |
| SRC-TRN-012 | reviewed | no |
| SRC-TRN-013 | reviewed | no |
| SRC-TRN-014 | reviewed | no |
| SRC-TRN-015 | reviewed | no |
| SRC-TRN-016 | reviewed | no |
| SRC-TRN-017 | reviewed | no |
| SRC-TRN-018 | reviewed | no |
| SRC-TRN-019 | reviewed | no |
| SRC-TRN-020 | reviewed | no |
| SRC-TRN-021 | reviewed | no |
| SRC-TRN-022 | reviewed | no |
| SRC-TRN-023 | reviewed | no |
| SRC-TRN-024 | reviewed | no |
| SRC-TRN-025 | reviewed | no |
| SRC-TRN-026 | reviewed | no |
| SRC-TRN-027 | reviewed | no |
| SRC-TRN-028 | reviewed-with-findings (R5-C-10) | yes |
| SRC-TRN-029 | reviewed | no |
| SRC-TRN-030 | reviewed | no |
| SRC-TRN-031 | reviewed | no |
| SRC-TRN-032 | reviewed | no |
| SRC-TRN-033 | reviewed | no |
| SRC-TRN-034 | reviewed | no |
| SRC-TRN-035 | reviewed | no |
| SRC-TRN-036 | reviewed | no |
| SRC-TRN-037 | reviewed | no |
| SRC-TRN-038 | reviewed | no |
| SRC-TRN-039 | reviewed | no |
| SRC-TRN-040 | reviewed | no |
| SRC-TRN-041 | reviewed | no |
| SRC-TRN-042 | reviewed | no |
| SRC-TRN-043 | reviewed | no |
| SRC-TRN-044 | reviewed | no |
| SRC-TRN-045 | reviewed | no |
| SRC-TRN-046 | reviewed | no |
| SRC-TRN-047 | reviewed | no |
| SRC-TRN-048 | reviewed | yes |
| SRC-TRN-049 | reviewed | no |
| SRC-TRN-050 | reviewed | no |
| SRC-TRN-051 | reviewed | no |
| SRC-TRN-052 | reviewed | no |
| SRC-TRN-053 | reviewed | no |
| SRC-TRN-054 | reviewed | no |
| SRC-TRN-055 | reviewed | no |
| SRC-TRN-056 | reviewed | no |
| SRC-TRN-057 | reviewed | no |
| SRC-TRN-058 | reviewed | no |
| SRC-TRN-059 | reviewed | no |
| SRC-TRN-060 | reviewed | no |
| SRC-TRN-061 | reviewed | no |
| SRC-TRN-062 | reviewed | no |
| SRC-TRN-063 | reviewed | no |
| SRC-TRN-064 | reviewed | yes |
| SRC-TRN-065 | reviewed | no |
| SRC-TRN-066 | reviewed | no |
| SRC-TRN-067 | reviewed | no |
| SRC-TRN-068 | reviewed | no |
| SRC-TRN-069 | reviewed | no |
| SRC-TRN-070 | reviewed | yes |
| SRC-TRN-071 | reviewed | no |
| SRC-TRN-072 | reviewed | yes |
| SRC-TRN-073 | reviewed | yes |
| SRC-TRN-074 | reviewed | no |
| SRC-TRN-075 | reviewed | no |
| SRC-OCC-001 | reviewed | yes |
| SRC-OCC-002 | reviewed | no |
| SRC-OCC-003 | reviewed | no |
| SRC-OCC-004 | reviewed | no |
| SRC-OCC-005 | reviewed | no |
| SRC-OCC-006 | reviewed-with-findings (R5-C-22) | no |
| SRC-OCC-007 | reviewed | no |
| SRC-OCC-008 | reviewed | no |
| SRC-OCC-009 | reviewed | no |
| SRC-OCC-010 | reviewed | no |
| SRC-OCC-011 | reviewed | no |
| SRC-OCC-012 | reviewed | no |
| SRC-OCC-013 | reviewed | no |
| SRC-OCC-014 | reviewed | no |
| SRC-OCC-015 | reviewed | no |
| SRC-OCC-016 | reviewed | no |
| SRC-OCC-017 | reviewed | no |
| SRC-OCC-018 | reviewed | no |
| SRC-OCC-019 | reviewed | no |
| SRC-OCC-020 | reviewed | no |
| SRC-OCC-021 | reviewed | no |
| SRC-OCC-022 | reviewed | no |
| SRC-OCC-023 | reviewed | no |
| SRC-OCC-024 | reviewed | no |
| SRC-OCC-025 | reviewed | no |
| SRC-OCC-026 | reviewed | no |
| SRC-OCC-027 | reviewed-with-findings (R5-C-10, R5-C-22) | yes |
| SRC-OCC-028 | reviewed | no |
| SRC-OCC-029 | reviewed | no |
| SRC-OCC-030 | reviewed-with-findings (R5-C-10) | no |
| SRC-OCC-031 | reviewed | no |
| SRC-OCC-032 | reviewed | no |
| SRC-OCC-033 | reviewed | no |
| SRC-OCC-034 | reviewed | no |
| SRC-OCC-035 | reviewed | no |
| SRC-OCC-036 | reviewed | no |
| SRC-OCC-037 | reviewed | no |
| SRC-OCC-038 | reviewed | no |
| SRC-OCC-039 | reviewed | no |
| SRC-MED-001 | reviewed | no |
| SRC-MED-002 | reviewed | yes |
| SRC-MED-003 | reviewed | no |
| SRC-MED-004 | reviewed | no |
| SRC-MED-005 | reviewed | no |
| SRC-MED-006 | reviewed | no |
| SRC-MED-007 | reviewed | no |
| SRC-MED-008 | reviewed | no |
| SRC-MED-009 | reviewed | no |
| SRC-MED-010 | reviewed | no |
| SRC-MED-011 | reviewed | no |
| SRC-MED-012 | reviewed | no |
| SRC-MED-013 | reviewed | no |
| SRC-MED-014 | reviewed | no |
| SRC-MED-015 | reviewed | no |
| SRC-MED-016 | reviewed | no |
| SRC-MED-017 | reviewed | no |
| SRC-MED-018 | reviewed | no |
| SRC-MED-019 | reviewed | no |
| SRC-MED-020 | reviewed | no |
| SRC-MED-021 | reviewed | no |
| SRC-MED-022 | reviewed | no |
| SRC-MED-023 | reviewed | no |
| SRC-MED-024 | reviewed | no |
| SRC-MED-025 | reviewed | no |
| SRC-MED-026 | reviewed | no |
| SRC-MED-027 | reviewed | no |
| SRC-MED-028 | reviewed | no |
| SRC-MED-029 | reviewed | no |
| SRC-MED-030 | reviewed | no |
| SRC-MED-031 | reviewed | no |
| SRC-MED-032 | reviewed | no |
| SRC-MED-033 | reviewed | no |
| SRC-MED-034 | reviewed | no |
| SRC-MED-035 | reviewed | no |
| SRC-MED-036 | reviewed | no |
| SRC-MED-037 | reviewed | no |
| SRC-MED-038 | reviewed | no |
| SRC-MED-039 | reviewed | no |
| SRC-MED-040 | reviewed | no |
| SRC-MED-041 | reviewed | no |
| SRC-MED-042 | reviewed | no |
| SRC-MED-043 | reviewed | yes |
| SRC-MED-044 | reviewed | no |
| SRC-MED-045 | reviewed | no |
| SRC-MED-046 | reviewed | yes |
| SRC-MED-047 | reviewed | no |
| SRC-MED-048 | reviewed | no |
| SRC-MED-049 | reviewed | yes |
| SRC-MED-050 | reviewed | no |
| SRC-MED-051 | reviewed | no |
| SRC-MED-052 | reviewed | no |
| SRC-MED-053 | reviewed | no |
| SRC-EXP-001 | reviewed | yes |
| SRC-EXP-002 | reviewed | no |
| SRC-EXP-003 | reviewed | yes |
| SRC-EXP-004 | reviewed-with-findings (R5-C-22) | no |
| SRC-EXP-005 | reviewed | no |
| SRC-EXP-006 | reviewed-with-findings (R5-C-22) | no |
| SRC-EXP-007 | reviewed | no |
| SRC-EXP-008 | reviewed-with-findings (R5-C-22) | no |
| SRC-EXP-009 | reviewed | no |
| SRC-EXP-010 | reviewed-with-findings (R5-C-10) | no |
| SRC-EXP-011 | reviewed | no |
| SRC-EXP-012 | reviewed | no |
| SRC-EXP-013 | reviewed-with-findings (R5-C-10) | no |
| SRC-EXP-014 | reviewed | no |
| SRC-EXP-015 | reviewed | no |
| SRC-EXP-016 | reviewed | no |
| SRC-EXP-017 | reviewed | no |
| SRC-EXP-018 | reviewed | no |
| SRC-EXP-019 | reviewed | no |
| SRC-EXP-020 | reviewed | no |
| SRC-EXP-021 | reviewed | no |
| SRC-EXP-022 | reviewed | no |
| SRC-EXP-023 | reviewed | yes |
| SRC-EXP-024 | reviewed | yes |

## 7. Resolution (EQT-088)

Status: resolved by the integrator, 2026-12-06. Nothing committed. Each should-fix finding that turned on a source was checked against it before any change. The edits were made with scripts kept outside the repository (`fix_c.py`, `owner.py`, `status.py`, `fix_post.py`; JSON loaded and dumped with indent 2, key order kept, every replacement asserted against the old text). No other agent's script was rerun.

Sources re-read for the fixes (page images unless marked OCR):

- Montgomery Ward 106 (Baltimore): leaves n452 (p. 449, tents) and n454 (p. 451, Cantsink boats); OCR for the bicycle (n471), tire (n478), trunk and bag (n252-n253), drug and first-aid (n270), crutch (n272) and violet-ray (n530) pages.
- Smith v. Illinois Bell transcript, Plaintiff's Exhibit 8 (`micro_IA40386007_0431`): images n1262 (p. 64), n1263 (p. 65), n1267 (p. 69).
- *Boys' Life*, June 1927 (`sim_boys-life_1927-06_17_6`): leaves n33 and n34.
- Von Lengerke & Antoine 1926: leaf n50 (p. 98).
- Citation dates of every R5-C-03 record (script check): all primary citations are dated before 1926.

Validation after all EQT-088 fixes: *15 workstream files, 0 errors, 39 warnings*, the same set as before. `build` and `build --check` are clean.

Net changes in this group's files: prices +1 (PR-EXP-0080); relationships −7 (REL-COM-0031, -0059, -0061, REL-OCC-0055, REL-MED-0034, REL-EXP-0037, -0071) and +2 (REL-EXP-0086, REL-TRN-0073).

| Finding | Outcome | What changed | Files |
|---|---|---|---|
| R5-C-01 | Fixed | **Check:** p. 449: the Knockabout is 460F9512-13 at $8.98 and $10.65; the Ideal Khaki Rain-Shed is 460F9514-15 at $11.95 and $14.95. PR-EXP-0005 itemAsListed "The Knockabout auto tent, two sizes (460F9512, 460F9513)"; new PR-EXP-0080 for the Rain-Shed ($11.95-$14.95, p. 449, leaf n452); EQ-EXP-0004 description as proposed. | `survival-and-expedition.json` |
| R5-C-02 | Fixed, one record excepted | 61 records have `introduction.date` null; each note keeps the earlier text and adds "In use by <date> (<source>); that is the evidence date, not the introduction date", or a specific explanation (EQ-OCC-0046 ordinance date; EQ-MED-0010 hospital purchase; EQ-MED-0011 company formation; EQ-MED-0055 patent filing; EQ-EXP-0003 no source; EQ-EXP-0082 use on the 1927 flight). No earlier dates from background knowledge were added. **Not applied:** EQ-MED-0050 keeps 1926-01-01, the sourced date of the observation site's move, which is what the record describes. | all five |
| R5-C-03 | Fixed | The 54 records (EQ-OCC-0058 already `strongly-inferred`) are `strongly-inferred`, each basis saying the 1927 position is inferred from evidence dated before 1926. Chicago `documented` was checked: every such record cites a Chicago document or a Chicago branch (Moss, the C&NW and CM&StP rule books, the Chicago cutover report, Central Scientific, Betz, the K&E Chicago branch), so none was lowered. | `communications.json`, `occupational-equipment.json`, `medical-and-scientific.json`, `survival-and-expedition.json` |
| R5-C-04 | Fixed | The 12 pass-derived prices `strongly-inferred`, with a note. EQ-COM-0029, -0061, EQ-TRN-0022, -0023 and -0033 `directly-documented` (the remaining primary states the claim); EQ-TRN-0046 `strongly-inferred` (the Chicago gasoline price is from a pass); EQ-TRN-0037 and -0045 `strongly-inferred`. EQ-MED-0010 cites SRC-MED-035 only for context; its basis now says the 1920 purchase rests on SRC-MED-027. | `transportation.json`, `communications.json`, `medical-and-scientific.json` |
| R5-C-05 | Fixed | EQ-TRN-0029, -0037, -0047, -0048, -0050 and EQ-EXP-0060 Chicago `inferred`, with a basis sentence. EQ-EXP-0060 `common`, its basis pointing to AV-EXP-0005 for the expedition-scale form. Moss was not added to EQ-TRN-0047. | `transportation.json`, `survival-and-expedition.json` |
| R5-C-06 | Fixed, with one deviation | **Check:** p. 64 has Sheet 16 (effective 4 April 1927, hand set $.50 a month, $.25 from 16 February 1928); p. 65 has the regulations with the five-cent local message; p. 69 the coin-box guarantees. EQ-COM-0005 Chicago `documented`, `directly-documented`, basis rewritten, citation locator p. 64. EQ-COM-0010 Chicago `documented`, `strongly-inferred`, basis rewritten. EQ-COM-0009 `commercially-available`, Chicago `documented`, but **`strongly-inferred`, not `directly-documented`**: the 2 MR rate is in a schedule earlier than 1927 collected under injunction, so its 1927 force is inferred. | `communications.json` |
| R5-C-07 | Fixed | **Check:** leaf n34 has the "Wear-Ever" canteen No. 1466 at $2.75; leaf n33 the BSA Chicago branch at 37 So. Wabash Avenue. EQ-EXP-0026 description, citation, basis, Chicago `documented` and `directly-documented`; PR-EXP-0074 locator "leaf n34". | `survival-and-expedition.json` |
| R5-C-08 | Fixed | EQ-EXP-0012 to -0016 and -0020 `directly-documented`, each basis noting that two Ward catalogues are one firm's evidence. EQ-MED-0045 `strongly-inferred` (R5-C-03). | `survival-and-expedition.json`, `medical-and-scientific.json` |
| R5-C-09 | Fixed | EQ-EXP-0072, -0073, -0075, -0076 `commercially-available`. | `survival-and-expedition.json` |
| R5-C-10 | Fixed | SRC-OCC-027, SRC-OCC-030, SRC-EXP-010, SRC-EXP-013 and SRC-COM-036 `excerpt-read`, with the limitation note. SRC-TRN-028 stays `pages-read`: its locator already lists the image-read leaves (n454, n499, n503, n506, n510), and it now also says which EQT-088 locators are OCR only. | `occupational-equipment.json`, `survival-and-expedition.json`, `communications.json`, `transportation.json` |
| R5-C-11 | Fixed | PR-MED-0009, -0012, -0013, -0020, -0028, -0031 `strongly-inferred`. Locators found in the Ward OCR: PR-MED-0009 "drug pages, leaf n270 (OCR)"; PR-MED-0010 "crutches, leaf n272 (OCR)"; PR-MED-0012 "violet ray page, leaf n530 (OCR)"; PR-MED-0013 "first aid needs, p. 269 (leaf n270, OCR)". PR-MED-0017 `observationType` `inferred`. | `medical-and-scientific.json` |
| R5-C-12 | Fixed | **Check:** pages 64, 65 and 69 as above. PR-COM-0081 and -0082 "printed p. 69 (image n1267)"; PR-COM-0083 "printed p. 65 (image n1263)"; PR-COM-0084 "printed p. 64 (image n1262)"; the notes name the same images. | `communications.json` |
| R5-C-13 | Fixed, one price left open | Locators from the Ward OCR: PR-TRN-0023 to -0025 leaf n471 (bicycles); PR-TRN-0026 to -0028 leaf n478 (tire comparison table, $7.98, $11.50, $13.95); PR-TRN-0030 and -0031 leaf n252; PR-TRN-0032 and -0033 leaf n253. **Left open:** PR-TRN-0029 (tire chains, $2.90), not found in the OCR; its locator is null and its note says so. | `transportation.json` |
| R5-C-14 | Fixed | PR-COM-0053 now on EQ-TRN-0049 and PR-OCC-0026 on EQ-SEC-0038 (the prices stay in their own files, as EQT-066 did); EQ-OCC-0028's merge note updated. REL-COM-0031 deleted: repointed to the survivor it would have linked EQ-PER-0049 to EQ-PER-0042, which REL-PER-0016 already does. | `communications.json`, `occupational-equipment.json` |
| R5-C-15 | Fixed | EQ-TRN-0053 `strongly-inferred` (Chicago is documented by the 1923 ordinance text in Moss). EQ-OCC-0034 Chicago `inferred`; the Pullman figures are attributed to the tertiary summary (SRC-OCC-016) of a 1926 union survey that was not read. | `transportation.json`, `occupational-equipment.json` |
| R5-C-16 | Fixed | PR-COM-0023 `mail-order`. | `communications.json` |
| R5-C-17 | Fixed | **Check:** leaf n50 is p. 98: "SUN WATCH A Compass and Sundial combined ... C6379 ... $0.83 net", with Marble's compasses. EQ-EXP-0043 `directly-documented`, description without "apparently" or the OCR caveat, citation "p. 98 (leaf n50)"; EQ-EXP-0042's V.L.&A. citation p. 98 (leaf n50). | `survival-and-expedition.json` |
| R5-C-18 | Applied in part | The four `ubiquitous` records (EQ-MED-0060, -0066, -0075, EQ-EXP-0079) are `common`. **Not applied** to the `common` records and AV-OCC-0001: availability-methodology lists cheap mail-order listings among the typical evidence for `common`, so lowering them to `commercially-available` would go beyond the written method; R4-16 is applied where a record rests on advertisements alone (R5-C-09). | `medical-and-scientific.json`, `survival-and-expedition.json` |
| R5-C-19 | Not applied | `priceType` follows each purchase as recorded (an advertised fare is `retail`, a fare schedule `fee`; a city car bought at list is `retail`, hose under contract `wholesale`), and the notes say which. One type for each class is an owner or integrator convention. | — |
| R5-C-20 | Applied in part | PR-TRN-0074 "Cantsink steel rowboat, 12 to 16 feet" (image n454 checked); PR-OCC-0031 adds "and three-tine"; PR-MED-0058 prefixed "Presbyterian Hospital:"; PR-MED-0064 locator "(about p. 5192)". **Left open:** PR-OCC-0072 (where a musicians' wage belongs). | `transportation.json`, `occupational-equipment.json`, `medical-and-scientific.json` |
| R5-C-21 | Applied | A script confirmed each pair links the same two records with the same type; the second of each was deleted (REL-COM-0059, -0061, REL-OCC-0055, REL-MED-0034, REL-EXP-0037, -0071) and notes that named them were updated (REL-COM-0053, REL-OCC-0021, the dependency guide, ANA register). REL-COM-0073 basis `inferred`. | `communications.json`, `occupational-equipment.json`, `medical-and-scientific.json`, `survival-and-expedition.json` |
| R5-C-22 | Applied in part | SRC-EXP-004, -006 and -008 `pages-read`. **Left open:** the duplicate source pairs (SRC-OCC-027/SRC-ECO-007; SRC-OCC-006/SRC-ECO-001; PR-COM-0071/-0072) and URLs or queries for the search-snippet sources. | `survival-and-expedition.json` |
| R5-C-23 | Applied | EQ-COM-0016 `strongly-inferred`; EQ-COM-0062's Chicago-centre clause (in `culturalConsiderations`) marked as an unsourced inference; EQ-TRN-0052 cites SRC-COM-017 for the 1899 certificates, as EQ-COM-0072 does. EQ-COM-0099 is covered by R5-C-03. | `communications.json`, `transportation.json` |
| R5-C-24 | Applied | New REL-EXP-0086 (EQ-EXP-0029 vacuum bottle `part-of` EQ-PER-0063 lunch kit) and REL-TRN-0073 (EQ-DOM-0046 stateroom `part-of` EQ-TRN-0027 lake steamer), both `inferred`, `strongly-inferred`. EQ-COM-0047 and EQ-PER-0044 each state the split instead of merging. | `survival-and-expedition.json`, `transportation.json`, `communications.json`, `personal-possessions.json` |
| R5-C-25 | Applied | EQ-TRN-0083 now has `reviewStatus`; AV-EXP-0003 region "Chicago"; AV-TRN-0013 `strongly-inferred`; EQ-MED-0081 has a question noting that the fee scale is from the 1929 report. | as named |
| R5-C-26 | Closed by the owner's rulings | EQ-OCC-0004's legal note was rewritten from the 1925 act's s. 1 (no officer exemption found) with the owner's 2026-12-06 blackjack ruling; EQ-OCC-0067 names s. 1248 and the knife grey area (UQ-001). See EQT-087-A §8.1 for the full list. | `occupational-equipment.json` |

### 7.1 Disagreements and corrections to this review

- R5-C-06: EQ-COM-0009 was set to `strongly-inferred`, not `directly-documented` (see the table).
- R5-C-10: SRC-TRN-028 kept `pages-read` under the review's own condition, since its locator lists the image-checked leaves.
- R5-C-18: not applied to `common` records, for the methodology reason given.
- R5-C-02: EQ-MED-0050's date is an establishment date with a source, not an evidence date.

### 7.2 Left open

- R5-C-13: PR-TRN-0029 page (EQ-TRN-0040).
- R5-C-20: PR-OCC-0072 placement (EQ-OCC-0054).
- R5-C-22: duplicate source pairs; URLs or queries for the snippet sources.
- R5-C-19: a `priceType` convention for fares and municipal purchases.

### 7.3 Record-level status

Of this group's 425 equipment records, 423 are `reviewed` and 2 `reviewed-with-findings`: EQ-TRN-0040 (R5-C-13, through PR-TRN-0029) and EQ-OCC-0054 (R5-C-20, through PR-OCC-0072). The table in §6 gave them `reviewed` at equipment level; EQT-088 marks the equipment record because a finding on its price stays open. Prices, availability observations, relationships and sources have no `reviewStatus` field in the schema, so their §6 statuses are not stored.
