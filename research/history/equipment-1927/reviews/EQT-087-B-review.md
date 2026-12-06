# EQT-087-B: Independent record-level review of clothing, personal possessions, domestic and institutional, historical economics and character profiles

**Status:** review complete; no finding has been resolved yet. The review did not edit any registry, register or dossier file.
**Reviewer:** independent review agent (EQT-087, group B)
**Scope:** every record in five files under `registry/records/`:

| File | Equipment records | Other content |
|---|---|---|
| `clothing.json` | 82 (EQ-CLO-0001..0082) | sources SRC-CLO-001..037, prices, availability observations, relationships |
| `personal-possessions.json` | 84 (EQ-PER-0001..0084) | sources SRC-PER-001..029 |
| `domestic-and-institutional.json` | 76 (EQ-DOM-0001..0076) | sources SRC-DOM-001..051 |
| `historical-economics.json` | 2 (EQ-ECO-0001, -0002) | sources SRC-ECO-001..049 |
| `character-profiles.json` | none | 28 profiles (CP-001..028), 1,004 possession entries |

The records were checked against `research-methodology.md` (§4 confidence, §5 access and citation), `availability-methodology.md`, `equipment-taxonomy.md`, `owner-decisions.md`, `registry/equipment.schema.json`, ART-ORIG-015..018, and the earlier reviews EQT-040, EQT-041, EQT-067 and EQT-086.

## Method

- **Pass 1 (every record).** Read-only Python scripts in the group B scratch folder (`src/load.py`, `checks.py`, `dump.py`, `cp.py`, `opened.py`, `status.py`) dumped each record with its citations, prices, availability observations and relationships. For each record I checked:
  - the citation and its source access level;
  - confidence and observation type;
  - `classification` and `chicagoAvailability` against availability-methodology;
  - introduction dates, taxonomy and duplicates;
  - prices and the labour-time arithmetic against the NICB reference wage ($24.13 a week, 49 cents an hour);
  - relationships and merge state;
  - safety and policy wording;
  - conflicts with owner decisions.

  `cp.py` resolved every profile possession to its registry record. It flagged missing or merged targets and dollar figures in possession notes that match no registry price for the linked record. I then read each flagged item.
- **Schema.** Python `jsonschema` against `registry/equipment.schema.json` gives 0 errors for all five files. The `aevor-equipment` validator could not be run because `dotnet` is not installed in this environment, so its warnings were not checked.
- **Pass 2 (sources opened, chosen by risk).** 38 cited sources were opened, covering 44 equipment records and about 75 individual claims; see §2. A record is marked source-checked only when at least one of its cited claims was compared against the opened source.
  - Page images:
    - Chicago Daily Tribune 16 Mar 1927 (n18), https://archive.org/details/per_chicago-daily-tribune_1927-03-16_86_64
    - Tribune 8 Aug 1927 (n11), https://archive.org/details/per_chicago-daily-tribune_1927-08-08_86_188
    - Tribune 26 Feb 1927 (n1), https://archive.org/details/per_chicago-daily-tribune_1927-02-26_86_49
    - Tribune 13 Mar 1927 (n85), https://archive.org/details/per_chicago-daily-tribune_1927-03-13_86_11
    - Tribune 6 Feb 1927 (n25), https://archive.org/details/per_chicago-daily-tribune_1927-02-06_86_6
  - OCR text (archive.org hOCR search text):
    - Tribune 12 Jan, 13 Mar (n170), 23 Mar (n4, n19), 16 Jun, 11 Feb, 13 Apr, 29 Apr, 14 May, 1 Apr 1927
    - Montgomery Ward No. 106 (n312, n339, n351, n388), https://archive.org/details/montgomery-ward-catalogue-106-1927
    - Vogue 1 Mar 1927 (n102)
    - Jewelers' Circular 19 Jan 1927 (whole issue, n28) and 15 Jun 1927 (n20)
    - Homiletic and Pastoral Review Sept 1928
    - Fortnightly Review 1927 (Lohmann)
    - Houghteling 1927, https://archive.org/details/incomestandardof0000leil (n129-n143, with page images of the tables)
    - Zorbaugh, https://archive.org/details/goldcoastslumsoc00zorb
    - Anderson, *The Hobo*, pp. 27-29 and 33-34
    - Field Museum annual report 1927
    - Chicago Public Library 56th annual report
    - Chicago City Council Proceedings vol. 103, https://archive.org/details/proceedingsofcit103chic
    - Sargent, *Handbook of Private Schools*, 11th edn, https://archive.org/details/in.ernet.dli.2015.89450 (djvu text only)
  - FRASER PDF text: BLS Bulletin 457, https://fraser.stlouisfed.org/files/docs/publications/bls/bls_0457_1928.pdf (PDF page = printed page + 4).
  - Library of Congress ALTO full text (loc.gov resource JSON, then tile.loc.gov storage XML):
    - Washington Times 31 Oct 1927, p. 18
    - New Britain Herald 21 Jun 1928, p. 11
    - Frigidaire and Kelvinator notices (SRC-DOM-008, -010, -011)
    - Evening Star 30 Apr 1927 (Stevens Hotel)
    - Westinghouse/Stevens advertisement (SRC-DOM-015)
    - AP "Cafes must bar hip sippers" (SRC-DOM-016)
  - Case law: Weinstein v. Lotsoff, https://static.case.law/ill-app/232/cases/0566-01.json
  - Repository files: `great-lakes-1927/research-pass-13-clothing-retail.md` and `luxury-goods/personal/README.md`, read to trace where the internal citations come from. They were not treated as evidence.
- **Not reached, so nothing that rests only on these is counted as verified:**
  - HathiTrust and Google Books (blocked).
  - chroniclingamerica.loc.gov (HTTP 403; loc.gov was used instead).
  - The Chicago Whip (SRC-CLO-004/005/015/016) and Chicago Defender.
  - The Goodrich schedule (SRC-DOM-020): the $4 parlor rate was not found in the OCR.
  - Statistics of Income 1927 (SRC-ECO-049).
  - University of Chicago Press catalogue $22 (SRC-PER-021).
  - SRC-CHP-001 (USDA farm families; see R5-B-28).
  - The Berrien County Record PDFs (R5-B-08), which were identified but not opened.
  - The `aevor-equipment` validator.

## 1. Verdicts by area

| Area | Verdict |
|---|---|
| Source fidelity (prices) | Mostly sound. About 75 claims were checked; 70 are correct. Errors: Miller & Co. sale prices recorded as regular prices (R5-B-01); a correct price cited to the wrong source and page (R5-B-02); a price dated to the wrong issue (R5-B-17) and another to the wrong advertisement date (R5-B-18). |
| Source fidelity (records) | Several description sentences have no cited support (R5-B-03, R5-B-14, R5-B-15). Houghteling page locators are wrong in three records (R5-B-09). |
| Availability classification | `ubiquitous` rests on catalogue supply alone in 13 records (R5-B-04). Four records keep `chicagoAvailability: inferred` although they now hold Chicago store prices (R5-B-05). |
| Confidence and access levels | Two sources overstate their access level (R5-B-07). Repository research passes are cited as evidence and carry `directly-documented` observations (R5-B-08). Ten records give introduction dates from background knowledge (R5-B-10). |
| Merges and relationships | Two merged clothing records and one merged personal-possessions record still hold prices and availability observations (R5-B-06). One relationship is superseded by a later record (R5-B-16). |
| Duplicates | No new duplicate classes. A sewing-machine price sits on the sewing-kit record, and there is no sewing-machine record (R5-B-12). |
| Character profiles | All 1,004 possession links resolve. No profile links to a merged or missing record, and the 8 entries without IDs are intentional. One link is wrong (CP-001, R5-B-11), and there are two arithmetic slips (R5-B-28). Labour-time and budget arithmetic is otherwise correct. |
| Historical economics | Both records are sound. Union-scale figures checked against Bulletin 457 match. |
| Safety and policy | No blocker. The legal notes on the dog licence (EQ-DOM-0047), the lodge records (EQ-DOM-0064), padlocking and the mourning trade are factual. The artwork briefs use invented names as ART-ORIG-015..018 require. One availability basis cites fictional canon as evidence (R5-B-13). |
| Owner decisions | No conflict found. Checked: OD-GDI-07, OD-EQ-04, OD-EQ-08 (RC-02 strap watch; R5-B-05 strengthens EQ-PER-0018), ART-ORIG-015..018, and the NICB reference wage, which all labour-time notes use consistently. |

## 2. Spot-check table (pass 2)

