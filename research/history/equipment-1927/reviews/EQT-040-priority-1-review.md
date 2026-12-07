# EQT-040: independent evidence and quality review, priority 1 workstreams (batch EQB-002)

Status: review, 2026-12-04. Reviewer: independent evidence reviewer. I did not write any of the research reviewed here. This file records findings only; no workstream file was edited. The coordinator applies fixes.

Scope: `clothing`, `personal-possessions`, `protective-equipment`, `communications`, `occupational-equipment`, `security-and-investigation` and `historical-economics` (`historical-economics.md`, `historical-prices/`, `acquisition/`). For each one I read the dossier README, `register-candidates.md`, the visual-reference brief, the game-design file and the records JSON, against `research-methodology.md`, `availability-methodology.md`, `equipment-taxonomy.md` and `agent-brief.md`.

Method: I fetched each cited source myself: archive.org page images (`/page/n<leaf>`) and djvu full text, FRASER PDFs (rendered to images where the page mattered), case.law JSON, Cornell LII, earlyradiohistory.us, worldradiohistory.com and the IDFPR site. Library of Congress pages (Chronicling America, `loc.gov/resource`) returned a Cloudflare challenge or HTTP 429/500 on every attempt. Claims that rest only on LOC newspaper pages are therefore marked "could not access", not "not confirmed".

Validator (`aevor-equipment.dll validate`, run once): **14 workstream files, 0 errors, 32 warnings.** The warnings in the reviewed workstreams are W005 on SRC-COM-016, 018, 019, 020, 023, 024 and 025 (search-result sources with no URL), and W001 shared URLs: the two Ward catalogues are cited under 14 and 7 different source IDs, plus Moss, BLS 457, the Commercial and Financial Chronicle and others. There are no W002 shared-name warnings. The duplicate records listed in section 4 differ in wording, so the validator does not catch them.

## 1. Summary verdict per workstream

| Workstream | Verdict | Main reasons |
|---|---|---|
| clothing | **Sound evidence, fix before acceptance** | Ward page-image prices hold up exactly (p. 211 suits; p. 311 watches). The source geography is wrong: both Ward scans are Baltimore editions, but the records say "mail order from Chicago" (R1-01). The wage yardstick is not the program's (R1-03). The women's wage baseline is wrongly called missing (R1-04). The 1927 listing of the police raincoat was missed (R1-09). |
| personal-possessions | **Sound evidence, minor fixes** | The currency and money-in-circulation claims are exactly confirmed against FRASER. Ward page images are confirmed. It already identifies the Baltimore edition correctly. It contains an unsupported claim that Sears and Ward ran Chicago retail stores (R1-06), a labor-time arithmetic error and conflicting railroad-watch ranges (R1-05), and duplicates with clothing (section 4). |
| protective-equipment | **Strong primary core; fix the economics and availability** | Dean, Bureau of Mines TP 248 and 394, the 1927 Coal Report and Walgren are all confirmed nearly verbatim. Problems: mail-order-only items are marked Chicago `documented` (R1-02); prices are compared with an "illustrative $40" week (R1-03); 1918–19 prices sit in the same table as a 1927 wage (R1-14); and 1916 statute text is presented as 1927 law (R1-13). |
| communications | **Strong; minor fixes** | The Radio Act, the FRC report, the Statistical Abstract, Lindheimer and the Ward radio and office pages are all confirmed. Remaining issues: confidence is inflated on tertiary or search-only date claims, including flashbulbs and the ballpoint (R1-11, R1-12); four `pages-read` sources have no locator (R1-10); the radio-zone description is imprecise (R1-16); and it shares the wage-baseline drift (R1-03). |
| occupational-equipment | **Sound; fix availability and secondary-source confidence** | The C&NW watch rule, BLS 457 scales, Moss sect. 3118 and the Ward 1927 police coat are confirmed. Problems: ten records are marked Chicago `documented` on mail-order evidence alone (R1-02); the Pullman cost figures rest on Wikipedia (R1-11); its chauffeur and teamster range conflicts with ECO (R1-03); it duplicates SEC, COM and PER records (section 4). |
| security-and-investigation | **Strong primary core; fix availability, wages, locators** | The Illinois Crime Survey bank table, Schmeckebier, O'Brien (1915), the IDFPR 1937 date and Moss are all confirmed. Problems: seven Ward-only records are marked Chicago `documented` (R1-02); the check-writer page is p. 335, not p. 336 (R1-08); it uses the teamster wage yardstick (R1-03). No section 7 content was found. |
| historical-economics | **Best-sourced workstream; accept with minor fixes** | Every figure checked matched: BLS 457 teamster and bindery rows, the census fare page, the 1927 appropriation ordinance, BLS 464 coal, Bulletin 75 Table 8 and the Ward easy-payment prices. It correctly identifies the Baltimore edition. Its reference rates should become binding on the other workstreams (R1-03). It needs a few wording fixes (R1-17). |

Overall: **no critical findings; 4 major (R1-01, R1-02, R1-03, R1-06), 15 minor, 5 observations** (section 3). The research is largely honest about access. Where sources were marked `pages-read`, the figures matched the page images to the cent in every case checked. The systemic problems are in interpretation and consistency across workstreams, not in fabrication.

## 2. Source spot-check table

"Verdict" refers to the specific claim as worded in the record or dossier.

