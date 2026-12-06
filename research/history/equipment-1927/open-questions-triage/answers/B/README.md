# Package B answers: Tribune and Black-press news (EQT-092)

Package B of the round-1 work plan (`../../r1-work-plan.md`): police practice, city services, race and dates. Each of the 42 questions has a verdict below. Every quotation comes from a source that was actually read. Access levels follow the methodology: the archive.org OCR of the *Chicago Daily Tribune* and the machine text of the *Chicago Defender* count as **excerpt-read** unless a page image was checked (**pages-read**). Search-result snippets are marked **snippet**.

Race and discrimination are documented setting. They are attributed to the sources that report them and are never a mechanic (owner decision on discrimination). Racist or bleaching advertising is described in text only. The safety rules of research-methodology section 7 apply throughout. No weapon, device or tactical detail is given.

Labour-time equivalents use the NICB unskilled male rate ($24.13 a week, 49c an hour) and the Illinois male factory average ($31.12 a week).

## Verdict counts

| Verdict | Count | Questions |
|---|---|---|
| answered | 2 | UQ-029, UQ-052 |
| partly answered | 15 | UQ-004, UQ-005, UQ-030, UQ-032, UQ-100, UQ-117, UQ-141, UQ-147, UQ-152, UQ-153, UQ-179, UQ-189, UQ-190, UQ-229, UQ-231 |
| narrowed | 14 | UQ-020, UQ-021, UQ-062, UQ-104, UQ-120, UQ-143, UQ-155, UQ-172, UQ-173, UQ-184, UQ-217, UQ-230, UQ-244, UQ-279 |
| still open | 11 | UQ-036, UQ-045, UQ-059, UQ-093, UQ-126, UQ-160, UQ-161, UQ-224, UQ-243, UQ-267, UQ-282 |

- **P1 questions (UQ-004, UQ-190):** both are now partly answered, and neither is fully answered.
- **P2 questions:** one is answered (UQ-052), 11 are partly answered, and the rest are narrowed or still open.

## Method

- **Tribune searches.** The *Chicago Daily Tribune* was searched with archive.org full-text search over `collection:pub_chicago-daily-tribune`. Promising hits were read in the page-aware OCR, and page images were checked where a price or quotation matters. The exact query strings are given under each question.
  - **Misfiled issues.** Tribune items whose identifiers carry volume "92" but are dated December 1926 (for example `per_chicago-daily-tribune_1926-12-08_92_293`) are 1933 issues filed under the wrong dates. They were discarded; see register-candidates.md.
- **Defender.** All 53 issues of the 1927 *Chicago Defender* (national edition) were read as machine text at dangerouspress.org (from Library of Congress sn83045066) and searched with regular expressions. Key items were checked on the page images at `pages.dangerouspress.org`. EQT-081 found the Defender unreachable; it is reachable by this route.
- **Pittsburgh Courier and trade journals.** The 1927 *Pittsburgh Courier* and some trade journals (ABA Banking Journal, Burroughs Clearing House) were searched the same way as the Tribune.
- **Council Journal.** The *Journal of the Proceedings of the City Council*, vols 101-104 (archive.org `proceedingsofcit10Nchic`), was searched in its djvu text. Its "authority for purchases" reports were read on the page images.
- **Scripts.** The working scripts are in the scratchpad (`EQT-092/ia.py`, `dp.py`, `cj.py`, `proposals.py`). Nothing was committed, and no registry record or shared register was edited.

---

## UQ-004 Patrolmen's uniforms and revolvers: who paid? (P1) — partly answered

**Uniforms: answered in substance. Officers paid; the city supplied the star, shield and club.**

- **Tribune, "Voice of the People", 3 November 1927, p. 10** (`per_chicago-daily-tribune_1927-11-03_86_263`, image n9; **pages-read**). The letter "NEW POLICE UNIFORMS" by Maizie O'Neil is dated 26 October. It says the new winter uniforms are ordered, but "the city does not furnish these togs ... they cost every man $10.50. All the city gives the police is the star, shield and club." It adds that "every time a new chief is put on the job he is sure to make some change in the uniforms at the expense of the poor policemen."
- **Tribune, 13 November 1927, part 1 p. 10** (`per_chicago-daily-tribune_1927-11-13_86_46`, image n9; **pages-read**; the right edge of the column is lost in the gutter). The letter "POLICEMEN'S UNIFORMS" is signed "Helen A. J[...]".
  - The $10.50 "only covered the [word lost] and belt".
  - "A new hat costs $2.50."
  - Her husband, a patrolman, had bought the traffic-division overcoat. When he was moved to an outlying station he "was obliged to purchase the regular overcoat, which cost $55".
  - With "a new administration, a new c[hief?] and new uniforms", the cost came out of "the $200 per month salary".
- **Council Journal vol. 103, 29 December 1926, p. 5080** (`proceedingsofcit103chic` image n559; **pages-read**). The city bought for the Department of Police:
  - patrolman stars: 438 at $1.75 each, with sergeant stars, 6 at $1.50 each, from C. H. Hanson Co. (requisitions 42684-42685, letter of 14 December 1926);
  - .38 special smokeless cartridges: 120,000 at $13.98 per thousand, from Hibbard, Spencer, Bartlett & Co.;
  - "Police Department rule books": 2,500 for $675 in all (27c each), from F. J. Ringley Co.

  This confirms in a city record that stars were city property and city-bought, as the 3 November letter says.
- **Labour time.**
  - The $55 overcoat is about 112 hours at 49c: 2.3 weeks of the NICB unskilled wage, 1.8 weeks at the Illinois factory average, and more than a quarter of a patrolman's $200 month.
  - The $10.50 is about 21 hours at 49c.

**Revolvers: still open.**

- The city's cartridge orders show the department's ammunition was .38 special: 120,000 rounds in December 1926, 300,000 in late 1926 (vol. 103 OCR, image n177), and 300,000 at $13.38 per M in October 1927 (vol. 104 OCR, image n1633; digits not checked on the image).
- No revolver purchase by the city appears in the purchase reports of vols 101-104.
- Neither letter mentions revolvers. Officer purchase of revolvers is consistent with the evidence but not shown.
- Tribune queries that found nothing on revolver payment (1925-28):
  - `police AND ("buy their own" OR "furnish their own") AND (revolver OR revolvers)`
  - `"new revolvers" AND police AND chicago`
  - `"service revolver" AND (bought OR purchased OR cost) AND police`

