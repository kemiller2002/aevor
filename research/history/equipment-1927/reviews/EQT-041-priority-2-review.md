# EQT-041: independent evidence and quality review, priority 2 workstreams

Status: review, 2026-12-04. Reviewer: independent evidence reviewer. I did not write any of the research reviewed here. This file records findings only. No workstream file was edited, and nothing was committed. The coordinator applies fixes.

**Scope.** Seven workstreams:

- `firearms` (ARM)
- `edged-weapons` (EDG)
- `survival-and-expedition` (EXP)
- `medical-and-scientific` (MED)
- `transportation` (TRN)
- `occult-and-ceremonial` (CER)
- `domestic-and-institutional` (DOM)

For each one I read the dossier README, the extra dossier files (`law-and-regulation.md` for ARM and EDG, `expedition-logistics.md` for EXP), `register-candidates.md`, the visual-reference brief, the game-design file and the records JSON. I read them against `research-methodology.md`, `availability-methodology.md`, `equipment-taxonomy.md`, `agent-brief.md` and `docs/website/original-artwork-policy.md` (ART-ORIG-015 and -016). I also read the priority 1 review (EQT-040) so that I would not re-raise its findings without saying so.

**Method.** I fetched each cited source myself. I used:

- archive.org djvu full text and page images (`/page/n<leaf>_w2000.jpg`);
- the GovInfo Statutes at Large PDF;
- the *Borgeson* opinion on hallapproved.com;
- the FRASER PDF of BLS Bulletin 464;
- the FHWA table;
- the Illinois NRHP nomination PDF;
- the NWS, ORAU, NPS, American Rifleman and passport-collector pages.

Some sources could not be reached:

- Library of Congress (`loc.gov/resource`) returned a Cloudflare challenge.
- The Science Museum blog returned a Cloudflare challenge.
- Harvard Medical School returned a bot wall.

Claims that rest only on those sources are marked "could not access". That means unverified, not wrong.

**Validator.** I ran `aevor-equipment.dll validate` (I invoked it twice, the second time only to read the head of the same output). Result: **15 workstream files, 0 errors, 32 warnings.** The warnings that bear on these workstreams are:

- W013 (prices far from 1927): PR-EDG-0045, PR-ARM-0023/0024/0025, PR-CER-0006/0026. All are knowingly kept legal or pre-war baselines and are labelled as such.
- W001 (shared URLs): Ward 106 is cited under 14 source IDs and Ward 105 under 7. The *Illinois Crime Survey*, *Borgeson*, the 1905 Chicago code, the 1919 ordinance index, the IOOF catalogue, BLS 464, Houghteling, Abbott and the Field Museum 1927 report are each cited under 2-3 IDs.
- No W002 (shared names) were reported.

## 1. Summary verdict per workstream

| Workstream | Verdict | Main reasons |
|---|---|---|
| firearms | **Strong legal core; minor fixes** | The federal Act of 8 Feb 1927, *Borgeson*'s account of the 1925 act, the 1905 code, the 1914 permit ordinance, the Crime Survey figures (1,358/1,710 prosecutions; 74/56 gang killings; 73 bank attacks; 3,200 deputies) and the NPS M1911 caption are all confirmed, mostly verbatim. Problems: <br>• the Thompson price is misdated (R2-05); <br>• "in that order of ubiquity" is not in the source (R2-08); <br>• the 1905 carry list omits "knife" (R2-07); <br>• the 1925 commencement date is unsourced (R2-09); <br>• the wage yardstick is the hay-and-grain teamster scale (R2-02). <br>No section 7 breach found. |
| edged-weapons | **Strong evidence; one major legal gap** | The Ward p. 320 page image confirms the Fly-Lock wording and $2.28, and the Barlow, scout and Woodcraft prices. *Borgeson*'s s. 1 wording and the Crime Survey stabbing shares are confirmed. Problems: <br>• it omits the 1914 Chicago purchase-permit ordinance, which covers bowie knives and dirks (R2-03); <br>• it miscites the 1905 chapter number (R2-07); <br>• it marks 10 records Chicago `documented` on Ward alone (R2-01); <br>• it calls the ice pick `ubiquitous` (R2-11). <br>It uses the program's wage reference correctly. |
| survival-and-expedition | **Sound; fix one misreading and availability** | Confirmed: <br>• Ward's "permitted where open fires are prohibited" stove copy; <br>• the Field Museum's sixteen expeditions; <br>• Andrews's 18 tons; <br>• the Great Lakes cork 5½ lb and kapok 1½ lb rules; <br>• VL&A's Coleman and Kampkook stoves and $52-65 eiderdown robes. <br>Problems: <br>• "75 camels for gasoline alone" misreads Andrews (R2-04); <br>• 13 Ward-only records are marked `documented` (R2-01); <br>• British climbing evidence is labelled `directly-documented` (R2-11); <br>• the Halazone dose is written into the record (R2-12). |
| medical-and-scientific | **Sound; fix prices and generalisations** | Radithor ($1 a bottle; Byers from December 1927), the NWS move to Rosenwald Hall on 1 Jan 1926, Ward crutches at $1.98 and the wheelchair page are all checked. Problems: <br>• the wheelchair price merges two chairs (R2-06); <br>• "Wheelchairs did not fold" rests on a source I could not reach; <br>• EQ-MED-0027's introduction date is wrong (R2-06); <br>• "no fire ambulances until 1928" is stated flatly from a blog (R2-14); <br>• 4 Ward-only records are marked `documented` (R2-01). <br>Its handling of harmful practice is exemplary: no doses, no drug list reproduced. |
| transportation | **Strong; minor fixes** | The Motor Age chronology (Model A unveiled 30 Nov, public showing 2 Dec 1927, 46 displays, $15 million campaign) and the 8 Dec prices are confirmed verbatim. The FHWA table (Illinois 1939/1953; Indiana and Wisconsin 1929; Michigan 1919; New York 1924) and the passport fee, validity and issue figures are confirmed. Problems: <br>• the passport record duplicates COM (R2-10); <br>• 9 Ward-only records are marked `documented` (R2-01); <br>• it uses a $40 teamster yardstick (R2-02); <br>• state chauffeur licensing is an unexamined lead (R2-17). |
| occult-and-ceremonial | **Strong and respectful; minor fixes** | The Theosophical dates (cornerstone 29 Aug 1926; in service June 1927; Oakdale Avenue; "Olcott" from 1932) match the NRHP nomination exactly. The *Occult Digest* page image confirms the crystal price table, the $1.15 Ouija boards, the $1.50 stand, the 50-cent mat and the $1.00 1928 forecast. Ward's Catholic prices (78¢, $1.87, $1.37, $3.98) are confirmed. Belief is framed as belief throughout. The art brief is the best application of ART-ORIG-016 in the program. Problems: <br>• 4 Ward-only records are marked `documented` (R2-01); <br>• teamster yardstick (R2-02). |
| domestic-and-institutional | **Strong; minor fixes** | BLS 464 Chicago coal (stove $16.25-17.00; bituminous $8.89-9.85), gas ($1.02) and electricity (8/5/3 cents; the 475-874 W "average home") are confirmed. Houghteling's 70.7% electric light, 405/467 stove-heated (86.7%) and 195 with bathrooms (42.5%) are confirmed. It uses the program's wage reference. Problems: <br>• the GE refrigerator date rests on LoC advertisements I could not reach; <br>• internal washer-price inconsistency (R2-15); <br>• the art brief names "GE-type" (R2-13). |

**Overall: no critical findings; 3 major, 12 minor and 5 observations** (section 3).

