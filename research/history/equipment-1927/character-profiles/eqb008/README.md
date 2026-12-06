# Character profiles: unlinked possessions and four new types (EQT-082, batch EQB-008)

Task EQT-082 did two things:

- **Part A** found sources for the four profile possessions that had no registry record, and proposes how to link them.
- **Part B** proposes four new generic possession profiles: CP-NEW-1 to CP-NEW-4. The integrator assigns CP-025 onward.

All registry content is in [proposed-registry-changes.md](proposed-registry-changes.md) as full JSON. The validator and `jsonschema` both report 0 errors. Sources are listed in [sources.md](sources.md), links in [profile-links.md](profile-links.md) and register candidates in [register-candidates.md](register-candidates.md).

**Labour-time references** (from historical-economics.md, SRC-ECO-013):

- NICB unskilled male: $24.13 a week, or 49 cents an hour.
- Illinois male factory average: $31.12 a week.

## 1. Part A: the four unlinked possessions

### 1.1 CP-003, "Personal working library" → EQ-PER-NEW-1 (new books at publishers' list prices)

**Chicago evidence.** The University of Chicago Press's 1927-28 list was read from page images in *The Publishers' Trade List Annual*, 1927 (SRC-PER-NEW-1). It gives these net prices:

| Item | Net price | Labour time at 49c an hour |
|---|---|---|
| 12mo cloth monograph in religion (Case, *Social Origins of Christianity*, 264 pp.) | $2.50 | 5.1 hours |
| Goodspeed, *Formation of the New Testament* | $1.50 cloth, $1.00 popular edition | 2 to 3 hours |
| 18-page paper pamphlet | $0.25 | about half an hour |
| Oriental Institute Publications quarto volume | $4.00 | 8.2 hours |
| Breasted, *Ancient Records of Egypt*, five volumes, sold only in sets | $22.00 | 0.91 of a week |

At the national professors' average of $3,798 a year (SRC-ECO-027), the five-volume set was 0.30 of a week.

**Limits.**

- These are one publisher's list prices, not shop prices or discounts.
- The link is partial: offprints, review copies, gifts and secondhand books are not covered.
- Antiquarian books remain EQ-CER-0038.

### 1.2 CP-011, "Employee pass" → EQ-TRN-NEW-1 (railroad free pass)

**Evidence: federal law, not Chicago practice.** *L&N R.R. v. United States* (1931; SRC-TRN-NEW-1) quotes the Interstate Commerce Act's pass clause as codified, 49 U.S.C. s. 1(7).

- **Who could have a pass.** Interstate free passes were forbidden except to defined classes:
  - the carrier's employees and their families. "Employees" included furloughed, pensioned, superannuated and disabled employees; "families" included widows and minor children of employees who died in service;
  - its officers, agents, surgeons, physicians and attorneys;
  - ministers of religion;
  - newsboys on trains;
  - caretakers of livestock;
  - and others named in the clause.
- **Interchange.** Carriers could interchange passes for each other's employees and their families.
- **Regulation.** The Interstate Commerce Commission prescribed "a form of pass for railway officials and employees" in 1917, and amended its rules on "the form and recording of passes" in 1929.
- **Relation to fares.** The pass was "in lieu of the passenger's fare". REL-TRN-NEW-1 records it as an alternative to railway coach travel (EQ-TRN-0018).

**Inferred, not documented.** That a Chicago shop or yard man held one, how often, and what it looked like. The availability is therefore "restricted", with Chicago availability "inferred".

### 1.3 CP-014, "Hired man's labour and keep" → no equipment record (a person, not equipment)

**Proposed treatment.** The possession keeps `equipmentId: null`. The hired man's pay becomes four wage observations, PR-OCC-NEW-1 to PR-OCC-NEW-4, on farm hand tools (EQ-OCC-0037), which are the tools he worked with. This follows the registry's precedent of recording servants' wages on the maid's room (EQ-DOM-0052). The profile note is rewritten to cite the wages.

**Evidence** (USDA *Crops and Markets*, July 1927, p. 247, page image read; SRC-OCC-NEW-1):

| Illinois, July 1927 | With board | Without board |
|---|---|---|
| Per month | $44.00 | $56.00 |
| Per day | $2.30 | $2.90 |

- **Earlier years.** The monthly rate with board was $45.00 in 1926 and $43.00 in 1925.
- **North Central average, July 1927.** $42.97 a month with board, $56.65 without.
- **Labour time.** $44 a month is about $10.15 a week in cash, 42% of the NICB unskilled urban reference, with board on top. The $12-a-month gap between the two monthly rates is the reporters' implied value of board.
- **Limits.**
  - July is harvest season, when rates were higher than in winter.
  - The figures are reporters' estimates, not payrolls.

