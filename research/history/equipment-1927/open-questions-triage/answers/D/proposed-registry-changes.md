# Package D: proposed registry changes (EQT-094)

Proposals only. Nothing here has been written to `registry/records/*.json`, the shared registers or `character-profiles.json`. Provisional IDs (`SRC-XXX-NEW-n`, `EQ-XXX-NEW-n`, `PR-XXX-NEW-n`, `AV-XXX-NEW-n`, `REL-XXX-NEW-n`) are for the integrator to replace.

## Validation

The proposals were merged into a scratch copy of the registry, with each provisional ID replaced by the next free real-format ID and every edit applied (script: `/tmp/claude-0/s/441526763285/scratchpad/EQT-094/validate.py`; data: `proposals.py` in the same folder).

- jsonschema (Draft 2020-12) against `registry/equipment.schema.json`: **0 errors** across all record files.
- Every referenced EQ and SRC ID exists in the registry or is proposed here; no new source URL duplicates an existing one.
- Project validator (`aevor-equipment validate --root <scratch>`): **0 errors, 39 warnings**, the same 39 warnings as the unmodified registry (all pre-existing W001 shared-URL notes). No new warnings.

Real-format IDs used in validation (the integrator should recompute them if other packages land first):

| Provisional | Validated as | Provisional | Validated as |
|---|---|---|---|
| SRC-OCC-NEW-1, -2 | SRC-OCC-040, -041 | PR-OCC-NEW-1 to -3 | PR-OCC-0086 to -0088 |
| SRC-MED-NEW-1 to -7 | SRC-MED-054 to -060 | PR-MED-NEW-1 to -3 | PR-MED-0072 to -0074 |
| AV-MED-NEW-1 | AV-MED-0011 | SRC-EXP-NEW-1, -2 | SRC-EXP-025, -026 |
| AV-EXP-NEW-1 | AV-EXP-0015 | SRC-ARM-NEW-1, -2 | SRC-ARM-038, -039 |
| SRC-COM-NEW-1 to -4 | SRC-COM-054 to -057 | PR-COM-NEW-1 | PR-COM-0088 |
| SRC-SEC-NEW-1 | SRC-SEC-066 | AV-SEC-NEW-1 | AV-SEC-0020 |
| SRC-TRN-NEW-1 to -3 | SRC-TRN-076 to -078 | EQ-TRN-NEW-1 | EQ-TRN-0087 |
| SRC-PER-NEW-1, -2 | SRC-PER-030, -031 | EQ-PER-NEW-1 | EQ-PER-0085 |
| PR-PER-NEW-1 | PR-PER-0124 | REL-PER-NEW-1 | REL-PER-0057 |
| SRC-CLO-NEW-1 | SRC-CLO-040 | | |

Totals: 24 sources, 2 equipment records, 8 price observations, 3 availability observations, 1 relationship, 35 edits to existing records. Labour time in notes uses the NICB unskilled male rate ($24.13 a week, 49 cents an hour).

## Counts by target file

| Target file | Sources | Equipment | Prices | Availability | Relationships | Edits |
|---|---|---|---|---|---|---|
| occupational-equipment.json | 2 | 0 | 3 | 0 | 0 | 2 |
| medical-and-scientific.json | 7 | 0 | 3 | 1 | 0 | 11 |
| survival-and-expedition.json | 2 | 0 | 0 | 1 | 0 | 3 |
| firearms.json | 2 | 0 | 0 | 0 | 0 | 4 |
| communications.json | 4 | 0 | 1 | 0 | 0 | 5 |
| security-and-investigation.json | 1 | 0 | 0 | 1 | 0 | 1 |
| transportation.json | 3 | 1 | 0 | 0 | 0 | 4 |
| personal-possessions.json | 2 | 1 | 1 | 0 | 1 | 3 |
| clothing.json | 1 | 0 | 0 | 0 | 0 | 2 |

## occupational-equipment.json

### New sources (2)

```json
[
  {
    "id": "SRC-OCC-NEW-1",
    "authorOrInstitution": "Associated Press (Appleton Post-Crescent, Appleton, Wis.)",
    "title": "Great Lakes Seamen Get 10 Per Cent Boost (Lake Carriers' Association wage scale effective 1 May 1923)",
    "publicationDate": "1923-04-28",
    "sourceType": "primary-newspaper",
    "accessLevel": "pages-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/appleton-post-crescent-1923-04-28",
    "summary": "AP dispatch from Cleveland: the Lake Carriers' Association announced a 10 per cent increase over the 1922 fall scale for employees on its Great Lakes steamers and barges, effective 1 May 1923. Monthly rates: chief cooks on steamers over 4,000 gross tons $155, under 4,000 tons $138; second cooks $88; cooks on tow barges $105; boatswains and deck engineers $121; wheelsmen, lookouts, firemen, oilers and water tenders $105; ordinary seamen $77; porters $75; coal passers $72; mates on larger tow barges and engineers on barges with towing machines $125; mates on smaller barges, able seamen on tow barges and donkeymen $105.",
    "reliability": "Contemporary wire report of the association's announcement; digits checked against the page image.",
    "limitations": "A newspaper summary, not the printed card itself; licensed officers are not covered; board and overtime terms are not stated. That this 1923 scale was still in force in 1927 rests on SRC-ECO-033 (Marine Review, July 1928), not on this article.",
    "locator": "Page 'Ninety-six' of the run (archive leaf n71), column 2, 'Great Lakes Seamen Get 10 Per Cent Boost'; read from the page image.",
    "geography": "Great Lakes (Lake Carriers' Association fleets; dispatch from Cleveland)"
  },
  {
    "id": "SRC-OCC-NEW-2",
    "authorOrInstitution": "Electrical World (West Penn Power Company standard specifications)",
    "title": "Overhead Distribution Construction: Standardized Practice as Developed and Used by the West Penn Power Company, Pittsburgh (Electrical World, 12 January 1924)",
    "publicationDate": "1924-01-12",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_electrical-world_1924-01-12_83_2",
    "summary": "Under 'General Information': 'Climbers, connectors, pliers, safety belts and small tools will be supplied by the linemen', and pass a monthly inspection by the district safety inspector; large wrenches, stocks and dies, digging tools, rubber gloves and protective equipment, and where necessary rubber boots and rubber coats, 'will be furnished by the company'.",
    "reliability": "A utility's own published construction standard, reprinted in the leading trade weekly.",
    "limitations": "Pittsburgh utility, 1924: a comparator, not Chicago. Commonwealth Edison and Illinois Bell practice not found. OCR text.",
    "locator": "Archive leaf n22 (OCR).",
    "geography": "Western Pennsylvania (comparator)"
  }
]
```
### Price observations (3)

```json
[
  {
    "id": "PR-OCC-NEW-1",
    "equipmentId": "EQ-OCC-0059",
    "itemAsListed": "Wheelsmen, lookouts, firemen, oilers and water tenders (Lake Carriers' Association scale)",
    "amount": 105.0,
    "amountHigh": null,
    "currency": "USD",
    "unit": "per month",
    "priceType": "wage",
    "date": "1923-05-01",
    "place": "Great Lakes bulk freighters (Lake Carriers' Association members)",
    "seller": "Lake Carriers' Association member fleets",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-OCC-NEW-1",
    "locator": "leaf n71, col. 2",
    "notes": "Pay of seamen who hold or work toward the certificates in EQ-OCC-0059. Scale effective 1 May 1923; SRC-ECO-033 states the 1923 scale continued, so these are the best available 1927 rates. Board aboard ship not stated. About $24.20 a week, close to the NICB unskilled male average ($24.13), but paid only for the navigation season (its length is not established from a read source; MIS-132)."
  },
  {
    "id": "PR-OCC-NEW-2",
    "equipmentId": "EQ-OCC-0059",
    "itemAsListed": "Ordinary seamen (Lake Carriers' Association scale)",
    "amount": 77.0,
    "amountHigh": null,
    "currency": "USD",
    "unit": "per month",
    "priceType": "wage",
    "date": "1923-05-01",
    "place": "Great Lakes bulk freighters (Lake Carriers' Association members)",
    "seller": "Lake Carriers' Association member fleets",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-OCC-NEW-1",
    "locator": "leaf n71, col. 2",
    "notes": "As PR-OCC-NEW-1. Porters $75 and coal passers $72 on the same scale."
  },
  {
    "id": "PR-OCC-NEW-3",
    "equipmentId": "EQ-OCC-0059",
    "itemAsListed": "Boatswains and deck engineers on steamers (Lake Carriers' Association scale)",
    "amount": 121.0,
    "amountHigh": null,
    "currency": "USD",
    "unit": "per month",
    "priceType": "wage",
    "date": "1923-05-01",
    "place": "Great Lakes bulk freighters (Lake Carriers' Association members)",
    "seller": "Lake Carriers' Association member fleets",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-OCC-NEW-1",
    "locator": "leaf n71, col. 2",
    "notes": "As PR-OCC-NEW-1. Chief cooks $138-$155 by vessel size; second cooks $88."
  }
]
```
### Edits to existing records (2)

