# R1 work plan (EQT-090)

Status: 2026-12-06. The 240 questions triaged R1 in [README.md](README.md), grouped into six packages of similar size, one agent each. The packages share no question, so they can run in parallel. Each agent writes its findings as register candidates in its own directory (per [../agent-brief.md](../agent-brief.md)); the coordinator updates `unresolved-questions.md`.

## Shared method

- **Full-text search.** `https://archive.org/services/search/beta/page_production/?service_backend=fts&user_query=<url-encoded query>&hits_per_page=50`. Boolean AND/OR, quoted phrases, `year:[1925 TO 1929]`, `collection:pub_chicago-daily-tribune`. In the tables `TRIB` stands for `AND collection:pub_chicago-daily-tribune`.
- **Tribune issues.** Identifiers `per_chicago-daily-tribune_1927-MM-DD_86_NNN`. Read prices and figures from page images (`archive.org/download/<id>/page/n<N>_w1600.jpg`, page found with `<id>_hocr_pageindex.json.gz` and `<id>_hocr_searchtext.txt.gz`); OCR digits are unreliable, so cite the image when you have seen it.
- **Council journals.** Collapse whitespace (including non-breaking spaces) before matching.
- **Case law.** `static.case.law/<reporter>/<vol>/cases/NNNN-01.json` or `static.case.law/<reporter>/<vol>.zip`; reporters `ill`, `ill-app`, `ind`, `us`.
- **Census.** `https://www2.census.gov/library/publications/decennial/1930/` and the 1926 religious bodies and 1929 distribution volumes beside it.
- **Black press.** Pittsburgh Courier 1927 is on archive.org (53 issues); the Chicago Defender is not (owner request REQ-DEFENDER). Say which paper a finding comes from; the Courier is national, not Chicago, evidence.
- **Access honesty.** Record the access you actually had (full text, page image, snippet). A question closes only on a source read; a failed search is recorded as a narrowing, with the queries run.
- **Stop rule.** About 20 minutes per priority 3 question. If the named searches fail, record them and move on; the fallback column says which owner request would cover it.

## Packages

| Package | Theme | Size |
|---|---|---|
| A | Tribune 1927 advertisements and classifieds: prices, rents and posted wages | 40 |
| B | Tribune and Black-press news: police practice, city services, race and dates | 42 |
| C | Law and city government: Council journals, Corporation Counsel, case law, Crime Survey | 33 |
| D | Trade and professional journals: utilities, communications, safety, medicine, firearms, labour | 44 |
| E | Catalogues and consumer trade press: retail, music, film, photography, outfitting, occult | 36 |
| F | Government statistics, institutional reports and social surveys | 45 |

## Package A: Tribune 1927 advertisements and classifieds: prices, rents and posted wages

40 questions (P1 0, P2 9, P3 31).

Main sources: Complete 1927 Chicago Daily Tribune on archive.org (collection `pub_chicago-daily-tribune`), full-text search, then page images for every price.

Work the priority 1 and 2 rows first.

| UQ ID | P | Question | Searches and sources | Fallback |
|---|---|---|---|---|
| UQ-007 | 2 | Army and Navy surplus in Chicago | FTS `"army and navy" AND store AND helmets TRIB AND year:[1925 TO 1929]` (probe: 46 hits, e.g. 1925-10-13, 1928-01-16); `"army goods" TRIB AND year:1927` (probe: 2 hits, 1927-02-20, 1927-06-23); `"trench knives" TRIB AND year:[1925 TO 1929]`. Read the ads from page images for addresses and prices. | - |
| UQ-012 | 3 | Spectacles: where bought and at what price | FTS `spectacles AND examined TRIB AND year:1927` (probe: 41 hits, e.g. 1927-01-05, 1927-03-11); `glasses AND "eyes examined" AND "$" TRIB AND year:1927`; department-store optical-counter ads. | - |
| UQ-019 | 3 | Renting evening clothes and other goods | FTS `"dress suits" AND rent TRIB AND year:1927`; `tuxedo AND rental TRIB AND year:1927`; `typewriters AND rent AND "per month" TRIB AND year:1927`; `auction AND furniture TRIB AND year:1927`. | - |
| UQ-026 | 2 | Loop department-store clothing prices | FTS per store in 1927 Sunday Tribunes: `"carson pirie scott" AND dresses TRIB AND year:1927`, same for "mandel brothers", "the fair", "marshall field", "goldblatt"; read prices from page images for spring and fall sales. | - |
| UQ-028 | 3 | Laundry, pressing and shoe repair | FTS `"cleaned and pressed" TRIB AND year:1927`; `"half soles" TRIB AND year:1927`; `laundry AND "per pound" TRIB AND year:1927`. | - |
| UQ-035 | 2 | Chicago retail prices for revolvers and ammunition | FTS `revolvers AND "von lengerke" TRIB AND year:1927`; `revolver AND cartridges AND "$" TRIB AND year:1927`; read ads from page images. | - |
| UQ-066 | 3 | Primus stove price and stockists | VL&A 1926 OCR "primus"; FTS `primus AND stove TRIB AND year:1927`. | - |
| UQ-070 | 3 | Marshall Field's 1927 camping pages | FTS `"marshall field" AND tents TRIB AND year:1927` (May-June). | - |
| UQ-092 | 3 | Messenger pay and transport | FTS `"messenger boys" AND "per week" TRIB AND year:1927`; Children's Bureau publications on messengers on archive.org. | - |
| UQ-094 | 3 | Prices of other receiving sets | FTS `"all electric" AND radio AND "$" TRIB AND year:1927`; `"crystal set" TRIB AND year:1927`; Talking Machine World 1927 (`talkingmachinewo23bill`). | - |
| UQ-101 | 3 | A 1927 Chicago street guide or map | FTS `"street guide" AND chicago TRIB AND year:1927`; Rand McNally guide ads. | - |
| UQ-106 | 3 | The Band-Aid in Chicago drugstores | FTS `"band-aid" TRIB AND year:[1926 TO 1928]` (Walgreen and Liggett drug ads). | - |
| UQ-118 | 3 | Hertz Driv-Ur-Self rates | FTS `"driv-ur-self" TRIB AND year:1927`. | - |
| UQ-119 | 3 | Lake steamer lines and fares | FTS `goodrich AND steamship AND fare TRIB AND year:1927`; `"graham & morton" TRIB AND year:1927`. | - |
| UQ-124 | 3 | Garage, parking and repair costs | FTS `garage AND "per month" TRIB AND year:1927` (classifieds); `parking AND "per day" TRIB AND year:1927`. | - |
| UQ-132 | 3 | Ronson's automatic lighter | FTS `ronson AND lighter TRIB AND year:[1927 TO 1928]`; Google Patents for the Ronson "Banjo" patent date. | - |
| UQ-139 | 3 | Alarm and central-station companies | FTS `"burglar alarm" AND ("central station" OR protection) TRIB AND year:1927`; `"american district telegraph" AND chicago AND year:1927`. | - |
| UQ-140 | 3 | Safe deposit box rent | FTS `"safe deposit" AND "per year" TRIB AND year:1927` (probe: 20 hits, e.g. 1927-01-05, 1927-07-12). | - |
| UQ-164 | 2 | Ice prices and delivery | FTS `ice AND "per hundred" TRIB AND year:1927`; BLS retail price bulletins on FRASER for any ice series; ice company ads (City Ice, Consumers). | - |
| UQ-165 | 3 | Price of the GE refrigerator | FTS `"general electric refrigerator" TRIB AND year:[1927 TO 1928]`. | - |
| UQ-168 | 2 | Hotel rooms and rates | FTS `hotel AND "rooms with bath" AND "$" TRIB AND year:1927`; hotel ads by class (Loop, apartment hotels, men's hotels). | REQ-HOTEL |
| UQ-169 | 3 | Movie-palace cooling | FTS `theatre AND ("cooled by" OR refrigerated) TRIB AND year:1927`. | - |
| UQ-177 | 2 | Domestic servants' wages | FTS `"general housework" AND "$" AND week TRIB AND year:1927` (help-wanted); Current History May 1927 (archive.org) for E. M. Smith. | - |
| UQ-206 | 3 | Hunting and fishing guides' rates and season earnings | FTS `guides AND "per day" AND (wisconsin OR minnesota) TRIB AND year:1927` (resort ads). | - |
| UQ-223 | 2 | Weekly furnished-room rents by district | FTS `"furnished rooms" AND "per week" TRIB AND year:1927` (classifieds by district: North Side, South Side, West Side). | - |
| UQ-238 | 3 | Travelers' cheque fees and Chicago sellers | FTS `"travelers cheques" TRIB AND year:1927` (probe: 17 hits, e.g. 1927-02-16, 1927-07-19). | - |
| UQ-246 | 3 | Very signal pistols in Chicago | FTS `"very pistol" OR "signal pistol" TRIB AND year:[1925 TO 1928]`. | - |
| UQ-250 | 3 | Canoe prices and boat liveries | FTS `canoes AND "$" TRIB AND year:1927`; `"boats for hire" OR "boat livery" TRIB AND year:1927`. | - |
| UQ-251 | 3 | Chauffeur's livery: cut, colour, price and who paid | FTS `chauffeurs AND (livery OR uniforms) AND "$" TRIB AND year:1927`. | - |
| UQ-260 | 3 | Chicago dental fees | FTS `painless AND dentist TRIB AND year:1927` (probe: 20 hits, e.g. 1927-02-20, 1927-04-10). | - |
| UQ-268 | 3 | Children's fares and picture-show prices in Chicago, 1927 | FTS `"children 10c" OR "children 10 cents" TRIB AND year:1927` (neighbourhood theatre ads); Council journals for the Surface Lines children's fare. | - |
| UQ-272 | 2 | Chicago lunchroom menu prices in 1927 | FTS `"thompson's restaurants" TRIB AND year:1927` (probe: 1 hit, 1927-06-17); `raklios TRIB AND year:1927`; menu prices quoted in news stories. | - |
| UQ-273 | 3 | Mourning goods and cemetery costs in 1927 Chicago | FTS `mourning AND crepe AND "$" TRIB AND year:1927`; `"cemetery lots" AND "$" TRIB AND year:1927`; FTS for Gebhart *Funeral Costs* (1928) text. | - |
| UQ-274 | 3 | Chicago fur storage rates, 1927 | FTS `"fur storage" TRIB AND year:1927` (probe: 26 hits, e.g. 1927-05-07, 1927-05-15, 1927-05-31). | - |
| UQ-275 | 3 | Top Chicago houses' prices for sterling, Paris models and pearls | FTS `pearls AND necklace AND "$" TRIB AND year:1927` (Field's, Peacock, Spaulding); `sterling AND flatware AND "$" TRIB AND year:1927`. | - |
| UQ-277 | 3 | Sable and chinchilla coats in Chicago, 1927 | FTS `(sable OR chinchilla) AND coat TRIB AND year:1927` (December furrier ads), read from page images. | - |
| UQ-280 | 2 | A private family chauffeur's wage in Chicago, 1925-1929 | FTS `chauffeur AND "situations wanted" TRIB AND year:1927` (probe: 136 hits); help-wanted for private chauffeurs. | - |
| UQ-281 | 3 | Duesenberg and Rolls-Royce of America prices, and delivered Chicago prices | FTS `duesenberg TRIB AND year:1927` (January auto-show week); Motor Age 1927 price lists for f.o.b. prices. | - |
| UQ-284 | 3 | Installed price of a domestic oil burner and the cost of fuel oil in Chicago, 1927 | FTS `"oil burner" AND installed AND "$" TRIB AND year:1927`; `"fuel oil" AND gallon TRIB AND year:1927`. | - |
| UQ-285 | 3 | The full New York-Chicago fare by the Twentieth Century Limited | FTS `"twentieth century limited" AND "extra fare" TRIB AND year:1927` (probe: 2 hits, 1927-01-14, 1927-11-22); *Summer tours under escort* 1927. | REQ-HATHI-GUIDE |

