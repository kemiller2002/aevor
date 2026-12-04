# Executive summary: equipment, material culture and personal possessions, 1927

Task EQT-036, batch EQB-004; refreshed after batch EQB-006 and review EQT-056 (finding R3-01). Status: summary for the project owner, 2026-12-04. Historical research, not approved rules or canon.

Every figure below is taken from a file in this directory or from the registry; the file is named where it matters. Registry figures were recomputed with Python over the consolidated files in `registry/` (`equipment.json`, `sources.json`, `price-observations.json`, `availability-observations.json`, `relationships.json`, `character-equipment-profiles.json`) and [registry-summary.md](registry/registry-summary.md), as they stand at commit `c22a4c9` (2026-12-04), after the EQT-055 integration and the EQT-056 fixes. The consolidated files were checked against `registry/records/*.json` and match. Register counts were made over the three register files after the register edits of the same refresh. If the registry is rebuilt, recount before quoting.

## 1. What was produced

The program built a sourced knowledge base of what people in Chicago and the Great Lakes region wore, carried, used and could buy in 1927.

| Deliverable | What it contains | Where |
|---|---|---|
| Equipment registry | **677** equipment records (669 active, 8 merged into survivors), **486** sources, **590** price observations, **159** availability observations, **431** relationships, in 15 workstream files that validate with 0 errors and 33 warnings (validator run recorded in review EQT-056 §6) | [registry/](registry/), counts in [registry-summary.md](registry/registry-summary.md) |
| Encyclopedia chapters | 13 workstream dossiers; three gap-research dossiers (the 1922 municipal code, police records, race and access); the wage and cost-of-living baseline with the EQT-053 wage additions (§2.11); the price-reading guide and the acquisition guide | `*/README.md`, [municipal-code-1922/](municipal-code-1922/README.md), [police-records/](police-records/README.md), [race-and-access/](race-and-access/README.md), [historical-economics.md](historical-economics.md), [historical-prices/](historical-prices/README.md), [acquisition/](acquisition/README.md) |
| Character possession profiles | **24** profiles (CP-001 to CP-024), 804 possessions, 769 of them linked to registry records | [character-profiles/](character-profiles/README.md) |
| Shared registers | **97** anachronisms, **146** misconceptions, **216** unresolved questions (16 priority 1) | [anachronism-register.md](anachronism-register.md), [misconceptions-register.md](misconceptions-register.md), [unresolved-questions.md](unresolved-questions.md) |
| Artwork reference | 13 brief files and an index with a visual anachronism checklist and a policy audit | [visual-reference-briefs/](visual-reference-briefs/README.md) |
| Game design report | 13 workstream proposal files and a synthesis; proposals only | [game-design-implications/](game-design-implications/README.md) |
| Supernatural proposals | 5 proposals, kept outside the registry | [supernatural-proposals/](supernatural-proposals/README.md) |
| Dependency guide | How the 431 relationships connect objects, services and law | [equipment-relationships/](equipment-relationships/README.md) |
| Independent reviews | Three reviews with resolution records: EQT-040 and EQT-041 cover all fourteen research workstreams; EQT-056 covers the EQB-004 synthesis (profiles, design report, brief index, dependency guide, this summary) and all of EQB-006. The three shared registers have not been independently reviewed. | [reviews/](reviews/) |

By time: 594 records are `primary` (in use in 1927), 63 `supporting` (older but still circulating) and 20 `comparative` (later; kept only to catch anachronisms, all listed in the anachronism register).

### 1.1 Batch EQB-006: the gap research

The owner asked for the research gaps in section 8 of the first version of this summary to be filled. Five studies ran in parallel, each writing only in its own directory and proposing registry changes; one integrator applied them ([research-log.md](research-log.md); [reviews/integration-log.md](reviews/integration-log.md)).

| Task | Study | What it established |
|---|---|---|
| EQT-050 | [1922 Chicago Municipal Code](municipal-code-1922/README.md) | The code itself could not be read (HathiTrust and Google Books blocked). It was reconstructed from Moss's *Chicago Police Manual* (corrected to June 1923), which prints the ordinances at 1922 section numbers, checked against court opinions and the Council journals of 1919–28. The 1914 weapons ordinance survived as ss. 1255–1264 ($100 dealer licence, $2 police purchase permit); concealed carry of any knife, razor, dagger, dirk, bowie knife or pistol was barred by s. 1248; detectives and agencies were licensed by the city under the 1920 ordinance, amended in 1926; the city licensed drivers for hire only; city speed limits were void after *Hoigard* (1926); junk-dealer licensing was upheld in *Adelman* (1927); no fortune-telling provision was found. Most positions are `strongly-inferred` for 1927 (text in Moss, no amendment found). |
| EQT-051 | [Police records](police-records/README.md) | The department's 1920s annual reports were not found online (UQ-186). The Council *Journal* vols. 103–108 substituted: the 1927 appropriation (total $15,890,869; patrolmen a lump sum of $11,460,000; policewomen "not to exceed 30"); squad cars (seven-passenger Cadillac touring cars with siren, spotlights, gong and gun rack); motor patrol wagons; station teletype from 1926–27; 114 motorcycles with sidecars (November–December 1927); five Thompson submachine guns bought in November 1927 at $175 each; police radio only from 1929; no crime laboratory before summer 1929. |
| EQT-052 | [Race and access](race-and-access/README.md) | Illinois law forbade discrimination in public accommodation (Civil Rights Act of 1885, amended 1903 and 1911), and practice evaded it. City transit was open; some intercity motor coaches seated Black passengers at the rear or refused them tickets (*Defender*, November 1927). Credit and housing were where race bit hardest. Black Chicago's own banks, insurers, hospital, beauty schools and musicians' local are recorded alongside the exclusions. Citizenship, not race, was the legal line for some goods and papers (firearm sales to aliens; the Chinese certificate of residence). |
| EQT-053 | Missing wages ([historical-economics.md](historical-economics.md) §2.11) | Wage evidence for professors, reporters, Great Lakes seamen, hotel staff, private detectives, guides, musicians, domestic servants, engineers and draftsmen. For most there is no Chicago figure for 1927; each row is labelled direct, comparator, substitute or charge. |
| EQT-054 | Profiles CP-021 to CP-024 | A Black jazz or dance-band musician (context for RC-03, no canon change), an electrical or industrial engineer, a draftsman or drafter, and a live-in domestic servant. All `weakly-inferred`. |