| # | File | Claim | Record / source | What I found | Verdict |
|---|---|---|---|---|---|
| 1 | CLO | Mandel mourning hats $15-20 | EQ-CLO-0077, PR-CLO-0100 / SRC-EDG-029 "p. 15" | Price is right, but it is on p. 19 (image n18) of the 16 Mar issue, in a Mandel Brothers ad, not in the slungshot report | see R5-B-02 |
| 2 | CLO | Mink $1,250→695, $1,500→895, $2,200→1,495, $3,000→1,950 | EQ-CLO-0078 / SRC-CLO-022 n11 | Matches the page image | correct |
| 3 | CLO | Ermine "regular $850-$1,750", cut to $650 | PR-CLO-0103 / SRC-CLO-022 n11 | Page reads "August Sale prices, $1750, $1250, $950 and $650" | see R5-B-01 |
| 4 | CLO | Raccoon "reduced to" $195, regular up to $550 | PR-CLO-0105 / SRC-CLO-022 n11 | "August Sale prices, $550, $450, $375, $295, $245, $195" | see R5-B-01 |
| 5 | CLO | Hudson seal from $235 | PR-CLO-0104 / SRC-CLO-022 n11 | Sale prices $575, $485, $375, $295 and $235 | price correct; description range wrong (R5-B-01) |
| 6 | CLO | Carson squirrel about $500 | EQ-CLO-0078 / SRC-CLO-022 | Matches | correct |
| 7 | CLO | Hudson seal $345 at The Fair, terms | EQ-CLO-0078 / SRC-CLO-024 | $345 (formerly $425); $86.25 down + 25 × $10.35 = $345 | correct |
| 8 | CLO | Lebolt diamond and platinum ranges | EQ-CLO-0079 / SRC-CLO-023 | Matches OCR | correct |
| 9 | CLO | Dallas cultured pearls $1,500/$1,800 sold as $2,600/$3,600 | EQ-CLO-0080 / SRC-CLO-033 n28 | Matches | correct |
| 10 | CLO | Mikimoto Sesqui grand prize, NY office, European laboratories | EQ-CLO-0080 / SRC-CLO-033 | Not in the 19 Jan 1927 issue | see R5-B-03 |
| 11 | CLO | Rothschild suits $65-95; "$150 custom tailor" | EQ-CLO-0047 / SRC-CLO-027 n4 | Matches | correct; see R5-B-05 |
| 12 | CLO | D. B. Hansen cassocks $30-45 and cloaks | EQ-CLO-0076 / SRC-CLO-020 | Matches (text at n3) | correct |
| 13 | CLO | Lohmann altar boys' cassocks $4.75-5.25 | EQ-CLO-0076 / SRC-CLO-021 | $5.25 for ages 11-14 found | correct |
| 14 | PER | Ward strap watch $12.69 | PR-PER-0020 (and duplicate PR-CLO-0058) / Ward n312 | Matches | correct; duplicate see R5-B-06 |
| 15 | PER | Lebolt strap watches "up to $300" | PR-PER-0119 / SRC-PER-023 | Matches OCR | correct |
| 16 | PER | Mandel Dunhill lighters $10 and $17.50 | PR-PER-0118 / SRC-PER-022 n1 | "Plated silver, small. $10. Gold and black leather, large. 17.50" | correct; see R5-B-05 |
| 17 | PER | Mandel cigarette case $27, holder $10 | EQ-PER-0084 / SRC-PER-022 n1 | Matches the page image | correct |
| 18 | PER | Humidor $29.75 at The Fair | EQ-PER-0084 / SRC-CLO-027 n19 | Matches OCR | correct |
| 19 | PER | Caron $26.35 | EQ-PER-0083 / SRC-PER-024 | Matches OCR | correct |
| 20 | PER | Sheaffer $8.75 | PR-PER-0122 / SRC-PER-027 | Matches OCR | correct |
| 21 | PER | Parker Duofold Jr $5 "(11 April)" | PR-PER-0121 / SRC-PER-028 (1 Apr issue) | No Parker or pen hit in the 1 Apr OCR | see R5-B-17 |
| 22 | DOM | Ward icebox $16.98, $18.98 | PR-DOM-0001 / Ward n339 | Matches | correct |
| 23 | DOM | Wardway Gyrator $87.50 / $97.50 | PR-DOM-0010 / Ward n351 | Matches | correct |
| 24 | DOM | Bankers' desk $33.99-41.95 | PR-DOM-0041 / Ward n388 | Matches | correct |
| 25 | DOM | Frigidaire $180 f.o.b. Dayton | EQ-DOM-0016 / SRC-DOM-008, -009 | Matches (ALTO) | correct |
| 26 | DOM | Kelvinator $210 | PR-DOM-0008 / SRC-DOM-010 | $210 in both the 15 Apr and 3 Jun notices; the "17 months" note is from 3 Jun | see R5-B-18 |
| 27 | DOM | Kelvinator $225 delivered (Cody); $15 down (Cordele) | EQ-DOM-0016, -0017 / SRC-DOM-011 | Matches | correct |
| 28 | DOM | GE refrigerator on retail sale Oct 1927; "on the market just one year" Jun 1928 | EQ-DOM-0018 / SRC-DOM-012, -013 | Both confirmed in ALTO text | correct; see R5-B-19 |
| 29 | DOM | Houghteling beds Table LX | EQ-DOM-0027 / SRC-DOM-004 | pp. 107-108 (n129-130) | correct |
| 30 | DOM | Bathrooms 195 families, 42.5% (Table LXIII) | EQ-DOM-0024 / SRC-DOM-004 | p. 111 (n133) | correct |
| 31 | DOM | Electric light 70.7% | EQ-DOM-0001, -0054 / SRC-DOM-004 | pp. 116-117 (n138) | correct |
| 32 | DOM | Comforts Table LXXIV: piano 94 (20.2%), victrola 188 (40.3%), radio 33, telephone 92 (19.7%), automobile 14 (3.0%) | EQ-DOM-0029 / SRC-DOM-004 | pp. 120-121 (n142-143) | correct; other records cite the wrong pages (R5-B-09) |
| 33 | DOM | Stevens Hotel size and opening | EQ-DOM-0035 / SRC-DOM-014 | Matches (ALTO) | correct |
| 34 | DOM | Westinghouse elevators at the Stevens | EQ-DOM-0036 / SRC-DOM-015 | Matches | correct |
| 35 | DOM | Elevator constructors 157.5 cents, $69.30 (1926: 147.5); helpers 110.0 cents, $48.40 | EQ-DOM-0036 / SRC-ECO-001 | Matches Bulletin 457 | correct |
| 36 | DOM | City elevator operator $1,980 (20 and 3) | EQ-DOM-0036 / SRC-ECO-007 | Matches | correct |
| 37 | DOM | Ice-truck chauffeurs 75.0 cents, $45.00 | EQ-DOM-0015 / SRC-ECO-001 (PDF p. 146) | Matches | correct |
| 38 | DOM | Zorbaugh kitchenette; rooming-house 1,139 / 23,007 / 71% | EQ-DOM-0037, -0048 / SRC-DOM-030 | Matches | correct |
| 39 | DOM | Anderson cage hotels and 10-cent beds | EQ-DOM-0050 / SRC-DOM-031 pp. 27-29, 33-34 | Matches | correct |
| 40 | DOM | AP: cafes must bar hip sippers | EQ-DOM-0038 / SRC-DOM-016 | Supreme Court refused the test case; no 1927 padlock date given | see R5-B-14 |
| 41 | DOM | CPL expenditure $14,244.73 | EQ-DOM-0042 / SRC-DOM-018 | Matches | correct |
| 42 | DOM | Field Museum 1,048,546 visitors; 772 cases | EQ-DOM-0043 / SRC-DOM-017 | Matches | correct |
| 43 | DOM | Projectionist $79.87 | EQ-DOM-0063 / SRC-ECO-007 | Matches | correct |
| 44 | DOM | Raklios commissary purchase | EQ-DOM-0066, -0067 / SRC-DOM-035 | Matches | correct |
| 45 | DOM | Weinstein v. Lotsoff: $490.90, $265 Hornthal, $1,000 caskets, reversed 14 Apr 1924 | EQ-DOM-0068 / SRC-DOM-040 | Matches | correct |
| 46 | DOM | 'Treasure' service for twelve $2,450; chests from $375 | EQ-DOM-0069 / SRC-DOM-047 | Matches | correct |
| 47 | DOM | Peacock Silver Salon | EQ-DOM-0069 / SRC-CLO-035 n20 | Matches | correct |
| 48 | DOM | Mandel 100-piece set $24.50 | EQ-DOM-0070 / SRC-DOM-042 n85 | Matches the page image | correct |
| 49 | DOM | Mandel Sarouk $650, Chinese $365, Mongolian $175, Anatolian $6.25 | EQ-DOM-0071 / SRC-DOM-042 n85 | Matches the page image | correct |
| 50 | DOM | 1400 Lake Shore Drive $18,700; assessments $56.38-319.46 | EQ-DOM-0072 / SRC-DOM-048 n25 | Image confirms $18,700 (OCR reads $18,760) | correct |
| 51 | DOM | Hubbard Woods house $16,500 (Maynard); Kelvinator-equipped | EQ-DOM-0073 / SRC-DOM-042 n170 | Matches OCR | correct |
| 52 | DOM | Private-school tuition (Latin $300-600; University School for Girls $1,500 / $200-450; Parker $180-300; Lake Forest Academy $1,100 / $340; Ferry Hall $1,000 / $350) | EQ-DOM-0076 / SRC-DOM-051 | Matches the djvu text | correct; North Shore Country Day see R5-B-26 |

## 3. Findings

### R5-B-01 (should-fix): Miller & Co. fur sale prices recorded as "regular" prices
**File:** `clothing.json`. **Records:** EQ-CLO-0078; PR-CLO-0103, PR-CLO-0105.

**Evidence:** Chicago Daily Tribune, 8 Aug 1927, p. 12, page image n11, https://archive.org/details/per_chicago-daily-tribune_1927-08-08_86_188. The Miller & Co. advertisement gives every figure as a sale price:
- Ermine: "August Sale prices, $1750, $1250, $950 and $650".
- Raccoon: "August Sale prices, $550, $450, $375, $295, $245, $195".
- Hudson seal: "$575, $485, $375, $295 and ... $235".

The only before-and-after pairs in the ad are the mink ($1,250→$695, $1,500→$895, $2,200→$1,495, $3,000→$1,950). Those are recorded correctly.

**Fix:**
- PR-CLO-0103 `itemAsListed`: old "Ermine coats, August sale (regular $850-$1,750)"; new "Ermine coats, August Sale prices $650, $950, $1,250 and $1,750". Set `amountHigh` from null to 1750. In `notes`, replace "Single sale price." with "Four sale prices; lowest $650. Page image checked." Recompute the labour-time range up to $1,750.
- PR-CLO-0105 `itemAsListed`: old "Raccoon coats ('Sorority' models), reduced to"; new "Raccoon coats, August Sale prices". Set `amountHigh` from null to 550. In `notes`, replace "Regular prices up to $550 stated." with "Six sale prices, $195 to $550; no regular price stated."
- PR-CLO-0104: set `amountHigh` from null to 575, and change `itemAsListed` from "Hudson seal coats, from" to "Hudson seal coats, August Sale prices $235-$575".
- EQ-CLO-0078 `description`:
  - old "Ermine ran $850 to $1,750 and was cut to $650 in the August sale."; new "Ermine was offered at August sale prices of $650 to $1,750."
  - old "Hudson seal, which was dyed and plucked muskrat sold under a seal name, cost $235 to $425."; new "Hudson seal, which was dyed and plucked muskrat sold under a seal name, cost $235 to $575 at Miller's August sale and $345 (formerly $425) at The Fair."