| Record | Field | Old value | New value (append = added item) | Reason |
|---|---|---|---|---|
| EQ-OCC-0016 | `citations` (append) | [{"sourceId": "SRC-OCC-001", "locator": "p. 520", "supports": "Linemen's climbers, tempered steel, no straps included, sizes 15-18 inches, $2.45 per pair; four-strap set sold separately."}, {"sourceId": "SRC-OCC-006", "locator": "Linemen", "supports": "Chicago linemen 112.5 cents an hour, $49.50 a week (May 15, 1927)."}] | {"sourceId": "SRC-OCC-NEW-2", "locator": "leaf n22", "supports": "Comparator (Pittsburgh utility, 1924): linemen supplied their own climbers and safety belts; the company furnished rubber gloves, protective equipment and heavy tools."} | UQ-080: the only issue-or-own evidence found is a utility comparator. |
| EQ-OCC-0016 | `unresolvedQuestions` (replace) | ["Did Commonwealth Edison and Illinois Bell issue climbers and belts to linemen, or require them to bring their own?"] | ["Did Commonwealth Edison and Illinois Bell issue climbers and belts to linemen, or require them to bring their own? A 1924 Pittsburgh utility standard (SRC-OCC-NEW-2) made linemen supply their own climbers and belts while the company furnished rubber gloves and protective gear; no Chicago rule was found."] | UQ-080 narrowed. |

## medical-and-scientific.json

### New sources (7)

```json
[
  {
    "id": "SRC-MED-NEW-1",
    "authorOrInstitution": "May Ayres Burgess (Committee on the Grading of Nursing Schools)",
    "title": "Nurses, Patients, and Pocketbooks: Report of a Study of the Economics of Nursing",
    "publicationDate": "1928",
    "sourceType": "secondary-scholarly",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/nursespstientssn0000unse",
    "summary": "National questionnaire study (physicians, patients and nurses, 1926-27). Patients who had employed private-duty nurses reported R.N. charges from nothing to $20 a day; the R.N. one-quarter, one-half and three-quarters of the way up the scale charged $6, $6 and $7 a day; practical nurses $3, $5 and $6; 'only a few R.N.'s ... charge less than $6.00 or more than $7.00'; the median day, night and twenty-four-hour case each cost $6.00. 'The typical, or median, private duty nurse charges $6.00 a day; and since she earned $1,297 in 1926' she was employed about 216 days. Physicians reported R.N. charges of $1 to $15 a day. Illinois respondents' comments include an R.N. who 'demanded $10 per day' for a scarlet-fever case.",
    "reliability": "Large systematic survey by the national grading committee; tables and medians stated in the text.",
    "limitations": "National, not Chicago; the Illinois comments are anecdotes from unnamed places. OCR text of a book downloadable from archive.org (the EQT-070 note that the copy is lending-only no longer holds); page numbers approximate.",
    "locator": "Chapter on patients' reports, pp. 191-193 (median charges); ch. on physicians, p. 136; salary section, Table 62 and following (1926 earnings, $1,297); Illinois comments in the physicians' remarks.",
    "geography": "United States (national survey)"
  },
  {
    "id": "SRC-MED-NEW-2",
    "authorOrInstitution": "Science (advertisement)",
    "title": "Pyrex Glass as made by the Corning Glass Works (advertisement, Science, 31 December 1915)",
    "publicationDate": "1915-12-31",
    "sourceType": "primary-advertisement",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_science_1915-12-31_42",
    "summary": "Advertisement for 'PYREX GLASS as made by the Corning Glass Works.—A new resistance glass of extraordinarily low expansion coefficient', describing beakers and flasks for 'practical laboratory work'.",
    "reliability": "Contemporary trade advertisement.",
    "limitations": "Shows the laboratory line on sale by December 1915; an earlier 1915 date is not excluded. OCR text.",
    "locator": "Advertising pages, p. iv (archive leaf n41).",
    "geography": "United States"
  },
  {
    "id": "SRC-MED-NEW-3",
    "authorOrInstitution": "Journal of the American Medical Association",
    "title": "Exhibitors' notes for the AMA annual session (JAMA, 11 May 1918)",
    "publicationDate": "1918-05-11",
    "sourceType": "primary-periodical",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_jama_1918-05-11_70_19",
    "summary": "George Tiemann & Co.'s exhibit at the 1918 session was to include the 'Paraffin theromer and Baumanometer'; Sharp & Smith (Chicago) exhibited instruments at spaces 112-113.",
    "reliability": "Contemporary exhibit notice in the AMA journal.",
    "limitations": "A terminus ante quem for the Baumanometer, not its introduction date. OCR text.",
    "locator": "Archive leaf n90 (OCR).",
    "geography": "United States"
  },
  {
    "id": "SRC-MED-NEW-4",
    "authorOrInstitution": "The Therapeutic Gazette",
    "title": "Clinical paper comparing arm and leg blood pressures (Therapeutic Gazette, 15 July 1910)",
    "publicationDate": "1910-07-15",
    "sourceType": "primary-periodical",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_therapeutic-gazette_1910-07-15_34_7",
    "summary": "The author took systolic pressures with 'three instruments: the Tycos, Stanton's modification of the Riva-Rocci instrument, and the new and interesting instrument of Pachon', noting the Tycos's highest register.",
    "reliability": "Contemporary clinical paper.",
    "limitations": "Terminus ante quem only. OCR text of the full issue.",
    "locator": "Article text (djvu OCR); page not resolved.",
    "geography": "United States"
  },
  {
    "id": "SRC-MED-NEW-5",
    "authorOrInstitution": "V. Mueller & Co. (advertisement in Hospital Management)",
    "title": "'In the Heart of Medical Chicago' (V. Mueller & Co. advertisement, Hospital Management, 15 December 1925)",
    "publicationDate": "1925-12-15",
    "sourceType": "primary-advertisement",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_hospital-management_1925-12-15_20_6",
    "summary": "'For many years the great hospitals and medical schools of Chicago have relied upon our complete stocks of surgical instruments and supplies, hospital and office furniture, etc.' Address: Ogden Ave., Van Buren & Honore Sts., Chicago. The same address appears in Mueller's Hospital Topics advertisement of May 1928 (surgical lights). Mueller advertised on the American Surgical Trade Association page.",
    "reliability": "Maker's own advertisement; address repeated 1925-1928.",
    "limitations": "Advertising claim of scale, no staff or sales figures. OCR text.",
    "locator": "Archive leaf n15 (OCR).",
    "geography": "Chicago"
  },
  {
    "id": "SRC-MED-NEW-6",
    "authorOrInstitution": "Tuskegee Institute News Clippings File (Journal of Commerce, Chicago, and other papers)",
    "title": "Hospitals, 1927: clippings on Negro hospitals and internships, including 'Co-operate to Raise $10,000 to Improve Negro Hospitals' (Journal of Commerce, Chicago, 23 August 1927)",
    "publicationDate": "1927",
    "sourceType": "primary-newspaper",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/per_tuskegee-institute-news-clippings-file_hospitals_1927",
    "summary": "August 1927: the American Hospital Association and the (Black) National Hospital Association, meeting at the AHA offices, 18 East Division Street, Chicago, sought a $10,000 fund to inspect and raise the standards of Black hospitals; 'only eight colored hospitals in the country are approved as training places for internes. One of these is the Provident hospital of Chicago.' A related clipping states that Black medical schools graduate 150-200 a year while only forty or fifty internships are open to them.",
    "reliability": "Contemporary press clippings compiled by Tuskegee Institute.",
    "limitations": "Clippings, partly fragmentary OCR; the internship figures are national; nothing here on equipment credit.",
    "locator": "Archive leaf n21 (OCR).",
    "geography": "Chicago and national"
  },
  {
    "id": "SRC-MED-NEW-7",
    "authorOrInstitution": "Tuskegee Institute News Clippings File (Chicago Black press)",
    "title": "Health, 1927: 'Ask Mayor Thompson to ...' (Cook County Physicians' Association petition on tuberculosis care, Chicago, 1927)",
    "publicationDate": "1927",
    "sourceType": "primary-newspaper",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/per_tuskegee-institute-news-clippings-file_health_1927",
    "summary": "A delegation led by Dr. Carl G. Roberts of the Cook County Physicians' Association (Black physicians practising in Chicago) petitioned Mayor Thompson after a health-department survey: about 962 white and 45 Black patients were under treatment in the Municipal Tuberculosis Sanitarium. They asked for admissions in proportion to incidence and for 'a city or county maintained institution which shall be open to all physicians, nurses and patients, without regard to race, creed or color' on the South Side.",
    "reliability": "Contemporary press report of a documented petition.",
    "limitations": "The clipping's paper and exact date are not legible in the OCR; it documents exclusion in practice by implication (the request for an institution open to all physicians), not a written rule.",
    "locator": "Archive leaf n33 (OCR).",
    "geography": "Chicago"
  }
]
```
### Price observations (3)