**Integration (EQT-055).** 112 proposals: 92 applied, 17 applied in a weaker form (lower confidence, `inferred` instead of `documented`, or prose instead of a relationship) and 3 rejected (no source read, or a relationship type that overstated the evidence). The registry gained 17 equipment records, 32 sources, 10 price observations, 10 availability observations and 13 relationships; 54 records, 11 sources and 7 profiles were changed. No records were merged. New records include the police squad car EQ-TRN-0054, patrol wagon EQ-TRN-0055 and teletype EQ-COM-0074; the city purchase permit EQ-SEC-0055 and dealer licence EQ-SEC-0056; the city vehicle tag EQ-TRN-0053; the intercity motor-stage ticket EQ-TRN-0056; bank accounts at Black-owned banks EQ-PER-0060 and the remittance draft to Mexico EQ-PER-0061; Black-owned life insurance EQ-PER-0059; the pawn ticket EQ-PER-0058; the Chinese certificate of residence EQ-COM-0075.

**Review EQT-056 and its resolution.** An independent reviewer checked 59 claims against the sources themselves (48 confirmed, 7 partly, 1 stale, 3 wrong, plus a row of sources that could not be reached). No critical findings; 3 major and 11 minor. Every wrong verdict was an interpretation or a statement in a synthesis file, not a misquoted source. The major findings were: this summary and the dependency guide were stale and partly contradicted by EQB-006 (R3-01, fixed by this refresh); the game-design report misstated Chicago knife law (R3-02, fixed); and the municipal dossier had called the s. 1255 definition illegible and concluded that knives needed no dealer licence (R3-03, fixed: the definition names bowie knives and dirks). The minor fixes reclassified four entries by the availability methodology (AV-TRN-0017 and AV-CLO-0006 to `commercially-available`; EQ-PER-0060 and EQ-PER-0061 from `institutional` to `commercially-available`), raised EQ-CLO-0040's Chicago availability to `documented`, recorded the conflict over the Douglass National Bank's closing date (now UQ-216), and corrected locators and a mislabelled salary table ([reviews/EQT-056-review.md](reviews/EQT-056-review.md) §6).

**Character profiles CP-021 to CP-024.** The musician profile fills the RC-03 gap of the first summary as context only: Local 208, the separate Black musicians' local, had about 325 members and the same scale as the white local about 1920 (SRC-DOM-005 p. 418), but no 1920s Local 208 scale was found (UQ-203). The engineer and draftsman profiles rest on city salaries (junior engineers $2,820 to $3,480, draftsmen $2,040 to $3,480 a year, appropriated 1927, SRC-ECO-007) and a national 1929 median; the servant profile on a 1930 Chicago survey (SRC-CHP-004). They are `weakly-inferred`, consistent with the canon of the recurring cast (review EQT-056 §1).

## 2. Method and evidence quality

**Method.** Each claim records what the source shows, where and when, and how sure the researcher is, on a fixed confidence scale ([research-methodology.md](research-methodology.md)). Existence is kept apart from availability: a record states separately whether the object existed, whether a Chicagoan could get it, and how common it was ([availability-methodology.md](availability-methodology.md)). Prices stay in 1927 dollars and are compared with documented wages, not with inflation calculators.

**Confidence of the 677 equipment records** ([registry-summary.md](registry/registry-summary.md)):

| Confidence | Records | Share |
|---|---:|---:|
| directly-documented | 297 | 44% |
| independently-corroborated | 193 | 29% |
| strongly-inferred | 112 | 17% |
| weakly-inferred | 52 | 8% |
| unverified | 22 | 3% |
| contradicted | 1 | under 1% |

Shares are rounded and sum to 101%.

Other measures from the registry files:

- **Chicago availability:** 214 `documented`, 369 `inferred`, 67 `unknown`, 27 `not-available` (all 677 records). Most Chicago availability is an inference from national evidence.
- **Availability classification of the 677 records:** 184 `common`, 151 `commercially-available`, 98 `specialist`, 64 `institutional`, 35 `uncommon`, 32 `unverified`, 30 `restricted`, 22 `ubiquitous`, 20 `rare`, 20 `anachronistic`, 13 `obsolete-but-surviving`, 4 `experimental`, 4 `antique-or-collectible`.
- **Availability observations (159):** 33 `common`, 29 `institutional`, 29 `commercially-available`, 18 `uncommon`, 16 `restricted`, 15 `specialist`, 6 `rare`, 5 `unverified`, 3 `ubiquitous`, 3 `obsolete-but-surviving`, 2 `anachronistic`. These counts follow the EQT-056 reclassifications. The schema has no value for "lawfully open, denied in practice"; where that is what a source shows, the observation note says so (AV-TRN-0016, AV-TRN-0017).
- **Source access (486 sources):** 86 read in full, 102 by specific pages, 250 as excerpts or OCR text, 33 from search results only and 15 from catalogue records only.
- **Prices:** 587 of 590 observations are documented prices; 539 are `directly-documented`.
- **Character profiles:** 21 `weakly-inferred`, 3 `strongly-inferred` (patrolman, factory worker, railway employee).

**What the three independent reviews found.** A reviewer who had written none of the work re-fetched cited sources and checked them.