### R5-B-02 (should-fix): Mourning hats cited to a slungshot news report, at the wrong page
**Files:** `clothing.json` (citing `edged-weapons.json` SRC-EDG-029). **Records:** EQ-CLO-0077; PR-CLO-0100.

**Evidence:** SRC-EDG-029 is "Convention disorder report: 'one improvised slungshot was taken'" (excerpt-read, no locator), in the 16 Mar 1927 issue. EQ-CLO-0077 cites it at "p. 15" for "Mandel Brothers: New French Mourning hats $15 to $20", and PR-CLO-0100 says "Page image checked". The page image n18 of https://archive.org/details/per_chicago-daily-tribune_1927-03-16_86_64 shows the Mandel Brothers advertisement "New French Mourning hats, $15 to $20 / Fifth floor" on printed page 19. The price is right; the source record and page are wrong.

**Fix:**
- Add a source `SRC-CLO-038`: Chicago Daily Tribune, 1927-03-16 (advertisements), URL as above, `accessLevel` pages-read, locator "p. 19 (image n18); page image checked for the price cited".
- EQ-CLO-0077 citation: `sourceId` SRC-EDG-029 → SRC-CLO-038; `locator` "p. 15" → "p. 19 (image n18)".
- PR-CLO-0100: `sourceId` SRC-EDG-029 → SRC-CLO-038; `locator` "p. 15" → "p. 19 (image n18)".

### R5-B-03 (should-fix): EQ-CLO-0080 makes claims its sources do not support
**File:** `clothing.json`. **Record:** EQ-CLO-0080.

