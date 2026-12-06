# Proposed registry changes (EQT-092, package B)

Proposals only. No file in `registry/records/` or the shared registers was edited. IDs are provisional (`SRC-XXX-NEW-n`, `PR-XXX-NEW-n`, `AV-XXX-NEW-n`, `REL-XXX-NEW-n`); the integrator assigns real ones.

Validation: every object below was validated against the matching `$defs` entry of `registry/equipment.schema.json` (jsonschema, Draft 2020-12) with provisional IDs replaced by real-format IDs (`SRC-XXX-9nn`, `PR-XXX-99nn` and so on). Result: all valid. Script: `/tmp/claude-0/s/441526763285/scratchpad/EQT-092/proposals.py`.

Notes for the integrator:
- The new Council Journal vol. 102 source (SRC-ARM-NEW-1) uses a page-specific URL so it does not collide with SRC-ECO-026's volume URL (validator W001).
- PR-SEC-NEW-1, PR-ARM-NEW-2 and PR-OCC-NEW-1 cite the existing SRC-OCC-027 (vol. 103); the edit below adds p. 5080 to its summary.
- The equipment records are unchanged except for the field edits listed. No new equipment records are proposed.
- gameDesignNotes, if any are attached on integration: "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)".

## New sources

### `clothing.json`

```json
[
  {
    "id": "SRC-CLO-NEW-1",
    "authorOrInstitution": "Chicago Daily Tribune ('Voice of the People' letters by Maizie O'Neil and Helen A. J[...])",
    "title": "Letters 'New Police Uniforms' (3 November 1927, p. 10) and 'Policemen's Uniforms' (Sunday 13 November 1927, part 1, p. 10)",
    "publicationDate": "1927-11-03",
    "publicationDateNote": "Second letter published 1927-11-13.",
    "locator": "per_chicago-daily-tribune_1927-11-03_86_263 image n9 (p. 10, 'Voice of the People'); per_chicago-daily-tribune_1927-11-13_86_46 image n9 (part 1 p. 10)",
    "url": "https://archive.org/details/per_chicago-daily-tribune_1927-11-03_86_263",
    "archivalId": null,
    "geography": "Chicago",
    "accessed": "2026-12-06",
    "sourceType": "primary-newspaper",
    "accessLevel": "pages-read",
    "summary": "Two readers' letters on the cost of the Chicago police winter uniform. 26 October 1927 (printed 3 November): 'the city does not furnish these togs ... they cost every man $10.50. All the city gives the police is the star, shield and club', and each new chief 'is sure to make some change in the uniforms at the expense of the poor policemen'. 3 November 1927 (printed 13 November): the $10.50 'only covered the [cap?] and belt'; 'A new hat costs $2.50'; the writer's husband, moved from the traffic division to an outlying station, had to buy 'the regular overcoat, which cost $55'; with 'a new administration, a new c[...] and new uniforms', the cost of an entire new outfit came out of 'the $200 per month salary' of a policeman with a family.",
    "reliability": "Contemporary first-hand statements by policemen's family members, printed in the city's leading daily; not official. The two writers agree that officers paid; their figures differ in what the $10.50 covered.",
    "limitations": "Letters, not department rules. The right edge of the 13 November column is lost in the microfilm gutter, so one word after 'covered the' and one after 'a new' are unread. Neither letter mentions revolvers."
  },
  {
    "id": "SRC-CLO-NEW-2",
    "authorOrInstitution": "Chicago Daily Tribune",
    "title": "'100,000 Jam City's Beaches; Four Drowned' (19 July 1926, p. 1)",
    "publicationDate": "1926-07-19",
    "locator": "per_chicago-daily-tribune_1926-07-19_85_172, image n0 (OCR text)",
    "url": "https://archive.org/details/per_chicago-daily-tribune_1926-07-19_85_172",
    "geography": "Chicago",
    "accessed": "2026-12-06",
    "sourceType": "primary-newspaper",
    "accessLevel": "excerpt-read",
    "summary": "On Sunday 18 July 1926 over 100,000 bathers used the public beaches; at Jackson Park beach (25,000 attended) 'Several young women in one piece bathing suits without skirts were barred by policewomen and protested that they were wearing the latest models.'",
    "reliability": "Front-page news report.",
    "limitations": "OCR text only; the page image was not checked. One beach, one day, 1926; the rule text itself (South Park Commissioners) was not read."
  }
]
```

### `firearms.json`

