# Package A answers: Tribune 1927 advertisements and classifieds (EQT-091, batch EQB-009)

Status: 2026-12-06. This is historical research. It is not approved rules or canon. Nothing here edits the registry, the shared registers or `character-profiles.json`.

- Proposed changes: [proposed-registry-changes.md](proposed-registry-changes.md)
- Sources: [sources.md](sources.md)
- New register candidates: [register-candidates.md](register-candidates.md)

Scope: the 40 questions of Package A in [../../r1-work-plan.md](../../r1-work-plan.md) (P1 0, P2 9, P3 31). Firearm and weapon questions are reported descriptively only.

Labour time uses the project benchmarks: NICB unskilled male pay of $24.13 a week (49c an hour), and the Illinois male factory average of $31.12 a week where a skilled view helps.

## Summary

| Verdict | Count | P2 | P3 | Questions |
|---|---|---|---|---|
| Answered | 4 | 1 | 3 | UQ-177 (P2); UQ-012, UQ-101, UQ-118 (P3) |
| Partly answered | 16 | 5 | 11 | UQ-007, UQ-026, UQ-168, UQ-223, UQ-272 (P2); UQ-028, UQ-094, UQ-119, UQ-124, UQ-132, UQ-165, UQ-238, UQ-250, UQ-268, UQ-277, UQ-284 (P3) |
| Narrowed | 6 | 1 | 5 | UQ-280 (P2); UQ-139, UQ-251, UQ-273, UQ-274, UQ-275 (P3) |
| Still open | 14 | 2 | 12 | UQ-035, UQ-164 (P2); UQ-019, UQ-066, UQ-070, UQ-092, UQ-106, UQ-140, UQ-169, UQ-206, UQ-246, UQ-260, UQ-281, UQ-285 (P3) |
| **Total** | **40** | **9** | **31** | No P1 questions in this package |

### Access shorthand

- **image**: the printed page was read from the archive.org page image (an IIIF crop), and every price quoted was checked against it. The source is recorded as pages-read.
- **OCR**: the figure comes from archive.org OCR text only (excerpt-read). Such figures are leads, not evidence.

### Locators

Issues are cited by archive.org identifier, `per_chicago-daily-tribune_1927-MM-DD_86_NNN`, at `https://archive.org/details/<id>`. Pages are cited as image index `n` (the hOCR `page_0000nn`), which is not the printed page number.

### Method notes (for re-use)

1. **Search.** archive.org full-text search (`services/search/beta/page_production/?service_backend=fts&user_query=<q> AND collection:pub_chicago-daily-tribune AND year:1927`).
   - Each query takes 30-60 s, so batches were run as parallel background processes.
   - The FTS returns issues, not pages.
2. **Locate.** Each hit was located on its page by downloading `<id>_hocr.html` (about 19 MB) and regex-matching word bounding boxes.
3. **Read.** The area was then read from an IIIF crop, `https://iiif.archive.org/iiif/<id>$<n>/<x>,<y>,<w>,<h>/<outw>,/0/default.jpg`. The full page is about 15,400 x 18,300 px.

OCR digits in display type are unreliable. Two OCR misreads were caught against the page image:

- Raklios's 25c read as 23c.
- Paullin's sable coat at $1,875 read as $1,873.

The classified columns can be read from the image, though not from the OCR.

---

## UQ-007 Army and Navy surplus in Chicago (P2)

**Verdict: partly answered.** One Loop "army store" is documented with addresses and prices. No bayonets, trench knives or helmets were found advertised, and nothing shows the M1917 helmet sold as civilian surplus.

**Barney's Army Store, 25 W. Van Buren** (image):

- *14 July 1927, `1927-07-14_86_167` n17*, "Barney's Vacation Bargains":

  | Item | Price | Labour time (NICB) |
  |---|---|---|
  | 7 x 7 ft auto tents of 10-oz. duck with stakes and ropes (wall, umbrella, tourist and Pullman tents also carried) | $7.45 | 15 h |
  | Khaki folding cots | $2.95 | |
  | Field glasses "worth $12.50", in a leatherette case | $5.75 | |
  | 16-in. high-top boots | $4.95 | |
  | Two-burner gasoline camp stoves | $3.45 | |
  | Grey full-size wool blankets | $3.95 | |
  | Camp stools | 49c | |

- *3 November 1927, `1927-11-03_86_263` n5*:
  - "$9 Hi-Top Boots $5.95" (moccasin toe, brown leather, men and women)
  - "$20 All-Leather Coats $7.95" (beaverized collar, wool lined): 16 h
  - women's Scotch plaid slickers $1.00, Saturday only

Neither advertisement says that the stock was government surplus. In 1927 copy, an "army store" reads as a cut-price outdoor and work-clothing store; see the register candidate.

**OCR leads, not image-checked:**

- Red Front Army Store, 4702 [street cut] (classified, 30 September 1927)
- a fire at an "army store" on West Madison (news, 25 April 1927)
- "army goods" stores 1925-29 (22 hits; Ratner; Nitsky at 5101 ...)

**Searches tried (FTS, Tribune):**

| Query | Hits | Result |
|---|---|---|
| "army store" 1927 | 12 | Barney's ×4 |
| "army and navy" AND store 1927 | 88 | |
| "army and navy stores" 1925-29 | 1 | |
| "army and navy" AND helmets 1925-29 | 46 | all news, no advertisements |
| "trench knives" 1925-29 | 0 | |
| "government surplus" 1927 | 0 | |
| "army blankets" 1927 | 1 | |
| "army shoes" AND "$" 1927 | 1 | |
| "army goods" 1927 | 2 | |
| "army goods" 1925-29 | 22 | |

**Remaining:** helmets and bayonets.

- **Best route:** 1927 Chicago city directory (classified "Army and Navy Goods") and Bannerman's 1927 catalogue (national).
- **Fallback:** Daily News advertisements on microfilm.