```json
[
  {
    "id": "PR-MED-NEW-1",
    "equipmentId": "EQ-MED-0080",
    "itemAsListed": "Private-duty registered nurse, median charge per day (day, night or 24-hour case)",
    "amount": 6.0,
    "amountHigh": 7.0,
    "currency": "USD",
    "unit": "per day",
    "priceType": "fee",
    "date": "1927",
    "place": "United States (national survey)",
    "seller": null,
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-MED-NEW-1",
    "locator": "pp. 191-193",
    "notes": "Quartiles $6 and $7; few R.N.s charged under $6 or over $7. Board for the nurse in the home was often extra (a comment cites $1.50-$2.00). National, not Chicago; compare the about-1930 Chicago hospital special-nurse rate of $7 a duty (PR-MED-0059). $6 is about 12 hours' pay at the NICB unskilled rate (49 cents)."
  },
  {
    "id": "PR-MED-NEW-2",
    "equipmentId": "EQ-MED-0080",
    "itemAsListed": "Practical (non-registered) nurse, median charge per day",
    "amount": 5.0,
    "amountHigh": 6.0,
    "currency": "USD",
    "unit": "per day",
    "priceType": "fee",
    "date": "1927",
    "place": "United States (national survey)",
    "seller": null,
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-MED-NEW-1",
    "locator": "pp. 192-193",
    "notes": "Quartiles $3 and $6; range $1-$12. 'The patient who employs a practical nurse saves about a dollar a day.'"
  },
  {
    "id": "PR-MED-NEW-3",
    "equipmentId": "EQ-OCC-0010",
    "itemAsListed": "Median private-duty nurse's earnings for the year",
    "amount": 1297.0,
    "amountHigh": null,
    "currency": "USD",
    "unit": "per year",
    "priceType": "wage",
    "date": "1926",
    "place": "United States (national survey)",
    "seller": null,
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-MED-NEW-1",
    "locator": "Salary section (Table 62 and text)",
    "notes": "Pay of the nurse who wears the uniform in EQ-OCC-0010. At $6 a day this is about 216 days' work; 43 per cent of private-duty nurses did not know their 1926 earnings. About $25 a week averaged over the year."
  }
]
```
### Availability observations (1)

```json
[
  {
    "id": "AV-MED-NEW-1",
    "equipmentId": "EQ-MED-0013",
    "region": "Chicago",
    "date": "1925-12",
    "classification": "specialist",
    "basis": "V. Mueller & Co. advertised from Ogden Ave., Van Buren and Honore Streets (in the West Side medical district) as long-standing supplier of surgical instruments, supplies and hospital and office furniture to 'the great hospitals and medical schools of Chicago' (1925), and still at that address in May 1928.",
    "confidence": "directly-documented",
    "sourceIds": [
      "SRC-MED-NEW-5"
    ],
    "population": "Chicago physicians and hospitals",
    "notes": "Answers the address part of UQ-103; scale is an advertising claim only."
  }
]
```
### Edits to existing records (11)

| Record | Field | Old value | New value (append = added item) | Reason |
|---|---|---|---|---|
| EQ-MED-0038 | `introduction` (replace) | {"date": "1915", "circa": false, "note": "Pyrex launch per secondary source; laboratory line date not verified from a source read."} | {"date": "1915", "circa": false, "note": "Pyrex laboratory beakers and flasks were advertised as 'a new resistance glass' in Science, 31 December 1915 (SRC-MED-NEW-2); an earlier 1915 date is not excluded."} | UQ-111 answered: 1915, from a source read. |
| EQ-MED-0038 | `unresolvedQuestions` (replace) | ["Exact year of Pyrex laboratory ware (1915 or 1916)."] | [] | UQ-111 answered. |
| EQ-MED-0038 | `citations` (append) | [{"sourceId": "SRC-MED-001", "locator": "nos. 1124-1134", "supports": "Pyrex and resistance-grade beaker prices"}, {"sourceId": "SRC-MED-019", "locator": null, "supports": "Nonex, 1915 launch, patent 1915-1936"}] | {"sourceId": "SRC-MED-NEW-2", "locator": "p. iv (leaf n41)", "supports": "Laboratory line advertised by December 1915."} | UQ-111. |
| EQ-MED-0007 | `introduction` (replace) | {"date": null, "circa": false, "note": "Listed in a 1924 catalog; museum example dated 1926-1940. Introduction year not verified from a source read. EQT-088: In use by 1924 (SRC-MED-009); that is the evidence date, not the introduction date."} | {"date": null, "circa": false, "note": "In use by May 1918: exhibited by George Tiemann & Co. at the AMA session (SRC-MED-NEW-3). The introduction year (secondary sources say 1916) is still not read."} | UQ-112 narrowed (evidence date moved from 1924 to 1918). |
| EQ-MED-0007 | `citations` (append) | [{"sourceId": "SRC-MED-009", "locator": null, "supports": "Desk, kit, pocket and wall models, 1924"}, {"sourceId": "SRC-MED-020", "locator": null, "supports": "Cased Baumanometer, 1926-1940, materials"}] | {"sourceId": "SRC-MED-NEW-3", "locator": "leaf n90", "supports": "Baumanometer exhibited at the AMA session, May 1918."} | UQ-112. |
| EQ-MED-0008 | `introduction` (replace) | {"date": null, "circa": false, "note": "Taylor handbook date; product introduction year not verified. EQT-088: In use by 1917 (SRC-MED-008); that is the evidence date, not the introduction date."} | {"date": null, "circa": false, "note": "In clinical use by July 1910 (SRC-MED-NEW-4); product introduction year still not read."} | UQ-112 narrowed (evidence date moved from 1917 to 1910). |
| EQ-MED-0008 | `citations` (append) | [{"sourceId": "SRC-MED-008", "locator": null, "supports": "Maker's handbook advocating the diaphragm type"}, {"sourceId": "SRC-MED-009", "locator": null, "supports": "Tycos pocket and office types listed 1924"}] | {"sourceId": "SRC-MED-NEW-4", "locator": "article text", "supports": "Tycos instrument used in a clinical comparison, July 1910."} | UQ-112. |
| EQ-MED-0080 | `citations` (append) | [{"sourceId": "SRC-MED-046", "locator": "leaves n1571-n1575", "supports": "Chicago hospital daily rates, special-nurse and ambulance fees, stated exclusions, about 1930-31."}, {"sourceId": "SRC-MED-043", "locator": "leaf n25", "supports": "Presbyterian ward rate $4.00 a day; part-pay down to 50 cents (1929)."}, {"sourceId": "SRC-MED-045", "locator": "leaf n12", "supports": "1927 admissions, pay mix and cost per patient-day."}] | {"sourceId": "SRC-MED-NEW-6", "locator": "leaf n21", "supports": "1927: Provident Hospital, Chicago, one of only eight Black hospitals approved nationally for internships."} | UQ-115 (context on access). |
| EQ-MED-0080 | `citations` (append) | [{"sourceId": "SRC-MED-046", "locator": "leaves n1571-n1575", "supports": "Chicago hospital daily rates, special-nurse and ambulance fees, stated exclusions, about 1930-31."}, {"sourceId": "SRC-MED-043", "locator": "leaf n25", "supports": "Presbyterian ward rate $4.00 a day; part-pay down to 50 cents (1929)."}, {"sourceId": "SRC-MED-045", "locator": "leaf n12", "supports": "1927 admissions, pay mix and cost per patient-day."}] | {"sourceId": "SRC-MED-NEW-7", "locator": "leaf n33", "supports": "1927: Cook County Physicians' Association petitioned for a South Side public institution 'open to all physicians, nurses and patients, without regard to race'; 45 Black and about 962 white patients in the Municipal Tuberculosis Sanitarium."} | UQ-115. |
| EQ-MED-0013 | `unresolvedQuestions` (replace) | ["V. Mueller's 1927 address and size; Sharp & Smith's 1927 status; German import share after the war."] | ["V. Mueller's size in 1927 (address answered: Ogden Ave., Van Buren and Honore Sts., 1925-1928, AV-MED-NEW-1); Sharp & Smith's 1927 status (exhibiting at the AMA session in 1918, SRC-MED-NEW-3); German import share after the war."] | UQ-103 partly answered. |
| EQ-MED-0013 | `citations` (append) | [{"sourceId": "SRC-MED-011", "locator": null, "supports": "V. Mueller & Co., Chicago maker, 1911"}, {"sourceId": "SRC-MED-010", "locator": null, "supports": "Betz instrument lists and Chicago sales department"}, {"sourceId": "SRC-MED-038", "locator": null, "supports": "Sharp & Smith Chicago catalog exists (record only)"}, {"sourceId": "SRC-MED-021", "locator": null, "supports": "V. Mueller instrument in a museum collection"}] | {"sourceId": "SRC-MED-NEW-5", "locator": "leaf n15", "supports": "V. Mueller & Co. address and claim to supply Chicago hospitals and medical schools, 1925."} | UQ-103. |

## survival-and-expedition.json

### New sources (2)

