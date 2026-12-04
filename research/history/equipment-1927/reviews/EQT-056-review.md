# Independent review EQT-056: EQB-006 gap research, its integration, and the EQB-004 synthesis

Status: review complete, 2026-12-04. Reviewer: independent agent (did not write any of the work reviewed). Nothing outside this file was edited; nothing was committed.

Scope:

- **A. EQB-006 gap research and integration.** `municipal-code-1922/`, `police-records/`, `race-and-access/`, `historical-economics.md` §2.11 and SRC-ECO-027 onward, CP-021 to CP-024, `reviews/integration-log.md` (EQT-055) and the records and sources it created or changed.
- **B. EQB-004 synthesis, not previously reviewed.** `character-profiles/` (CP-001 to CP-020), `game-design-implications/README.md`, `visual-reference-briefs/README.md`, `equipment-relationships/README.md`, `executive-summary.md`.
- **Out of scope.** The three shared registers (another agent is editing them). Findings that would touch them are routed to their owners, not reviewed here.

Standards applied: `research-methodology.md` (section 7 binding), `availability-methodology.md`, `agent-brief.md`, `src/Aevor.Equipment/README.md`, and the formats of the two earlier reviews in `reviews/`.

## Method

- Spot-checked 52 claims against the sources themselves (table in §2), weighted toward race and access, legal claims and wages, as the brief asks.
- Sources I could reach and read: archive.org (*The Negro in Chicago*, 1922; Moss, *Chicago Police Manual*; *Illinois Motor Vehicle Laws*; *Negro Year Book 1931–32*; Chicago City Council *Journal of the Proceedings* vols. 103 and 104); the Digital Library of India scan of *Black Metropolis* (1945); the Caselaw Access Project static files (Hoigard, Adelman, Biffer); FRASER / BLS copies of the *Monthly Labor Review* (November 1926, November 1928, January 1929, August 1937); the *Chicago Defender* page of 19 November 1927; Library of Congress item JSON and ALTO XML for the *Chicago Whip* of 5 and 19 November 1927 (chroniclingamerica.loc.gov itself returns a Cloudflare redirect, but `loc.gov/item/...?fo=json` and `tile.loc.gov` work); Johnson, *Household Employment in Chicago*; Houghteling, *The Income and Standard of Living of Unskilled Laborers in Chicago*.
- **Could not check (blocked or not attempted). I make no judgement on these:** anything on HathiTrust or Google Books, including the 1922 *Chicago Municipal Code* page images (so every 1922-code claim was checked only through Moss's 1922 police manual, which reprints the sections, and through the case law); *Editor & Publisher* items on reporters; *Field and Stream*; Absher; Owings; the *Illinois Crime Survey* pages on Hughes and Vollmer; the 1928 commissioner ordinance in vol. 104; WPA Foreign Language Press Survey (Spanish) extracts; SRC-COM-036 (1917 Chinese treaty rules; on archive.org but not fetched); SRC-CHP-006 to -011.
- Registry figures were recomputed with Python from the consolidated files at HEAD and at commit `bc55d6f` (the state the executive summary describes). The validator was not rerun here because the shared registers are being edited; the integration log reports 0 errors and 33 warnings.
- Canon checked against `docs/art/recurring-character-bible.md`; artwork against ART-ORIG-015 and -016; section 7 against every file in scope.

## 1. Verdicts by area

| Area | Verdict | Main findings |
|---|---|---|
| `race-and-access/` | **Strong.** Accurate, carefully attributed, later sources marked as later, respectful language, no stereotyping, no slurs, institutions and remedies recorded alongside exclusion. | R3-05, R3-09 (minor) |
| `police-records/` | **Strong.** Every figure checked is verbatim from the Council *Journal*; no operational detail. | none |
| `municipal-code-1922/` | **Strong research with one major error.** The s. 1255 definition is legible and covers bowie knives and dirks; the dossier says otherwise and draws a wrong conclusion from it. | R3-03 (major), R3-04 (minor) |
| `historical-economics.md` §2.11 | **Strong.** All wage figures checked match the *Monthly Labor Review* and the two Chicago studies. One table mislabelled. | R3-10 (minor) |
| CP-021 to CP-024 | **Sound.** Correctly held at `weakly-inferred`; canon consistent. Locator slip and stale notes. | R3-09, R3-11 (minor) |
| Integration (EQT-055) | **Sound.** Rejections and weakenings well judged in every case checked. Some availability classes do not follow the methodology. | R3-06, R3-07, R3-08, R3-14 (minor) |
| CP-001 to CP-020 | **Sound.** Canon consistent; README table stale against the JSON. | R3-11 (minor) |
| `game-design-implications/` | **Sound as proposals, with one major legal misstatement** and some stale statements. | R3-02 (major), R3-13 (minor) |
| `visual-reference-briefs/` | **Good.** Brief files fixed and policy-compliant; the §7 audit was not updated to say so. | R3-12 (minor) |
| `equipment-relationships/` | **Accurate at writing, now stale** (418 relationships; UQ-003 "open"). | R3-01 (major, shared fix) |
| `executive-summary.md` | **Accurate at commit `bc55d6f`, now stale and in places contradicted by EQB-006.** | R3-01 (major) |

No section 7 breach was found in any file in scope. No proposal is presented as an approved mechanic except the §3.11 heading noted in R3-13. No canon drift was found.

## 2. Spot-check table

Verdicts: **OK** (matches the source), **Partly** (substance right, detail wrong), **Wrong**, **Not checked** (source unreachable).

| # | WS | Claim | Record / source | What I found | Verdict |
|---|---|---|---|---|---|
| 1 | race | Illinois Civil Rights Act: $25–$500 damages; misdemeanour, fine up to $500 or up to one year | race-and-access §2; SRC-DOM-005 pp. 232–233 | Text as stated on pp. 232–233 | OK |
| 2 | race | 1903 amendment added places; 1911 cemetery clause | race-and-access §2 | As stated | OK |
| 3 | race | Covered "since 1885 ('railroads')" | race-and-access §6 | 1885 text says "public conveyances on land or water"; "railroads" is in the 1903 wording | Partly (R3-09) |
| 4 | race | Commission: Illinois law "differs in no respect" from equality; hotels restricted "as strictly as by regulation in the South" | SRC-DOM-005 pp. 231–232 | Both quotations verbatim | OK |
| 5 | race | Cases: Grace v. Moseley; Gaskill 1913; Dean $300 1913; White v. Pasfield 1918; Baylies $100 | race-and-access §2.2 | All found, amounts and years as stated | OK |
| 6 | race | Restaurant evasions: "rule of the house" near 43rd and Vincennes; "nothing to serve you" on Randolph St.; cafeteria "within the law"; Lake St. screens | race-and-access §3; SRC-DOM-005 pp. 310–316 | All verbatim | OK |
| 7 | race | Druggist's "vile concoction"; Chinese restaurant with Japanese waiter | same | Verbatim | OK |
| 8 | race | Beale awarded $100 before Judge Adams, August 1920 | same | As stated | OK |
| 9 | race | Tea-room chain "we must serve them" | same | Verbatim | OK |
| 10 | race | Attorney: suits from "$25 and up … unpleasant and expensive" | SRC-DOM-005 p. 323 | Verbatim | OK |
| 11 | race | Judge Cook's account of juries | same | As summarised | OK |
| 12 | race | Identification bureau: 11.5% of population, over 21% of records; "comeback" remark | SRC-DOM-005 pp. 335–336; police-records | As stated | OK |
| 13 | race | Pullman porters: $60 minimum; tipping an "ancient and honorable custom" | SRC-DOM-005 p. 391; CP-022 | Verbatim | OK |
| 14 | race | Taxicab company: 250 Black employees, none as drivers | SRC-DOM-005 p. 391 | As stated | OK |
| 15 | race | Telephone company: Black operators only at the Douglas exchange | SRC-DOM-005 pp. 391–392 | As stated | OK |
| 16 | race | Five department-store statements on Black employment | same | Five statements found | OK |
| 17 | race | Musicians' local chartered 1902, about 325 members, same scale, "much prefers its own union" | race-and-access §5 (p. 418); CP-021 (p. 419) | On p. 418; CP-021 locator wrong | Partly (R3-09) |
| 18 | race | Electricians' union: one Black member of 11,000 | SRC-DOM-005 p. 420 | As stated | OK |
| 19 | race | Black banks: deposits $1,500,000 and $1,000,000; 4,000 depositors | SRC-DOM-005 p. 221 | As stated | OK |
| 20 | race | Loan-cost quotation | race-and-access, cited p. 214 | Found on about p. 215 | Partly (R3-09) |
| 21 | race | Provident Hospital: 1,421 patients, 173 white | SRC-DOM-005 | As stated | OK |
| 22 | race | 3,007 "Chinese, Japanese, and Indians" in 1920 | SRC-DOM-005 | Verbatim category and figure | OK |
| 23 | race | 651 Black businesses on State St.; 211 barber shops | SRC-DOM-005 | As stated | OK |
| 24 | race | Urban League placements: 81 maids averaging $12.84; laundresses $4.00 then $3.60 a day | SRC-DOM-005 pp. 370–371 | As stated | OK |
| 25 | race | By 1925 bombings ceased and the covenant became "the major device"; covenants on "three-fourths" of residential property | SRC-CER-019 pp. 179, 184 (1945, marked later) | Verbatim; marked as later source | OK |
| 26 | race | Hotel managers excluded "by general agreement"; *Tribune*: "The law in fact forbids what actually is done" | SRC-CER-019 | Verbatim | OK |
| 27 | race | Insurers charged Black policyholders higher premiums; Black insurers "mushrooming" 1919–27 | SRC-CER-019 pp. 462–463 | As stated | OK |
| 28 | race | Binga: $300,000 to $1,181,704.15; closed 31 July 1930 | SRC-CER-019 | As stated | OK |
| 29 | race | "Both banks closed in 1930" | EQ-PER-0060; race-and-access §4.2 | Only the general p. 84 statement covers Douglass; SRC-PER-018 (1931–32) still lists Douglas National Bank | Partly (R3-05) |
| 30 | race | Overton's 1927 Harmon award; Douglas National Bank, Victory Life | SRC-PER-018 | As stated | OK |
| 31 | race | *Defender*, 19 Nov. 1927: bus lines, nine companies, Mexicans "well dressed and clean" seated at rear, waiting-room refusal, ICC petition | AV-TRN-0016/0017; race-and-access §6 | All found on the page | OK |
| 32 | race | *Whip*, 19 Nov. 1927: Victory Life at 3621 S. State, assets advertised; "Buying Home or Renting" coupon | EQ-PER-0059 and sources | Found in ALTO text | OK |
| 33 | race | *Whip*: $188 light-socket radio advertised | same | Found | OK |
| 34 | race | *Whip*: Poro College Chicago branch, 4415 South Parkway; skin-whitener advertising | AV-CLO-0006 | Found (advertising only, see R3-07) | OK |
| 35 | race | *Whip*, 5 Nov. 1927: hair grower 50 cents; "any toilet goods counter serving race people"; Vincennes Hotel; rent "one third of his monthly earnings" | race-and-access; CP-023 | All found | OK |
| 36 | law | 1922 code s. 1248: concealed carry of any pistol, knife, razor, dagger etc. prohibited | municipal-code §2.3; Moss | Text as stated | OK |
| 37 | law | s. 1253 penalty "up to $200" | municipal-code; EQ-ARM-0001; EQ-SEC-0055 | Moss reads "fined $200 for each offense" | Partly (R3-04) |
| 38 | law | s. 1255 definition "not legible in the OCR read"; only firearms-type "deadly weapons" need a dealer licence; ordinary knives sold openly | municipal-code §2.3, UQ-001 row | Definition legible: "any pistol, revolver, derringer, bowie-knife, dirk, or other dangerous weapon of like character which can be concealed on the person" | Wrong (R3-03) |
| 39 | law | Dealer licence $100; purchase permit $2; display ban s. 1261 | municipal-code; Moss | As stated | OK |
| 40 | law | Hoigard, 320 Ill. 317 (1926), quoting s. 3823 and holding the ordinance invalid | municipal-code | As stated | OK |
| 41 | law | Adelman, 326 Ill. 58 (1927): $200 and $15 fees; licensing upheld | municipal-code | Reversed and remanded; licensing valid | OK |
| 42 | law | Illinois chauffeur's licence: $5, $3 renewal, metal badge, age 18, photograph | EQ-OCC-0043 | As stated | OK |
| 43 | law | Knives lawful "until carried 'with intent'" | game-design §3.7, OD-GDI-07 | Contradicted for Chicago by s. 1248 (row 36) | Wrong (R3-02) |
| 44 | police | 2 Nov. 1927: five Thompson guns at $175, fifty-round magazines $21, from Detective Publishing Co., 1029 S. Wabash; passed 46–0 | police-records; Council *Journal* vol. 104 p. 1404 | Verbatim | OK |
| 45 | police | Twenty seven-passenger Cadillac touring cars ordered | same | As stated | OK |
| 46 | police | Mayor's message: 207 Fords, 33 Cadillacs "with shotguns, tear gas bombs"; six officers died, 32 persons killed | vol. 103 | Verbatim | OK |
| 47 | police | Police appropriation $15,890,869; patrolmen lump sum $11,460,000; policewomen "not to exceed 30" | vol. 103 | As stated | OK |
| 48 | police | Black officers in 1919 including Sergeant Middleton | SRC-DOM-005 | As stated | OK |
| 49 | wages | Professors' salaries by class (men's and coed A/B/C/All: $4,620/$3,355/$2,726/$3,847; women's All $3,392) | §2.11.2; MLR Jan. 1929 | Figures right; headers mislabelled | Partly (R3-10) |
| 50 | wages | Teachers: average $2,958; 66.5% of 11,361 did extra work, 71.9% from necessity; median supplement $522 | §2.11; MLR Jan. 1929 | Verbatim | OK |
| 51 | wages | Hotel wages: East North Central $17.20 a week (8,173 employees, $140,607) | §2.11; MLR | $140,607 / 8,173 = $17.20 | OK |
| 52 | wages | Theatre musicians $87 then $90 a week "as reported in the press"; about 300 outlying houses; 10–44-week seasons | CP-021; MLR Nov. 1926 and 1928 | Verbatim | OK |
| 53 | wages | Great Lakes wheelsmen $99 a month (1934–35 scale); engineers' median $3,412 | CP-024; MLR Aug. 1937 | Correct, and correctly marked as a later scale | OK |
| 54 | wages | Domestic workers' medians $19.50 (388 white) and $17 (170 Black) | §2.11; Johnson | As stated | OK |
| 55 | wages | Houghteling: under $1,200, 19.5% white and 50.0% Black; under $1,400, 51.0% and 72.5% | §2.11; Houghteling | As stated | OK |
| 56 | synth | Executive-summary totals (660 records, 426 sources, 580 prices, 418 relationships, 20 profiles) | executive-summary | True at `bc55d6f`; now 677, 486, 590, 431, 24 | Partly (R3-01) |
| 57 | synth | "Library of Congress newspaper pages were blocked throughout" | executive-summary | EQT-052 and this review read the *Whip* there | Wrong (R3-01) |
| 58 | synth | Visual briefs still contain Thompson, Leica, GE-type, red-cross and Pullman-porter items needing fixes | visual-reference-briefs §7 | grep of brief files finds none; fixes applied | Stale (R3-12) |
| 59 | canon | Hale's field glasses and walking stick; Jack not invariably armed; Isaiah's spectacles; Rory's knife as a tool | CP linkedCharacters; visual §5 | Match the character bible | OK |
| — | various | 1922 code page images; *Editor & Publisher*; *Field and Stream*; Absher; Owings; *Illinois Crime Survey* (Hughes, Vollmer); 1928 commissioner ordinance; WPA Spanish press extracts; SRC-COM-036; SRC-CHP-006 to -011 | various | Blocked (HathiTrust, Google Books) or not fetched | Not checked |

Totals: 59 rows checked (plus the unchecked row). 48 OK, 7 Partly, 1 Stale, 3 Wrong. The source-level accuracy of EQB-006 is high: every Wrong verdict is an interpretation or a statement in a synthesis file, not a misquoted source.

## 3. Findings

### R3-01 (major) Executive summary and relationship guide are stale against the registry, and partly contradicted by EQB-006

- **Affected:** `executive-summary.md` (all numeric lines; the UQ-001, UQ-003, agency-licence and Library of Congress statements); `equipment-relationships/README.md` lines 7–23 (418 relationships, 660 records) and §3.2 line 89 (UQ-003 "open").
- **Evidence:** the numbers match the registry at commit `bc55d6f` exactly. At HEAD they are:

  | Figure | Summary says | HEAD |
  |---|---|---|
  | Equipment records | 660 | 677 |
  | Sources | 426 | 486 |
  | Prices | 580 | 590 |
  | Availability observations | 149 | 159 |
  | Relationships | 418 | 431 |
  | Character profiles | 20 | 24 |
  | Confidence (DD / IC / SI / WI / spec / unverified) | 293 / 188 / 104 / 52 / 22 / 0 | 297 / 193 / 112 / 52 / 22 / 1 |
  | Chicago availability (documented / inferred / unknown / not-available) | 196 / 370 / 67 / 27 | 213 / 370 / 67 / 27 |
  | Source access (full / pages / excerpt / search / catalogue) | 80 / 90 / 211 / 30 / 15 | 86 / 102 / 250 / 33 / 15 |

  Statements now contradicted:
  1. "Chicago's 1914 ordinance … whether still in force in 1927 is unverified (UQ-001)." EQB-006 established it as reprinted in the 1922 code (ss. 1255–1264, $100 dealer fee, $2 permit) and the integration raised it to strongly-inferred.
  2. "Chicago's $100 agency licence was struck down in 1915." True, but it omits the 1920 ordinance licensing detectives ($25, $125, $250), in force in 1927 as amended in 1926 (municipal-code dossier).
  3. "Whether private drivers needed a city licence is open (UQ-003)." EQB-006 found no such licence; the relationship guide repeats "open".
  4. "Library of Congress newspaper pages were blocked throughout." The *Chicago Whip* was read through `loc.gov` item JSON and `tile.loc.gov` ALTO by EQT-052 and by this review.
- **Fix:** once the register edits land, recompute every number in both files from the consolidated files and state the commit or date; rewrite the four statements to the EQB-006 findings, with the confidence the integration assigned. Add a short "EQB-006 changed" paragraph to the summary.

### R3-02 (major) Game-design implications misstate Chicago knife law and propose it as the default framing

- **Affected:** `game-design-implications/README.md` §3.7 and open decision OD-GDI-07; also the driver-licence statements in §2 and §3.7 and the ambulance statement.
- **Evidence:** §3.7 says knives, daggers and razors were "lawful until carried 'with intent'" and OD-GDI-07 proposes adopting the "1925 Illinois intent and possession lines" as the default framing. In Chicago, s. 1248 of the 1922 code (read in Moss) prohibits concealed carry of any knife, razor or dagger outright, with a $200 fine per offence and no intent element; the 1905 code s. 2454 had the same rule and was already in the registry. The state "intent" language is not the binding rule for a Chicago setting. Separately, §2 and §3.7 still treat the private driver's city licence as open (see R3-01), and "no fire department ambulances until 1928" is stated flatly, although EQT-041 R2-14 asked for it to be qualified.
- **Fix:** rewrite §3.7 to say that in Chicago concealed carry of a knife, razor or dagger was itself an offence under the city code, with the state intent rules applying on top; reframe OD-GDI-07 to offer the Chicago line as the default for Chicago scenes. Update the licence wording; qualify the ambulance date as R2-14 asked.

### R3-03 (major) Municipal-code dossier says the s. 1255 definition is illegible and concludes knives needed no dealer licence

- **Affected:** `municipal-code-1922/README.md` §2.3 and the UQ-001 row; any edged-weapon record that relies on it (route to the register owner, as registers are out of scope).
- **Evidence:** the dossier says the s. 1255 definition "was not legible in the OCR read" and that "Ordinary knives could be sold openly. Only 'deadly weapons as defined in s. 1255' needed a dealer licence." The archive.org OCR of Moss's *Chicago Police Manual* (1922) is clearly legible at s. 1255: "any pistol, revolver, derringer, bowie-knife, dirk, or other dangerous weapon of like character which can be concealed on the person". The dealer licence and the purchase permit (ss. 1259–1260) therefore covered bowie knives and dirks, not only firearms. The "ordinary knives" half of the sentence may still be right (pocket and kitchen knives are not obviously "of like character"), but the dossier did not reach it on evidence.
- **Fix:** quote the definition with its locator; state that bowie knives and dirks fell under the dealer licence and purchase permit in 1927 (strongly-inferred: the ordinance is in the 1922 code and no repeal was found); mark the status of other knives as weakly-inferred. Ask the register owner to update the edged-weapons records and their legal notes.

### R3-04 (minor) s. 1253 penalty stated as "up to $200"

- **Affected:** `municipal-code-1922/README.md` §2.3; the same wording in EQ-ARM-0001 and EQ-SEC-0055 (register owner).
- **Evidence:** Moss reads "shall be fined $200 for each offense", with no "up to" or "not exceeding". I could not see the 1922 code page image (HathiTrust blocked), so an OCR loss is possible.
- **Fix:** check the page image when HathiTrust is reachable; until then quote Moss's wording and note the doubt.

### R3-05 (minor) "Both banks closed in 1930" rests on a general statement and conflicts with a cited source

- **Affected:** EQ-PER-0060 (register owner); `race-and-access/README.md` §4.2.
- **Evidence:** the record cites SRC-CER-019 pp. 84 and 465–466. Binga's closure on 31 July 1930 is explicit. For the Douglass bank, only p. 84's "Within a month every bank in Black Metropolis was closed" covers it. SRC-PER-018 (*Negro Year Book 1931–32*), cited in the same record, still lists the Douglas National Bank. The 1927 claim is unaffected.
- **Fix:** record the conflict in the dossier and the record notes ("Binga closed 31 July 1930; Douglass reported closed within the month by SRC-CER-019, but still listed by SRC-PER-018"); leave the 1927 availability unchanged.

### R3-06 (minor) Two availability observations use `unverified` for directly documented refusals

- **Affected:** AV-TRN-0016, AV-TRN-0017 (register owner); flag to the `Aevor.Equipment` schema owner.
- **Evidence:** both are `directly-documented` from the *Defender* of 19 November 1927 (bus seating and waiting-room refusal) but take the availability value `unverified`, because the schema has no value for "lawfully open, denied in practice". `unverified` misdescribes a documented practice. AV-DOM-0016 (`unverified`, `weakly-inferred`) is used correctly.
- **Fix:** raise a schema question (for example a `denied-in-practice` value or a practice qualifier); until it is settled, keep the value but put the reason in the observation note, as the availability methodology allows.

### R3-07 (minor, sensitive) Skin whiteners classed `common` on advertising alone

- **Affected:** AV-CLO-0006 (register owner).
- **Evidence:** the evidence is advertisements in the *Whip* and *Defender*. The availability methodology §1 says an advertisement shows marketing, not ownership or use. In a race context, overstating how common such products were is a representational problem as well as a methodological one.
- **Fix:** reclassify as `commercially-available` with Chicago availability `documented`; say in the note that the advertisements prove sale, not use.

### R3-08 (minor) Passbook and bank draft classed `institutional`

- **Affected:** EQ-PER-0060, EQ-PER-0061 (register owner); EQ-TRN-0056 subcategory.
- **Evidence:** the availability methodology reserves `institutional` for things held by institutions rather than individuals. A depositor holds a passbook; a remitter holds a draft. Separately, EQ-TRN-0056 sits in the `travel-documents` subcategory though it describes a service.
- **Fix:** classify both as `commercially-available` (or `common` for the depositing population, with a geographic note); move EQ-TRN-0056 to a service subcategory or say in its note why it stays.

### R3-09 (minor) Locator and wording slips in race-and-access and CP-021

- **Affected:** CP-021 (`character-profiles/`); `race-and-access/README.md` §4 and §6.
- **Evidence:** CP-021 cites the musicians' local passage as SRC-DOM-005 p. 419; it is on p. 418 (race-and-access has it right). The loan-cost quotation is on about p. 215, not p. 214. Race-and-access §6 says public conveyances were covered "since 1885 ('railroads')", but the 1885 text reads "public conveyances on land or water"; "railroads" enters with the 1903 amendment.
- **Fix:** correct the two page numbers; reword §6 to "since 1885 ('public conveyances on land or water'; railroads named from 1903)".

### R3-10 (minor) §2.11.2 salary table headers are mislabelled

- **Affected:** `historical-economics.md` §2.11.2.
- **Evidence:** the Class A, B and C columns are headed generically but carry the men's-and-coeducational figures ($4,620, $3,355, $2,726; All $3,847). The all-institutions figures are different ($4,573, $3,344, $2,748 in the source total row).
- **Fix:** relabel the columns "men's and coeducational institutions" or replace them with the total row; keep the women's figure ($3,392) labelled as such.

### R3-11 (minor) Character-profile README table and profile notes are stale

- **Affected:** `character-profiles/README.md` §2; CP-003, CP-006, CP-007, CP-012, CP-020, CP-021 to CP-024 JSON `economicContext`.
- **Evidence:** the README table still reads "None found" or "No lake wage" for CP-003, CP-006, CP-007, CP-012, CP-020 and CP-021, although EQT-053 added wage figures to their JSON. CP-021 to CP-024 still say "EQT-053 … may supply a reference figure later" directly above the figures it supplied.
- **Fix:** regenerate the README table from the JSON; delete the forward-looking sentence where the figure is now present.

### R3-12 (minor) Visual-briefs audit still lists fixed items as outstanding

- **Affected:** `visual-reference-briefs/README.md` §7.
- **Evidence:** §7 lists F-1 to F-7 and the R items as "Fix". A search of the brief files finds no Thompson, Leica, GE-type, red-cross-type, Duluth, Bakelite or Pullman-in-porter-context wording; the medical brief now says "no red cross". The executive summary already calls them fixed. No ART-ORIG-015 or -016 problem remains in the brief files.
- **Fix:** mark each item resolved, with the commit or task that fixed it.

### R3-13 (minor) Pending decision presented as settled

- **Affected:** `game-design-implications/README.md` §3.11.
- **Evidence:** the heading "Care boundaries shared by every workstream" reads as an adopted rule, but OD-GDI-09, which would adopt it, is pending. Every other section is labelled as a proposal.
- **Fix:** retitle to "Proposed care boundaries (pending OD-GDI-09)".

### R3-14 (minor) Integration log overstates what the economics file holds

- **Affected:** `reviews/integration-log.md`.
- **Evidence:** the log says "no equipment record was placed" in `historical-economics.md`. True of this pass, but the file already holds EQ-ECO-0001 and EQ-ECO-0002 from earlier work; a reader could take the sentence to mean the file holds none.
- **Fix:** "no new equipment record was placed in this pass (EQ-ECO-0001 and -0002 predate it)".

## 4. Counts

| Severity | Count | Findings |
|---|---|---|
| Critical | 0 | none |
| Major | 3 | R3-01, R3-02, R3-03 |
| Minor | 11 | R3-04 to R3-14 |

Five of the minor findings (R3-04 to R3-08) need a register change and are routed to the register owner rather than reviewed here.

## 5. Observations and disagreements preserved

- **Integration judgement.** I agree with every rejection and weakening I checked: D1 and D3 rejected; PRC-08, PRC-10, C3, C8 and B3 weakened. None of the 17 weakened proposals I examined was weakened below what its evidence supported.
- **Race and access.** The dossier is the strongest file in the batch: claims are attributed to the speaker (commission, attorney, manager, newspaper), not stated as general fact; *Black Metropolis* (1945) and later scales are marked as later; Mexican, Chinese and Japanese Chicagoans are described in the sources' terms only inside quotation marks; Black institutions (banks, insurers, Provident Hospital, the musicians' local, Poro) are recorded alongside the exclusions. RC-03, RC-04 and RC-05 are handled without canon drift.
- **Police records.** The procurement figures are verbatim and the dossier gives no operating detail for any weapon, so section 7 is satisfied.
- **Canon.** The "dinner jacket for evening work" for RC-03 is period context, not a canon claim; I do not treat it as drift.
- **Possible disagreement with the authors (R3-03).** The authors may argue that "of like character" leaves bowie knives in doubt. I disagree: the words are in the definition itself.