### 1.4 CP-018, "Discharge certificate" → EQ-COM-NEW-1 (military discharge certificate, World War)

**Evidence, national.**

- **1920 (SRC-COM-NEW-1).** *The American Legion Weekly* reported that the Army Finance Office held 6,664 original discharge certificates. Veterans had mailed them in as proof for claims, and they could not be returned because of changed addresses. Veterans kept the original and used it as proof of service.
- **1924 (SRC-COM-NEW-2).** The printed Adjusted Compensation application asked for the "character given on discharge certificate" and whether the man was "discharged for alienage".

REL-COM-NEW-1 (`weakly-inferred`) links the Adjusted Compensation certificate (EQ-COM-0095) to the discharge certificate.

**Not found:**

- the form number and the certificate's appearance;
- Cook County recording of discharges;
- whether a 1927 loan or application needed the original.

## 2. Part B: four new profiles

Each profile is complete characterProfile JSON in proposed-registry-changes.md. All four are generic types, with no names, parishes, shops or firms.

| Profile | Possession entries | Distinct existing record IDs | Entries linked to proposed records | Unregistered entries |
|---|---|---|---|---|
| CP-NEW-1 Catholic parish priest | 45 | 33 | 5 | 3 |
| CP-NEW-2 Neighbourhood druggist | 40 | 39 | 0 | 1 |
| CP-NEW-3 Woman clerk-typist in a Loop office | 45 | 43 | 0 | 0 |
| CP-NEW-4 Working-class child aged 10 to 12 | 40 | 33 | 1 | 3 |

### 2.1 CP-NEW-1: Catholic parish priest

**Why this denomination.** Catholics were the largest religious body in 1927 Chicago. The profile is written respectfully. Religious objects have no mechanical or protective function, and sacred objects are never props in art.

**Chicago evidence.**

- **D. B. Hansen & Sons, 27 North Franklin St.** advertised in September 1928 (SRC-CLO-NEW-1; page image read):

  | Item | Price | Labour time (NICB unskilled) |
  |---|---|---|
  | Tailor-made cassock, by cloth | $30 to $45 | 1.2 to 1.9 weeks |
  | Short cape | $4.75 to $6.00 | |
  | Sash | $4.00 to $5.00 | |
  | Confessional cloak | $45 to $65 | 1.9 to 2.7 weeks |

  These records are 1928, a year late. Proposed record EQ-CLO-NEW-1 is "documented" for Chicago on this basis.
- **Benziger's 1927 church-goods prices** were already in the registry:

  | Item | Price | Labour time | Whose |
  |---|---|---|---|
  | Sick-call set | $17 | 0.7 of a week | Personal or parish: not documented |
  | Chalice | $140 to $190 | 5.8 to 7.9 weeks | Parish property |
  | Portable altar case | $210 | 8.7 weeks | Parish property |

**Comparators (not Chicago 1927).**

- **Church practice** stated in 1928 (SRC-CLO-NEW-1, pp. 1327-1328):
  - the pastor lives in a house "belonging to and furnished by the parish", draws a salary and at times receives presents;
  - donated household articles are parish property.
- **A Kentucky priest in 1927** (SRC-CLO-NEW-2) wrote that priests counted collections, directed repairs and operated "automobiles, electric plants, and gasoline engines". The car is therefore plausible but not assumed.
- **Clergy pay:**
  - Methodist and Congregational ministers: $1,826 average in 1926 (SRC-ECO-011);
  - urban Black pastors in twelve cities including Chicago: $1,481.52 average in 1930. 34.4% were paid under $1,000, and 55.8% of the churches furnished a parsonage (SRC-CHP-NEW-1).
- **Altar boys' cassocks** were $4.75 to $8.00 by age from a St. Paul dealer in 1927 (OCR, PR-CLO-NEW-5). They were usually parish purchases.

**Variations.** Protestant minister, Black Protestant pastor on the South Side, rabbi. For the rabbi, only the documented sacramental-wine exemption is used.

**Gaps.** No Catholic salary, stipend or archdiocesan statute was found.

### 2.2 CP-NEW-2: Neighbourhood druggist

**Comparators (national, 1929; SRC-CHP-NEW-2).**