```json
[
  {
    "id": "SRC-EXP-NEW-1",
    "authorOrInstitution": "Paul Nicholas Leech (Chemical Laboratory of the American Medical Association)",
    "title": "Synthetic Drugs—IV. Examination of American-made Chloramine-T, Dichloramine-T, Halazone and Preparations (Journal of the American Pharmaceutical Association, July 1923)",
    "publicationDate": "1923-07",
    "sourceType": "primary-periodical",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_journal-of-the-american-pharmacists-association-japha_1923-07_12_7",
    "summary": "Since the war 'a number of American firms have been marketing the products'. Halazone tablets of two firms were listed in New and Nonofficial Remedies, Abbott and Squibb; the laboratory tested market samples labelled 'Halazone Tablets—Abbott (Chicago)', Abbott (New York), Squibb (Baltimore) and Squibb (Chicago). The 1919 New and Nonofficial Remedies lists Halazone-Abbott (Abbott Laboratories, Chicago), Halazone (Calco) and Halazone-Monsanto.",
    "reliability": "AMA chemical laboratory's market survey, published in the pharmacists' journal.",
    "limitations": "Shows American manufacture and sale in 1923, including stock bought in Chicago; does not give retail prices. OCR text.",
    "locator": "pp. 593 ff. (archive leaves n27-n34).",
    "geography": "United States, incl. Chicago"
  },
  {
    "id": "SRC-EXP-NEW-2",
    "authorOrInstitution": "The American Girl (Girl Scouts)",
    "title": "Sterilizing Water for Hikes (The American Girl, September 1926)",
    "publicationDate": "1926-09",
    "sourceType": "primary-periodical",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_american-girl_1926-09_9_9",
    "summary": "'Halazone Tablets manufactured by the Abbott Laboratories, Chicago, are recommended by the Girl Scout National Headquarters' for sterilizing water on hikes.",
    "reliability": "National youth-organization magazine.",
    "limitations": "Shows the product's ordinary civilian use in 1926; quantities and the alternative chloride-of-lime recipe are deliberately not reproduced here. OCR text.",
    "locator": "Archive leaf n53 (OCR).",
    "geography": "United States"
  }
]
```
### Availability observations (1)

```json
[
  {
    "id": "AV-EXP-NEW-1",
    "equipmentId": "EQ-EXP-0028",
    "region": "United States, including Chicago",
    "date": "1926",
    "classification": "commercially-available",
    "basis": "American-made halazone and halazone tablets were on the market from several firms by 1923, with Abbott Laboratories of Chicago a maker and stock bought in Chicago tested by the AMA laboratory (SRC-EXP-NEW-1); the Girl Scouts recommended Abbott's tablets for hikes in 1926 (SRC-EXP-NEW-2); a 1927 petroleum geologists' bulletin recommended them for field parties (search hit, AAPG Bulletin March 1927).",
    "confidence": "directly-documented",
    "sourceIds": [
      "SRC-EXP-NEW-1",
      "SRC-EXP-NEW-2"
    ],
    "population": "Druggists' customers, campers, field parties",
    "notes": "Answers UQ-064. Price not found."
  }
]
```
### Edits to existing records (3)

| Record | Field | Old value | New value (append = added item) | Reason |
|---|---|---|---|---|
| EQ-EXP-0028 | `availability` (replace) | {"classification": "unverified", "existedIn1927": "yes", "chicagoAvailability": "unknown", "basis": "Existence by 1918 documented in Britain; no American or Chicago sale in the 1920s was found. The cited evidence is dated before 1926, so the 1927 position is strongly-inferred from it (EQT-087 R5-C-03; EQT-056 R3-03 and EQT-067 R4-06 precedent)."} | {"classification": "commercially-available", "existedIn1927": "yes", "chicagoAvailability": "documented", "geographicNotes": "Made by Abbott Laboratories, Chicago; Squibb also sold tablets in Chicago (1923).", "basis": "AMA laboratory market survey 1923 (SRC-EXP-NEW-1); Girl Scout recommendation 1926 (SRC-EXP-NEW-2); see AV-EXP-NEW-1. The 1918 British advertisement (SRC-EXP-014) remains the earliest evidence."} | UQ-064 answered: sold in the United States and made in Chicago. |
| EQ-EXP-0028 | `confidence` (replace) | "strongly-inferred" | "directly-documented" | UQ-064. |
| EQ-EXP-0028 | `unresolvedQuestions` (replace) | ["Was Halazone sold by American druggists or outfitters in 1927?"] | ["Retail price of a tube of halazone tablets in 1927."] | UQ-064 answered. |

## firearms.json

### New sources (2)

```json
[
  {
    "id": "SRC-ARM-NEW-1",
    "authorOrInstitution": "Outdoor Life",
    "title": "A New Colt Model (Outdoor Life, November 1908)",
    "publicationDate": "1908-11",
    "sourceType": "primary-periodical",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_outdoor-life_1908-11_22_5",
    "summary": "Trade note on 'the latest offering of the Colt's Patent Fire Arms Mfg. Co.': 'The new production is designated as the Colt Police Positive Special and weighs but twenty-two ounces.' The same note ran in Field and Stream (October 1908), and The Iron Age indexed 'Colt's Police Positive Special Revolver. Illustrated' at 3 September 1908, p. 690.",
    "reliability": "Contemporary sporting press reporting the maker's announcement; corroborated by two other periodicals (search hits).",
    "limitations": "Model announcement, not a first-shipment record. OCR text; Iron Age and Field and Stream seen only as search hits.",
    "locator": "Archive leaf n102 (OCR).",
    "geography": "United States"
  },
  {
    "id": "SRC-ARM-NEW-2",
    "authorOrInstitution": "Remington Arms Co. (advertisement in Outdoor Life)",
    "title": "Announcing—The New Remington Model 24 .22 caliber Autoloading Rifle (Outdoor Life, July 1922)",
    "publicationDate": "1922-07",
    "sourceType": "primary-advertisement",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_outdoor-life_1922-07_50_1",
    "summary": "Maker's advertisement 'Announcing— The New Remington MODEL 24 .22 caliber Autoloading Rifle'. An April 1923 advertisement (search hit) announced a version 'Now Available'.",
    "reliability": "Maker's own announcement advertisement.",
    "limitations": "Announcement date, not a production record. OCR text.",
    "locator": "Archive leaf n54 (OCR).",
    "geography": "United States"
  }
]
```
### Edits to existing records (4)

| Record | Field | Old value | New value (append = added item) | Reason |
|---|---|---|---|---|
| EQ-ARM-0003 | `introduction` (replace) | {"date": "1923", "note": "Earliest date in the sources read; manufacturer's introduction date not verified."} | {"date": "1908", "note": "Announced as Colt's new model in the sporting and trade press, September-November 1908 (SRC-ARM-NEW-1)."} | UQ-041. |
| EQ-ARM-0003 | `citations` (append) | [{"sourceId": "SRC-ARM-002", "locator": null, "supports": "Listed as 'Colt's Police Positive Special', double action, six-shot."}, {"sourceId": "SRC-ARM-007", "locator": "price list p. 48", "supports": "Pearl stocks offered for the Police Positive Special."}] | {"sourceId": "SRC-ARM-NEW-1", "locator": "leaf n102", "supports": "Model announced 1908."} | UQ-041. |
| EQ-ARM-0017 | `introduction` (replace) | {"date": null, "note": "Described as new in the spring 1927 catalogue; introduction date not verified."} | {"date": "1922-07", "note": "Announced by Remington as new in July 1922 (SRC-ARM-NEW-2); the spring 1927 catalogue still called it new."} | UQ-041. |
| EQ-ARM-0017 | `citations` (append) | [{"sourceId": "SRC-ARM-004", "locator": "p. 460 (leaf n463)", "supports": "Description, magazine capacities, 'new'."}] | {"sourceId": "SRC-ARM-NEW-2", "locator": "leaf n54", "supports": "Announcement July 1922."} | UQ-041. |

## communications.json

### New sources (4)