**Ward's "Chicago Style Police Coat": still open.** Not addressed by any source found.

**New lead.** The December 1926 rule-book order implies a new edition of the rules about the start of 1927 (see UQ-186 in register-candidates.md).

**Best remaining route.** The rule book itself (1924, or the edition of about 1927, in Chicago libraries) for the sidearm rule. The Policemen's Benevolent Association or Tribune coverage of the 1927 uniform change for the full outfit cost.

## UQ-005 Police holdings: long guns, armour, gas, restraints (P2) — partly answered

- **Shotguns: new evidence of a purchase.** Council Journal vol. 102, 2 June 1926, p. 3666 (`proceedingsofcit102chic` image n825; **pages-read**). Department of Police: "Winchester shot guns", 20 at "$31.80 Each, 2% cash 10 days", ordered from Winchester Simmons Co. (requisition 34157, Business Agent's letter of 21 May 1926; ordinance passed 43-0). That is about 65 hours at 49c per gun.
  - This adds a dated order to the squad-car shotguns already recorded. It does not give total holdings.
- **Thompsons.** Already recorded (five in November 1927).
- **Body armour.** No police purchase was found in vols 101-104. Vest sales by Chicago police-supply dealers are documented under UQ-052.
- **Gas.** Commercial makers are under UQ-229.
- **Restraints.** No handcuff or restraint purchase appears in the purchase reports searched (vols 101-104, djvu text searched for `handcuff`).
- **Cook County jail.** Not reached.
- **Best remaining route.** Police annual reports (UQ-186), and Cook County Board proceedings for the jail.

## UQ-020 Fencing in Chicago (P3) — narrowed

- **Tribune, 3 July 1927** (`per_chicago-daily-tribune_1927-07-03_86_27`; **excerpt-read**): the Illinois Women's Athletic Club had an "instructor in foils".
- The same 3 July 1927 item names an "Academy of Fencing, 841 North Michigan avenue" (**excerpt-read**).
- **Lesson costs:** not found.
- **Queries run:** `fencing AND foils AND club AND collection:pub_chicago-daily-tribune AND year:1927` (5 hits); `fencing AND (lessons OR academy OR salle) AND chicago AND collection:pub_chicago-daily-tribune AND year:[1926 TO 1928]` (130 hits, noisy; no lesson price seen).
- **Best remaining route.** Club yearbooks (Chicago Athletic Association, Illinois Athletic Club); Tribune classified "instruction" columns.

## UQ-021 Lodge regalia and fraternal swords (P3) — narrowed

- **Pittsburgh Courier, January-April 1927** (`per_pittsburgh-courier_pittsburgh-courier_1927-01-01` and following; **excerpt-read**). A recurring advertisement: "BANNERS FLAGS-BADGES SOCIETY REGALIA, WM. LEHMBERG & SONS, 138 North Tenth Street, Philadelphia". This is a mail-order regalia maker advertising to Black fraternal bodies nationally.
- **Courier, September 1927.** A Prince Hall grand-lodge regalia maker, Mrs. Emma Wynn of Richmond, Virginia (**excerpt-read**).
- **Courier, July 1927.** Reports a New York law (the "Grattan law") used to bar the Black Elks from using the Elks' name and regalia (**excerpt-read**). This is documented setting, not a Chicago rule.
- **Not found:** a Chicago regalia supplier, Chicago prices, and the Knights of Columbus fourth-degree sword in Chicago.
- **Queries run (all archive.org full text):**
  - `regalia AND "prince hall" AND year:1927` (14 hits; source of the Courier items)
  - `regalia AND chicago AND (lodge OR "knights of columbus") AND swords AND year:[1924 TO 1929]` (2,599 hits; too noisy, first 50 reviewed, no Chicago supplier)
  - `"knights of columbus" AND sword AND chicago AND year:[1924 TO 1929]` (5,531 hits; first 50 reviewed, nothing on the fourth-degree sword in Chicago)
- **Best remaining route.** Chicago city directory (classified "Regalia"); the Ward and Sears specialty catalogues; the Defender's lodge columns, read issue by issue.

## UQ-029 The "open galoshes" origin of "flapper" (P3) — answered

**The galoshes story is a later folk etymology.** The girl-sense of "flapper" is in print a decade before the galoshes fad.

- **Earlier uses of "flapper" (snippets of archive.org full text):**
  - Liza Lehmann's song "The Flapper" (1911).
  - Rudolf Besier, *Lady Patricia* (1911; `cu31924013588599`): "I thought she was a flapper".
  - Harry Leon Wilson, *Bunker Bean* (1913; `bunkerbean00wilsuoft`).
- **The galoshes fad, dated by contemporary reports to winter 1920-21 and 1921-22:**
  - *Charleroi Mail*, 1 April 1921: "galoshes that are now flapping".
  - *McGill Daily*, 22 February 1922, reprinting the *Daily Princetonian*: "UNBUCKLED GALOSHES ... If her galoshes are unloosed, so are her affections".
  - *Life*, 6 April 1922: "Sloppy Galoshes".
- Period writers linked flapping galoshes and flappers as a joke. No period source derives the word from them.
- **Query run:** `flapper AND galoshes AND year:[1919 TO 1923]` (591 hits), plus title searches for the 1911-13 works.
- **Access:** snippet (search-result text). This is enough to date the uses but should be confirmed on page images before any citation is published.
- **Proposed change.** Supports MIS-015 / EQ-CLO-0034 (see register-candidates.md).

## UQ-030 Black-owned beauty and hair-care businesses (P2) — partly answered

- **Defender, 1 October 1927** (machine text; **excerpt-read**). A Madam C. J. Walker Manufacturing Co. advertisement for a 35-cent complexion preparation, "For sale by Walker Agents (there's one near you) and good Drug Stores everywhere".
  - It is advertised as a skin bleach. Owner decision: such products are described in text only and never shown in art.
- **Defender, July 1927.** Walker advertising of a "chain of ... beauty shoppes stretching from New York to Kansas City".
- **Defender, May 1927.** A Walker Agents' Club dance.
- **Defender, November 1927.** A Walker beauty-course graduation (city not certain in the machine text).
- This adds to the existing Poro and Walker findings: Walker sold through agents and drugstores, the agents had social clubs, and the firm advertised a shop chain.
- **Caution.** The Defender's "Moorish Magic Hair Pencil" and "Moorish Strate-Black" advertisements (E. Lechler, New York) are a white-owned New York cosmetics line. They have nothing to do with the Moorish Science Temple (see register-candidates.md).
- **Searches:** a regular-expression search of all 53 Defender texts for Walker, Poro and beauty-shop terms; `(poro OR overton OR kashmir OR walker) AND chicago AND "hair" AND year:1927` over the Pittsburgh Courier (1,924 hits, noisy).
- **Still open:** a census of Chicago Black-owned beauty businesses in 1927.
- **Best remaining route.** Chicago Black business directories (Negro Business League), and the Chicago local edition of the Defender.

## UQ-032 Bathing-suit rules on Chicago beaches (P3) — partly answered

- **Tribune, 19 July 1926, p. 1** (`per_chicago-daily-tribune_1926-07-19_85_172` n0; **excerpt-read**). At Jackson Park beach (25,000 attended): "Several young women in one piece bathing suits without skirts were barred by policewomen and protested that they were wearing the latest models."
- A 1926 Tribune mention says the parks had 150 life guards and that policewomen were present "to enforce moral standards" (**snippet**).
- **Query run:** `"bathing suits" AND beach AND (rules OR censor) AND collection:pub_chicago-daily-tribune AND year:[1925 TO 1928]` (188 hits).
- So on the South Park beaches in 1926 a skirt was required over a one-piece suit, and policewomen enforced it.
- **Still open:** the 1927 rule text and the city (Lincoln Park and city beaches) rules.
- **Best remaining route.** South Park Commissioners' and Lincoln Park Commissioners' rules (annual reports); Tribune, June 1927.

## UQ-036 Auto-Ordnance price lists and "Chicago typewriter" (P3) — still open

- **Queries run:**
  - `"chicago typewriter" AND year:[1925 TO 1935]` (all archive.org full text; 123 hits). Every hit reviewed is office-equipment trade literature, such as the Chicago Typewriter Dealers' Association.
  - A narrower follow-up adding gun and gangster terms. Only dealer uses again.
- No slang use was found before 1935.
- No Auto-Ordnance price list was reached.
- **Best remaining route.** Auto-Ordnance records (the Kahn/Auto-Ordnance archive, West Hurley); slang dictionaries with dated citations (*Historical Dictionary of American Slang*), read rather than inferred.

## UQ-045 Police blackjacks (P2) — still open

- **Query run:** `policeman AND blackjack AND collection:pub_chicago-daily-tribune AND year:1927`, 9 hits.
- None shows a Chicago policeman carrying or using a blackjack.
- The one relevant 1927 hit is a civilian arrest. Tribune, 6 April 1927 (`per_chicago-daily-tribune_1927-04-06_86_82` n6; **excerpt-read**): Louis Weber was arrested at Foster and Winthrop avenues with "a blackjack in his pocket", together with a letter asking him to furnish election-day sluggers.
- This does not change the owner decision that police are not issued a blackjack by default.
- **Best remaining route.** The police rule book (UQ-186); Illinois Crime Survey (1929) chapters on police methods.

## UQ-052 Chicago reports of bullet-proof vests, 1920-29 (P2) — answered

- **Queries run:** `"bullet proof vest"` (10 hits), `bulletproof AND vest` (26), `"bullet proof vests"` (7), each with `collection:pub_chicago-daily-tribune AND year:[1920 TO 1929]`.

**Yes. The Tribune reported vest sales by Chicago dealers and vests in gangsters' hands, 1925-27. No police purchase was found.** All Tribune items below are **excerpt-read**.

- **21 June 1925** (`_1925-06-21_84_25` n7). A reader's letter, "BULLET PROOF VESTS": "The police department should adopt immediately the bullet proof vest."
- **30 October 1925** (`_1925-10-30_84_260`). "Bullet Proof Vest Again": police believed the fugitive Martin Durkin wore one.
- **3 June 1926** (`_1926-06-03_85_133` n2). At the McSwiggin inquest, testimony that McSwiggin had been pressing a man "to return a bulletproof vest to Al Dunlap, editor of the Detective, who had sold it and received no payment."
- **18 March 1927** (`_1927-03-18_86_66` n7). "Alexander H. Dunlap, publisher of The Detective, a magazine, and agent for Thompson machine guns and bullet proof vests" sued Collier's for $500,000.
- **6 April 1927**, editorial "The late Mr. Drucci's and some other arsenals" (`_1927-04-06_86_82` n9). It lists a "bullet-proof vest" at a dead gang leader's home and "three bullet-proof vests" found in a North Side hotel raid.
- **10 April 1927** (`_1927-04-10_86_15` n5). Louis Weisbrod, "official of the Police Equipment company", was held on suspicion of selling a machine gun and several bulletproof vests to a Detroit gangster. "His firm deals only with officers of the law and banks, he said."
- **Earlier and later context (outside Chicago or outside 1927):**
  - 16 March 1922 (`_1922-03-16_81_64`): a New York demonstration of vests.
  - 25 November 1928 (`_1928-11-25_87_48`): Weisbrod, in New York, "I sell machine guns, tear gas bombs, pineapple bombs, bulletproof vests".
- **Effect on the registry.** EQ-PRO-0001's Chicago availability moves from `inferred` to `documented` (proposed). The protective-equipment README's "mostly legend" judgement on body armour in 1927 Chicago needs qualifying (see register-candidates.md).
- **Still open:** price and design. The items are described only, with no construction detail.

## UQ-059 The Harding armour collection (P3) — still open

- **Queries run:** `harding AND armor AND collection AND collection:pub_chicago-daily-tribune AND year:[1925 TO 1930]` (331 hits, noisy); `"harding collection" OR ("george f. harding" AND armor)` with the same restriction (59 hits). The hits reviewed are political mentions of George F. Harding (city comptroller).
- No report of public display was found.
- **Best remaining route.** The Art Institute of Chicago, the collection's later holder, and its provenance notes; visitor accounts of the Harding house in later histories.

## UQ-062 Tourist camps: fees, rules and exclusion (P2) — narrowed

- **Not found:** fees and exclusion rules for Wisconsin, Michigan or Minnesota camps in 1927.
- **Appleton Post-Crescent, 18 May 1927** (**snippet**): a $10,000 council appropriation for a tourist camp in Alicia Park. This shows municipal camps being built, not their rules.
- **Defender 1927** (machine text; **excerpt-read**): Idlewild, Michigan, as a resort used by Black Chicago families. The De Priest family's plans (16 April); a Chicago Idlewild club (9 July).
  - These are Black-owned resort routes, not public camps. That the paper reports them is setting, not proof of exclusion at public camps.
- **Queries run:**
  - `"tourist camp" AND (barred OR refused OR colored) AND year:1927` (all archive.org full text; 441 hits, first 50 reviewed)
  - `"tourist camp" AND fee AND (wisconsin OR michigan) AND collection:pub_chicago-daily-tribune AND year:1927` (4 hits)
  - a regular-expression search of the 53 Defender issues for camping and Idlewild
- **Best remaining route.** State highway department camp directories (Wisconsin 1927), AAA camp directories, and the Defender's 1927-28 travel letters.

## UQ-093 Cable and transatlantic telephone rates (P3) — still open

- **Queries run:**
  - `"transatlantic telephone" AND rate` (Tribune 1927): 1 hit, irrelevant.
  - `"transatlantic telephone" AND ("$75" OR "$25" OR "three minutes")` (Tribune 1927): 1 hit, irrelevant.
  - `cablegram AND "per word" AND year:1927` (all archive.org full text): 339 hits, no Chicago tariff among those reviewed.
  - `(cablegram OR cable) AND "cents a word" AND london` (Tribune 1926-28): 2 hits, no tariff.
- No rate is recorded, because no source giving one was read.
- **Best remaining route.** AT&T announcement, January 1927 (*Bell Telephone Quarterly*); Western Union and Commercial Cable tariff cards.

## UQ-100 Newspaper street prices (P2) — partly answered

- **Tribune weekday masthead, 14 June 1927** (`_1927-06-14_86_141` n0; **pages-read**): "PRICE TWO CENTS".
  - The ear box reads: "Average net paid circulation of THE CHICAGO TRIBUNE May, 1927 Daily 770,248 Sunday 1,142,761".
- **Sunday masthead, 12 June 1927** (`_1927-06-12_86_24` n0; **pages-read**): "SEVEN CENTS [in Chicago ...]—TEN CENTS ELSEWHERE".
- **Query run:** `"price two cents" AND collection:pub_chicago-daily-tribune AND year:1927` (116 hits); mastheads then read on page images.
- Two cents is about 2.4 minutes at 49c an hour.
- The small print giving the weekday price outside Chicago was not legible. A 1930 masthead OCR reads "PRICE TWO CENTS CHICAGO ELSEWHERE AND SUBURBS THREE CENTS" (`_1930-09-16_89_222`), which suggests the form but is not 1927 evidence.
- **Still open:** the *Daily News*, *Herald and Examiner*, *Evening American*, *Journal* and *Post*, and the Defender's own price.
- **Best remaining route.** The mastheads of each paper, on library microfilm or in the Chronicling America/LoC holdings.

## UQ-104 Chicago ambulance providers and fees (P2) — narrowed

- **Funeral directors advertised ambulance service:**
  - Hochspeier's, 2410 North Avenue (Tribune, 3 April 1927, `_1927-04-03_86_14`; **excerpt-read**).
  - An "Excellent Ambulance Service" advertisement, 26 June 1927 (`_1927-06-26_86_26`; **excerpt-read**).
- No fees were given.
- **Queries run:** `"ambulance service" AND funeral`, `"ambulance service" AND "$"`, and `ambulance AND ("$5" OR "$10") AND ... "ambulance service"`, each over the Tribune 1927: 4 hits each, the same advertisements.
- **Best remaining route.** Classified "Ambulance" headings in the 1927 Chicago classified directory; hospital annual reports.

## UQ-117 Chicago taxicab fares (P2) — partly answered (Yellow answered earlier; Checker narrowed)

- **Queries run:** `checker AND taxicab AND "per mile"` (Tribune 1927; 11 hits); `"checker" AND (taxicab OR taxi) AND ("first mile" OR "per mile" OR "cents a mile" OR rates) AND "checker cab"` (Tribune 1926-28), 135 hits.
- No 1927 Checker fare was found.
- **Results:**
  - Tribune 3 September 1927 (`_1927-09-03_86_211`; **snippet**): a "taxicab war", in which one Checker driver was beaten and two Checker cabs damaged.
  - Checker driver-recruiting advertisements of April-May 1928 (`_1928-04-23_87_97`, `_1928-05-15_87_116`; **snippet**) read "LOWER RATES Have Increased Demand FOR CHECKER CABS". This means Checker cut fares by early 1928, but the rates are not given.
- **Best remaining route.** The Tribune and Daily News of late October to November 1927, when Yellow changed its tariff. Checker advertisements in that window.

## UQ-120 Chicago Municipal Airport (P3) — narrowed

- **Tribune, 17 October 1926** (`_1926-10-17_85_42`; **excerpt-read**): the municipal airport at 63rd Street and Cicero Avenue was in use (Byrd's plane).
- **Tribune, 3 July 1927** (`_1927-07-03_86_27`; **excerpt-read**): a National Guard squadron's headquarters "will be at the municipal airport, 63d street and Cicero avenue, where two hang[ars]" were to be built.
- **Tribune, 20 December 1927** (`_1927-12-20_86_303`; **snippet**): aldermen planned $300,000 of improvements.
- A passenger station existed by August 1928 (Tribune; **snippet**).
- **Not found:** any report of a dedication ceremony in 1927.
- **Queries run:** `"municipal airport" AND dedicated` (Tribune 1927; 6 hits); `"municipal airport" AND (passenger OR passengers) AND (line OR service)` (Tribune 1927-28; 87 hits).
- **Best remaining route.** *Aviation* 1927; the Chicago Department of Public Works annual report, 1927.

## UQ-126 Horses in Chicago in 1927 (P3) — still open

- **Queries run:**
  - `horses AND chicago AND census` (Tribune 1925-30): 846 hits, too noisy.
  - The phrase query `horses AND chicago AND ("horses in chicago" OR "number of horses")` (Tribune 1925-30): 29 hits, none with a count.
- **Best remaining route.** The city's wheel-tax and vehicle-licence counts (Comptroller's report, 1927) and the Department of Health's stable inspections are the likeliest sources.

## UQ-141 Prohibition-era retail prices (P2) — partly answered

- **Tribune, 6 March 1927** (`_1927-03-06_86_10` n15; **excerpt-read**). Prohibition officials of the Chicago district (administrator E. C. Yellowley) figured that withdrawn permit alcohol "would make 1,200,000 pints of 100 per cent whisky. With whisky selling at $6 a pint, the bootleg profession is losing $7,200,000."
  - This is an officials' estimate of the bootleg price, not a sale. $6 is about 12 hours at 49c.
- **Tribune, 18 May 1927** (`_1927-05-18_86_118`; **excerpt-read**): the prescription limit of one pint in ten days.
- **Hip flasks.** Tribune 23 July 1927 (`_1927-07-23_86_175`; **excerpt-read**): "the shops say hip flasks have become almost a drug on the market". This is a reported slump, without a price.
- **Not found:**
  - the price of prescription whiskey per pint (query: `prescription AND whisky AND pint`, Tribune 1927; 59 hits);
  - near-beer prices (`"near beer" AND price`, Tribune 1927; 14 hits).
- `"hip flasks"` (Tribune 1927; 12 hits) gave the slump item above.
- **Best remaining route.** Drugstore price lists in trade journals (*N.A.R.D. Journal*, 1927); the Illinois Crime Survey's liquor chapter.

## UQ-143 End of Bertillon measurement by Chicago police (P3) — narrowed

- Chicago police were still taking Bertillon measurements in 1925 (Tribune 1 March 1925, `_1925-03-01_84_9`; **excerpt-read**: prisoners had "their finger prints and Bertillon measurements recorded").
- They were still taking them in 1928 (Tribune 14 September 1928, `_1928-09-14_87_221`, Benton Harbor case; **snippet**).
- A "Bertillon expert" appears in December 1929 (**snippet**).
- **Query run:** `bertillon AND collection:pub_chicago-daily-tribune AND year:[1925 TO 1929]` (14 hits).
- So measurement continued through 1927. The end date is open.
- **Best remaining route.** Identification Division reports in the police annual reports (UQ-186).

## UQ-147 A Chicago firearms examiner in 1927 (P2) — partly answered

- **Tribune, 21 March 1928** (`_1928-03-21_87_69`; **excerpt-read**): "Dr. Joseph Springer, criminologist for the Chicago police department, has been retained in" a murder case. This identifies the holder of the office created by the ordinance of 3 January 1928 (SRC-SEC-036).
- Tribune ballistics and coroner hits for the 1920s are all 1929 (Goddard and the Scientific Crime Detection Laboratory).
- No 1927 examiner was found.
- **Queries run:**
  - `ballistics AND coroner AND collection:pub_chicago-daily-tribune AND year:[1927 TO 1929]` (12 hits)
  - `criminologist AND (police OR coroner) AND chicago AND collection:pub_chicago-daily-tribune AND year:1928` (11 hits)
- **Still open:** whether Springer examined bullets, and anyone before 1928.
- **Best remaining route.** Tribune of January to March 1928 on Springer's appointment.

## UQ-152 Spiritualist churches in Chicago (P2) — partly answered

- **Tribune church calendar, 20 August and 19 November 1927** (`_1927-08-20_86_199`, `_1927-11-19_86_277`; **excerpt-read**). An "Aryan Spiritualist church" held services at the Morrison Hotel.
  - This is the church's own name, recorded neutrally. Nothing about it appears beyond the listing.
- **Tribune, 16 October 1927** (`_1927-10-16_86_42`; **excerpt-read**, OCR garbled): the death of a Spiritualist leader, Dr. Alexander Caird, 84.
- **Queries run:** `spiritualist AND church` (Tribune 1927; 10 hits); `spiritualist AND seance` (Tribune 1927; 1 hit).
- **Still open:** trumpet or cabinet séances in public services.
- Spiritualism is recorded as a belief and practice of its adherents. No claim of real phenomena is made.
- **Best remaining route.** The Saturday Tribune church-notice column read in full for 1927; the National Spiritualist Association yearbook.

## UQ-153 Jewish ritual objects and sacramental wine (P2) — partly answered

- **Tribune, 2 December 1925, p. 1** (`_1925-12-02_84_288` n0; **excerpt-read**). Gen. Lincoln C. Andrews' instructions to "limit the granting of permits to purchase sacramental wine to rabbis themselves. The bonafide rabbi may well be trusted to see that this privilege is not abused." The rabbi delivered wine to the worshipper, and the package carried a paster saying that "the purchaser of this package is transporting, with government approval, sacramental wine from his rabbi to his own home".
- **Tribune, 28 September 1925** (`_1925-09-28_84_232`; **excerpt-read**). A Chicago sacramental-wine fraud prosecution by Assistant U.S. Attorney William F. Waugh, against "distributors" for alleged congregations.
  - The prosecution concerned fraud by those distributors. It is not a judgement on congregations.
- **Query run:** `"sacramental wine" AND (rabbi OR permit) AND collection:pub_chicago-daily-tribune AND year:[1925 TO 1928]` (31 hits).
- This adds the 1925-27 federal mechanism and Chicago enforcement. It is recorded respectfully, as the owner decision requires.
- **Still open:** ritual-object retail (Maxwell Street and West Side Judaica sellers).
- **Best remaining route.** The Yiddish press (*Daily Jewish Courier*), and the Chicago Foreign Language Press Survey translations.

## UQ-155 Moorish Science Temple material culture (P2) — narrowed

- **Defender, 19 November 1927** (machine text, garbled; **excerpt-read**). A notice that "Noble Drew Ali, Prophet, founder ... of the Moorish [Divine and] National Movement" had returned after an extended visit in the South. It announced a membership drive and gave a Chicago telephone number, Douglas 5088.
- **Queries run:** `"moorish science" AND year:[1926 TO 1930]` (all archive.org full text; 31 hits); a search of the 53 Defender issues for Moorish, Drew Ali and temple.
- The Tribune first covers the movement in September 1929.
- **Not found:** fez, nationality cards and products in 1927.
- **Caution.** The "Moorish" hair advertisements in the Defender are unrelated (UQ-030).
- **Best remaining route.** The 1927 Defender page image of the notice; the Moorish Science Temple's own 1927-28 literature (the *Holy Koran* of 1927).

## UQ-160 Houdini's Chicago séance accounts (P3) — still open

- **Queries run:** `houdini AND seance` (Tribune 1920-26; 17 hits); `houdini AND (seance OR medium OR spiritualist)` (Tribune 1922-26; 91 hits).
- The hits that are not about clothing or shoes are national stories: Houdini's 1926 Washington testimony, the Margery case, his death on 31 October 1926 (Tribune 1 November 1926).
- None was confirmed as a Chicago séance exposure in the time available.
- **Best remaining route.** Read the 1924-26 hits individually, and check Houdini's Chicago engagements (Palace and State-Lake theatres) against the dates in SRC-CER-001.

## UQ-161 Test sittings in Chicago (P3) — still open

- **Queries run:** `medium AND seance AND (test OR expose)` (Tribune 1927; 15 hits); `(medium OR mediums) AND ("psychic research" OR "test seance" OR "exposed") AND collection:pub_chicago-daily-tribune AND year:1927`, 105 hits.
- They are mostly the word "medium" in other senses.
- Tribune 1 May 1927 (`_1927-05-01_86_18`; **snippet**) mentions mediums who would "psychometrize" around a box subjected to X-ray. This is a 1927 test in the news, place not confirmed.
- **Best remaining route.** Read the 1 May 1927 item. Check the *Journal of the American Society for Psychical Research* for 1927 Chicago sittings.

## UQ-172 The Chicago Real Estate Board's 1927 covenant campaign (P2) — narrowed

- **Tribune phrase searches, 1926-28, all 0 hits:**
  - `"restrictive agreement"`
  - `"restrictive agreements"`
  - `"restrictive covenant"`
  - `"restriction agreement"`
  - `"restriction agreements"`

  The OCR may still hide the campaign under other words. `"real estate board" AND restriction AND colored` (Tribune 1927) gave 24 hits, none describing a campaign.
- **Defender 1927:** covenant reports are Washington, D.C. and Denver only (5 March, 19 March, 23 April, 7 May, 17 September). This confirms the earlier race-and-access finding.
- **Best remaining route.** The Chicago Real Estate Board's *Bulletin* (1927); Tribune real-estate section searched for "Real Estate Board" with "colored" and "property owners' association".

## UQ-173 Chicago teachers' salaries (P2) — narrowed

- **Tribune, 22 March and 24 April 1927** (`_1927-03-22_86_69`, `_1927-04-24_86_17`; **excerpt-read**). Superintendent McAndrew's proposed salary schedule:
  - It had been in effect for one month in 1925.
  - The Principals' Club said 5,137 of 6,223 teachers canvassed signed petitions for it.
  - The Teachers' Federation (Margaret Haley) opposed it over reductions for teachers in their first four years.
  - Mayor Dever opposed its adoption.
- **Query run:** `"salary schedule" AND teachers` (Tribune 1927; 6 hits).
- No dollar figures were in the text read.
- **Best remaining route.** Board of Education *Proceedings*, 1927 (salary schedule tables).

## UQ-179 Sears' and Ward's first retail stores (P3) — partly answered (Sears)

- **Homan Avenue store.** Sears was hiring retail-store staff at Homan Avenue and Arthington Street by January 1925 (Tribune classifieds, 8 and 25 January 1925, `_1925-01-08_84_7`, `_1925-01-25_84_4`; **excerpt-read**).
- The "first Fur Sale of the Retail Store of Sears" was advertised on 26 July 1925 (`_1925-07-26_84_30`; **excerpt-read**).
- **North Side store.** A Sears store at Lincoln and Lawrence avenues was "just completed and opened" (Tribune 8 December 1925, `_1925-12-08_84_293`; **excerpt-read**).
- **Queries run:** `sears AND "retail store" AND homan` (Tribune 1925-26; 193 hits); `"montgomery ward" AND "retail store" AND year:[1926 TO 1927]` (all archive.org; 723 hits, first 50 reviewed).
- **Ward:** not confirmed.
- **Best remaining route.** Ward's 1926 annual report; Tribune of 1926 for "Montgomery Ward" with "retail store".

## UQ-184 Pistol purchase permits and dealer licences, 1926-27 (P2) — narrowed

- **Tribune, 31 December 1927** (`_1927-12-31_86_313`; **excerpt-read**). The Gary, Indiana, police chief banned gun sales without permits because "Several Chicago gangsters have attempted to buy guns in Gary, claiming they were unable to get them here."
  - This is evidence that the Chicago permit was felt as a restriction. It gives no counts.
- **Query run:** `permits AND revolvers AND police AND issued` (Tribune 1926-28; 195 hits, first 50 reviewed).
- **Best remaining route.** The Superintendent of Police's annual report (permit counts); the City Clerk's licence register.

## UQ-189 Policewomen's dress, equipment and powers (P3) — partly answered

- **Armed and making arrests.** Tribune, 12 July 1927 (`_1927-07-12_86_165` n0; **excerpt-read**):
  - "Chicago's policewomen, who are gaining a reputation for quick and accurate marksmanship" (OCR "markmanship").
  - A South Park policewoman, Alice McCarthy, shot a 14-year-old boy fleeing an attempted car theft near the Jackson Park golf shelter.
  - "Only a week ago a policewoman shot" another suspect.
  - This is recorded as reported. It shows that policewomen carried firearms and made arrests.
- **Beach morals duty.** Policewomen enforced beach dress (UQ-032) and were assigned to parks "to enforce moral standards".
- **Numbers.** The 1927 appropriation allowed not more than 30 policewomen (SRC-OCC-027).
- **Still open:** uniform or plain clothes, and star.
- **Queries run:**
  - `policewomen AND uniform` (Tribune 1926-28; 23 hits)
  - `policewomen AND (star OR stars OR arrest OR revolver) AND collection:pub_chicago-daily-tribune AND year:1927`, 9 hits, including 15 June 1927 "WOMEN COPS" (`_1927-06-15_86_142`, not read).
- **Best remaining route.** Read the 15 June 1927 item; the 28 August 1927 piece on the International Association of Policewomen (`_1927-08-28_86_35`).

## UQ-190 Loop hotels and Black guests in 1927 (P1) — partly answered

**There is documented refusal and discrimination at named Loop and near-Loop hotels in 1927. Black guests also attended some hotel functions. At least one 1927 civil-rights fine was imposed on a South Side restaurant.** All from the Defender national edition, an advocacy paper; attributed accordingly.

- **Palmer House, February 1927.** Defender 26 February 1927, part 1 p. 3 (**pages-read**, page image checked): "PALMER HOUSE AGAIN DRAWS 'COLOR LINE' / Physician Insulted by Elevator Boy".
  - Dr. A. G. Fairfax, attending a medical meeting on the fourth floor, was refused the elevator.
  - The operator said "it was a strict rule of the hotel to deny the use of the elevators to any of our Race unless they were accompanied and vouched for by a white person".
  - The article cites the state and city civil-rights laws.
- **Drake Hotel, March 1927.** Defender 5 March 1927 (machine text; **excerpt-read**): "Drake Hotel Victim of Too Much 'Americanism'".
  - The American Citizenship Foundation's banquet withdrew Robert S. Abbott's invitation on learning he was not white.
  - An emissary said "it was the hotel that did not wish to entertain him".
  - The paper says the Drake had not drawn the line before, and that Black guests had attended meetings there.
- **Edgewater Beach Hotel.**
  - Defender 19 March and 4 June 1927 (**excerpt-read**). The YMCA moved a national staff conference from West Baden Springs, Indiana, to the Edgewater Beach Hotel, Chicago, because West Baden refused Black secretaries; it met there on 28-29 May.
  - Defender 14 May 1927 (machine text garbled). Black members at another Edgewater Beach conference "were invited to the session but were [?] housed in the hotel". This needs the page image to read either way.
- **Congress and Stevens hotels.** Black attendance at functions is reported in the Defender 1927: a luncheon in the Congress Hotel's Gold Room (April); a Y.W.C.A. club dinner (November); a forum of the League of Women Voters; the Stevens Hotel Armistice victory ball (26 November).
  - Fletcher Henderson's orchestra played the Congress Hotel in August-September 1927. That concerns performers, not guests.
- **Civil-rights suit.** Defender 24 December 1927 (**excerpt-read**; OCR garbled): "Judge Flays Cafe Man On Jim Crowism". Judge Francis Borrelli fined Ross Martin, a white restaurant owner on Cottage Grove Avenue, $50 and costs under the civil-rights law.
  - This answers "were any civil-rights suits brought that year" for a restaurant. A Peoria restaurant suit is also reported (2 July 1927).
- **Searches:** regular-expression searches of the 53 Defender issues for the hotel names and `civil rights`; `hotel AND "civil rights" AND negro` (Tribune 1927; 4 hits, not examined in detail).
- **Still open:** room bookings by Black guests at Loop hotels; any 1927 hotel suit.
- **Best remaining route.** The Defender page images for 14 May 1927 and 24 December 1927; the Chicago Whip 1927; Municipal Court records.

## UQ-217 Pneumatic tube mail in Chicago, 1927 (P3) — narrowed

- **Queries run:** `"pneumatic tube" AND mail` (Tribune 1927; 1 hit); `"pneumatic tube"` (Tribune 1926-28; 4 hits).
- **Tribune 14 January 1927** (`_1927-01-14_86_12`; **excerpt-read**): an editorial on transit and tunnel planning asks whether to "retain the pneumatic tube mail service". This implies that the question of the service's future was live in January 1927.
- No report of operation in 1927 was found.
- **Best remaining route.** *Annual Report of the Postmaster General*, 1927 (the pneumatic-tube contract section).

## UQ-224 Gas plates and canned heat in rented rooms (P3) — still open

- **Queries run:** `"gas plates"` (Tribune 1925-28; 9 hits, camp and appliance advertisements); `("canned heat" OR "gas plate" OR "gas plates") AND (ordinance OR "fire prevention" OR forbidden)` (Tribune 1924-29), 64 hits.
- They are rooming-house advertisements offering a "gas plate", which shows they were common in rented rooms, and items on canned-heat drinking. No code section was found.
- **Best remaining route.** The 1922 Municipal Code (fire-prevention and lodging-house articles) read for "gas plate"; the Fire Prevention Bureau rules.

## UQ-229 Tear-gas devices in 1926-27: makers and civilian sale (P2) — partly answered

- **Makers and the institutional market.** Federal Laboratories, Inc. of Pittsburgh, with a Chicago branch office, advertised tear-gas installations to banks.
  - ABA Banking Journal, October 1926 (`sim_american-bankers-association-aba-banking-journal_1926-10_19_4`); Burroughs Clearing House, January 1927 (`sim_burroughs-clearing-house_1927-01_11_4`); **excerpt-read**.
  - The advertisements claimed "hundreds of banks" protected, endorsement by the Underwriters' Laboratories, and lower bank insurance rates.
- Lake Erie Chemical Co. of Cleveland appears in 1928 trade-show reports (**snippet**).
- **Non-police use in Chicago.** Tribune 27 September 1926 (`_1926-09-27_85_232`; **excerpt-read**): the county highway police chief used tear gas in a Blue Island inn raid.
- A 1928 dealer (Weisbrod) claimed to sell tear-gas bombs in New York (UQ-052).
- **Queries run:** `"tear gas"` (Tribune 1926-27; 31 hits); `("lake erie chemical" OR "federal laboratories") AND year:[1925 TO 1928]` (all archive.org; 131 hits).
- **Not documented:** sale to private individuals in Chicago.
- The Tribune "specialty salesmen to sell tear gas" advertisement first found is a misfiled 1933 issue and was discarded.
- Recorded descriptively; no device detail.
- **Best remaining route.** Federal Laboratories catalogues (1927); Chicago classified directory.

## UQ-230 Chicago gun clubs and rifle clubs (P3) — narrowed

- The Lincoln Park Gun Club was a lakefront landmark (Tribune 1 May 1927, `_1927-05-01_86_18`; **snippet**).
- **Queries run:** `"gun club" AND trap` (Tribune 1927; 5 hits); `"rifle club"` (Tribune 1927; 1 hit).
- **Not found:** dues and membership.
- **Best remaining route.** National Rifle Association club lists in *The American Rifleman* (1927); Amateur Trapshooting Association registers.

## UQ-231 Toy cap pistols and the Chicago prohibition (P3) — partly answered

- **Retail presence.** Toy pistols were sold with July 4 fireworks in 1927. Tribune 6 July 1927 (`_1927-07-06_86_160`; **snippet**): "fire crackers, cannon crackers, toy pistols, and toy cannons".
- Children were seen "firing cap pistols at one another" (Tribune 18 July 1926, `_1926-07-18_85_29`; **snippet**).
- **Enforcement of s. 1229:** not found.
- **Queries run:** `"cap pistols"` (Tribune 1926-28; 1 hit); `"toy pistols" AND ordinance` (Tribune 1925-28; 4 hits, including the 1927 item).
- **Best remaining route.** Tribune of late June 1927 on Fourth of July fireworks enforcement.

## UQ-243 Police use of the daily pawn reports (P3) — still open

- **Queries run:** `"pawnshop detail"` (Tribune 1925-29; 1 hit, irrelevant); `pawnshop AND (detail OR squad OR "pawn tickets") AND police AND collection:pub_chicago-daily-tribune AND year:1927`, 6 hits. None is relevant.
- **Best remaining route.** The police annual report (UQ-186); Illinois Crime Survey (1929), chapter on police.

## UQ-244 Armoured car and payroll delivery services (P2) — narrowed

- **Tribune, 16 March 1927** (`_1927-03-16_86_64`; **excerpt-read**): income-tax receipts, once gathered, were "conveyed to an armored car outside the federal building and then to the" Federal Reserve bank. This is armoured-car use for federal cash in 1927.
- **Queries run:** `"armored car"` (Tribune 1927; 6 hits, the others military); `(brinks OR "brink's" OR "payroll") AND "armored"` (Tribune 1926-28; 48 hits, no fleet or charge figures seen).
- **Still open:** Brink's fleet size and charges.
- **Best remaining route.** Brink's company history; Tribune payroll-robbery reports, 1927.

## UQ-267 Who paid for elementary textbooks, 1927 (P3) — still open

- **Queries run:** `"free textbooks" AND schools` (Tribune 1926-28; 2 hits, irrelevant); `textbooks AND (parochial OR "board of education") AND (free OR purchase OR pupils)` (Tribune 1927; 31 hits, nothing settling who paid in those reviewed).
- **Best remaining route.** Board of Education *Proceedings* 1927 (free textbook policy); Catholic school board reports.

## UQ-279 Civic Opera box subscriptions, 1927 (P3) — narrowed

- **Queries run:** `"civic opera" AND boxes AND subscription` (Tribune 1927; 95 hits); `"civic opera" AND ("box holders" OR "boxholders") AND collection:pub_chicago-daily-tribune AND year:[1926 TO 1928]`, 46 hits.
- The Tribune printed lists of boxholders in society coverage (for example 2 and 11 December 1926, `_1926-12-02_85_289`, `_1926-12-11_85_297`; **snippet**: "The boxholders included Mrs. Frederic W. Upham, Mrs. Cyrus Bent[ley]").
- A 1926 Auditorium advertisement offered "Good Seats Always at $1, $1.50, $2" (30 November 1926, `_1926-11-30_85_287`; **snippet**; this is likely for a non-opera attraction at the Auditorium, not a box price).
- **Not found:** box subscription price.
- **Best remaining route.** Read the season-opening society pages of November 1927; Chicago Civic Opera prospectus.

## UQ-282 Debutante and society-season costs, 1927 (P3) — still open

- **Queries run:** `debutante AND (ball OR tea) AND cost` (Tribune 1926-28; 404 hits); `(debut OR debutante) AND (cost OR "thousands of dollars" OR expense) AND "coming out"` (Tribune 1927; 48 hits). No costs in the hits reviewed.
- **Best remaining route.** Zorbaugh (SRC-DOM-030) Gold Coast chapters; the 1927 Chicago *Social Register* (library copy).

---

## Owner-decision check

No finding contradicts an owner decision.

- **Uniforms.** The letters support the existing police defaults, and fit "unlawful but tolerated" and the decision that police are not issued a blackjack by default. The city supplied star, shield and club; the "club" is the baton, not a blackjack.
- **Thompsons.** The Thompson timing (departmental only from November 1927) is unaffected.
- **Policewomen.** That policewomen were armed is consistent with "few policewomen". The appropriation cap was 30.
- **Body armour.** The vest evidence revises a research judgement in the protective-equipment README ("mostly legend"), not an owner decision.

## Visual note (text only)

- **Patrolman, late 1927.** A new winter uniform, bought with his own money, with a hat ($2.50) and, in an outlying district, a long regular overcoat ($55) rather than the traffic division's pattern. The star, shield and club are city issue.
- **Policewoman at a South Park beach, 1926-27.** She is enforcing the skirt rule on one-piece suits.
- **Palmer House elevator, February 1927.** Shown only through text or narration. No caricature imagery.
- **Bank lobby with a tear-gas installation notice.** Description only, no mechanism.
- **Beauty products.** Advertised bleaching preparations are never shown (owner decision).

## Game-design note

Proposal only (follows owner-approved direction in design/equipment-and-possessions.md: money as means and obligations, significant purchases read against labour time; no mechanics).

- A patrolman's uniform renewal is an obligation imposed by each new chief. A $55 overcoat is about two weeks of an unskilled man's pay, and over a quarter of a patrolman's $200 month. This makes police money pressures concrete without any rule.
- The $6 bootleg pint (an officials' estimate) is about 12 hours of unskilled labour.