- There were 58,258 drug stores, of which more than 50,000 were single-store independents. Chains took 18.5% of sales.
- Drugs were one-third to one-half of sales. The rest was fountain, tobacco, candy, books and sundries.
- Average sales per store were about $29,000 (derived). That is turnover, not income.
- 25,701 stores nationally had Black proprietors. Drug stores and groceries were among the principal kinds.

**Existing registry records cover his federal paperwork:**

- Harrison Act registration, with a $6 special tax;
- the liquor permit, prescription files and medicinal whiskey stock. Illinois druggists sold 172,242 gallons on prescription in fiscal 1928.

These are described as regulated commerce only, with no dosing or procurement detail.

**Capital, as labour time:**

| Item | Price | Labour time (NICB unskilled) |
|---|---|---|
| Fireproof safe (1927 mail order) | $40 to $67 | 1.7 to 2.8 weeks |
| Platform scale, legal for trade | $14.90 | 0.6 of a week |
| Fixtures and fountain, new South Dakota confectionery (1921 trade report; comparator only) | $15,000 | about 622 weeks |

The fountain figure explains why fountains were presumably bought on terms. The financing was not researched.

**Variations.** Grocer (from the census definitions of grocery and combination stores), chain pharmacist, and Black proprietor.

**Gaps.**

- druggists' and pharmacists' incomes;
- Illinois pharmacist registration;
- Chicago store counts.

### 2.3 CP-NEW-3: Woman clerk-typist

**Comparators (national tables; Chicago among 18 cities; NICB 1926, SRC-CHP-003, OCR).**

- **Experienced typists** were mostly paid $17.50 to $27.50 a week, about half above $20.50. The commonest salary for women was $17.50 or less.
- **Senior clerks** customarily earned $30 to $35 a week if men and $20 to $25 if women.
- **In Chicago**, women office employees outnumbered men nearly two to one.

**Chicago evidence.** The City of Chicago's 1927 appropriations paid typists $1,200 to $1,680 a year, or $23.08 to $32.31 a week (SRC-ECO-007).

**Labour time at $20.50 a week:**

| Item | Price | Share of a week's pay |
|---|---|---|
| Silk frock | $8.89 | 0.43 |
| Bracelet watch | $7.35 | 0.36 |
| Twelve L rides | $1.20 | 5.9% |
| Furnished room, per week | $5 to $7 | a quarter to a third |
| Portable typewriter (not assumed) | $50 to $60 | 2.4 to 2.9 weeks |

**Variations.** Male clerk, City Hall clerk, Black woman office worker. The last is unresearched, so no barrier is asserted without a source.

### 2.4 CP-NEW-4: Working-class child aged 10 to 12

**Illinois law (SRC-CHP-NEW-3; secondary, 1929).**

- **Under fourteen.** From 1903, no gainful work in stores, offices, factories, hotels or laundries, nor as a messenger or driver for one.
- **Fourteen to sixteen.** Work needed an employment certificate from the school authorities. The child had to apply in person with a parent and bring:
  - a school record: reads and writes simple English, five grades completed, 130 days' attendance;
  - a physician's certificate of fitness;
  - proof of age: a birth certificate, or failing that a baptismal certificate and other documents;
  - the employer's statement.
- **Street trades.** These were outside the law; a 1911 attempt to regulate them failed. Their position in 1927 was not found, so newspaper selling is "not assumed".

**Household.** The household is CP-009's.

**Labour time against the father's 49 cents an hour:**

| Item | Price | Labour time |
|---|---|---|
| School shoes | $1.89 | 3.9 hours |
| Two-pants suit (Chicago sale, November 1927) | $8.50 | 17.3 hours |
| Barlow knife | 35 to 45 cents | under an hour |
| Ball glove | $1.35 to $2.95 | 2.8 to 6.0 hours |
| Ice skates | $1.75 | 3.6 hours |
| 20-inch bicycle | $24.95 | 50.9 hours, a full week |

The bicycle is therefore not given to the child.

**Things the child is not given:**

- **Cap pistol.** Not given, because Chicago barred selling toy pistols to minors (EQ-ARM-0062).
- **Pocketknife.** The pocketknife note cites the city's concealed-knife rule (OD-EQ-12) only as a fact.

**Gaps:**

- who paid for textbooks;
- children's fares and picture-show prices;
- parish-school costs;
- Black children's schooling conditions (not researched, so nothing is asserted).

## 3. What is Chicago evidence and what is comparator