## Package B: Tribune and Black-press news: police practice, city services, race and dates

42 questions (P1 2, P2 18, P3 22).

Main sources: Tribune 1920s issues (full-text search), Pittsburgh Courier 1927 on archive.org (53 issues, `per_pittsburgh-courier_pittsburgh-courier_1927-*`), Field Museum and other reports only where named.

Work the priority 1 and 2 rows first.

| UQ ID | P | Question | Searches and sources | Fallback |
|---|---|---|---|---|
| UQ-004 | 1 | Chicago patrolmen's uniforms and revolvers: who paid? | FTS `policemen AND uniforms AND "own expense" TRIB AND year:[1924 TO 1929]` (probe: 38 hits, incl. 1924-02-11 and 1929-12-31); then `policemen AND revolvers AND (furnish OR "buy their own") TRIB AND year:[1924 TO 1929]`; check the 1927 appropriation ordinance (Council journal vol. 103 pp. 5171-5306) for any uniform or arms line. | REQ-CPD |
| UQ-005 | 2 | Police department holdings: long guns, armour, gas equipment, restraints | FTS `"tear gas" TRIB AND year:[1926 TO 1927]` (probe: 31 hits, e.g. 1927-03-08, 1927-04-14); `"machine guns" AND police AND (bought OR purchased) TRIB AND year:[1925 TO 1928]`; Council journals vols 101-104 for "machine guns", "armored", "shotguns" purchase orders. | REQ-CPD |
| UQ-020 | 3 | Fencing in Chicago | FTS `fencing AND foils AND club TRIB AND year:1927` (Illinois Athletic Club, Chicago Athletic Association, Turnvereine); Spalding Bros catalog 1927 (`spalding-bros-catalog-1927`, open) for masks and jackets. | - |
| UQ-021 | 3 | Lodge regalia and fraternal swords | Pittsburgh Courier 1927 (53 issues on archive.org, `per_pittsburgh-courier_pittsburgh-courier_1927-*`) FTS `regalia AND "prince hall"`; FTS `regalia AND chicago AND (lodge OR "knights of columbus") AND year:[1924 TO 1929]` for supplier ads. | - |
| UQ-029 | 3 | The "open galoshes" origin of "flapper" | FTS `flapper AND galoshes AND year:[1919 TO 1923]` across archive.org; note earliest dated pairing; compare with earlier "flapper" uses (pre-1915) to test the story. | - |
| UQ-030 | 2 | Black-owned beauty and hair-care businesses | Pittsburgh Courier 1927 FTS `(poro OR overton OR "kashmir" OR "walker") AND chicago`; Black-press advertising for Chicago firms (Overton Hygienic, Kashmir Chemical, Valmor). Defender (REQ-DEFENDER) would add Chicago-only shops. | REQ-DEFENDER |
| UQ-032 | 3 | Bathing-suit rules on Chicago beaches | FTS `"bathing suits" AND beach AND (rules OR censor) TRIB AND year:[1925 TO 1928]`; South Park and Lincoln Park commissioners' annual reports on archive.org if found. | - |
| UQ-036 | 3 | Auto-Ordnance price lists and the "Chicago typewriter" | FTS `"chicago typewriter" AND year:[1925 TO 1935]` for earliest dated print use; Auto-Ordnance 1926-27 price lists are not online (accept as unknown if not found). | - |
| UQ-045 | 2 | Police blackjacks | FTS `policeman AND blackjack TRIB AND year:1927` (probe: 9 hits, e.g. 1927-03-20, 1927-09-13); authority is settled by the owner ruling (unlawful but tolerated), so this checks practice only. | - |
| UQ-052 | 2 | Chicago reports of bullet-proof vests, 1920–29 | FTS `"bullet proof vest" TRIB AND year:[1920 TO 1929]` and `"bulletproof" AND vest TRIB AND year:[1920 TO 1929]`; read the hits for demonstrations and police purchases. | - |
| UQ-059 | 3 | The Harding armour collection | FTS `harding AND armor AND collection TRIB AND year:[1925 TO 1930]`. | - |
| UQ-062 | 2 | Tourist camps: fees, rules and exclusion | Pittsburgh Courier 1927 FTS `"tourist camp" OR resort AND (barred OR refused)`; FTS `"tourist camp" AND fee AND (wisconsin OR michigan) TRIB AND year:1927`. | - |
| UQ-093 | 3 | Cable and transatlantic telephone rates | FTS `"transatlantic telephone" AND rate TRIB AND year:1927` (service opened January 1927); `cablegram AND "per word" AND year:1927`. | - |
| UQ-100 | 2 | Newspaper street prices | Tribune mastheads: FTS `"price two cents" TRIB AND year:1927` (probe: 116 hits); other dailies' prices from Editor & Publisher 1927 and street-price stories. | - |
| UQ-104 | 2 | Chicago ambulance providers and fees | FTS `ambulance AND "funeral" AND service TRIB AND year:1927`; `"ambulance service" AND "$" TRIB AND year:1927`; Cook County Hospital reports if found. | - |
| UQ-117 | 2 | Chicago taxicab fares | FTS `checker AND taxicab AND "per mile" TRIB AND year:1927` (probe: 11 hits, e.g. 1927-03-10, 1927-06-04, 1927-08-27). | - |
| UQ-120 | 3 | Chicago Municipal Airport | FTS `"municipal airport" AND dedicated TRIB AND year:1927` (probe: 6 hits, 1927-10-10, 1927-12-12, 1927-12-17). | - |
| UQ-126 | 3 | Horses in Chicago in 1927 | FTS `horses AND chicago AND census TRIB AND year:[1925 TO 1930]`; 1930 census of agriculture or "animals not on farms" tables on www2.census.gov. | - |
| UQ-141 | 2 | Prohibition-era retail prices | FTS `prescription AND whisky AND pint TRIB AND year:1927`; `"near beer" AND price TRIB AND year:1927`; `"hip flasks" TRIB AND year:1927`. | - |
| UQ-143 | 3 | End of Bertillon measurement by Chicago police | FTS `bertillon TRIB AND year:[1925 TO 1929]` (probe: 14 hits, incl. 1927-08-22). | REQ-CPD |
| UQ-147 | 2 | A Chicago firearms examiner in 1927 | FTS `ballistics AND coroner TRIB AND year:[1927 TO 1929]` (probe: 12 hits, 1929-04-16, 1929-12-24); Illinois Crime Survey 1929 on the coroner. | - |
| UQ-152 | 2 | Spiritualist churches in Chicago | FTS `spiritualist AND church TRIB AND year:1927` (Saturday church notices); `spiritualist AND seance TRIB AND year:1927` (probe: 1 hit, 1927-03-06). | - |
| UQ-153 | 2 | Jewish ritual objects and sacramental wine | FTS `"sacramental wine" AND (rabbi OR permit) TRIB AND year:[1925 TO 1928]`; FLPS Jewish group for ritual-goods dealers. | - |
| UQ-155 | 2 | Moorish Science Temple material culture | FTS `"moorish science" AND year:[1926 TO 1930]` (probe: 31 hits); Pittsburgh Courier 1927-29. | REQ-DEFENDER |
| UQ-160 | 3 | Houdini's Chicago seance accounts | FTS `houdini AND seance TRIB AND year:[1920 TO 1926]`. | - |
| UQ-161 | 3 | Test sittings in Chicago | FTS `medium AND seance AND (test OR expose) TRIB AND year:1927`. | - |
| UQ-172 | 2 | The Chicago Real Estate Board's 1927 covenant campaign | FTS `"real estate board" AND restriction AND colored TRIB AND year:1927` (probe: 24 hits, e.g. 1927-02-12, 1927-08-31, 1927-09-13). | - |
| UQ-173 | 2 | Chicago teachers' salaries | FTS `"salary schedule" AND teachers TRIB AND year:1927` (probe: 6 hits, 1927-01-22, 1927-05-07, 1927-05-19); Council/Board budget figures. | REQ-BOARDED |
| UQ-179 | 3 | Sears' and Ward's first retail stores | FTS `sears AND "retail store" AND homan TRIB AND year:[1925 TO 1926]`; `"montgomery ward" AND "retail store" AND year:[1926 TO 1927]`. | - |
| UQ-184 | 2 | Pistol purchase permits and dealer licences issued, 1926-27 | FTS `permits AND revolvers AND police AND issued TRIB AND year:[1926 TO 1928]` (probe: 195 hits, e.g. 1926-03-31, 1926-12-16). | REQ-CPD |
| UQ-189 | 3 | Policewomen's dress, equipment and powers | FTS `policewomen AND uniform TRIB AND year:[1926 TO 1928]` (probe: 23 hits, e.g. 1926-12-28, 1927-08-28). | REQ-CPD |
| UQ-190 | 1 | Loop hotels and Black guests in 1927 | FTS `hotel AND "civil rights" AND negro TRIB AND year:1927` (probe: 4 hits, 1927-06-14, 1927-08-20, 1927-11-16); CAP `ill-app` 1925-30 Civil Rights Act suits against hotels; Pittsburgh Courier 1927. | REQ-DEFENDER |
| UQ-217 | 3 | Pneumatic tube mail in Chicago during 1927 | FTS `"pneumatic tube" AND mail TRIB AND year:1927` (probe: 1 hit, 1927-01-14). | - |
| UQ-224 | 3 | Gas plates and canned heat in rented rooms | FTS `"gas plates" TRIB AND year:[1925 TO 1928]` (probe: 9 hits, incl. 1927-04-13); Council journals for the section. | REQ-MC1922 |
| UQ-229 | 2 | Tear-gas devices in 1926-27: makers and civilian sale | FTS `"tear gas" TRIB AND year:[1926 TO 1927]` (probe: 31 hits); FTS `"lake erie chemical" OR "federal laboratories" AND year:[1925 TO 1928]`. | - |
| UQ-230 | 3 | Chicago gun clubs and rifle clubs | FTS `"gun club" AND trap TRIB AND year:1927`; `"rifle club" TRIB AND year:1927`. | - |
| UQ-231 | 3 | Toy cap pistols and the Chicago prohibition | FTS `"cap pistols" TRIB AND year:[1926 TO 1928]` (probe: 1 hit, 1926-07-18); `"toy pistols" AND ordinance TRIB AND year:[1925 TO 1928]`. | - |
| UQ-243 | 3 | Police use of the daily pawn reports | FTS `"pawnshop detail" TRIB AND year:[1925 TO 1929]`; `pawn AND detail AND police TRIB AND year:1927` (probe: 189 noisy hits). | REQ-CPD |
| UQ-244 | 2 | Armoured car and payroll delivery services | FTS `"armored car" TRIB AND year:1927` (probe: 6 hits, 1927-08-19, 1927-12-17). | - |
| UQ-267 | 3 | Who paid for elementary textbooks in Chicago, 1927 | FTS `"free textbooks" AND schools TRIB AND year:[1926 TO 1928]`. | REQ-BOARDED |
| UQ-279 | 3 | Chicago Civic Opera box subscriptions, 1927 | FTS `"civic opera" AND boxes AND subscription TRIB AND year:1927` (probe: 95 hits, e.g. 1927-11-10, 1927-12-15). | - |
| UQ-282 | 3 | Debutante and society-season costs, 1927 | FTS `debutante AND (ball OR tea) AND cost TRIB AND year:[1926 TO 1928]`; Zorbaugh Gold Coast chapter; Social Register Chicago 1921 for membership pattern. If no costs, accept as unknown. | - |