**Evidence:** The description says cultured pearls "won a grand prize at the 1926 Sesqui-Centennial Exposition, and Mikimoto opened a New York office in early 1927", and that "Gem-testing laboratories were being set up in Europe for this purpose."
- The record cites three sources: SRC-CLO-033 (Jewelers' Circular 19 Jan 1927), SRC-CLO-023 (Lebolt) and SRC-CLO-037 (tariff).
- A search of the full OCR of the 19 Jan issue (https://archive.org/details/sim_jck_1927-01-19_93_25) finds no Mikimoto, Sesqui or laboratory text. Only the Dallas case at n28 is there; it is correct.
- `luxury-goods/personal/README.md` line 158 attributes the Berlin laboratories to Jewelers' Circular 27 Apr 1927 and gives the Mikimoto office at 535 Fifth Avenue from February. Those issues are not registry sources, and I did not open them.

**Fix:** Add the Jewelers' Circular issues that carry these statements as sources, cited at their pages, after reading them. Until then, delete both sentences from the `description`: "they won a grand prize ... early 1927" and "Gem-testing laboratories were being set up in Europe for this purpose."

### R5-B-04 (should-fix): `ubiquitous` on catalogue supply alone
**Files:** `clothing.json`, `personal-possessions.json`. **Records:**
- EQ-CLO-0010, -0011, -0023, -0025, -0026, -0037, -0066, -0067, -0068, -0069
- EQ-PER-0057, -0064, -0066

**Evidence:**
- `availability-methodology.md` line 17: `ubiquitous` needs household-survey or census evidence.
- EQT-041 (line 235) applied this rule: "use `common` when the basis is supply only".
- Each of these bases cites only catalogue listings (Ward or Sears) or repository passes. EQ-CLO-0011 cites a survey, but only for durability, not ownership. EQ-PER-0057 is `weakly-inferred` with no listing read at all.

**Fix:** `availability.classification` "ubiquitous" → "common" on all 13 records. EQ-PER-0057 also needs a listing cited; see R5-B-12.

### R5-B-05 (should-fix): Chicago store prices not reflected in `chicagoAvailability`
**Files:** `clothing.json`, `personal-possessions.json`. **Records:** EQ-CLO-0047, EQ-PER-0018, EQ-PER-0024, EQ-PER-0042.

**Evidence:**
- **EQ-CLO-0047.** Holds PR-CLO-0119/0120: Rothschild, Chicago Tribune 23 Mar 1927 (SRC-CLO-027, n4; verified). Its basis still says "no Chicago retail or trade source was read".
- **EQ-PER-0018.** Holds PR-PER-0119: Lebolt strap watches, SRC-PER-023 (verified).
- **EQ-PER-0024.** Holds PR-PER-0118: Mandel Brothers, Tribune 26 Feb 1927, image n1, "Plated silver, small. $10. Gold and black leather, large. 17.50" (page image read). Its basis says "Sold nationally by 1928", and its description says "They were not found in Ward's spring 1927 catalogue, but by autumn 1928 Sears sold...".
- **EQ-PER-0042.** Holds PR-PER-0121..0123 from Chicago papers. PR-PER-0122, Sheaffer $8.75, is verified.

**Fix:**
- `chicagoAvailability` "inferred" → "documented" on all four records. Add one sentence to each `basis` naming the Chicago source:
  - EQ-CLO-0047: "Rothschild & Co. advertised ready-made suits at $65-95 against a $150 custom-tailor price (Chicago Tribune, 23 Mar 1927, SRC-CLO-027)." Delete "no Chicago retail or trade source was read".
  - EQ-PER-0018: "Lebolt & Co. advertised strap watches in Chicago (SRC-PER-023)."
  - EQ-PER-0042: "Chicago papers advertised Sheaffer, Parker and other pens in spring 1927 (SRC-PER-027, SRC-PER-028, SRC-PER-029)."
- EQ-PER-0024 `basis`: new "Mandel Brothers, Chicago, advertised Dunhill lighters at $10 and $17.50 in February 1927 (SRC-PER-022, page image); sold nationally by mail order by 1928 at 79 cents-$4.69 (SRC-PER-003)."
- EQ-PER-0024 `description`: old "They were not found in Ward's spring 1927 catalogue, but by autumn 1928 Sears sold..."; new "Chicago department stores sold imported Dunhill lighters at $10 to $17.50 in 1927; they were not found in Ward's spring 1927 catalogue, and by autumn 1928 Sears sold..." Keep the rest of the sentence.

### R5-B-06 (should-fix): Merged records still hold prices and availability observations
**Files:** `clothing.json`, `personal-possessions.json`. **Records:** EQ-CLO-0038 (merged into EQ-PER-0018), EQ-CLO-0041 (merged into EQ-PER-0038), EQ-PER-0017 (merged into EQ-OCC-0030). Receiving records: EQ-PER-0018, EQ-PER-0039.

**Evidence:**
- EQ-CLO-0038:
  - PR-CLO-0058 ($12.69, Ward) duplicates PR-PER-0020.
  - PR-CLO-0059 ($6.98) duplicates PR-PER-0019.
  - PR-CLO-0060 (Sears, $3.30-36.50) and AV-CLO-0003 exist only here.
- EQ-CLO-0041: PR-CLO-0063 (Ward magnifying reading glass, $0.39) stays on the merged record.
- EQ-PER-0017: PR-PER-0018 ($36.75 railroad watch) and AV-PER-0007 are kept "as the possession view".
- EQT-067 (line 236) already noted the CLO-0038 and CLO-0041 items, and they are still open.

**Fix:**
- Delete PR-CLO-0058 and PR-CLO-0059.
- PR-CLO-0060 and AV-CLO-0003: `equipmentId` EQ-CLO-0038 → EQ-PER-0018.
- PR-CLO-0063: `equipmentId` EQ-CLO-0041 → EQ-PER-0039. EQ-PER-0039 is "Magnifying reading glass".
- EQ-PER-0017: either move PR-PER-0018 and AV-PER-0007 to EQ-OCC-0030, or remove `mergedInto` if the possession view is meant to stay a separate record. This is an integrator decision.

### R5-B-07 (should-fix): Source access levels overstated
**Files:** `clothing.json`, `personal-possessions.json`. **Sources:** SRC-CLO-003, SRC-PER-018 (should-fix); SRC-PER-004, SRC-PER-005 (note).

**Evidence:**
- **SRC-CLO-003 (Sears 1926-27).** The locator records page images at n352 and n446 (EQT-060). Its `limitations` still says "OCR only. Digits not checked against page images.", and the locator also says "No page images inspected."
- **SRC-PER-018 (Negro Year Book 1931-32).** It is `pages-read`, but its limitation says "OCR text", and no page image is recorded. Under methodology §5, line 53, OCR without a page-image check is excerpt-read.
- **SRC-PER-004 and SRC-PER-005.** They are `full-text-read` from FRASER text layers ("page image was not separately checked"; "Text layer only"). Note only: they are short circulars and the text layer is complete.

**Fix:**
- SRC-CLO-003:
  - `limitations` old "OCR only. Digits not checked against page images. Fall 1926, not 1927."; new "OCR text except page images n352 and n446 (EQT-060); other digits not checked against page images. Fall 1926, not 1927."
  - `locator`: delete "No page images inspected."
- SRC-PER-018 `accessLevel`: "pages-read" → "excerpt-read".

### R5-B-08 (should-fix): Repository research passes used as evidence
**Files:** `clothing.json`, `personal-possessions.json`, `domestic-and-institutional.json`. **Records:** EQ-CLO-0009, -0010, -0013, -0077; EQ-PER-0009, -0048; EQ-DOM-0044, -0051.

**Evidence:** Methodology §5 says "Background knowledge can guide where to look. It is not a citation." The same applies to the project's own notes. Several sources are repository files marked `full-text-read`, with no URL:
- SRC-CLO-012/013/014 (research passes 13, 06, 14)
- SRC-PER-015
- SRC-DOM-023..027
- SRC-ECO-021..024 (cited by no record)

Where they are the decisive evidence:
- **PR-CLO-0067** ($1.19 overalls, Boorda's, Buchanan) is `documented` on SRC-CLO-012 "Source A". Research pass 13, lines 5-7, gives the primary scans: Berrien County Record 8 Sep 1927, PDF p. 4, https://www.buchananlibrary.org/files/c0cedc21d/1927-09-08_BCR.pdf#page=4; 8 Dec 1927, p. 10; 22 Dec 1927, p. 5. The EQ-CLO-0010 49-cent price and AV-CLO-0005 (EQ-CLO-0013, Jerrold Co. overcoats) come from the same pass.
- **AV-DOM-0021** (EQ-DOM-0051, "100 of 467 families (21.4%) took boarders") is `directly-documented` on SRC-DOM-023 alone, "repository summary of the survey". The survey itself is SRC-DOM-004 (Houghteling).
- **EQ-DOM-0044** (factory motor drive) cites only SRC-DOM-026 and SRC-DOM-027.
- **Text citations:**
  - EQ-PER-0009 `legalConsiderations` cites a repository dossier.
  - EQ-PER-0048 `basis` cites "repository religion dossier".
  - EQ-CLO-0077 `socialAssociations` says "Maxwell Street sold mourning wear secondhand (acquisition README)".

**Fix:**
- Add SRC-CLO-039..041 for the three Berrien County Record pages (URLs above). Repoint PR-CLO-0067 (`sourceId` SRC-CLO-012 → the 8 Sep page source), AV-CLO-0005 and the EQ-CLO-0010 price citation after opening the PDFs. Until then, set PR-CLO-0067 `observationType` to "estimate" and keep `strongly-inferred`.
- AV-DOM-0021 `sourceIds` ["SRC-DOM-004"] instead of ["SRC-DOM-023"]. Add the Houghteling page for the boarder count after checking it; I did not verify 100/467. If it is not checked, set `confidence` to "strongly-inferred".
- EQ-DOM-0044: cite a primary source for factory motor drive, or lower `confidence` to "weakly-inferred" and say so in the `basis`.
- EQ-PER-0009, EQ-PER-0048, EQ-CLO-0077: replace the repository reference with the primary source the dossier cites, or delete the clause.
- For the sources cited alongside primary evidence, see R5-B-29.

### R5-B-09 (should-fix): Wrong Houghteling page locators
**File:** `domestic-and-institutional.json`. **Records:** EQ-DOM-0051, -0058, -0059.

**Evidence:** Page images and OCR of https://archive.org/details/incomestandardof0000leil give:
- beds, Table LX, at pp. 107-108 (n129-130)
- bathrooms, Table LXIII, at p. 111 (n133)
- electric light at pp. 116-117 (n138)
- comforts, Table LXXIV (piano 94, 20.2%), at pp. 120-121 (n142-143)

EQ-DOM-0027 and EQ-DOM-0029 cite these correctly. Three other records do not:
- EQ-DOM-0058 cites "pp. 116-117 (comforts table, as cited in EQ-DOM-0029)".
- EQ-DOM-0051 cites "pp. 116-117 (as cited in EQ-DOM-0027)".
- EQ-DOM-0059 cites "pp. 116-117".

**Fix:**
- EQ-DOM-0058 citation `locator` → "pp. 120-121 (Table LXXIV, comforts)".
- EQ-DOM-0051 and EQ-DOM-0059 citation `locator` → "pp. 107-108 (Table LX, beds)". If EQ-DOM-0051 uses the boarder count, add its page as well (see R5-B-08).

### R5-B-10 (should-fix): Introduction dates taken from background knowledge
**Files:** `personal-possessions.json`, `domestic-and-institutional.json`. **Records:** EQ-PER-0082; EQ-DOM-0001, -0002, -0003, -0005, -0006, -0009, -0010, -0045.

**Evidence:**
- Methodology §4: `speculative` is never used for dates. §5: background knowledge is not a citation.
- The records' own notes say the dates are not sourced:
  - EQ-PER-0082: "1900, circa: date is approximate and not from a source read".
  - EQ-DOM-0001: "1882, circa: Not researched further here".
  - EQ-DOM-0002, -0003, -0005, -0006, -0009, -0010 (1850-1900): "general background".
  - EQ-DOM-0045: "1917, circa: the read source does not confirm the year".

**Fix:** On each record, set `introduction.date` to null and keep the note, reworded as "Long established by 1927; no introduction date from a source read." The other option is to cite a source for the date.

### R5-B-11 (should-fix): CP-001 travel link points at the wrong class of passage
**File:** `character-profiles.json`. **Profile:** CP-001, possession group `travel`.

**Evidence:** The entry is labelled "Transatlantic liner passage, Cabin class", with the note "Cunard Cabin round trip $290 up". It links to EQ-TRN-0029, "Transatlantic liner passage (Tourist Third Cabin)", whose prices are $170-190. EQ-TRN-0086, "Transatlantic liner passage (first class)", exists. No registry record covers Cabin class.

**Fix:** `equipmentId` EQ-TRN-0029 → EQ-TRN-0086 and label "Transatlantic liner passage, first class or Cabin". Append to the note: "Cabin class ($290 up, SRC-TRN-039) was the cheaper choice; the registry has no Cabin-class record." The other option is to keep EQ-TRN-0029 and change the label to say the link is the nearest record.

### R5-B-12 (should-fix): Sewing-machine price on the sewing-kit record
**File:** `personal-possessions.json`. **Record:** EQ-PER-0057; PR-PER-0079.

**Evidence:**
- PR-PER-0079 is "Damascus vibrating-shuttle sewing machine", $32.95 (Ward). EQ-PER-0057 is a pocket and household sewing kit.
- No sewing-machine equipment record exists in the registry. A search of all workstream files for "sewing" finds only EQ-PER-0057.
- EQ-ECO-0002 already cites Ward's sewing machine on instalment terms.

**Fix:** Create a sewing-machine record (domestic-and-institutional) and move PR-PER-0079 to it. If that is not wanted now, delete PR-PER-0079 from EQ-PER-0057 and keep the figure as text in EQ-ECO-0002 `documentedUse`. Also give EQ-PER-0057 a sewing-kit or needle listing as a price, or record in its `basis` that none was read.

### R5-B-13 (should-fix): Fictional canon cited as availability evidence
**File:** `personal-possessions.json`. **Record:** EQ-PER-0025.

**Evidence:** The basis reads: "'common' is an inference from their established form and from the canonical use by RC-02." RC-02 is a fictional recurring character. Owner decisions (OD-EQ-08) use research to support canon, not the other way round.

**Fix:** `availability.basis`: delete "and from the canonical use by RC-02". Keep `common` as an inference from the 1892 patent and the advertising trade, at `weakly-inferred`, or cite a 1927 matchbook advertisement.

### R5-B-14 (should-fix): Padlocking claim goes beyond its source
**File:** `domestic-and-institutional.json`. **Record:** EQ-DOM-0038.

**Evidence:** The description says: "In 1927 federal injunctions padlocked the Moulin Rouge and Friars Inn for this practice". Its source, SRC-DOM-016 (AP, "Cafes must bar hip sippers", Chicago, 19 Oct 1927; ALTO text read), reports that the Supreme Court refused to review the test case and that the Prohibition Administrator warned clubs. It does not say when the padlock injunctions were issued or carried out.

**Fix:** In `description`, old "In 1927 federal injunctions padlocked the Moulin Rouge and Friars Inn for this practice,"; new "In October 1927 the Supreme Court declined to review the padlock injunctions against the Moulin Rouge and Friars Inn for this practice,". Set `introduction.note` to match.

### R5-B-15 (should-fix): Uncited claims in EQ-DOM-0069
**File:** `domestic-and-institutional.json`. **Record:** EQ-DOM-0069.

**Evidence:** "Mandel Brothers sold small sterling accessories" and "Silver plate, which was exempt even from the 1924 jewellery excise, was the middle-class substitute" have no citation on the record. Its two citations are SRC-DOM-047 (Vogue silver) and SRC-CLO-035 (Peacock). Both of those are verified.

**Fix:**
- Cite SRC-PER-022 (Mandel Brothers, 26 Feb 1927, image n1) for the Mandel clause, or delete it.
- For the excise clause, cite SRC-CLO-037 (Title 26 ss. 881-887) and SRC-CLO-034 at the section that exempts plated ware, after confirming it. Otherwise change the sentence to "Silver plate was the middle-class substitute."

### R5-B-16 (should-fix): REL-CLO-0007 superseded by EQ-CLO-0082
**File:** `clothing.json`. **Record:** EQ-CLO-0030; REL-CLO-0007.

**Evidence:** REL-CLO-0007 links EQ-CLO-0030 to free text, "Furriers' cold storage, cleaning and repair", at `weakly-inferred`, with the note "Service not documented in sources read; standard practice to be verified." EQ-CLO-0082 now documents that service from the 1 May 1927 vault advertisement.

**Fix:** REL-CLO-0007: replace `toText` with `to` "EQ-CLO-0082"; `basis` "documented"; `sourceIds` ["SRC-CLO-031"]; note "Fur storage service documented in EQ-CLO-0082."

### R5-B-17 (should-fix): PR-PER-0121 date and source disagree
**File:** `personal-possessions.json`. **Record:** EQ-PER-0042; PR-PER-0121.

**Evidence:** The price is dated 1927-04-01 on SRC-PER-028, the Tribune of 1 Apr 1927. Its note says "Junior and Lady Duofold $5 (11 April 1927, OCR)". A search of the 1 Apr OCR (https://archive.org/details/per_chicago-daily-tribune_1927-04-01_86_78) for "fountain pen" and "$7" finds no pen advertisement.

**Fix:** Find the issue that carries the Parker advertisement. If it is 11 April, add that issue as the source, set `date` to "1927-04-11", and repoint `sourceId`. If it cannot be found, lower `confidence` to "weakly-inferred" and add to the note "issue not confirmed".

### R5-B-18 (should-fix): PR-DOM-0008 locator and date do not match the advertisement used
**File:** `domestic-and-institutional.json`. **Record:** EQ-DOM-0016; PR-DOM-0008.

**Evidence:** The locator is "Palisadian 1927-04-15 p. 10", and the date is 1927-04. The source URL and the EQ-DOM-0016 citation point to 3 Jun 1927, p. 10, which is where the "17 months to pay" note comes from. Both notices show $210 (ALTO, loc.gov sn84020438).

**Fix:** Either set `date` to "1927-06-03" with locator "1927-06-03 p. 10", or keep 15 April and move the 17-months note to a second observation dated 3 June.

### R5-B-19 (note): EQ-DOM-0018 can drop the EQT-041 caveat
**Record:** EQ-DOM-0018. Both Library of Congress transcriptions were reached as ALTO text:
- Washington Times, 31 Oct 1927, p. 18 (retail sale)
- New Britain Herald, 21 Jun 1928, p. 11 ("on the market just one year")

**Fix:** In `introduction.note`, delete "which independent review EQT-041 could not reach (R2-11, R2-20); unverified by the review, not shown to be wrong" and add "verified in EQT-087 (ALTO text)". Remove the matching `unresolvedQuestions` entry about the arrival date.

### R5-B-20 (note): Empty "Proposal only" game-design notes
**Records:** EQ-CLO-0077..0082, EQ-PER-0082..0084, EQ-DOM-0066..0076.

Each `gameDesignNotes` holds only "Proposal only (follows ...; not approved)", with no proposal. **Fix:** set to null, or write the proposal.

### R5-B-21 (note): `introduction` holds the evidence date, not the introduction date
**Records:**
- EQ-CLO-0077..0082, EQ-PER-0083, -0084
- EQ-DOM-0004, -0007, -0012..0017, -0019..0024, -0026, -0028, -0031..0033, -0036, -0038, -0039, -0069..0075

The notes say "Catalogue date", "Date of the price read" or "Earliest 1927 Chicago price". The field then implies a 1926-27 introduction for goods that are decades older. EQT-087-A raises the same issue as R5-A-23. **Fix:** set `introduction.date` to null with the note "Long established by 1927", and leave the dates on the price observations.

### R5-B-22 (note): Availability observations dated 1927-06-30 without a basis
**Records:** AV-CLO-0010 (EQ-CLO-0078), AV-CLO-0011 (EQ-CLO-0079), AV-PER-0011 (EQ-PER-0083), AV-DOM-0023 (EQ-DOM-0071).

Each summarises several advertisements from different months. **Fix:** set `date` to "1927", or to the span of its sources.

### R5-B-23 (note): `documented` observations with inferred confidence
**Prices:**
- PR-CLO-0060, PR-CLO-0064..0067, PR-CLO-0099
- PR-PER-0058
- PR-DOM-0019, -0026, -0027, -0032, -0077..0079

All are `documented` with `strongly-inferred` or `weakly-inferred` confidence. Three kinds of case are mixed together:
- 1919 survey averages (PR-CLO-0064..0066)
- extrapolated figures (PR-DOM-0019 plumber's charge, -0026, -0027, -0032)
- Sargent prices that EQT-086 downgraded because they rest on OCR only (PR-DOM-0077..0079)

The other OCR-only prices remain `documented`/`directly-documented` with a note, for example PR-CLO-0106 and PR-PER-0121. **Fix:** use `estimate` for derived figures, and apply one OCR rule across the workstream. This is an integrator decision.

### R5-B-24 (note): Prices dated 1923 for 1921-22 fieldwork
**Records:** PR-DOM-0033, -0034 (EQ-DOM-0050) and PR-DOM-0035 (EQ-DOM-0061). Anderson's observations were made about 1921-22 and published in 1923. **Fix:** add "fieldwork c. 1921-22" to each note.

### R5-B-25 (note): Lunchroom and restaurant classification
**Records:**
- EQ-DOM-0061: `ubiquitous` on two district studies (Hobohemia and the Near North Side). This is defensible for a city service, but there is no count.
- EQ-DOM-0062: `common` at `weakly-inferred`, with no count.

**Fix:** state in each `basis` that the classification rests on district studies, not a census.

### R5-B-26 (note): Two OCR figures to check on the page image
- **EQ-DOM-0076.** The North Shore Country Day tuition reads "$150^450" in the Sargent djvu text. The description gives $175-475.
- **EQ-DOM-0073 / PR-DOM-0075.** The OCR lists "5 bedrooms and 2 baths" at $37,500, and a separate 5-bedroom house at $25,000. The description speaks of "seven-bedroom houses" at $37,500-51,000.

**Fix:** check both against the page images. Until then, cite the OCR figure, or add "OCR; not checked against page image".

### R5-B-27 (note): Seller missing on PR-DOM-0068
**Record:** EQ-DOM-0072. The 1400 Lake Shore Drive advertisement names Elmer A. Claar & Co. (SRC-DOM-048, n25). The `seller` field is null. **Fix:** `seller` → "Elmer A. Claar & Co."

### R5-B-28 (should-fix): Arithmetic slips in two profiles
**File:** `character-profiles.json`. **Profiles:** CP-014, CP-022.
- **CP-014.** The economic context gives "$1,613 a year, of which about 41.6% ($671.40) was furnished by the farm and $941.80 bought". $1,613 − $671.40 = $941.60. I did not open SRC-CHP-001, so the source figure may itself be rounded. **Fix:** check SRC-CHP-001 and make the two figures sum, or add "(source figures; do not sum exactly)".
- **CP-022.** The note says "a $2.98 slide rule was about a third of a day". At $65.77 a week this is 0.27 of a six-day week's day, or 0.25 of a 5.5-day week's. **Fix:** "about a quarter of a day".

### R5-B-29 (note): Repository passes cited alongside primary evidence
**Records:**
- EQ-CLO-0001, -0014, -0015, -0022, -0023, -0025, -0026, -0029, -0031, -0036, -0037, -0047
- EQ-PER-0011, -0057
- EQ-DOM-0001, -0006, -0008, -0011, -0019, -0027, -0029, -0037, -0042, -0048, -0049, -0052

Each cites one of SRC-CLO-012/013, SRC-PER-015 or SRC-DOM-023..027 next to primary sources. **Fix:** when the integrator next touches these records, replace each repository citation with the primary source that the pass cites. Remove SRC-ECO-021..024, which no record cites.

### R5-B-30 (note): Profile caveats
- **CP-006 and CP-012.** Both use Abbott's $5-7 room rents without the caveat "date of canvass uncertain" that CP-027 includes. **Fix:** add it.
- **CP-004.** Links EQ-CLO-0028 (women's knickers) for an archaeologist who may be a man. The note covers this; no change needed.

## 4. Owner decisions

No finding contradicts an owner decision.
- **OD-GDI-07:** law as setting. The DOM-0038 padlock and DOM-0047 licence notes are factual, with no game modifiers.
- **OD-EQ-04:** clothing as social reading. The CLO descriptions and profiles follow it.
- **OD-EQ-08:** RC-02 strap watch. R5-B-05 makes EQ-PER-0018 stronger, not weaker.
- **ART-ORIG-015..018:** the artwork briefs use invented firm names.
- **NICB reference wage ($24.13 a week, 49 cents an hour):** every labour-time note in the four equipment files uses it, and the sampled arithmetic is correct.

R5-B-13 is the nearest case: canon used as evidence, the reverse of how OD-EQ-08 uses research.

## 5. Checked and found correct

- Every profile possession link resolves to an existing, unmerged record. The 8 entries without IDs are intentional and annotated.
- Labour-time arithmetic is correct for every price in EQ-CLO-0077..0082, EQ-PER-0082..0084 and EQ-DOM-0068..0075, and for the CP-001..028 economic contexts, apart from R5-B-28.
- The Hudson seal instalment terms at The Fair sum to $345.
- Both historical-economics records match their sources where checked (Ward ordering pages via the Ward item; Bulletin 457 union scales).
- The Weinstein v. Lotsoff funeral figures and the reversal date match.
- The mink sale prices, the Mandel rugs, the china set, the Vogue silver, the 1400 Lake Shore Drive equity and the private-school tuitions (other than North Shore Country Day) match their page images or text.
- Safety and policy: no instructional content, and no real-firm impersonation in the artwork briefs.

## 6. Finding counts

| Severity | Count | Findings |
|---|---|---|
| blocker | 0 | none |
| should-fix | 19 | R5-B-01..18, R5-B-28 |
| note | 11 | R5-B-19..27, R5-B-29, R5-B-30 |

Records: 244 equipment records reviewed, of which 104 have findings and 140 have none. 44 equipment records are source-checked. All 28 character profiles were reviewed; 6 have findings.

## 7. Per-record status

- `reviewed-with-findings` lists every finding that proposes a change to the record itself, to its prices or availability observations, or to a relationship whose `from` is the record.
- R5-B-07 changes sources only, so it is listed against no record.
- Source-checked means at least one of the record's cited claims was compared against the opened source in pass 2 (§2).

### clothing.json

| Record | Proposed reviewStatus | Source-checked |
|---|---|---|
| EQ-CLO-0001 | reviewed-with-findings (R5-B-23, R5-B-29) | no |
| EQ-CLO-0002 | reviewed | no |
| EQ-CLO-0003 | reviewed | no |
| EQ-CLO-0004 | reviewed | no |
| EQ-CLO-0005 | reviewed | no |
| EQ-CLO-0006 | reviewed | no |
| EQ-CLO-0007 | reviewed | no |
| EQ-CLO-0008 | reviewed | no |
| EQ-CLO-0009 | reviewed-with-findings (R5-B-08, R5-B-23) | no |
| EQ-CLO-0010 | reviewed-with-findings (R5-B-04, R5-B-08) | no |
| EQ-CLO-0011 | reviewed-with-findings (R5-B-04) | no |
| EQ-CLO-0012 | reviewed | no |
| EQ-CLO-0013 | reviewed-with-findings (R5-B-08, R5-B-23) | no |
| EQ-CLO-0014 | reviewed-with-findings (R5-B-29) | no |
| EQ-CLO-0015 | reviewed-with-findings (R5-B-29) | no |
| EQ-CLO-0016 | reviewed | no |
| EQ-CLO-0017 | reviewed | no |
| EQ-CLO-0018 | reviewed | no |
| EQ-CLO-0019 | reviewed | no |
| EQ-CLO-0020 | reviewed | no |
| EQ-CLO-0021 | reviewed | no |
| EQ-CLO-0022 | reviewed-with-findings (R5-B-29) | no |
| EQ-CLO-0023 | reviewed-with-findings (R5-B-04, R5-B-29) | no |
| EQ-CLO-0024 | reviewed | no |
| EQ-CLO-0025 | reviewed-with-findings (R5-B-04, R5-B-29) | no |
| EQ-CLO-0026 | reviewed-with-findings (R5-B-04, R5-B-29) | no |
| EQ-CLO-0027 | reviewed | no |
| EQ-CLO-0028 | reviewed | no |
| EQ-CLO-0029 | reviewed-with-findings (R5-B-29) | no |
| EQ-CLO-0030 | reviewed-with-findings (R5-B-16) | no |
| EQ-CLO-0031 | reviewed-with-findings (R5-B-29) | no |
| EQ-CLO-0032 | reviewed | no |
| EQ-CLO-0033 | reviewed | no |
| EQ-CLO-0034 | reviewed | no |
| EQ-CLO-0035 | reviewed | no |
| EQ-CLO-0036 | reviewed-with-findings (R5-B-29) | no |
| EQ-CLO-0037 | reviewed-with-findings (R5-B-04, R5-B-29) | no |
| EQ-CLO-0038 | reviewed-with-findings (R5-B-06, R5-B-23) | yes |
| EQ-CLO-0039 | reviewed | no |
| EQ-CLO-0040 | reviewed | no |
| EQ-CLO-0041 | reviewed-with-findings (R5-B-06) | no |
| EQ-CLO-0042 | reviewed | no |
| EQ-CLO-0043 | reviewed | no |
| EQ-CLO-0044 | reviewed | no |
| EQ-CLO-0045 | reviewed | no |
| EQ-CLO-0046 | reviewed | no |
| EQ-CLO-0047 | reviewed-with-findings (R5-B-05, R5-B-29) | yes |
| EQ-CLO-0048 | reviewed-with-findings (R5-B-23) | no |
| EQ-CLO-0049 | reviewed | no |
| EQ-CLO-0050 | reviewed | no |
| EQ-CLO-0051 | reviewed | no |
| EQ-CLO-0052 | reviewed | no |
| EQ-CLO-0053 | reviewed | no |
| EQ-CLO-0054 | reviewed | no |
| EQ-CLO-0055 | reviewed | no |
| EQ-CLO-0056 | reviewed | no |
| EQ-CLO-0057 | reviewed | no |
| EQ-CLO-0058 | reviewed | no |
| EQ-CLO-0059 | reviewed | no |
| EQ-CLO-0060 | reviewed | no |
| EQ-CLO-0061 | reviewed | no |
| EQ-CLO-0062 | reviewed | no |
| EQ-CLO-0063 | reviewed | no |
| EQ-CLO-0064 | reviewed | no |
| EQ-CLO-0065 | reviewed | no |
| EQ-CLO-0066 | reviewed-with-findings (R5-B-04) | no |
| EQ-CLO-0067 | reviewed-with-findings (R5-B-04) | no |
| EQ-CLO-0068 | reviewed-with-findings (R5-B-04) | no |
| EQ-CLO-0069 | reviewed-with-findings (R5-B-04) | no |
| EQ-CLO-0070 | reviewed | no |
| EQ-CLO-0071 | reviewed | no |
| EQ-CLO-0072 | reviewed | no |
| EQ-CLO-0073 | reviewed | no |
| EQ-CLO-0074 | reviewed | no |
| EQ-CLO-0075 | reviewed | no |
| EQ-CLO-0076 | reviewed-with-findings (R5-B-23) | yes |
| EQ-CLO-0077 | reviewed-with-findings (R5-B-02, R5-B-08, R5-B-20, R5-B-21) | yes |
| EQ-CLO-0078 | reviewed-with-findings (R5-B-01, R5-B-20, R5-B-21, R5-B-22) | yes |
| EQ-CLO-0079 | reviewed-with-findings (R5-B-20, R5-B-21, R5-B-22) | yes |
| EQ-CLO-0080 | reviewed-with-findings (R5-B-03, R5-B-20, R5-B-21) | yes |
| EQ-CLO-0081 | reviewed-with-findings (R5-B-20, R5-B-21) | no |
| EQ-CLO-0082 | reviewed-with-findings (R5-B-20, R5-B-21) | no |

### personal-possessions.json

| Record | Proposed reviewStatus | Source-checked |
|---|---|---|
| EQ-PER-0001 | reviewed | no |
| EQ-PER-0002 | reviewed | no |
| EQ-PER-0003 | reviewed | no |
| EQ-PER-0004 | reviewed | no |
| EQ-PER-0005 | reviewed | no |
| EQ-PER-0006 | reviewed | no |
| EQ-PER-0007 | reviewed | no |
| EQ-PER-0008 | reviewed | no |
| EQ-PER-0009 | reviewed-with-findings (R5-B-08) | no |
| EQ-PER-0010 | reviewed | no |
| EQ-PER-0011 | reviewed-with-findings (R5-B-29) | no |
| EQ-PER-0012 | reviewed | no |
| EQ-PER-0013 | reviewed | no |
| EQ-PER-0014 | reviewed | no |
| EQ-PER-0015 | reviewed | no |
| EQ-PER-0016 | reviewed | no |
| EQ-PER-0017 | reviewed-with-findings (R5-B-06) | no |
| EQ-PER-0018 | reviewed-with-findings (R5-B-05, R5-B-06) | yes |
| EQ-PER-0019 | reviewed | no |
| EQ-PER-0020 | reviewed | no |
| EQ-PER-0021 | reviewed | no |
| EQ-PER-0022 | reviewed | no |
| EQ-PER-0023 | reviewed | no |
| EQ-PER-0024 | reviewed-with-findings (R5-B-05) | yes |
| EQ-PER-0025 | reviewed-with-findings (R5-B-13) | no |
| EQ-PER-0026 | reviewed | no |
| EQ-PER-0027 | reviewed | no |
| EQ-PER-0028 | reviewed | no |
| EQ-PER-0029 | reviewed | no |
| EQ-PER-0030 | reviewed | no |
| EQ-PER-0031 | reviewed | no |
| EQ-PER-0032 | reviewed | no |
| EQ-PER-0033 | reviewed | no |
| EQ-PER-0034 | reviewed | no |
| EQ-PER-0035 | reviewed | no |
| EQ-PER-0036 | reviewed | no |
| EQ-PER-0037 | reviewed | no |
| EQ-PER-0038 | reviewed | no |
| EQ-PER-0039 | reviewed-with-findings (R5-B-06) | no |
| EQ-PER-0040 | reviewed | no |
| EQ-PER-0041 | reviewed | no |
| EQ-PER-0042 | reviewed-with-findings (R5-B-05, R5-B-17, R5-B-23) | yes |
| EQ-PER-0043 | reviewed | no |
| EQ-PER-0044 | reviewed | no |
| EQ-PER-0045 | reviewed | no |
| EQ-PER-0046 | reviewed | no |
| EQ-PER-0047 | reviewed | no |
| EQ-PER-0048 | reviewed-with-findings (R5-B-08) | no |
| EQ-PER-0049 | reviewed | no |
| EQ-PER-0050 | reviewed | no |
| EQ-PER-0051 | reviewed | no |
| EQ-PER-0052 | reviewed | no |
| EQ-PER-0053 | reviewed | no |
| EQ-PER-0054 | reviewed | no |
| EQ-PER-0055 | reviewed | no |
| EQ-PER-0056 | reviewed | no |
| EQ-PER-0057 | reviewed-with-findings (R5-B-04, R5-B-12, R5-B-29) | no |
| EQ-PER-0058 | reviewed | no |
| EQ-PER-0059 | reviewed | no |
| EQ-PER-0060 | reviewed | no |
| EQ-PER-0061 | reviewed | no |
| EQ-PER-0062 | reviewed | no |
| EQ-PER-0063 | reviewed | no |
| EQ-PER-0064 | reviewed-with-findings (R5-B-04) | no |
| EQ-PER-0065 | reviewed | no |
| EQ-PER-0066 | reviewed-with-findings (R5-B-04) | no |
| EQ-PER-0067 | reviewed | no |
| EQ-PER-0068 | reviewed | no |
| EQ-PER-0069 | reviewed | no |
| EQ-PER-0070 | reviewed | no |
| EQ-PER-0071 | reviewed | no |
| EQ-PER-0072 | reviewed | no |
| EQ-PER-0073 | reviewed | no |
| EQ-PER-0074 | reviewed | no |
| EQ-PER-0075 | reviewed | no |
| EQ-PER-0076 | reviewed | no |
| EQ-PER-0077 | reviewed | no |
| EQ-PER-0078 | reviewed | no |
| EQ-PER-0079 | reviewed | no |
| EQ-PER-0080 | reviewed | no |
| EQ-PER-0081 | reviewed | no |
| EQ-PER-0082 | reviewed-with-findings (R5-B-10, R5-B-20) | no |
| EQ-PER-0083 | reviewed-with-findings (R5-B-20, R5-B-21, R5-B-22) | yes |
| EQ-PER-0084 | reviewed-with-findings (R5-B-20, R5-B-21) | yes |

### domestic-and-institutional.json

| Record | Proposed reviewStatus | Source-checked |
|---|---|---|
| EQ-DOM-0001 | reviewed-with-findings (R5-B-10, R5-B-29) | yes |
| EQ-DOM-0002 | reviewed-with-findings (R5-B-10) | no |
| EQ-DOM-0003 | reviewed-with-findings (R5-B-10) | no |
| EQ-DOM-0004 | reviewed-with-findings (R5-B-21, R5-B-23) | no |
| EQ-DOM-0005 | reviewed-with-findings (R5-B-10) | no |
| EQ-DOM-0006 | reviewed-with-findings (R5-B-10, R5-B-29) | no |
| EQ-DOM-0007 | reviewed-with-findings (R5-B-21, R5-B-23) | no |
| EQ-DOM-0008 | reviewed-with-findings (R5-B-29) | no |
| EQ-DOM-0009 | reviewed-with-findings (R5-B-10) | no |
| EQ-DOM-0010 | reviewed-with-findings (R5-B-10) | no |
| EQ-DOM-0011 | reviewed-with-findings (R5-B-29) | no |
| EQ-DOM-0012 | reviewed-with-findings (R5-B-21) | no |
| EQ-DOM-0013 | reviewed-with-findings (R5-B-21) | no |
| EQ-DOM-0014 | reviewed-with-findings (R5-B-21) | yes |
| EQ-DOM-0015 | reviewed-with-findings (R5-B-21) | yes |
| EQ-DOM-0016 | reviewed-with-findings (R5-B-18, R5-B-21) | yes |
| EQ-DOM-0017 | reviewed-with-findings (R5-B-21) | yes |
| EQ-DOM-0018 | reviewed-with-findings (R5-B-19) | yes |
| EQ-DOM-0019 | reviewed-with-findings (R5-B-21, R5-B-29) | yes |
| EQ-DOM-0020 | reviewed-with-findings (R5-B-21) | no |
| EQ-DOM-0021 | reviewed-with-findings (R5-B-21) | no |
| EQ-DOM-0022 | reviewed-with-findings (R5-B-21) | no |
| EQ-DOM-0023 | reviewed-with-findings (R5-B-21) | no |
| EQ-DOM-0024 | reviewed-with-findings (R5-B-21, R5-B-23) | yes |
| EQ-DOM-0025 | reviewed | no |
| EQ-DOM-0026 | reviewed-with-findings (R5-B-21, R5-B-23) | no |
| EQ-DOM-0027 | reviewed-with-findings (R5-B-29) | yes |
| EQ-DOM-0028 | reviewed-with-findings (R5-B-21) | no |
| EQ-DOM-0029 | reviewed-with-findings (R5-B-29) | yes |
| EQ-DOM-0030 | reviewed | no |
| EQ-DOM-0031 | reviewed-with-findings (R5-B-21) | no |
| EQ-DOM-0032 | reviewed-with-findings (R5-B-21) | no |
| EQ-DOM-0033 | reviewed-with-findings (R5-B-21) | no |
| EQ-DOM-0034 | reviewed | no |
| EQ-DOM-0035 | reviewed | yes |
| EQ-DOM-0036 | reviewed-with-findings (R5-B-21) | yes |
| EQ-DOM-0037 | reviewed-with-findings (R5-B-29) | yes |
| EQ-DOM-0038 | reviewed-with-findings (R5-B-14, R5-B-21) | yes |
| EQ-DOM-0039 | reviewed-with-findings (R5-B-21) | no |
| EQ-DOM-0040 | reviewed | no |
| EQ-DOM-0041 | reviewed | no |
| EQ-DOM-0042 | reviewed-with-findings (R5-B-29) | yes |
| EQ-DOM-0043 | reviewed | yes |
| EQ-DOM-0044 | reviewed-with-findings (R5-B-08) | no |
| EQ-DOM-0045 | reviewed-with-findings (R5-B-10) | no |
| EQ-DOM-0046 | reviewed | no |
| EQ-DOM-0047 | reviewed | no |
| EQ-DOM-0048 | reviewed-with-findings (R5-B-29) | yes |
| EQ-DOM-0049 | reviewed-with-findings (R5-B-29) | no |
| EQ-DOM-0050 | reviewed-with-findings (R5-B-24) | yes |
| EQ-DOM-0051 | reviewed-with-findings (R5-B-08, R5-B-09) | yes |
| EQ-DOM-0052 | reviewed-with-findings (R5-B-29) | no |
| EQ-DOM-0053 | reviewed | no |
| EQ-DOM-0054 | reviewed | no |
| EQ-DOM-0055 | reviewed | no |
| EQ-DOM-0056 | reviewed | no |
| EQ-DOM-0057 | reviewed | no |
| EQ-DOM-0058 | reviewed-with-findings (R5-B-09) | yes |
| EQ-DOM-0059 | reviewed-with-findings (R5-B-09) | yes |
| EQ-DOM-0060 | reviewed | yes |
| EQ-DOM-0061 | reviewed-with-findings (R5-B-24, R5-B-25) | no |
| EQ-DOM-0062 | reviewed-with-findings (R5-B-25) | no |
| EQ-DOM-0063 | reviewed | yes |
| EQ-DOM-0064 | reviewed | no |
| EQ-DOM-0065 | reviewed | no |
| EQ-DOM-0066 | reviewed-with-findings (R5-B-20) | yes |
| EQ-DOM-0067 | reviewed-with-findings (R5-B-20) | yes |
| EQ-DOM-0068 | reviewed-with-findings (R5-B-20) | yes |
| EQ-DOM-0069 | reviewed-with-findings (R5-B-15, R5-B-20, R5-B-21) | yes |
| EQ-DOM-0070 | reviewed-with-findings (R5-B-20, R5-B-21) | yes |
| EQ-DOM-0071 | reviewed-with-findings (R5-B-20, R5-B-21, R5-B-22) | yes |
| EQ-DOM-0072 | reviewed-with-findings (R5-B-20, R5-B-21, R5-B-27) | yes |
| EQ-DOM-0073 | reviewed-with-findings (R5-B-20, R5-B-21, R5-B-26) | yes |
| EQ-DOM-0074 | reviewed-with-findings (R5-B-20, R5-B-21) | no |
| EQ-DOM-0075 | reviewed-with-findings (R5-B-20, R5-B-21) | no |
| EQ-DOM-0076 | reviewed-with-findings (R5-B-20, R5-B-23, R5-B-26) | yes |

### historical-economics.json

| Record | Proposed reviewStatus | Source-checked |
|---|---|---|
| EQ-ECO-0001 | reviewed | no |
| EQ-ECO-0002 | reviewed | no |

## 8. Character profiles

Character profiles have no reviewStatus. Every possession link was resolved (`cp.py`), and each profile's economic-context arithmetic was recomputed. No profile was checked against an external source beyond the registry records it links.

| Profile | Archetype | Possessions | Proposed status |
|---|---|---|---|
| CP-001 | Wealthy socialite (Gold Coast or North Shore household) | 58 | with findings (R5-B-11) |
| CP-002 | Business executive (Loop company officer or department manag | 48 | reviewed, no finding |
| CP-003 | University professor (mid-career, University of Chicago or N | 36 | reviewed, no finding |
| CP-004 | Archaeologist (Oriental Institute or Field Museum staff) | 32 | with findings (R5-B-30) |
| CP-005 | Physician (general practitioner in private practice, Chicago | 35 | reviewed, no finding |
| CP-006 | Private investigator (one-man office or agency operative) | 35 | with findings (R5-B-30) |
| CP-007 | Journalist (reporter on a Chicago daily) | 28 | reviewed, no finding |
| CP-008 | Police officer (Chicago patrolman) | 31 | reviewed, no finding |
| CP-009 | Factory worker (semiskilled man at a large plant such as Haw | 37 | reviewed, no finding |
| CP-010 | Mechanic (automobile mechanic in a Chicago garage) | 30 | reviewed, no finding |
| CP-011 | Railway employee (train-service man on a Chicago steam railr | 26 | reviewed, no finding |
| CP-012 | Sailor (Great Lakes seaman on a freighter or passenger steam | 29 | with findings (R5-B-30) |
| CP-013 | Hunter (Chicago working man who hunts ducks and upland game  | 26 | reviewed, no finding |
| CP-014 | Rural resident (northern Illinois farm household) | 32 | with findings (R5-B-28) |
| CP-015 | Expedition leader (Chicago museum- or university-sponsored e | 31 | reviewed, no finding |
| CP-016 | Occult researcher (psychical investigator testing mediums an | 31 | reviewed, no finding |
| CP-017 | International traveler (Chicago schoolteacher on a summer tr | 25 | reviewed, no finding |
| CP-018 | Military veteran (World War enlisted man, now a Chicago wage | 23 | reviewed, no finding |
| CP-019 | Professional chauffeur (private driver for a wealthy househo | 27 | reviewed, no finding |
| CP-020 | Hotel employee (chambermaid or bellman in a large Loop hotel | 28 | reviewed, no finding |
| CP-021 | Black jazz or dance-band musician, South Side Chicago | 52 | reviewed, no finding |
| CP-022 | Electrical or industrial engineer | 48 | with findings (R5-B-28) |
| CP-023 | Draftsman or drafter (architectural, map or engineering) | 40 | reviewed, no finding |
| CP-024 | Live-in domestic servant in a Chicago household | 46 | reviewed, no finding |
| CP-025 | Catholic parish priest (pastor or assistant) in a Chicago pa | 45 | reviewed, no finding |
| CP-026 | Neighbourhood druggist (proprietor-pharmacist of an independ | 40 | reviewed, no finding |
| CP-027 | Office clerk-typist (young woman in a Loop office) | 45 | reviewed, no finding |
| CP-028 | Child of about 10 to 12 in a working-class Chicago family | 40 | reviewed, no finding |

## 9. Resolution (EQT-088)

Status: resolved by the integrator, 2026-12-06. Nothing committed. Each should-fix finding that turned on a source was checked against it before any change. The edits were made with scripts kept outside the repository (`fix_b.py`, `status.py`, `fix_post.py`, `fix_post2.py`; JSON loaded and dumped with indent 2, key order kept, every replacement asserted against the old text). No other agent's script was rerun.

Sources re-read for the fixes (page images unless marked OCR):

- *Chicago Daily Tribune*, 8 Aug 1927, image n11 (Miller & Co.); 16 Mar 1927, image n18 (p. 19, Mandel Brothers mourning hats); 1 Apr 1927, leaf n17 (OCR, Parker); 11 Apr 1927, leaf n18 (OCR, Junior and Lady Duofold).
- *Berrien County Record*, 8 Sep 1927, PDF p. 4 (Boorda's Outlet Store). The 8 and 22 December URLs return the same file as 8 September (same checksum), so those issues could not be read.
- Houghteling, *The Income and Standard of Living of Unskilled Laborers in Chicago* (OCR): Table XXI at leaf n70 (p. 48).
- USDA farm-family survey (SRC-CHP-001, OCR): North Central totals.

Validation after all EQT-088 fixes: *15 workstream files, 0 errors, 39 warnings*, the same set as before. A first run gave E003 for prices moved between files and a new W001 for SRC-CLO-038; both were fixed (the moved prices stay in their own files, pointing at the survivor, as in EQT-066; SRC-CLO-038 uses the page URL). `build` and `build --check` are clean.

Net changes in this group's files: equipment +1 (EQ-DOM-0077); sources +2 (SRC-CLO-038, -039); prices −3 (PR-CLO-0058, -0059, PR-PER-0018); no relationship added or deleted.

| Finding | Outcome | What changed | Files |
|---|---|---|---|
| R5-B-01 | Fixed | **Check:** image n11 gives ermine at August Sale prices $1,750, $1,250, $950 and $650; raccoon $550 to $195; Hudson seal $575 to $235. PR-CLO-0103, -0104, -0105 itemAsListed, `amountHigh` (1750, 575, 550) and notes as proposed; labour time recomputed at $24.13 a week and 49 cents an hour ($1,750 = 3,571 hours, 72.5 weeks, 1.45 years; $575 = 1,173 hours, 23.8 weeks; $550 = 1,122 hours, 22.8 weeks). EQ-CLO-0078 description as proposed. | `clothing.json` |
| R5-B-02 | Fixed | **Check:** the Mandel advertisement is on p. 19 (image n18) of 16 March; the slungshot story is on p. 1. New SRC-CLO-038 (*Tribune* 16 Mar 1927, `pages-read`, URL of image n18); EQ-CLO-0077 and PR-CLO-0100 repointed to it at "p. 19 (image n18)". | `clothing.json` |
| R5-B-03 | Fixed | Both sentences deleted from EQ-CLO-0080; a new unresolved question names the *Jewelers' Circular* issues to read. | `clothing.json` |
| R5-B-04 | Fixed | The 13 records `common`, each basis explaining why. | `clothing.json`, `personal-possessions.json` |
| R5-B-05 | Fixed | The four records Chicago `documented`, with the proposed basis sentences and EQ-PER-0024 description; each now cites the Chicago source (SRC-CLO-027, SRC-PER-023, SRC-PER-022, SRC-PER-027 to -029). | `clothing.json`, `personal-possessions.json` |
| R5-B-06 | Fixed | PR-CLO-0058 and -0059 deleted; PR-CLO-0060 and AV-CLO-0003 moved to EQ-PER-0018; PR-CLO-0063 to EQ-PER-0039. EQ-PER-0017 (integrator decision): PR-PER-0018 ($36.75, p. 312) deleted as a duplicate of PR-OCC-0029 on the survivor EQ-OCC-0030, and AV-PER-0007 moved to EQ-OCC-0030 with a note; `mergedInto` kept. The prices stay in their own files with the survivor's ID (EQT-066 practice). | `clothing.json`, `personal-possessions.json` |
| R5-B-07 | Fixed | SRC-CLO-003 limitations and locator as proposed; SRC-PER-018 `excerpt-read`. SRC-PER-004 and -005 kept (note). | `clothing.json`, `personal-possessions.json` |
| R5-B-08 | Fixed in part | **Check:** the 8 September page image shows Boorda's "Men's heavy Overalls, $1.75 value $1.19" and "Men's chambray Work Shirts, 85c value 49c". New SRC-CLO-039 (*Berrien County Record*, 8 Sep 1927, p. 4); PR-CLO-0067 repointed (locator PDF p. 4, dated 9 September, `directly-documented`, observationType kept `documented`); the EQ-CLO-0010 49-cent citation repointed. **Houghteling:** Table XXI (leaf n70, p. 48, OCR) counts 100 of 467 families "with boarders and roomers"; AV-DOM-0021 now cites SRC-DOM-004 there and says "boarders or roomers"; EQ-DOM-0051 cites the table instead of SRC-DOM-023. EQ-DOM-0044 lowered to `weakly-inferred`, basis saying why. The repository clauses were deleted from EQ-PER-0009, EQ-PER-0048 and EQ-CLO-0077. **Left open:** AV-CLO-0005 (Jerrold overcoats), because the December issues could not be reached. | `clothing.json`, `domestic-and-institutional.json`, `personal-possessions.json` |
| R5-B-09 | Fixed | EQ-DOM-0058 "pp. 120-121 (Table LXXIV, comforts)"; EQ-DOM-0051 and -0059 "pp. 107-108 (Table LX, beds)"; EQ-DOM-0051 also cites Table XXI (R5-B-08). | `domestic-and-institutional.json` |
| R5-B-10 | Fixed | The nine records have `introduction.date` null; the note says "In existence by 1927; no introduction date from a source read." and keeps the former date and note. ("In existence", not "long established", because several records in R5-B-21 were recent in 1927.) | `personal-possessions.json`, `domestic-and-institutional.json` |
| R5-B-11 | Fixed (the alternative) | CP-001 keeps EQ-TRN-0029; the label now says it is the nearest record, and the note says no Cabin-class record exists and first class is EQ-TRN-0086. | `character-profiles.json` |
| R5-B-12 | Fixed | New EQ-DOM-0077 "Household sewing machine (treadle, in cabinet)", built only from PR-PER-0079's page-image reading (Ward p. 347; `commercially-available`, Chicago `inferred`, `directly-documented`); PR-PER-0079 moved to it (it stays in `personal-possessions.json`). EQ-PER-0057's description points to it; its basis already says no sewing-kit listing was read. | `domestic-and-institutional.json`, `personal-possessions.json` |
| R5-B-13 | Fixed | The RC-02 clause deleted from EQ-PER-0025's basis; `weakly-inferred` kept. | `personal-possessions.json` |
| R5-B-14 | Fixed | EQ-DOM-0038 description as proposed; introduction date null with a matching note. | `domestic-and-institutional.json` |
| R5-B-15 | Fixed | EQ-DOM-0069 cites SRC-PER-022 (image n1), whose summary lists Mandel's sterling accessories; the excise clause was not confirmed and the sentence now reads "Silver plate was the middle-class substitute." | `domestic-and-institutional.json` |
| R5-B-16 | Fixed | REL-CLO-0007 points at EQ-CLO-0082, `documented`, `directly-documented`, SRC-CLO-031, with the proposed note. | `clothing.json` |
| R5-B-17 | Fixed; the review was wrong | **Check:** the Parker advertisement is in the 1 April issue at leaf n17 ("$7 is the first and last cost", Service Station 202 South State Street); the review's search missed it. Date, source and confidence kept; PR-PER-0121 and SRC-PER-028 locators "leaf n17 (OCR)"; the note says the $5 Junior and Lady Duofold are in the 11 April issue (leaf n18). | `personal-possessions.json` |
| R5-B-18 | Fixed | PR-DOM-0008 dated 1927-06-03, locator "Palisadian 1927-06-03 p. 10"; the note says the 15 April notice shows the same $210. | `domestic-and-institutional.json` |
| R5-B-19 | Applied | EQ-DOM-0018's note says "verified in EQT-087 (ALTO text)", and the matching question was removed. | `domestic-and-institutional.json` |
| R5-B-20 | Applied | The 20 empty `gameDesignNotes` set to null. | `clothing.json`, `personal-possessions.json`, `domestic-and-institutional.json` |
| R5-B-21 | Applied | The 36 records (EQ-DOM-0038 under R5-B-14) have `introduction.date` null; the note keeps the former evidence date and says the dated prices are on the price observations. | `clothing.json`, `personal-possessions.json`, `domestic-and-institutional.json` |
| R5-B-22 | Applied | AV-CLO-0010, -0011, AV-PER-0011, AV-DOM-0023 dated "1927". | as named |
| R5-B-23 | Applied in part | The derived figures PR-DOM-0019, -0026, -0027 and -0032 now have `observationType` `inferred`. **Not applied:** the 1919 survey averages and the Sargent OCR prices are printed figures carried over one stated step, which the methodology allows (as R5-A-25); one OCR rule across the workstream is for the integrator or owner. | `domestic-and-institutional.json` |
| R5-B-24 | Applied | PR-DOM-0034 notes "Fieldwork c. 1921-22; published 1923."; PR-DOM-0033 and -0035 already said so. | `domestic-and-institutional.json` |
| R5-B-25 | Applied | EQ-DOM-0061 and -0062 bases say the classification does not rest on a census. | `domestic-and-institutional.json` |
| R5-B-26 | Left open | Page images not checked in EQT-088. | — |
| R5-B-27 | Applied | PR-DOM-0068 seller "Elmer A. Claar & Co.". | `domestic-and-institutional.json` |
| R5-B-28 | Fixed | **Check:** the USDA OCR gives $1,613.20 total, $671.40 furnished and $941.80 bought, which sum; CP-014 now says $1,613.20. CP-022 "about a quarter of a day" ($2.98 against $65.77 over six days is 0.27). | `character-profiles.json` |
| R5-B-29 | Left open | Replacing the repository citations needs the primaries the passes cite, read one by one. SRC-ECO-021 to -024 were not removed. | — |
| R5-B-30 | Applied | CP-006 and CP-012 room-rent notes add "date of canvass uncertain". CP-004 unchanged, as the review says. | `character-profiles.json` |

### 9.1 Disagreements and corrections to this review

- R5-B-17: the review found no pen advertisement in the 1 April OCR; it is at leaf n17. The record's date and source were right; only the locator was vague.
- R5-B-08: the review proposed three Berrien County Record sources. Only the 8 September page could be read, so one source was added.
- R5-B-01: the review's figures were confirmed; the labour-time values given here are the recomputed ones.

### 9.2 Left open

- R5-B-08: AV-CLO-0005 (EQ-CLO-0013), until a December 1927 *Berrien County Record* page is read.
- R5-B-26: EQ-DOM-0073 and EQ-DOM-0076 OCR figures.
- R5-B-29: repository passes cited beside primary evidence on 26 records; unused SRC-ECO-021 to -024.
- R5-B-23: one OCR rule for prices across the workstream (integrator or owner).

### 9.3 Record-level status

Of this group's 245 equipment records (244 reviewed in §7, plus EQ-DOM-0077), 215 are `reviewed`, 29 `reviewed-with-findings` (EQ-CLO-0013; EQ-DOM-0073 and -0076; the 26 R5-B-29 records) and 1 `unreviewed`: EQ-DOM-0077, created in EQT-088 and not covered by any review table. Eleven records that had no `reviewStatus` field now have one.