## UQ-012 Spectacles: where bought and at what price (P3)

**Verdict: answered.** Chicagoans bought corrective glasses over the counter at optical chains and department-store optical departments. Examination by registered optometrists was free.

| Date and locator | Seller | Offer | Labour time (NICB) |
|---|---|---|---|
| 15 Mar 1927, `1927-03-15_86_63` n2 (image) | Schulte, four Loop stores: 136 N. State, 16 S. Michigan, 17 W. Madison, 118 S. Dearborn | "Schulte Colonial Glasses $6, $9.50, $12.50"; "Twenty Distinctive Styles at $5 to $30"; registered optometrists examine "without charge" | $6 = 12 h; $30 = 61 h |
| 15 May 1927, `1927-05-15_86_20` n47 (image) | The Fair, Optical Department, seventh floor | "Double Sight SPECTACLES $1.00", Zylo frames, far and near vision, 3-day offer | 2 h |
| Same issue, n80 (image) | Hillman's, second floor | "$10.00 Toric Eyeglasses ... complete for $4", "Have Your Eyes Examined Free!" | 8 h |

OCR leads:

- Almer Coe (34 hits in 1927), introducing Univis bifocals
- a sale of Kumfort-bridge frames at $1.39 (28 July)

Searches:

| Query | Hits |
|---|---|
| "eyes examined" AND glasses | 23 |
| spectacles AND examined | 41 |
| "almer coe" | 34 |

Registry: price observations on EQ-PER-0038, which is the survivor of EQ-CLO-0041. This also answers EQ-CLO-0041's open question.

## UQ-019 Renting evening clothes and other goods (P3)

**Verdict: still open.**

**Searches tried (FTS, Tribune, 1927):**

| Query | Hits |
|---|---|
| "dress suits" AND rent | 10 |
| "dress suits" AND "for hire" | 3 |
| "full dress suits" AND rented | 5 |
| "full dress" AND "for rent" | 20 |
| tuxedo AND rental | 105 |
| typewriters AND rent AND "per month" | 185 |

The snippets reviewed showed no dress-suit rental price. One typewriter-rental classified lead (8 January 1927, OCR) was not image-checked.

**Best route:** the city directory's "Dress Suits to Rent" heading, then image-read classifieds under "Typewriters" and "Furniture for rent". The 185 typewriter hits are a good image-reading target.

## UQ-026 Loop department-store clothing prices (P2)

**Verdict: partly answered.** These are Chicago prices for men's suits and shirts, a high-end dress clearance and cut-price outerwear.

- **The Davis Store**, half-price sale of men's suits, second floor (27 Jun 1927, `1927-06-27_86_152` n14, image):
  - regular $35 suits $17.50 (36 h NICB)
  - regular $45 suits $22.50
  - regular $50 suits $25.00 (1.0 week)
  - OCR continues: regular $60 suits $30, regular $65 suits $32.50
- **The Fair**, men's broadcloth and madras shirts $1.45 "Very Special" (15 May 1927 n47, image): 3 h.
- **Milgrim**, 600 S. Michigan ("Paris"), "Final Clearance DRESSES $35 formerly priced to $185" (3 Jan 1927, `1927-01-03_86_2` n23, image).
- **Barney's**, all-leather coats $7.95 (see UQ-007).

**OCR leads:**

- 6 July: young men's suits $30 and $40, men's suits $50
- 24 July: "$39.75 to $49.75 dresses now $29.75" and "$25.00 dresses now $18.75"

**Searches:**

| Query | Hits |
|---|---|
| "the fair" AND "men's suits" | 50 |
| "mandel brothers" AND dresses | 114 |
| "carson pirie scott" AND dresses | 79 |
| goldblatt AND dresses | 41 |

**Remaining:** Field's and Carson's own women's ready-to-wear prices, and women's coats and hats. Image-reading the 114 Mandel and 79 Carson hits is the next step.

## UQ-028 Laundry, pressing and shoe repair (P3)

**Verdict: partly answered.**

- **Shoe repair** (image): The Davis Company Bargain Basement, "Genuine oak leather half soles with durable rubber heels, sewed or nailed on any size shoe for only $1 ... while you wait", with private upholstered booths to wait in (31 Mar 1927, `1927-03-31_86_77` n1). That is 2 h of NICB pay. "Half soles" also appears at Leiter's and the Boston Store (OCR).
- **Laundry** (image): Alpha Wet Wash, 119-23 E. 69th St., "Hydro 25 lbs., $1.95. Special Wednesday, Thursday and Friday 20 Lbs.—$1.50", with wet wash, flat work and rough dry also offered (10 Apr 1927, `1927-04-10_86_15` n114, already registered as SRC-DOM-049). That is 4 h. A 1927-09-11 article on the "false economy of the wet-wash" is OCR only.

**Searches:**

| Query | Hits |
|---|---|
| "half soles" | 22 |
| "wet wash" | 55 |
| laundry AND "per pound" | 54 (no price in snippets) |
| "cleaned and pressed" | 1 (news) |
| "suits pressed" | 0 |

**Remaining:** suit pressing and collar starching.

- **Best route:** BLS *Retail Prices* bulletins do not cover services. Try Cleaners' and Dyers' trade press, and image-read the Tribune "Cleaning and Dyeing" classifieds.

## UQ-035 Chicago retail prices for revolvers and ammunition (P2)

**Verdict: still open.** Recorded descriptively; no product detail sought.

**Searches (FTS, Tribune, 1927):**

| Query | Hits | Result |
|---|---|---|
| revolvers AND "von lengerke" | 1 | Von Lengerke & Antoine "Out of Doors" advertisement, 14 January, 333 S. Wabash per OCR; no revolver price in the snippet |
| revolvers AND "sporting goods" | 22 | crime news |
| pistols AND "$" AND "sporting goods" | 18 | crime news |
| revolver AND cartridges | 16 | crime news |