```json
[
  {
    "id": "SRC-COM-NEW-1",
    "authorOrInstitution": "Telephony",
    "title": "What the Commissions Are Doing: Illinois (Telephony, 14 May 1927)",
    "publicationDate": "1927-05-14",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_telephony_1927-05-14_92_20",
    "summary": "Illinois Commerce Commission calendar: 11 May 1927, 'Hearing at Chicago before Chairman Jackson in the matter of proposed rates for hand set service filed by the Illinois Bell Telephone Co.' for schedule sheets covering Salem, Delavan, Mt. Vernon, Antioch, Aurora, Chicago Heights, Wheaton and Zion, Lockport, Alton, Cairo, Edwardsville, Galena and Momence, Beardstown and Sterling.",
    "reliability": "Trade weekly's digest of commission orders.",
    "limitations": "Rates themselves not given; the Chicago city rate is in SRC-COM-047. OCR text.",
    "locator": "Archive leaf n14 (OCR).",
    "geography": "Illinois outside Chicago"
  },
  {
    "id": "SRC-COM-NEW-2",
    "authorOrInstitution": "Telephony",
    "title": "Classifications of Hand Set Style Telephones to Harmonize with Furniture (Telephony, 19 November 1927)",
    "publicationDate": "1927-11-19",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_telephony_1927-11-19_93_21",
    "summary": "The Chesapeake & Potomac Telephone Co. told the District of Columbia commission it would offer coloured receivers 'only in the European hand set type for which the telephone company charges an extra tariff of 50 cents a month', because 'the European sets cost $8 more than the type in general use' and were not yet in quantity production.",
    "reliability": "Trade weekly report of a Bell company's filing.",
    "limitations": "Washington, D.C. comparator. OCR text.",
    "locator": "Archive leaf n25 (OCR).",
    "geography": "Washington, D.C. (comparator)"
  },
  {
    "id": "SRC-COM-NEW-3",
    "authorOrInstitution": "American Telephone and Telegraph Co. (Bell Telephone Quarterly)",
    "title": "Telephotograph demonstrations (Bell Telephone Quarterly, July 1925)",
    "publicationDate": "1925-07",
    "sourceType": "primary-periodical",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_bell-telephone-magazine_1925-07_4_3",
    "summary": "Reports a Japanese text transmitted by telephotograph 'over the long distance telephone wires between New York and Chicago', and a demonstration at the AMA meeting (Atlantic City, 28 May 1925) in which Dr. James R. Greer in Chicago diagnosed heart tracings transmitted to him that morning by telephotograph.",
    "reliability": "AT&T's own house journal.",
    "limitations": "Demonstrations, not a tariff; OCR text.",
    "locator": "p. 245 (archive leaf n68).",
    "geography": "New York-Chicago"
  },
  {
    "id": "SRC-COM-NEW-4",
    "authorOrInstitution": "Investment bulletin printed as an advertisement in The Scientific Monthly",
    "title": "Telephotographs (The Scientific Monthly, May 1928, advertising pages)",
    "publicationDate": "1928-05",
    "sourceType": "primary-advertisement",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_scientific-monthly_1928-05_26_5",
    "summary": "A bulletin transmitted by AT&T telephotograph from New York to Boston states: 'Telephotographs are now being sent between Boston and San Francisco in an over-all time, including delivery, of eight hours, and for a charge of $50.00 per 5 x 7 picture. The rates are intermediate between the other six stations'; sending takes about seven minutes; the press, financial houses, advertisers and police were users.",
    "reliability": "Contemporary commercial description by a user of the service.",
    "limitations": "Gives only the longest-haul rate; the Chicago rate is between, not stated. OCR text.",
    "locator": "Advertising pages (archive leaf n93).",
    "geography": "United States (eight Bell telephotograph stations)"
  }
]
```
### Price observations (1)

```json
[
  {
    "id": "PR-COM-NEW-1",
    "equipmentId": "EQ-COM-0092",
    "itemAsListed": "Telephotograph, Boston to San Francisco, per 5 x 7 inch picture",
    "amount": 50.0,
    "amountHigh": null,
    "currency": "USD",
    "unit": "per picture",
    "priceType": "fee",
    "date": "1928-05",
    "place": "Boston-San Francisco (Bell telephotograph service)",
    "seller": "American Telephone and Telegraph Co.",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-COM-NEW-4",
    "locator": "leaf n93",
    "notes": "Highest rate in the system; Chicago charges fell between this and the shortest haul. $50 is about 102 hours (over two weeks) at the NICB unskilled rate."
  }
]
```
### Edits to existing records (5)

| Record | Field | Old value | New value (append = added item) | Reason |
|---|---|---|---|---|
| EQ-COM-0092 | `availability` (replace) | {"classification": "institutional", "existedIn1927": "yes", "chicagoAvailability": "unknown", "basis": "AT&T review of 1926 (SRC-COM-040)."} | {"classification": "institutional", "existedIn1927": "yes", "chicagoAvailability": "documented", "geographicNotes": "Chicago was on the New York-Chicago telephotograph circuit by 1925; eight stations in 1928.", "basis": "AT&T review of 1926 (SRC-COM-040); New York-Chicago transmissions and a Chicago physician's use in 1925 (SRC-COM-NEW-3); eight stations and the $50 Boston-San Francisco rate in 1928 (SRC-COM-NEW-4)."} | UQ-219 partly answered. |
| EQ-COM-0092 | `unresolvedQuestions` (replace) | ["Whether Chicago was a station in 1927 and what newspapers paid (lead: the 1924 inaugural stations)."] | ["The charge for a picture from Chicago (to New York, for example) in 1927, and the station's street address."] | UQ-219 partly answered. |
| EQ-COM-0005 | `unresolvedQuestions` (replace) | ["Was the handset desk set offered to Illinois Bell subscribers in 1927, and at what extra charge?"] | [] | UQ-090 answered by the record's own basis (SRC-COM-047: 50 cents a month from 4 April 1927) and SRC-COM-NEW-1. |
| EQ-COM-0005 | `citations` (append) | [{"sourceId": "SRC-COM-019", "locator": null, "supports": "Lead: 1927 dates for the A1 and B1 handset mountings."}, {"sourceId": "SRC-COM-047", "locator": "Plaintiff's Exhibit 8, front page, printed p. 64 (image n1262)", "supports": "Hand set charge 50c a month from 4 April 1927, 25c from 16 February 1928"}] | {"sourceId": "SRC-COM-NEW-1", "locator": "leaf n14", "supports": "Illinois Bell filed hand set rates for suburban and downstate exchanges; hearing 11 May 1927."} | UQ-090. |
| EQ-COM-0005 | `citations` (append) | [{"sourceId": "SRC-COM-019", "locator": null, "supports": "Lead: 1927 dates for the A1 and B1 handset mountings."}, {"sourceId": "SRC-COM-047", "locator": "Plaintiff's Exhibit 8, front page, printed p. 64 (image n1262)", "supports": "Hand set charge 50c a month from 4 April 1927, 25c from 16 February 1928"}] | {"sourceId": "SRC-COM-NEW-2", "locator": "leaf n25", "supports": "Comparator: a Bell company charged 50 cents a month extra for the 'European hand set', which cost it $8 more than a desk stand (1927)."} | UQ-090. |

## security-and-investigation.json

### New sources (1)

```json
[
  {
    "id": "SRC-SEC-NEW-1",
    "authorOrInstitution": "The Bankers Magazine",
    "title": "The Increasing Use of Night Depository Systems (The Bankers Magazine, May 1927)",
    "publicationDate": "1927-05",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_bankers-magazine_1927-05_114_5",
    "summary": "Describes the night depository as a device 'put into operation by many banks' and 'a recognized feature of banking service', for theatres, restaurants, filling stations, garages and retail stores holding money after hours, against burglary and hold-ups; illustrated with a bronze street-front entrance.",
    "reliability": "National bankers' trade journal.",
    "limitations": "National; names no Chicago bank. Mechanical details deliberately not summarised. OCR text.",
    "locator": "p. 784 (archive leaf n139).",
    "geography": "United States"
  }
]
```
### Availability observations (1)

```json
[
  {
    "id": "AV-SEC-NEW-1",
    "equipmentId": "EQ-SEC-0062",
    "region": "United States",
    "date": "1927-05",
    "classification": "institutional",
    "basis": "A bankers' trade journal described night depositories as installed by many banks and a recognised banking service by May 1927; town banks in Wisconsin and Ohio announced installations in June 1927 (newspaper search hits).",
    "confidence": "directly-documented",
    "sourceIds": [
      "SRC-SEC-NEW-1"
    ],
    "population": "Business depositors",
    "notes": "UQ-240 partly answered: national spread documented; no Chicago bank's depository found."
  }
]
```
### Edits to existing records (1)

| Record | Field | Old value | New value (append = added item) | Reason |
|---|---|---|---|---|
| EQ-SEC-0062 | `availability` (replace) | {"classification": "institutional", "existedIn1927": "yes", "chicagoAvailability": "unknown", "geographicNotes": "Documented for Washington, D.C. only.", "basis": "A 1927 advertisement in Washington (SRC-SEC-037); no Chicago evidence read."} | {"classification": "institutional", "existedIn1927": "yes", "chicagoAvailability": "inferred", "geographicNotes": "Documented nationally (many banks) by May 1927; no Chicago bank named in the sources read.", "basis": "Washington advertisement, March 1927 (SRC-SEC-037); national trade-journal survey, May 1927 (SRC-SEC-NEW-1; AV-SEC-NEW-1). Chicago availability is inferred from national spread."} | UQ-240 partly answered. |

## transportation.json

### New sources (3)