- **EQT-040** (priority 1 workstreams): 37 spot checks. 28 confirmed, 6 partly confirmed, 1 contradicted, 2 could not be accessed. No critical findings; 4 major, 15 minor, 5 observations. "No individual price or statistic was found to be misreported."
- **EQT-041** (priority 2 workstreams): 40 spot checks. 26 confirmed, 7 partly confirmed, 1 where the quotation was right but a ranking drawn from it was not, 2 not confirmed as worded, 3 could not be accessed, 1 not applicable. No critical findings; 3 major, 12 minor, 5 observations.
- **EQT-056** (EQB-004 synthesis and EQB-006): 59 checks. 48 confirmed, 7 partly, 1 stale, 3 wrong. No critical findings; 3 major, 11 minor. All are now resolved (section 1.1).

**What they fixed.** The first two reviews found the same two systemic errors, and both were fixed:

1. **The Montgomery Ward catalogues read are Baltimore house editions, not Chicago editions** (R1-01, R2-01). Every Ward source now says so. Records whose Chicago availability rested only on mail order were lowered from `documented` to `inferred`, including records the reviews had not listed (20 more in the priority 2 pass alone). Some `ubiquitous` ratings based on catalogue pages were lowered to `common`.
2. **Workstreams compared prices with different wages**, several with one teamsters' local's $37.50–$46 scale or an unsourced $40 week (R1-03, R2-02). All now use the reference rates in [historical-economics.md](historical-economics.md) §4.1.

The reviews also found a missing 1914 Chicago ordinance covering bowie knives and dirks (R2-03, added, and since shown by EQB-006 to have been carried into the 1922 code), a misdated submachine-gun price (R2-05), a misread expedition figure (R2-04) and an unsupported claim that Sears and Ward ran Chicago stores (R1-06). Eight duplicate records were merged, and conflicts over carry permits and driver licensing were reconciled ([research-log.md](research-log.md)). EQT-056's fixes are listed in section 1.1.

**Known weaknesses that remain.**

- **Ward editions.** Whether the Chicago-house 1927 Ward catalogue had the same list prices is unverified. No 1927 Sears catalogue was read (UQ-014).
- **Mail-order inference.** 369 records rest on `inferred` Chicago availability. A national catalogue shows something could be ordered, not that Chicagoans owned it.
- **Inaccessible sources.** HathiTrust and Google Books are blocked from this environment, so the printed 1922 *Chicago Municipal Code* has not been seen (its text is known through Moss), nor have several wage sources (historical-economics.md §2.11.11). The Chicago Police annual reports for the 1920s were not found online at all. Library of Congress newspaper pages are reachable by another route: `chroniclingamerica.loc.gov` returns a redirect, but `loc.gov` item JSON and `tile.loc.gov` ALTO text work, and the *Chicago Whip* of 1927 was read that way by EQT-052 and rechecked by review EQT-056. Claims resting on Library of Congress pages that the earlier reviews could not reach are therefore unconfirmed, not wrong, and can now be rechecked: a Black-owned clothing chain's advertisement (EQ-CLO-0046), a fur fashion show and the electric refrigerator's 1927 arrival (EQ-DOM-0018). The folding wheelchair (EQ-MED-0028) and the iron lung (EQ-MED-0036) rest on web pages the review could not reach.
- **OCR digits.** Most text was read as OCR. Digits not checked against page images are flagged in the price notes. The 1922 penalty for concealed carry is read in Moss as "shall be fined $200 for each offense"; a lost "not exceeding" cannot be ruled out until the code page is seen (R3-04).
- **Absence as evidence.** Several EQB-006 answers rest on not finding something in the sources searched: no city licence for private drivers, no city carry permit, no fortune-telling provision, no amendment of the weapons sections to 1928. They are held at `strongly-inferred` or `weakly-inferred` accordingly.
- **Record-level review.** The reviews were spot checks. All 677 records still carry `reviewStatus: unreviewed`, and the shared registers have had no independent review.
- **Thin areas.** Many wages are comparators from other places or years, not 1927 Chicago figures (historical-economics.md §2.11). 224 active records have no relationships yet.

## 3. Twelve findings that matter most for 1927 Chicago

1. **Chicago moved by transit, not by car.** In a survey of 96,082 downtown patrons, 33.8% came by the L, 26.2% by street car, 19.5% by suburban train, 11.4% by motor coach and 8.0% by car. In 1924, 3% of regularly employed laborers' families had a car, against 78.2% of North Central farm families in 1922–24. Ford's new low-priced model appears only from December 1927. ([transportation/README.md](transportation/README.md) §2; EQ-TRN-0022 to -0026; [character-profiles/README.md](character-profiles/README.md) §3; ANA-048)
2. **Most equipment was access, not possession.** Breathing apparatus sat in rescue stations, X-rays in hospitals, fingerprint files in bureaus, the signal system with the city, and machines with employers. Tradesmen owned their hand tools; railroad men bought watches to a company standard; patrolmen were issued star and club. Draftsmen and engineers owned cheap instruments while the employer owned the drafting room and test sets. Ownership, more than the object, marked class. ([occupational-equipment/README.md](occupational-equipment/README.md) §2; [character-profiles/README.md](character-profiles/README.md) §3; [protective-equipment/README.md](protective-equipment/README.md) §2)
3. **Weapons law turned on concealability, at two levels: city and state.**
   - Every law read targeted arms "of a size which may be concealed upon the person".
   - **City.** Chicago's 1914 weapons ordinance was carried into the 1922 code as ss. 1255–1264: dealers needed a $100 licence from the Mayor and reported every sale to the police, and a buyer needed a $2 purchase permit from the superintendent of police, refused to anyone convicted of a crime and to minors (EQ-SEC-0055, EQ-SEC-0056, EQ-ARM-0001; in force in 1927 `strongly-inferred`). Section 1248 barred concealed carry of any pistol, revolver, knife, razor, dagger, dirk or bowie knife outright, with no intent element, and s. 1253 fined each offence $200 (as read in Moss).
   - **Knives.** In Chicago, carrying any knife, razor, dagger, dirk or bowie knife concealed was an ordinance offence in itself, and the s. 1255 dealer licence and s. 1260 purchase permit covered bowie knives and dirks as well as pistols. The 1925 Illinois act applies on top: statewide, a knife, dagger, dirk, razor or stiletto was an offence when carried or possessed "with intent to use the same unlawfully against another", and blackjacks, knuckles and sand-clubs were offences to possess at all. Whether ordinary sheath or pocket knives were weapons "of like character" under s. 1255 is open (UQ-001; weakly-inferred to fall outside it). ([game-design-implications/README.md](game-design-implications/README.md) §3.7; EQ-EDG-0001, -0022 to -0024, -0033)
   - **State.** The 1925 Illinois act registered sales, barred sales to aliens and minors, and banned concealed carrying except by officers and certain employments.
   - **Federal.** The act of 8 February 1927 made concealable firearms unmailable from about 9 May 1927.
   - The big mail-order houses did not sell handguns to the public. ([firearms/README.md](firearms/README.md) §2; [municipal-code-1922/README.md](municipal-code-1922/README.md) §2; ANA-019; MIS-029)
