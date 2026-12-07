# Proposed registry changes (EQT-083, batch EQB-008)

These are proposals only. No registry file was edited.

- Provisional IDs: `SRC-xxx-NEW-n`, `EQ-xxx-NEW-n`, `PR-xxx-NEW-n`, `AV-xxx-NEW-n`, `REL-xxx-NEW-n`. Integration assigns the final numbers.
- Existing sources reused instead of duplicating URLs (W001):
  - SRC-OCC-027 and SRC-ECO-007 (Council Journal vol. 103, 1926-27).
  - SRC-SEC-032 (Council Journal vol. 101, taxicab waiting time).
  - SRC-EDG-029 (Chicago Daily Tribune, 16 March 1927, which also carries the Mandel Brothers mourning-hat advertisement on p. 15).
  - SRC-EXP-022 (Ward 1927; used only for a negative search, so it is not cited in the JSON).
- **Validation.** Every JSON object below was checked against `registry/equipment.schema.json` (`$defs` source, equipment, priceObservation, availabilityObservation and relationship), with jsonschema 4.26 (draft 2020-12). The check used `/tmp/claude-0/s/441526763285/scratchpad/EQT-083/proposals.py`, which temporarily substitutes real-format IDs.
  - Result: no schema errors.
  - No references to non-existent existing IDs.
  - No URL already in the registry.
  - All edit targets exist.
- New equipment records are `registryClass: "historical"` and carry no game statistics. `gameDesignNotes` holds only the standard proposal sentence.
- Counts: 19 sources, 10 equipment records, 15 price observations, 4 availability observations, 14 relationships, and 18 field edits to 7 existing records.

## New objects by target workstream file

### Target: registry/records/clothing.json

#### New equipment records

```json
[
  {
    "id": "EQ-CLO-NEW-1",
    "recordKind": "category",
    "registryClass": "historical",
    "temporalClass": "primary",
    "canonicalName": "Mourning dress and accessories (hats, veils, armbands)",
    "category": "clothing",
    "subcategory": "mourning",
    "description": "Black clothing worn after a death: for women a black dress, a mourning hat and veil; for men a black band on the sleeve or hat. Chicago department stores sold 'New French Mourning hats' at $15 to $20 in March 1927. A Tribune sports page of 2 January 1927 mentions mourning bands beside a report of a burial (OCR only; context jumbled). Strict, long Victorian mourning was in decline; the armband was the common man's form.",
    "introduction": {
      "date": "1927",
      "note": "Evidence date; custom much older."
    },
    "availability": {
      "classification": "commercially-available",
      "existedIn1927": "yes",
      "chicagoAvailability": "documented",
      "basis": "Mandel Brothers advertisement, Tribune 16 March 1927 (SRC-EDG-029); a passing mention of mourning bands in the Tribune, 2 January 1927 (OCR only, not cited as a source)."
    },
    "confidence": "strongly-inferred",
    "citations": [
      {
        "sourceId": "SRC-EDG-029",
        "supports": "Mandel Brothers: New French Mourning hats $15 to $20",
        "locator": "p. 15"
      }
    ],
    "unresolvedQuestions": [
      "Prices of mourning veils, crepe and armbands in 1927 Chicago (Ward 1927 OCR has no 'mourning' entries).",
      "How long Chicago widows were expected to wear mourning in 1927, by community."
    ],
    "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)",
    "reviewStatus": "unreviewed",
    "acquisitionChannels": [
      "department-store",
      "retail-store",
      "secondhand"
    ],
    "socialAssociations": "Maxwell Street sold mourning wear secondhand (acquisition README).",
    "artworkBrief": "Black cloche with a short veil, black coat and dress; men with a black crepe band on the left sleeve. No jewellery claims made."
  }
]
```

#### Price observations

```json
[
  {
    "id": "PR-CLO-NEW-1",
    "equipmentId": "EQ-CLO-NEW-1",
    "itemAsListed": "New French Mourning hats",
    "amount": 15,
    "currency": "USD",
    "unit": "each",
    "priceType": "retail",
    "date": "1927-03-16",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-EDG-029",
    "amountHigh": 20,
    "seller": "Mandel Brothers (State street department store)",
    "locator": "p. 15",
    "notes": "Page image checked. 31-41 hours of unskilled labour."
  }
]
```

### Target: registry/records/communications.json

#### New sources

```json
[
  {
    "id": "SRC-COM-NEW-1",
    "authorOrInstitution": "Telephony (Chicago trade weekly)",
    "title": "Report of the cutover of Chicago's first machine-switching office (CENtral)",
    "publicationDate": "1923-06-16",
    "url": "https://archive.org/details/sim_telephony_1923-06-16_84_24",
    "geography": "Chicago",
    "accessed": "2026-12-06",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "summary": "Chicago's first dial (panel machine-switching) service began at midnight on Saturday 9 June 1923, when the CENtral office, 15,000 telephones and 550 private branch exchange switchboards, moved from 69 West Washington to panel equipment in the Franklin Building, 311 West Washington, with 2,400 trunks to 75 other offices. STAte office (8,500 telephones, 332 PBX boards) to follow later in 1923. The other 654,000 Chicago telephones stayed manual; operators still handled toll and information; subscribers dialled three letters and four figures.",
    "reliability": "Independent telephone trade weekly; detailed.",
    "limitations": "1923; OCR only. Exchanges converted 1924-1927 not listed."
  },
  {
    "id": "SRC-COM-NEW-2",
    "authorOrInstitution": "Chicago Daily Tribune (letter to the editor)",
    "title": "Letter mentioning 'machine switching telephones in the loop'",
    "publicationDate": "1927-06-29",
    "url": "https://archive.org/details/per_chicago-daily-tribune_1927-06-29_86_154",
    "geography": "Chicago",
    "accessed": "2026-12-06",
    "sourceType": "primary-newspaper",
    "accessLevel": "excerpt-read",
    "summary": "A reader's letter refers to the buzz (dial tone) of 'machine switching telephones in the loop', confirming dial service in the Loop in 1927.",
    "reliability": "Reader's letter.",
    "limitations": "OCR only; incidental mention."
  }
]
```

#### New equipment records

```json
[
  {
    "id": "EQ-COM-NEW-1",
    "recordKind": "category",
    "registryClass": "historical",
    "temporalClass": "primary",
    "canonicalName": "Private branch exchange (PBX) switchboard",
    "category": "communications",
    "subcategory": "telephone",
    "description": "A cord switchboard on a firm's or hotel's premises, worked by its own operator, connecting the firm's extensions to one another and to trunks into the telephone company's central office. When Chicago's first dial office (CENtral) cut over in June 1923 it carried 550 PBX switchboards; the STAte office had 332. Hotels and Loop office buildings were the typical users.",
    "introduction": {
      "date": "1923",
      "note": "Evidence date; PBX boards are older."
    },
    "availability": {
      "classification": "commercially-available",
      "existedIn1927": "yes",
      "chicagoAvailability": "documented",
      "basis": "PBX counts on two Loop exchanges (SRC-COM-NEW-1)."
    },
    "confidence": "directly-documented",
    "citations": [
      {
        "sourceId": "SRC-COM-NEW-1",
        "supports": "550 PBX switchboards on CENtral, 332 on STAte, 1923"
      }
    ],
    "unresolvedQuestions": [
      "PBX operators' pay in Chicago hotels and offices in 1927.",
      "Illinois Bell's monthly charge for a PBX board and trunks in 1927."
    ],
    "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)",
    "reviewStatus": "unreviewed",
    "acquisitionChannels": [
      "subscription-or-service"
    ],
    "typicalOwners": [
      "Loop firms",
      "hotels",
      "hospitals",
      "department stores"
    ],
    "occupationalAssociations": [
      "PBX operator (usually a young woman)"
    ],
    "artworkBrief": "Upright wooden cord board with jacks, drop indicators and paired cords; a woman operator with a headset and breastplate transmitter, seated at a hotel desk alcove."
  }
]
```

#### Availability observations