```json
[
  {
    "id": "SRC-TRN-NEW-1",
    "authorOrInstitution": "Railway Age",
    "title": "N. A. T. Country's Largest Air Transport Line (Railway Age, 14 January 1928)",
    "publicationDate": "1928-01-14",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_railway-age_1928-01-14_84_2",
    "summary": "National Air Transport 'Operates night and day mail and express service between New York and Chicago— Carries passengers also between Chicago and Dallas.' Two round trips daily New York (New Brunswick, N.J.)-Chicago via Cleveland; a day plane left New Brunswick at 12:15 p.m. and reached Chicago at 7 p.m.; 1,500,000 miles flown to 31 December 1927.",
    "reliability": "Contemporary trade-press feature based on company information.",
    "limitations": "States the position in January 1928; does not list fares. OCR text.",
    "locator": "Archive leaf n28 (OCR).",
    "geography": "New York-Chicago; Chicago-Dallas"
  },
  {
    "id": "SRC-TRN-NEW-2",
    "authorOrInstitution": "Railway Age",
    "title": "The New Chicago Union Station (Railway Age, 4 July 1925)",
    "publicationDate": "1925-07-04",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_railway-age_1925-07-04_79_1",
    "summary": "Illustrated description of the station opened in 1925: headhouse and separate passenger concourse; waiting room with an octagonal information counter and four-face clock and twenty double walnut benches seating 450; restaurant with a quick-service lunchroom and a dining room; women's waiting room; barber shop; no men's waiting or smoking room (judged unnecessary and hard to keep clean); a 'Hutchinson' train indicator at each track gate; baggage and mail handled on separate platforms by ramps rather than elevators, with 7 Elwell-Parker burden-carrying electric trucks, 19 electric tractors (12 Mercury, 7 Elwell-Parker), 300 Mercury castor trailers and 50 double-end trailers; a pneumatic tube system in the baggage room.",
    "reliability": "Detailed engineering description in the leading railway trade weekly.",
    "limitations": "Opening-year description; later changes not covered. OCR text, figures not checked against page images.",
    "locator": "pp. 1-30 of the issue (archive leaves n1-n15).",
    "geography": "Chicago"
  },
  {
    "id": "SRC-TRN-NEW-3",
    "authorOrInstitution": "Railway Age",
    "title": "Boeing air passenger service (Railway Age, 5 July 1930)",
    "publicationDate": "1930-07-05",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_railway-age_1930-07-05_89_1",
    "summary": "Boeing's Chicago-San Francisco passenger planes carried two pilots 'and a stewardess. It is believed that this is the first time in the history of air transportation that the couriers on planes have been women instead of men'; fare $200 Chicago-San Francisco.",
    "reliability": "Contemporary trade-press report.",
    "limitations": "1930: evidence for the post-1927 date of stewardesses. OCR text.",
    "locator": "p. 15 (archive leaf n16).",
    "geography": "Chicago-San Francisco"
  }
]
```
### New equipment records (1)

```json
[
  {
    "id": "EQ-TRN-NEW-1",
    "recordKind": "category",
    "registryClass": "historical",
    "temporalClass": "primary",
    "canonicalName": "Union passenger terminal fittings and baggage handling (Chicago Union Station, 1925)",
    "category": "transportation",
    "subcategory": "rail travel",
    "description": "The equipment a traveller met in Chicago's new Union Station: a waiting room with a central information counter and four-face clock and long walnut benches; a quick-service lunchroom and a dining room; a women's waiting room with lavatories; a barber shop; ticket lobby; train gates with an illuminated train indicator at each track; and, out of sight, baggage and mail moved on separate platforms by electric burden trucks, tractors and trailers up and down ramps, with pneumatic tubes in the baggage room.",
    "introduction": {
      "date": "1925",
      "note": "Station opened in 1925 (SRC-TRN-NEW-2)."
    },
    "availability": {
      "classification": "institutional",
      "existedIn1927": "yes",
      "chicagoAvailability": "documented",
      "geographicNotes": "Chicago Union Station (Canal Street); other Chicago terminals differed.",
      "basis": "Railway Age description of the opened station (SRC-TRN-NEW-2)."
    },
    "manufacturers": [
      {
        "name": "Elwell-Parker",
        "note": "electric burden trucks and tractors",
        "sourceIds": [
          "SRC-TRN-NEW-2"
        ]
      },
      {
        "name": "Mercury",
        "note": "electric tractors and castor trailers",
        "sourceIds": [
          "SRC-TRN-NEW-2"
        ]
      },
      {
        "name": "Hutchinson",
        "note": "train indicators",
        "sourceIds": [
          "SRC-TRN-NEW-2"
        ]
      }
    ],
    "documentedUse": "Passenger waiting, dining and grooming; train announcement at the gates; mechanical baggage and mail handling (SRC-TRN-NEW-2).",
    "narrativeRelevance": "A common arrival and departure scene: the information counter and clock as meeting place; the train indicator as the cue; baggage handled out of sight by electric trucks.",
    "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved): setting only; no explicit mechanical representation.",
    "anachronismWarnings": [
      "No men's smoking room or men's waiting room in 1925: the planners left them out deliberately."
    ],
    "artworkBrief": "Vast travertine waiting room, walnut double benches, an octagonal marble information counter with a four-faced clock on a central pedestal; at the train gates, steel-and-glass vestibule doors with a lettered indicator board between entrance and exit (no real railway emblems).",
    "confidence": "directly-documented",
    "citations": [
      {
        "sourceId": "SRC-TRN-NEW-2",
        "locator": "archive leaves n1-n15",
        "supports": "Facilities, fittings and baggage-handling equipment."
      }
    ],
    "unresolvedQuestions": [
      "Equipment of the other Chicago terminals (Dearborn, LaSalle Street, Grand Central, Central, North Western) in 1927."
    ],
    "reviewStatus": "unreviewed"
  }
]
```
### Edits to existing records (4)

| Record | Field | Old value | New value (append = added item) | Reason |
|---|---|---|---|---|
| EQ-TRN-0031 | `citations` (append) | [{"sourceId": "SRC-TRN-018", "supports": "NAT passenger rate and fare"}, {"sourceId": "SRC-TRN-024", "supports": "Boeing two-passenger cabin"}] | {"sourceId": "SRC-TRN-NEW-1", "locator": "leaf n28", "supports": "In January 1928 NAT carried only mail and express between New York and Chicago, and passengers only between Chicago and Dallas."} | UQ-286. |
| EQ-TRN-0031 | `citations` (append) | [{"sourceId": "SRC-TRN-018", "supports": "NAT passenger rate and fare"}, {"sourceId": "SRC-TRN-024", "supports": "Boeing two-passenger cabin"}] | {"sourceId": "SRC-TRN-022", "locator": "p. 731 (leaf n30)", "supports": "NAT took over the New York-Chicago air mail from 1 July 1927."} | UQ-286. |
| EQ-TRN-0031 | `citations` (append) | [{"sourceId": "SRC-TRN-018", "supports": "NAT passenger rate and fare"}, {"sourceId": "SRC-TRN-024", "supports": "Boeing two-passenger cabin"}] | {"sourceId": "SRC-TRN-NEW-3", "locator": "p. 15 (leaf n16)", "supports": "Stewardesses first carried in 1930 (Boeing, Chicago-San Francisco), so none in 1927."} | UQ-016 (ANA-051). |
| EQ-TRN-0031 | `anachronismWarnings` (append) | null | "No scheduled New York-Chicago air passenger service was found for 1927: the route carried mail and express only (SRC-TRN-NEW-1)." | UQ-286. |

## personal-possessions.json

### New sources (2)

```json
[
  {
    "id": "SRC-PER-NEW-1",
    "authorOrInstitution": "Cellucotton Products Co., Chicago (advertisement in Mid-Week Pictorial)",
    "title": "This new way removes cold cream safely: Kleenex Sanitary Cold Cream Remover (Mid-Week Pictorial, 25 December 1924)",
    "publicationDate": "1924-12-25",
    "sourceType": "primary-advertisement",
    "accessLevel": "pages-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_midweek-pictorial_1924-12-25_20_18",
    "summary": "Full-page advertisement: Kleenex, 'a soft, velvety tissue ... Use it once, then throw it away', 25 cents 'at all drug and department stores', made by Cellucotton Products Co., 166 W. Jackson Blvd., Chicago (factories Neenah, Wis.). Under 'Other uses of Kleenex': 'FOR COLDS: It is recommended in place of handkerchiefs for bad colds and other infectious diseases. Sanitary and economical. Easily disposed of.' Also for babies, polishing glassware and spectacles, and drying razors.",
    "reliability": "Maker's own national advertisement; read from the page image.",
    "limitations": "Marketed chiefly as a cold-cream remover; shows the handkerchief use was promoted, not how common it was.",
    "locator": "p. 27 (archive leaf n26); read from the page image.",
    "geography": "United States (Chicago maker)"
  },
  {
    "id": "SRC-PER-NEW-2",
    "authorOrInstitution": "Cellucotton Products Co. (advertisement in Theatre Magazine)",
    "title": "Kleenex 'Kerchiefs advertisement (Theatre Magazine, September 1926)",
    "publicationDate": "1926-09",
    "sourceType": "primary-advertisement",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/theatre-magazine_1926-09_44_3",
    "summary": "Coupon advertisement for a free seven-day supply: 'It is called Kleenex 'Kerchiefs— absorbent. Dainty and exquisite, you use, then discard them', still sold 'To Remove Cold Cream'.",
    "reliability": "Maker's own advertisement.",
    "limitations": "OCR text; the 'Kerchiefs name shows the handkerchief association in branding by 1926.",
    "locator": "Archive leaf n58 (OCR).",
    "geography": "United States"
  }
]
```
### New equipment records (1)