No 1927 Tribune advertisement offered revolvers at a price. This is consistent with the city's permit-to-purchase and dealer-licence regime (EQ-SEC-0055, EQ-SEC-0056), though nothing here proves the absence.

**Best route:** the VL&A 1926 catalogue (Chicago dealer; its archive.org identifier was not found in this pass). Pawnshop prices would need court or police records.

## UQ-066 Primus stove price and stockists (P3)

**Verdict: still open.** FTS `primus AND stove` 1927 found 0 Tribune hits.

**Best route:** the VL&A 1926 catalogue (leaf n = even page/2 + 1, per the program's source-access notes) and Abercrombie & Fitch catalogues.

## UQ-070 Marshall Field's 1927 camping pages (P3)

**Verdict: still open.**

**Searches:**

| Query | Hits |
|---|---|
| "marshall field" AND camping | 65 |
| "marshall field" AND tents | 105 |

Neither set showed a Field's camping advertisement with prices in the snippets checked. A Chicago Loop comparator was found instead: Barney's Army Store camping prices of July 1927 (UQ-007).

**Best route:** Field's advertisements are run-of-paper, so image-read the June 1927 Sunday issues. Field's catalogues are at the Chicago History Museum.

## UQ-092 Messenger pay and transport (P3)

**Verdict: still open.**

**Searches (1927):**

| Query | Hits | Result |
|---|---|---|
| "messenger boys" | 3 | One news item (28 July, OCR): "The terms on which the messenger boys are paid are altered, and they seem satisfied". Place not established; not image-checked. |
| "messenger boys" AND "per week" | 3 | Same items |
| "western union" AND messengers | 8 | No wage |

**Best route:** U.S. Children's Bureau and Illinois Department of Labor studies of messenger service. Image-read "Boys wanted" classifieds for Western Union and Postal Telegraph.

## UQ-094 Prices of other receiving sets (P3)

**Verdict: partly answered.** A stand-alone all-electric set is now priced. Crystal and portable sets remain open.

Woodlawn Phonograph Co., 1314 E. 63d St. (27 Nov 1927, `1927-11-27_86_48` n106, image) advertised:

> "Sparton ... ALL-ELECTRIC A-C RADIO, One-Dial Control. NO A Battery, B Battery, C Battery, Acids, Trouble. Light socket operated without batteries of any kind ... seven tubes and one dial control ... Cabinet in beautiful American crotched walnut, complete with tubes and built-in cone speaker and illuminated dial. Complete, $375. Convenient Terms — Other Models from $188 Up."

- $375 = 15.5 weeks of NICB pay (12.1 weeks at the Illinois factory rate).
- $188 = 7.8 weeks.

**Searches (1927):**

| Query | Hits | Result |
|---|---|---|
| "all electric" AND radio | 46 | |
| "crystal set" | 4 | One "two dollar crystal set" in fiction, not an offer |
| "crystal sets" | 3 | |
| portable AND radio | 181 | Not reviewed in depth |

**Best route for crystal and portable sets:** image-read the 181 portable-radio hits, beginning with June-July vacation issues, and *Radio Retailing* 1927.

## UQ-101 A 1927 Chicago street guide or map (P3)

**Verdict: answered** (one priced map; other guides unknown).

The Tribune sold its own map (29 May 1927, `1927-05-29_86_22` n95, image; left edge of some lines cut):

> "Chicago Tribune's Special Detailed ROAD MAP of CHICAGOLAND. Price 25c (35c by mail) at the Chicago Tribune Public Service Office, One South Dearborn Street or Tribune Tower Lobby."

It is pocket size and in five colours, with auto routes around Lake Michigan on one side and a detailed Chicagoland map on the other. It was offered again on 28 August (OCR). 25c is 31 minutes of NICB pay.

**Searches:**

| Query | Hits |
|---|---|
| "street guide" AND chicago | 0 |
| "map of chicago" | 2 |

Registry: EQ-TRN-0045 (also relevant to EQ-COM-0069, the city street map and guide).

## UQ-106 The Band-Aid in Chicago drugstores (P3)

**Verdict: still open.**

**Searches:**

| Query | Hits |
|---|---|
| "band-aid" 1926-28 | 1 |
| "band aid" 1925-29 | 1 |

Both hits were irrelevant. No Tribune advertisement was found, which is consistent with ANA-069.

**Best route:** Johnson & Johnson trade price lists, *American Druggist* 1927, and Walgreen advertising (Chicago-based).

## UQ-118 Hertz Driv-Ur-Self rates (P3)

**Verdict: answered.**

**Rates** ("Rates for Hertz Driv-ur-self Service", 18 Feb 1927, `1927-02-18_86_42` n12, image):

- Week days:
  - large 6-cylinder gear-shift cars 18c per mile
  - Chevrolets 16c per mile
  - minimum 2 miles per hour
- Evenings, Sundays and holidays: "35c per hour additional after 6 p.m. Saturdays, all day Sundays and Holidays".
- Distance discounts: 1c off per mile for 50-99 miles a day, 2c off for 100 or more.
- Weekly rate (7 days, 200 miles):
  - large 6-cylinder $36.00 (1.5 weeks of NICB pay)
  - Chevrolets $32.00 (1.3 weeks)
  - extra miles 18c and 16c
- All rates include gas and oil.
- A $10 deposit is required "for all trips of 24 hours or less".

On 19 October 1927 (`1927-10-19_86_250` n15, image): "$3.95 pays for a trip of 20 miles, allowing 10 hours, any week day or week night. Gas and oil included." That is 8 h of NICB pay.

**Stations and ownership** (29 Jun 1927, `1927-06-29_86_154` n3, image; this issue is already registered as SRC-COM-052):

- Stations:
  - Loop: 333 S. Franklin and 357 N. State
  - North: 1131 Devon, 4340 Broadway and 3742 Lawrence
  - South: 344 E. 63rd, and others cut off
- Terms: renting is on the phone-book basis ("If your name is in the phone book ... we rent you a car without further identification").
- Insurance: $10,000/$20,000 public liability, $1,000 property damage, collision over $10, fire and theft.
- Fleet: Buick, Hertz and Chevrolet cars.
- Ownership: "300 CITIES 10,000 CARS ... BACKED BY THE YELLOW TRUCK & COACH MANUFACTURING COMPANY—A SUBSIDIARY OF THE GENERAL MOTORS CORPORATION".

**GM question:** GM control through Yellow Truck & Coach is documented by January 1927 (SRC-TRN-014, already in EQ-TRN-0008) and again in June 1927. A GM purchase dated later in 1927 is therefore ruled out. The exact date of the acquisition before then is not established from a source read.

## UQ-119 Lake steamer lines and fares (P3)

**Verdict: partly answered.** Excursion fares are documented. Goodrich's own fares and Graham & Morton remain open.

29 Jul 1927, `1927-07-29_86_180` n11 (image):

- **Steamer Iroquois** (oil-burning), daylight cruise:
  - "ONLY 75c ROUND TRIP DAILY", leaving Chicago 9:45 a.m. and home 9:30 p.m.
  - "Sat. & Sun. Round Trip $1.50"
  - night boats Friday and Saturday
  - "50c Benton Harbor & St. Joe", 8 a.m. daily except Saturday and Sunday
  - docks: "South Haven Line Docks—N. W. End of Municipal Pier"
- **"Famous steel ship THEODORE ROOSEVELT, Greyhound of the Great Lakes"**:
  - "$1.50 Round Trip Sun.-Hol."
  - "$1.25 one way, 10 a.m., $1.75 one way on all other service; $3.00 round trip, unlimited"
  - connecting bus to Saugatuck and Kalamazoo
  - docks at Municipal Pier
- A "GOODRICH STEAMSHIP LINES" panel adjoins. Advertisement boundaries are unclear, so the operator of the Roosevelt advertisement is not asserted.

The 75c fare is 1.5 h of NICB pay; the $3.00 round trip is 6 h.

**Searches:**

| Query | Hits |
|---|---|
| goodrich AND steamship AND fare | 147 |
| "graham & morton" | 0 (the OCR may render the ampersand differently) |

**Best route:** image-read the Goodrich advertisements among the 147 hits (June-August Sunday resort pages), and search "graham and morton" without the ampersand.

## UQ-124 Garage, parking and repair costs (P3)

**Verdict: partly answered** (garage rent only).

20 Apr 1927, `1927-04-20_86_94` n35, image; this issue is already registered as SRC-CLO-029:

> "TO RENT—SOUTH SHORE: 6 ROOMS, 2 baths, sun parlor and sleeping porch; 6833 East End-av., 1st apt. English basement bldg.: $135 month. Heated garage: $15, if desired." (H. H. Decker & Co.)

The garage is $15 a month by context, or 31 h of NICB pay.

**Searches (1927):**

| Query | Hits |
|---|---|
| "heated garage" | 79 |
| garage AND "per month" | 276 |
| parking AND "per day" | 150 |

Only this one entry was image-read.

**Remaining:** Loop parking and repair labour rates. **Best route:** image-read Loop garage advertisements among the 150 "per day" hits; *Motor Age* (Chicago) service-rate articles.

## UQ-132 Ronson's automatic lighter (P3)

**Verdict: partly answered.** A 1927 Chicago price is found; the introduction date is not.

11 Dec 1927, `1927-12-11_86_50` n92 (image for the text):

> "New Ronson lighters, $5. Assorted leather and nickel finish. Unusually simple in operation."

The department is on the first floor, Wabash side. The store is probably Mandel Brothers ("famous for silks"), from OCR only. $5 is 10 h of NICB pay.

1928 OCR leads: "RONSON DE-LIGHT (Trade Mark Reg. Pats. Pend.)" on 27 May 1928 and a Ronson table lighter on 21 October 1928. That patents were still pending in 1928 fits a 1926-27 introduction but does not date it.

**Search:** ronson AND lighter 1927-28 (16 hits).

**Best route for the date:** Ronson's US patents (patent search was not tried in this pass) and the 1926-27 jewelry and tobacco trade press.

## UQ-139 Alarm and central-station companies (P3)

**Verdict: narrowed.** Descriptive only.

**Searches (1927):**

| Query | Hits | Result |
|---|---|---|
| "burglar alarm" | 13 | All news (false alarms, a shop alarm on 29 July) |
| "burglar alarm" AND "central station" | 2 | |
| "american district telegraph" | 1 | |

OCR leads, not image-checked: a classified mentioning "A.D.T. burglar alarm service" (13 February 1927) and an ADT office mention (22 March). No subscription rate.

**Best route:** the 1927 city directory under "Burglar Alarms" and *The Spectator* or *Weekly Underwriter* on central-station rates.

## UQ-140 Safe deposit box rent (P3)

**Verdict: still open.**

**Searches (1927):**

| Query | Hits | Result |
|---|---|---|
| "safe deposit" AND "$3" | 31 | No rent figure in the snippets |
| "safe deposit boxes" AND "a year" | 5 | All news |

**Best route:** image-read bank advertisements in the January 1927 financial pages. No rent figure was found in the snippets, and none is recorded.

## UQ-164 Ice prices and delivery (P2)

**Verdict: still open.**

**Searches (1927):**

| Query | Hits | Result |
|---|---|---|
| ice AND "per hundred" | 9 | None an ice price |
| "ice company" AND "per hundred" | 1 | |
| "ice card" | 4 | Mentions only (11 September and 27 November, OCR) |
| "pounds of ice" | 4 | |
| "city ice" | 23 | City Ice & Fuel; no price |

**Best route:** BLS *Retail Prices* bulletins do not include ice. Try the Chicago Board of Health or Council hearings on ice prices (summer 1927), *Ice and Refrigeration* (Chicago trade journal), and Daily News coverage of the ice price for the season.

## UQ-165 Price of the GE refrigerator (P3)

**Verdict: partly answered.** The first Chicago showing is dated; the price is not.

3 Aug 1927, `1927-08-03_86_184` n15 (image):

> "The new General Electric Refrigerator incorpo[rates] the most advanced features ... It is the first completely self-contained ref[rigerator] the world has ever known." "R. COOPER, JR. INC., Illinois Dis[tributors], Telephone Franklin 3174, 824 Tower Court, Chi[cago]"

The advertisement has a "[Refri]geration Salon" near the Water Tower and no price. The earliest Tribune hit is 14 July 1927 (OCR: "Tower Court you may now inspect the refrigerator").

This places the GE model on view in Chicago from mid-July 1927, earlier than the 31 October Washington advertisement in ANA-052; see register-candidates.md.

**Comparator (OCR, not GE):** the Davis store sold an "electric refrigerator of well known make" at $198 on 4 April 1927.

**Searches:**

| Query | Hits |
|---|---|
| "general electric" AND refrigerator 1927 | 36 |
| "general electric refrigerator" 1927-28 | 12 |

**Best route:** image-read the 12 hits of late 1927 and 1928 for a price line, and GE's 1927 dealer bulletins.

## UQ-168 Hotel rooms and rates (P2)

**Verdict: partly answered.**

| Date and locator | Hotel | Rates (image) |
|---|---|---|
| 29 Sep 1927, `1927-09-29_86_233` n6 | Hotel Eitel, 900 Rush St. near Oak St. Beach, "Permanent and Transient" | "Beautiful Outside Rooms with Bath $2.50 Per Day, $16.50 Per Week And Up. Dining Room and Coffee Shop." $2.50 = 5 h of NICB pay; $16.50 a week = 0.68 of a NICB week. |
| 10 Apr 1927, n164 (SRC-DOM-049) | Argyle Hotel, 1067 Argyle (residential, completely redecorated) | single rooms $6.50-$10; double $9-$12; two rooms with kitchenette $14-$16 (weekly by context) |

OCR leads:

- "$1.50 per day single, $2.50 per day" (28 October)
- Hotel Dorchester, rooms with bath (20 June)
- "Rates, $2.50 per day" (8 August)

**Searches (1927):**

| Query | Hits |
|---|---|
| hotel AND "rooms with bath" | 115 |
| hotel AND "with bath" AND "$2.50" | 179 |
| hotel AND "$2 up" | 92 |

**Remaining:** furnishing, and the Loop commercial hotels' own rates. **Best route:** *Hotel Monthly* 1927; image-read the 179 "$2.50" hits.

## UQ-169 Movie-palace cooling (P3)

**Verdict: still open.**

**Searches (1927):**

| Query | Hits | Result |
|---|---|---|
| theatre AND "cooled by" | 4 | Resort and hotel copy, not theatres |
| theater AND refrigerated | 18 | Not image-read |
| theater AND "degrees cooler" | 0 | |
| "cooling plant" AND theater | 2 | |

**Best route:** image-read the Balaban & Katz display advertisements of June-August 1927, which are large and on fixed amusement pages, for "cooled" wording. Start with the 18 "refrigerated" hits.

## UQ-177 Domestic servants' wages (P2)

**Verdict: answered for 1927** from the Tribune help-wanted column, read from the page image. The OCR of this column is unusable, as EQT-086 found.

27 Sep 1927, `1927-09-27_86_231` n37, Help Wanted, household section (image):

| Advertisement (quoted) | Weekly wage | Share of NICB week |
|---|---|---|
| "GIRL—GENERAL HOUSEWORK; $18. 6326 Sheridan-rd." | $18 | 0.75 |
| "GIRL—WHITE, EXP., FOR GENERAL housework. $15." | $15 | 0.62 |
| "MAID—WHITE; GENERAL HOUSEWORK; no washing; $18-$20. ... Winnetka" | $18-$20 | 0.75-0.83 |
| "MAID—SECOND. White; exper.; Evanston family of 6; $22 per wk." | $22 | 0.91 |
| "HSWK.—WHITE, PLAIN COOKING. TWO adults; $12 wk.; sml. apts." | $12 | 0.50 |
| "GIRL—ASST. WITH HSWK., $8; HOME night ... Hrs. 9-5." | $8 | 0.33 |
| "MOTHER'S HELPER—WHITE, NO WASHing; one child. $8." | $8 | 0.33 |
| "WOMAN—YOUNG, TO WORK IN OFFICE and assist with housework. $12 per week, room, and board" | $12 + room and board | |
| "MAID—WHITE, First class, gen. hswk. and cooking; no washing; best wages" | unstated | |

Most entries specify "WHITE". One sought a "refined southern colored woman, who can drive car for traveling lady" as a nurse; no wage was given. Room and board are not stated in most entries but are usual for live-in places. The figures fall between the Urban League figures of about 1920 and the 1930 medians ($19.50 white, $17 Black; historical-economics §2.11.8).

Day workers' own asking rates (25 Jul 1927, `1927-07-25_86_176` n25, Situations Wanted, image):

- "COL. LDRY., CLEAN. windows, woodwork: $3.50" (a day)
- "CLEANING, 50C AN HR."

Practical access: the colour line in these columns is documented setting (OD-GDI-09), not a mechanic.

## UQ-206 Hunting and fishing guides' rates and season earnings (P3)

**Verdict: still open.**

**Search:** guide AND "$5 a day" 1927 found 13 hits: hospital costs, investment guides and fiction. None was a guiding rate.

**Best route:** Wisconsin Conservation Commission biennial reports (archive.org), Minnesota Game and Fish reports, and resort advertisements in the Tribune's Sunday resort section (search "guides furnished").

## UQ-223 Weekly furnished-room rents by district (P2)

**Verdict: partly answered.** These are one Sunday's furnished-rooms column, read by district from the image: 10 Apr 1927, `1927-04-10_86_15` n164, an issue already registered as SRC-DOM-049.

| District | Entries (quoted or abbreviated) | Weekly | Share of NICB week |
|---|---|---|---|
| West Side | "CLEAN rm.; only $3.50"; "CLEAN RM. home. $4 wk."; "SGLE. for young man; steam, electric; $4.50"; "STM. HTD. suit. 1-2, $5-$6.50" | $3.50-$6.50 | 0.15-0.27 |
| North Side | Argyle Hotel single $6.50-$10, double $9-$12, 2 rooms with kitchenette $14-$16; Briar Pl. "LG. FR. R. ... sgl. rm., $5-10"; near Belmont Hotel "Lge., sunny rm. ... $10" | $5-$10 (rooms) | 0.21-0.41 |
| South Side (Woodlawn/Hyde Park) | "WOODLAWN, 6133 ... well furn. rm. for business man, $5"; "BEAU. FRT. RM., $5; PIANO; park, lake; 55th I.C." | $5 | 0.21 |

The weekly period is stated on one entry ("$4 wk.") and implied by the column for the rest. The figures match the recorded $5-$7 range (SRC-ECO-010) and confirm that the West Side was cheapest. The FTS query "furnished rooms" AND "per week" 1927 found 83 hits.

**Remaining:** the Black Belt and Near North rooming-house district. **Best route:** the same column in other Sunday issues, and Zorbaugh's *Gold Coast and the Slum* tables.

## UQ-238 Travelers' cheque fees and Chicago sellers (P3)

**Verdict: partly answered.** The fee is confirmed; no Chicago bank is named.

American Express advertisement, 17 Jul 1927, `1927-07-17_86_29` n94 (image):

> "Sky-blue in color, about the size of a dollar bill, these Cheques are issued in denominations of $10, $20, $50 and $100, and they cost only 75c per $100. You simply sign your name in one corner when you buy them. When you spend them you sign your name a second time, in the presence of the acceptor."

They were sold at "[2]2,000 banks, American Express, or American Railway Express Offices" (top line partly cut). 75c is 1.5 h of NICB pay per $100.

The same page carries Canadian Pacific Express Travellers Cheques (OCR). The FTS query "travelers cheques" 1927 found 17 hits; none names a Chicago bank or a Black-owned bank.

**Best route:** Binga State Bank and Douglass National Bank advertising in the *Chicago Defender* (1927), and American Express agency lists.

## UQ-246 Very signal pistols in Chicago (P3)

**Verdict: still open** (the legal question). Recorded as a legal question only.

**Searches:**

| Query | Hits | Result |
|---|---|---|
| "very pistol" 1925-28 | 4 | News, no sale |
| "signal pistol" 1925-28 | 1 | |
| "signal pistols" 1925-29 | 0 | |

No Chicago dealer advertisement was found.

**Best route:** Municipal Code 1922 and Corporation Counsel opinions (Package C's sources).

## UQ-250 Canoe prices and boat liveries (P3)

**Verdict: partly answered** (one secondhand price).

10 Jul 1927, `1927-07-10_86_28` n125, boats-for-sale classifieds (image):

- "18 FOOT CANOE. $25. BRUNSWICK 3362. 1530 Holt-st." (private sale): 51 h, about one NICB week.
- In the same column, "AMPHIBIOUS MOTOR BOAT, 15X4, RUNS on land or water; $400".
- Also in the column, "Karl Marx Boat Shop, 2937 Elston-av." (boats and motors).

**Searches (1927):**

| Query | Hits | Result |
|---|---|---|
| canoes | 30 | |
| canoe AND "$" AND "old town" | 9 | Not image-read |
| "boat livery" | 1 | South Haven, Michigan, not Chicago |
| "boats for hire" | 0 | |

No registry price is proposed, because there is no canoe record; EQ-TRN-0073 is a steel rowboat. A canoe record is left to the integrator.

**Best route:** the Lincoln Park and Jackson Park commissioners' reports, and the Cook County Forest Preserve report (boat concessions).

## UQ-251 Chauffeur's livery: cut, colour, price and who paid (P3)

**Verdict: narrowed.**

**Searches:**

| Query | Hits | Result |
|---|---|---|
| "chauffeur's uniform" 1926-28 | 2 | Fiction |
| "chauffeurs uniforms" 1927 | 0 | |
| chauffeurs AND livery 1927 | 46 | |

The OCR has one store line, "Chauffeurs' light weight uniforms and overcoats" (11 May 1927, possibly a men's-wear store's uniform department). It is not image-checked and has no price.

**Best route:** image-read the 11 May page and the 46 livery hits.

## UQ-260 Chicago dental fees (P3)

**Verdict: still open.**

**Searches (1927):**

| Query | Hits | Result |
|---|---|---|
| painless AND dentist | 20 | Comic, fiction and beauty copy |
| dentist AND "plates" AND "$" | 148 | Not image-read |
| "extracting" AND dentist | 10 | |

No fee was found in the snippets.

**Best route:** image-read the "plates" hits (cut-price dental parlours advertised plates), and Chicago Dental Society and Northwestern dental school infirmary reports.

## UQ-268 Children's fares and picture-show prices in Chicago, 1927 (P3)

**Verdict: partly answered.** The picture-show price is found; the children's street-car fare is still open.

7 Apr 1927, `1927-04-07_86_83` n31 (image), Belmont:

> "Belmont Entertainment Will Consist of 5 Acts Vaudeville and Feature Photoplays. Two Big Shows a Week Starting Sunday and Thursday. New Price Schedule 35c WEEK NIGHTS. Attend the Bargain Mats., 25c. Children 10c."

The FTS query "children 10c" 1927 found 13 hits, all theatre advertisements by OCR. 10c is 12 minutes of NICB pay; 35c is 43 minutes.

**Best route for the fare:** Chicago Surface Lines fare orders of the Illinois Commerce Commission, and the 1927 Council journal.

## UQ-272 Chicago lunchroom menu prices in 1927 (P2)

**Verdict: partly answered.** Raklios prices are found; Thompson's are not.

Raklios, 22 Nov 1927, `1927-11-22_86_279` n12 (image; the OCR misread 25c as 23c):

- "A Home Made Luncheon fit for a King! 25c Chopped Beef Steak Special": man's-size chopped beefsteak, onions, Italian spaghetti, puffed mashed potatoes, buttered Vienna roll. "With Waitress Service, 35c".
- "Start the day right with this 25c Breakfast! Three Devonshire pork sausages, fried egg, three slices buttered toast ... With Waitress Service, 35c".
- "The Best Coffee in Town! Only 5c a Cup".

A 25c meal is 31 minutes of NICB pay. The 10c difference between counter and waitress service is itself evidence of the self-service model.

OCR leads:

- Raklios opened its 21st restaurant, on Monroe between State and Dearborn, on 29 June.
- Harmony Cafeteria blue-plate lunch (11 May).
- "Luncheon 11-3 60c, Table d'Hote dinner $1.00" (1 June, restaurant unidentified).

**Searches (1927):**

| Query | Hits | Result |
|---|---|---|
| raklios | 7 | |
| "thompson's restaurants" | 1 | Business news |
| thompson AND lunch | 279 | |
| "table d'hote" AND luncheon | 66 | |

**Best route for Thompson's:** Thompson's did not use display advertising much. Try menu collections (Chicago History Museum, NYPL "What's on the Menu?") and the 1927 Thompson annual report (Moody's).

## UQ-273 Mourning goods and cemetery costs in 1927 Chicago (P3)

**Verdict: narrowed.**

**Searches (1927):**

| Query | Hits | Result |
|---|---|---|
| "cemetery lots" | 16 | Advertisements without prices in the snippets (Rosehill, 5800 Ravenswood, OCR) |
| mourning AND crepe | 48 | Includes a mourning-etiquette article of 5 June (OCR) |
| "mourning veils" | 0 | |

**Best route:** Gebhart, *Funeral Costs* (1928, archive.org), and image-read the cemetery advertisements.

## UQ-274 Chicago fur storage rates, 1927 (P3)

**Verdict: narrowed.** The terms are found; no rate is.

Thomas E. McElroy Co., 10th floor, Stevens Building, 17 N. State (23 May 1927, `1927-05-23_86_122` n6, image):

> "Every Garment Thoroughly Cleaned and Glazed FREE OF CHARGE! ... fur storage rates are as low as or lower than those usually charged anywhere else"

The advertisement also offers a "bonded messenger" who calls for furs and "Worldwide insurance at new low rates". No percentage or flat fee is stated.

OCR leads:

- a State Street department store's "Fur Storage, Twelfth Floor"
- "phone State 1500, our motor will call" (7 and 15 May)
- "Safety Fur Storage vaults, free" with a lay-away (1 August)

The FTS query "fur storage" 1927 found 26 hits.

**Best route:** image-read the April storage advertisements, especially the State 1500 store.

## UQ-275 Top Chicago houses' prices for sterling, Paris models and pearls (P3)

**Verdict: narrowed.**

OCR leads, not image-checked:

- Peacock baroque (synthetic) pearls $5 (24 June)
- Peacock's new store (3 October)

The Milgrim "Paris" dress clearance ($35, formerly to $185) is image-read (UQ-026).

**Searches (1927):**

| Query | Hits |
|---|---|
| peacock AND pearls | 61 |
| pearls AND necklace | 49 |
| sterling AND flatware | 10 |

**Best route:** image-read the December Peacock and Spaulding advertisements among the 61 hits.

## UQ-277 Sable and chinchilla coats in Chicago, 1927 (P3)

**Verdict: partly answered.** Sable is found; chinchilla is not.

**Paullin's January Clearance Fur Sale** ("Direct Importers and Manufacturers"), 3 Jan 1927, `1927-01-03_86_2` n23 (image):

- "Blended Hudson's Bay Sable Coat": former price $3,000, now $1,875. The OCR reads 1873.00. $1,875 is 78 weeks of NICB pay (60 weeks at the Illinois factory rate).
- Natural mink: $1,275 now $975; $2,750 now $2,250.
- Also kolinsky, broadtail with sable collar, Persian lamb and mole coats.

**News, 28 Jul 1927** (`1927-07-28_86_179` n20): "Show Prize Coat Bought by Mrs. Insull". The Russian sable coat at the centre of the annual fur show at the Chicago Theater was sold to Mrs. Samuel Insull and was to be shown at other Balaban & Katz theatres. The price, "$25,000", is from OCR; the line is cut off in the image crop. $25,000 is about 1,036 weeks, or 20 years, of NICB pay.

**Chinchilla:**

| Query | Hits | Result |
|---|---|---|
| "chinchilla coat" | 4 | Only the wool cloth called chinchilla, e.g. a children's wool chinchilla coat at $10 (11 November) |
| chinchilla AND coat | 50 | No fur chinchilla coat seen |

**Best route:** image-read the December furrier advertisements.

## UQ-280 A private family chauffeur's wage in Chicago, 1925-1929 (P2)

**Verdict: narrowed.**

Situations Wanted, "Teamsters, Chauffeurs", 25 Jul 1927, `1927-07-25_86_176` n25 (image):

- About 14 private-chauffeur notices, for example:
  - "PRIVATE CHAUFFEUR ... willing to work as houseman; experience in private family"
  - "PRI. CHAUF., 10 YRS.' cars; 30 yrs.; gd. refs."
  - "CHAUFF., COL., 10 yrs ... city refs., gd. mech., polite"
  - "CHAUF., COL., MARR. ... inc. hsm., butl."
- None states a wage. Several offer combined chauffeur-houseman-butler service.

The FTS query chauffeur AND "situations wanted" 1927 found 136 hits. A regex for a dollar figure near "chauf" was run over three issues (4 January, 25 July and 27 July); none has a wage.

**Comparators already recorded:** the city's chauffeurs at $38 a week (SRC-ECO-007) and union rates for commercial chauffeurs (SRC-ECO-001).

**Best route:** the *employers'* help-wanted column ("Help Wanted - Male, Chauffeurs") read from images, particularly spring issues.

## UQ-281 Duesenberg and Rolls-Royce of America prices, and delivered Chicago prices (P3)

**Verdict: still open.**

**Searches:**

| Query | Hits |
|---|---|
| duesenberg 1927 | 17 |
| duesenberg AND "$" 1927-28 | 32 |
| "rolls-royce" 1927 | 58 |

The hits were not examined in this pass, for lack of time.

**Best route:** the January 1927 Chicago Automobile Show issues (the Tribune show supplement), image-read; and the Chicago Automobile Show catalogue.

## UQ-284 Installed price of a domestic oil burner and the cost of fuel oil in Chicago, 1927 (P3)

**Verdict: partly answered.** The installed price is found; the fuel price is not.

Hardinge Fuel Oil Burner, 15 Mar 1927, `1927-03-15_86_63` n12 (image):

> "completely installed, fully automatic, and thermostatically controlled, and with a 1,000 gallon tank, for $1,000, on the following terms: $100 with order; $100 when installed; $72 per month for 12 months, including interest on deferred payments. Others as low as $761."

- The instalment total is $1,064.
- $1,000 is 41 weeks of NICB pay (32 weeks at the Illinois factory rate).
- The $72 monthly payment is 3 weeks of NICB pay each month, which is a clear "obligation" in the owner's money model.

**Fuel oil:** the FTS query "fuel oil" AND gallon 1927 found 30 hits; the snippets give only the 2c gasoline tax. A 25 June OCR lead says the burner uses "cheap black oil".

**Best route:** the *Oil and Gas Journal* or *National Petroleum News* Chicago tank-wagon prices for 1927.

## UQ-285 The full New York-Chicago fare by the Twentieth Century Limited (P3)

**Verdict: still open.**

**Searches (1927):**

| Query | Hits | Result |
|---|---|---|
| "twentieth century limited" AND "extra fare" | 2 | Neither gives an amount |
| "twentieth century" AND "pullman" AND fare | 43 | Not image-read |

**Best route:** the *Official Guide of the Railways* 1927 (New York Central pages), which libraries hold. HathiTrust is blocked here.

---

## Visual note

Text only; follows ART-ORIG-015 to -018. No logos, badges, emblems or advertisements reproduced.

- **Army store front (UQ-007):**
  - Shown: a narrow Loop storefront heaped with canvas tents, folding cots, high-top boots and grey blankets, with hand-lettered price cards.
  - Not shown: military insignia or weapons, which the 1927 advertisements do not show either.
- **Optical counter (UQ-012):**
  - Shown: a department-store counter with a trial-lens case, a test chart and an optometrist in a white coat. Round lenses in shell or metal frames sit on velvet trays.
  - Respect: spectacles are possessions shown accurately (OD-GDI-09 follow-up).
- **Lunchroom (UQ-272):**
  - Shown: a counter-service lunch of chopped beefsteak, spaghetti and mashed potatoes on a heavy white plate, with a cup of coffee.
  - Two prices: the counter price and a waitress-service price differ by a dime, so table service is visibly the dearer choice.
- **Rental car (UQ-118):** use the existing EQ-TRN-0008 brief. Add a station on a Loop street with a numbered key tag and a rate card in plain lettering.
- **Furnished room (UQ-223):** an iron bed, a washstand, a single bulb or gas jet, and a card in the window "Room—$4 wk."
- **Fur coats (UQ-277):** a full-length dark sable coat with a deep shawl collar on a mannequin in a furrier's salon, alongside mink. Show no store names.
- **Excursion steamer (UQ-119):**
  - Shown: a white lake steamer at Municipal Pier, with families queuing for a 75c day cruise.
  - Not shown: company house flags or funnel markings, which are emblems.

## Game-design note

**Proposal only (follows owner-approved direction in design/equipment-and-possessions.md: money as means and obligations, significant purchases read against labour time; no mechanics).**

- **Below the threshold for a dollar figure:** these are part of the standard of living, not purchases:
  - lunch (25c)
  - a picture show (10c-35c)
  - a road map (25c)
  - a laundry bundle ($1.95)
  - shoe repair ($1)
  - spectacles from $1 to $12.50
- **Rent as the main obligation of a single character:** a furnished room at $3.50-$10 a week (15-41% of an unskilled week) and a heated garage at $15 a month. These are recurring obligations, not purchases.
- **Significant purchases read against labour time:**
  - an all-electric radio at $188-$375 (8-16 weeks)
  - an oil burner at $1,000 (41 weeks), or $72 a month for a year
  - a sable coat at $1,875 (78 weeks) or $25,000 (20 years)
  - The instalment terms in the advertisements (Hardinge, Woodlawn Phonograph) are a ready source of obligations of the kind the character sheet records (OD-GDI-03).
- **Hertz's phone-book rule as an access and record circumstance:** a listed telephone or one reference rents a car. A character without either is turned away, and a rented car leaves a record.
- **Servant wages for households that keep help:** $8-$22 a week plus room and board. Help-wanted columns segregated by colour are setting, not a modifier (OD-GDI-09).