```json
[
  {
    "id": "AV-COM-NEW-1",
    "equipmentId": "EQ-COM-0003",
    "region": "Chicago",
    "date": "1923-06",
    "classification": "uncommon",
    "population": "telephone subscribers",
    "basis": "Dial service began on the CENtral office (15,000 telephones) on 9 June 1923; the other 654,000 Chicago telephones stayed manual. The Loop had machine switching in 1927 (SRC-COM-NEW-2); the 1927 share is unknown.",
    "confidence": "directly-documented",
    "sourceIds": [
      "SRC-COM-NEW-1",
      "SRC-COM-NEW-2"
    ]
  }
]
```

#### Relationships

```json
[
  {
    "id": "REL-COM-NEW-1",
    "from": "EQ-COM-NEW-1",
    "type": "requires",
    "basis": "documented",
    "confidence": "directly-documented",
    "to": "EQ-COM-0003",
    "sourceIds": [
      "SRC-COM-NEW-1"
    ],
    "note": "PBX boards were trunked to the central office, manual or dial."
  }
]
```

### Target: registry/records/domestic-and-institutional.json

#### New sources

```json
[
  {
    "id": "SRC-DOM-NEW-1",
    "authorOrInstitution": "Chicago Daily Tribune (Al Chase, real estate column)",
    "title": "'Buys Automat Commissary'",
    "publicationDate": "1927-05-14",
    "locator": "p. 22",
    "url": "https://archive.org/details/per_chicago-daily-tribune_1927-05-14_86_115",
    "geography": "Chicago",
    "accessed": "2026-12-06",
    "sourceType": "primary-newspaper",
    "accessLevel": "pages-read",
    "summary": "John Raklios & Co. bought 'the three story fireproof building, formerly used by the Automat company as a commissary' at the southwest corner of Fairbanks court and Ontario street (156 x 133 ft). Raklios ran 38 eating places in Chicago; the building gives commissary capacity for 50-60 restaurants.",
    "reliability": "Daily newspaper real estate column; page image checked.",
    "limitations": "'Formerly used' does not say when the Automat company stopped using it or whether its restaurants still operated."
  },
  {
    "id": "SRC-DOM-NEW-2",
    "authorOrInstitution": "Chicago Daily Tribune",
    "title": "'Looking Backward: To Feb. 27, 1917; 10 Years Ago Today'",
    "publicationDate": "1927-02-27",
    "locator": "Part 3, p. 3",
    "url": "https://archive.org/details/per_chicago-daily-tribune_1927-02-27_86_9",
    "geography": "Chicago",
    "accessed": "2026-12-06",
    "sourceType": "primary-newspaper",
    "accessLevel": "pages-read",
    "summary": "Reprinted 1917 item: Marshall & Fox drawing plans for a three-story $150,000 building at the southwest corner of Ontario street and Fairbanks court for the Automat Vending company.",
    "reliability": "Newspaper anniversary column reprinting its own 1917 report; page image checked.",
    "limitations": "Evidence for 1917, not 1927."
  },
  {
    "id": "SRC-DOM-NEW-3",
    "authorOrInstitution": "American Restaurant Magazine (Chicago)",
    "title": "A Market Analysis of the Restaurant Industry",
    "publicationDate": "1930",
    "url": "https://archive.org/details/marketanalysisof00chic",
    "geography": "United States; Chicago publisher",
    "accessed": "2026-12-06",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "summary": "Trade survey: first dairy lunch room said to be founded in Chicago in 1884; John Kruger of Chicago credited with the word 'cafeteria'; Automats began in Philadelphia about 20 years earlier and Horn & Hardart operates in 'some of our larger cities'. Dairy and self-service lunchrooms, chains run from a central commissary (John R. Thompson, Waldorf, Baltimore Dairy Lunch, Raklios, Leighton), one-arm lunch chair being replaced, white tile, low average checks, up to 23 patrons per seat in 24 hours.",
    "reliability": "Trade publisher's market survey; origin claims are trade lore.",
    "limitations": "1930; OCR only."
  },
  {
    "id": "SRC-DOM-NEW-4",
    "authorOrInstitution": "John Drury",
    "title": "Dining in Chicago",
    "publicationDate": "1931",
    "url": "https://archive.org/details/dininginchicago00drur",
    "geography": "Chicago",
    "accessed": "2026-12-06",
    "sourceType": "secondary-popular",
    "accessLevel": "excerpt-read",
    "summary": "Restaurant guide. Thompson's (27 West Randolph) kept the service counter and 'help-yourself system' and 'prices have not changed'; Childs (55 West Washington); Raklios (3 North Clark, white-tiled); 'Toothpick Row' on Clark Street; Ontra, Harmony and Arcade cafeterias. Prices: Pixley & Ehlers farm breakfast 20c, Mitchell's steak luncheon 35c, Leighton Co-operative Dairy luncheon 40c, Walgreen sandwich with coffee 25c.",
    "reliability": "Contemporary guidebook by a Chicago journalist.",
    "limitations": "1931 comparator, four years after the target year and after the Crash; OCR only."
  },
  {
    "id": "SRC-DOM-NEW-5",
    "authorOrInstitution": "Edwin Balmer",
    "title": "That Royle Girl",
    "publicationDate": "1925",
    "url": "https://archive.org/details/that-royle-girl-balmer",
    "geography": "Chicago (fiction)",
    "accessed": "2026-12-06",
    "sourceType": "secondary-popular",
    "accessLevel": "excerpt-read",
    "summary": "Chicago novel; young Uptown residents 'breakfast in cafeterias, lunch at automats'; describes nickel-slot compartments in a wall of marble, metal and glass.",
    "reliability": "Fiction; weak evidence that Chicago readers knew automats in 1925.",
    "limitations": "Novel, not a record; OCR only."
  },
  {
    "id": "SRC-DOM-NEW-6",
    "authorOrInstitution": "Appellate Court of Illinois, First District",
    "title": "Weinstein v. Lotsoff, 232 Ill. App. 566",
    "publicationDate": "1924-04-14",
    "url": "https://static.case.law/ill-app/232/cases/0566-01.json",
    "geography": "Chicago",
    "accessed": "2026-12-06",
    "sourceType": "primary-government",
    "accessLevel": "full-text-read",
    "summary": "Appeal from the Municipal Court of Chicago by a husband sued by J. Weinstein & Son, undertakers, for his wife's funeral: funeral expenses $490.90; casket chosen at Hornthal & Company for $265; testimony that 'some caskets cost as much as $1,000'; husband liable only for expenses suitable to his station in life.",
    "reliability": "Court opinion summarising trial testimony.",
    "limitations": "Funeral took place before April 1924; one family's bill; testimony described by the court as contradictory."
  },
  {
    "id": "SRC-DOM-NEW-7",
    "authorOrInstitution": "Supreme Court of Illinois",
    "title": "L. M. & O. Motor Co. v. Industrial Commission, 335 Ill. 254",
    "publicationDate": "1929-06-19",
    "url": "https://static.case.law/ill/335/cases/0254-01.json",
    "geography": "Illinois",
    "accessed": "2026-12-06",
    "sourceType": "primary-government",
    "accessLevel": "excerpt-read",
    "summary": "States the employer's liability under s. 7(e) of the Workmen's Compensation Act, where no dependants qualify, as $150 for funeral expenses plus $300 to the special fund.",
    "reliability": "Supreme Court opinion stating the statute.",
    "limitations": "Only the passage on the burial allowance was read; it is a statutory minimum, not a market price."
  }
]
```

#### New equipment records