```json
[
  {
    "id": "EQ-PER-NEW-1",
    "recordKind": "item",
    "registryClass": "historical",
    "temporalClass": "primary",
    "canonicalName": "Kleenex disposable cleansing tissues",
    "alternativeNames": [
      "Kleenex 'Kerchiefs",
      "sanitary cold cream remover"
    ],
    "category": "personal-possessions",
    "subcategory": "toiletries",
    "description": "Soft creped cellulose-wadding tissues sold in a 25-cent package at drug and department stores by the Chicago firm Cellucotton Products Co. (the Kotex makers), advertised from 1924 to women as a throwaway cold-cream remover. The makers also recommended them 'in place of handkerchiefs for bad colds' (1924) and by 1926 called them Kleenex 'Kerchiefs.",
    "introduction": {
      "date": "1924",
      "note": "Advertised nationally by December 1924 (SRC-PER-NEW-1); earlier 1924 dates not checked."
    },
    "availability": {
      "classification": "commercially-available",
      "existedIn1927": "yes",
      "chicagoAvailability": "inferred",
      "geographicNotes": "Maker's head office at 166 W. Jackson Blvd., Chicago.",
      "basis": "Sold 'at all drug and department stores' in national advertising, 1924 and 1926 (SRC-PER-NEW-1, SRC-PER-NEW-2); no Chicago store advertisement read."
    },
    "manufacturers": [
      {
        "name": "Cellucotton Products Co.",
        "note": "166 W. Jackson Blvd., Chicago; factories Neenah, Wis.",
        "sourceIds": [
          "SRC-PER-NEW-1"
        ]
      }
    ],
    "typicalOwners": [
      "women using cold cream"
    ],
    "acquisitionChannels": [
      "retail-store",
      "department-store"
    ],
    "socialAssociations": "A modern, hygienic beauty product aimed at women; using it as a handkerchief was a promoted novelty, not yet ordinary.",
    "anachronismWarnings": [
      "A box of tissues as everyone's everyday handkerchief is later; in 1927 tissues are a woman's toilette product, occasionally used for colds."
    ],
    "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved): no explicit mechanical representation.",
    "artworkBrief": "A small flat paper carton of white tissues on a dressing table beside a cold-cream jar; no brand lettering.",
    "confidence": "directly-documented",
    "citations": [
      {
        "sourceId": "SRC-PER-NEW-1",
        "locator": "p. 27 (leaf n26)",
        "supports": "Product, maker, Chicago address, 25-cent price, outlets, handkerchief use for colds."
      },
      {
        "sourceId": "SRC-PER-NEW-2",
        "locator": "leaf n58",
        "supports": "'Kleenex 'Kerchiefs' name in 1926."
      }
    ],
    "unresolvedQuestions": [
      "How widely tissues were used as handkerchiefs in 1927, and the package size at 25 cents."
    ],
    "reviewStatus": "unreviewed"
  }
]
```
### Price observations (1)

```json
[
  {
    "id": "PR-PER-NEW-1",
    "equipmentId": "EQ-PER-NEW-1",
    "itemAsListed": "Kleenex Sanitary Cold Cream Remover, at all drug and department stores",
    "amount": 0.25,
    "amountHigh": null,
    "currency": "USD",
    "unit": "package",
    "priceType": "retail",
    "date": "1924-12-25",
    "place": "United States (national advertisement; Chicago maker)",
    "seller": "Cellucotton Products Co. (through drug and department stores)",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-PER-NEW-1",
    "locator": "p. 27 (leaf n26)",
    "notes": "Read from the page image. About half an hour's pay at the NICB unskilled rate."
  }
]
```
### Relationships (1)

```json
[
  {
    "id": "REL-PER-NEW-1",
    "from": "EQ-PER-NEW-1",
    "to": "EQ-PER-0037",
    "type": "alternative-to",
    "basis": "documented",
    "confidence": "directly-documented",
    "sourceIds": [
      "SRC-PER-NEW-1"
    ],
    "note": "Recommended by the maker 'in place of handkerchiefs for bad colds' (1924)."
  }
]
```
### Edits to existing records (3)

| Record | Field | Old value | New value (append = added item) | Reason |
|---|---|---|---|---|
| EQ-PER-0037 | `availability.basis` (replace) | "Cheap handkerchiefs in many grades for men, women and children in a national catalogue (SRC-PER-001); disposable tissues were not yet marketed as handkerchiefs. Classification lowered from ubiquitous to common: it rested only on catalogue pages, which show supply, not how widely the item was owned (EQT-040/EQT-041 consistency rule)." | "Cheap handkerchiefs in many grades for men, women and children in a national catalogue (SRC-PER-001). Disposable tissues existed (Kleenex, from 1924, EQ-PER-NEW-1) and were promoted for colds, but were sold as a cold-cream remover; the cloth handkerchief remained the everyday article. Classification lowered from ubiquitous to common: it rested only on catalogue pages, which show supply, not how widely the item was owned (EQT-040/EQT-041 consistency rule)." | Contradicted by SRC-PER-NEW-1 (UQ-016). |
| EQ-PER-0037 | `unresolvedQuestions` (replace) | ["When disposable facial tissues began to be sold as handkerchief substitutes; background knowledge puts it around 1930 (not read)."] | ["How widely disposable tissues were used as handkerchiefs by 1927 (promoted for colds from 1924: EQ-PER-NEW-1)."] | UQ-016. |
| EQ-PER-0037 | `anachronismWarnings` (replace) | ["Boxed disposable tissues used as handkerchiefs are a later habit (verify date)."] | ["Boxed tissues as everyone's everyday handkerchief are later; in 1927 Kleenex existed (from 1924) as a women's cold-cream remover, also promoted for colds."] | UQ-016. |

## clothing.json

### New sources (1)

```json
[
  {
    "id": "SRC-CLO-NEW-1",
    "authorOrInstitution": "Business Week",
    "title": "Talon slide-fastener campaign (Business Week, 18 July 1936)",
    "publicationDate": "1936-07-18",
    "sourceType": "primary-periodical",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_business-week_1936-07-18",
    "summary": "On the 'buttonless fly' campaign: 'In the making of trousers, tailors had to reverse their routine and start with the fly'; old-timers had prophesied the campaign would fail, but Talon 'turned the trick with years of missionary work among clothing manufacturers'; advertisements claimed 8,000,000 'Taloned trousers'.",
    "reliability": "Contemporary business-press account.",
    "limitations": "Gives the mid-1930s adoption, not a first date. OCR text, partly garbled columns.",
    "locator": "p. 31 (archive leaf n33).",
    "geography": "United States"
  }
]
```
### Edits to existing records (2)

| Record | Field | Old value | New value (append = added item) | Reason |
|---|---|---|---|---|
| EQ-CLO-0050 | `introduction` (replace) | {"date": null, "note": "Later than 1927; exact adoption date not researched in this pass."} | {"date": "1936", "circa": true, "note": "The zip fly was being established in American trousers through a years-long manufacturer campaign by 1936 (SRC-CLO-NEW-1); the first date is not fixed."} | UQ-016. |
| EQ-CLO-0050 | `citations` (append) | [{"sourceId": "SRC-CLO-001", "locator": "p.238 (n239); OCR search", "supports": "Riveted buttons on overalls; zipper only on bags."}, {"sourceId": "SRC-CLO-002", "locator": "p.220 (n231)", "supports": "Slide fastener on overshoe only."}] | {"sourceId": "SRC-CLO-NEW-1", "locator": "p. 31", "supports": "Zip-fly trousers adopted in the mid-1930s after a long campaign."} | UQ-016. |

## Register updates (unresolved-questions.md)

Replacement text is for a new "Update (EQT-094)" line under each entry; earlier status lines stay. IDs are the provisional ones above.