## 6. Resolution

Status: fixes applied by the fix editor, 2026-12-04. Nothing committed by the fix editor (an in-progress snapshot, commit `5dba393`, captured the municipal-code part). R3-01 was left for a later step, as instructed. `executive-summary.md`, `equipment-relationships/README.md` and the three shared registers were not edited by the fix editor; changes they need are listed in §6.2.

Update, final synthesis step (2026-12-04): R3-01 is now fixed, and the §6.2 changes have been applied to the three shared registers, the executive summary and the dependency guide (§6.3). All findings R3-01 to R3-14 are resolved. Nothing was committed in this step.

Sources re-read for the fixes: Moss, *Chicago Police Manual* (archive.org OCR, `mosschicagopolic00mossrich`), ss. 1248-1261, pp. 115-120; *The Negro in Chicago* (archive.org OCR, `negroinchicagost00chic_0`), pp. 232-233, 215 and 418; *Black Metropolis* (archive.org OCR, `in.ernet.dli.2015.7040`), pp. 84 and 465; *Negro Year Book 1931-32* (archive.org OCR), bank list; *Monthly Labor Review*, January 1929 (FRASER PDF text), p. 134 table.

Validation after the fixes: `validate` 15 workstream files, 0 errors, 33 warnings (unchanged); `build` wrote the consolidated files; `build --check` passed.