```json
[
  {
    "id": "EQ-DOM-NEW-1",
    "recordKind": "type",
    "registryClass": "historical",
    "temporalClass": "supporting",
    "canonicalName": "Automat (coin-compartment self-service restaurant)",
    "category": "domestic-and-institutional",
    "subcategory": "restaurants",
    "description": "A restaurant where food sat in glass-fronted compartments in a wall and was released by coins, with a central commissary. An 'Automat Vending company' planned a three-story commissary at Ontario street and Fairbanks court in 1917, and a Chicago novel of 1925 has Uptown residents lunching 'at automats'. By May 1927 the commissary was 'formerly used' by the Automat company and was sold to the Raklios lunchroom chain. Whether any Chicago automat was still open in 1927 is unresolved. Horn & Hardart operated in Philadelphia and New York; no Horn & Hardart restaurant was found in Chicago.",
    "introduction": {
      "date": "1902",
      "circa": true,
      "note": "Philadelphia origin per the 1930 trade survey ('about 20 years' before the dairy lunch boom); Chicago company from about 1916-17."
    },
    "availability": {
      "classification": "unverified",
      "existedIn1927": "yes",
      "chicagoAvailability": "unknown",
      "basis": "Chicago evidence for 1917 (SRC-DOM-NEW-2) and 1925 fiction (SRC-DOM-NEW-5); in May 1927 the Automat company's commissary was 'formerly used' (SRC-DOM-NEW-1), which suggests decline but does not date closure.",
      "geographicNotes": "Horn & Hardart in Philadelphia and New York (comparators)."
    },
    "confidence": "weakly-inferred",
    "citations": [
      {
        "sourceId": "SRC-DOM-NEW-1",
        "supports": "Automat company's former commissary sold to Raklios, May 1927",
        "locator": "p. 22"
      },
      {
        "sourceId": "SRC-DOM-NEW-2",
        "supports": "1917 commissary plans for the Automat Vending company",
        "locator": "Part 3, p. 3"
      },
      {
        "sourceId": "SRC-DOM-NEW-3",
        "supports": "Automat origin in Philadelphia; Horn & Hardart in larger cities"
      },
      {
        "sourceId": "SRC-DOM-NEW-5",
        "supports": "Chicago automats in a 1925 novel (fiction)"
      }
    ],
    "unresolvedQuestions": [
      "Were any automats still operating in Chicago in 1927, and where? (lead: Chicago classified telephone directory 1926-28; Polk's city directory 'Restaurants'.)",
      "Coin values and typical prices in a Chicago automat."
    ],
    "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)",
    "reviewStatus": "unreviewed",
    "culturalConsiderations": "A New York image; do not transplant it to 1927 Chicago without a source (ANA-104)."
  },
  {
    "id": "EQ-DOM-NEW-2",
    "recordKind": "type",
    "registryClass": "historical",
    "temporalClass": "primary",
    "canonicalName": "Chain dairy lunchroom (one-arm lunch: Thompson's, Raklios, Childs)",
    "category": "domestic-and-institutional",
    "subcategory": "restaurants",
    "description": "The white-tiled chain lunchroom, a type within EQ-DOM-0061. Customers collected food at a counter and ate at one-arm chairs (a chair with a widened arm for a tray), which were being replaced by tables by about 1930. Chains ran from central commissaries: John R. Thompson Co. (Chicago-based; February 1927 sales $1,117,840; founder died 18 June 1927), Raklios (38 Chicago eating places in May 1927), Childs, Baltimore Dairy Lunch, Waldorf and Leighton. Average checks were low and seats turned over fast.",
    "introduction": {
      "date": "1884",
      "note": "Chicago trade claim for the first dairy lunch room (SRC-DOM-NEW-3)."
    },
    "availability": {
      "classification": "common",
      "existedIn1927": "yes",
      "chicagoAvailability": "documented",
      "basis": "1927 Tribune business and real estate reports on Thompson and Raklios (SRC-DOM-NEW-1); 1930 trade survey and 1931 guide (SRC-DOM-NEW-3, SRC-DOM-NEW-4)."
    },
    "confidence": "independently-corroborated",
    "citations": [
      {
        "sourceId": "SRC-DOM-NEW-1",
        "supports": "Raklios ran 38 Chicago eating places and expanded its commissary in 1927",
        "locator": "p. 22"
      },
      {
        "sourceId": "SRC-DOM-NEW-3",
        "supports": "Chain lunchrooms, commissaries, one-arm chairs, turnover"
      },
      {
        "sourceId": "SRC-DOM-NEW-4",
        "supports": "Thompson's, Childs and Raklios addresses; 1931 meal prices"
      }
    ],
    "unresolvedQuestions": [
      "1927 Chicago menu prices at Thompson's or Raklios (Tribune advertisement OCR too poor; lead: microfilm or menu collections).",
      "Whether chain lunchrooms served Black customers in 1927 (practicalAccess not recorded)."
    ],
    "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)",
    "reviewStatus": "unreviewed",
    "representativeExamples": [
      {
        "name": "John R. Thompson Co.",
        "note": "27 West Randolph among many",
        "sourceIds": [
          "SRC-DOM-NEW-4"
        ]
      },
      {
        "name": "John Raklios & Co.",
        "note": "3 North Clark among 38",
        "sourceIds": [
          "SRC-DOM-NEW-1",
          "SRC-DOM-NEW-4"
        ]
      },
      {
        "name": "Childs",
        "note": "55 West Washington",
        "sourceIds": [
          "SRC-DOM-NEW-4"
        ]
      }
    ],
    "artworkBrief": "White tile walls, marble counter, steam table behind glass, coffee urns, rows of one-arm chairs; men in hats eating quickly. No company signs or logos."
  },
  {
    "id": "EQ-DOM-NEW-3",
    "recordKind": "category",
    "registryClass": "historical",
    "temporalClass": "primary",
    "canonicalName": "Undertaker's funeral, casket and burial",
    "category": "domestic-and-institutional",
    "subcategory": "funeral-services",
    "description": "The funeral as a purchased service: the undertaker's charges, a casket chosen from a showroom or supplier, hearse and cars, and cemetery costs. A Chicago funeral of the early 1920s came to $490.90, including a $265 casket chosen at Hornthal & Company; testimony put some caskets at $1,000. Under the Illinois Workmen's Compensation Act an employer owed $150 for funeral expenses where no dependants qualified. Where the wake was held (at home or in an undertaker's parlour) was not documented in the sources read.",
    "introduction": {
      "date": "1927",
      "note": "Service existing long before 1927; date is the evidence year."
    },
    "availability": {
      "classification": "common",
      "existedIn1927": "yes",
      "chicagoAvailability": "documented",
      "basis": "Chicago Municipal Court funeral bill (SRC-DOM-NEW-6); state burial allowance (SRC-DOM-NEW-7)."
    },
    "confidence": "strongly-inferred",
    "citations": [
      {
        "sourceId": "SRC-DOM-NEW-6",
        "supports": "Funeral $490.90; casket $265; caskets to $1,000"
      },
      {
        "sourceId": "SRC-DOM-NEW-7",
        "supports": "$150 statutory funeral allowance"
      }
    ],
    "unresolvedQuestions": [
      "Typical cost of a cemetery lot and opening the grave in Chicago in 1927.",
      "Burial insurance and fraternal or lodge death benefits as payment for funerals (lead: Gebhart, Funeral Costs, 1928).",
      "Share of Chicago wakes held at home versus in undertakers' parlours in 1927."
    ],
    "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)",
    "reviewStatus": "unreviewed",
    "acquisitionChannels": [
      "subscription-or-service"
    ],
    "culturalConsiderations": "Funeral practice varied by religion and community; differences were not researched in this task.",
    "artworkBrief": "Front parlour with the casket on trestles, flowers, chairs borrowed from the undertaker, crepe on the door; a black motor hearse at the kerb. No lodge regalia."
  }
]
```

#### Price observations

```json
[
  {
    "id": "PR-DOM-NEW-1",
    "equipmentId": "EQ-DOM-NEW-3",
    "itemAsListed": "Funeral expenses (J. Weinstein & Son, undertakers)",
    "amount": 490.9,
    "currency": "USD",
    "unit": "funeral",
    "priceType": "fee",
    "date": "1924-04",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-DOM-NEW-6",
    "seller": "J. Weinstein & Son",
    "notes": "Judgment of the Municipal Court of Chicago, affirmed or reviewed April 1924; funeral earlier. About 1,000 hours (20 weeks) of unskilled labour at 49c."
  },
  {
    "id": "PR-DOM-NEW-2",
    "equipmentId": "EQ-DOM-NEW-3",
    "itemAsListed": "Casket chosen at Hornthal & Company",
    "amount": 265,
    "currency": "USD",
    "unit": "each",
    "priceType": "retail",
    "date": "1924-04",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-DOM-NEW-6",
    "seller": "Hornthal & Company",
    "notes": "Testimony; part of the $490.90 bill. About 540 hours of unskilled labour. Some caskets cost $1,000."
  },
  {
    "id": "PR-DOM-NEW-3",
    "equipmentId": "EQ-DOM-NEW-3",
    "itemAsListed": "Employer's statutory funeral allowance (Workmen's Compensation Act s. 7(e))",
    "amount": 150,
    "currency": "USD",
    "unit": "death",
    "priceType": "fee",
    "date": "1929-06",
    "place": "Illinois",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-DOM-NEW-7",
    "notes": "Statutory sum where no dependants qualify; also in the 1928 Fetty case. Not a market price."
  },
  {
    "id": "PR-DOM-NEW-4",
    "equipmentId": "EQ-DOM-NEW-2",
    "itemAsListed": "Farm breakfast, Pixley & Ehlers",
    "amount": 0.2,
    "currency": "USD",
    "unit": "meal",
    "priceType": "retail",
    "date": "1931",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-DOM-NEW-4",
    "seller": "Pixley & Ehlers",
    "notes": "Comparator, 1931. OCR only."
  },
  {
    "id": "PR-DOM-NEW-5",
    "equipmentId": "EQ-DOM-NEW-2",
    "itemAsListed": "Luncheon, Leighton Co-operative Dairy",
    "amount": 0.4,
    "currency": "USD",
    "unit": "meal",
    "priceType": "retail",
    "date": "1931",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-DOM-NEW-4",
    "seller": "Leighton Co-operative Dairy",
    "notes": "Comparator, 1931. OCR only."
  }
]
```