| UQ ID | New status | Replacement text for the status/answer line |
|---|---|---|
| UQ-010 | open | **Update (EQT-094):** still open. Context only: Chicago used 1,040 kWh per capita in 1926 and Commonwealth Edison's customers rose 61% in five years (Electrical World, 23 Apr 1927). Ten FTS queries (52 to 1,828 hits) gave no 1927 residential customer count, wired-dwelling share or DC-network extent. Route: REQ-EDISON; Electrical World statistical number, early 1928. |
| UQ-016 | partly answered | **Update (EQT-094):** partly answered. Tissues: Kleenex (Cellucotton Products Co., Chicago) advertised 25 Dec 1924 at 25c and recommended "in place of handkerchiefs for bad colds"; "Kleenex 'Kerchiefs" by Sept 1926 (SRC-PER-NEW-1, -2; EQ-PER-NEW-1). Zip fly: established by about 1936 after Talon's campaign (SRC-CLO-NEW-1). Nylon: yarn in pilot plant Sept 1939, stockings on retail sale 1940 (Textile World; Textile Industries). Stewardesses: first in 1930, Boeing (SRC-TRN-NEW-3). Other items open. |
| UQ-024 | open | **Update (EQT-094):** still open. NCR and Dictaphone price searches (3,382 and 4,049 hits) found no list prices. Route: Office Appliances 1927 price-book articles; NCR catalogues. |
| UQ-041 | partly answered | **Update (EQT-094):** partly answered. Colt Police Positive Special announced Sept-Nov 1908 (SRC-ARM-NEW-1). Remington Model 24 (.22 autoloading rifle) announced July 1922 (SRC-ARM-NEW-2). S&W Military & Police narrowed: a "Smith & Wesson of new design" before the Army board, July 1899. Colt .32 pocket automatic open. |
| UQ-053 | open | **Update (EQT-094):** still open. Fire Engineering searches found other cities' purchases and the San Francisco smoke room, not CFD equipment. Route: REQ-CFD; the CFD monthly *Fire*. |
| UQ-055 | open | **Update (EQT-094):** still open. Lead: Proceedings of the National Society for the Prevention of Blindness conference, Oct 1927 (goggle types). Route: FTS for National Safety News 1925-28. |
| UQ-056 | open | **Update (EQT-094):** still open. 1,068 hits; Bureau of Mines and a San Francisco "hard boiled hat" item, nothing for Illinois. Route: Coal Age 1926-30; Illinois coal reports. |
| UQ-057 | open | **Update (EQT-094):** still open. MSA appears only in buyers' guides without prices. Route: REQ-TRADECAT. |
| UQ-058 | open | **Update (EQT-094):** still open. Only federal specifications for welders' goggles and helmets surfaced. Route: Welding Engineer 1925-29 advertisements. |
| UQ-061 | open | **Update (EQT-094):** still open. Americanization bibliographies cite an "English for safety" campaign (Safety, Feb 1918); nothing on Chicago employers. Route: NSC bulletins; International Harvester and Illinois Steel safety literature. |
| UQ-064 | answered | **Update (EQT-094):** answered. Yes: halazone tablets made by Abbott Laboratories (Chicago) and sold by Squibb in Chicago were on the U.S. market by 1919-23 (SRC-EXP-NEW-1); the Girl Scouts recommended Abbott's tablets for hikes in 1926 (SRC-EXP-NEW-2). Price not found. Historical only; no quantities recorded. |
| UQ-077 | open | **Update (EQT-094):** still open. Press-card searches found a 1928 forgery warning and a play (fiction). Route: Editor & Publisher Chicago columns 1925-29; City News Bureau histories. |
| UQ-080 | narrowed | **Update (EQT-094):** narrowed. Comparator: West Penn Power's 1924 standard had linemen supply their own climbers, safety belts and small tools; the company furnished rubber gloves and protective equipment (SRC-OCC-NEW-2). No Chicago rule found. |
| UQ-089 | open | **Update (EQT-094):** still open. Six FTS queries found Bell System totals and Denver, not a list of Chicago dial offices in 1927. Route: Bell Telephone Quarterly / Western Electric News cut-over notices; 1927 Chicago directory. |
| UQ-090 | answered | **Update (EQT-094):** answered for Chicago. Illinois Bell's Chicago schedule charged 50c a month for a hand set from 4 Apr 1927 (25c from 16 Feb 1928) (SRC-COM-047); suburban and downstate hand-set rates heard by the ICC 11 May 1927 (SRC-COM-NEW-1). Comparator: C&P 50c a month extra, sets cost $8 more (SRC-COM-NEW-2). First national date remains SRC-COM-019. |
| UQ-096 | open | **Update (EQT-094):** still open. Institutional photostat use 1925-28 seen, no charges; no mimeograph list price. Route: A. B. Dick catalogues; library reports. |
| UQ-102 | open | **Update (EQT-094):** still open. `illustratedcatalo0000vari` is the 1924 Boston edition already registered (SRC-MED-009); its prices were a separate list not in the scan. Route: REQ-TRADECAT. |
| UQ-103 | answered | **Update (EQT-094):** answered for the address. V. Mueller & Co., Ogden Ave., Van Buren & Honore Sts., "In the Heart of Medical Chicago", 1925-28 (SRC-MED-NEW-5); Sharp & Smith exhibited at the AMA in 1918 (SRC-MED-NEW-3). Scale only as an advertising claim. |
| UQ-105 | open | **Update (EQT-094):** still open. Route: JAMA "Hospital Service in the United States" 1927-28; Presbyterian Hospital reports. |
| UQ-107 | open | **Update (EQT-094):** still open. Searches found Scout kits and car tool kits only. Route: J&J and Bauer & Black catalogues. |
| UQ-111 | answered | **Update (EQT-094):** answered: 1915. Pyrex laboratory glass advertised in Science, 31 Dec 1915 (SRC-MED-NEW-2); laboratory glassware advertised in School Science and Mathematics May-June 1916. An earlier 1915 month is not excluded. |
| UQ-112 | narrowed | **Update (EQT-094):** narrowed. Tycos in clinical use by July 1910 (SRC-MED-NEW-4); Baumanometer exhibited by Tiemann at the AMA, May 1918 (SRC-MED-NEW-3). Introduction years still open. |
| UQ-113 | open | **Update (EQT-094):** still open. Western Electric low-voltage cathode-ray tube described 1927 (AIEE), no Chicago laboratory found. |
| UQ-115 | partly answered | **Update (EQT-094):** partly answered for Black physicians. 1927: only eight Black hospitals approved for internships nationally, one being Provident (Chicago); 150-200 Black graduates a year for 40-50 internships (SRC-MED-NEW-6). Cook County Physicians' Association petitioned Mayor Thompson for a South Side public institution "open to all physicians, nurses and patients, without regard to race" (SRC-MED-NEW-7). Women, Chinese American and immigrant physicians, hospital privileges and credit still open. Europe PMC does not index 1920s JNMA. |
| UQ-125 | open | **Update (EQT-094):** still open. Route: Weekly Underwriter 1927 Chicago rate items. |
| UQ-145 | open | **Update (EQT-094):** still open. Route: Crosby-Fiske-Forster Handbook of Fire Protection on watch-service credits; Detex catalogues. |
| UQ-163 | open | **Update (EQT-094):** still open. Prepayment-meter hits belong to Brooklyn Union and Public Service of New Jersey, not Peoples Gas. Route: REQ-UTILITY; Moody's Public Utilities 1928. |
| UQ-167 | answered | **Update (EQT-094):** answered for Chicago Union Station (Railway Age, 4 July 1925; SRC-TRN-NEW-2; EQ-TRN-NEW-1). Other terminals open. |
| UQ-176 | partly answered | **Update (EQT-094):** partly answered (national, 1926-27). R.N. median $6 a day (quartiles $6-$7), practical nurse $5; median R.N. earned $1,297 in 1926, about 216 days' work (SRC-MED-NEW-1; PR-MED-NEW-1, -2). The archive.org text is downloadable, not lending-only. Chicago rate open. |
| UQ-201 | answered | **Update (EQT-094):** answered. Scale effective 1 May 1923 (SRC-OCC-NEW-1): wheelsmen, lookouts, firemen, oilers, water tenders $105; ordinary seamen $77; coal passers $72; porters $75; boatswains and deck engineers $121; chief cooks $138-$155; second cooks $88. In force through 1928 (SRC-ECO-033). PR-OCC-NEW-1 to -3. |
| UQ-202 | open | **Update (EQT-094):** still open. The E&P "$57 a week" scale (10 Dec 1927) is Scranton's. Lead: The Quill, 1928, on the City News Bureau. |
| UQ-207 | open | **Update (EQT-094):** still open. Leads only: Marine Engineering June 1927 and Marine Review Aug 1927 on the association's welfare plan. |
| UQ-215 | open | **Update (EQT-094):** still open. ENR 1928 gives Sanitary District (public) salaries only. Route: ASCE salary report 1930. |
| UQ-219 | partly answered | **Update (EQT-094):** partly answered. Chicago on the New York-Chicago telephotograph circuit by 1925 (SRC-COM-NEW-3); 1928 charge $50 per 5x7 picture Boston-San Francisco, intermediate rates between other stations (SRC-COM-NEW-4; PR-COM-NEW-1). Chicago rate and office open. |
| UQ-222 | open | **Update (EQT-094):** still open. Lead: used school projectors $165-$225 with stereopticon, $150-$195 without (Educational Screen, 1928). |
| UQ-226 | open | **Update (EQT-094):** still open. Hardware Age Chicago market pages mention knife lines without prices. |
| UQ-232 | open | **Update (EQT-094):** still open. S. S. White office-system prices only. Route: S. S. White and Ritter catalogues. |
| UQ-239 | open | **Update (EQT-094):** still open. Route: MSA catalogue (REQ-TRADECAT). |
| UQ-240 | partly answered | **Update (EQT-094):** partly answered (national). Night depositories "put into operation by many banks" by May 1927 (SRC-SEC-NEW-1; AV-SEC-NEW-1); town banks installing them June 1927. No Chicago bank named. |
| UQ-255 | open | **Update (EQT-094):** still open. The 1929 IMJ "new Fee Bill" is Adams County's. Route: Chicago Medical Society Bulletin; IMJ indexes. |
| UQ-259 | open | **Update (EQT-094):** still open. Route: Presbyterian Hospital annual reports 1926-28. |
| UQ-261 | open | **Update (EQT-094):** still open. Route: CCMC industrial medical service volume. |
| UQ-264 | open | **Update (EQT-094):** still open. Route: N.A.R.D. Journal 1927; Illinois Registration and Education reports. |
| UQ-286 | answered | **Update (EQT-094):** answered in substance (negative). NAT flew New York-Chicago from 1 July 1927 for mail and express only; in Jan 1928 it carried passengers only Chicago-Dallas (SRC-TRN-NEW-1; SRC-TRN-022). No scheduled New York-Chicago passenger service found for 1927. `strongly-inferred`. |

The Priority 1 summary table should read: UQ-010 "open (EQT-094: context only)"; UQ-115 "partly answered (EQT-094: internships and public hospitals, Black physicians, 1927)".