| # | Workstream | Claim (as recorded) | Record / source | What I found | Verdict |
|---|---|---|---|---|---|
| 1 | CLO | Suits $9.50 (no vest) to $15; $14.75 all-wool blue serge "compare favorably with the average $20 suit"; "Every man should have at least one blue serge suit"; moleskin work suit $8.95 for storekeepers, chauffeurs, hunters; the cheapest suits striped | EQ-CLO-0001–0003, PR-CLO-0001–0005, SRC-CLO-001 p. 211 | Page image leaf n212 (printed p. 211) shows exactly these prices and words, including "striped powder blue" on the lowest-priced suit, and the moleskin suit for "storekeepers, hunters, chauffeurs, fishermen, and tourists". | Confirmed |
| 2 | CLO | Ward Catalogues 105 and 106 are "National mail order from Chicago" | SRC-CLO-001, SRC-CLO-002; `place` on all Ward PR-CLO rows | Ward 106 OCR, cover line: "Catalogue 106 BALTIMORE Spring&Summer 1927". The freight and express table runs "from Baltimore", and goods are "Shipped from our Baltimore Store". Ward 105 cover: "Baltimore 1926-27"; "U.S. Parcel Post Rates from Baltimore"; "Ward's Baltimore Store". | Not confirmed (contradicted): both scans are Baltimore editions (R1-01) |
| 3 | CLO | "Chicago Style Police Coat" $7.85, regulation police raincoat, billy pocket, badge loops, sold to anyone | EQ-CLO-0017, PR-CLO-0034, SRC-CLO-002 p. 300 | Ward 105 OCR at the p. 300 location: "$785 Chi[cago] Style … A regulation Police Raincoat. Thousands of policemen depend on these garments … billy pocket. Badge loops in front." The same coat appears at $7.85 in spring 1927 (Ward 106 p. 237, leaf n238, page image). | Confirmed; the 1927 listing was missed (R1-09) |
| 4 | CLO | Men's strap watch $6.98–$22.98 and the headline "You'll Be Surprised at the Practical Convenience of a Strap Watch"; the page mostly pocket watches | EQ-CLO-0038, PR-CLO-0058/0059, SRC-CLO-001 p. 311 | Page image n312 confirms the headline, $6.98, $12.69, and a top of $26.56 (PER's figure). The upper half of the page is pocket watches. | Partly confirmed: CLO's upper bound is too low (R1-07) |
| 5 | CLO | Lee Averett's Saving System advertisement, Chicago Whip, 19 Nov 1927, p. 8: suits from $3.50, Hart Schaffner & Marx $10.50–$25 | EQ-CLO-0046, PR-CLO-0006–0009, SRC-CLO-004 | Every LOC endpoint returned a Cloudflare challenge or HTTP 429/500. | Could not access |
| 6 | CLO | Women's leatherette trench coat $6.95 and oilskin slicker $3.69 (p. 56) | EQ-CLO-0029, PR-CLO-0048/0049 | Ward 106 OCR: "$695 … ette Trench Coat 369 Skin Slicker". Page image not checked. | Partly confirmed (OCR) |
| 7 | PER | First small-size notes issued July 10, 1929; national bank notes from about July 15; old notes "not recalled … retired gradually" | EQ-PER-0001/0002, SRC-PER-004 | FRASER full text of the 3 June 1929 Chicago Fed letter quotes these words exactly. | Confirmed |
| 8 | PER | Money in circulation, 31 Dec 1927: about $5.0 billion; gold certificates $1.07bn; national bank notes $619m; silver certificates $400m; US notes $293m; gold coin $402m; subsidiary silver $286m; minor coin $112m; standard silver dollars $49m; Federal Reserve notes $1.76bn | EQ-PER-0001/0003, SRC-PER-006 | FRB March 1928, p. 176 table: 5,002,956; 1,073,735; 619,439; 400,269; 292,889; 402,087; 285,602; 111,771; 48,775 (thousands). FR notes of $1,763 million appear on the preceding page's table. | Confirmed |
| 9 | PER / OCC | Railroad-grade watches guaranteed "to pass all railroad inspections"; prices | EQ-PER-0017, PR-PER-0018, EQ-OCC-0030 | Page image n313 (p. 312): the guarantee covers "16-size, 21 and 23-Jewel watches"; 19-jewel five-position grades are "approved on some roads". Silverine: 19J $30.50, 21J $36.75, 23J $44.50. Yellow gold-filled 23J $51.00. White gold-filled 23J $52.75 (partly cut at the gutter). Watch repair: "Two weeks are required" (n312). | Confirmed; the workstreams quote three different ranges (R1-05) |
| 10 | PER | Illinois manufacturing 1927, men $31.27 and women $17.92 (57.3%) | SRC-PER-007 (Bulletin 152) | FRASER text layer of Table 2, Illinois series: men "… 31.39 31.27 …", women "… 17.78 17.92 …". The year alignment is inferred from the column order in OCR. | Partly confirmed |
| 11 | PER | Sears 1928–29 p. 513: Ronson lighters $4.69, Clark $3.98–$4.39 | EQ-PER-0024, PR-PER-0083 | Sears 157 OCR shows "Ronson Lighters … Delight (Regular Size) … Regular $5.00 size" and "Clark's Firefly Lighter" with $3.98 and $4.39. The Ronson digits are illegible in OCR; page image not checked. | Partly confirmed |
| 12 | PRO | Zeglin silk cloth "would not resist jacketed 45 automatic revolver bullets at 600 foot seconds … hardly 400 foot seconds"; costume "about $80"; Zeglin worked in New York and Chicago, 1897 | EQ-PRO-0002, SRC-PRO-001 pp. 289–291 | Dean (1920) djvu, pp. 290–291: the wording is verbatim. The $80 refers to the later silk costume with khaki-drill cover, not explicitly the 1897 vest. | Confirmed (see R1-14 on dating the $80) |
| 13 | PRO | Chicago fireman overcome while wearing an Army gas mask at a rag-shop fire | EQ-PRO-0019, SRC-PRO-007 pp. 3–5 | TP 248: "Chicago, rag-shop fire.—One fireman while wearing an Army gas mask was overcome by products of combustion … about 30 minutes … sent to the hospital." | Confirmed |
| 14 | PRO | Industrial dust respirators removed 5–33% of tobacco smoke and about 9–70% of silica dust | EQ-PRO-0017, SRC-PRO-006 pp. 50–52 | TP 394 summary, items 2–3: verbatim. The same paragraph reports a Fogler felt filter at 97% and a gas-mask canister with cotton filters at 63%. | Confirmed (selective; R1-15) |
| 15 | PRO | Six Illinois mine rescue stations (La Salle, Springfield, Benton, Eldorado, Du Quoin, Herrin); thirteen mines with more than 8,000 men fully trained | EQ-PRO-0022, SRC-PRO-010 | 1927 Coal Report front matter lists the six station superintendents. The division report reads: "Thirteen mines employing more than 8,000 men, have become 100%". | Confirmed |
| 16 | PRO | Occupational Disease Act 1911: employer-furnished working clothing and "adequate and approved respirators … without cost" | EQ-PRO-0030, SRC-PRO-011 pp. 361–364 | Walgren (1916), pp. 361–362: verbatim. | Confirmed as of the 1916 text; 1927 status not shown (R1-13) |
| 17 | COM | Radio Act of 23 Feb 1927; aliens barred from station licences; Chicago "in the fourth zone with Indiana and Wisconsin" | SRC-COM-004 | earlyradiohistory.us text confirms the date and the alien bar. The fourth zone is "Indiana, Illinois, Wisconsin, Minnesota, North Dakota, South Dakota, Iowa, Nebraska, Kansas, and Missouri". | Partly confirmed (R1-16) |
| 18 | COM | FRC 1927 report: 732 stations; "anarchy reigned in the ether"; new allocation 15 June 1927; listeners "obliged to scrap their old logs"; WJAZ and WGES refused | SRC-COM-005 | worldradiohistory PDF text: all phrases and figures present. | Confirmed |
| 19 | COM | 27,560 land telegraph offices, 21,449 jointly with railways, about 222 million messages (1927); US telephone density 156 per 1,000; Illinois 231 | EQ-COM-0016, EQ-COM-0002, SRC-COM-006 | Statistical Abstract 1929 OCR: "1927 … 27, 560 21,449 222, 062" (thousands of messages). Table 379 gives the US figure of 156. A value of 231 appears beside the state row with 1,685,690 telephones (plausibly Illinois), but the row label did not survive OCR. Western Union's 24,765 was not found in OCR. | Partly confirmed |
| 20 | COM | Chicago telephones 690,000 (end 1923) and 940,000 (end 1931) | EQ-COM-0002, SRC-COM-008 | The Lindheimer opinion quotes the company: "increased from 690,000 at the end of 1923 to 940,000 at the end of 1931, and was 987,000 at the peak in 1929." | Confirmed (R1-18) |
| 21 | COM | Ward Model F complete $67.50, 138 lb shipped; $29.20 bare; non-regenerative per Department of Commerce; "local newspaper or any radio call book"; dry-cell Airline 99 $41.75–$99.50; Model A complete $72.75 | EQ-COM-0020/0021, SRC-COM-001 leaf n421 | Page image n421 shows all of these figures and phrases. | Confirmed |
| 22 | COM | Rebuilt standard typewriter $51.25 cash / $58.50 easy; 45 lb; 500 letterheads and 500 envelopes $5.75; hectograph $3.87–$5.87; carbon paper 15¢ a dozen; ribbon 45¢ | EQ-COM-0036, 0038–0040, 0048 | Page image n337 (p. 336) shows all of these figures. | Confirmed |
| 23 | COM | No flashbulbs in 1927; Photo-Era 1927 "discusses only flash powder, ribbon and lamps" | EQ-COM-0057, SRC-COM-012 | The March 1927 Photo-Era OCR has no occurrence of "flash" at all. The other issues were not checked, and the source has no issue or page locator. The 1929 introduction date rests on search snippets. | Could not confirm the cited basis (R1-12). The anachronism conclusion itself is not disputed. |
| 24 | OCC | C&NW 1919 rule: watches "examined and certified by a designated inspector"; certificate renewed every three months; weekly inspection; "thirty seconds per week"; daily comparison with a standard clock | EQ-OCC-0030/0031, SRC-OCC-004 | Rules 2, 2a and 3 and the form of certificate: verbatim. | Confirmed (1919 rule book; 1927 continuity inferred) |
| 25 | OCC / ECO | Chicago union scales, May 1927: carpenters 150.0¢ / $66.00 (1926: 137.5 / $60.50); bricklayers 162.5 / $71.50; hod carriers 90.0 / $39.60; inside wiremen 156.3 / $68.75; linemen 112.5 / $49.50 | SRC-OCC-006, SRC-ECO-001 | BLS 457 text layer, Chicago rows: all match. | Confirmed |
| 26 | ECO | Teamster scales: grocery and meat market 37.0¢, $20.00, 54 h; hay and grain 2-horse 68.9¢, $40.00, 61 h; general 1-horse $31.00; milk retail routes $50.00 and commission | SRC-ECO-001 p. 153 | BLS 457 PDF p. 157 rendered at 220 dpi: exactly as stated. The same page shows packing-house dump cart $28.50 and soda drivers $30.00. | Confirmed |
| 27 | ECO | Bindery women 56.8¢ / $25.00 and 60.2¢ / $26.50 | SRC-ECO-001 p. 168 | BLS 457 text layer, Chicago bindery women rows: match. | Confirmed |
| 28 | ECO | Census of Electric Railways 1927, p. 83: Chicago surface 7¢ or 3 tickets for 20¢; elevated 10¢ or 3 for 25¢; Oak Park 10¢; Gary 8¢ or 14 tickets for $1; Hammond 8¢; Milwaukee 7¢ | SRC-ECO-008 | Page image PDF p. 90 (printed p. 83): exactly as stated. Milwaukee's reduced rate is "8 tickets for 50 cents". | Confirmed |
| 29 | ECO | Patrolmen $1,990 / $2,110 / $2,350 to 1 July and $2,140 / $2,260 / $2,500 after; policewomen on the same scale, not to exceed 30; a $2,425 line for a patrolman; matron $1,950 / $2,100 | SRC-ECO-007 | 1927 Council Proceedings OCR: verbatim, including "Policewoman, not to exceed 30" and several "$2,425.00" lines. | Confirmed |
| 30 | ECO | Chicago stove anthracite $17.00 (Jan–Mar), $16.25 (Apr–May), $16.50 (June), $16.95 (Dec); national $15.66 (Jan); bituminous $9.85 → $8.89 → $9.17 | SRC-ECO-002 Table 16 | BLS 464 text layer, 1927 monthly table: match. | Confirmed |
| 31 | ECO | NICB Q3 1927: men $29.59; unskilled $24.13, 49¢ an hour, 49.2 hours; Illinois male factory $31.12 (Aug–Oct 1927); NICB budget $1,442 (Marion, Ohio) to $1,660 (New York) | SRC-ECO-013 | Women's Bureau Bulletin 75 PDF, Tables 7–8 and text: match. In Table 7 the city names are lost from the text layer too. | Confirmed |
| 32 | ECO | Ward bed, spring and mattress outfit: $22.65 cash or $26.65 easy payment; a second at $22.95 / $26.95 | SRC-ECO-015 | Ward 106 OCR: "Ivory Enamel Bed, Spring and Mattress Cash Price Easy Payment Price $22.65 $26.65 … $22.95 $26.95". | Confirmed (OCR, as recorded) |
| 33 | SEC | 73 bank attacks in Illinois in 1924 with about $350,000 losses; bank guards from 1 April 1925; over 3,200 deputies; 15 attacks in 1927; mostly small towns | EQ-SEC-0013/0021, SRC-SEC-001 p. 342 | Illinois Crime Survey: "73 bank burglaries, robberies, and attempts … about $350,000 … over 3,200 men … equipped with sawed-off shotguns and rifles". Table 2 counts 15 attacks for 1 Jan–10 Dec 1927, "Twelve of these were in towns having less than 900 population". | Confirmed |
| 34 | SEC | Illinois whisky on prescriptions 172,242 wine gallons in FY1928; 94,958 physicians' permits; Illinois 8,761; Chicago laboratory 8,837 samples | EQ-SEC-0042 ff., SRC-SEC-009 | Schmeckebier OCR: "Illinois … 172,242.26"; "94,958"; "Illinois 8,761" (its column heading is scrambled in OCR); "Chicago … 8,837". New York (292,856) was larger than Illinois, so "among the largest" is fair. | Confirmed (8,761 attribution partly) |
| 35 | SEC | City of Chicago v. O'Brien (1915) struck down the $100 detective-agency licence; state regulation began in 1937 | EQ-SEC-0036, SRC-SEC-005, SRC-SEC-006 | case.law JSON: "The ordinance fixes the license fee at $100 per annum … the ordinance is therefore void." IDFPR: "The Department began regulating private detectives and detective agencies in 1937." | Confirmed |
| 36 | SEC / OCC | Ordinance sect. 3118: non-members wearing the uniform or "the badge or star … or any similar in appearance" fined $10–$100 | EQ-SEC-0035, EQ-OCC-0003, SRC-SEC-008 / SRC-OCC-003 | Moss (1923), p. 156: verbatim. | Confirmed |
| 37 | SEC / OCC | Todd's Protectograph check writer $6.75 and $17.50, "Guard Against Fraud" | EQ-SEC-0038 (cites p. 336), EQ-OCC-0028 (cites p. 335) | Page image n336 = printed p. 335 ("335" in the footer). Leaf n337 = p. 336 is the typewriter and stationery page. | Confirmed on p. 335; the SEC locator is wrong (R1-08) |