#### Availability observations

```json
[
  {
    "id": "AV-DOM-NEW-1",
    "equipmentId": "EQ-DOM-NEW-1",
    "region": "Chicago",
    "date": "1927-05",
    "classification": "unverified",
    "basis": "Automat company's commissary 'formerly used' and sold (May 1927); no operating automat found in 1927 sources.",
    "confidence": "weakly-inferred",
    "sourceIds": [
      "SRC-DOM-NEW-1",
      "SRC-DOM-NEW-2"
    ]
  }
]
```

#### Relationships

```json
[
  {
    "id": "REL-DOM-NEW-1",
    "from": "EQ-DOM-0034",
    "type": "compatible-with",
    "basis": "documented",
    "confidence": "directly-documented",
    "to": "EQ-OCC-NEW-2",
    "sourceIds": [
      "SRC-OCC-027"
    ],
    "note": "Wall hydrants on buildings over 80 ft took department hose to feed basement high-pressure pumps."
  },
  {
    "id": "REL-DOM-NEW-2",
    "from": "EQ-DOM-NEW-1",
    "type": "alternative-to",
    "basis": "inferred",
    "confidence": "strongly-inferred",
    "to": "EQ-DOM-0061",
    "note": "Use EQ-DOM-0061 or EQ-DOM-NEW-2 for 1927 Chicago unless an operating automat is found."
  },
  {
    "id": "REL-DOM-NEW-3",
    "from": "EQ-DOM-NEW-2",
    "type": "alternative-to",
    "basis": "documented",
    "confidence": "directly-documented",
    "to": "EQ-DOM-NEW-1",
    "sourceIds": [
      "SRC-DOM-NEW-1"
    ],
    "note": "Raklios bought the Automat company's former commissary in 1927."
  },
  {
    "id": "REL-DOM-NEW-4",
    "from": "EQ-DOM-NEW-3",
    "type": "commonly-carried-with",
    "basis": "inferred",
    "confidence": "strongly-inferred",
    "to": "EQ-CLO-NEW-1"
  }
]
```

### Target: registry/records/occupational-equipment.json

#### New sources

```json
[
  {
    "id": "SRC-OCC-NEW-1",
    "authorOrInstitution": "City of Chicago (Thompson administration)",
    "title": "Chicago: Eight Years of Progress",
    "publicationDate": "1923-01",
    "publicationDateNote": "Undated pamphlet; text reports the year ending 1922 and the start of 1923.",
    "url": "https://archive.org/details/chicagoeightyear00chic",
    "geography": "Chicago",
    "accessed": "2026-12-06",
    "sourceType": "primary-government",
    "accessLevel": "excerpt-read",
    "summary": "Campaign pamphlet of the Thompson administration. Fire Department section: complete motorization finished at the beginning of 1923 with 126 engine companies; horse-drawn companies had needed two drivers plus an engineer; claimed saving of $582,312 a year and maintenance per company cut from $2,250 to $1,150; drill school and fire college. Says the police were 'practically all horse-drawn' in 1915.",
    "reliability": "Official figures in a partisan election pamphlet; savings claims are advocacy.",
    "limitations": "Read from archive.org OCR only; page images not checked. Says nothing on 1927 directly."
  }
]
```

#### New equipment records

```json
[
  {
    "id": "EQ-OCC-NEW-1",
    "recordKind": "category",
    "registryClass": "historical",
    "temporalClass": "primary",
    "canonicalName": "Chicago Fire Department motor apparatus",
    "category": "occupational-equipment",
    "subcategory": "fire-service",
    "description": "The city's fire apparatus in 1927: motor pumping engines, motor-drawn hook-and-ladder trucks (including nine quick-raising aerial trucks with 85-foot extension ladders bought in 1926 to replace manually raised straight-frame trucks), squad companies carrying turret pipes, acetylene lights and oxygen apparatus, a 65-foot water tower and a high-pressure wagon. Makers in service included Ahrens-Fox and Seagrave pumpers and Mack pumpers and tractors. The department reported itself 'entirely motorized' in November 1926; complete motorization had been claimed at the beginning of 1923 with 126 engine companies. The department still employed blacksmiths, wheelwrights, wagon makers and carriage painters in its shops in 1927.",
    "introduction": {
      "date": "1923",
      "circa": true,
      "note": "Date complete motorization was claimed; individual motor pumpers were earlier. The last horse-drawn run was not dated in the sources read."
    },
    "availability": {
      "classification": "institutional",
      "existedIn1927": "yes",
      "chicagoAvailability": "documented",
      "basis": "Mayor's annual message of 3 November 1926 and the 1927 appropriation ordinance and council journal (SRC-OCC-027, SRC-ECO-007); 1923 motorization claim (SRC-OCC-NEW-1)."
    },
    "confidence": "directly-documented",
    "citations": [
      {
        "sourceId": "SRC-OCC-027",
        "supports": "'Entirely motorized'; aerial trucks, water tower, squad equipment, two-platoon system",
        "locator": "Journal 3 Nov 1926, pp. 4550-4552"
      },
      {
        "sourceId": "SRC-OCC-027",
        "supports": "Painting of Mack tractors, Ahrens-Fox, Seagrave and Mack pumpers",
        "locator": "Journal 23 Feb 1927, about p. 5621"
      },
      {
        "sourceId": "SRC-ECO-007",
        "supports": "Fire Department salary list, shop trades and apparatus lines in the 1927 budget",
        "locator": "Journal 19 Jan 1927, pp. 5196-5198"
      },
      {
        "sourceId": "SRC-OCC-NEW-1",
        "supports": "Motorization completed at the start of 1923; crew and cost changes"
      }
    ],
    "unresolvedQuestions": [
      "Date of the last horse-drawn run of the Chicago Fire Department (lead: CFD annual reports 1920-1923; Tribune 1922-23).",
      "Number of engine, truck and squad companies in 1927 (lead: CFD annual report 1927)."
    ],
    "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)",
    "reviewStatus": "unreviewed",
    "manufacturers": [
      {
        "name": "Ahrens-Fox Fire Engine Co.",
        "sourceIds": [
          "SRC-OCC-027"
        ]
      },
      {
        "name": "Seagrave Corporation",
        "sourceIds": [
          "SRC-OCC-027"
        ]
      },
      {
        "name": "Mack Trucks",
        "sourceIds": [
          "SRC-OCC-027"
        ]
      }
    ],
    "typicalOwners": [
      "City of Chicago Fire Department"
    ],
    "occupationalAssociations": [
      "firemen",
      "fire engineers (drivers)",
      "truckmen",
      "squad men"
    ],
    "acquisitionChannels": [
      "institution"
    ],
    "infrastructureDependencies": "Fire alarm telegraph (EQ-OCC-0040, EQ-COM-0015); hydrants and the high-pressure water system.",
    "misconceptions": [
      "That Chicago fire engines were still horse-drawn in 1927: the department reported itself entirely motorized by 1926."
    ],
    "artworkBrief": "Red motor pumpers and aerial ladder trucks with solid or pneumatic tyres, open driver's seats, brass fittings and hard-suction hose; firemen riding the tailboard and running boards. No department badges or emblems reproduced.",
    "narrativeRelevance": "Fire scenes arrive by motor apparatus, siren and bell; the station house still has shop trades and a two-platoon roster."
  },
  {
    "id": "EQ-OCC-NEW-2",
    "recordKind": "category",
    "registryClass": "historical",
    "temporalClass": "primary",
    "canonicalName": "Fire hose, turret pipes and squad lights (Chicago Fire Department)",
    "category": "occupational-equipment",
    "subcategory": "fire-service",
    "description": "Cotton-jacketed rubber-lined fire hose in 2.5-inch and, from the 1926 purchase, 3-inch sizes; turret (deck) pipes and acetylene lights issued to ten squad companies in 1926 in place of costly 'water lights'. Large buildings over 80 feet had wall hydrants through which the department could feed basement high-pressure pumps.",
    "introduction": {
      "date": "1926",
      "note": "Date of the purchases described; hose and turret pipes are older."
    },
    "availability": {
      "classification": "institutional",
      "existedIn1927": "yes",
      "chicagoAvailability": "documented",
      "basis": "Mayor's message, November 1926 (SRC-OCC-027); fire hose line in the 1927 budget (SRC-ECO-007)."
    },
    "confidence": "directly-documented",
    "citations": [
      {
        "sourceId": "SRC-OCC-027",
        "supports": "3-inch hose at 96c a foot against $1.30 for 2.5-inch; turret pipes and acetylene lights; wall hydrants",
        "locator": "Journal 3 Nov 1926, pp. 4550-4552"
      },
      {
        "sourceId": "SRC-ECO-007",
        "supports": "Fire hose as a budget line",
        "locator": "Journal 19 Jan 1927"
      }
    ],
    "unresolvedQuestions": [
      "Hose makers supplying Chicago in 1927 (lead: council contract awards in the Journal 1926-27)."
    ],
    "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)",
    "reviewStatus": "unreviewed",
    "typicalOwners": [
      "City of Chicago Fire Department"
    ],
    "acquisitionChannels": [
      "institution"
    ],
    "materials": [
      "cotton jacket",
      "rubber lining",
      "brass couplings"
    ],
    "artworkBrief": "Flat canvas hose with brass couplings laid across wet pavement; a turret pipe on an apparatus deck; carbide lamps at night scenes."
  }
]
```