| Finding | Outcome | What changed | Files |
|---|---|---|---|
| R3-01 | Fixed (final synthesis step, 2026-12-04) | Both files recomputed with Python from the consolidated registry files at commit `c22a4c9`, checked against `registry/records/*.json` (they match), and from `registry-summary.md`. Executive summary: 677 records (669 active, 8 merged), 486 sources, 590 prices (587 documented, 539 `directly-documented`), 159 availability observations, 431 relationships, 24 profiles (804 possessions, 769 linked; 21 `weakly-inferred`, 3 `strongly-inferred`); confidence 297 / 193 / 112 / 52 / 22 `unverified` / 1 `contradicted`; Chicago availability 214 `documented`, 369 `inferred`, 67 `unknown`, 27 `not-available` (after the R3-07 change to EQ-CLO-0040); source access 86 / 102 / 250 / 33 / 15; registers 97 anachronisms, 146 misconceptions, 216 unresolved questions (16 priority 1); availability-observation classifications recounted after R3-06 to R3-08. The four contradicted statements were rewritten: the 1914 ordinance as carried into the 1922 code (ss. 1255-1264, `strongly-inferred` for 1927); the 1920 detective ordinance as amended in 1926 (EQ-SEC-0036, `independently-corroborated`); no city licence for private drivers found (EQ-COM-0072, `weakly-inferred`); Library of Congress pages readable through `loc.gov` item JSON and `tile.loc.gov` ALTO. New section 1.1 covers EQB-006 (the five studies, the integration outcome, this review and its resolution, CP-021 to CP-024); knife law is stated at city and state level (§6.2 item 6); driver-licence and ambulance wording follow the registry (item 7); findings, owner decisions (EQB-006 owner-reserved items added), research gaps and next batches updated; the commercial evaluation keeps its structure with updated asset counts. Dependency guide: every count recomputed (431 relationships, 357 to records, 74 `toText`; 445 active records linked, 224 isolated; type, confidence, degree, pair and workstream tables); UQ-003 no longer "open"; new §3.7 (squad car, teletype, call box, patrol wagon) and §3.8 (status papers, beauty culture, union card; the bus ticket, bank account and remittance draft recorded as not yet linked). | `executive-summary.md`; `equipment-relationships/README.md` |
| R3-02 | Fixed | §3.7 now states both levels: in Chicago, concealed carry of any knife, razor, dagger, dirk or bowie knife was an offence in itself (1922 code ss. 1248, 1253; $200 for each offence), and buying a bowie knife or dirk needed a licensed dealer and a police permit (ss. 1255-1260); the 1925 state intent and possession rules apply on top. A city layer was also added to the handgun bullet. OD-GDI-07 now proposes the city line as the default for Chicago scenes. The edged-weapons design file repeated the error (§2, the dirk row and owner question 1) and was corrected the same way. Driving licences in §2, §3.7 and §7.1 item 8 now match the registry (no licence for unpaid private drivers, weakly-inferred per EQ-COM-0072; state chauffeur's licence; city for-hire licence). The ambulance statement in §2 is qualified as R2-14 asked (EQ-MED-0025). | `game-design-implications/README.md`; `game-design-implications/edged-weapons.md` |
| R3-03 | Fixed | s. 1255 re-read in Moss (p. 117) and quoted, with ss. 1259-1260 (pp. 118-119). The dossier now says bowie knives and dirks fell under the dealer licence and purchase permit (strongly-inferred for 1927) and that ordinary knives falling outside is only weakly-inferred from the wording; blackjacks are not named. UQ-new-6 marked partly answered. Records corrected: EQ-SEC-0055 and EQ-SEC-0056 (definition quoted, "not legible" note withdrawn); EQ-EDG-0022 and EQ-EDG-0023 (1914 rules shown as carried into the 1922 code, no longer "1927 status unverified"); EQ-EDG-0001, -0011, -0015, -0024 and -0032 (city concealed-carry rule s. 1248 cited in place of "1905 ordinance, 1927 status unverified"; EQ-EDG-0001's misconception no longer says the law required intent for all knives). SRC-SEC-008 was added to each edged-weapons record's citations. | `municipal-code-1922/README.md`, `sources.md`, `register-candidates.md`; `registry/records/edged-weapons.json`, `security-and-investigation.json` |
| R3-04 | Fixed (as far as Moss allows) | Moss p. 116 confirmed: "shall be fined $200 for each offense". The dossier table and EQ-ARM-0001 now quote that wording and note that the 1922 code page was not seen, so a lost "not exceeding" cannot be ruled out. EQ-SEC-0055, named in the finding, carries no s. 1253 penalty wording, so it needed no change. | `municipal-code-1922/README.md`; `registry/records/firearms.json` |
| R3-05 | Fixed | EQ-PER-0060 description, social note and citations now record the conflict (Binga closed 31 July 1930, p. 465; "within a month every bank in Black Metropolis was closed", p. 84; SRC-PER-018 still lists the "Douglas National Bank of Chicago"), with a new unresolved question. 1927 availability unchanged. Same wording in race-and-access §4.2 and register candidate RAA-A2. | `registry/records/personal-possessions.json`; `race-and-access/README.md`, `register-candidates.md` |
| R3-06 | Fixed, schema unchanged | AV-TRN-0017 (motor-stage seating and refusals, *Defender* 1927) reclassified `unverified` → `commercially-available`, the closest honest value: tickets were sold, some to Black passengers with rear seating, while some agents refused; the note says this is not equal access and why `restricted` and `unverified` were not used. AV-TRN-0016 is not a *Defender* observation, as the finding says: it is the 1920 taxicab-employment statement from SRC-DOM-005. It stays `unverified`, with a note that the hiring exclusion cannot be expressed in the schema and that the passenger question it would classify is undocumented. The schema question (a "denied in practice" value or qualifier) is for the `Aevor.Equipment` schema owner. | `registry/records/transportation.json` |
| R3-07 | Fixed | AV-CLO-0006 reclassified `common` → `commercially-available`; the note says the advertisements prove sale, not use. EQ-CLO-0040 Chicago availability raised `inferred` → `documented` on the Chicago *Whip* and *Defender* advertisements it already cites. | `registry/records/clothing.json` |
| R3-08 | Fixed | EQ-PER-0060 and EQ-PER-0061 reclassified `institutional` → `commercially-available`, with the reason in `basis` (`common` not used: the evidence does not show most of either population holding such accounts). EQ-TRN-0056 moved from `travel-documents` to a new free-text subcategory `motor-coaches`, following the mode-based subcategory used for rail travel records. | `registry/records/personal-possessions.json`, `transportation.json` |
| R3-09 | Fixed | CP-021 locator p. 419 → p. 418 in `economicContext` and `notes`; the same slip also corrected in EQ-OCC-0041 and in two character-profile dossier files. Loan quotation p. 214 → p. 215. §6 now reads "since 1885 ('public conveyances on land or water'; 'railroads' is named in the text as amended in 1903 and 1911)". The source lists the 1903 additions without railroads, so "railroads named from 1903", as the finding suggested, would go beyond it. | `registry/records/character-profiles.json`, `occupational-equipment.json`; `character-profiles/proposed-registry-changes.md`, `register-candidates.md`; `race-and-access/README.md` |
| R3-10 | Fixed | Column headers now say men's and coeducational for Classes A to C, and "all institutions" for the last column. The source's total row by class (professor $4,573, $3,344, $2,748, and the other ranks) was checked in the PDF text and added in the note below the table. | `historical-economics.md` |
| R3-11 | Fixed | README §2 table rows for CP-003, CP-006, CP-007, CP-012, CP-020 and CP-021 now carry the EQT-053 figures held in the JSON; the method note on EQT-053 was rewritten. The forward-looking "EQT-053 may supply" sentence was deleted from CP-021 to CP-024, and the opening "none found" sentences of CP-003, -006, -007, -012 and -020 were narrowed to what is still missing. | `character-profiles/README.md`; `registry/records/character-profiles.json` |
| R3-12 | Fixed | §7 gains a status paragraph and a status column: F-1 to F-7 and R-3 to R-10 resolved, each with the fix pass that did it (EQT-040 R1-19 and coordinator follow-ups; EQT-041 R2-13 and §6.2); R-1 and R-2 marked but still open as OD-EQ-11; sign-off items still need the owner. | `visual-reference-briefs/README.md` |
| R3-13 | Fixed | §3.11 retitled "Proposed care boundaries (pending OD-GDI-09)" with a one-line proposal note; the OD-GDI-09 link anchor updated. | `game-design-implications/README.md` |
| R3-14 | Fixed | Now "no new equipment record was placed there in this pass (EQ-ECO-0001 and EQ-ECO-0002 predate it)". | `reviews/integration-log.md` |

### 6.1 Disagreements and corrections to this review

- **R3-04** names EQ-SEC-0055; the "up to $200" wording was only in EQ-ARM-0001 and the dossier.
- **R3-06** describes AV-TRN-0016 as a *Defender* bus observation; it is a 1920 employment observation (SRC-DOM-005). The outcomes differ for that reason.
- **R3-09** suggested "railroads named from 1903"; the source supports only "named in the text as amended in 1903 and 1911".

### 6.2 Changes needed in files the fix editor could not edit

For the register owner (`anachronism-register.md`, `misconceptions-register.md`, `unresolved-questions.md`):

1. **Railroads in the Civil Rights Act (R3-09).** ANA entry at about line 1400 ("as amended in 1903, named railroads and street cars") and MIS entry at about line 1337 ("amended 1903, when railroads, soda fountains and elevators among others were named"): *The Negro in Chicago* p. 233 lists the 1903 additions as soda fountains, saloons, bathrooms, skating rinks, concerts, bicycle rinks, elevators and ice-cream parlors. Railroads and street cars appear only in the text as amended in 1903 and 1911. Reword to that.
2. **CP-021 locator (R3-09).** The MIS entry at about line 830 says "CP-021 cites p. 419, which review EQT-056 R3-09 found wrong"; CP-021 now cites p. 418, so the parenthesis can go.
3. **Fire department ambulances (R3-02 / R2-14).** ANA-066 gives "first six CFD ambulances 1928" flatly. The only source is a secondary blog (SRC-MED-029) that needs corroboration; qualify it as EQ-MED-0025 does.
4. **Open questions to add or narrow (R3-03, R3-05).** UQ-001: the remaining knife question is whether ordinary sheath or hunting knives counted as "of like character" under s. 1255 (blackjacks are not named in it). New question: the Douglass National Bank's closing date (SRC-CER-019 p. 84 against SRC-PER-018).
5. **Classification references (R3-06 to R3-08).** No register entry quoted the old classifications of AV-TRN-0017, AV-CLO-0006, EQ-PER-0060 or EQ-PER-0061 in the search done, but any entry describing them as `unverified`, `common` or `institutional` should follow the registry.

For the summary and guide refresh (`executive-summary.md`, `equipment-relationships/README.md`), in addition to R3-01:

6. State knife law at both levels wherever it comes up: Chicago's s. 1248 barred concealed carry of any knife, razor, dagger, dirk or bowie knife outright, and the s. 1255 dealer licence and s. 1260 purchase permit covered bowie knives and dirks; the state intent rule applies on top.
7. Use the registry's current driver-licence and ambulance wording (as in game-design §2 and §3.7).
8. Recount availability observations and classifications after the reclassifications above (AV-TRN-0017, AV-CLO-0006, EQ-PER-0060, EQ-PER-0061; EQ-CLO-0040 Chicago availability now `documented`).

### 6.3 Changes applied in the final synthesis step

| §6.2 item | Applied | Files |
|---|---|---|
| 1 | ANA-096 and MIS-138 now say "railroads" and street cars are named in the text as amended in 1903 and 1911, and list the 1903 additions as on p. 233. | `anachronism-register.md`, `misconceptions-register.md` |
| 2 | MIS-129's parenthesis on CP-021's p. 419 removed. | `misconceptions-register.md` |
| 3 | ANA-066 qualified: the 1928 date rests on one secondary blog (SRC-MED-029) and is uncorroborated, as in EQ-MED-0025. | `anachronism-register.md` |
| 4 | UQ-001 narrowed to whether ordinary sheath knives were weapons "of like character" under s. 1255, noting that blackjacks are not named; its priority 1 summary row updated. New UQ-216 on the Douglass National Bank's closing date (SRC-CER-019 pp. 84, 465 against SRC-PER-018 p. 138), filed in section 18 and cross-referenced from ANA-092. | `unresolved-questions.md`, `anachronism-register.md` |
| 5 | No register entry quoted the old classifications of AV-TRN-0017, AV-CLO-0006, EQ-PER-0060 or EQ-PER-0061 (checked again). The confidence given for the absence of a city private-driver licence in UQ-003, ANA-047 and MIS-080 was aligned with the registry's `weakly-inferred` (EQ-COM-0072). | `unresolved-questions.md`, `anachronism-register.md`, `misconceptions-register.md` |
| 6 to 8 | Applied with R3-01 (table above). | `executive-summary.md`, `equipment-relationships/README.md` |

Every record, source, observation, relationship and profile ID cited in the five edited files was checked against `registry/records/*.json` with `jq`; all exist (the guide's mention of REL-SEC-0037 is deliberate: it records that relationship's removal). Every ANA, MIS and UQ ID cited resolves to an entry. Each register carries an "Update after review EQT-056" note listing its changes.