## Package C: Law and city government: Council journals, Corporation Counsel, case law, Crime Survey

33 questions (P1 0, P2 18, P3 15).

Main sources: Council journals `proceedingsofcit87chic`-`104chic` (1927 appropriation ordinance vol. 103 pp. 5171-5306), Corporation Counsel `chicagocorporationcounsel1872-1984` files opcorca0011-0017, Caselaw Access Project (`static.case.law/{ill,ill-app,ind,us}`), *Illinois Crime Survey* 1929 (`illinoiscrimesur00illi`), the *Smith v. Illinois Bell* record (`micro_IA40386007_0431`).

Work the priority 1 and 2 rows first.

| UQ ID | P | Question | Searches and sources | Fallback |
|---|---|---|---|---|
| UQ-008 | 2 | Pawnbroking and the secondhand clothing trade | Council journals 1919-28 (proceedingsofcit87chic-104chic) for "pawnbroker" ordinances and licence fees; Corporation Counsel opcorca0011-0017 for "pawnbroker"/"loan" opinions; FTS `pawnbrokers AND interest AND ordinance TRIB AND year:[1926 TO 1928]` for practice. | - |
| UQ-022 | 2 | Weapon types in Chicago homicides and assaults, 1926–27 | Illinois Crime Survey 1929 (`illinoiscrimesur00illi`, open), homicide chapter: weapon tables for Cook County 1926-27; Tribune annual crime summary FTS `homicides AND knife AND revolver AND coroner TRIB AND year:[1927 TO 1928]` (probe: 1 hit, 1928-01-15). | REQ-HOMICIDE |
| UQ-033 | 2 | Illinois machine-gun law before 1931 | FTS `"machine gun" AND bill AND springfield TRIB AND year:[1927 TO 1931]`; CAP `ill` vols ~340-365 for "machine gun" act citations (date of enactment). | - |
| UQ-034 | 3 | Alderman Toman's 1926 orders on firearm advertising and silencers | Council journal vols 102-104 index and text: "Toman", "silencer", "firearms advertising" (collapse whitespace before matching). | - |
| UQ-038 | 3 | Text of the 1926 Uniform Firearms Act draft | FTS `"uniform firearms act" AND year:[1926 TO 1927]` (ABA Journal `sim_aba-journal_*`; Handbook of the National Conference of Commissioners on Uniform State Laws 1926). | - |
| UQ-039 | 3 | Canadian firearms law in force in 1927 | FTS `"revised statutes of canada" AND pistol AND year:1927` (RSC 1927 c. 36, ss. 118-125); Canadiana/archive.org copies of the Criminal Code. | - |
| UQ-040 | 2 | Indiana firearms law in 1927 | CAP Indiana reports (`static.case.law/ind/` and `ind-app/`) 1925-31 for cases quoting the 1925 pistol act; FTS `indiana AND "pistol" AND "1925" AND act AND year:[1925 TO 1929]`. | - |
| UQ-042 | 2 | Illinois deadly weapons act amendments, 1923 and 1927 | CAP `ill` and `ill-app` 1927-35: search "Deadly Weapons" for cites to "as amended" with approval dates; FTS `"deadly weapons" AND "approved june" AND illinois AND year:[1927 TO 1928]` (probe: 12 hits incl. proceedingsofcit104chic). | REQ-HATHI-IL |
| UQ-043 | 3 | Criminal Code s. 56 and knife display | CAP `ill-app` vols for 1925-29: full-text search "section 56" with knife/display. | - |
| UQ-044 | 3 | Trench knives and the knuckles ban | CAP `ill`/`ill-app` 1920-35: "trench knife", "knuckles". If nothing, accept as unknown (GM grey area). | - |
| UQ-054 | 2 | Illinois Occupational Disease Act enforcement | CAP `ill` 1920-30 for "Occupational Diseases Act" (amendment dates, enforcement cases); FTS `"occupational disease" AND illinois AND inspector AND year:[1925 TO 1928]`. | - |
| UQ-076 | 2 | Police call boxes in 1927 | 1927 appropriation ordinance (vol. 103 pp. 5171-5306): Police and Gas and Electricity lines for police telegraph; FTS `"police boxes" TRIB AND year:[1926 TO 1928]` (probe: 1 hit, 1928-07-10). | REQ-CPD |
| UQ-078 | 2 | Professional licensing: physicians, nurses, barbers | Illinois Medical Journal 1927 (open) and CAP for the Medical Practice Act, Nurse Practice Act, Barbers Act; Bulletin of the Department of Registration and Education on archive.org (`bulletinstateofi2019illi` and later). | - |
| UQ-083 | 3 | Weights-and-measures inspection | 1927 appropriation ordinance (Inspector of Weights and Measures staff); FTS `"weights and measures" AND inspector TRIB AND year:1927`. | - |
| UQ-109 | 2 | Narcotics and syringes | FTS `hypodermic AND syringe AND illinois AND sale AND year:[1920 TO 1929]` (probe: 4,086 hits, JAMA 1926-07-17 first); Treasury narcotic regulations 1927 (United States Daily); CAP for any Illinois syringe statute. | - |
| UQ-142 | 2 | The Chicago Police Bureau of Identification | 1927 appropriation ordinance (vol. 103 pp. 5171-5306): Bureau of Identification positions; FTS `"bureau of identification" AND fingerprints TRIB AND year:[1926 TO 1928]`. | REQ-CPD |
| UQ-144 | 3 | The Illinois notary statute | CAP `ill`/`ill-app` 1920-30 "notary public" seal and bond; FTS `illinois AND "notaries public" AND bond AND year:[1925 TO 1928]`. | REQ-HATHI-IL |
| UQ-146 | 3 | Changes to prescription Form 1403 | FTS `"form 1403" AND year:[1925 TO 1928]`; United States Daily 1927 prohibition regulations. | - |
| UQ-166 | 2 | Chicago building code on fire safety | Council journals 1925-28 for building-code amendments (fire escapes, standpipes, sprinklers); FTS `"fire escapes" AND ordinance AND chicago AND year:[1925 TO 1928]`. | - |
| UQ-178 | 2 | Illinois small-loan law | CAP `ill`/`ill-app` 1917-30 "Small Loans Act" (rate cap); *Ten Thousand Small Loans* (1930, archive.org `tenthousandsmall0000loui`) for Illinois practice. | - |
| UQ-185 | 3 | Gaps in the amendment check of the 1922 code | Council journals vols 102-103 boundary (July-November 1926) and 1924-25 volumes: full-text search with whitespace collapsed for "Section 12" weapons, dress and pawn amendments. | REQ-MC1922 |
| UQ-187 | 2 | Patrolmen and sworn strength in 1927 | 1927 appropriation ordinance (vol. 103 pp. 5171-5306): count of patrolman and sworn positions; *Financial Statistics of Cities* 1927 (`bwb_T4-APT-517`, text downloadable) police employees table. | REQ-CPD |
| UQ-192 | 2 | The Illinois Civil Rights Act, 1911-1927 | CAP `ill` and `ill-app` 1912-28: search "Civil Rights" with hotel, restaurant, theatre; amendments appear in the cited statute history. | - |
| UQ-194 | 2 | How dealers applied the 1925 ban on sales to aliens | CAP `ill`/`ill-app` 1925-31: prosecutions under s. 3 of the 1925 act (sale to aliens). If none, accept as unknown (dealer practice varied). | - |
| UQ-199 | 2 | Rail travel south: Pullman berths, separate coaches and touring bands | State separate-coach statutes via CAP (Ky., Tenn., Miss., etc.); Pittsburgh Courier 1927 FTS `pullman AND berth AND (refused OR jim crow)`. | - |
| UQ-208 | 3 | Illinois hunting licences in 1927 | FTS `"hunting license" AND illinois TRIB AND year:[1926 TO 1927]`; Illinois Department of Conservation reports on archive.org. | - |
| UQ-237 | 3 | Sanborn atlas subscription and correction service | 1927 appropriation ordinance and Council journals: FTS within proceedings for "Sanborn". | - |
| UQ-256 | 3 | A 1927 Illinois or Chicago bar fee schedule | FTS `"fee schedule" AND "chicago bar association" AND year:[1924 TO 1932]` (probe: 9 hits, ABA Journal 1930-08, 1931-01); ISBA proceedings 1924-29 on archive.org. | - |
| UQ-257 | 2 | Chicago detective agencies' charges to private clients | CAP `ill-app` 1920-30: suits by detective agencies for fees ("detective agency", "shadowing", "operatives"). | - |
| UQ-262 | 3 | Enactment year of the Illinois capital-case assigned-counsel fee limits | CAP `ill` 1920-35: cases citing par. 754 or "counsel" fees for indigent capital defendants; statute history in the opinion. | REQ-HATHI-IL |
| UQ-266 | 3 | Child newspaper sellers in 1927 Chicago | FTS `newsboys AND ordinance TRIB AND year:[1925 TO 1928]` (probe: 40 hits); CAP for the 1917 Child Labor Act street-trades section. | - |
| UQ-270 | 2 | Illinois Bell operators' pay in 1927 | *Smith v. Illinois Bell* record (`micro_IA40386007_0431`): operators' wage and "Training Operators" exhibits (probe: operators AND wages hits this item). | - |
| UQ-271 | 3 | Chicago cab drivers' pay or commission in 1927 | CAP `ill` 315 Ill. 235 and related Industrial Commission cases for envelope pay; FTS `"cab drivers" AND (commission OR wages) TRIB AND year:[1926 TO 1928]`. | - |