#### Price observations

```json
[
  {
    "id": "PR-OCC-NEW-1",
    "equipmentId": "EQ-OCC-NEW-2",
    "itemAsListed": "3-inch fire hose (50,000 ft bought)",
    "amount": 0.96,
    "currency": "USD",
    "unit": "foot",
    "priceType": "wholesale",
    "date": "1926",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-OCC-027",
    "seller": "contract supplier to the city",
    "locator": "Journal 3 Nov 1926, pp. 4550-4552",
    "notes": "City purchase price. OCR only; digits not checked against page image."
  },
  {
    "id": "PR-OCC-NEW-2",
    "equipmentId": "EQ-OCC-NEW-2",
    "itemAsListed": "2.5-inch fire hose under the earlier policy",
    "amount": 1.3,
    "currency": "USD",
    "unit": "foot",
    "priceType": "wholesale",
    "date": "1926",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-OCC-027",
    "locator": "Journal 3 Nov 1926, pp. 4550-4552",
    "notes": "Comparison price quoted in the same message. OCR only."
  },
  {
    "id": "PR-OCC-NEW-3",
    "equipmentId": "EQ-OCC-NEW-1",
    "itemAsListed": "Fireman, first class",
    "amount": 2350,
    "currency": "USD",
    "unit": "year",
    "priceType": "wage",
    "date": "1927",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-ECO-007",
    "amountHigh": 2500,
    "seller": "City of Chicago",
    "locator": "Journal 19 Jan 1927, pp. 5196-5198",
    "notes": "$2,350 to 1 July 1927, then $2,500 (about $45.19-$48.08 a week, against $24.13 for NICB unskilled labour). Figures as given in historical-economics.md s. 2.7."
  }
]
```

#### Availability observations

```json
[
  {
    "id": "AV-OCC-NEW-1",
    "equipmentId": "EQ-OCC-NEW-1",
    "region": "Chicago",
    "date": "1926-11",
    "classification": "institutional",
    "basis": "'The department is now entirely motorized' (Mayor's annual message).",
    "confidence": "directly-documented",
    "sourceIds": [
      "SRC-OCC-027",
      "SRC-OCC-NEW-1"
    ]
  }
]
```

#### Relationships

```json
[
  {
    "id": "REL-OCC-NEW-1",
    "from": "EQ-OCC-NEW-1",
    "type": "infrastructure",
    "basis": "inferred",
    "confidence": "strongly-inferred",
    "to": "EQ-OCC-0040",
    "note": "Apparatus was dispatched by the street-box fire alarm telegraph."
  },
  {
    "id": "REL-OCC-NEW-2",
    "from": "EQ-OCC-NEW-2",
    "type": "storage-or-transport",
    "basis": "documented",
    "confidence": "directly-documented",
    "to": "EQ-OCC-NEW-1",
    "sourceIds": [
      "SRC-OCC-027"
    ],
    "note": "Hose, turret pipes and lights were carried on engines and squad wagons."
  }
]
```

### Target: registry/records/personal-possessions.json

#### New equipment records

```json
[
  {
    "id": "EQ-PER-NEW-1",
    "recordKind": "item",
    "registryClass": "historical",
    "temporalClass": "primary",
    "canonicalName": "Pay envelope (weekly wages in cash)",
    "category": "personal-possessions",
    "subcategory": "money-and-documents",
    "description": "A small manila envelope holding a worker's weekly wages in currency and coin, usually with the name, number, hours and amount written or printed on the face. Employers made them up themselves, had their bank do it (some banks free, some for a small fee) or used a payroll service. Chicago Yellow Cab drivers were paid by pay envelope. Payment by check was being urged as the alternative and was adopted by some large firms, including International Harvester in 1926.",
    "introduction": {
      "date": "1900",
      "circa": true,
      "note": "Long-established; date is approximate and not from a source read."
    },
    "availability": {
      "classification": "ubiquitous",
      "existedIn1927": "yes",
      "chicagoAvailability": "documented",
      "basis": "Chicago court record (SRC-TRN-NEW-3) and Chicago payroll delivery figures (SRC-SEC-NEW-2); national bank survey (SRC-SEC-NEW-1)."
    },
    "confidence": "independently-corroborated",
    "citations": [
      {
        "sourceId": "SRC-TRN-NEW-3",
        "supports": "Yellow Cab drivers paid by pay envelope"
      },
      {
        "sourceId": "SRC-SEC-NEW-1",
        "supports": "Banks making up pay envelopes; pay checks as alternative",
        "locator": "pp. 491-492"
      },
      {
        "sourceId": "SRC-SEC-NEW-2",
        "supports": "Half a million pay envelopes a week delivered in Chicago, 1924",
        "locator": "p. 855"
      }
    ],
    "unresolvedQuestions": [
      "Share of Chicago wage earners paid in cash versus by check in 1927."
    ],
    "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)",
    "reviewStatus": "unreviewed",
    "acquisitionChannels": [
      "employer-issued"
    ],
    "typicalOwners": [
      "wage earners"
    ],
    "artworkBrief": "Small buff envelope, pencilled name and amount, a few bills and coins; handed out at a pay window on Friday or Saturday."
  }
]
```

#### Relationships

```json
[
  {
    "id": "REL-PER-NEW-1",
    "from": "EQ-PER-NEW-1",
    "type": "storage-or-transport",
    "basis": "documented",
    "confidence": "directly-documented",
    "to": "EQ-SEC-NEW-1",
    "sourceIds": [
      "SRC-SEC-NEW-2"
    ],
    "note": "Brink's delivered made-up pay envelopes."
  }
]
```

### Target: registry/records/protective-equipment.json

#### New sources