```json
[
  {
    "id": "SRC-ARM-NEW-1",
    "authorOrInstitution": "City of Chicago, City Council",
    "title": "Journal of the Proceedings of the City Council of the City of Chicago, vol. 102: purchase ordinance of 2 June 1926 (Department of Police: Winchester shotguns)",
    "publicationDate": "1926-06-02",
    "locator": "p. 3666 (archive.org image n825); index entries 'Shotguns: authority for purchase (Winchester Simmons Co.)' and 'Winchester Simmons Co.: Sale of shotguns to the City', pp. 3666-7",
    "url": "https://archive.org/details/proceedingsofcit102chic/page/n825/mode/1up",
    "geography": "Chicago",
    "accessed": "2026-12-06",
    "sourceType": "primary-government",
    "accessLevel": "pages-read",
    "summary": "Ordinance passed 2 June 1926 (43-0) authorising the Business Agent's purchases: Department of Police, letter of 21 May 1926, requisition 34157, 'Winchester shot guns', quantity 20, '$31.80 Each, 2% cash 10 days', order placed with Winchester Simmons Co.",
    "reliability": "Official printed record of an ordinance as passed.",
    "limitations": "The model and gauge are not stated. One order; total police holdings are not given.",
    "conflicts": null
  },
  {
    "id": "SRC-ARM-NEW-2",
    "authorOrInstitution": "Federal Laboratories, Inc., Pittsburgh (advertisements)",
    "title": "Federal Laboratories tear-gas advertisements in the American Bankers Association Journal (October 1926) and the Burroughs Clearing House (January 1927)",
    "publicationDate": "1926-10",
    "publicationDateNote": "Second advertisement January 1927.",
    "locator": "sim_american-bankers-association-aba-banking-journal_1926-10_19_4 image n69; sim_burroughs-clearing-house_1927-01_11_4 image n53",
    "url": "https://archive.org/details/sim_american-bankers-association-aba-banking-journal_1926-10_19_4",
    "geography": "United States (branch office in Chicago)",
    "accessed": "2026-12-06",
    "sourceType": "primary-advertisement",
    "accessLevel": "excerpt-read",
    "summary": "Federal Laboratories, Inc., 1631 Liberty Avenue, Pittsburgh, advertised 'Federal Tear Gas' installations for banks against daylight robbery, claiming 'hundreds of banks' protected, endorsement by the Underwriters' Laboratories and a consequent reduction in bank insurance rates, and offering a booklet, 'Beating the Bandit', to bank executives. Branch offices are listed in New York, Philadelphia, Minneapolis, Chicago, St. Louis, Detroit, Toledo, Milwaukee, Kansas City and Indianapolis (1926), and in Chicago among others (1927).",
    "reliability": "Manufacturer's advertising; claims are the advertiser's.",
    "limitations": "OCR text only. No prices. Says nothing about sale to private persons other than banks. Recorded descriptively only (methodology section 7)."
  }
]
```

### `protective-equipment.json`

```json
[
  {
    "id": "SRC-PRO-NEW-1",
    "authorOrInstitution": "Chicago Daily Tribune",
    "title": "Chicago Daily Tribune reports on bullet-proof vests, 1925-1927 (21 June 1925 letter; 3 June 1926 McSwiggin inquest; 18 March 1927 Dunlap suit; 6 April 1927 editorial; 10 April 1927 Weisbrod arrest)",
    "publicationDate": "1927",
    "publicationDateNote": "Items dated 1925-06-21, 1926-06-03, 1927-03-18, 1927-04-06 and 1927-04-10.",
    "locator": "per_chicago-daily-tribune_1925-06-21_84_25 n7; 1926-06-03_85_133 n2; 1927-03-18_86_66 n7; 1927-04-06_86_82 n9 (editorial page); 1927-04-10_86_15 n5",
    "url": "https://archive.org/details/per_chicago-daily-tribune_1927-03-18_86_66",
    "geography": "Chicago",
    "accessed": "2026-12-06",
    "sourceType": "primary-newspaper",
    "accessLevel": "excerpt-read",
    "summary": "A reader wrote on 16 June 1925 that 'The police department should adopt immediately the bullet proof vest'. At the McSwiggin inquest (June 1926) witnesses said Assistant State's Attorney McSwiggin had been pressing a man to return 'a bulletproof vest to Al Dunlap, editor of the Detective, who had sold it and received no payment'. On 17 March 1927 Alexander H. Dunlap, 'publisher of The Detective, a magazine, and agent for Thompson machine guns and bullet proof vests', sued Collier's for $500,000 for libel. A Tribune editorial of 6 April 1927 listed a 'bullet-proof vest' among the arms found at a dead gang leader's home and 'three bullet-proof vests' with a machine gun and shotguns in gangsters' rooms in a North Side hotel. On 9 April 1927 police held Louis Weisbrod, 'official of the Police Equipment company', on suspicion of selling a machine gun and 'several bulletproof vests' to a Detroit gangster; he said 'His firm deals only with officers of the law and banks'.",
    "reliability": "News reports and a reader's letter in the main Chicago daily; the sales claims are allegations or self-descriptions.",
    "limitations": "OCR text only; page images not checked. No price, design or maker's model is given; no police purchase is reported."
  }
]
```

### `communications.json`

