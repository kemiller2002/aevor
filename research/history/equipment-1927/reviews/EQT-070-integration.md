# EQT-070 — Professional fees: check and integration

Date: 2026-12-05. Integrator: one agent, which did not write the research. Scope: check the EQT-069 professional-fees study (`professional-fees/`: README, sources, proposed registry changes, register candidates) against its sources, apply what held, merge the register candidates and update the summaries. Nothing is committed. Helper scripts (not part of the repository) were kept in the integrator's scratch directory: `cap.py` (Caselaw Access Project case files), `ia.py` (archive.org OCR with leaf numbers), `integrate.py`, `registers.py`, and the checked data in `data_sec.py` and `data_med.py`.

This is an integration check, not an independent review. Every record added is `reviewStatus: unreviewed`.

## 1. What was checked

All 25 proposed price observations were traced to their sources, and every source marked as Chicago evidence was opened.

| Source (provisional → final ID) | How it was read | Prices checked | Result |
|---|---|---|---|
| *Komorowski v. Boston Store*, 263 Ill. App. 88 (SRC-SEC-NEW-3 → SRC-SEC-039) | Full opinion, CAP case file `ill-app/263/cases/0088-01.json` | PR-SEC-NEW-1 | Confirmed: contract of 3 September 1907, $10 a day for two detectives, continued orally to 1923; detective paid by the agency; special patrolman under Code s. 1921; arrest 23 September 1920. Date changed (below). |
| ISBA *Proceedings* 1920 (NEW-1 → SRC-SEC-038) | **Page images** of leaves n94 (p. 82) and n98-n102 (pp. 86-90) | PR-SEC-NEW-6 to -12 | Every figure confirmed on the image. The Cook foreword (p. 86) says the state schedule's third-class column gives "the average charge in Cook County", so the felony $135 is a Cook figure; on p. 88 "Sci Facias" carries $135 where the state schedule has the felony line, which confirms the displaced line. |
| *People ex rel. Chicago Bar Ass'n v. Olson*, 322 Ill. 210 (NEW-11 → SRC-SEC-045) | Full opinion | PR-SEC-NEW-13 | Confirmed: "$100 attorney's fee, $25 court costs and $100 at the time of the decree"; $5 and $5 on 15 May 1924; contingent one-half. The agreement was made before 18 July 1924; the month is not stated. |
| Eight Cook County divorce opinions (NEW-12 → SRC-SEC-046) | Full opinions | PR-SEC-NEW-14 | All eight fees confirmed, all Cook County. Kelley's $75 was ordered on 23 January 1923 (and $50 in the 1922 decree), not in 1924; McCormick's decree is of 20 January 1925; Walz's of 28 June 1924. |
| *People v. Greenberg* and *Johnson*, 222 Ill. App.; *People v. Kyle*, 341 Ill. (NEW-13 → SRC-SEC-047) | Full opinions | PR-SEC-NEW-15 | Confirmed: costs taxed at $6.50, worked out at $1.50 a day. Greenberg's judgment is of 8 January 1920, not 1921. |
| *ABA Journal*, September 1922 (NEW-4 → SRC-SEC-040) | OCR, leaf n19 | PR-SEC-NEW-2 | Confirmed. "About p. 132" not confirmed; locator is the leaf. |
| *Daily Worker*, 23 October 1924 (NEW-5 → SRC-SEC-041) | OCR, leaf n2 | PR-SEC-NEW-3 | Confirmed, partisan. |
| Train, *Courts and Criminals* (NEW-6 → SRC-SEC-042) | OCR | PR-SEC-NEW-4 | Confirmed: "about $5 a day and expenses"; "from $6 to $8 (and up), and prefer two men to one". The archive.org copy is the 1922 printing. |
| *Public Opinion and the Steel Strike* (NEW-7 → SRC-SEC-043) | OCR, leaves n19-n20, n77-n78 | PR-SEC-NEW-5 | Confirmed: $110 a month, expenses $10-15, "$3.00 a day" basis; $125,000 retainer; $258,000 tax for 1918. |
| Smith, *Justice and the Poor* (NEW-10 → SRC-SEC-044) | OCR, leaves n47, n190 | none | Confirmed: Chicago Municipal Court minimum $3.50; Chicago commissions $716.25 on $18,628.99 (1915). |
| Illinois Crime Survey (SRC-SEC-001, already registered) | OCR (djvu text) | none | "Regulars" and "a couple of dollars" and the public-defender proposal confirmed at about pp. 407-409. Harrison Street had "at least half a dozen" regulars, not "about seven". The bond court's opening on 1 April 1927 is at pp. 410-411, not 407-409. |
| Central Free Dispensary report for 1929 (MED-NEW-1 → SRC-MED-043) | OCR, leaves n25-n26, n30 | PR-MED-NEW-1, -2 | Confirmed: 50, 35 and 15 cents, free if unable; 107,187 visits in 1927, 15.8 per cent free; ward rate $4.00 a day down to 50 cents. |
| Central Free Dispensary report 1925-26 (MED-NEW-2 → SRC-MED-044) | OCR, leaves n5, n15, n18 | none | Confirmed: 107,158 visits; $79,618.32 in small fees. The fee scale itself is not in the passages read. |
| Presbyterian Hospital report for 1927 (MED-NEW-3 → SRC-MED-045) | OCR, leaves n12, n14 | none | Confirmed: 11,402 admissions; 35/65; 33/52/15; 125,260 days; $7.93. The proposal's "1928 $7.82" was not found and was removed. |
| Fifield, *American Physicians and Surgeons* (MED-NEW-4 → SRC-MED-046) | OCR, leaves n1571-n1575 | PR-MED-NEW-3, -4 | Hospital rates confirmed. "Special nurses generally $7 per 12-hour duty and $8 per 24 hours" is too strong: most Chicago entries list $7 a duty; American Hospital, Chicago Lying-in and St Luke's list $7 and $8; Billings $8.50; Jackson Park $6-8. "2nd ed." not confirmed, removed. A third stated exclusion was found (Ravenswood). Ambulance fees found for Augustana ($10), Washington Boulevard ($6-15) and Jackson Park ($8 first mile). |
| NICB, Cincinnati 1920 (MED-NEW-5 → SRC-MED-047) | OCR | PR-MED-NEW-5 | Confirmed. |
| "NICB bound compilation", Fall River (MED-NEW-6 → SRC-MED-048) | OCR | none | The item is the Bureau of Applied Economics' *Standards of Living* (1920), reprinting the NICB Fall River study; source corrected. Fall River confirmed ($2 office, $3 house visit, by vote of the local society). Lawrence and North Hudson not checked, so not cited. |
| Chicago injury cases (MED-NEW-7 → SRC-MED-049) | Full opinions | PR-MED-NEW-7, -8 | Confirmed: about ten visits, about $25 (accident 7 September 1922); $350 "reasonable" and $870.50 (Tivoli Theatre, 11 May 1924); hospital $7.50 and physician $25 (1925). |
| *Journal of the Iowa State Medical Society* 1920 (MED-NEW-9 → SRC-MED-050) | OCR, leaves n70, n257-n258 | none | Confirmed. |
| *Illinois Medical Journal*, December 1921 (MED-NEW-10 → SRC-MED-051) | OCR, leaves n517-n518 | PR-MED-NEW-6 | Confirmed; meeting of 3 November 1921. |
| 1927 appropriation ordinance (SRC-ECO-007, already registered) | OCR (djvu text) | PR-MED-NEW-9, -10 | Confirmed: chief surgeon $3,900, 18 police surgeons at $2,100 ($37,800); resident physicians 6 at $1,800, intern "maintenance — no salary"; Farm Colony interns 4 at $300. Page numbers not confirmed; "about p. 5192" dropped. |
| CCMC, *The Costs of Medical Care* (SRC-CHP-002, already registered) | OCR with page index | none | Confirmed: $95.01, $18.59, $5.91 (p. 106); call fees "do not vary greatly in a given locality" (p. 215). The phrase "largely a thing of the past" was **not** found; the text says the specialist is "the only practitioner who commonly receives financial benefit from the survival of the sliding scale". Hospital insurance is described as recent (p. 433); the candidate's plan rates were not found. |
| Houghteling (SRC-ECO-009, already registered) | OCR | none | "Where public physicians and nurses are used, 25 cents a month and up for each person" confirmed; the list of free agencies was not found by search and is not quoted. |