```json
[
  {
    "id": "SRC-PRO-NEW-1",
    "authorOrInstitution": "Daily Worker (Chicago)",
    "title": "'Wives of Firemen Are Worst Sufferers Under 24-Hour-Day'",
    "publicationDate": "1924-01-21",
    "locator": "p. 4",
    "url": "https://archive.org/details/per_daily-worker_1924-01-21_1_318",
    "geography": "Chicago",
    "accessed": "2026-12-06",
    "sourceType": "primary-newspaper",
    "accessLevel": "pages-read",
    "summary": "Interview-based article on Chicago firemen: start at $1,640 a year, $2,000 after two and a half years; 24 hours on, 24 off. Firemen 'have to buy our uniforms, pay for bedding at the fire station, buy helmets and rubber coats and fire clothes'; uniform pants $9 or $10; 'the city gives us a hose and axes'; meals away from home about $25 a month, bedding about $4 a month.",
    "reliability": "Communist Party daily with a labour-grievance purpose; the facts on who paid for gear are specific and plausible but uncorroborated.",
    "limitations": "1924, three years before the target year; pay rates were raised by 1927 (SRC-ECO-007). Page image checked for the passages used."
  }
]
```

#### New equipment records

```json
[
  {
    "id": "EQ-PRO-NEW-1",
    "recordKind": "type",
    "registryClass": "historical",
    "temporalClass": "primary",
    "canonicalName": "Squad company oxygen breathing apparatus (McCaa type)",
    "category": "protective-equipment",
    "subcategory": "firefighting",
    "description": "Self-contained oxygen breathing apparatus carried by Chicago Fire Department squad companies. In 1926 the squads changed from the Paul type to the McCaa type, four McCaa sets to a squad. This was rescue-squad equipment, not every fireman's kit. Described historically only; nothing here says the equipment would protect anyone today.",
    "introduction": {
      "date": "1926",
      "note": "Date the McCaa type replaced the Paul type in Chicago squads."
    },
    "availability": {
      "classification": "institutional",
      "existedIn1927": "yes",
      "chicagoAvailability": "documented",
      "basis": "Mayor's message, 3 November 1926 (SRC-OCC-027)."
    },
    "confidence": "directly-documented",
    "citations": [
      {
        "sourceId": "SRC-OCC-027",
        "supports": "Squad oxygen apparatus changed from Paul to McCaa, four per squad",
        "locator": "Journal 3 Nov 1926, pp. 4550-4552"
      }
    ],
    "unresolvedQuestions": [
      "How often Chicago squads used the apparatus at fires in 1927 (lead: CFD annual report 1927)."
    ],
    "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)",
    "reviewStatus": "unreviewed",
    "typicalOwners": [
      "Chicago Fire Department squad companies"
    ],
    "acquisitionChannels": [
      "institution"
    ],
    "misconceptions": [
      "That every Chicago fireman had a mask: four sets per squad company (ANA-062, MIS-105)."
    ]
  }
]
```

#### Price observations

```json
[
  {
    "id": "PR-PRO-NEW-1",
    "equipmentId": "EQ-PRO-0032",
    "itemAsListed": "Fireman's uniform pants (bought by the fireman)",
    "amount": 9,
    "currency": "USD",
    "unit": "pair",
    "priceType": "retail",
    "date": "1924-01",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-PRO-NEW-1",
    "amountHigh": 10,
    "locator": "p. 4",
    "notes": "18-20 hours of unskilled labour at 49c. Page image checked. Helmets and rubber coats also bought by the men; prices not given."
  }
]
```

#### Relationships

```json
[
  {
    "id": "REL-PRO-NEW-1",
    "from": "EQ-PRO-NEW-1",
    "type": "storage-or-transport",
    "basis": "documented",
    "confidence": "directly-documented",
    "to": "EQ-OCC-NEW-1",
    "sourceIds": [
      "SRC-OCC-027"
    ],
    "note": "Four sets carried by each squad company."
  },
  {
    "id": "REL-PRO-NEW-2",
    "from": "EQ-PRO-NEW-1",
    "type": "alternative-to",
    "basis": "inferred",
    "confidence": "strongly-inferred",
    "to": "EQ-PRO-0021",
    "sourceIds": [
      "SRC-OCC-027"
    ],
    "note": "Oxygen apparatus versus canister gas mask for fire service."
  },
  {
    "id": "REL-PRO-NEW-3",
    "from": "EQ-PRO-0032",
    "type": "commonly-carried-with",
    "basis": "inferred",
    "confidence": "strongly-inferred",
    "to": "EQ-OCC-NEW-1"
  }
]
```

### Target: registry/records/security-and-investigation.json

#### New sources

```json
[
  {
    "id": "SRC-SEC-NEW-1",
    "authorOrInstitution": "Downing (author); American Bankers Association",
    "title": "'The Payroll Check Plan', American Bankers Association Journal 19 (7)",
    "publicationDate": "1927-01",
    "locator": "pp. 491-492",
    "url": "https://archive.org/details/sim_american-bankers-association-aba-banking-journal_1927-01_19_7",
    "geography": "United States (one Chicago example)",
    "accessed": "2026-12-06",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "summary": "Argues for paying wages by check. Six months of newspaper clippings: 205 payroll robberies, $1,856,874 taken, 20 killed, 40 wounded. Survey of about 400 banks: 38 made up pay envelopes (26 free, 12 for a small fee); 22 delivered payrolls, 7 of them by armoured truck; 78 cities had a private payroll delivery service, usually paid by the customer. International Harvester adopted bearer pay checks in 1926 after a third holdup in Chicago.",
    "reliability": "Bankers' trade journal; survey figures are the author's own.",
    "limitations": "National, not Chicago-specific except the Harvester example. OCR only."
  },
  {
    "id": "SRC-SEC-NEW-2",
    "authorOrInstitution": "Die Umschau (Frankfurt am Main)",
    "title": "'Schutz gegen Straßenräuber', Die Umschau 31, Heft 42",
    "publicationDate": "1927-10",
    "publicationDateNote": "Heft 42 of 1927; exact day not recorded.",
    "locator": "p. 855",
    "url": "https://archive.org/details/dbc.wroc.pl.022458",
    "geography": "Chicago (German comparator report)",
    "accessed": "2026-12-06",
    "sourceType": "primary-periodical",
    "accessLevel": "excerpt-read",
    "summary": "Illustrated note on a Brinks Express Company armoured car in Chicago used to carry wages. In 1924 the firm delivered half a million pay envelopes a week and carried about $30 million on average, collecting money from banks and handing it to recipients itself; the car was followed by a second car with guards. Reports 1,755 street robberies in Chicago in 1924.",
    "reliability": "Popular-science weekly reporting second-hand from American material.",
    "limitations": "German secondary report; figures from 1924. OCR only; the photograph was not examined."
  },
  {
    "id": "SRC-SEC-NEW-3",
    "authorOrInstitution": "The National Underwriter",
    "title": "'Big Loss on Armored Car'",
    "publicationDate": "1927-03-17",
    "url": "https://archive.org/details/sim_property-casualty-360_1927-03-17_31_11",
    "geography": "Chicago firm; Pittsburgh loss",
    "accessed": "2026-12-06",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "summary": "Brinks Express Company 'of Chicago, a concern that for years has specialized in the transportation of currency', widely used by banks and industrial firms for payrolls, took an all-risk inland marine policy of $2,500,000 in January 1927 at a premium of about $60,000. Underwriters gave no rate credit for armoured cars. Occasion: a March 1927 Pittsburgh payroll holdup ($104,250).",
    "reliability": "Insurance trade weekly; premium figure is reported, not documented from the policy.",
    "limitations": "OCR only; page image not checked."
  },
  {
    "id": "SRC-SEC-NEW-4",
    "authorOrInstitution": "Iron Trade Review",
    "title": "Article on armoured car bodies built by the American Coach & Body Co., Cleveland",
    "publicationDate": "1927-03-03",
    "locator": "pp. 572-574",
    "url": "https://archive.org/details/sim_industry-week_1927-03-03_80_9",
    "geography": "United States",
    "accessed": "2026-12-06",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "summary": "Trade description of armoured car bodies for banks, payroll carriers, Federal Reserve and Post Office use: nickel-steel plate body on a truck chassis, bullet-resisting glass, body about 2,680 lb.",
    "reliability": "Metal-trades journal describing a maker's product.",
    "limitations": "Not Chicago-specific. Only general description is used; protective specifications are deliberately not reproduced."
  },
  {
    "id": "SRC-SEC-NEW-5",
    "authorOrInstitution": "International Harvester Company (advertiser); Bismarck Tribune",
    "title": "International motor truck advertisement, Bismarck Tribune",
    "publicationDate": "1924-04-24",
    "url": "https://archive.org/details/bismarck-tribune-1924-04-24",
    "geography": "United States (Chicago firm named)",
    "accessed": "2026-12-06",
    "sourceType": "primary-advertisement",
    "accessLevel": "excerpt-read",
    "summary": "Truck advertisement stating 'Brinks Express has 61 Internationals in its armored fleet.'",
    "reliability": "Manufacturer's advertising claim.",
    "limitations": "OCR only; 1924."
  }
]
```