```json
[
  {
    "id": "SRC-COM-NEW-1",
    "authorOrInstitution": "Chicago Tribune",
    "title": "Chicago Daily Tribune masthead, 14 June 1927, and Chicago Sunday Tribune masthead, 12 June 1927",
    "publicationDate": "1927-06-14",
    "publicationDateNote": "Sunday masthead 1927-06-12.",
    "locator": "per_chicago-daily-tribune_1927-06-14_86_141 image n0; per_chicago-daily-tribune_1927-06-12_86_24 image n0",
    "url": "https://archive.org/details/per_chicago-daily-tribune_1927-06-14_86_141",
    "geography": "Chicago",
    "accessed": "2026-12-06",
    "sourceType": "primary-newspaper",
    "accessLevel": "pages-read",
    "summary": "Weekday masthead: 'PRICE TWO CENTS' with a smaller line for prices elsewhere; ear box: average net paid circulation, May 1927, Daily 770,248, Sunday 1,142,761. Sunday masthead: 'SEVEN CENTS [in Chicago and suburbs]—TEN CENTS ELSEWHERE'; ear box '7 cents pays no more'.",
    "reliability": "The paper's own printed price.",
    "limitations": "Two issues checked on page images; the small print giving the outside-Chicago weekday price was not legible. Other Chicago dailies not checked."
  }
]
```

### `domestic-and-institutional.json`

```json
[
  {
    "id": "SRC-DOM-NEW-1",
    "authorOrInstitution": "The Chicago Defender (national edition)",
    "title": "'Palmer House Again Draws \"Color Line\": Physician Insulted by Elevator Boy' (26 February 1927, part 1, p. 3)",
    "publicationDate": "1927-02-26",
    "locator": "page 3 (page image read); machine text on the transcription site",
    "url": "https://dangerouspress.org/papers/chicago-defender/1927-02-26",
    "geography": "Chicago (Loop)",
    "accessed": "2026-12-06",
    "sourceType": "primary-newspaper",
    "accessLevel": "pages-read",
    "summary": "During a medical association meeting held on the fourth floor of the Palmer House, Dr. A. G. Fairfax, a Black Chicago physician, entered an elevator with white colleagues; the operator blocked the door and said 'it was a strict rule of the hotel to deny the use of the elevators to any of our Race unless they were accompanied and vouched for by a white person'. The article calls the Loop 'the hotbed of segregation and discrimination' and says the state and city civil rights laws were 'utterly ignored' by these places.",
    "reliability": "Contemporary report by Chicago's leading Black weekly, an advocacy paper; the hotel's rule is as reported by its employee to the paper's source.",
    "limitations": "National edition. The hotel's side is not given. One incident; says nothing of room bookings."
  },
  {
    "id": "SRC-DOM-NEW-2",
    "authorOrInstitution": "The Chicago Defender",
    "title": "Chicago Defender items on hotels and restaurants, 1927 (5 March: Drake Hotel banquet; 19 March and 4 June: Y.M.C.A. conferences at the Edgewater Beach Hotel; 14 May: conference at the Edgewater Beach Hotel; 24 December: civil rights fine against a Cottage Grove Avenue restaurant)",
    "publicationDate": "1927",
    "publicationDateNote": "Issues of 1927-03-05, 1927-03-19, 1927-05-14, 1927-06-04 and 1927-12-24.",
    "locator": "machine-generated page text on the transcription site; page numbers not identified",
    "url": "https://dangerouspress.org/papers/chicago-defender/1927-03-05",
    "geography": "Chicago",
    "accessed": "2026-12-06",
    "sourceType": "primary-newspaper",
    "accessLevel": "excerpt-read",
    "summary": "5 March: the American Citizenship Foundation's banquet at the Drake Hotel withdrew an invitation to Robert S. Abbott, the Defender's editor, on learning he was not white; an emissary told him 'it was the hotel that did not wish to entertain him'; the paper says the Drake had not drawn the line before and that Black guests had attended meetings there. 19 March: the Y.M.C.A. moved a national staff conference from the West Baden Springs Hotel, Indiana, to the Edgewater Beach Hotel, Chicago, because West Baden refused to accept Black secretaries, the council being committed to meet only where delegates were entertained 'regardless of race'; 4 June: the triennial conference met at the Edgewater Beach, 28-29 May. 14 May: a regional conference at the Edgewater Beach; the garbled text says Black members 'were invited to the session but were [not?] housed in the hotel'. 24 December: Judge Francis Borrelli fined Ross Martin, a white restaurant owner on Cottage Grove Avenue, $50 and costs for violating the civil rights law after two Black women were refused service and put out.",
    "reliability": "Contemporary reports by an advocacy paper.",
    "limitations": "Machine-generated text with visible garbling (names and one negation uncertain); page images not checked. The 14 May sentence cannot be read either way without the page image."
  }
]
```

### `security-and-investigation.json`