Totals: 37 checks, at least four per workstream. Confirmed 28 (one of them, #3, with the 1927 listing missed), partly confirmed 6, not confirmed (contradicted) 1, could not access or could not confirm the cited basis 2. No individual price or statistic was found to be misreported. The only figure-level errors are a truncated range (#4) and a wrong page number (#37).

## 3. Findings

### R1-01 (major) Both Ward catalogue scans are Baltimore house editions, but four workstreams label them Chicago

- **Records and files:** SRC-CLO-001, SRC-CLO-002 (geography "National mail order from Chicago"); SRC-COM-001 ("shipped from Chicago and regional houses"); SRC-PRO-002, SRC-PRO-003 ("Chicago (publisher)"); SRC-OCC-001 ("Chicago publisher"); SRC-SEC-007 ("mail order from Chicago"); the `place` field of every Ward price observation in clothing ("United States, mail order from Chicago", PR-CLO-0001 to 0063). Also prose in clothing/README.md §1, protective-equipment README §3, security-and-investigation README §2.1 ("from a Chicago firm"), and "Chicago-published Wards catalog" in availability bases. PER (SRC-PER-001) and ECO (SRC-ECO-015, historical-prices §3) already say "Baltimore edition". So the workstreams contradict each other.
- **Evidence:** Ward 106 djvu, cover line: "Catalogue 106 BALTIMORE _ Spring&Summer 1927". The freight table is "Table C Freight and Express Rates from Baltimore", and goods are "Shipped from our Baltimore Store". Ward 105: "Baltimore 1926-27" on the cover leaves, "Ward's Baltimore Store", "U.S. Parcel Post Rates from Baltimore".
- **Consequences:**
  - The clothing postage figure ("20 to 30 cents on a coat") is computed from Baltimore zones, not Chicago ones.
  - "Chicago firm" has been used to justify `documented` Chicago availability (R1-02).
  - Whether list prices were identical in the Chicago-house edition is unverified. It is likely but not shown, so the prices themselves are not contested.
- **Fix:** Change the geography and `place` to "National mail order (Baltimore house edition)", following historical-prices §3. Add a shared unresolved question: "Chicago-house 1927 Ward catalogue: confirm list prices match the Baltimore edition". Consolidate the 14 Ward-106 and 7 Ward-105 source IDs (W001) into one canonical source each, or make them all agree on edition.

### R1-02 (major) National mail-order evidence alone is recorded as Chicago `documented` availability

- **Records:**
  - protective-equipment: EQ-PRO-0013, 0026, 0027, 0029, 0037.
  - occupational-equipment: EQ-OCC-0011, 0012, 0013, 0014, 0019, 0021, 0024, 0027, 0028, 0029.
  - security-and-investigation: EQ-SEC-0001, 0003, 0004, 0006, 0007, 0009, 0010, 0038.
- **Evidence:** The bases read, for example, "Listed in the Chicago-published Wards catalog" (EQ-PRO-0013), "Chicago mail-order prices (SRC-OCC-001, p. 529)" (EQ-OCC-0021) and "Ward catalog No. 106 (Chicago firm, 1927)" (EQ-SEC-0001). availability-methodology.md says: "A national mail-order catalog supports `inferred`, because mail order delivered to Chicago." Clothing, PER and COM applied this rule correctly, so the registry is internally inconsistent.
- **Partial exceptions** for the coordinator to judge:
  - EQ-OCC-0011, 0013 and 0014 also cite Dietzgen's Chicago factory (SRC-OCC-008). That shows manufacture in Chicago, not retail.
  - EQ-OCC-0019 and 0024 cite Starrett's Chicago branch (SRC-OCC-002). That shows a trade outlet and could support `documented` for trade buyers.
- **Fix:** Set these records to `inferred` unless a Chicago retail or trade source is added. Say in `basis` which evidence is national.

### R1-03 (major) Workstreams measure prices against different and partly unrepresentative wages

- **Files:**
  - clothing/README.md §2: "$29.59 … $24.13 … Chicago teamsters' contract scales ran $37.50 to $46".
  - protective-equipment/README.md §5: "Chicago teamsters' contract scales of $37.50–$46 a week (SRC-PRO-031) and an illustrative $40 gross weekly wage"; every share is computed against $40.
  - communications/README.md "Prices against wages": the teamster $37.50–46 again.
  - security-and-investigation/README.md §4: "Chicago teamster contract scales … $37.50–$46 a week … about $6–$8 a day"; every comparison uses this.
  - occupational-equipment/README.md §3.9: "Chicago union chauffeurs' and teamsters' weekly scales ran from about $35 to over $48".
  - personal-possessions/README.md §2: Illinois men $31.27 (Bulletin 152, annual 1927).
  - historical-economics.md §2.6 and §4.1: Illinois men $31.12 (Bulletin 75, Aug–Oct 1927) and the reference rates (carpenter $1.50/h, hod carrier $0.90, bindery woman $0.568, NICB unskilled $0.49, senior patrolman $46.63/week).
- **Evidence:**
  - The "$37.50–$46" comes from great-lakes pass 05 S2: Hay and Grain Teamsters Local 732 only (August 1926 agreement).
  - BLS 457, p. 153 (page image checked, #26) shows the spread of Chicago teamster scales in May 1927: grocery and meat market $20.00 for 54 hours, general one-horse $31.00, packing-house dump cart $28.50, soda drivers $30.00, up to $50–$56 for milk-route men with commission.
  - The "illustrative $40" in pass 13 has no source. It sits above the documented Illinois male factory average of $31.12 (Bulletin 75, confirmed #31), and above every women's figure.
  - Comparing with $40 therefore understates cost, which is the opposite of the program's caution ("Compare prices with the wage baselines in historical-economics.md before calling something affordable").
  - PER's $31.27 and ECO's $31.12 are both genuine (checks #10 and #31) but measure different periods.
- **Fix:**
  - Make historical-economics.md §4.1 the only yardstick.
  - Replace the teamster and $40 comparisons in CLO, PRO, COM and SEC with ECO's named rates. Say which kind each is (scale, average or appropriation).
  - Where a teamster figure is wanted, cite BLS 457 and give the range ($20–$54), not the hay-and-grain row.
  - Note in PER that $31.27 is the 1927 annual average and $31.12 the August–October figure.

### R1-04 (minor) Clothing says no women's wage baseline exists, but other workstreams hold several

- **Files:** clothing/README.md §2 ("No women's wage baseline has been established, which is a serious gap"); also "silk was within almost every woman's reach" (§3) with no wage stated.
- **Evidence:**
  - ECO: bindery women $25.00–$26.50 a week (scale, confirmed #27); NICB women about 38–40¢ an hour; city janitress $1,440 a year.
  - PER: Illinois women in manufacturing $17.92 a week in 1927 (partly confirmed #10).
- **Fix:** Add a women's column to the clothing price table. At $17.92, an $8.89 silk dress is about half a week's pay, and 85¢ stockings about 5% of a week. Qualify the "reach" sentence.

### R1-05 (minor) Personal-possessions labor-time arithmetic error, and conflicting railroad-watch ranges

- **Files:** personal-possessions/README.md §2 ("Close to a week and a half: a 23-jewel railroad watch at $52.75") and §6 ("21 and 23 jewels … at $30.50–$52.75"); EQ-PER-0017 description ("$30.50–$52.75"); PR-PER-0018 ($36.75–$52.75); occupational-equipment/README.md §3.7 ("$36.75 to $51.00"); EQ-OCC-0030 ("$30.50 (19-jewel) to $44.50", silverine only).
- **Evidence:**
  - $52.75 ÷ $0.49 = 107.7 hours, which is 2.2 weeks at NICB's 49.2-hour week, not about 1.5 weeks.
  - Page image n313 (#9): $30.50 is the 19-jewel Hampden Railway, which Ward said was approved only "on some roads". The 21- and 23-jewel range is $36.75 (silverine) to $52.75 (white gold-filled Vanguard).
- **Fix:** Change "close to a week and a half" to "over two weeks". Adopt one range in all four places: "21–23 jewel, $36.75–$52.75; 19-jewel five-position from $30.50, approved on some roads".

### R1-06 (major) Unsupported claim that Sears and Ward ran Chicago retail stores in 1927

- **File:** personal-possessions/README.md §11 ("Mail order … is the best-documented channel. Both firms also ran Chicago retail stores.").
- **Evidence:**
  - No source is cited for the sentence.
  - acquisition/README.md §4 says Sears' 1925 Homan Avenue store is documented only retrospectively (WBEZ 2018).
  - The same section says "Whether Ward had any Chicago retail store in 1927 was not established; the two records found concern small Indiana towns" (Elkhart catalog record, Plymouth search result).
  - The two workstreams therefore state contradictory facts about an acquisition channel that game design relies on.
- **Fix:** Replace with "Sears probably sold over the counter at its Homan Avenue plant from 1925 (retrospective, SRC-ECO-018); no Ward Chicago store is documented for 1927."

### R1-07 (minor) Clothing understates the strap-watch price range

- **Records:** EQ-CLO-0038; clothing/README.md §3 ("$6.98 to $22.98").
- **Evidence:** Page image n312 (#4): the 15-jewel white gold-filled 25-year Elgin is $26.56, which matches PER (PR-PER-0021).
- **Fix:** Use $6.98–$26.56, or merge the records (section 4).

### R1-08 (minor) Wrong page locator for the check writer

- **Records and sources:** EQ-SEC-0038 (citation "p. 336", basis "Ward 1927 p. 336 (image checked)"); security-and-investigation/README.md §3.7 ("Ward, p. 336"); SRC-SEC-007 locator ("pp. 336, 338, 341, 524 (archive.org leaves n336, n536)").
- **Evidence:** Leaf n336 is printed p. 335; the footer reads 335 (#37). Printed p. 336 (leaf n337) is typewriters and stationery. OCC (EQ-OCC-0028) and PER README already say p. 335. The safes and the $12.45 wall vault are on the same p. 335.
- **Fix:** Correct to "p. 335 (leaf n336)". Re-check the other SEC printed and leaf pairs (338, 341). The leaf offset is not constant across the catalogue: +1 near p. 211–336 and +12 near p. 524.

### R1-09 (minor) Clothing misses the 1927 listing of the police raincoat, and the documented impersonation ordinance

- **Records:** EQ-CLO-0017 (introduction note "In the 1926-27 catalogue"; only PR-CLO-0034, dated 1926); EQ-CLO-0018; clothing/README.md §8 (impersonation ordinance listed as a lead).
- **Evidence:**
  - Ward 106, p. 237 (leaf n238, page image): "$7.85 Chicago Style Policemen's Coat … Thousands of policemen wear these garments … billy pocket. Badge loops in front." EQ-OCC-0001 already cites this page.
  - Moss p. 156, sect. 3118 (#36) fines a non-member who wears "in public the uniform adopted as the police uniform". The clothing record's "sold to anyone … matters for impersonation stories" should cite this.
- **Fix:** Add a spring-1927 price observation and a relationship to EQ-OCC-0003 or EQ-SEC-0035. Close the §8 lead by citing SRC-OCC-003 or SRC-SEC-008.

### R1-10 (minor) Sources marked `pages-read` with no `locator`

- **Sources:** SRC-COM-006, SRC-COM-007, SRC-COM-010, SRC-COM-014, SRC-SEC-019, SRC-SEC-020. SRC-ECO-008 lacks a `publicationDate`; the census volume is 1929 or 1930 and should be dated.
- **Evidence:** Methodology §5: "`pages-read`: specific pages were read. Give them in `locator`." Some COM record citations carry table and page numbers, but the source records do not.
- **Fix:** Fill in the locators, or downgrade the access level.

### R1-11 (minor) Secondary or tertiary sources carry inflated confidence on facts other workstreams reuse

- **Records:**
  - EQ-COM-0044 (ballpoint): `directly-documented` on an Encyclopedia.com summary. The same fact in EQ-PER-0049 is `strongly-inferred`, and the introduction dates disagree (1938 against 1945-10).
  - EQ-OCC-0034: `independently-corroborated`, but the Pullman porter cost figures ($33.82 against a $72.50 minimum) come only from Wikipedia (SRC-OCC-016, marked tertiary in its own basis).
  - EQ-OCC-0041: `directly-documented` from the union's own web history (SRC-OCC-017).
  - EQ-COM-0034 and EQ-OCC-0045: the 1929–1939 police-radio dates rest on a Chicago Public Library blog. EQ-OCC-0045 notes "per the department's 1929 annual report as cited by CPL"; the annual report was not read.
- **Fix:** Align ballpoint confidence across both records (`strongly-inferred` is appropriate for a reference summary). Mark the Pullman figures `weakly-inferred` with a lead to the 1926 Labor Bureau survey for the Brotherhood of Sleeping Car Porters. State that the 1966 desegregation date and the police-radio dates are secondary.

### R1-12 (minor) The flashbulb date and the cited 1927 "absence" basis are not locatable

- **Records:** EQ-COM-0057 (introduction 1929, `strongly-inferred`); communications/register-candidates.md A-row.
- **Evidence:** The 1929 date rests on search snippets (SRC-COM-023, `search-result-only`) and a UK museum record dating Sashalite to about 1930–35. SRC-COM-012 has no issue or page locator. In the March 1927 issue I checked, "flash" does not occur at all. The register-candidates row already says "sources disagree".
- **Fix:** Give the Photo-Era issues and pages that discuss flash powder. Record the 1929 date as a lead (`unverified`) until a dated 1929–30 advertisement is read. The anachronism (no flashbulbs in 1927) is not disputed.

### R1-13 (minor) Protective equipment presents 1916 statute text as the 1927 legal position

- **Records and files:** EQ-PRO-0030; protective-equipment/README.md §2 point 6 and §6; SRC-PRO-011 (Walgren 1916).
- **Evidence:** The text matches Walgren pp. 361–362 (#16). The book predates later amendments, for example to the Workmen's Compensation Act after 1916, which the dossier describes as "elective" and "amended 1915". No 1927 compilation (Cahill's or Smith-Hurd Revised Statutes) was read.
- **Fix:** Label these as "law as printed in 1916; 1927 text not checked", and add an unresolved question.

### R1-14 (minor) Protective equipment mixes dates in its wage comparison, and the Zeglin price is dated loosely

- **File:** protective-equipment/README.md §5 table.
- **Evidence:**
  - The 1918 "dollar goggle" (a wholesale-implied price) and the 1919 Hard Boiled hat are shown as shares of a 1927 $40 week. Methodology §4.1 step 5 says not to compare across years without saying so.
  - Dean's "about $80" (p. 291) is for the later silk costume with khaki cover described with the 1914–1917 Ordnance approaches, not the 1897 vest. EQ-PRO-0002 is titled "(1897 …)".
- **Fix:** Separate pre-1927 prices into their own rows with their dates stated. Date the $80 to "c. 1914–1917 (Dean 1920)".

### R1-15 (observation) Respirator findings are reported selectively

- **Record:** EQ-PRO-0017; protective-equipment/README.md §2 point 3.
- **Evidence:** TP 394's summary reports 5–33% efficiency for industrial dust respirators, but also a Fogler flat felt filter at 97% and a gas-mask canister with cotton filters at 63% (#14).
- **Fix:** Add one clause, so the record does not suggest that nothing effective existed.

### R1-16 (minor) The radio-zone description is incomplete

- **File:** communications/README.md, "Stations and regulation".
- **Evidence:** Radio Act §2: the fourth zone comprised Indiana, Illinois, Wisconsin, Minnesota, North Dakota, South Dakota, Iowa, Nebraska, Kansas and Missouri (#17). "With Indiana and Wisconsin" suggests a three-state zone and could be confused with the Commerce ninth radio district used for amateurs.
- **Fix:** List the zone, and distinguish the FRC zone from the Commerce inspection district.

### R1-17 (minor) Historical-economics wording

- **Files:** historical-prices/register-candidates.md, misconception row ("Bindery women's scales were roughly half of bookbinders'"); SRC-ECO-008 has no date (R1-10).
- **Evidence:** The documented ratios are 56.8% to 60.2% of the lowest men's rate (historical-economics.md §2.4).
- **Fix:** Say "under three-fifths of".

### R1-18 (observation) Lindheimer telephone counts: the source and the omitted peak

- **Record:** EQ-COM-0002.
- **Evidence:** The figures are the company's own statement as quoted by the Court. The same sentence gives 987,000 at the 1929 peak, which is closer to 1927 than the 1931 figure (#20).
- **Fix:** Attribute the figures to the company, and add the 1929 peak.

### R1-19 (observation) Artwork-brief naming

- **Files:** visual-reference-briefs/communications.md headings "Photostat (EQ-COM-0042)" and "Leica-type camera (EQ-COM-0054)"; visual-reference-briefs/personal-possessions.md item "Pocket Bible … Show it in a pocket or on a table".
- **Evidence:** ART-ORIG-015 bars product names in artwork. These are headings in a text brief, not visible marks. A brief is still a production input, though, and generic labels avoid drift. The pocket-Bible line depends on the file-level sign-off sentence in line 3. The rosary line (81) repeats the sign-off requirement; the Bible line does not.
- **Other checks:** No real brands, mastheads, vehicle badges or landmarks were found in the six briefs. The Tribune Tower is named only in a "never show" rule. No sacred object was used as a prop.
- **Fix:** Use "photographic copier" and "35 mm cine-film still camera". Repeat the owner sign-off on the Bible item.

### R1-20 (observation) Section 7 compliance

- **Files:** All seven workstreams' JSON and Markdown were searched for bypass, concealment, manufacture, recipe and similar terms. I also read the PRO and SEC dossiers in full.
- **Evidence:** No operational weapon, lock-bypass, safe, alarm, drug, liquor-making or hazardous-procedure content was found. Prohibition material is limited to forms, permits, quantities and penalties. Burglar's tools are recorded as a legal category only. PRO's period rule that a mask "must never be taken where a safety lamp would not burn" is framed as a historical rule, "not guidance". UL testing is described as grading "by the time and difficulty needed to defeat them", with no method.
- **Fix:** None. Keep the framing.

### R1-21 (observation) RC-01 citizenship assumption

- **File:** communications/README.md, "Amateur radio and RC-01" ("A station licence required US citizenship … which a woman born in 1901 would ordinarily have").
- **Evidence:** This is background knowledge, not a citation, and is offered as a lead only. Under the Expatriation Act of 1907, an American woman who married an alien before the Cable Act (22 September 1922) lost her citizenship. The character bible gives RC-01's birth year (1901) but not her marital history.
- **Fix:** Add a sentence noting the marriage-law exception as an owner-level canon question. No canon change is proposed.

### R1-22 (minor) A single theatre item generalised to "movie palaces"

- **Records and files:** clothing/README.md §3 ("Chicago's movie palaces staged an annual Fur Fashion Stage Show (sixth year, July 1927)"); SRC-CLO-006 (Chicago Citizen, OCR excerpt). The source's own title is "Fur Fashion Show on Chicago Theater Program".
- **Evidence:** The source concerns one theatre's programme. I could not access the page (LOC was blocked).
- **Fix:** Say "a Chicago theatre programme". Treat the sixth-year count as the source's claim.

### R1-23 (minor) Occupational equipment leaves open a question that security has answered

- **Records and files:** EQ-OCC-0007; occupational-equipment/README.md §3.2 and §6.3 ("did Illinois license private detectives in 1927"); register-candidates.
- **Evidence:** SEC documents that O'Brien (1915) voided the city licence (#35), that cities gained licensing power in 1919 (SRC-SEC-004, not checked), and that state regulation began in 1937 (IDFPR, #35). The open part is the text of the 1922 Chicago code.
- **Fix:** Cross-reference EQ-SEC-0036. Narrow the OCC question to the 1922 municipal ordinance.

### R1-24 (minor) Clothing and personal-possessions duplicate records, with conflicting classifications

- **Records:** EQ-CLO-0041 and EQ-PER-0038 (spectacles), among others (section 4).
- **Evidence:** CLO classes spectacles `unverified` / `unknown` / `unverified`; PER classes them `common` / `inferred` / `weakly-inferred` on the same negative catalogue evidence. CLO-0040 gives lipsticks at 27–89¢; PER-0035 gives 27–57¢ in metal cases (same Ward p. 134).
- **Fix:** See section 4.

## 4. Cross-workstream duplicates and overlaps

The first seven rows are the pairs named in the task. The rest were found by name-similarity matching across all fourteen workstream files and then read. "Relationship" means an existing relationship between the two records; most pairs have none.

| Pair | What overlaps | Conflicts found | Recommendation |
|---|---|---|---|
| EQ-COM-0044 / EQ-PER-0049 (ballpoint) | The same comparative record, from the same Encyclopedia.com page (W001: SRC-COM-029 / SRC-PER-011) | Confidence `directly-documented` against `strongly-inferred`; introduction date 1938 against 1945-10. No relationship. | **Merge into EQ-PER-0049** (stationery is PER under the taxonomy). Retire EQ-COM-0044 with a note and a merge log entry. Keep the COM register row pointing to PER-0049. Use introduction 1945-10, with the 1938 patent in the note, and `strongly-inferred`. |
| EQ-COM-0070 / EQ-TRN-0049 (passport) | The same object, both weakly sourced (COM: search result; TRN: collector's summary) | COM-0070 is `temporalClass: supporting` while TRN-0049 is `primary`. Passports were current documents in 1927, so `supporting` is wrong. No relationship. | **Merge into EQ-TRN-0049** (the taxonomy puts travel documents in TRN). COM keeps only a text link. Both need a primary source (Passport Act of 4 June 1920; State Department regulations). |
| EQ-COM-0034 / EQ-OCC-0045 (police radio) | The same 1929 one-way and 1939 two-way history from the same CPL blog | COM-0034 also bundles "portable two-way radio". No relationship. | **Keep EQ-OCC-0045** as the radio patrol car record. **Narrow EQ-COM-0034** to "portable two-way radio and police radio as a communications system", or merge it into OCC-0045 and add a separate comparative walkie-talkie record. Add a `related` relationship either way. |
| EQ-SEC-0038 / EQ-OCC-0028 (check writer) | The same Ward offer ($6.75, $17.50) | Page p. 336 (SEC, wrong) against p. 335 (OCC, right). SEC adds Todd history (SRC-SEC-020). SEC classes Chicago availability `documented` on mail order (R1-02). Relationship REL-SEC-0026 `compatible-with` (an odd type for a duplicate). | **Merge into EQ-SEC-0038** (document security). Carry over OCC's office-ownership note. OCC's office kit links to it. Fix the page. |
| EQ-SEC-0035 / EQ-OCC-0003 (police star) | The same object and the same Moss passages (sect. 3118, p. 254) | Classification `institutional` (SEC) against `restricted` (OCC). Locator "1922 code" against "1923 text" (Moss, 1923, printing the code). OCC adds the 1919 swearing-in issue. Relationship REL-SEC-0038 `compatible-with`. | **Merge into EQ-SEC-0035** (taxonomy SEC subcategory `credentials`). Classify `restricted` (the ordinance) with an availability observation for institutional issue, as availability-methodology prescribes. The OCC patrolman kit (EQ-OCC-0001) links to it. |
| EQ-OCC-0030 / EQ-PER-0017 (railroad watch) | The same Ward offer. OCC adds the C&NW and CM&StP rules (confirmed #24); PER says "Railroad time-service rules themselves were not read". | Three price ranges (R1-05). Chicago availability `documented` (OCC) against `inferred` (PER). Relationship REL-OCC-0033 `alternative-to`, which is the wrong type. | **Merge into EQ-OCC-0030** (the occupational standard and inspection are the defining feature). PER-0016 (pocket watch) stays as the general record, with a `related` link. If the owner wants a PER view kept, keep PER-0017 as a stub that defers to OCC-0030. |
| EQ-COM-0023 / EQ-EXP-0038 (dry cells) | Overlapping single dry cells | Different products: radio B and C batteries and No. 6-type cells (31¢), against flashlight cells (17¢ and 21¢). No relationship. | **Keep separate.** Add relationship `related` or `alternative-to`. Rename COM-0023 to "radio B and C batteries and large dry cells". |
| EQ-CLO-0038 / EQ-PER-0018 (men's strap watch) | The same Ward p. 311 headline and models | Range $22.98 against $26.56 (R1-07). Confidence `independently-corroborated` against `directly-documented`. No relationship. | **Merge into EQ-PER-0018** (timekeeping). CLO keeps an appearance note and a link. The clothing README already says pocket watches belong to PER; treat wristwatches the same way. |
| EQ-CLO-0039 / EQ-PER-0019 (women's wristwatch) | The same object (Ward p. 310) | CLO `strongly-inferred`, PER `directly-documented` with page-image prices | **Merge into EQ-PER-0019.** |
| EQ-CLO-0041 / EQ-PER-0038 (spectacles) | The same object and the same negative catalogue evidence | `unverified`/`unknown` against `common`/`inferred` (R1-24). No relationship. | **Merge into EQ-PER-0038** (the taxonomy lists eyewear in both; PER has more detail). Classification: keep `unverified` until an optician or optometry source is read. "Common" is an unsupported generalisation from the absence of evidence. |
| EQ-CLO-0040 / EQ-PER-0035 (cosmetics / compact and lipstick) | The same Ward p. 134 | Lipstick range 27–89¢ against 27–57¢ | **Keep both, with a relationship** (CLO-0040 is the cosmetics category, PER-0035 the carried object). Reconcile the price range from the page image. |
| EQ-CLO-0045 / EQ-PRO-0026 (gloves) | Leather work gloves and gauntlets | `ubiquitous`/`inferred` against `common`/`documented` (the PRO figure rests on mail order only, R1-02) | **Keep separate** under the boundary rule (ordinary gloves in CLO, protective gauntlets in PRO). Add a `related` relationship and move work gauntlets out of CLO-0045's scope. |
| EQ-COM-0015 / EQ-OCC-0040 / EQ-OCC-0002 (police and fire alarm boxes) | COM-0015 covers police and fire street boxes; OCC-0040 fire alarm boxes; OCC-0002 police signal boxes | No relationships among the three | **Keep OCC-0002 and OCC-0040** (the occupational systems). **Retire or narrow COM-0015** to "street-box telegraph as a communications network". Add `part-of` and `related` links. |
| EQ-COM-0047 / EQ-PER-0044 (pocket diary and memo books) | The same Ward p. 336 items (29¢ diary, memo book 99¢–$1.15) | `ubiquitous` against `common` | **Keep both with a relationship.** COM-0047 also covers ledgers (office). Align the classification; `common` is safer. |
| EQ-OCC-0038 / EQ-EXP-0040 (carbide cap lamp) | The same object | `specialist`/`inferred` against `commercially-available`/`documented` | **Keep EQ-EXP-0040** (portable lighting under the boundary rule). OCC-0038 becomes the miner's-kit view with a `part-of` link, or merges into it. |
| EQ-OCC-0043 / EQ-COM-0072 / EQ-TRN-0051 (driver and chauffeur licences) | Chauffeur's state licence (OCC), Chicago operator's licence (COM), Illinois state licence comparative 1939 (TRN) | No relationships | **Keep all three** (different documents). Add relationships. COM-0072 belongs to TRN under the taxonomy (`travel-documents`) and should move there. |
| EQ-PER-0048 / EQ-CER-0022 (rosary) | The same object, personal-carry view and tradition view | No relationship | **Keep both**, as the taxonomy's religious-object rule allows. Add a relationship. |
| EQ-CLO-0017 / EQ-OCC-0001 (police raincoat in the patrolman kit) | — | Linked by REL-OCC-0007 | Keep. Add the 1927 price to CLO-0017 (R1-09). |

Other cross-workstream factual conflicts are covered above: Ward edition (R1-01), wage yardsticks (R1-03), Chicago retail stores (R1-06), strap-watch and railroad-watch ranges (R1-05, R1-07), and the private-detective licence question (R1-23).

## 5. Disagreements preserved and claims not confirmed

- **Lee Averett's Saving System** (EQ-CLO-0046 and dependants, including acquisition/README.md §5 and §11): not checked, because LOC was blocked. The record says its image crop was checked. I have no reason to doubt it, but I could not confirm it, including the "Black-owned" characterisation.
- **Fur Fashion Stage Show** (SRC-CLO-006): not checked, LOC blocked (see R1-22).
- **Illinois telephone density of 231 per 1,000:** plausible from the Statistical Abstract column, but the row label was lost in OCR. Not shown to be wrong.
- **Flashbulb introduction date:** not confirmed. The absence in 1927 is accepted (R1-12).
- **Prices in the Chicago-house Ward edition** may equal the Baltimore edition's. This review does not claim they differ (R1-01).
- **The 1919 C&NW and 1917/1923 CM&StP watch rules** are confirmed as rules. Their unchanged force in 1927 remains an inference. The workstream labels it as such.

## 6. Suggested order of fixes for the coordinator

1. R1-01 and R1-02 together: correct the edition, then the Chicago `documented` classifications.
2. R1-03: one wage yardstick from historical-economics.md, applied in CLO, PRO, COM, SEC and OCC.
3. Section 4 merges: ballpoint, passport, check writer, police star, railroad watch, wristwatches, spectacles. Log each merge in `research-log.md`, as methodology §11 requires.
4. R1-05 to R1-09 factual corrections.
5. The remaining minor findings and observations.

## Resolution

Fixes applied 2026-12-04 by the priority 1 fix editor (task EQT-031, part 1). Registry files are under `registry/records/`. After the fixes, the validator reported 0 errors. The only W014 warnings left are in character-profiles.json (CP-002, CP-008, CP-011, CP-018), which refer to merged records. The coordinator is handling those.

### Findings

| Finding | Outcome | What changed | Files |
|---|---|---|---|
| R1-01 | Fixed | Every in-scope Ward 105 and 106 source now has the same title, author, date and geography: "National mail order (Baltimore house edition)". Each also has a `conflicts` note on the edition. Ward price `place` fields and availability bases now say Baltimore, national mail order. Prose fixed in clothing §1, protective §9, security §2.1 and occupational §3.4. A shared question was added: do the Chicago-house list prices match? Other workstreams' Ward copies are listed in each `conflicts` note for the priority 2 fixer. | clothing.json, personal-possessions.json, protective-equipment.json, communications.json, occupational-equipment.json, security-and-investigation.json, historical-economics.json; clothing, protective, security and occupational READMEs; historical-prices/register-candidates.md |
| R1-02 | Fixed | All listed records were set to `inferred`, and each basis now says which evidence is national. EQ-OCC-0019 stays `documented` for trade buyers, on Starrett's Chicago branch. The same rule was then applied to records the review did not list: EQ-CLO-0006, 0009, 0022, 0026, 0047 and EQ-OCC-0015, 0016, 0018, 0022, 0023, 0042. Records whose `ubiquitous` rating rested only on catalogue pages were lowered to `common`: EQ-CLO-0004, 0020, 0021, 0034, 0045, 0049, 0052; EQ-PER-0008, 0034, 0037; EQ-SEC-0003. | protective-equipment.json, occupational-equipment.json, security-and-investigation.json, clothing.json, personal-possessions.json |
| R1-03 | Fixed | historical-economics.md §4.1 is now the only yardstick. Each comparison names its occupation, the kind of figure (union scale, average or appropriation) and its source. The teamster $37.50–$46 figure and the "illustrative $40" are gone. The occupational chauffeur range is now $20.00–$54.00 (BLS 457). The personal-possessions README notes that $31.27 is the 1927 annual figure and $31.12 the August–October figure. | clothing, protective, communications, security, occupational and personal-possessions READMEs; EQ-OCC-0043; EQ-SEC-0002, 0008; PRO-031/032 limitations |
| R1-04 | Fixed | The clothing §2 table now has women's columns (bindery woman $25.00 scale; Illinois women in manufacturing $17.92) and an unskilled column (NICB $24.13). The silk sentence is qualified. | clothing/README.md |
| R1-05 | Fixed | "Close to a week and a half" now reads "over two weeks". One railroad-watch range is used everywhere: "21–23 jewel $36.75–$52.75; 19-jewel five-position from $30.50, approved on some roads". | personal-possessions/README.md, occupational-equipment/README.md §3.7, EQ-OCC-0030 |
| R1-06 | Fixed | Replaced with the review's wording: Sears probably sold over the counter at Homan Avenue from 1925 (retrospective evidence); no Ward Chicago store is documented for 1927. | personal-possessions/README.md |
| R1-07 | Fixed | The strap-watch range is now $6.98–$26.56. EQ-CLO-0038 was merged into EQ-PER-0018. | clothing.json, clothing/README.md |
| R1-08 | Fixed | The check writer is now p. 335 (leaf n336). The other security leaf/page pairs were re-checked against page images: the bond box is on p. 337 (leaf n338), the bottle capper on p. 340 (n341), the lock set on p. 524 (n536). | security-and-investigation.json (SRC-SEC-007, citations, prices), security README §3.7 and source table, security register-candidates |
| R1-09 | Fixed | Added PR-CLO-0068: $7.85, Ward 106 p. 237. Sect. 3118 is now cited (SRC-SEC-008 p. 156), and EQ-CLO-0017 has a compatible-with relationship to EQ-SEC-0035. The §8 lead is closed. | clothing.json, clothing/README.md, clothing/register-candidates.md |
| R1-10 | Fixed | Added locators to SRC-COM-006, 007, 010, 014 and SRC-SEC-019. SRC-SEC-020 was downgraded to `excerpt-read`. SRC-ECO-008 is dated 1931: its title page reads GPO, Washington, 1931. | communications.json, security-and-investigation.json, historical-economics.json, historical-economics.md |
| R1-11 | Fixed | Ballpoint: both records use `strongly-inferred` and carry both dates (see Ballpoint below). EQ-OCC-0034 is now `weakly-inferred`, with a lead to the 1926 Labor Bureau survey. EQ-OCC-0041 is now `strongly-inferred` and labelled secondary. The police-radio dates in EQ-COM-0034 and EQ-OCC-0045 and in the READMEs are now labelled secondary. | personal-possessions.json, communications.json, occupational-equipment.json; occupational and communications READMEs and register-candidates |
| R1-12 | Fixed | EQ-COM-0057: the 1929 date is now a circa lead at `weakly-inferred`. The Photo-Era locator lists the issues by month and records that the March issue has no flash material; page numbers were not recorded. README and register rows now call the date a lead. | communications.json, communications/README.md, communications/register-candidates.md |
| R1-13 | Fixed | Statute text is labelled "as printed in 1916; 1927 text not checked", and an unresolved question was added to read Cahill's or Smith-Hurd. | protective-equipment.json (EQ-PRO-0030), protective README §2 and §6, protective register-candidates |
| R1-14 | Fixed | Prices from before 1927 now sit in separate dated rows. The Zeglin $80 is dated c. 1914–1917 (Dean 1920), in PR-PRO-0001 and in README §3.1. | protective-equipment.json, protective README §3.1 and §5 |
| R1-15 | Fixed | Added the Fogler felt filter (97 per cent) and the gas-mask canister (63 per cent). | EQ-PRO-0017, protective README §2, protective register-candidates |
| R1-16 | Fixed | The README now lists all ten states of the fourth zone. It separates the Federal Radio Commission zone from the Commerce ninth inspection district. | communications/README.md |
| R1-17 | Fixed | The wording is now "under three-fifths of the lowest men's bindery rate (56.8 to 60.2 per cent)". SRC-ECO-008 is dated (see R1-10). | historical-prices/register-candidates.md |
| R1-18 | Fixed | The telephone figures are attributed to the company as quoted in Lindheimer. Added the 987,000 peak in 1929. | EQ-COM-0002, communications/README.md |
| R1-19 | Fixed | The headings now read "Photographic copier (EQ-COM-0042)" and "Compact 35 mm roll-film camera (EQ-COM-0054)", in both the brief and the game-design tables. The pocket Bible item repeats the owner sign-off. | visual-reference-briefs/communications.md, game-design-implications/communications.md, visual-reference-briefs/personal-possessions.md |
| R1-20 | Not changed | The review asked for no change. The framing is kept. | none |
| R1-21 | Escalated to owner | No file change. This is a canon question for the owner: whether RC-01 married an alien before the Cable Act of 22 September 1922 and so lost US citizenship under the Expatriation Act of 1907, which would bar her from a station licence. | none |
| R1-22 | Fixed | The source now reads as one Chicago theatre programme, and the sixth-year count is attributed to the source. The Lee Averett advertisement and the Fur Fashion show source (LOC) were not rechecked. | clothing.json (EQ-CLO-0030, AV-CLO-0002), clothing/README.md |
| R1-23 | Fixed | Cross-referenced EQ-SEC-0036, and narrowed the question to the 1922 Chicago Municipal Code. | EQ-OCC-0007, occupational README §3.2 and §6, occupational register-candidates |
| R1-24 | Fixed | Applied the section 4 merges. The spectacles classification is reconciled on the survivor. The lipstick range was checked against the page image: 27/57 cents in metal cases, 42 cents gunmetal, 89 cents Coty. | clothing.json, personal-possessions.json |

### Section 4 merges

Each merged record keeps its ID and gains `mergedInto`. Its description now starts "Merged into …". Evidence that appeared only on the merged record was moved to the survivor, and relationships were repointed to survivors.

- EQ-COM-0044 → EQ-PER-0049 (ballpoint)
- EQ-COM-0070 → EQ-TRN-0049 (passport). The survivor is out of scope, so only `mergedInto` was set.
- EQ-OCC-0028 → EQ-SEC-0038 (check writer)
- EQ-OCC-0003 → EQ-SEC-0035 (police star). The survivor is classed restricted (institutional issue) at `independently-corroborated`.
- EQ-PER-0017 → EQ-OCC-0030 (railroad watch)
- EQ-CLO-0038 → EQ-PER-0018 (strap watch)
- EQ-CLO-0039 → EQ-PER-0019
- EQ-CLO-0041 → EQ-PER-0038 (spectacles)

Records kept separate, as the review advised:
- Narrowed and linked: EQ-COM-0034 (police radio as a system), EQ-COM-0015 (street-box network), EQ-COM-0023 (radio and bell batteries; flashlight cells are EQ-EXP-0038).
- Linked: EQ-CLO-0045 alternative-to EQ-PRO-0026.
- REL-SEC-0026 and REL-SEC-0038 were deleted, because they linked pairs that are now merged.

The research-log.md merge entries required by methodology §11 are for the coordinator, because research-log.md is a shared register.

### Cross-workstream links

- Relationships converted from `toText` to `to`: OCC 0004, 0005, 0012, 0013, 0014, 0015, 0016, 0021, 0038, 0043; SEC 0030, 0031, 0032, 0035, 0036, 0042, 0043; PER 0009, 0010; COM 0014, 0030, 0031, 0041; PRO 0020.
- New relationships to other workstreams' records:
  - OCC-0008 → COM-0056
  - OCC-0045, OCC-0002 and OCC-0040 → COM-0034 and COM-0015
  - OCC-0040 → DOM-0034
  - OCC-0038 → EXP-0040
  - OCC-0007 → SEC-0036
  - OCC-0043 → TRN-0052
  - COM-0072 → OCC-0043, TRN-0051 and TRN-0052
  - COM-0023 → EXP-0038
  - PER-0044 → COM-0047
  - PER-0048, PER-0051 and PER-0046 → CER records
  - PER-0038 → MED-0009
  - CLO-0017 → SEC-0035
  - CLO-0040 → PER-0035
- `toText` was kept for infrastructure and knowledge dependencies.

### Coordinator follow-ups

Artwork:
- visual-reference-briefs/communications.md: "Leica-type camera" now reads as a generic label.
- visual-reference-briefs/personal-possessions.md: "Bakelite" now reads "early moulded phenolic plastic".
- visual-reference-briefs/occupational-equipment.md: "sleeping-car porters".
- visual-reference-briefs/protective-equipment.md: trophy helmets carry no national insignia.
- visual-reference-briefs/security-and-investigation.md: the sacramental wine text is kept, with a note that it needs owner sign-off under ART-ORIG-016 and OD-EQ-06.
- game-design-implications/personal-possessions.md: no recurring character is given a pipe.

Conflicts between workstreams:
- **Concealed carry (ANA-024, UQ-002).** EQ-SEC-0037 now describes the licence as printed in Moss (1923) under the 1919 act. It says the 1925 act (in force July 3, 1925) repealed it, citing Borgeson (SRC-ARM-009). Whether any permit existed in 1927 is `contradicted`; the record cites the Crime Survey's justice-of-the-peace permits (SRC-ARM-008). The record is now temporalClass `supporting` and availability `unverified`/`unknown`, with an unresolved question. Security README §3.6 and register-candidates were updated.
- **Driver licensing (ANA-047, UQ-003).**
  - EQ-COM-0072 now says whom the 1899 ordinance covered is not established (secondary source only). The evidence read shows city licensing only of drivers for hire (Kluever, SRC-TRN-044) and no state licence until 1939 (SRC-TRN-037). The record is now `unverified`/`unknown`, `weakly-inferred`.
  - EQ-OCC-0043 says the state chauffeur's licence is for paid drivers, on a 1916 catalogue entry. It cross-refers to the city for-hire licence and to the open private-driver question.
  - The communications and occupational READMEs were updated.
- **Ballpoint.** EQ-PER-0049 (and merged EQ-COM-0044) now gives introduction 1938, the documented patent date, which is preferred for invention. The note keeps October 1945 for first U.S. retail.

### Still open

- Chicago-house Ward 1927 list prices (shared question; historical-prices/register-candidates.md item 8).
- Other workstreams' Ward source copies outside priority 1 (for the priority 2 fix).
- RC-01 citizenship (owner).
- Post-1925 Illinois carry permits (UQ-002).
- City licensing of private drivers (UQ-003).
- 1922 Chicago code on private detectives.
- The flashbulb date.
- The Fur Fashion show and Lee Averett sources, which were not rechecked.
- Under the taxonomy, EQ-COM-0072 may belong in transportation; that is a decision for the coordinator.