#### New equipment records

```json
[
  {
    "id": "EQ-SEC-NEW-1",
    "recordKind": "category",
    "registryClass": "historical",
    "temporalClass": "primary",
    "canonicalName": "Armoured car payroll and currency delivery service (Brink's Express)",
    "category": "security-and-investigation",
    "subcategory": "cash-transport",
    "description": "A private service that collected currency from banks, made up and delivered payrolls and pay envelopes, and moved bank shipments in armoured motor trucks. Brinks Express Company of Chicago had specialised in currency transport for years, ran an armoured fleet of International trucks (61 in 1924), and in 1924 delivered about half a million pay envelopes a week. In January 1927 it insured its shipments for $2,500,000. Most banks in a 1926 national survey did not deliver payrolls; many employers still sent their own messengers to the bank. Payroll robberies are recorded here as history only.",
    "introduction": {
      "date": "1917",
      "circa": true,
      "note": "Armoured trucks in Brink's service by the later 1910s; the firm itself is older. Date not verified in sources read."
    },
    "availability": {
      "classification": "specialist",
      "existedIn1927": "yes",
      "chicagoAvailability": "documented",
      "basis": "Chicago firm described in 1927 trade press (SRC-SEC-NEW-3) and a 1927 German report with a Chicago photograph (SRC-SEC-NEW-2)."
    },
    "confidence": "independently-corroborated",
    "citations": [
      {
        "sourceId": "SRC-SEC-NEW-3",
        "supports": "Brinks Express of Chicago, currency transport, $2.5 million policy, 1927"
      },
      {
        "sourceId": "SRC-SEC-NEW-2",
        "supports": "Chicago armoured car; half a million pay envelopes a week in 1924",
        "locator": "p. 855"
      },
      {
        "sourceId": "SRC-SEC-NEW-1",
        "supports": "Bank payroll services and private payroll delivery nationally, 1926",
        "locator": "pp. 491-492"
      },
      {
        "sourceId": "SRC-SEC-NEW-4",
        "supports": "Armoured car bodies for payroll carriers (general description)",
        "locator": "pp. 572-574"
      },
      {
        "sourceId": "SRC-SEC-NEW-5",
        "supports": "Brink's armoured fleet of International trucks, 1924"
      }
    ],
    "unresolvedQuestions": [
      "Number of Brink's armoured cars in Chicago in 1927 and its charges to customers.",
      "Other Chicago armoured car or payroll services in 1927."
    ],
    "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)",
    "reviewStatus": "unreviewed",
    "acquisitionChannels": [
      "subscription-or-service"
    ],
    "typicalOwners": [
      "Brinks Express Company"
    ],
    "occupationalAssociations": [
      "armoured car drivers and guards",
      "bank paying tellers",
      "company paymasters"
    ],
    "artworkBrief": "Boxy closed motor truck body with small windows on a heavy chassis, a uniformed guard at the rear door outside a bank; canvas money bags and trays of pay envelopes. No company name, logo or badge reproduced."
  }
]
```

#### Price observations

```json
[
  {
    "id": "PR-SEC-NEW-1",
    "equipmentId": "EQ-SEC-NEW-1",
    "itemAsListed": "All-risk inland marine policy of $2,500,000 on Brink's shipments",
    "amount": 60000,
    "currency": "USD",
    "unit": "year (premium, approximate)",
    "priceType": "fee",
    "date": "1927-01",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "strongly-inferred",
    "sourceId": "SRC-SEC-NEW-3",
    "notes": "Reported 'about $60,000'. Institutional cost, not a consumer price. OCR only."
  }
]
```

#### Availability observations

```json
[
  {
    "id": "AV-SEC-NEW-1",
    "equipmentId": "EQ-SEC-NEW-1",
    "region": "Chicago",
    "date": "1927",
    "classification": "specialist",
    "population": "banks and large employers",
    "basis": "Brinks Express Company of Chicago served banks and industrial firms (1927 trade report).",
    "confidence": "directly-documented",
    "sourceIds": [
      "SRC-SEC-NEW-3",
      "SRC-SEC-NEW-2"
    ]
  }
]
```

#### Relationships

```json
[
  {
    "id": "REL-SEC-NEW-1",
    "from": "EQ-SEC-NEW-1",
    "type": "requires",
    "basis": "documented",
    "confidence": "directly-documented",
    "toText": "Motor truck chassis with armoured body (International trucks in Brink's fleet)",
    "sourceIds": [
      "SRC-SEC-NEW-5",
      "SRC-SEC-NEW-4"
    ]
  },
  {
    "id": "REL-SEC-NEW-2",
    "from": "EQ-SEC-NEW-1",
    "type": "compatible-with",
    "basis": "documented",
    "confidence": "independently-corroborated",
    "to": "EQ-SEC-0013",
    "sourceIds": [
      "SRC-SEC-NEW-1",
      "SRC-SEC-NEW-2"
    ],
    "note": "The service collected currency from banks for payrolls."
  }
]
```

### Target: registry/records/transportation.json

#### New sources

```json
[
  {
    "id": "SRC-TRN-NEW-1",
    "authorOrInstitution": "Yellow Cab Co. (advertiser); Chicago Daily Tribune",
    "title": "'Yellow Cab Readjusts its Rates' (advertisement)",
    "publicationDate": "1927-10-28",
    "locator": "p. 19",
    "url": "https://archive.org/details/per_chicago-daily-tribune_1927-10-28_86_258",
    "geography": "Chicago",
    "accessed": "2026-12-06",
    "sourceType": "primary-advertisement",
    "accessLevel": "pages-read",
    "summary": "New Yellow Cab rates 'effective as rapid as meters can be changed': 25 cents for the first fifth of a mile, 10 cents for each additional two-fifths of a mile; 'the charge for the first mile will remain as it has been'; after the first mile the charge rises 6 to 7 per cent for an average load. Reasons given: street congestion, the new state gasoline tax of 2 cents a gallon, rising costs. The last change, on 21 September 1924, abolished extra fares for extra passengers so that 'five could ride for the price of one'. Telephone Calumet 6000.",
    "reliability": "The company's own rate notice; page image checked.",
    "limitations": "Yellow Cab only; Checker rates not found. The rates before 28 October 1927 are implied, not printed."
  },
  {
    "id": "SRC-TRN-NEW-2",
    "authorOrInstitution": "St. Louis Post-Dispatch",
    "title": "Report on taxicab rates (St. Louis and New York)",
    "publicationDate": "1927-08-30",
    "url": "https://archive.org/details/per_st-louis-post-dispatch_1927-08-30_79_357",
    "geography": "St. Louis; New York (comparators)",
    "accessed": "2026-12-06",
    "sourceType": "primary-newspaper",
    "accessLevel": "excerpt-read",
    "summary": "St. Louis 50c for the first two-fifths of a mile plus 10c per further two-fifths; New York 15c for the first quarter mile plus 5c a quarter.",
    "reliability": "Daily newspaper.",
    "limitations": "Comparator cities only; OCR only."
  },
  {
    "id": "SRC-TRN-NEW-3",
    "authorOrInstitution": "Supreme Court of Illinois",
    "title": "Yellow Cab Co. v. Industrial Commission, 315 Ill. 235",
    "publicationDate": "1924-12-16",
    "url": "https://static.case.law/ill/315/cases/0235-01.json",
    "geography": "Chicago",
    "accessed": "2026-12-06",
    "sourceType": "primary-government",
    "accessLevel": "full-text-read",
    "summary": "Holds a Chicago Yellow Cab driver to be an employee: drivers worked from cab stands, checked in at the company garage and were paid by pay envelope.",
    "reliability": "Court opinion on evidence.",
    "limitations": "Gives no wage or commission figure."
  }
]
```