```json
[
  {
    "id": "SRC-SEC-NEW-1",
    "authorOrInstitution": "Chicago Daily Tribune",
    "title": "Prohibition items: 'sacramental wine' permit rules (2 December 1925, p. 1) and the Chicago district's permit-alcohol figures (6 March 1927)",
    "publicationDate": "1927-03-06",
    "publicationDateNote": "First item 1925-12-02.",
    "locator": "per_chicago-daily-tribune_1925-12-02_84_288 n0; per_chicago-daily-tribune_1927-03-06_86_10 n15",
    "url": "https://archive.org/details/per_chicago-daily-tribune_1927-03-06_86_10",
    "geography": "Chicago; United States (federal policy)",
    "accessed": "2026-12-06",
    "sourceType": "primary-newspaper",
    "accessLevel": "excerpt-read",
    "summary": "2 December 1925: Gen. Lincoln C. Andrews' instructions to prohibition agents: 'The fundamental consideration of our present policy ... is to limit the granting of permits to purchase sacramental wine to rabbis themselves. The bonafide rabbi may well be trusted to see that this privilege is not abused'; the rabbi delivers wine to the communicant, and packages carry pasters stating that 'the purchaser of this package is transporting, with government approval, sacramental wine from his rabbi to his own home'. 6 March 1927: E. C. Yellowley, prohibition administrator of the Chicago district, on tightened permit alcohol; officials figured that the alcohol formerly withdrawn would make 1,200,000 pints of whisky and, 'With whisky selling at $6 a pint, the bootleg profession is losing $7,200,000'.",
    "reliability": "News reports quoting federal officials.",
    "limitations": "OCR text only. The $6 figure is an officials' estimate of the bootleg price, not an observed sale."
  }
]
```

## New price observations

### `clothing.json`

```json
[
  {
    "id": "PR-CLO-NEW-1",
    "equipmentId": "EQ-CLO-0018",
    "itemAsListed": "police winter uniform ('these togs')",
    "amount": 10.5,
    "currency": "USD",
    "unit": "per outfit (part; see notes)",
    "priceType": "retail",
    "date": "1927-10",
    "place": "Chicago",
    "seller": null,
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-CLO-NEW-1",
    "locator": "letter of 26 October, printed 3 November 1927, p. 10",
    "notes": "Paid by the officer, per a policeman's family letter: 'they cost every man $10.50'. A second letter (13 November) says the $10.50 covered only part of the outfit ('the [cap?] and belt'). About 21 hours at the NICB unskilled rate (49c); a patrolman earned about $200 a month."
  },
  {
    "id": "PR-CLO-NEW-2",
    "equipmentId": "EQ-CLO-0018",
    "itemAsListed": "the regular overcoat",
    "amount": 55.0,
    "currency": "USD",
    "unit": "each",
    "priceType": "retail",
    "date": "1927-11",
    "place": "Chicago",
    "seller": null,
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-CLO-NEW-1",
    "locator": "letter of 3 November, printed 13 November 1927, part 1 p. 10",
    "notes": "Bought by a patrolman on transfer to an outlying station; worn four years (the letter's figure). About 112 hours at 49c, or 2.3 weeks of the NICB unskilled wage; about a quarter of a patrolman's month."
  },
  {
    "id": "PR-CLO-NEW-3",
    "equipmentId": "EQ-CLO-0018",
    "itemAsListed": "A new hat",
    "amount": 2.5,
    "currency": "USD",
    "unit": "each",
    "priceType": "retail",
    "date": "1927-11",
    "place": "Chicago",
    "seller": null,
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-CLO-NEW-1",
    "locator": "letter printed 13 November 1927",
    "notes": "Police uniform hat, paid by the officer (letter)."
  }
]
```

### `security-and-investigation.json`

```json
[
  {
    "id": "PR-SEC-NEW-1",
    "equipmentId": "EQ-SEC-0035",
    "itemAsListed": "Patrolman stars",
    "amount": 1.75,
    "currency": "USD",
    "unit": "each (438 ordered)",
    "priceType": "wholesale",
    "date": "1926-12-14",
    "place": "Chicago",
    "seller": "C. H. Hanson Co.",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-OCC-027",
    "locator": "Journal vol. 103, 29 December 1926, p. 5080 (image n559), Business Agent's letter 14 December 1926, requisition 42684",
    "notes": "City purchase for the Department of Police, read on the page image; confirms that the city, not the officer, supplied stars. Sergeant stars, 6 at $1.50 each, on the same order (requisition 42685)."
  },
  {
    "id": "PR-SEC-NEW-2",
    "equipmentId": "EQ-SEC-0051",
    "itemAsListed": "whisky (bootleg), per pint",
    "amount": 6.0,
    "currency": "USD",
    "unit": "per pint",
    "priceType": "estimate",
    "date": "1927-03-06",
    "place": "Chicago district",
    "seller": null,
    "observationType": "inferred",
    "confidence": "weakly-inferred",
    "sourceId": "SRC-SEC-NEW-1",
    "locator": "Tribune 6 March 1927, image n15",
    "notes": "Prohibition officials' figure used to value diverted permit alcohol ('With whisky selling at $6 a pint'); not an observed sale. About 12 hours at 49c."
  }
]
```