## Package D: Trade and professional journals: utilities, communications, safety, medicine, firearms, labour

44 questions (P1 2, P2 13, P3 29).

Main sources: archive.org serials (`sim_*`): Electrical World, Telephony, American Gas Association Monthly, Fire Engineering, Coal Age, Editor & Publisher, Marine Review, Engineering News-Record, JAMA, Illinois Medical Journal, Hospital Management, Dental Digest, JAPhA, Bankers Magazine, Hardware Age; Europe PMC for JNMA; Google Patents.

Work the priority 1 and 2 rows first.

| UQ ID | P | Question | Searches and sources | Fallback |
|---|---|---|---|---|
| UQ-010 | 1 | Household electricity in Chicago | Electrical World 1927-28 (`sim_electrical-world_*`): FTS `"commonwealth edison" AND "number of customers" AND year:[1927 TO 1929]` (probe: 248 hits, e.g. 1927-10-29, 1928-05-26) and `"commonwealth edison" AND "direct current"` (probe: 547 hits); look for the company's 1927 annual-report summary (customers, residence customers, DC network extent). | REQ-EDISON |
| UQ-016 | 2 | Introduction dates of post-1927 items that rest on background knowledge | One FTS per item over trade journals, e.g. `kleenex AND year:[1924 TO 1930]`, `"slide fastener" AND trousers AND year:[1925 TO 1937]`, `nylon AND stockings AND year:[1937 TO 1940]`; Google Patents (reachable) for priority dates. | - |
| UQ-024 | 3 | Cash registers, shop fittings and office machines | FTS `"national cash register" AND price AND year:[1926 TO 1928]`; `dictaphone AND price AND year:[1926 TO 1928]`; Hardware Age 1927 (`sim_hardware-age-*`) for shop fittings. Merge with UQ-222. | - |
| UQ-041 | 3 | Introduction dates of common police and pocket arms | FTS `"police positive special" AND year:[1907 TO 1910]`; `"military & police" AND "smith & wesson" AND year:[1899 TO 1902]`; `"remington" AND "model 24" AND year:[1921 TO 1923]`; Colt/S&W catalogues on archive.org. | - |
| UQ-053 | 2 | Chicago Fire Department equipment | Fire Engineering 1926-28 (`sim_fire-engineering_*`): FTS `chicago AND "smoke helmets" AND year:[1925 TO 1929]` (probe: 116 hits, e.g. 1927-03-23, 1927-05-18); look for the CFD annual-report digest; Council 1927 appropriation for Fire Department equipment lines. | REQ-CFD |
| UQ-055 | 3 | National Safety Council material of the 1920s | FTS `"national safety council" AND goggles AND year:[1925 TO 1928]`; Transactions of the NSC Safety Congress on archive.org if found. | - |
| UQ-056 | 3 | Hard hats in Illinois mines and Chicago industry before 1931 | FTS `("hard hat" OR "hard-boiled hat") AND mine AND year:[1919 TO 1931]` (Coal Age, Mining Congress Journal). | - |
| UQ-057 | 3 | Bullard and Mine Safety Appliances catalogues | FTS `"mine safety appliances" AND price AND year:[1924 TO 1929]`; Coal Age ads. | - |
| UQ-058 | 3 | Welding aprons, sleeves and leggings | FTS `welders AND leather AND (sleeves OR leggings OR aprons) AND year:[1924 TO 1929]` (welding trade press). | - |
| UQ-061 | 2 | Language barriers in safety instruction | FTS `"foreign-speaking" AND safety AND year:[1920 TO 1929]`; `safety AND "foreign born" AND instruction AND chicago AND year:[1920 TO 1929]` (NSC transactions, Illinois Steel, International Harvester safety literature). | - |
| UQ-064 | 3 | Halazone in the United States | FTS `halazone AND year:[1919 TO 1928]` (JAMA, American Druggist). | - |
| UQ-077 | 2 | Press credentials and press cameras | Editor & Publisher 1927 (`sim_editor-publisher_1927-*`, 313 hits for title): FTS `chicago AND ("press card" OR "police card")`; FTS `"press cards" AND police TRIB AND year:[1926 TO 1928]`. | - |
| UQ-080 | 3 | Linemen's climbers and belts | Telephony 1927 FTS `"illinois bell" AND (climbers OR "safety belt")`; Electrical World for Commonwealth Edison line crews. | - |
| UQ-089 | 2 | Dial exchanges in 1927 | Telephony 1927 FTS `chicago AND dial AND exchanges AND "illinois bell"`; FTS `dial AND telephone AND exchange TRIB AND year:1927` (probe: 162 hits, e.g. 1927-10-09, 1927-10-16). | - |
| UQ-090 | 3 | First handset mountings | Telephony 1927-28 FTS `handset AND "illinois bell"`; Bell Laboratories Record 1927-28. | - |
| UQ-096 | 3 | Mimeograph and Photostat costs | FTS `mimeograph AND price AND year:[1926 TO 1928]`; `photostat AND chicago AND year:[1925 TO 1928]`. | - |
| UQ-102 | 2 | A later physicians' supply catalogue | Check `illustratedcatalo0000vari` (1924 surgical-supply catalogue; maker not in metadata) and Hospital Management 1925-28 ads (FTS `"V. Mueller" AND surgical AND instruments AND year:[1924 TO 1930]`, probe: 196 hits, e.g. 1925-07-15, 1928-05) for priced lists. | REQ-TRADECAT |
| UQ-103 | 3 | Chicago surgical-supply houses | Illinois Medical Journal 1927 ads for V. Mueller & Co. and Sharp & Smith (addresses, scale). | - |
| UQ-105 | 3 | ECG and X-ray installations | JAMA 1927 "Hospital service in the United States" (`sim_jama_1927-*`); open Chicago hospital annual reports (Presbyterian `annualreportofpr45pres` series) for X-ray and electrocardiograph departments. | - |
| UQ-107 | 3 | Automobile first-aid kits | FTS `"first aid" AND automobile AND kit AND year:[1925 TO 1928]` (Motor Age, drug trade). | - |
| UQ-111 | 3 | Start year of Pyrex laboratory ware | FTS `pyrex AND laboratory AND year:[1915 TO 1916]` (Journal of Industrial and Engineering Chemistry). | - |
| UQ-112 | 3 | Baumanometer and Tycos introduction years | FTS `baumanometer AND year:[1915 TO 1922]`; `tycos AND sphygmomanometer AND year:[1905 TO 1915]`. | - |
| UQ-113 | 2 | Cathode-ray oscillographs in Chicago laboratories | FTS `"cathode ray oscillograph" AND chicago AND year:[1925 TO 1928]` (Physical Review, Bell Laboratories Record, Western Electric News). | - |
| UQ-115 | 1 | Barriers for women, Black, Chinese American and immigrant physicians | Journal of the National Medical Association 1920-30 on PubMed Central (Europe PMC REST API reachable): search `"Provident Hospital" AND Chicago AND PUB_YEAR:[1920 TO 1930]`; Pittsburgh Courier 1927 on Chicago hospital privileges. | REQ-PROVIDENT |
| UQ-125 | 3 | Automobile insurance | FTS `"automobile insurance" AND chicago AND rates AND year:[1926 TO 1928]` (Weekly Underwriter, Spectator). | - |
| UQ-145 | 3 | Watchman's clocks | FTS `"watchman's clock" AND price AND year:[1925 TO 1928]`; insurance trade press on watchman service. | - |
| UQ-163 | 2 | Peoples Gas customers and practice | American Gas Association Monthly 1927-28 (`sim_american-gas_*`): FTS `"peoples gas" AND customers` (probe: 2,701 hits); `"peoples gas" AND "prepayment meters"`. | REQ-UTILITY |
| UQ-167 | 3 | Railway stations | Railway Age 1925 Union Station opening (`sim_railway-age_1925-07-18_79_3`, probe hit); FTS `"union station" AND chicago AND equipment AND year:1925`. | - |
| UQ-176 | 3 | Private-duty nurses' fees | Burgess, *Nurses, Patients and Pocketbooks* (1928; `nursespstientssn0000unse`, text downloadable, HTTP 200): read the private-duty fee tables (Illinois/Chicago). | - |
| UQ-201 | 2 | The Lake Carriers' Association card of wages, 1923-1928 | Marine Review 1923-28 (`marine-review_*`): FTS `"lake carriers" AND wages AND "per month"` (probe: 402 hits for the association's annual report). | - |
| UQ-202 | 2 | Chicago reporters' salaries in 1927 | Editor & Publisher 1925-29 FTS `chicago AND reporters AND salaries`; `"newspaper guild"` is too late (1933). | - |
| UQ-207 | 3 | Great Lakes seamen's papers and the lay-up season | Marine Review 1927 FTS `"lake carriers" AND (certificate OR "welfare plan" OR "discharge book")`; winter lay-up stories. | - |
| UQ-215 | 2 | Private-sector engineers' and draftsmen's salaries in Chicago | Engineering News-Record 1927 FTS `salaries AND draftsmen AND chicago`; ASCE salary survey (1930) on archive.org. | - |
| UQ-219 | 3 | Telephotograph stations and charges in Chicago | Telephony / Bell Laboratories Record 1927 FTS `telephotograph AND chicago AND charge`. | - |
| UQ-222 | 3 | Prices of dictating machines, addressing machines and lantern equipment | FTS `dictaphone AND price AND year:1927`; `addressograph AND price AND year:1927`; `balopticon AND price AND year:1927`. Merge with UQ-024. | - |
| UQ-226 | 3 | Butchers' and packing-house knives in Chicago | Hardware Age 1927 (probe: `"butcher knives"` 465 hits, e.g. 1927-02-10); National Provisioner 1927 for packing-house issue. | - |
| UQ-232 | 3 | Dental, optometric and diagnostic equipment: sources and prices | Dental Digest and Oral Hygiene 1925-28 (probe: `"S. S. White" AND "dental chair"` 42 hits); American Optical ads in optometric press. | - |
| UQ-239 | 3 | Replacement gas-mask canisters: prices and stockists | FTS `canister AND "gas mask" AND price AND year:[1924 TO 1929]` (Coal Age, Fire Engineering, MSA ads). | - |
| UQ-240 | 3 | Night depositories at Chicago banks | Bankers Magazine 1927 (probe: `"night depository"` 96 hits, e.g. 1927-05); FTS `"night depository" TRIB AND year:1927`. | - |
| UQ-255 | 2 | A Chicago physicians' fee bill in force in 1927 | Illinois Medical Journal: FTS `"fee bill" AND "chicago medical society" AND year:[1920 TO 1930]` (probe: 105 hits, incl. IMJ 1927-04 vol. 51 no. 4). | - |
| UQ-259 | 3 | Chicago hospital rates printed for 1927 | Open hospital annual reports for 1926-28 (Presbyterian `annualreportofpr*` series, Michael Reese, St Luke's): room-rate pages. | - |
| UQ-261 | 3 | Lodge, company and works sick-benefit practice in Chicago | CCMC reports (1930-32) on archive.org, industrial medical service volume; Illinois Department of Labor reports if found. | - |
| UQ-264 | 3 | Druggists' incomes and pharmacist registration in Illinois | American Druggist and JAPhA 1927 (`sim_journal-of-the-american-pharmacists-association-japha_1927-*`): FTS `druggist AND income AND chicago`; CAP for the Illinois Pharmacy Act. | - |
| UQ-286 | 2 | Scheduled New York-Chicago air passenger service in 1927 | FTS `"air passenger" AND "new york" AND chicago AND year:1927` (probe: 309 hits: Traffic World 1927-07-16, United States Daily 1927-06-22, Literary Digest 1927-07-23); Aviation 1927 (`sim_aviation-week-space-technology_1927-*`). | - |

## Package E: Catalogues and consumer trade press: retail, music, film, photography, outfitting, occult

36 questions (P1 0, P2 8, P3 28).

Main sources: Ward 106 Baltimore, Ward Portland, Sears 1926, V.L.&A. 1926, Spalding 1927 (`spalding-bros-catalog-1927`), Sears Modern Homes 1927; Jewelers' Circular, Talking Machine World, Music Trade Review, International Musician, Exhibitors Herald 1927, Variety, Stores, Motor Age.

Work the priority 1 and 2 rows first.

| UQ ID | P | Question | Searches and sources | Fallback |
|---|---|---|---|---|
| UQ-013 | 2 | Union cards, lodge cards and carried identity papers | International Musician 1927 (`sim_international-musician_1927-*`, 10 issues found) for Chicago Federation of Musicians closed-shop rules and the paid-up card; FTS `"union card" AND chicago AND year:[1926 TO 1928]`. Card appearance: if no image is found, treat as R4a (generic printed card). | - |
| UQ-015 | 2 | Page-image checks of OCR prices | Read each listed leaf from archive.org page images (`archive.org/download/<id>/page/n<N>_w1600.jpg`); for Ward 106 Baltimore check each leaf (no fixed offset). One agent, mechanical. | - |
| UQ-048 | 3 | Remington scout knife prices | View the cited page image of the wholesale list; FTS `remington AND "scout knife" AND year:[1927 TO 1928]` (Boys' Life) for retail. | - |
| UQ-049 | 3 | The Fly-Lock automatic knife | Google Patents (reachable) "Fly-Lock" knife; FTS `"fly-lock" AND knife`. | - |
| UQ-050 | 3 | Machetes in Chicago | VL&A 1926 catalogue OCR: search "machete"; FTS `machetes TRIB AND year:[1925 TO 1928]`. | - |
| UQ-060 | 3 | Spalding's "Oxygen Mask" and "Oxygen Helmet" | Spalding Bros catalog 1927 (`spalding-bros-catalog-1927`): find the "Oxygen Mask"/"Oxygen Helmet" page and description. | - |
| UQ-063 | 3 | First Coleman camp stove | FTS `coleman AND "camp stove" AND year:[1922 TO 1924]` (Field and Stream, Hardware Age). | - |
| UQ-067 | 3 | Kerosene lantern and canteen prices | Ward 106 Baltimore page image for the cold-blast lantern (OCR garbled); Sears 1926 `catalog1926sear` for comparison. | - |
| UQ-068 | 3 | Pack baskets in the upper Midwest | VL&A 1926 OCR "pack basket"; FTS `"pack basket" AND year:[1924 TO 1929]`. | - |
| UQ-074 | 3 | Climbing equipment in American retail | VL&A 1926 OCR "ice axe", "alpine"; FTS `"ice axe" AND price AND year:[1925 TO 1929]`. | - |
| UQ-097 | 3 | Flash powder, flash guns and photofinishing prices | FTS `"flash powder" AND price AND year:1927`; `photofinishing AND "per roll" TRIB AND year:1927`. | - |
| UQ-098 | 3 | Leica price, cine formats and film | FTS `leica AND price AND year:[1926 TO 1929]`; `pathex AND "9.5" AND year:[1925 TO 1929]`; `cine-kodak AND film AND price AND year:1927`. | - |
| UQ-122 | 3 | Pullman lower-berth rates | *Summer tours under escort* 1927 (`summertoursu240chic1927`, Chicago agency brochure with Pullman fares); FTS `"lower berth" AND detroit TRIB AND year:1927`. | REQ-HATHI-GUIDE |
| UQ-123 | 3 | Motorcycle and bicycle prices | FTS `indian AND scout AND motorcycle AND price AND year:1927` (Motor Age, Motorcycling and Bicycling); `schwinn AND bicycle AND "$" AND year:1927`. | - |
| UQ-129 | 3 | Advertising matchbooks | FTS `"book matches" AND advertising AND year:[1925 TO 1928]` (Printers' Ink, Sales Management). | - |
| UQ-130 | 3 | Walking sticks | Ward 106 and Sears 1926 indexes: "canes"; FTS `"walking sticks" TRIB AND year:1927`. | - |
| UQ-131 | 3 | The "Locktite" tobacco pouch | Google Patents (reachable) for "Locktite" tobacco pouch; FTS `locktite AND pouch AND year:[1926 TO 1928]`. | - |
| UQ-134 | 2 | Dime stores | *Variety goods business* (1926, `varietygoodsbusi00kimu`, open); FTS `woolworth AND "ten cent" AND limit AND year:[1926 TO 1928]`; Kresge ads `kresge TRIB AND year:1927`. | - |
| UQ-137 | 3 | Radium on luminous watch dials | Jewelers' Circular 1927 (`sim_jck_1927-*`) FTS `radium AND dial`. | - |
| UQ-149 | 2 | De Laurence, Scott & Co. in 1927 | FTS `"de laurence, scott" AND year:[1924 TO 1930]` (magazine ads give address); Chicago Social Register/directories not needed. | - |
| UQ-150 | 3 | The Rider (Waite-Smith) deck in Chicago | FTS `"de laurence" AND tarot AND year:[1915 TO 1930]`; `"tarot cards" AND "$" AND year:[1925 TO 1929]`. | - |
| UQ-162 | 3 | Kennard's Volo board | Google Patents (Kennard, Volo); FTS `volo AND board AND year:[1890 TO 1925]`. | - |
| UQ-171 | 3 | Sears Modern Homes 1927 plumbing and heating pages | *Sears Modern Homes 1927* (`SearsModernHomes1927Pg00`, open, catalogs collection): read the plumbing and heating pages. | - |
| UQ-180 | 2 | Department-store charge accounts and delivery | *Stores* (NRDGA, `sim_stores_*`) 1926-28 FTS `"charge accounts" AND chicago`; Tribune store ads on delivery. | - |
| UQ-203 | 2 | Local 208 and Local 10 scales, 1925-1929 | International Musician 1925-29 (`sim_international-musician_*`); Variety 1927 (`variety87-1927-05` etc.) FTS `"local 208" OR "local 10" AND scale`. | - |
| UQ-212 | 3 | Dance-band musicians' instruments and uniforms | Talking Machine World 1927 and Music Trade Review 1927 FTS `"lyon & healy" AND (instalment OR "easy payments") AND band`. | - |
| UQ-220 | 2 | Chicago theatres wired for sound in 1927 | Exhibitors Herald 1927 (`exhibitorsherald29unse`-`31unse`, open) and Variety 1927 (probe: 75 hits in mediahistory): FTS `vitaphone AND chicago AND (wired OR installation)`. | - |
| UQ-221 | 2 | Recording sessions in Chicago: procedure, fees and pay | Talking Machine World 1927 (`talkingmachinewo23bill` and Jul-Dec volume) FTS `chicago AND recording AND (studio OR musicians)`; International Musician on recording rules. | - |
| UQ-225 | 3 | Soda fountains in 1927 Chicago | FTS `"soda fountain" AND chicago AND (number OR installed) AND year:[1926 TO 1928]` (Soda Fountain magazine, Liquid Carbonic ads). | - |
| UQ-228 | 3 | Starter and theatrical blank pistols | Spalding Bros catalog 1927: "starting pistol"; FTS `"starter's pistol" OR "starting pistol" AND year:[1925 TO 1928]`. | - |
| UQ-234 | 3 | AMORC lesson fees in 1927 | FTS `amorc AND (dues OR lessons) AND year:[1925 TO 1929]` (AMORC periodicals on archive.org). | - |
| UQ-249 | 3 | The Lincoln Highway near Chicago | FTS `"lincoln highway" AND (chicago OR joliet OR "chicago heights") AND year:[1924 TO 1928]` for association guide text. | - |
| UQ-252 | 3 | Men's white trade coats | Ward 106 and Sears 1926 "barber coats"/"white coats"; IMJ 1927 ads. | - |
| UQ-253 | 3 | Everyday items not found in the 1926-27 catalogues searched | Spalding Bros catalog 1927 and FTS per item (e.g. `"safety shoes" AND steel AND year:[1925 TO 1928]`, `"permanent wave" AND machine AND price AND year:1927`). | - |
| UQ-269 | 3 | Breviary and Catholic book prices, 1927 | FTS `breviary AND benziger AND "$" AND year:[1925 TO 1929]`; Catholic periodical ads. | - |
| UQ-283 | 3 | Steinway grands and reproducing pianos, 1927 prices | Music Trade Review and Talking Machine World 1927: FTS `steinway AND grand AND price AND year:1927`; `ampico AND price AND year:1927`; Lyon & Healy ads in the Tribune. | - |

## Package F: Government statistics, institutional reports and social surveys

45 questions (P1 1, P2 18, P3 26).

Main sources: www2.census.gov (1930 census, 1926 religious bodies, 1929 distribution), FRASER (BLS, Women's Bureau, Statistics of Income), United States Daily 1927, Public Roads, Comptroller of the Currency 1930-32, Field Museum and Oriental Institute reports, Chicago Scoutcraft 1927, Houghteling 1927, Abbott 1936, Foreign Language Press Survey (flps.newberry.org).

Work the priority 1 and 2 rows first.

| UQ ID | P | Question | Searches and sources | Fallback |
|---|---|---|---|---|
| UQ-009 | 3 | Passport fee and process in 1927 | FTS `passport AND fee AND "department of state" AND year:[1926 TO 1928]` (United States Daily `sim_united-states-daily_1927-*` carries regulations); Register of the Department of State 1927 if found. | - |
| UQ-011 | 2 | Household radio ownership in 1927 | 1930 Census, Population vol. VI (Families), radio-set table for Chicago, from www2.census.gov/library/publications/decennial/1930/ (reachable, HTTP 200); label as 1930 comparator; then FTS `"radio sets" AND chicago AND homes TRIB AND year:[1926 TO 1928]` for a 1927 trade estimate. | - |
| UQ-018 | 1 | Women's wages in Chicago in 1927, including Black women's earnings | FRASER Women's Bureau bulletins 1924-30 (search "Illinois", "Chicago"); Monthly Labor Review 1927-28 on FRASER; FTS `"women wanted" AND "per week" TRIB AND year:1927` for posted rates; Women's Bureau Bulletin 70 (Negro women in industry) tables for any Illinois figures. | - |
| UQ-025 | 2 | Dating Abbott's Chicago housing surveys | Abbott, *Tenements of Chicago* (archive.org `abbott-the-tenements-of-chicago-1908-1935-1936`, open text and page index): read the preface and chapter notes for the Lower North survey and the furnished-room recanvass dates. | - |
| UQ-031 | 2 | Dress and shops of Chicago's immigrant communities | Chicago Foreign Language Press Survey, flps.newberry.org (reachable, HTTP 200): filter by group (Polish, Italian, Jewish, Greek, Lithuanian) and 1925-29 for clothing, stores and markets. | - |
| UQ-037 | 3 | Civilian rifle sales by the War Department | FTS `"director of civilian marksmanship" AND rifles AND year:[1924 TO 1928]` (United States Daily, American Rifleman); War Department circulars on sales to NRA clubs. | - |
| UQ-047 | 3 | Effect of the 1918–24 excise on daggers and knuckles | Annual Reports of the Commissioner of Internal Revenue 1919-25 (archive.org/FRASER): collections under the dirk-knife and knuckles tax; FTS `"dirk knives" AND knuckles AND tax AND year:[1919 TO 1926]`. | - |
| UQ-065 | 3 | Flashlight battery life | Bureau of Standards circulars on dry cells (FTS `"dry cells" AND flashlight AND "bureau of standards" AND year:[1920 TO 1930]`). | - |
| UQ-071 | 2 | The Chicago Daily News Abyssinian expedition | Field Museum annual report 1927 and Report Series vol. 7 no. 2 (1928; `in.ernet.dli.2015.105956`); FTS `abyssinia AND expedition AND "daily news" AND year:[1926 TO 1928]`. | - |
| UQ-072 | 3 | Kapok life preservers | FTS `kapok AND "life preservers" AND year:[1920 TO 1935]` (Steamboat Inspection Service rules, United States Daily, Marine Review). | - |
| UQ-073 | 3 | State rules on campfires and camping | FTS `campfire AND permit AND (wisconsin OR michigan OR minnesota) AND conservation AND year:[1925 TO 1928]`; state conservation commission biennial reports on archive.org. | - |
| UQ-082 | 3 | Miners' lamps: purchase and issue | Illinois Coal Report / Department of Mines and Minerals annual reports 1926-28 on archive.org; FTS `"carbide lamps" AND illinois AND miners AND year:[1925 TO 1929]`. | - |
| UQ-091 | 2 | Telegraph rates and classes | FTS `"night letter" AND rate AND chicago AND year:1927` (United States Daily, Traffic World); Statistical Abstract 1927 for rate tables. | - |
| UQ-095 | 3 | Amateur operator examination | Radio Service Bulletin 1927 (archive.org / FCC history pages): amateur licence requirements. | - |
| UQ-108 | 3 | Artificial limbs and veterans' facilities | Veterans Bureau annual report 1927 (Chicago facilities: Hines, Speedway); FTS `"artificial limbs" TRIB AND year:1927`. | - |
| UQ-110 | 3 | Chicago Weather Bureau office | Report of the Chief of the Weather Bureau 1926-27 on archive.org (station equipment and staff). | - |
| UQ-114 | 2 | Archaeological field instruments | Field Museum annual report 1927; Oriental Institute Communications 1-5 (free PDFs on the ISAC site; archive.org copies) for field equipment. | - |
| UQ-116 | 2 | Illinois registration fees and plates | Public Roads 1927 state registration-fee tables (`sim_public-roads_1927-*`, probe hits); FTS `"1927 license plates" TRIB AND year:[1926 TO 1927]` for colours. | - |
| UQ-121 | 3 | Baggage rates | FTS `"excess baggage" AND tariff AND year:[1926 TO 1928]` (Traffic World, United States Daily). | - |
| UQ-127 | 2 | Postal money orders | FTS `"money orders" AND fees AND year:[1926 TO 1928]` restricted to United States Daily and Postmaster General reports; check the 1925 postal rate act text. | REQ-HATHI-POSTAL |
| UQ-128 | 2 | Ownership rates among wage earners | Houghteling 1927 (`incomestandardof0000leil`, text downloadable, HTTP 200): read the possessions and expenditure tables for watches, spectacles, pens. | - |
| UQ-136 | 2 | Non-Catholic devotional objects | Foreign Language Press Survey (flps.newberry.org) by group (Jewish, Greek, Russian, Ukrainian, Lithuanian) for religious goods dealers; FTS `"religious goods" TRIB AND year:1927`. | - |
| UQ-154 | 3 | Orthodox icons and church goods | Foreign Language Press Survey (flps.newberry.org), Greek, Russian, Ukrainian and Serbian groups: church goods and icon dealers. If nothing, accept (default: imported through New York church-goods houses). | - |
| UQ-157 | 3 | Division of the 1927 Kish finds | Field Museum annual reports 1927-28 (Kish expedition section); FTS `kish AND division AND iraq AND year:[1927 TO 1929]`. | - |
| UQ-158 | 2 | Provenance of the Field Museum's Benin collection | Field Museum annual reports 1897-1927 accession lists for Benin; FTS `benin AND "field museum" AND year:[1897 TO 1930]`. | - |
| UQ-159 | 2 | Chicago antiquities dealers | Field Museum and Art Institute 1927 accession lists (vendors named); FTS `antiquities AND dealer AND chicago TRIB AND year:[1925 TO 1929]`. | - |
| UQ-170 | 2 | Equipment by immigrant group | Houghteling 1927 (`incomestandardof0000leil`, text downloadable): check whether any table splits furnishings by nationality. | - |
| UQ-174 | 2 | Retail clerks' earnings | FRASER Women's Bureau and BLS bulletins on department stores 1925-30; FTS `"saleswomen" AND chicago AND wages AND year:[1925 TO 1929]`. | - |
| UQ-175 | 2 | Professional incomes | Office of Education and AAUP Bulletin 1927-28 professor salaries (FTS `"university of chicago" AND salaries AND professors AND year:[1926 TO 1929]`); IRS Statistics of Income 1927 (FRASER) occupational returns if any. | - |
| UQ-181 | 3 | National Industrial Conference Board figures | FTS `"national industrial conference board" AND "cost of living" AND chicago AND year:[1927 TO 1928]`. | - |
| UQ-205 | 2 | Private detective agency operatives' pay | La Follette committee hearings (`violationsoffree03unit` and other open parts on archive.org): operatives' pay in the 1920s; CAP `ill-app` suits by operatives for wages. | - |
| UQ-209 | 3 | Veterans' discharge papers and adjusted compensation certificates | Veterans Bureau annual report 1927 (certificate loans); FTS `"adjusted compensation" AND certificate AND loan AND year:1927`. | - |
| UQ-211 | 2 | Race and ethnicity of Pullman, hotel, chauffeur and police workforces | 1930 Census, Population vol. IV (Occupations by state), Illinois/Chicago tables by race and nativity, www2.census.gov (reachable). | - |
| UQ-213 | 3 | Countries of origin of foreign-born live-in servants | 1930 Census, Population vol. IV, Chicago servants by nativity and country of birth (www2.census.gov); Abstract of the Fifteenth Census (`in.ernet.dli.2015.228727`). | - |
| UQ-214 | 2 | Women in Chicago engineering offices and drafting rooms | 1930 Census occupation tables (draftsmen, engineers, by sex) for Chicago; FTS `"women draftsmen" OR "women engineers" AND chicago AND year:[1925 TO 1930]`. | - |
| UQ-216 | 3 | When did the Douglass National Bank close? | Annual Reports of the Comptroller of the Currency 1930-32 (`annualreportofco1930offi`, `...1931offi`, `...1932offi`, open): national bank suspensions list for Douglass National Bank; Tuskegee clippings file *Banks 1932* (`per_tuskegee-institute-news-clippings-file_banks_1932`); *Negro banks in the United States* (1930, `negrobanksinunit00brow`). Probe: `"douglass national bank" AND year:[1930 TO 1933]` 25 hits. | - |
| UQ-218 | 3 | Local letter rate and Chicago deliveries per day | FTS `"drop letters" AND rate AND year:[1926 TO 1928]`; `"deliveries" AND chicago AND carriers AND year:1927` (Postmaster General report). | - |
| UQ-235 | 3 | Fraud orders against Chicago occult sellers | FTS `"fraud order" AND chicago AND year:1927` (United States Daily, Postmaster General report). | - |
| UQ-245 | 3 | Owasippe camps: attendance, fees and access | Chicago Scoutcraft 1927 (`1927-vol-7-no-7-june-scoutcraft`, `1927-vol-7-no-5-6-...`) and *Owasippe the Campers' Note Book 1927* (`1927-camper-s-note-book`) on archive.org. | - |
| UQ-247 | 3 | Megiddo's Décauville railway | Oriental Institute Communications 4 (1929) and Megiddo reports (ISAC free PDFs; archive.org copies) for the light railway. | - |
| UQ-248 | 3 | Express company and rates in 1927 | FTS `"american railway express" AND rates AND year:1927` (Traffic World, ICC reports). | - |
| UQ-258 | 3 | Chicago legal aid fees in the 1920s | FTS `"legal aid bureau" AND chicago AND (commission OR fees) AND year:[1922 TO 1929]`; United Charities annual reports on archive.org. | - |
| UQ-263 | 3 | Clergy salaries in Chicago, 1927 | Census of Religious Bodies 1926 (www2.census.gov, reachable) for Chicago expenditures and salaries; Douglass, *1000 City Churches* (1926, `1000citychurches028550mbp`, open). | - |
| UQ-265 | 3 | Chicago drug-store and grocery numbers, 1927-29 | 1929 Census of Distribution, Retail Distribution, city tables for Chicago (www2.census.gov PDF, not the bad-OCR copy). | - |
| UQ-278 | 3 | Chicago private club fees and dues, 1927 | FTS `"initiation fee" AND ("chicago club" OR "union league" OR onwentsia OR "saddle and cycle") AND year:[1920 TO 1930]`; club yearbooks on archive.org; Social Register Chicago 1921 (`socialregisterch22newy`). | - |