- Where a source was marked `pages-read` and I checked the page image, the figures matched to the cent: Ward pp. 271 and 320; *Occult Digest* p. 41.
- The legal texts were quoted accurately.
- The systemic problems are the ones EQT-040 already found in priority 1, repeated here: Baltimore-edition Ward scans treated as Chicago evidence, and the wrong wage yardstick. The workstreams were evidently written in parallel with, or before, that review.

## 2. Source spot-check table

"Verdict" refers to the claim as worded in the record or dossier.

| # | WS | Claim (as recorded) | Record / source | What I found | Verdict |
|---|---|---|---|---|---|
| 1 | ARM | Act of 8 Feb 1927: concealable firearms nonmailable; provisos for Army, Navy, Marine Corps, Officers' Reserve Corps, National Guard and militia officers, process-serving officers, postal employees and watchmen of government property, and trade shipments including repairs; fine up to $1,000 and/or 2 years; effective 90 days after approval | EQ-ARM-0001, SRC-ARM-001 | 44 Stat. 1059-1060 (GovInfo PDF): verbatim. Watchmen guard property "of the United States, the several States, Territories, and Districts". 8 Feb + 90 days = 9 May 1927 (my arithmetic agrees). | Confirmed |
| 2 | ARM / EDG | 1925 act (Laws 1925 p. 339): s. 1 per se ban on blackjack, slung-shot, sand-club, sand-bag, metal knuckles and bludgeon, with an intent clause for dagger, dirk, billy, dangerous knife, razor and stiletto; s. 2 register; s. 3 no sale to aliens or under-18s; s. 4 carry ban with officer and employment exemptions; s. 5 $300 / 1 year; s. 6 felony 1-10 years; s. 7 home and business possession; s. 9 repeals 1919 | SRC-ARM-009, SRC-EDG-040 | *Borgeson* opinion text: all present, and s. 1 is quoted verbatim. The 1919 act s. 4 required "a written license". The opinion holds that the 1919 act repealed the weapons part of Criminal Code s. 56 by implication. | Confirmed |
| 3 | ARM / EDG | 1925 act "in force 3 July 1925" | EQ-ARM-0001; edged law §2.3 | Not stated in *Borgeson*. No other source for the date is cited. | Not confirmed (R2-09) |
| 4 | ARM | 1905 code: concealed carry banned for "any pistol, revolver, derringer, bowie knife, dirk, razor, dagger, slung-shot or knuckles"; ss. 2454-2459; registers "ss. 2460-2463"; ch. LXXII | SRC-ARM-013 | djvu text: s. 2454 reads "bowie knife, dirk, **knife**, razor or dagger". s. 2460 is knuckles possession and sale, s. 2461 sales to minors, s. 2462 the register. The chapter heading OCRs as "LXXEL" and the next chapter as "LXXm", which points to LXXII. | Partly confirmed (R2-07) |
| 5 | ARM | 1905 code ss. 882-883 discharge only at licensed galleries and clubs; s. 956 household limit of 500 shells or cartridges and 1 lb of powder; licence $25, or $10 for small stocks | SRC-ARM-013, PR-ARM-0025 | djvu text: verbatim ("not exceeding five hundred in number"). | Confirmed |
| 6 | ARM | 1914 ordinance: Mayor's dealer licence $25 a year; police purchase permit $1 with a two-taxpayer recommendation, refused to anyone convicted and to minors; daily reports; no show-window display; fines $50-200; covers "pistol, revolver, derringer, bowie knife, dirk or other weapon … concealed on the person" | SRC-ARM-011, PR-ARM-0023/0024 | Council Proceedings 1914, pp. 186-187 (djvu): verbatim. The 65-0 vote I saw is on Nance's companion show-window section (s. 1753½). | Confirmed |
| 7 | ARM | Crime Survey: 1,358 (1926) and 1,710 (1927) municipal court prosecutions for carrying; 9 felony cases; carrying "prevalent in Chicago" | AV-ARM-0001, SRC-ARM-008 | djvu text: verbatim, and adds "an increase of 47 per cent from 1924 to 1927". | Confirmed |
| 8 | ARM | "The weapons which have made Chicago infamous are the machine gun, the pistol, and the sawed-off shotgun"; the README reorders them "pistol, sawed-off shotgun and machine gun, in that order of ubiquity" | ARM README §2.4 | The quotation is verbatim (p. 593). The source gives no ranking by frequency. | Quote confirmed; ranking not supported (R2-08) |
| 9 | ARM | Machine guns entered Chicago gang warfare a few months before April 1926; a hardware dealer sold Thompsons through a Valparaiso firm; 74 gang killings in 1926 and 56 in 1927; two innocent bystanders | EQ-ARM-0028/0029 | djvu text (McSwiggin chapter, p. 834; p. 593; homicide table): verbatim. | Confirmed |
| 10 | ARM | 73 attacks on Illinois banks in 1924; bank guards from 1 April 1925; over 3,200 deputies "equipped with sawed-off shotguns and rifles"; tellers carry "revolvers and automatic pistols" | EQ-ARM-0026/0027 | djvu text: verbatim. | Confirmed |
| 11 | ARM | Thompson $200 at launch, later $175 for the Model 21 and $200 for the 21C; PR-ARM-0022 dated 1926 | PR-ARM-0022, SRC-ARM-020 | American Rifleman: $200 in 1921 "including one 20-round stick magazine". The Cutts compensator was offered in 1926. "A couple of years later Federal Laboratories assumed the distributing … By that time the basic Model 21 was offered at $175 … 21C $200 … 50-round drum … five bucks." | Partly confirmed; the $175 date is after 1926 (R2-05) |
| 12 | ARM | Springfield Armory made the M1911 from 1913 to 1917 | EQ-ARM-0011, SRC-ARM-021 | NPS "Making Guns": "Springfield Armory made US M1911 pistols between 1913 and 1917." | Confirmed |
| 13 | ARM | Ward 106: Winchester slide-action .22 $20.65; Red Head trap load 97¢ a box, $18.45 a case | PR-ARM-0014 to -0016 | Ward 106 OCR shows "$20.65" beside the slide-action text and "97¢ [$18.45" on the shell table line. Page image not checked. | Partly confirmed (OCR) |
| 14 | EDG | Fly-Lock Hunting Knife: stainless, 5 in., saw-backed 3⅝-in. blade, "knurled sliding button releases blade which flies open and automatically locks", stag-pattern handle, $2.28; on the same page as Barlows and scout knives | EQ-EDG-0015, SRC-EDG-012 p. 320 | Page image n321 (printed p. 320): verbatim, $2.28 (46 F 3149). The page heading is "Handy Knives for Every Purpose". | Confirmed |
| 15 | EDG | Barlow 35¢/45¢; stainless scout knife $1.69; Marble's Woodcraft $1.98; Marble's hunting knives by blade length | PR-EDG (Ward 106) | Page image n321: 35¢ and 45¢ (46 F 3119/3120); $1.69 (46 F 3161); $1.98 (46 F 3137); Marble's $2.25 (4¼ in.), $2.50 (5 in.), about $2.75 (6 in.; partly cut off at the gutter). | Confirmed |
| 16 | EDG | Cook County murders: 1926 63.68% shot and 11.84% cut or stabbed; 1927 61.84% and 13.68% | EDG README §13, SRC-EDG-004 | djvu text: verbatim. | Confirmed |
| 17 | EDG | 1905 code ch. "LXXI" Weapons, pp. 687-689 | SRC-EDG-003 | Pages 687-689 confirmed. The chapter is most likely LXXII (see #4). | Partly confirmed (R2-07) |
| 18 | EXP | Ward gasoline stove: "use is permitted where open fires are prohibited"; uses common motor gasoline | EQ-EXP-0030, SRC-EXP-001 | Ward 106 OCR: "[T]heir use is permitted where open fires are prohibited"; "Use common motor gasoline". The $3.98 price was not located in OCR. Page image not checked by me. | Partly confirmed |
| 19 | EXP | Andrews "moved fuel and food by a camel caravan of 75 camels for gasoline alone"; logistics file: "75 camels were needed just for 3,000 gallons of gasoline and 50 gallons of oil" | EXP README §2.5, expedition-logistics.md, GDI §1 | *On the Trail of Ancient Man* djvu: "supplied with 3,000 gallons of gasoline and 50 gallons of oil … and when this was packed we found that it required seventy-five camels to carry our **total supplies**." Each camel carried 400 lb. "Eighteen tons … sent to Peking" is confirmed. | Not confirmed as worded (R2-04) |
| 20 | EXP | The Field Museum ran sixteen expeditions in 1927 | SRC-EXP-005 | 1927 Annual Report djvu: "sixteen expeditions"; "Ten other expeditions were sponsored by Captain Marshall Field". | Confirmed |
| 21 | EXP | Great Lakes rules 1920: cork preservers 5½ lb, kapok 1½ lb, inflatables banned on inspected vessels | EQ-EXP-0054/0055, SRC-EXP-013 | djvu text: "aggregate weight of 5½ pounds of good cork"; kapok "1½ pounds … prime Java kapok". The ban on "compartments which depend on inflation" appears in the ring-buoy specification. The index has "Inflated life preservers, use of, pro[hibited] … 93". | Confirmed |
| 22 | EXP | VL&A (33 S. Wabash): Coleman and Kampkook stoves; eiderdown robes $52-65; Zeiss binoculars; Prentiss-Wabers stoves | SRC-EXP-003 | VL&A 1926 djvu: "COLEMAN CAMP STOVES", "'KAMPKOOK' GASOLINE STOVES", Wood's Arctic eiderdown robes $52.00, $58.00 and $65.00 net, "ZEISS PRISM BINOCULARS", "prices are f.o.b. Chicago". Prentiss-Wabers is not found in OCR. | Partly confirmed |
| 23 | MED | Ward drop-arm reclining wheelchair weighed 65 lb, $34.65-$40.35 | EQ-MED-0027, PR-MED-0011 | Page image n272 (p. 271): Drop Arm Chair (153 F 9309/9310) $34.65 and $38.30, actual weight 65 lb. Adjustable Reclining Chair (9315/9316) $37.35 and $40.35, about 67 lb. Wicker Rolling Chair $33.30-$46.35, 65 lb. | Partly confirmed: two chairs merged (R2-06) |
| 24 | MED | Made-to-measure rock maple crutches $1.98 a pair | PR-MED-0010 | Page image n272: "253 F 4266 … Made to measure … Per pair $1.98". | Confirmed |
| 25 | MED | Radithor $1 a half-ounce bottle, c. 1925-30; best-known victim began drinking it in December 1927 | PR-MED-0018, EQ-MED-0035 | ORAU: "one-half ounce"; "Price: $1 a bottle"; Bailey operated "from 1925 until 1930 or early 1931"; "Beginning in December of 1927, Byers averaged three bottles a day"; FTC order 19 Dec 1931. | Confirmed |
| 26 | MED | Weather Bureau official observations moved on 1 Jan 1926 from the Court House to Rosenwald Hall; airport observations from Feb 1928 | EQ-MED-0047/0048, SRC-MED-028 | NWS page: Court House until 31 Dec 1925; Rosenwald Hall 1 Jan 1926-30 Jun 1942; NAT hangar at the airport from 13 Feb 1928. | Confirmed |
| 27 | MED | Folding X-frame wheelchair 1930s; "Wheelchairs did not fold" | EQ-MED-0028, SRC-MED-030 | Science Museum blog: Cloudflare challenge. | Could not access (R2-06) |
| 28 | MED | Iron lung first clinical use 1928 | EQ-MED-0036, SRC-MED-031 | Harvard Medical School page: bot wall. | Could not access |
| 29 | TRN | Model A unveiled to the press 30 Nov; public showing 2 Dec 1927 in 46 displays in the US, Canada and England; $15 million advertising; Detroit dealers expect display cars only days later | EQ-TRN-0003, SRC-TRN-009 | Motor Age 1 Dec 1927, djvu: verbatim ("an appropriation which is said to total $15,000,000"). Chicago's own display date is not stated. | Confirmed |
| 30 | TRN | Model A prices: roadster $385, Tudor $495, Fordor $570, chassis $325 | PR-TRN (Motor Age 8 Dec) | djvu: "Tudor sedan $495 / Fordor sedan 570 / Roadster 385"; "Price range—$325 (chassis) to $570 (Fordor)". | Confirmed |
| 31 | TRN | Illinois first driver licence law 1939, examination 1953; Indiana 1929; Wisconsin 1929; Michigan 1919; New York 1924 | EQ-TRN-0051, SRC-TRN-037 | FHWA DL-230: exactly these values. Footnotes record chauffeur laws for some states (Michigan 1915, New York 1910); none for Illinois. | Confirmed (see R2-17) |
| 32 | TRN | Passport $10 from 1920, valid 2 years, about 200,000 a year | EQ-TRN-0049, SRC-TRN-043 | passport-collector.com (summary of Hanna, *Atlantic*, 1929): $9 passport plus $1 application from 1920; "standard two-year passport"; "roughly 200,000 passports a year". | Confirmed (secondary) |
| 33 | CER | Theosophical HQ: cornerstone 29 Aug 1926; in service June 1927; staff moved from 826 Oakdale Ave.; "Olcott" from 1932 | EQ-CER-0018, SRC-CER-026 | NRHP nomination §8: "The cornerstone was laid on August 29, 1926, and the building put into service in June of 1927"; Oakdale Avenue; "Since 1932 … 'Olcott'". The street address is "1926 North Main Street", a likely source of the "from 1926" myth. | Confirmed |
| 34 | CER | *Occult Digest* Dec 1927 p. 41: gazing crystals 2 in. $2.00 to 5 in. $10.50; glass stand $1.50; black leather mat 50¢; "Hardwood Ouija Boards, each $1.15"; forecasts for 1928 $1.00; J. M. Simmons, 105 N. Clark | PR-CER-0002 to -0005, -0011 | Page image n45 (printed p. 41): every figure and phrase as recorded. The same page says "This Magazine Is Your Catalog" and mentions the Theosophical Press "at Wheaton, Ill." in December 1927, which corroborates #33. | Confirmed |
| 35 | CER | Ward 1927 Catholic goods: rosaries 78¢ and $1.87; *Key of Heaven* $1.37; Douay Bible $3.98; First Communion set | EQ-CER-0022 to -0024 | Ward 106 OCR (p. 330 area): "Garnet. 78¢", "$1.87", "$1.37", "$3.98", the Girls' and Boys' Communion sets with scapulars and Sacred Heart badge. The dossier says the page image was read; I checked OCR only. | Confirmed (OCR) |
| 36 | DOM | Chicago 1927 coal: stove anthracite $16.25-17.00; bituminous $8.89-9.85 | PR-DOM-0020/0021, SRC-DOM-007 | BLS 464 text layer, 1927 monthly table: stove 17.00 … 16.25 … 16.95; bituminous 9.85 … 8.89 … 9.17. | Confirmed |
| 37 | DOM | Chicago electricity 8¢ / 5¢ / 3¢ blocks; average home connected load 475-874 W; gas $1.02 per 1,000 cu ft | PR-DOM-0022/0023 | BLS 464: "Chicago … First 30 hours' use of demand … 8.0 / Next … 5.0 / Excess … 3.0"; "the connected load of the average home being as a rule within this range"; gas row ends 1.02. | Confirmed |
| 38 | DOM | Houghteling: electric light 70.7%, gas 23.7%, other 5.6%; stoves 86.7%; bathrooms 42.5% | EQ-DOM-0001, -0005, -0024 | djvu text: 330/467 = 70.7%; 111 = 23.7%; 26 = 5.6%; "405 families depended upon stoves, and 62 upon furnaces"; "195 families, or 42.5 per cent, had bathrooms". | Confirmed |
| 39 | DOM | GE refrigerator advertised 31 Oct 1927 (Washington); GE June 1928: "on the market just one year" | EQ-DOM-0018, SRC-DOM-012/013 | loc.gov: Cloudflare challenge on every request. | Could not access |
| 40 | COM (context) | Flashbulbs | — | Not used by any of the seven workstreams. EQT-040 R1-12 already covers them. | n/a |

## 3. Findings

### R2-01 (major) Baltimore-edition Ward scans used as Chicago evidence; 40 records `documented` on Ward alone

- **Affected:** all seven workstreams.
  - Ward source geography reads "Chicago; national mail order" or "mail order from Chicago": SRC-ARM-003/004, SRC-EDG-011/012, SRC-EXP-001/002, SRC-MED-007, SRC-TRN-028, SRC-CER-021, SRC-DOM-001/002.
  - Price places say "Chicago" or "Chicago (mail order …)": 4 ARM, 34 EDG, 5 MED, 10 TRN.
  - Records with `chicagoAvailability: documented` whose only cited evidence is a Ward catalogue:
    - EDG: EQ-EDG-0002, -0003, -0004, -0005, -0007, -0008, -0009, -0010, -0016, -0037;
    - EXP: EQ-EXP-0003, -0004, -0005, -0006, -0008, -0011, -0012, -0013, -0014, -0015, -0020, -0036, -0041;
    - MED: EQ-MED-0026, -0027, -0031, -0054;
    - TRN: EQ-TRN-0015, -0034, -0036, -0039 to -0044;
    - CER: EQ-CER-0021 to -0024.
  - These are flagged mechanically: citations and basis are Ward-only. EQ-EDG-0015 and EQ-EDG-0024 also rest on Ward for their `documented` status.
  - EDG README §1 says "Ward's Chicago catalogs".
- **Evidence:**
  - The Ward 106 djvu cover line reads "Catalogue 106 BALTIMORE Spring&Summer 1927". The freight table runs from Baltimore.
  - EQT-040 R1-01 established the same for Ward 105.
  - `availability-methodology.md`: "A national mail-order catalog supports `inferred`."
  - This repeats EQT-040 R1-01 and R1-02 in the priority 2 workstreams.
  - Several records do have genuine Chicago evidence beside Ward. These stay `documented` and are not listed above:
    - EQ-EXP-0038, through VL&A on Wabash;
    - EQ-CER-0005, through Simmons on N. Clark;
    - EQ-TRN-0046, through the pass 10 Chicago gasoline price.
- **Fix:**
  - Re-label the Ward sources' geography as "national mail order (Baltimore house edition; Chicago head office)".
  - Change the price `place` to "United States (Montgomery Ward mail order)".
  - Downgrade the listed records to `chicagoAvailability: inferred` unless a Chicago advertisement, retailer or survey is added.
  - Apply the same fix the coordinator applies for R1-01/02 so that the two batches agree.

### R2-02 (major) Five workstreams compare prices with the hay-and-grain teamster scale instead of the program yardstick

- **Affected:**
  - ARM README §5 and PR-ARM-0026 ($37.50-46);
  - EXP README §5 ($37.50-46, and "roughly one week's teamster scale" for the $38.77 outfit);
  - MED README §4 ($37.50-46);
  - TRN README §3.1 ("$40 contract wage");
  - CER README "Wage baseline" ($37.50-46, with an inferred 48-hour week).
- **Evidence:**
  - EQT-040 R1-03 showed that the $37.50-46 range is one Local 732 agreement. The same BLS 457 page puts Chicago teamster scales between $20 and $54.
  - `historical-economics.md` §4.1 sets the reference rates (Illinois male factory average $31.12 for Aug-Oct 1927; NICB unskilled $24.13; named union scales).
  - EDG and DOM already use them. As a result, the same $1.98 item is "about 4-5% of a week" in EXP and about 6.4% in EDG. Against the higher teamster figure, every share in ARM, EXP, MED, TRN and CER understates the cost to an ordinary wage earner.
- **Fix:** Recompute the price-against-wage tables in ARM, EXP, MED, TRN and CER against `historical-economics.md` §4.1, naming the rate used. Where a teamster comparison is wanted, give the BLS 457 range.

### R2-03 (major) Edged-weapons omits the 1914 Chicago purchase-permit ordinance that covers bowie knives and dirks

- **Affected:**
  - `edged-weapons/law-and-regulation.md` §1 and §3;
  - EQ-EDG-0023 (bowie knife; `legalConsiderations` is null);
  - EQ-EDG-0022 (dagger, dirk, stiletto);
  - `game-design-implications/edged-weapons.md` (legal friction for buying a sheath knife in the city).
- **Evidence:**
  - Council Proceedings, 11 May 1914, pp. 186-187, s. 5: "It shall be unlawful for any person to purchase any pistol, revolver, derringer, **bowie knife, dirk** or other weapon of like character, which can be concealed on the person, without first securing from the General Superintendent of Police a permit".
  - Dealers needed a $25 licence and filed daily reports.
  - s. 7 banned public display of "revolvers, daggers, stilettos, brass or iron knuckles or billies".
  - The firearms workstream records the coverage (firearms law §3.2). Edged-weapons cites that file only for the display ban. Its own legal table therefore tells a reader that buying a bowie knife in Chicago was unregulated, apart from the 1905 sale-to-minors section.
  - The same 1927-continuity caveat applies as for firearms.
- **Fix:**
  - Add the 1914 ordinance to edged law §3 and to the §1 summary table, with the shared continuity caveat.
  - Fill EQ-EDG-0023's `legalConsiderations` (1905 s. 2454 carry; s. 2461 sale to minors; 1914 purchase permit and dealer licence; the 1925 intent clause; the 10% excise until 1924) and add the permit to EQ-EDG-0022.
  - Cite SRC-ARM-011 or add an EDG source for the same proceedings.

### R2-04 (minor) "75 camels for gasoline alone" misreads Andrews

- **Affected:** EXP README §2.5; `expedition-logistics.md` l. 41; `game-design-implications/survival-and-expedition.md` §1 ("Andrews needed 75 camels just for fuel"); SRC-EXP-006 (`full-text-read`).
- **Evidence:** Spot check #19. Andrews says that once the 3,000 gallons of gasoline and 50 gallons of oil were packed, "it required seventy-five camels to carry our total supplies".
- **Fix:** Say "75 camels for the expedition's total supplies, including 3,000 gallons of gasoline". The design point in the game-design file survives.

### R2-05 (minor) Thompson price misdated

- **Affected:** PR-ARM-0022 (dated 1926, $175-200); EQ-ARM-0028; ARM README §3.6, §5 and §8.
- **Evidence:**
  - Spot check #11. The secondary source places the $175 Model 21 and $200 Model 21C prices after Federal Laboratories took over distribution, "a couple of years" after the 1926 compensator.
  - The only price it ties to the period before 1927 is $200 (1921, with one stick magazine).
- **Fix:**
  - Split the observation: $200 (1921 launch, documented) and $175-200 (later, undated, after 1926).
  - For 1927, state $200 as the last dated list price and treat $175 as possibly later.
  - The drum-as-extra point stands, but the "five bucks" drum price is also of the later date.

### R2-06 (minor) Wheelchair price merges two models; the introduction date and the "did not fold" generalisation are overstated

- **Affected:** PR-MED-0011; EQ-MED-0027; EQ-MED-0028; MED README §3.6 and §7; MED register candidates.
- **Evidence:**
  - Spot check #23. $34.65 and $38.30 are the drop-arm chair (65 lb). $37.35 and $40.35 are a different adjustable reclining chair (about 67 lb).
  - EQ-MED-0027 gives `introduction.date: "1927"` with the note "Ward catalog". Rigid invalid chairs are far older, so this is a catalogue date, not an introduction date.
  - The flat claim "Wheelchairs did not fold" rests on SRC-MED-030, which I could not reach. The Ward page shows only rigid chairs, which supports "the mail-order chairs read were rigid", not a universal negative.
- **Fix:**
  - Record two price observations (drop-arm $34.65-38.30; reclining $37.35-40.35), plus the wicker chair if wanted.
  - Set EQ-MED-0027's introduction date to null with a note.
  - Reword the claim to: "The folding tubular-steel X-frame chair is 1930s; no folding chair was found in 1927 sources read."

### R2-07 (minor) The 1905 Chicago code is cited inconsistently

- **Affected:** SRC-EDG-003 ("ch. LXXI"), SRC-ARM-013 ("ch. LXXII"); `firearms/law-and-regulation.md` §3.1.
- **Evidence:**
  - Spot check #4. The chapter OCRs as "LXXEL" and the following chapter as "LXXm", so LXXII is more likely. I did not view the page image.
  - Firearms' list of concealed weapons omits "knife", which s. 2454 includes. Edged has it right.
  - Firearms puts dealers' registers at "ss. 2460-2463", but s. 2460 is the knuckles possession and sale ban, s. 2461 sales to minors and s. 2462 the register.
- **Fix:**
  - Check the chapter number on the page image and align both sources.
  - Add "knife" to the firearms list.
  - Cite s. 2462 for registers.

### R2-08 (minor) Firearms invents a frequency order for the Crime Survey's three weapons

- **Affected:** ARM README §2.4.
- **Evidence:** Spot check #8. The survey names "the machine gun, the pistol, and the sawed-off shotgun" with no ranking. "In that order of ubiquity" is the author's inference, and it is not labelled as one.
- **Fix:** Quote the survey's order and label any ranking as an inference. The inference itself is plausible: pistols are the dominant carried weapon on the carrying statistics.

### R2-09 (minor) The 1925 act's commencement date is unsourced in both workstreams

- **Affected:** EQ-ARM-0001 `legalConsiderations`; ARM README §6 and law §2.1 ("in force July 3, 1925"); edged law §2.3 ("in force 3 July 1925").
- **Evidence:** *Borgeson* gives the act's page (Laws 1925, p. 339) and its s. 9 repeal, but no date. Neither workstream read the session law.
- **Fix:** Mark the date as unverified, or read Laws 1925, p. 339. Both workstreams should carry the same caveat.

### R2-10 (minor) Cross-workstream duplicates and conflicts

| Pair | Conflict | Recommendation |
|---|---|---|
| EQ-COM-0070 / EQ-TRN-0049 (passport) | COM: `supporting`, sourced to a search snippet. TRN: `primary`, sourced to a full-text secondary source. Same fee and validity. No relationship between them. | **Merge.** Retire EQ-COM-0070 into EQ-TRN-0049 and log the merge in `research-log.md`. If COM needs an identity-document view, keep it only as a REL pointing to TRN. |
| EQ-COM-0023 / EQ-EXP-0038 (dry cells) | Different objects under a shared word. COM: radio B and C batteries and the 31¢ No. 6 dry cell. EXP: 17-21¢ flashlight cells and 23¢ bulbs. Availability differs (inferred vs documented through VL&A), but each is justified. No relationship. | **Keep separate; link.** Rename EQ-EXP-0038 "Flashlight cells and bulbs" and narrow COM's description to radio and bell batteries. Add a `consumable` or `compatible-with` REL. |
| EQ-OCC-0009 / EQ-MED-0001 (physician) | Complementary: OCC covers credentials, office and car, MED the bag. OCC says the bag is MED's, but no REL exists. OCC is `unverified` with no source. | **Keep separate; link** (REL `part-of` or `requires`). OCC-0009 could cite the Betz bulletin (SRC-MED-010) for the office-outfit and instalment evidence. |
| EQ-EDG-0024 / EQ-PER-0030 (straight razor) | Correctly split by boundary rule and linked (REL-EDG-0001). Availability conflicts: EDG `documented` / `independently-corroborated`; PER `inferred` / `directly-documented`, on the same Ward evidence. | **Keep separate**, linked. Align EDG to `inferred` (R2-01). |
| EQ-EDG-0036 / EQ-DOM-0015 (ice pick and ice tools) | EDG calls the ice pick `ubiquitous`, `documented`, citing DOM-0015. DOM-0015 is `common`, `inferred`, and says the Chicago ice trade was not documented. | **Keep separate; linked** (REL-EDG-0006). Downgrade EDG-0036 (R2-11). |
| ARM vs EDG on the 1925 act | Consistent on the text. Firearms' s. 1 summary omits the intent clause for knives and razors; edged law covers it fully. The commencement date is shared and unsourced (R2-09). | **Link**: firearms law §2.1 should point to edged law §2.3 for s. 1. |
| ARM vs EDG on the 1914 ordinance | See R2-03. | Add to EDG. |

### R2-11 (minor) Inflated classifications and confidence

- **EQ-EDG-0036 ice pick: `ubiquitous`.** The methodology reserves `ubiquitous` for survey or census evidence. The basis is an inference from iceboxes plus one Ward listing. Use `common`.
- **EQ-EXP-0027 water treatment by boiling and filtering: `ubiquitous` / `documented` / `directly-documented`.** A practice described in a manual is not evidence that nearly everyone did it daily. Kephart is a national handbook, not Chicago evidence. Use `common` and `inferred`.
- **EQ-EXP-0046 to -0049 (climbing rope, ice axe, crampons, pitons):** `primary`, `directly-documented`, sourced to a British manual of 1920. Existence in Britain is documented; American availability is not. Use `weakly-inferred` (other region) for the record as framed, or reframe the records explicitly as British evidence.
- **EQ-MED-0021 Band-Aid:** `directly-documented` with `commercially-available`. The 1927 availability is an inference from a museum production note, and the product is absent from the 1927 sources read. Use `strongly-inferred` for the availability claim.
- **EQ-DOM-0018 GE refrigerator:** `independently-corroborated` rests on two LoC advertisement transcriptions I could not reach. Not shown to be wrong.

### R2-12 (minor) The Halazone dose is written into the registry

- **Affected:** EQ-EXP-0027 or the Halazone record (description: "one tablet to the quart"); SRC-EXP-014 summary.
- **Evidence:**
  - Methodology §7 excludes dangerous obsolete treatments and preparations "as usable instructions". The README rightly says the dosage "is historical, not a usable instruction". The registry then states it anyway, in a form a reader could follow.
  - It is a water-disinfectant dose, not a drug dose, so this is low risk. It is still the one place in these seven workstreams where a period quantity for a health-related procedure is given.
- **Fix:** Replace it with "dose printed in the advertisement (not reproduced)". Keep the price.

### R2-13 (minor) Art briefs name real products

- **Affected:**
  - `visual-reference-briefs/firearms.md` ("Thompson Model of 1921", "Thompsons");
  - `visual-reference-briefs/domestic-and-institutional.md` ("The GE-type drum-top cabinet");
  - `visual-reference-briefs/survival-and-expedition.md` ("Duluth-style pack sack");
  - `visual-reference-briefs/transportation.md` ("Pullman sleeper" heading).
- **Evidence:**
  - ART-ORIG-015 bars "real business … product … names" in artwork. A brief is not artwork, but briefs are the artists' inputs. Naming a product steers toward its distinctive trade dress, especially the GE monitor-top and the Thompson.
  - All seven briefs otherwise comply. Several are exemplary: the CER sacred-object and invented-artifact rules, the EXP red-cross warning and DOM's "no real brand" notes. No mastheads, vehicle badges or landmarks were found.
- **Fix:** Use generic descriptors in the briefs: "compact drum-fed submachine gun of the early 1920s", "an electric refrigerator with its compressor drum on top", "a flat canvas portage pack with a tumpline", "a sleeping car". Keep record IDs as the link to the research.

### R2-14 (minor) The fire ambulance date is stated flatly from a blog

- **Affected:** MED README §3.5 (properly caveated); MED README §7 ("No … Chicago fire department ambulances until 1928", uncaveated); EQ-MED-0025 description ("the first six came in 1928").
- **Evidence:** The only source is SRC-MED-029, a cemetery-history blog that the dossier itself says "needs corroboration".
- **Fix:** Carry the caveat into §7 and the record description, or corroborate from a Chicago Fire Department or newspaper source.

### R2-15 (minor) Domestic electric washer price range is internally inconsistent

- **Affected:** DOM README §3.5 ("$72.50-87.50") against the §4 table and PR-DOM-0010/0011 ($79.50-87.50; engine-drive about $71.50).
- **Fix:** Use $79.50-87.50 for electric machines and give the engine-drive figure separately.

### R2-16 (observation) Game-design files cite "project memory" as a source

- **Affected:** `game-design-implications/survival-and-expedition.md` l. 5 ("(project memory)"); `game-design-implications/occult-and-ceremonial.md` Proposal 3.3 ("the repository's campaign-first design memory").
- **Evidence:** The owner did state that Aevor is designed for long-running campaigns (assistant memory note, 2026-12-03). That note is not a repository file, so a reader of the research cannot check it.
- **Fix:** Cite a `design/` document that states the campaign-first principle, or record the owner decision in one.

### R2-17 (observation) Illinois chauffeur licensing is unexamined

- **Affected:** TRN README §4; EQ-TRN-0052.
- **Evidence:**
  - FHWA DL-230 covers general driver licence laws, with footnotes on chauffeur laws for some states. The absence of an Illinois chauffeur footnote does not show that Illinois had no state chauffeur licence.
  - TRN documents only the City of Chicago for-hire licence (*Kluever*, 1913).
- **Fix:** Add an unresolved question: was there an Illinois Secretary of State chauffeur licence or badge in 1927? Check the Illinois Blue Book or the motor vehicle law. This is a lead from background knowledge, not a finding.

### R2-18 (observation) The firearms art brief describes a shortened shotgun "hidden under an overcoat"

- **Affected:** `visual-reference-briefs/firearms.md`, EQ-ARM-0026.
- **Evidence:** It describes where the object is seen in a picture, not how to conceal or modify it. The cut and the sawn grip are described as appearance, at museum-label level. Within §7, in my judgement. Flagged only because it is the closest any of these files comes to a concealment image.
- **Fix:** None required. The coordinator may prefer "carried under an overcoat" in briefs that reach external artists.

### R2-19 (observation) Section 7 and respect audit: no breaches found

- **ARM and EDG.** These state their limits and keep to them. There is no operating, loading, modification, concealment or attack content. The Fly-Lock mechanism is quoted at catalogue level.
- **MED.** It withholds the Betz opiate list and gives no doses. It labels iodine, carbolized petrolatum and bichloride gauze as abandoned practice.
- **EXP.** It lists eleven period hazards explicitly and declines to reproduce the lead tent-proofing recipe. R2-12 is the only exception.
- **CER.**
  - It keeps documented belief, commerce and Aevor fiction in separate places.
  - It names no medium accused only by Houdini.
  - It treats rootwork as a practitioner tradition, distinct from charm advertisers and from "voodoo" framing.
  - It refuses to generate Jewish, Orthodox and Muslim objects until research and owner review are done.
  - It confines museum scenes to invented artifacts.
- No occult claim is presented as fact.

### R2-20 (observation) Unconfirmed but not contradicted

These claims rest on sources I could not reach. I neither confirm nor dispute them:

- the GE refrigerator's 1927 arrival (EQ-DOM-0018);
- the folding-wheelchair date (EQ-MED-0028);
- the iron lung in 1928 (EQ-MED-0036).

Prentiss-Wabers stoves at VL&A (EXP README §2.2) are not found in the VL&A OCR. They may be present under another name. Coleman and Kampkook are confirmed.

## 4. Counts

| Severity | Count | IDs |
|---|---|---|
| Critical | 0 | — |
| Major | 3 | R2-01, R2-02, R2-03 |
| Minor | 12 | R2-04 to R2-15 |
| Observation | 5 | R2-16 to R2-20 |

## 5. Disagreements preserved

- **R2-03.** Whether the 1914 permit ordinance was still in force in 1927 is unknown to both workstreams. I am not asserting that it was. The finding is that edged-weapons omits a documented provision that firearms records, with the same caveat.
- **R2-08.** The pistol-first ranking may well be right. The finding is only that it is not the survey's.
- **R2-13.** Naming real products in a written brief is arguably outside ART-ORIG-015, which governs artwork. I recommend generic names as a precaution, not as a rule breach.

## 6. Resolution

Status: fixes applied by the research coordinator's fix editor (task EQT-031 part 2), 2026-12-04. Nothing committed. Scope was the seven priority 2 workstreams only: their registry files, their dossier directories, and their files in `visual-reference-briefs/` and `game-design-implications/`. The Priority 1 workstreams, character profiles, shared registers and the two directory READMEs were not touched.

**Validator after the fixes:** `aevor-equipment.dll validate` gives 15 workstream files, 0 errors and 37 warnings. The 5 new warnings are W014 in `character-profiles.json` (CP-002, CP-008, CP-011, CP-018 point at merged records). They belong to the other agent's files and were left alone. No relationship in the seven files points at a merged record.

Paths below are relative to `research/history/equipment-1927/`. "Registry" means `registry/records/<workstream>.json`.

| Finding | Outcome | What was done | Files changed |
|---|---|---|---|
| R2-01 | Fixed, and extended | Ward 105/106 source geography set to "National mail order (Baltimore house edition; Chicago head office)" (SRC-ARM-003/004, SRC-EDG-011/012, SRC-EXP-001/002, SRC-MED-007, SRC-TRN-028, SRC-CER-021, SRC-DOM-001/002), with summaries and reliability lines that called them Chicago catalogues reworded. 121 Ward price `place` values set to "United States (Montgomery Ward mail order)". All 40 listed records downgraded to `chicagoAvailability: inferred`, with a note in `basis`. No Chicago-specific evidence was found for any of them (the Chicago customer's testimonial on the EQ-EXP-0003 page is Ward's own advertising and is noted as such). **20 further records** rested on Ward for their Chicago claim, with only non-Chicago sources beside it. They were downgraded the same way: EQ-EDG-0001, -0011, -0012, -0013, -0015, -0024, -0038; EQ-EXP-0001, -0002, -0009, -0016, -0025, -0034, -0040, -0057; EQ-MED-0005, -0032, -0034; EQ-TRN-0033, -0035. Records with real Chicago evidence (VL&A, Bauer & Black, Chicago press, ERJ accident counts, Chicago ordinances) stay `documented`, and their basis now names that evidence. AV-EDG-0001/0003/0004 and AV-EXP-0001 regions changed to national mail order. Two `ubiquitous` classifications that rested on catalogue pages alone were lowered to `common` on the same reasoning as R2-11: EQ-EDG-0001 (with AV-EDG-0001) and EQ-CER-0024. The dossier text that called the Ward scans Chicago catalogues was reworded in EDG §1, ARM §2, TRN §1 and DOM §1. | all seven registries; `edged-weapons/README.md`; `firearms/README.md`; `transportation/README.md`; `domestic-and-institutional/README.md`; `medical-and-scientific/README.md` |
| R2-02 | Fixed | The ARM §5, EXP §5, MED §4 and TRN §3.1 tables were recomputed against the program's reference wages in `historical-economics.md` §2.6/§4.1. These are the Illinois male factory average of $31.12 a week (Aug-Oct 1927, SRC-ECO-013 Table 8) and the NICB unskilled male average of $24.13 a week (49 cents an hour; national, Q3 1927). The occupation and the source are named in every table, and the results are marked as derived. CER's baseline and every CER labour-time figure were rewritten on the same rates. Where a driver comparison is useful, the BLS 457 range of $20-54 is given in place of the single $37.50-46 agreement. New repository sources for the yardstick: SRC-ARM-028, SRC-EXP-021, SRC-MED-041, SRC-TRN-047, SRC-CER-041. PR-ARM-0026 was recomputed (about 18% of $31.12; 23% of $24.13). Teamster wording was removed from EQ-ARM-0005, EQ-ARM-0028, EQ-EXP-0005, -0017, -0044, EQ-CER-0003, -0005, -0011, -0017, -0021, -0025, -0032 and -0035, from the ARM register candidates, and from the EDG wage note. Factual statements about teamsters' own pay (TRN §3.6, EQ-TRN-0016/0017) were kept. | firearms, survival-and-expedition, medical-and-scientific, transportation and occult-and-ceremonial registries; `firearms/README.md`; `firearms/register-candidates.md`; `survival-and-expedition/README.md`; `medical-and-scientific/README.md`; `transportation/README.md`; `occult-and-ceremonial/README.md`; `edged-weapons/README.md` |
| R2-03 | Fixed | New edged law §3.2 covers the 11 May 1914 ordinance (ss. 1-3, 5-8 and companion s. 1753½), read from the council-journal OCR of pp. 186-187, with the shared 1927-continuity caveat. The text is descriptive only. The §1 summary table, the §5 scene list, README finding 5 and §7, and a new register-candidates question 16 were updated. New source SRC-EDG-041 covers the same proceedings as SRC-ARM-011. EQ-EDG-0023 `legalConsiderations` filled: 1905 ss. 2454 and 2461; the 1914 dealer licence and purchase permit; the 1925 intent clause, with "dangerous knife" coverage flagged as an inference; the 1919 minors clause dropped in 1925; and the 10% excise to 1924. The permit and display ban were added to EQ-EDG-0022. The game-design file has a proposal on purchase as an institutional step. | edged-weapons registry; `edged-weapons/law-and-regulation.md`; `edged-weapons/README.md`; `edged-weapons/register-candidates.md`; `game-design-implications/edged-weapons.md` |
| R2-04 | Fixed | Now reads "75 camels for the expedition's total supplies, including 3,000 gallons of gasoline". The Andrews wording is quoted in the logistics file. | `survival-and-expedition/README.md`; `survival-and-expedition/expedition-logistics.md`; `game-design-implications/survival-and-expedition.md` |
| R2-05 | Fixed | PR-ARM-0022 is now $200, dated 1921, with one stick magazine. New PR-ARM-0027 records the $175-200 later prices. It is dated 1928 as a placeholder, carries confidence `weakly-inferred`, and its note says the price may postdate 1927 and that the five-dollar drum is of the same later date. EQ-ARM-0028's basis and citation, ARM §3.6, §5 and §8, and the register candidates were changed to match. | firearms registry; `firearms/README.md`; `firearms/register-candidates.md` |
| R2-06 | Fixed | PR-MED-0011 is now the drop-arm chair at $34.65-38.30. New PR-MED-0036 is the adjustable reclining chair at $37.35-40.35. Both use the reviewer's page-image reading, and the wicker chair is mentioned in the description and notes. EQ-MED-0027's introduction date is now null, with a note. The "did not fold" claim was reworded to "folding X-frame chair is 1930s; no folding chair found in 1927 sources read" in the record, README §3.6 and §7, and the register candidates. | medical-and-scientific registry; `medical-and-scientific/README.md`; `medical-and-scientific/register-candidates.md` |
| R2-07 | Fixed | The chapter was checked against the 1905 code djvu text. The heading sequence is LXXI "Water", then Weapons (OCR "LXXEL"), then LXXIII "Weights and Measures" (OCR "LXXm"), so the chapter is **LXXII**. The page image was not viewed, and the sources say so. SRC-EDG-003's title and locator were corrected, so both workstreams now read LXXII. "Knife" was added to the firearms list as a direct quotation of s. 2454. Registers are now cited to s. 2462, and ss. 2460-2461 are described correctly in the law file and in SRC-ARM-013. | firearms and edged-weapons registries; `firearms/law-and-regulation.md`; `edged-weapons/law-and-regulation.md` |
| R2-08 | Fixed | The survey's own order is quoted. A pistol-first ranking appears only as a labelled inference from the carrying-prosecution figures. | `firearms/README.md` |
| R2-09 | Fixed (sourced) | The date is now sourced. *People v. Niemoth* (SRC-ARM-010) quotes the Chicago information charging a violation of "section 4, Senate Bill 348, in force July 3, 1925 (Laws 1925, p. 339)". The vLex page was rechecked on 2026-12-04. Both law files and EQ-ARM-0001 now cite it and say that the session law itself was not read. The 1925 volume could not be found on archive.org. | firearms registry; `firearms/law-and-regulation.md`; `firearms/README.md`; `edged-weapons/law-and-regulation.md` |
| R2-10 | Fixed in scope | **Passport:** EQ-TRN-0049 kept as the survivor. The COM record had already been merged into it (`mergedInto`, by the other agent) and was not edited here. Temporal class `primary` agrees on both. The $9 + $1 split from the source is added. Confidence raised from `weakly-inferred` to `strongly-inferred`, because the full-text secondary source was confirmed by review. COM-0070's Canada question was carried over as an unresolved question. **Dry cells:** EQ-EXP-0038 renamed "Flashlight cells and bulbs", its description now points to COM, and REL-EXP-0037 (`compatible-with` EQ-COM-0023) was added. Narrowing COM's description is for the other agent. **Physician:** REL-MED-0033 now has `to: EQ-OCC-0009`. **Razor:** EQ-EDG-0024 changed to `inferred`. **Ice pick:** EQ-EDG-0036 and AV-EDG-0013 changed from `ubiquitous` to `common`; Chicago stays `documented` on the strength of the Chicago press items. **ARM/EDG 1925 act:** firearms law §2.1 now points to edged law §2.3 for s. 1. **W014:** no relationship in the seven files targets a merged record. | transportation, survival-and-expedition, medical-and-scientific and edged-weapons registries; `firearms/law-and-regulation.md` |
| R2-11 | Fixed (EDG, EXP, MED); DOM marked | EQ-EDG-0036 changed to `common`. EQ-EXP-0027 changed to `common` and `inferred`, with a basis explaining that a manual is not evidence of practice. EQ-EXP-0046 to -0049 are reframed as British evidence, with confidence `weakly-inferred` and geographic notes. EQ-MED-0021 changed to `strongly-inferred`, with the reason in its basis. EQ-DOM-0018 keeps `independently-corroborated`, because the workstream did read both advertisements, but its note no longer says "confirmed" and it now carries a recheck question (see R2-20). | edged-weapons, survival-and-expedition, medical-and-scientific and domestic-and-institutional registries; `survival-and-expedition/README.md` |
| R2-12 | Fixed | The dose was removed from EQ-EXP-0028 and from the SRC-EXP-014 summary, both of which now say "dose printed in the advertisement (not reproduced)". The citation was reworded to match, and the price was kept. | survival-and-expedition registry |
| R2-13 | Fixed | Replaced with generic labels: "compact submachine gun of the early 1920s" and "drum-fed submachine gun" for Thompson; "refrigerator with the cooling unit on top" for GE-type; "canvas portage pack" for Duluth-style; "sleeping car" for Pullman sleeper. No other brand names were found in the seven briefs. | `visual-reference-briefs/firearms.md`, `domestic-and-institutional.md`, `survival-and-expedition.md`, `transportation.md` |
| R2-14 | Fixed | The caveat was carried into README §7, the EQ-MED-0025 description and anachronism warning, the register candidates and the game-design table. | medical-and-scientific registry; `medical-and-scientific/README.md`; `medical-and-scientific/register-candidates.md`; `game-design-implications/medical-and-scientific.md` |
| R2-15 | Fixed | DOM §3.5 now gives $79.50-87.50 for electric washers and about $71.50 for the engine-drive washer separately. | `domestic-and-institutional/README.md` |
| R2-16 | Fixed (citation); decision with owner | Citations reworded to "owner direction (to be recorded in design/; see research-status.md, OD-EQ-19)". A third instance was found and changed in the same way: `game-design-implications/transportation.md`, which cited "the repository's Claude Code memory". Recording the direction in `design/` is owner decision OD-EQ-19. | `game-design-implications/survival-and-expedition.md`, `occult-and-ceremonial.md`, `transportation.md` |
| R2-17 | Fixed (as an open question) | Added as an unresolved question in TRN §4 and §17 item 1, and in register-candidates question 2. It is labelled as a lead, not a finding. | `transportation/README.md`; `transportation/register-candidates.md` |
| R2-18 | Fixed (optional) | "Hidden under an overcoat" changed to "Carried under an overcoat". | `visual-reference-briefs/firearms.md` |
| R2-19 | No change needed | — | — |
| R2-20 | Fixed (marked) | GE refrigerator, folding wheelchair and iron lung are marked as unverified by the review in the record notes (EQ-DOM-0018, EQ-MED-0028, EQ-MED-0036, each with a recheck question), in DOM README §3 and §7, in MED README §3.6 and §7, and in both register candidates. Prentiss-Wabers is now marked unconfirmed in EXP README finding 2. | domestic-and-institutional and medical-and-scientific registries; `domestic-and-institutional/README.md`; `domestic-and-institutional/register-candidates.md`; `medical-and-scientific/README.md`; `medical-and-scientific/register-candidates.md`; `survival-and-expedition/README.md`; `visual-reference-briefs/domestic-and-institutional.md` |

### 6.1 Cross-workstream links

18 `toText` relationships that named a record existing in another workstream were converted to `to` links:

- **ARM:** REL-ARM-0018 → EQ-SEC-0035.
- **EXP:** REL-EXP-0010 and -0011 → EQ-TRN-0001; REL-EXP-0014 and -0015 → EQ-TRN-0046.
- **MED:** REL-MED-0018 → EQ-PER-0041; REL-MED-0020 → EQ-COM-0023; REL-MED-0028 → EQ-COM-0020; REL-MED-0032 → EQ-PER-0038; REL-MED-0033 → EQ-OCC-0009; REL-MED-0034 → EQ-OCC-0015.
- **CER:** REL-CER-0006 → EQ-COM-0052; REL-CER-0017 → EQ-PER-0048; REL-CER-0019 → EQ-PER-0051; REL-CER-0020 → EQ-PER-0046.
- **DOM:** REL-DOM-0020 → EQ-COM-0061; REL-DOM-0021 → EQ-COM-0045; REL-DOM-0022 → EQ-OCC-0040.

Five relationships were added where one `toText` named several records, plus the R2-10 dry-cell link:

- REL-ARM-0022 → EQ-SEC-0022 (handcuffs);
- REL-ARM-0023 → EQ-OCC-0005 (whistle);
- REL-DOM-0026 → EQ-COM-0020 (radio);
- REL-DOM-0027 → EQ-COM-0001 (telephone);
- REL-EXP-0037 → EQ-COM-0023 (the R2-10 dry-cell link).

`toText` was kept for two groups:

- **Infrastructure and knowledge dependencies:** permit office, express service, telephone operator, electric service, filling stations, baggage rooms, training and technique.
- **Objects with no record anywhere yet:** fencing mask, Knights Templar uniform, Boy Scout uniform, butcher's trade tools, knife chain, sheaths and scabbards, kerosene fuel, the expedition short-wave set (EQ-COM-0030 is a licensed amateur station, not the same object), luminous bands, tarot key, loose tea and policy-lottery numbers.

### 6.2 Visual-brief audit items (added by the coordinator)

All of these were applied in the seven per-workstream brief files.

**Medical and scientific**
- "Red Cross-type outfit" now reads "first-aid outfit".
- The cabinet's painted cross is now green, with "no red cross on white (protected emblem)".

**Domestic and institutional**
- "GE-type" now reads "refrigerator with the cooling unit on top".

**Firearms**
- "Thompson" now reads "compact submachine gun of the early 1920s" or "drum-fed submachine gun".
- An OD-EQ-11 note was added before the service .45 entry, covering EQ-ARM-0011 to -0013, and before the submachine-gun entry.

**Transportation**
- The invented names "Lakefront Cab Co.", "Ashgrove Dairy" and "Calder Coal & Ice" were removed, and the signage is now unlabelled or illegible. The approved list in `docs/art/in-world-names.md` has no cab, dairy or coal name.
- "Pullman sleeper" now reads "sleeping car".
- An OD-EQ-11 note (by extension to vehicles) was added before the two low-priced car entries.

**Survival and expedition**
- "Duluth-style pack sack" now reads "canvas portage pack".
- An ART-ORIG-016 / OD-EQ-06 sign-off note was added to the Mongolian camp entry and to the expedition scenes.

**Occult and ceremonial**
- The heading "Theosophical headquarters" now reads "Esoteric society headquarters".
- An OD-EQ-06 sign-off note was added to the storefront church.

**Domestic and institutional**
- An OD-EQ-06 sign-off note was added for the religious pictures in working-class homes.

### 6.3 For the owner or coordinator

- **OD-EQ-19 (R2-16).** The campaign-first direction still needs a `design/` document. Until then the three game-design files cite owner direction.
- **OD-EQ-11 and OD-EQ-06.** The briefs flag these decisions but cannot settle them.
- **Wider effect of R2-01.** 20 more records than the review listed were downgraded, and two `ubiquitous` classifications were lowered. The coordinator may wish to check that the Priority 1 fixes treat comparable records the same way.
- **Left for the other agent.** Narrowing the description of EQ-COM-0023 to radio and bell batteries (R2-10). The W014 warnings in `character-profiles.json`.