### `firearms.json`

```json
[
  {
    "id": "PR-ARM-NEW-1",
    "equipmentId": "EQ-ARM-0027",
    "itemAsListed": "Winchester shot guns (20, Department of Police)",
    "amount": 31.8,
    "currency": "USD",
    "unit": "each",
    "priceType": "wholesale",
    "date": "1926-05-21",
    "place": "Chicago",
    "seller": "Winchester Simmons Co.",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-ARM-NEW-1",
    "locator": "Journal vol. 102, 2 June 1926, p. 3666 (image n825)",
    "notes": "Price to the city on the Business Agent's order, less 2% for cash in 10 days; read on the page image. Model and gauge not stated. About 65 hours at 49c."
  },
  {
    "id": "PR-ARM-NEW-2",
    "equipmentId": "EQ-ARM-0002",
    "itemAsListed": "38-caliber special smokeless cartridges (120,000 rounds)",
    "amount": 13.98,
    "currency": "USD",
    "unit": "per thousand rounds",
    "priceType": "consumable",
    "date": "1926-12-18",
    "place": "Chicago",
    "seller": "Hibbard, Spencer, Bartlett & Co.",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-OCC-027",
    "locator": "Journal vol. 103, 29 December 1926, p. 5080 (image n559), requisition 42672",
    "notes": "City purchase for the Department of Police, read on the page image (about 1.4c a round). Further orders of 300,000 rounds in 1926 (vol. 103 OCR, image n177) and 300,000 'center fire' rounds at $13.38 per M in October 1927 (vol. 104 OCR, image n1633; digits not checked on the image). Consistent with the city's target-practice cartridge line; it shows the department's ammunition was .38 calibre, not which revolver officers carried."
  }
]
```

### `occupational-equipment.json`

```json
[
  {
    "id": "PR-OCC-NEW-1",
    "equipmentId": "EQ-OCC-0001",
    "itemAsListed": "Police Department rule books (2,500)",
    "amount": 675.0,
    "currency": "USD",
    "unit": "total for 2,500 copies (27c each)",
    "priceType": "wholesale",
    "date": "1926-12-20",
    "place": "Chicago",
    "seller": "F. J. Ringley Co.",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-OCC-027",
    "locator": "Journal vol. 103, 29 December 1926, p. 5080 (image n559), requisition 43009",
    "notes": "Printing of a Department rule book ordered December 1926, read on the page image; implies an edition current in 1927 (the 1924 rules are the latest known edition, UQ-186). Title and contents not given."
  }
]
```

### `communications.json`

```json
[
  {
    "id": "PR-COM-NEW-1",
    "equipmentId": "EQ-COM-0068",
    "itemAsListed": "Chicago Daily Tribune ('PRICE TWO CENTS')",
    "amount": 0.02,
    "currency": "USD",
    "unit": "per copy (weekday)",
    "priceType": "retail",
    "date": "1927-06-14",
    "place": "Chicago",
    "seller": "Chicago Tribune",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-COM-NEW-1",
    "locator": "masthead, image n0",
    "notes": "Street price in Chicago; a higher price applied elsewhere (small print not legible). About 2.4 minutes at 49c an hour."
  },
  {
    "id": "PR-COM-NEW-2",
    "equipmentId": "EQ-COM-0068",
    "itemAsListed": "Chicago Sunday Tribune ('SEVEN CENTS ... TEN CENTS ELSEWHERE')",
    "amount": 0.07,
    "amountHigh": 0.1,
    "currency": "USD",
    "unit": "per copy (Sunday)",
    "priceType": "retail",
    "date": "1927-06-12",
    "place": "Chicago (10c elsewhere)",
    "seller": "Chicago Tribune",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-COM-NEW-1",
    "locator": "masthead, image n0",
    "notes": "Seven cents in Chicago (and, by the small print, suburbs), ten cents elsewhere."
  }
]
```

## New availability observations

### `protective-equipment.json`

```json
[
  {
    "id": "AV-PRO-NEW-1",
    "equipmentId": "EQ-PRO-0001",
    "region": "Chicago",
    "date": "1927-04",
    "population": "Police supply dealers' customers: officers, banks and (by allegation) gangsters",
    "classification": "specialist",
    "practicalAccess": "restricted-in-practice",
    "basis": "Chicago dealers sold vests in 1926-27: A. H. Dunlap of The Detective was 'agent for Thompson machine guns and bullet proof vests' (Tribune, 18 March 1927) and had sold a vest on credit by 1926 (McSwiggin inquest, June 1926); the Police Equipment company said it dealt 'only with officers of the law and banks' (10 April 1927); vests were found with gangsters' arms in April 1927.",
    "confidence": "directly-documented",
    "sourceIds": [
      "SRC-PRO-NEW-1"
    ],
    "notes": "Practical access: dealers presented themselves as selling to police and banks; private and criminal buyers obtained vests all the same. No price or police purchase found."
  }
]
```