Not checked, and not registered: the 1916 ISBA proposal (SRC-SEC-NEW-2; not found in the OCR searched), Huberman (NEW-8), Shalloo (NEW-9), *Hospital Progress* 1926 (MED-NEW-8), the Peoria cases (MED-NEW-11), and the dossier-only sources behind the "$25 a day" misconception. No record needed them. They remain in the dossier as EQT-069 left them.

## 2. Changes made to the proposal

| Item | Proposed | Applied | Why |
|---|---|---|---|
| PR-SEC-NEW-1 → PR-SEC-0037 | date 1907-09-03, `directly-documented` | date 1920-09-23, `strongly-inferred`, note explains | The rate is the 1907 contract's; the court found the continued contract covered the 1920 arrest. Dating it 1907 would misplace the evidence (and trip W013); applying it to 1920 rests on testimony. |
| PR-SEC-NEW-10 → PR-SEC-0046 | place "Illinois (third-class counties)" | place "Cook County", locator adds the p. 86 foreword | The foreword equates the third-class column with Cook averages. Confidence kept `strongly-inferred` because the Cook schedule itself prints no felony line. |
| PR-SEC-NEW-13 → PR-SEC-0049 | 1924-07 | 1924 | Month not stated. |
| PR-SEC-NEW-14 → PR-SEC-0050 | 1927 ("midpoint") | 1926 | Latest ordinary order (Scheuer, October 1926); the note lists each order's date. |
| PR-SEC-NEW-15 → PR-SEC-0051 | 1921 | 1920-01-08 | Date of the judgment. |
| PR-MED-NEW-4 → PR-MED-0059 | "generally $7 / $8" | American Hospital's $7 and $8, with the spread of other hospitals in the note | See §1. |
| PR-MED-NEW-6, -7, -8 → PR-MED-0061 to -0063 | 1921-12, 1922, 1924 | 1921-11-03, 1922-09, 1924-05 | Meeting and injury dates. |
| PR-MED-NEW-9 → PR-MED-0064 | locator "about p. 5192 area" | "page not established" | Not confirmed. |
| Added | — | PR-MED-0066, Augustana ambulance $10 (1931), on EQ-MED-0025 | Read in the same directory; bears on UQ-104. |
| Locators | "about p. 132", "about p. 5", `null` | archive.org leaf numbers or printed pages | Recorded what was actually located. |
| Case-law URLs | `https://static.case.law/` and volume zips | per-case JSON files | The bare host would have produced three W001 warnings; per-case files are exact. |
| SRC-MED-NEW-6 → SRC-MED-048 | "NICB ... bound compilation" covering Fall River, Lawrence and North Hudson | Bureau of Applied Economics compilation; Fall River only | The item is a different publication; only Fall River was read. |
| Physician's call record | `chicagoAvailability: inferred` | `documented`, with the basis saying the fee level is inferred | Chicago physicians' services are documented in Chicago court records; only the 1927 fee level is inferred. Confidence stays `strongly-inferred`. |
| Hospital record | `acquisitionChannels: subscription-or-service` | `institution` | Closer to how a bed was obtained. Same for the dispensary. |
| Hospital record | "Cook County Hospital was free" | "listed with 3,300 beds and no rates" | The free-hospital statement was not found in what was read. |
| Attorney's record | "the court had to appoint counsel in felony cases" (README) | not used | Not read in any source. |
| PR-SEC-NEW-4 → PR-SEC-0040 | 1912 | kept, with a note (W013) | The only source read that separates an agency's rate from direct hire of a man. |