| Claim | Kind |
|---|---|
| UChicago Press list prices, 1927-28 | Chicago (publisher), page images |
| Hansen cassock and cloak prices, 1928 | Chicago dealer, page image; one year late |
| City typist salaries, 1927 | Chicago |
| Boys' suit sale, November 1927 | Chicago (existing PR-CLO-0008) |
| Illinois farm wages, July 1927 | Illinois |
| Illinois child-labour law | Illinois (secondary, 1929) |
| Federal pass clause | National law; Chicago practice inferred |
| Discharge certificate use | National, 1920 and 1924 |
| Drug-store structure | National, 1929 |
| Clergy salaries | National 1926; twelve cities, 1930 |
| NICB clerical salaries | Eighteen cities, national tables, 1926 |
| Altar boys' cassocks, Lohmann | St. Paul, 1927, OCR |
| Ward and Sears prices | National mail order |

## 4. Gaps

1. **Clergy:** Catholic priests' salaries, mass stipends and Chicago archdiocesan statutes; clerical street-suit prices; breviary prices.
2. **Druggists:** incomes, pharmacist wages, Illinois registration of pharmacists, Chicago drug-store and grocery counts, and fountain financing.
3. **Discharge certificate:** the form, its number and appearance; Cook County recording.
4. **Railroad passes:** Chicago carriers' practice in 1927 (annual against trip passes, and eligibility); the appearance of the 1917 ICC form; Illinois intrastate law; whether clergy actually received passes.
5. **Children:** who paid for textbooks; 1927 regulation of street trades and newsboys; children's fares and picture-show admissions.
6. **Office work:** Chicago private-office salaries for 1927, business-college tuition, and the experience of Black women office workers.

## 5. Visual notes

These are text only. Real products may be named, but no logos, badges, emblems or advertisements appear. There is no fraternal regalia, and no sacred objects as props.

- **Priest (CP-NEW-1).**
  - Plain black ankle-length cassock with a close row of small buttons, a standing collar showing a narrow white band, and an optional elbow-length short cape and broad sash. Outdoors: a black suit, black overcoat and black felt hat.
  - The confessional cloak is a full black kersey cape below the knee.
  - The sick-call set appears, if at all, only as a small closed case carried in the hand. No chalice, altar, crucifix or rite is shown as a prop, and no religious object is shown doing anything.
- **Druggist (CP-NEW-2).**
  - White coat over a shirt, collar and tie, with arm bands.
  - Behind him: a prescription balance under glass, rows of labelled bottles (no legible real brands), a marble soda fountain with stools, a cash register, and a wall telephone booth.
- **Clerk-typist (CP-NEW-3).**
  - Bobbed hair; a simple day dress below the knee; rayon stockings; a cloche and cloth coat for the street; a handbag.
  - At work: a standard office typewriter on a typing desk, carbon paper and onionskin, a steno notebook, and steel files.
- **Child (CP-NEW-4).**
  - Boy: cloth cap, blouse, knickers or overalls, black stockings, worn school shoes or canvas shoes.
  - Girl: middy or school dress.
  - Props: a wooden coaster wagon loaded with a sack of coal or groceries; skates; a ball glove.
  - Setting: a frame or brick tenement street, with no product signage.
- **Railroad pass.** A small printed card or booklet with a holder's name line and a signature line. No real railroad name or emblem.
- **Discharge certificate.** A large bordered printed certificate, folded in quarters, with typed name and dates. No real seal or emblem reproduced.

## 6. Game design

**Proposal only** (follows owner-approved direction in design/equipment-and-possessions.md: money as means and obligations, significant purchases read against labour time; no mechanics).

- **What a character owns versus what an institution owns.** This is the main lesson of these profiles:
  - the priest owns his clothes and books, but the rectory, altar goods and registers are the parish's;
  - the clerk operates a typewriter she could not buy with two weeks' pay;
  - the hired man owns almost nothing, and his board is part of his wage.

  Sheets could list institutional access separately from personal property, as the profiles' `employerOrInstitution` group already does.
- **Papers as obligations and credentials.** Several characters hold papers that both let them do something and bind them:
  - the railroad pass (travel, tied to employment);
  - the discharge certificate (proof for claims, and its character entry);
  - the druggist's narcotic and liquor permits (records that inspectors audit);
  - the fourteen-year-old's employment certificate.
- **Labour-time reading.**
  - A $40 cassock is a week and a half of an unskilled man's pay.
  - A $22 book set is nearly a week.
  - A $24.95 bicycle is a laborer's full week, which is why a working-class child does not own one.
- **Religious items** carry no mechanical or protective function, in line with the owner rulings.