### `firearms.json`

```json
[
  {
    "id": "AV-ARM-NEW-1",
    "equipmentId": "EQ-ARM-0061",
    "region": "United States, with a Chicago branch office",
    "date": "1926-10",
    "population": "Banks",
    "classification": "institutional",
    "basis": "Federal Laboratories advertised tear-gas installations to banks in banking journals (October 1926, January 1927), listing a Chicago branch office.",
    "confidence": "directly-documented",
    "sourceIds": [
      "SRC-ARM-NEW-2"
    ],
    "notes": "Commercial sale to institutions other than police is documented; sale to private individuals in Chicago is not."
  }
]
```

### `domestic-and-institutional.json`

```json
[
  {
    "id": "AV-DOM-NEW-1",
    "equipmentId": "EQ-DOM-0035",
    "region": "Chicago Loop",
    "date": "1927-02",
    "population": "Black guests and visitors",
    "classification": "commercially-available",
    "practicalAccess": "restricted-in-practice",
    "basis": "In February 1927 a Palmer House elevator operator told a Black physician attending a medical meeting that hotel rule denied the elevators to Black people 'unless they were accompanied and vouched for by a white person' (Defender, 26 February 1927, p. 3, page image); in March the Drake Hotel declined to entertain the Defender's editor at a banquet (Defender, 5 March 1927). Black guests did attend some functions in Loop hotels in 1927 (for example a Y.W.C.A. club dinner in the Congress Hotel's Gold Room, Defender 26 November 1927), and Illinois civil rights law was enforced against at least one South Side restaurant (Defender, 24 December 1927).",
    "confidence": "directly-documented",
    "sourceIds": [
      "SRC-DOM-NEW-1",
      "SRC-DOM-NEW-2"
    ],
    "notes": "Legal position: open (Illinois civil rights act). Practice: restricted, varying by hotel and occasion. Discrimination is documented setting, attributed to these sources, never a mechanic (owner decision OD-GDI-09). Room bookings by Black guests in Loop hotels are still not documented either way for 1927."
  }
]
```

## New relationships

### `protective-equipment.json`

```json
[
  {
    "id": "REL-PRO-NEW-1",
    "from": "EQ-PRO-0001",
    "to": "EQ-ARM-0028",
    "type": "commonly-carried-with",
    "basis": "documented",
    "confidence": "directly-documented",
    "sourceIds": [
      "SRC-PRO-NEW-1"
    ],
    "note": "Same Chicago dealer (A. H. Dunlap, The Detective / Detective Publishing Company) was agent for both in 1927, and the two were found together in gangsters' arsenals (Tribune, April 1927). The same company sold the city its five Thompsons in November 1927 (SRC-SEC-036)."
  }
]
```

## Edits to existing records

| Record | File | Field | Proposed value |
|---|---|---|---|
| SRC-OCC-027 | occupational-equipment.json | summary (append) |  Business Agent's purchases approved 29 December 1926 (p. 5080, page image read): Department of Police patrolman stars, 438 at $1.75 each, and sergeant stars, 6 at $1.50 (C. H. Hanson Co.); 120,000 .38-caliber special smokeless cartridges at $13.98 per thousand (Hibbard, Spencer, Bartlett & Co.); 2,500 'Police Department rule books', $675.00 (F. J. Ringley Co.); filing equipment for police stations, $1,928.30. |
| EQ-PRO-0001 | protective-equipment.json | availability.chicagoAvailability | documented (was: inferred) |
| EQ-PRO-0001 | protective-equipment.json | availability.basis (replace) | Silk vests existed and were offered from 1897 (SRC-PRO-001). Chicago dealers sold vests in 1926-27: A. H. Dunlap of The Detective, 'agent for Thompson machine guns and bullet proof vests', had sold one on credit by 1926, and the Police Equipment company said it sold 'only to officers of the law and banks' when held in April 1927 on suspicion of selling vests to a Detroit gangster; vests were found in Chicago gangsters' arsenals in April 1927 (SRC-PRO-NEW-1). No police purchase and no price were found. |
| EQ-PRO-0001 | protective-equipment.json | unresolvedQuestions[0] (replace) | Answered by EQT-092 (SRC-PRO-NEW-1): the Tribune reported Chicago vest sales and seizures in 1925-27. Remaining: any police purchase before 1930, and a price. |
| EQ-PRO-0001 | protective-equipment.json | availabilityObservations (add) | AV-PRO-NEW-1 |
| EQ-CLO-0018 | clothing.json | notes or unresolvedQuestions | Who paid: Chicago patrolmen bought their own uniforms in 1927 ($10.50 for the winter uniform or part of it; overcoat $55; hat $2.50); the city supplied star, shield and club (SRC-CLO-NEW-1; stars confirmed city-bought, SRC-OCC-027 p. 5080). |
| EQ-OCC-0001 | occupational-equipment.json | ownership / unresolvedQuestions | Uniform: officer-bought (SRC-CLO-NEW-1). Star, shield and club: city issue (SRC-CLO-NEW-1; SRC-OCC-027 p. 5080). Revolver: payer still not documented; the department's ammunition was .38 special (SRC-OCC-027 p. 5080). A rule book (2,500 copies) was printed in December 1926 (PR-OCC-NEW-1). |
| EQ-COM-0068 | communications.json | unresolvedQuestions[0] (replace) | Tribune answered (2c weekday, 7c Sunday in Chicago, 10c elsewhere; SRC-COM-NEW-1). Still open: the Daily News, Herald and Examiner, Evening American, Journal and Post. |
| EQ-DOM-0035 | domestic-and-institutional.json | availabilityObservations (add) | AV-DOM-NEW-1 |
| EQ-ARM-0061 | firearms.json | availabilityObservations (add) | AV-ARM-NEW-1 |