4. **Carrying was illegal and common; the submachine gun was real but rare.** Chicago's municipal court heard 1,358 carrying prosecutions in 1926 and 1,710 in 1927. Cook County recorded 74 gang killings in 1926 and 56 in 1927. Machine guns entered gang warfare only a few months before April 1926. Police and detectives are associated with .38 revolvers and .32 automatics, not .45s. On 2 November 1927 the City Council ordered five Thompsons for the police at $175 each; no earlier Council order was found (PR-ARM-0028). (EQ-ARM-0002, EQ-ARM-0028; MIS-031, MIS-032; [police-records/README.md](police-records/README.md) §3.4)
5. **Licences depended on who you were and what you did.**
   - **Drivers.** An unpaid private motorist needed no licence: Illinois had no general driver's licence until 1939 (EQ-TRN-0051), and no Chicago licence for private drivers was found in the 1922 code sections read, the 1919–28 Council journals or the cases (EQ-COM-0072, `weakly-inferred`, because it rests on absence). A paid chauffeur needed the state chauffeur's licence ($5, $3 to renew, photograph, examination) and wore a metal badge (EQ-OCC-0043, `strongly-inferred` from the 1919 text). A cab or other for-hire driver also needed the city's "Public Motor Operator's license" ($3 in 1926; minimum age 18 from December 1925) (EQ-TRN-0052, `independently-corroborated`). Cars carried the state plate and a Chicago city tag (EQ-TRN-0053, `weakly-inferred`; the tag's form and fee were not read).
   - **Detectives.** Illinois had no state licence for private detectives until 1937. Chicago's 1915 agency ordinance was held void, but the city ordinance of 10 March 1920 licensed private detectives ($25) and agencies ($125, or $250 with more than six operatives), with bonds of $500 or $1,000, US citizenship and three years' experience; amended on 31 March 1926 to add a strike-duty reporting rule, it was in force in 1927. Uniformed guard firms fell outside it, and cards and badges were agency-issued (EQ-SEC-0036, `independently-corroborated`).
   - **Carrying.** The 1919 concealed-carry licence was repealed in 1925; whether any permit existed in 1927 is contested (EQ-SEC-0037, the registry's one `contradicted` record; UQ-002). No city carry permit was found; the city permit was a purchase permit.
   - **Police dress.** Wearing anything resembling the police star, or the police uniform, in public was an ordinance offence (s. 3118; EQ-SEC-0035).
6. **Communication was manual, wired and slow by modern standards.**
   - Most calls, emergencies included, went through an operator. Dial service did not cover the city until 1960, and there was no 911.
   - Ambulances were called through the operator. Police patrol wagons, hospital ambulances and private operators carried the injured; the police department had an ambulance division of a chief surgeon and 18 police surgeons in 1927. Chicago reportedly had no fire department ambulances until 1928, but that date rests on one secondary blog and needs corroboration (EQ-MED-0025; ANA-066).
   - The telegram was the urgent written message: about 222 million in 1927. Police stations were linked to headquarters by teletype from 1926–27 (EQ-COM-0074), but nothing reached a car or a patrolman once he had left; police radio came in 1929 (EQ-COM-0034, EQ-OCC-0045).
   - Radio was booming but ran on heavy batteries. Plug-in operation needed add-on eliminators on 105–120 V, 60-cycle AC.
   - The Radio Act of 1927 reallocated every station on 15 June 1927.
   - ([communications/README.md](communications/README.md); EQ-COM-0002, -0003, -0016, -0020, -0024; ANA-040, ANA-067)
7. **Forensics was thin, distant and slow.** Illinois had no state identification bureau; fingerprint cards went by mail to the federal Division of Identification. Prisons still took Bertillon measurements. The Chicago police Identification Division had five appropriated posts in 1927. The coroner's chemist was the one fully competent scientific officer, and Chicago's crime laboratory dates from the summer of 1929. (EQ-SEC-0024 to -0034; [police-records/README.md](police-records/README.md) §3.7–3.8; ANA-032, ANA-037)
8. **Working-class homes were less equipped than films suggest.** Houghteling's 1924 survey of 467 laborers' families found 70.7% with electric light, 86.7% heated by stoves and 42.5% with bathrooms. 19.7% of laborers' families had a telephone in 1924. Radios, phonographs, washers and iceboxes came on easy payments 11 to 13% above cash. (EQ-DOM-0001, -0005, -0024; [domestic-and-institutional/README.md](domestic-and-institutional/README.md); [character-profiles/README.md](character-profiles/README.md) §3; MIS-085 to MIS-087)
9. **A price only means something against a named wage, and wages split by gender and race.**
   - Reference rates: NICB unskilled men $24.13 a week (49 cents an hour); Illinois male factory average $31.12; carpenters' scale $1.50 an hour. At the unskilled rate, a $22.65 Ward bed outfit was 46 hours' work.
   - Illinois women in manufacturing averaged 57.3% of men's earnings.
   - Half of Black laborers in Houghteling's survey earned under $1,200 a year, against 19.5% of white laborers. In a 1930 Chicago survey, full-time domestic servants' median wage was about $19.50 a week for white women and about $17 for Black women (SRC-CHP-004, later).
   - For many occupations only comparators exist: national professors' average $3,798 (1926–27), reporters' union scales in other cities, the Great Lakes scale of 1934–35 (historical-economics.md §2.11).
   - ([historical-economics.md](historical-economics.md) §2.6, §2.10, §2.11, §4.2; SRC-PER-007, SRC-ECO-009)
10. **Protective equipment protected less than its marketing claimed, and was often not worn.** Bureau of Mines tests found industrial dust respirators removed 5–33% of tobacco smoke. The war-surplus gas mask gave no protection against carbon monoxide; a Chicago fireman wearing one was overcome. Body armor in 1927 Chicago is mostly legend on the evidence found; the 1927 and 1928 police budgets have no armour line. Hard hats were not yet a Chicago sight. (EQ-PRO-0017, -0019, -0001, -0009, -0033; MIS-047, MIS-050; ANA-007)
11. **Discrimination in 1927 Chicago was practice against the law, and Black Chicago had its own institutions.** The Illinois Civil Rights Act forbade discrimination in public accommodation, with damages of $25 to $500; managers evaded it by delay, refusal, overcharging and screened tables, and civil suits sometimes won $100 to $300 (SRC-DOM-005, 1919–21 evidence carried to 1927 as inference). Street cars and the L were open; some intercity motor coaches seated Black passengers at the rear or refused them tickets (EQ-TRN-0056; MIS-139; ANA-096). Most large lenders would not lend on Black-owned or occupied property. The Binga State Bank and the Douglass National Bank, Black-owned insurers, Provident Hospital, Poro College's Chicago branch and the musicians' Local 208 operated in 1927 (EQ-PER-0059, EQ-PER-0060, EQ-OCC-0041, EQ-OCC-0048; MIS-142; ANA-092). For some goods and papers the legal line was citizenship, not race: handgun sales to aliens were barred, and Chinese laborers carried a certificate of residence (EQ-COM-0075). ([race-and-access/README.md](race-and-access/README.md) §2)
12. **The 1927 police were motorised but not radio-dispatched.** In 1926 the department had 207 Fords and 33 Cadillacs, the Cadillacs "fully equipped with shotguns, tear gas bombs"; on 25 May 1927 the Council authorised 20 more seven-passenger Cadillac touring cars at $3,974.50 for squad work, each with siren, spotlights, gong and gun rack (EQ-TRN-0054). Motor patrol wagons were summoned through the call-box system (EQ-TRN-0055; REL-TRN-0037, `strongly-inferred` for 1927). Use "Superintendent of Police" for 1927 scenes; the title became "Commissioner" in January 1928. About 30 policewomen served; Black officers served, in numbers not found (UQ-188). ([police-records/README.md](police-records/README.md) §2–§7)

Quick anachronism checks for writers and artists: paper money was the large size until July 1929 (EQ-PER-0001); no flashbulbs (EQ-COM-0057); no ballpoint pens (EQ-PER-0049); no hard hats on building sites; no zips on most garments (ANA-001); no police radio cars before 1929 (EQ-OCC-0045); no racial seating signs on Chicago street cars or the L (ANA-096); the Binga bank open, not failed (ANA-092). The full list is in the [anachronism register](anachronism-register.md).

## 4. What this means for game design (proposals only)

The [game design implications report](game-design-implications/README.md) synthesizes thirteen workstream proposal files. **No mechanics are approved.** Its main conclusions:

- Equipment in 1927 was mostly circumstance, access and record, so most of it needs no explicit representation in play.
- The decisive question about an object is usually "may I, and who will know?", not "how well does it work?". In Chicago that question has a city answer and a state answer (finding 3); the report's §3.7 now states both, and OD-GDI-07 proposes the city line as the default for Chicago scenes (corrected after review EQT-056, R3-02).
- Paper trails (gun registers, purchase permits, telegram copies, carbons, prescription stubs, baggage checks, pawn tickets) suit long campaigns.
- No workstream proposes a numerical modifier. Every alternative uses primitives the design already has: feasibility, circumstances, conditions, information and consequences.
- Discrimination is proposed as documented setting, never a character penalty, pending OD-GDI-09 (report §3.11, retitled as a proposal after R3-13).

Where a proposal conflicted with an approved design document, the report sided with the document: depletion as a stated condition rather than a clock; weapon kind constraining effect only as the frozen 0.1 baseline already says; the *Prepared Focus* card unchanged for 0.1 tests. The report relies on the campaign-first direction as a premise until it is recorded in `design/` (OD-EQ-19).

## 5. Artwork

The 13 brief files are original written descriptions for artists and reviewers, each tied to registry records. They are research for expanding production briefs, not production briefs, and they approve no artwork ([visual-reference-briefs/README.md](visual-reference-briefs/README.md)).

**Policy issues fixed** (ART-ORIG-015 and -016 in `docs/website/original-artwork-policy.md`): real product and company names removed from descriptive text (a camera brand, a refrigerator maker, the submachine-gun make, a pack maker, a plastics trade name, the sleeping-car company); "Red Cross-type" wording removed and the medical cabinet's cross made green; three unapproved invented business names removed; the esoteric society's headquarters renamed generically; insignia excluded from trophy helmets; "hidden under an overcoat" changed to "carried". Review EQT-056 confirmed that no such wording remains in the brief files, and the index's audit now marks these items resolved (R3-12).

**Pending, with the owner:**

- Whether distinctive real-product silhouettes (the service pistol, imported pistols, the submachine gun, low-priced car types) count as marks: audit items R-1 and R-2, under OD-EQ-11 and OD-GDI-08.
- Devotional and religious objects in scenes (a storefront church, sacramental wine, household religious pictures, expedition scenes with real cultures): sign-off notes are in the briefs, and the decision is OD-EQ-06 within OD-GDI-09.
- `docs/art/in-world-names.md` has no approved names for gunmakers, cutlers, sporting-goods houses, telegraph, cab, dairy, oil or railroad companies, fraternal orders or tarot decks. Until there are some, those surfaces stay blank. The approved names still await the clearance search in queue task AEV-ART-FU-0005.
- Links to the production queue and ten candidate reference sheets are proposals only (index §6).
- EQB-006 added material that artists will meet (squad cars, patrol wagons, Black-press advertising, beauty-culture products). The race-and-access entries say they are evidence of the period, not props to reuse without context; skin-whitening products remain OD-EQ-07.

## 6. Supernatural proposals

Five proposals connect the mundane research to the existing cosmology drafts in `design/cosmology/` ([supernatural-proposals/README.md](supernatural-proposals/README.md)):

1. supernatural instruments are built on ordinary 1927 instruments;
2. interference with ordinary equipment is a measurable condition, not a curse;
3. obsolete supernatural technologies survive in mundane disguise, priced against the products that beat them;
4. materials come through ordinary supply chains;
5. component saturation works as an equipment lifecycle.

None is canon. The registry accepts `registryClass: "historical"` records only (all 677 are), and the validator rejects anything else, so no fictional or supernatural object has entered it. The file adds no magical law, no statistics, no claims about real companies, and no use of real cultures' sacred objects. Owner decisions OD-EQ-01 to -03 are open.

## 7. Owner decisions needed

[research-status.md](research-status.md) lists OD-EQ-01 to -19, and the [game design report](game-design-implications/README.md) §8 lists OD-GDI-01 to -10. Several overlap. Deduplicated, the 29 numbered questions reduce to 17 decisions. EQB-006 added no numbered decision; the items it reserved for the owner are listed after the tables. Within each group decisions are ordered by how much work they hold up.

**If only five are decided first:** OD-EQ-19, OD-GDI-01, OD-GDI-08, OD-GDI-09 (especially OD-EQ-06) and OD-EQ-01.

### Canon

| Decision | Question | Holds up |
|---|---|---|
| OD-EQ-01 | Are supernatural measuring devices built on ordinary 1927 instruments? | Supernatural proposals; nine supernatural-instrument art tasks that the brief index will not link until it is decided |
| OD-GDI-10 | Are RC-01's electrical instruments and RC-04's surveying instruments personal or employer property? | RC-01 and RC-04 props; art task AEV-ART-EQ-0003 |
| OD-EQ-09 | RC-01 Eleanor Voss: her amateur call sign, and her citizenship after marriage under the 1907 Expatriation Act. This is a reviewer lead that still needs a source. | How RC-01's station licence is shown (station licences were barred to aliens) |
| OD-EQ-08 | Does RC-02 Jack Mercer wear a wristwatch or a pocket watch? | Character bible and RC-02 art |
| OD-EQ-02 | Should instrument anomalies be the default first sign of supernatural conditions? | Investigation and adventure design |
| OD-EQ-03 | Does component saturation apply to manufactured focuses, and does it attach to a material, a preparation or a function? | Supernatural equipment markets |

### Mechanics

| Decision | Question | Holds up |
|---|---|---|
| OD-GDI-01 | Adopt, as guidance, "circumstance, information, access and record before item", with most equipment unrepresented? | The shape of the equipment chapter |
| OD-GDI-03 | Which equipment facts go on the sheet or a ledger, and which stay with the GM? | Character sheet; any equipment or ledger card art |
| OD-GDI-02 with OD-EQ-17 | How is money shown, and which one reference wage is used for labor-time prices (proposed: NICB unskilled, with the Illinois male factory average as the alternative)? | Prices in play; price products |
| OD-GDI-04 | Where does kit implied by occupation end and the *Prepared Focus* card begin? | The 0.1 card's purpose; card art AEV-ART-CARD-0014 |
| OD-GDI-07 (with OD-EQ-10, -12, -13, -15) | Use period law as setting framing. For Chicago scenes, the proposed default for knives is the city line (concealed carry of any knife, razor, dagger, dirk or bowie knife an offence in itself; a licensed dealer and police permit to buy a bowie knife, dirk or pistol), with the 1925 state intent and possession rules on top. Decide how play surfaces the alien purchase ban, contraband blunt weapons, police blackjacks by default and paid fortune-telling (EQB-006 found no city fortune-telling provision for 1922–27) | Weapons, police and occult content |
| OD-GDI-05 | May depletion and equipment effects use anything beyond conditions and feasibility (clocks, advantage)? | Survival and protective-equipment play |
| OD-GDI-06 | Confirm that weapon kind constrains effect only as 0.1 says; decide what concealed body armor does | Combat text |
| OD-EQ-04 | Is clothing a skill (dressing to pass) or background? | Clothing guidance |

### Policy and content

| Decision | Question | Holds up |
|---|---|---|
| OD-GDI-08 (with OD-EQ-11, -14) | May real product, company, fraternal-order and person names appear in rulebook and adventure text, or does the artwork swap-out extend to play materials? Approve invented gunmaker names; decide whether real fraternal orders may be named. | All published text drawn from the registry; firearms and vehicle art |
| OD-GDI-09 (with OD-EQ-05, -06, -07, -16, -18) | Confirm the content defaults: discrimination as documented setting, never a character penalty; religious objects with no mechanical function; devotional objects of living traditions in art (OD-EQ-06); period gender norms in dress; skin-whitening products; racist caricatures in period advertising. EQB-006 classified race-and-access observations by legal position only (`restricted` only where law restricted) and left their presentation to this decision | Devotional and religious art now; all social-history content, now including the race-and-access dossier |

Not yet escalated as numbered decisions, but raised in the workstream files: prescription narcotics under the Harrison Act, how press-reported violence is portrayed in published adventures, and how religious communities and sacramental wine are depicted.

### Governance

| Decision | Question | Holds up |
|---|---|---|
| OD-EQ-19 | Record the campaign-first direction (long-running campaigns, not one-shots) in a `design/` document so research can cite it | Three game-design files cite only "owner direction"; the report uses it as a premise |

### Items EQB-006 reserved for the owner (not numbered)

From the integration log's owner-reserved list and review EQT-056:

- **Recurring-cast context notes.** The race-and-access dossier (§13) gives setting context for RC-03, RC-04 and RC-05 without adding biography, birthplace or citizenship; whether and how writers use it is the owner's. The occupational-equipment line that had RC-03 in Local 208 now states setting context only, because the character bible assigns RC-03 no union (coordinator correction, research-log).
- **Police dossier implications** ([police-records/README.md](police-records/README.md) §10): motorised but not radio-dispatched police, departmental Thompsons only from November 1927, the 1928 change of title, few policewomen, Black officers without invented numbers. These are proposals for the owner, not registry changes.
- **Schema question for the `Aevor.Equipment` owner** (R3-06): the availability vocabulary has no value for "lawfully open, denied in practice". AV-TRN-0017 uses `commercially-available` with an explanatory note, and AV-TRN-0016 stays `unverified`, until a value or qualifier is decided.
- **OD-EQ-15** now has evidence to decide on: no city fortune-telling provision or enabling power was found for 1918–28.

## 8. Research gaps and recommended next batches

### 8.1 What EQB-006 filled, and what it left

| Gap in the first summary | Outcome of EQB-006 | Still open |
|---|---|---|
| 1. Municipal Code of Chicago, 1922 | Filled in substance from Moss and the Council journals (EQT-050): weapons sections in force (strongly-inferred), driver licensing by kind of driver, the detective-agency ordinance of 1920 and 1926, pawnbrokers, police uniform and star, speed limits | The printed 1922 code, unseen because HathiTrust and Google Books are blocked from this environment (UQ-183, UQ-185); whether ordinary sheath knives and blackjacks fell under s. 1255 (UQ-001); the s. 1253 penalty wording (R3-04); fortune-telling (UQ-148) |
| 2. Chicago Police Department annual reports, 1926–1928 | Not found online; the Council journals substituted (EQT-051): strength and pay, vehicles, Thompsons, teletype, identification staff | The police annual reports themselves (UQ-186); who paid for uniforms and revolvers (UQ-004, open and narrowed); the star and detectives' identification (UQ-006); blackjacks (UQ-045); the end of Bertillon (UQ-143); purchase permits issued (UQ-184); sworn strength (UQ-187); Black officers (UQ-188) |
| 3. Laws of Illinois, 1923–1927 | Not attempted in EQB-006 | The 1925 act's full text and carry exemptions (UQ-002); machine-gun law (UQ-033); edged-weapon law (UQ-042); amendments of the Civil Rights Act after 1911 (UQ-192) |
| 4. Race and access | Filled in large part (EQT-052): law and evasion, transport, retail, credit and insurance, institutions, papers, policing | Loop hotels in 1927 (UQ-190); taxicab refusals (UQ-191); charge accounts by race (UQ-193); Chinese Chicago (UQ-195); barriers for minority and women physicians (UQ-115, needed before RC-05 scenes); Black women's wages (UQ-018); the Douglass National Bank's closing date (UQ-216) |
| 5. Missing wage sources | Filled with labelled comparators and substitutes (EQT-053) | The Lake Carriers' Association wage cards of 1923–28 (UQ-201); Local 208 and Local 10 scales (UQ-203); Chicago reporters' salaries (UQ-202); hotel wages by grade (UQ-204); detective operatives' pay (UQ-205); private-sector engineers and draftsmen (UQ-215) |
| 6. Musician profile for RC-03 | Filled as context (CP-021), with engineer, drafter and servant profiles (CP-022 to CP-024) | Band instruments have no registry record (UQ-212); women in drafting rooms (UQ-214) |
| 7. Catalogues read from page images | Not attempted | A 1927 Sears catalogue and a Chicago-house or fall 1927 Ward catalogue (UQ-014) |
| 8. Utilities | Not attempted | Household electricity by district and current (UQ-010); Illinois Bell tariffs (UQ-088); utility service in the Black districts (UQ-197) |
| 9. Chicago newspapers, 1927 | Partly opened: the *Whip* and *Defender* pages were read through `loc.gov` item JSON and `tile.loc.gov` ALTO (EQT-052) | Recheck the claims that the earlier reviews could not reach (EQ-CLO-0046, EQ-DOM-0018); Loop charge-account terms; local prices |

### 8.2 Recommended next batches

| Batch | What it would settle | Lead |
|---|---|---|
| 1. Library of Congress newspaper recheck | The claims that rest on Library of Congress pages the earlier reviews could not reach (EQ-CLO-0046, EQ-DOM-0018); 1927 hotel and restaurant cases (UQ-190); taxicab refusals (UQ-191); the Illinois Commerce Commission's response to the bus complaint (UQ-196) | `loc.gov` item JSON and `tile.loc.gov` ALTO for the *Chicago Whip* and other digitized Chicago papers; the route EQT-052 used |
| 2. Laws of Illinois, 1923–1927 | Carry permits after 1925 (UQ-002, priority 1 and contested); machine-gun law (UQ-033); edged-weapon amendments (UQ-042); Civil Rights Act amendments (UQ-192) | Session laws (the 1925 volume was not found on archive.org); Illinois appellate reports |
| 3. Library or archive requests for blocked sources | The printed 1922 code and its chapter list (UQ-183, UQ-185, the s. 1253 wording); the Chicago Police annual reports (UQ-186), which would also answer UQ-004, UQ-184 and UQ-187 | HathiTrust and Google Books are blocked from this environment: a library request, another digitization, or work from an environment that can reach them; Municipal Reference Library |
| 4. Wage records | Lake Carriers' wage cards (UQ-201); Local 208 scales (UQ-203); reporters (UQ-202); hotel wages (UQ-204) | Lake Carriers' Association annual reports; *International Musician*; *Chicago Defender*; *Editor & Publisher*; *Hotel Monthly* |
| 5. Catalogues read from page images | A 1927 Sears catalogue and a Chicago-house or fall 1927 Ward catalogue (UQ-014); the basis of 369 inferred Chicago availabilities | archive.org, university digitizations |
| 6. Utilities | UQ-010, UQ-088, UQ-197 | Commonwealth Edison 1927 report; Illinois Commerce Commission orders |
| 7. Register review and linking | An independent review of the three shared registers, which no review has covered; linking work on the 224 isolated records | [equipment-relationships/README.md](equipment-relationships/README.md) §7 |

Smaller gaps: profiles for clergy, shopkeepers, clerks and children; firefighting protective equipment; the flashbulb introduction date; corroboration of the 1928 fire-department ambulance date (ANA-066, UQ-104); 35 profile possessions with no registry record ([character-profiles/README.md](character-profiles/README.md)).

## 9. Commercial product opportunities: an evaluation, not a recommendation

**This section evaluates. It does not recommend committing to any product.** No market data, sales figures, pricing or audience research were found in `docs/` or `design/`, and none were consulted or invented. The documents that bear on these options are `docs/website/commercial-identity-and-art-direction.md` (WEB-ID-001: position Aevor as supernatural adventure, "not exclusively horror or 1927 Chicago"), `docs/website/remaining-experience-roadmap.md` (first playable release, then world depth, then commercial infrastructure), `docs/website/visual-identity-requirements.md` (commercial publishing as a later phase), `docs/website/starter-adventure-requirements.md` (WEB-START-002, a GM reference in the starter package), `docs/website/gm-experience-requirements.md` (WEB-GM-012, a printable quick reference), `docs/website/original-artwork-policy.md` (ART-ORIG-010 rights review before commercial release) and `docs/ai-transparency-and-public-positioning.md` (never claim more human authorship, review or verification than can be substantiated).

Risks shared by every candidate:

- No game rules are approved, so any player-facing product depends on decisions in section 7.
- Record titles and dossiers use real brand, company and person names as research shorthand (OD-GDI-08).
- The research was produced by coordinated agents and spot-checked by independent reviewers. Under the AI transparency policy, a product must describe that accurately.
- A Chicago-only product sits uneasily with WEB-ID-001's "not exclusively 1927 Chicago".

### 9.1 Period equipment sourcebook (1927 Chicago and the Great Lakes)

- **Assets:** 13 workstream dossiers, three gap-research dossiers and the economics files, 677 records, 97 anachronisms, 146 misconceptions, the dependency guide.
- **Gaps:** carry permits after 1925 are contested (UQ-002); the printed 1922 code is unseen and several city positions rest on absence; 369 Chicago-availability inferences; Baltimore Ward editions; no record-level review and no review of the registers.
- **Depends on:** OD-GDI-01 and -03 (how equipment appears in play), OD-GDI-07, -08 and -09, the artwork policy for illustrations, and a rights review (ART-ORIG-010).
- **Risks:** presenting inference as fact; weapons and crime content must stay within the methodology's §7 limits; the race-and-access material needs the OD-GDI-09 defaults and its source attributions kept; the setting focus (WEB-ID-001).

### 9.2 Prices and wages reference

- **Assets:** 590 price observations (587 documented), the wage and labor-time baseline with the EQT-053 additions, the price-reading and acquisition guides, worked labor-time examples.
- **Gaps:** Black women's wages (UQ-018); many occupational wages are comparators (UQ-201 to UQ-205, UQ-215); the Chicago-house Ward and 1927 Sears catalogues; telephone tariffs; Loop credit terms.
- **Depends on:** OD-EQ-17 (reference wage) and OD-GDI-02 (how money is shown).
- **Risks:** OCR digits; national prices read as Chicago prices; comparators read as 1927 Chicago wages; readers converting to modern dollars, which the program avoids; MIS-022 and MIS-025 show how easily prices and scales are misread.

### 9.3 Character possession kits

- **Assets:** 24 profiles with wage context, signature possessions, absences and variations; 769 linked possessions.
- **Gaps:** 21 of 24 are `weakly-inferred`; wages for many roles are comparators; no clergy, shopkeeper, clerk or child profile.
- **Depends on:** OD-GDI-03 and -04 (sheet and *Prepared Focus*), OD-EQ-04, and the recurring-cast decisions OD-EQ-08, OD-EQ-09 and OD-GDI-10.
- **Risks:** profiles read as canon or as character sheets (they are neither); barriers of race, gender and citizenship must stay sourced and must not become penalties.

### 9.4 Art reference packs

- **Assets:** 13 brief files, the visual anachronism checklist, recurring-cast prop notes, and ten candidate reference sheets proposed in the brief index.
- **Gaps:** firefighting gear and police tunics not researched; the 1927 squad car and patrol wagon are documented in the registry but have no brief yet; no approved in-world names for many trades.
- **Depends on:** ART-ORIG-002 (text-only briefs: archival photographs and catalogue pages cannot be included), ART-ORIG-015 and -016, OD-EQ-06, OD-EQ-11 with OD-GDI-08, and the AEV-ART-FU-0005 clearance search.
- **Risks:** the briefs are internal research aids. A saleable pack would need approved original artwork, which needs the full provenance and review process. Product silhouettes may count as marks (audit R-1, R-2).

### 9.5 GM anachronism and misconception guide

- **Assets:** 97 anachronism entries with period alternatives, 146 misconceptions with evidence and confidence, the 16 priority 1 unresolved questions as "do not depend on this" warnings.
- **Gaps:** some dates are leads only (the flashbulb, the 1928 fire-department ambulance); six misconceptions are marked `unverified` throughout, one of them (MIS-100) not researched; the registers have not been independently reviewed.
- **Depends on:** OD-GDI-08 (entries name real products and organizations) and, for the race-and-access entries, OD-GDI-09; otherwise the fewest dependencies of the five.
- **Risks:** low. Weapons-law entries must stay descriptive. The content may fit the free starter package's GM reference (WEB-START-002) or the website's GM quick reference (WEB-GM-012) better than a paid product. That is a positioning question for the owner, not a finding.