No proposed price was dropped. PR-SEC-0039 (Thiel) stays `weakly-inferred`.

## 3. IDs assigned

Current maxima were read from the files first (SRC-SEC-037, EQ-SEC-0068, PR-SEC-0036, REL-SEC-0069; SRC-MED-042, EQ-MED-0078, PR-MED-0055, REL-MED-0067).

| Provisional | Final |
|---|---|
| SRC-SEC-NEW-1, -3, -4, -5, -6, -7, -10, -11, -12, -13 | SRC-SEC-038, -039, -040, -041, -042, -043, -044, -045, -046, -047 |
| SRC-MED-NEW-1, -2, -3, -4, -5, -6, -7, -9, -10 | SRC-MED-043, -044, -045, -046, -047, -048, -049, -050, -051 |
| EQ-SEC-NEW-1, -2 | EQ-SEC-0069 (agency services), EQ-SEC-0070 (attorney's services) |
| EQ-MED-NEW-1, -2, -3 | EQ-MED-0079 (physician's call), EQ-MED-0080 (hospital bed), EQ-MED-0081 (dispensary visit) |
| PR-SEC-NEW-1 to -15 | PR-SEC-0037 to -0051 |
| PR-MED-NEW-1 to -10 | PR-MED-0056 to -0065; PR-MED-0066 added |
| (none proposed) | REL-SEC-0070 to -0074; REL-MED-0068 to -0073 |

Not registered: SRC-SEC-NEW-2, -8, -9; SRC-MED-NEW-8, -11 (§1). The Illinois Crime Survey, the appropriation ordinance, Houghteling and the CCMC were reused (SRC-SEC-001, SRC-ECO-007, SRC-ECO-009, SRC-CHP-002), so no duplicate URL was added.

Price types: 23 `fee`, 3 `wage` (PR-SEC-0041 Akron operative; PR-MED-0064 police surgeons; PR-MED-0065 city resident physicians).

**Relationships.** Agency services `requires` the city licence (EQ-SEC-0036), is an `alternative-to` watchmen and guard services (EQ-SEC-0020) and `requires` the investigator's kit (EQ-OCC-0007). Attorney's services is `commonly-carried-with` the bail bond (EQ-SEC-0063; the Survey links the regulars and the bondsmen) and has an `infrastructure` text target, the Municipal Court, which has no record. Physician's call `requires` the emergency bag (EQ-MED-0001) and the physician's kit (EQ-OCC-0009). The dispensary is an `alternative-to` the physician's call and `compatible-with` the hospital bed (referrals). The hospital bed `requires` ward furniture (EQ-DOM-0041) and has the ambulance (EQ-MED-0025) as an `optional-accessory`. No W015.

**Edits to existing records** (as proposed, after checking): EQ-SEC-0036 gains the special-patrolman sentence and a SRC-SEC-039 citation; EQ-SEC-0063 gains the bond court's opening (1 April 1927) and its record to February 1928, cited at pp. 410-411; EQ-MED-0025 gains PR-MED-0064 and PR-MED-0066, two citations, and a narrower unresolved question on private ambulance fees; EQ-OCC-0010 gains a SRC-MED-046 citation on special-nurse rates. The proposal's UQ and `historical-economics.md` edits are in §4 and §5.

## 4. Registers

| Register | New | Updated |
|---|---|---|
| anachronism-register.md | ANA-109 (hospital insurance paying a 1927 Chicago bill) | ANA-034 (state licence candidate folded in; special patrolman qualification) |
| misconceptions-register.md | MIS-173 ($25 a day; lone private eye merged in), MIS-174 (public defender), MIS-175 (full price or charity), MIS-176 (fees by income; narrowed to the CCMC text) | MIS-055 (special patrolman), MIS-139 (hospital admission exclusions, Ravenswood added) |
| unresolved-questions.md | UQ-254 to UQ-261 in a new section 21; priority 1 summary renumbered 22 | UQ-104, UQ-175, UQ-176 (status now partly answered), UQ-205 (partly answered, comparators), UQ-241 (still open; bond court context) |

Totals: 109 anachronisms, 176 misconceptions, 261 unresolved questions (16 priority 1, unchanged). `professional-fees/register-candidates.md` opens with a "Merged (EQT-070)" note mapping each candidate.

## 5. Documents

- `historical-economics.md`: status line; §2.11.6 now separates agency charges from wages and gives the Chicago contract and comparators; new §2.13 with a labour-time table of professional fees pointing to `professional-fees/`; the CP-006 row of the profile table.
- `executive-summary.md`: new §1.3; counts (records, sources, prices, relationships, registers, confidence, Chicago availability, classification, access); professional fees added to the dossier lists and gaps.
- `research-status.md`: professional-fees row and totals. `research-queue.md`: EQT-069 and EQT-070 rows. `research-log.md`: entry.
- `professional-fees/README.md` and `proposed-registry-changes.md` keep EQT-069's text; each now opens with a note pointing here for the corrections and final IDs.

## 6. Validation

```
15 workstream files, 0 errors, 39 warnings
```

The one new warning is W013 on PR-SEC-0040 (Train, 1912), justified in its note. `build` wrote the consolidated files; `build --check` exits 0.

## 7. Open

- The dossier-only sources behind MIS-173's "$25 a day" origin were not rechecked; that part of the entry is `unverified`.
- Everything in UQ-254 to UQ-261, with UQ-205 and UQ-241.
- Character profiles (CP-006 investigator, CP-005 physician) could link the new service records; `character-profiles.json` was not edited.