## Register updates

Replacement text for each entry's status/answer line in `unresolved-questions.md`.

| UQ ID | New status | Replacement text |
|---|---|---|
| UQ-004 | partly answered | Partly answered (EQT-092): uniforms were bought by officers ('the city does not furnish these togs ... they cost every man $10.50. All the city gives the police is the star, shield and club', Tribune letter 3 November 1927; overcoat $55, hat $2.50, letter 13 November 1927; SRC-CLO-NEW-1); the city bought patrolman stars at $1.75 (SRC-OCC-027 p. 5080). Still open: who paid for the revolver, the model required, and the Ward coat. |
| UQ-005 | partly answered | Partly answered; EQT-092 adds 20 Winchester shotguns at $31.80 bought for the police in May-June 1926 (SRC-ARM-NEW-1 p. 3666). Still open: total holdings, restraints and the Cook County jail; no armour purchase found. |
| UQ-020 | narrowed | Narrowed (EQT-092): the Illinois Women's Athletic Club had an instructor in foils, and an Academy of Fencing was at 841 North Michigan Avenue (Tribune 3 July 1927). Lesson costs still open. |
| UQ-021 | narrowed | Narrowed (EQT-092): national mail-order regalia makers advertised to Black fraternal bodies (Wm. Lehmberg & Sons, Philadelphia, Pittsburgh Courier 1927; a Prince Hall regalia maker in Richmond). No Chicago supplier or K. of C. sword found. |
| UQ-029 | answered | Answered (EQT-092): no. 'Flapper' for a girl is in print by 1911-13 (Lehmann; Besier, Lady Patricia; Wilson, Bunker Bean); the unbuckled-galoshes fad dates from 1921-22 (Charleroi Mail 1 April 1921; McGill Daily 22 February 1922; Life 6 April 1922). The galoshes origin is folk etymology (snippet-level; confirm on images before publication). |
| UQ-030 | partly answered | Partly answered; EQT-092 adds Walker sales through agents and drugstores, agents' clubs, and a shop chain (Defender 1927). Bleaching preparations described in text only. |
| UQ-032 | partly answered | Partly answered (EQT-092): policewomen barred women in one-piece suits without skirts at Jackson Park beach (Tribune 19 July 1926, SRC-CLO-NEW-2). 1927 rule text still open. |
| UQ-036 | still open | Open; EQT-092 found only office-equipment uses of 'Chicago typewriter', 1925-35. |
| UQ-045 | still open | Open; EQT-092 found no 1927 Tribune report of police carrying blackjacks (only a civilian arrest, 6 April 1927). |
| UQ-052 | answered | Answered (EQT-092; SRC-PRO-NEW-1): the Tribune reported Chicago vest dealers (A. H. Dunlap of The Detective, 1926-27; the Police Equipment company, April 1927) and vests in gangsters' arsenals (April 1927). No police purchase found. |
| UQ-059 | still open | Open; EQT-092 Tribune searches found only political mentions of George F. Harding. |
| UQ-062 | narrowed | Narrowed (EQT-092): no fees or exclusion rules found; the Defender of 1927 shows Black Chicago families using Idlewild, Michigan. |
| UQ-093 | still open | Open; EQT-092 Tribune and full-text searches found no tariff. |
| UQ-100 | partly answered | Partly answered (EQT-092; SRC-COM-NEW-1): Tribune 2c weekday, 7c Sunday in Chicago, 10c elsewhere (mastheads, June 1927). Other dailies still open. |
| UQ-104 | narrowed | Narrowed (EQT-092): funeral directors advertised ambulance service in 1927 (Tribune 3 April, 26 June 1927); no fees. |
| UQ-117 | partly answered | Partly answered (Yellow answered, EQT-086). EQT-092: no 1927 Checker fare found; Checker advertised 'lower rates' in April-May 1928. |
| UQ-120 | narrowed | Narrowed (EQT-092): the municipal airport at 63rd and Cicero was in use by October 1926; National Guard hangars planned July 1927; no 1927 dedication report found. |
| UQ-126 | still open | Open; EQT-092 searches gave no count. |
| UQ-141 | partly answered | Partly answered (EQT-092; SRC-SEC-NEW-1): officials valued bootleg whisky at $6 a pint (Chicago district, March 1927); hip flasks were a 'drug on the market' (July 1927). Prescription and near-beer prices still open. |
| UQ-143 | narrowed | Narrowed (EQT-092): Bertillon measurement was still in use in 1925 and 1928 (Tribune). End date open. |
| UQ-147 | partly answered | Partly answered; EQT-092: Dr. Joseph Springer was 'criminologist for the Chicago police department' by March 1928 (Tribune 21 March 1928). No 1927 examiner found. |
| UQ-152 | partly answered | Partly answered (EQT-092): the Aryan Spiritualist church met at the Morrison Hotel in 1927 (Tribune church calendars). Séance practice in services still open. |
| UQ-153 | partly answered | Partly answered; EQT-092 adds the federal rule of December 1925 limiting sacramental-wine permits to rabbis, who delivered wine to worshippers (Tribune 2 December 1925; SRC-SEC-NEW-1). Ritual-object retail still open. |
| UQ-155 | narrowed | Narrowed (EQT-092): Noble Drew Ali's movement was recruiting in Chicago in November 1927 (Defender 19 November 1927). Material culture still open. |
| UQ-160 | still open | Open; EQT-092 Tribune searches 1920-26 not conclusive. |
| UQ-161 | still open | Open; EQT-092 found no Chicago test sitting in 1927. |
| UQ-172 | narrowed | Open, narrowed; EQT-092 Tribune phrase searches 1926-28 found no covenant campaign; the 1927 Defender's covenant reports are Washington and Denver only. |
| UQ-173 | narrowed | Narrowed (EQT-092): McAndrew's 1927 schedule was contested (Teachers' Federation against; 5,137 of 6,223 teachers petitioned for it); figures still open. |
| UQ-179 | partly answered | Partly answered (EQT-092): Sears' Homan Avenue retail store was hiring by January 1925; its North Side store at Lincoln and Lawrence opened in December 1925 (Tribune). Ward still open. |
| UQ-184 | narrowed | Narrowed (EQT-092): Gary police reported Chicago gangsters seeking guns there because 'they were unable to get them here' (Tribune 31 December 1927). No counts. |
| UQ-189 | partly answered | Partly answered (EQT-092): policewomen carried firearms and made arrests (Tribune 12 July 1927) and enforced beach dress (1926). Dress and star still open. |
| UQ-190 | partly answered | Partly answered (EQT-092; SRC-DOM-NEW-1, SRC-DOM-NEW-2): the Palmer House denied a Black physician its elevators unless 'accompanied and vouched for by a white person' (Defender 26 February 1927, page image); the Drake declined to entertain Robert S. Abbott at a banquet (March 1927); the Y.M.C.A. met at the Edgewater Beach because it would entertain delegates 'regardless of race'; a South Side restaurant owner was fined $50 under the civil-rights law (Defender 24 December 1927). Room bookings and any hotel suit still open. |
| UQ-217 | narrowed | Narrowed (EQT-092): the future of the pneumatic tube mail service was under debate in January 1927 (Tribune 14 January 1927). Operation in 1927 not found. |
| UQ-224 | still open | Open; EQT-092 found gas plates common in rooming-house advertisements but no code section. |
| UQ-229 | partly answered | Partly answered; EQT-092 adds Federal Laboratories, Inc. (Pittsburgh, Chicago branch) selling tear-gas installations to banks, 1926-27 (SRC-ARM-NEW-2). Sale to private individuals in Chicago not documented. |
| UQ-230 | narrowed | Narrowed (EQT-092): the Lincoln Park Gun Club existed in 1927. Dues and membership open. |
| UQ-231 | partly answered | Partly answered (EQT-092): toy pistols were sold with July 4 fireworks in 1927 (Tribune 6 July 1927). Enforcement of s. 1229 open. |
| UQ-243 | still open | Open; EQT-092 Tribune searches found nothing. |
| UQ-244 | narrowed | Partly answered (EQT-086); EQT-092 adds armoured-car carriage of federal tax receipts in March 1927. Fleet and charges open. |
| UQ-267 | still open | Open; EQT-092 Tribune searches found nothing. |
| UQ-279 | narrowed | Narrowed (EQT-092): the Tribune printed boxholder lists for the 1926-27 season; no box price found. |
| UQ-282 | still open | Open; EQT-092 Tribune searches found no costs. |