#### Price observations

```json
[
  {
    "id": "PR-TRN-NEW-1",
    "equipmentId": "EQ-TRN-0009",
    "itemAsListed": "Yellow Cab: first fifth of a mile",
    "amount": 0.25,
    "currency": "USD",
    "unit": "first one-fifth mile",
    "priceType": "fee",
    "date": "1927-10-28",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-TRN-NEW-1",
    "seller": "Yellow Cab Co.",
    "locator": "p. 19",
    "notes": "New rate from 28 October 1927 as meters were changed. Page image checked. About 31 minutes of unskilled labour."
  },
  {
    "id": "PR-TRN-NEW-2",
    "equipmentId": "EQ-TRN-0009",
    "itemAsListed": "Yellow Cab: each additional two-fifths of a mile",
    "amount": 0.1,
    "currency": "USD",
    "unit": "two-fifths mile",
    "priceType": "fee",
    "date": "1927-10-28",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-TRN-NEW-1",
    "seller": "Yellow Cab Co.",
    "locator": "p. 19",
    "notes": "Page image checked. Five passengers rode for one fare from 21 September 1924."
  },
  {
    "id": "PR-TRN-NEW-3",
    "equipmentId": "EQ-TRN-0009",
    "itemAsListed": "Yellow Cab: first mile (before and after the October 1927 change)",
    "amount": 0.45,
    "currency": "USD",
    "unit": "first mile",
    "priceType": "fee",
    "date": "1927",
    "place": "Chicago",
    "observationType": "inferred",
    "confidence": "strongly-inferred",
    "sourceId": "SRC-TRN-NEW-1",
    "seller": "Yellow Cab Co.",
    "locator": "p. 19",
    "notes": "Calculated: 25c plus two 10c steps reaches one mile, and the advertisement says the first-mile charge 'will remain as it has been'. About 55 minutes of unskilled labour."
  },
  {
    "id": "PR-TRN-NEW-4",
    "equipmentId": "EQ-TRN-0009",
    "itemAsListed": "Taxicab waiting time, each three minutes or fraction",
    "amount": 0.1,
    "currency": "USD",
    "unit": "three minutes",
    "priceType": "fee",
    "date": "1926-03-31",
    "place": "Chicago",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-SEC-032",
    "locator": "Journal 31 Mar 1926, p. 3003",
    "notes": "Municipal Code 1922 s. 3963 as amended (previously four minutes). OCR only."
  }
]
```

#### Relationships

```json
[
  {
    "id": "REL-TRN-NEW-1",
    "from": "EQ-TRN-0009",
    "type": "commonly-carried-with",
    "basis": "documented",
    "confidence": "directly-documented",
    "to": "EQ-PER-NEW-1",
    "sourceIds": [
      "SRC-TRN-NEW-3"
    ],
    "note": "Yellow Cab drivers were paid by pay envelope (driver, not passenger)."
  }
]
```


## Edits to existing records

| Record | Field | Current value | Proposed value | Reason |
|---|---|---|---|---|
| EQ-PRO-0032 | `availability.existedIn1927` | unknown | yes | Chicago firemen bought helmets and rubber coats (SRC-PRO-NEW-1). |
| EQ-PRO-0032 | `availability.chicagoAvailability` | unknown | documented | Same source. |
| EQ-PRO-0032 | `availability.classification` | unverified | institutional | Worn only by firemen; bought by the men, not issued. |
| EQ-PRO-0032 | `availability.basis` | No source read describes 1920s Chicago firefighter helmets, coats or boots. | A 1924 Chicago report says firemen bought their own uniforms, helmets, rubber coats and fire clothes; the city supplied hose and axes (SRC-PRO-NEW-1, Daily Worker, partisan). Types, makers and prices of helmets and coats remain unread. | Answers who paid (UQ-053 in part). |
| EQ-PRO-0032 | `confidence` | unverified | strongly-inferred | One specific Chicago source, 1924, partisan. |
| EQ-PRO-0032 | `citations` | [] | [{"sourceId": "SRC-PRO-NEW-1", "locator": "p. 4", "supports": "Firemen bought helmets, rubber coats and uniforms; pants $9-10"}] | New source. |
| EQ-PRO-0032 | `unresolvedQuestions` | two questions (catalog types; who paid) | ["Helmet and coat types, makers and prices in 1927 Chicago (lead: Fire Engineering 1926-27 advertisements; CFD annual reports).", "Did the 1927 pay rise change who paid for gear?"] | Second question answered for 1924. |
| EQ-PRO-0021 | `availability.basis` | Issued to fire department rescue squads (SRC-PRO-021 for Washington). Chicago Fire Department holdings not found. | Issued to fire department rescue squads (SRC-PRO-021 for Washington). Chicago squads used oxygen apparatus (Paul type, replaced by McCaa type in 1926, four per squad: SRC-OCC-027, EQ-PRO-NEW-1); Chicago holdings of canister masks not found. | Adds Chicago breathing-apparatus evidence. |
| EQ-COM-0003 | `description` | ...Dial (machine-switching) service had been introduced in Chicago in 1923... | ...Dial (machine-switching) service began in Chicago at midnight on 9 June 1923, when the CENtral office (15,000 telephones, 550 PBX boards, 311 West Washington) cut over to Western Electric panel equipment; STAte followed later in 1923. The Loop had machine switching in 1927; most of the city was manual... | Dates and names the first dial office. |
| EQ-COM-0003 | `confidence` | strongly-inferred | independently-corroborated | Trade-journal account agrees with SRC-COM-009. |
| EQ-COM-0003 | `citations` | [SRC-COM-009] | add SRC-COM-NEW-1 (cutover, 1923) and SRC-COM-NEW-2 (Loop dial, 1927) | New sources. |
| EQ-COM-0003 | `unresolvedQuestions[0]` | Which Chicago exchanges were dial in 1927? | Which Chicago exchanges besides CENtral and STAte (1923) and the Loop were dial in 1927? | Narrowed. |
| EQ-DOM-0061 | `unresolvedQuestions[0]` | Whether automat-style coin-operated restaurants operated in Chicago in 1927: not found in the sources read; do not assume them. | An Automat company operated in Chicago from about 1917; its commissary was 'formerly used' by May 1927 (EQ-DOM-NEW-1). Whether any automat still operated in 1927 is unresolved. | New evidence. |
| EQ-TRN-0009 | `unresolvedQuestions[0]` | Chicago meter fares in 1927 (Yellow and Checker) were not found. | Checker Cab fares in 1927 (Yellow fares found: PR-TRN-NEW-1 to -3). | Yellow fares found. |
| EQ-TRN-0009 | `description` | (ends) ...Taxis carried only about 1 per cent of downtown shoppers in a 1926-27 survey. | (append) Yellow Cab charged 45 cents for the first mile; from 28 October 1927 the meter read 25 cents for the first fifth of a mile and 10 cents for each further two-fifths; five passengers rode for one fare from 1924; waiting cost 10 cents for each three minutes (ordinance of 1926). | Fare evidence. |
| EQ-TRN-0075 | `unresolvedQuestions` | ["The 1927 Chicago taxicab rate schedule was not found."] | ["Did the city set maximum distance rates in 1927, or only regulate meters and waiting time?"] | Company rates found (SRC-TRN-NEW-1); city waiting rate from SRC-SEC-032. |
| EQ-DOM-0034 | `availability.basis` | No source on 1927 Chicago fire-escape or sprinkler ordinances was read. Recorded as a gap. | Buildings over 80 feet had wall hydrants feeding basement high-pressure pumps, and the Fire Prevention Bureau enforced rules on theatre scenery, celluloid, fuel oil and gasoline (Mayor's message, November 1926, SRC-OCC-027). The 1920s building code requirements for fire escapes and sprinklers were not found (no 1920s edition on archive.org). | Partial evidence; classification left unverified. |
| EQ-DOM-0034 | `citations` | [] | [{"sourceId": "SRC-OCC-027", "locator": "Journal 3 Nov 1926, pp. 4550-4552", "supports": "Wall hydrants; Fire Prevention Bureau"}] | New citation. |
