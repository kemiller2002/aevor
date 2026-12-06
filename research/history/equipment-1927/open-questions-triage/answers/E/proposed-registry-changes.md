# Package E: proposed registry changes (EQT-095)

Proposals only; nothing here has been written to registry/records. Provisional IDs (SRC-XXX-NEW-n, PR-XXX-NEW-n, AV-XXX-NEW-n, REL-XXX-NEW-n) are for the integrator to replace. Every object below, and every existing record after the edits are applied, validated against registry/equipment.schema.json with jsonschema (provisional IDs temporarily replaced by real-format IDs; script: /tmp/claude-0/s/441526763285/scratchpad/EQT-095/validate.py). All referenced IDs exist in the registry or are proposed here; no source URL duplicates an existing one. No new equipment records are proposed.

## Counts

| Target file | Sources | Prices | Availability | Relationships |
|---|---|---|---|---|
| personal-possessions.json | 6 | 6 | 1 | 0 |
| edged-weapons.json | 2 | 4 | 0 | 0 |
| survival-and-expedition.json | 1 | 4 | 0 | 0 |
| protective-equipment.json | 0 | 1 | 0 | 1 |
| occult-and-ceremonial.json | 7 | 5 | 1 | 0 |
| communications.json | 3 | 1 | 1 | 0 |
| occupational-equipment.json | 1 | 1 | 0 | 0 |
| domestic-and-institutional.json | 1 | 1 | 0 | 0 |
| transportation.json | 2 | 0 | 0 | 0 |
| historical-economics.json | 1 | 0 | 1 | 0 |
| clothing.json | 0 | 1 | 0 | 0 |

## New objects by target file

### personal-possessions.json

#### sources (6)

```json
[
  {
    "id": "SRC-PER-NEW-1",
    "authorOrInstitution": "Printers' Ink Publishing Co.",
    "title": "Printers' Ink, 15 April 1926 (vol. 135, no. 3)",
    "publicationDate": "1926-04-15",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_marketing-communications-1888_1926-04-15_135_3",
    "locator": "item on the Hookless Fastener Co. and its customers (OCR text, page-aware search)",
    "geography": "United States (Meadville, Pa.; Gloversville, N.Y.)",
    "summary": "Advertising trade weekly. Reports that the Hookless Fastener Co. of Meadville, Pa., supplied the fastener that was 'the chief feature and talking point' of the Locktite Co.'s (Gloversville) 'Locktite' tobacco pouch, and later of its cigarette case.",
    "reliability": "Contemporary trade-press report on the fastener maker's customers; strong for the identity of the fastener.",
    "limitations": "OCR text only; page image not checked. Says nothing about Chicago retail."
  },
  {
    "id": "SRC-PER-NEW-2",
    "authorOrInstitution": "Albert Payson Terhune (book); Locktite Co. (advertisement)",
    "title": "Why I Think My Father and Mother Were Great (1926), advertisement pages: Locktite Tobacco Pouch",
    "publicationDate": "1926",
    "sourceType": "primary-advertisement",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/whyithinkmyfathe00albe",
    "locator": "Locktite advertisement (OCR text)",
    "geography": "United States",
    "summary": "Advertisement: 'Locktite Tobacco Pouch with the Hookless Fasteners ... $1 and up ... close tight with a Z-Z-Zip!'.",
    "reliability": "Maker's own advertising; strong for the fastener type and list price floor.",
    "limitations": "OCR text only; page image not checked. National advertising, not Chicago-specific."
  },
  {
    "id": "SRC-PER-NEW-3",
    "authorOrInstitution": "Chicago Tribune Company",
    "title": "Chicago Daily Tribune, 15 December 1927 (vol. 86, no. 299), Finchley advertisement",
    "publicationDate": "1927-12-15",
    "sourceType": "primary-advertisement",
    "accessLevel": "pages-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/per_chicago-daily-tribune_1927-12-15_86_299",
    "locator": "p. 7 (archive.org image n6)",
    "geography": "Chicago (Jackson Boulevard east of State Street)",
    "summary": "Christmas advertisement of the Finchley Establishment, men's outfitters, Jackson Boulevard east of State: 'Walking sticks, $5 and more'; umbrellas $5 and more; cigarette lighters $5 to $125; 'Raccoon and bearly greatcoats' (no price).",
    "reliability": "Chicago retailer's own advertisement, read from the page image.",
    "limitations": "Prices are floors ('and more'); one high-end men's shop only."
  },
  {
    "id": "SRC-PER-NEW-4",
    "authorOrInstitution": "Perry Mason Company (publisher); Ingersoll Watch Co. (advertisement)",
    "title": "Youth's Companion, 26 May 1927 (vol. 101, no. 21), Ingersoll advertisement",
    "publicationDate": "1927-05-26",
    "sourceType": "primary-advertisement",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_youths-companion_1927-05-26_101_21",
    "locator": "Ingersoll advertisement (OCR text)",
    "geography": "United States",
    "summary": "Ingersoll list prices with and without the luminous 'Radiolite' dial: Yankee $1.50, Yankee Radiolite $2.25; Junior $3.25, Junior Radiolite $4.00; Wrist $3.50, Wrist Radiolite $4.00.",
    "reliability": "Maker's own national advertising.",
    "limitations": "OCR text only; page image not checked. National list prices; dial composition not stated in the advertisement."
  },
  {
    "id": "SRC-PER-NEW-5",
    "authorOrInstitution": "U.S. Bureau of Labor Statistics",
    "title": "Monthly Labor Review, April 1926 (vol. 22, no. 4): luminous-dial painting and radioactive poisoning",
    "publicationDate": "1926-04",
    "sourceType": "primary-government",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_monthly-labor-review_1926-04_22_4",
    "locator": "article on luminous watch-dial painting (OCR text)",
    "geography": "United States",
    "summary": "Luminous dials were painted with a radioactive compound. Of the two principal U.S. makers, one used radium; the other, which 'manufactures a large proportion of the luminous composition used in this country, uses mesothorium, principally'.",
    "reliability": "Federal labour statistics periodical; strong for the industry's materials in 1925-26.",
    "limitations": "OCR text only. Does not say which watch brands used which composition."
  },
  {
    "id": "SRC-PER-NEW-6",
    "authorOrInstitution": "Hardware Age (David Williams Co.)",
    "title": "Hardware Age, 25 February 1926 (vol. 117, no. 8)",
    "publicationDate": "1926-02-25",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_hardware-age-home-improvement-market_1926-02-25_117_8",
    "locator": "clock listings (OCR text)",
    "geography": "United States (hardware trade)",
    "summary": "Alarm clocks offered with and without 'radium dial', e.g. Tom Tom white dial $2.10 against $2.75 with radium dial.",
    "reliability": "Trade journal; shows the luminous dial as a priced option.",
    "limitations": "OCR text only; whether these are list or trade prices was not established."
  }
]
```

#### priceObservations (6)

```json
[
  {
    "id": "PR-PER-NEW-1",
    "equipmentId": "EQ-PER-0041",
    "itemAsListed": "Extra Stout Cane of seasoned hickory, 36 in. (18F27)",
    "amount": 1.19,
    "currency": "USD",
    "unit": "each",
    "priceType": "mail-order",
    "date": "1926",
    "place": "United States, national mail order (Sears, Chicago)",
    "seller": "Sears, Roebuck and Co.",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-PER-002",
    "locator": "p. 2 (archive.org image n5)",
    "notes": "Read from the page image (EQT-095): 'Highly polished. Ideal for hiking or for the lame; also suitable for dress wear.' Fall and Winter 1926-27. Postage extra. Labour time: about 2.4 hours at 49 cents."
  },
  {
    "id": "PR-PER-NEW-2",
    "equipmentId": "EQ-PER-0041",
    "itemAsListed": "Walking sticks, $5 and more",
    "amount": 5.0,
    "currency": "USD",
    "unit": "each",
    "priceType": "retail",
    "date": "1927-12-15",
    "place": "Chicago, Jackson Boulevard east of State Street",
    "seller": "The Finchley Establishment",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-PER-NEW-3",
    "locator": "p. 7 (image n6)",
    "notes": "Read from the page image. A floor price at a high-end men's shop. Labour time: about 10 hours at 49 cents."
  },
  {
    "id": "PR-PER-NEW-3",
    "equipmentId": "EQ-PER-0022",
    "itemAsListed": "Locktite Tobacco Pouch with the Hookless Fasteners, $1 and up",
    "amount": 1.0,
    "currency": "USD",
    "unit": "each",
    "priceType": "retail",
    "date": "1926",
    "place": "United States (national advertising)",
    "seller": "Locktite Co., Gloversville, N.Y.",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-PER-NEW-2",
    "locator": "Locktite advertisement",
    "notes": "OCR text only; page image not checked. List price floor; Ward 1927 sold rubberized-cloth Locktite pouches at 63 cents (PR-PER-0028)."
  },
  {
    "id": "PR-PER-NEW-4",
    "equipmentId": "EQ-PER-0016",
    "itemAsListed": "Ingersoll Yankee $1.50; Yankee Radiolite (luminous dial) $2.25",
    "amount": 1.5,
    "amountHigh": 2.25,
    "currency": "USD",
    "unit": "watch",
    "priceType": "retail",
    "date": "1927-05-26",
    "place": "United States (national advertising)",
    "seller": "Ingersoll Watch Co.",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-PER-NEW-4",
    "locator": "Ingersoll advertisement",
    "notes": "OCR text only; page image not checked. The luminous dial added 75 cents (about 1.5 hours at 49 cents)."
  },
  {
    "id": "PR-PER-NEW-5",
    "equipmentId": "EQ-PER-0018",
    "itemAsListed": "Ingersoll Wrist $3.50; Wrist Radiolite (luminous dial) $4.00",
    "amount": 3.5,
    "amountHigh": 4.0,
    "currency": "USD",
    "unit": "watch",
    "priceType": "retail",
    "date": "1927-05-26",
    "place": "United States (national advertising)",
    "seller": "Ingersoll Watch Co.",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-PER-NEW-4",
    "locator": "Ingersoll advertisement",
    "notes": "OCR text only; page image not checked. Same advertisement: Junior $3.25, Junior Radiolite $4.00."
  },
  {
    "id": "PR-PER-NEW-6",
    "equipmentId": "EQ-PER-0066",
    "itemAsListed": "Tom Tom alarm clock, white dial $2.10; with radium dial $2.75",
    "amount": 2.1,
    "amountHigh": 2.75,
    "currency": "USD",
    "unit": "clock",
    "priceType": "retail",
    "date": "1926-02-25",
    "place": "United States (hardware trade press)",
    "observationType": "documented",
    "confidence": "weakly-inferred",
    "sourceId": "SRC-PER-NEW-6",
    "locator": "clock listings",
    "notes": "OCR text only; page image not checked; whether list or trade price was not established, hence weakly-inferred."
  }
]
```

#### availabilityObservations (1)

```json
[
  {
    "id": "AV-PER-NEW-1",
    "equipmentId": "EQ-PER-0041",
    "region": "Chicago (Loop men's outfitters)",
    "date": "1927-12",
    "classification": "commercially-available",
    "practicalAccess": "open",
    "basis": "Finchley advertisement in the Chicago Daily Tribune, 15 December 1927, offering walking sticks at $5 and more; Sears sold a hickory cane nationally at $1.19 in 1926-27.",
    "confidence": "directly-documented",
    "sourceIds": [
      "SRC-PER-NEW-3",
      "SRC-PER-002"
    ],
    "notes": "Shows supply, not how many men carried one. Fashion use by women is reported in a Tribune advertisement of 16 February 1927 (OCR only), not proposed as a source."
  }
]
```

### edged-weapons.json

#### sources (2)

```json
[
  {
    "id": "SRC-EDG-NEW-1",
    "authorOrInstitution": "Perry Mason Company",
    "title": "Youth's Companion, November 1927 (vol. 101, no. 36)",
    "publicationDate": "1927-11",
    "sourceType": "primary-advertisement",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_youths-companion_1927-11_101_36",
    "locator": "archive.org leaf n57 (OCR text)",
    "geography": "United States",
    "summary": "Premium and sale offer: 'The New Fly Lock Pocket Knife', $1.50 postpaid or as a premium for one new subscription; described for Boy Scouts, hunters, woodsmen and trappers, with zylonite handle and leather sheath.",
    "reliability": "Publisher's own offer; strong for national sale of a Fly Lock knife in late 1927.",
    "limitations": "OCR text only; page image not checked. Does not name the maker."
  },
  {
    "id": "SRC-EDG-NEW-2",
    "authorOrInstitution": "Hardware Age (David Williams Co.)",
    "title": "Hardware Age, 12 April 1928 (vol. 121, no. 15)",
    "publicationDate": "1928-04-12",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_hardware-age-home-improvement-market_1928-04-12_121_15",
    "locator": "jobbers' stock report, Boston (OCR text)",
    "geography": "Boston (jobbers' stocks)",
    "summary": "Boston jobbers' stock quotations: 'Scout Knives—Pocket, $14 per doz. net; Boy Scout, imported, $9.50'; 'outdoor knife with fly lock, $21' per dozen.",
    "reliability": "Trade journal market report.",
    "limitations": "OCR text only; Boston, 1928; makers not named."
  }
]
```

#### priceObservations (4)

```json
[
  {
    "id": "PR-EDG-NEW-1",
    "equipmentId": "EQ-EDG-0015",
    "itemAsListed": "The New Fly Lock Pocket Knife (zylonite handle, leather sheath)",
    "amount": 1.5,
    "currency": "USD",
    "unit": "each",
    "priceType": "mail-order",
    "date": "1927-11",
    "place": "United States (publisher's mail order, postpaid)",
    "seller": "Youth's Companion (Perry Mason Company)",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-EDG-NEW-1",
    "locator": "leaf n57",
    "notes": "OCR text only; page image not checked. Postpaid, or free for one new subscription. Ward 1927 sold its Fly-Lock hunting knife at $2.28 (PR-EDG-0028). Labour time: about 3 hours at 49 cents."
  },
  {
    "id": "PR-EDG-NEW-2",
    "equipmentId": "EQ-EDG-0015",
    "itemAsListed": "Outdoor knife with fly lock, per dozen",
    "amount": 21.0,
    "currency": "USD",
    "unit": "dozen",
    "priceType": "wholesale",
    "date": "1928-04-12",
    "place": "Boston (jobbers' stocks)",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-EDG-NEW-2",
    "locator": "Boston market report",
    "notes": "OCR text only. $1.75 a knife at wholesale; the same figure recurs in the 5 July 1928 issue (OCR, not proposed as a source)."
  },
  {
    "id": "PR-EDG-NEW-3",
    "equipmentId": "EQ-EDG-0006",
    "itemAsListed": "Scout knives, pocket, $14 per doz. net; Boy Scout, imported, $9.50",
    "amount": 9.5,
    "amountHigh": 14.0,
    "currency": "USD",
    "unit": "dozen",
    "priceType": "wholesale",
    "date": "1928-04-12",
    "place": "Boston (jobbers' stocks)",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-EDG-NEW-2",
    "locator": "Boston market report",
    "notes": "OCR text only. Net jobbers' prices (79 cents to $1.17 a knife), well below the Albany jobber's $21.00 list for the Remington official knife (PR-EDG-0041)."
  },
  {
    "id": "PR-EDG-NEW-4",
    "equipmentId": "EQ-EDG-0052",
    "itemAsListed": "Remington fisherman's knives RB1240 and R1613, per dozen",
    "amount": 13.5,
    "amountHigh": 18.0,
    "currency": "USD",
    "unit": "dozen",
    "priceType": "wholesale",
    "date": "1927",
    "place": "Albany, New York (hardware jobber)",
    "seller": "Albany Hardware & Iron Co.",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-EDG-014",
    "locator": "p. 371 (image n12)",
    "notes": "Read from the page image (EQT-095). The source summary gives a range to $24.00 for fisherman's knives; only the two patterns read are entered here."
  }
]
```

### survival-and-expedition.json

#### sources (1)

```json
[
  {
    "id": "SRC-EXP-NEW-1",
    "authorOrInstitution": "Hazard Super Service Station",
    "title": "The High Sierra: Your Vacation, Where to Spend It, and How to Get There",
    "publicationDate": "1923",
    "publicationDateNote": "Date from the archive.org item record; not checked against the imprint.",
    "sourceType": "primary-advertisement",
    "accessLevel": "pages-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/cammlsmh_001206",
    "locator": "Coleman page, archive.org leaves n27-n28",
    "geography": "Los Angeles",
    "summary": "Motorists' guide with a page 'Coleman Lamps and Stoves, 352 So. Los Angeles St.': No. 2E Instant-Lite Camp Stove $11.90 (stand $1.90), No. 9E $8.90, No. 10 $5.95, and Instant-Lite lanterns.",
    "reliability": "Primary dealer advertising; confirms Coleman camp stoves on sale by about 1923.",
    "limitations": "Los Angeles, not Chicago; publication year depends on the item record."
  }
]
```

#### priceObservations (4)

```json
[
  {
    "id": "PR-EXP-NEW-1",
    "equipmentId": "EQ-EXP-0079",
    "itemAsListed": "Cold Blast Lantern, Large Size, 35 hours (86F2256)",
    "amount": 1.35,
    "currency": "USD",
    "unit": "each",
    "priceType": "mail-order",
    "date": "1927",
    "place": "United States, national mail order (Ward, Portland house edition)",
    "seller": "Montgomery Ward & Co.",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-EXP-022",
    "locator": "p. 360 (archive.org image n363)",
    "notes": "Read from the page image (EQT-095); replaces the garbled OCR '$1.'. Postage extra. Labour time: about 2.8 hours at 49 cents."
  },
  {
    "id": "PR-EXP-NEW-2",
    "equipmentId": "EQ-EXP-0079",
    "itemAsListed": "Cold Blast Lantern, 48 hours, 2 1/2 pints (86F2254)",
    "amount": 1.75,
    "currency": "USD",
    "unit": "each",
    "priceType": "mail-order",
    "date": "1927",
    "place": "United States, national mail order (Ward, Portland house edition)",
    "seller": "Montgomery Ward & Co.",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-EXP-022",
    "locator": "p. 360 (image n363)",
    "notes": "Read from the page image. Same page: windproof driving lantern 86F2273 $1.65; junior short-globe 86F2278 85 cents; ruby 86F2272 $1.00; extra globes 10 cents."
  },
  {
    "id": "PR-EXP-NEW-3",
    "equipmentId": "EQ-EXP-0039",
    "itemAsListed": "Safety gasoline lantern; with pump",
    "amount": 5.5,
    "amountHigh": 6.79,
    "currency": "USD",
    "unit": "each",
    "priceType": "mail-order",
    "date": "1927",
    "place": "United States, national mail order (Ward, Portland house edition)",
    "seller": "Montgomery Ward & Co.",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-EXP-022",
    "locator": "p. 360 (image n363)",
    "notes": "Read from the page image: $5.50, or $6.79 with pump."
  },
  {
    "id": "PR-EXP-NEW-4",
    "equipmentId": "EQ-EXP-0030",
    "itemAsListed": "Coleman No. 2E Instant-Lite Camp Stove (stand $1.90 extra); No. 9E $8.90; No. 10 $5.95",
    "amount": 5.95,
    "amountHigh": 11.9,
    "currency": "USD",
    "unit": "stove",
    "priceType": "retail",
    "date": "1923",
    "place": "Los Angeles, 352 South Los Angeles Street",
    "seller": "Coleman Lamp Co. (branch)",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-EXP-NEW-1",
    "locator": "leaves n27-n28",
    "notes": "Read from the page images. Pre-1927 West Coast comparator; date from the item record."
  }
]
```

### protective-equipment.json

#### priceObservations (1)

```json
[
  {
    "id": "PR-PRO-NEW-1",
    "equipmentId": "EQ-PRO-0040",
    "itemAsListed": "Oxygen Helmet (soft leather helmets section)",
    "amount": 35.0,
    "currency": "USD",
    "unit": "each",
    "priceType": "retail",
    "date": "1927-07-05",
    "place": "United States (Spalding aviation department)",
    "seller": "A. G. Spalding & Bros.",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-PRO-004",
    "locator": "p. 80, 'Spalding Aviators' Equipment' (image n41)",
    "notes": "Page image checked (EQT-095). Listed beside the Radio Helmet $15 and the Official Army and Navy helmets at $7.50. Labour time: about 71 hours at 49 cents."
  }
]
```

#### relationships (1)

```json
[
  {
    "id": "REL-PRO-NEW-1",
    "from": "EQ-PRO-0040",
    "to": "EQ-PRO-0042",
    "type": "compatible-with",
    "basis": "inferred",
    "confidence": "weakly-inferred",
    "sourceIds": [
      "SRC-PRO-004"
    ],
    "note": "Spalding listed an Oxygen Helmet and an Oxygen Mask at $35.00 each on the same aviators' page; that they were used together is inferred from the names, not stated."
  }
]
```

### occult-and-ceremonial.json

#### sources (7)

```json
[
  {
    "id": "SRC-CER-NEW-1",
    "authorOrInstitution": "Hartmann's International Directory (compiler; publisher not recorded in this pass)",
    "title": "Hartmann's International Directory of Psychic Science and Spiritualism, 1930",
    "publicationDate": "1930",
    "sourceType": "primary-directory",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/bim_early-english-books-1641-1700_1930",
    "locator": "archive.org leaves n28 and n140 (OCR text)",
    "geography": "Chicago (entries)",
    "summary": "Directory entries: 'de Laurence Co., The, 179 N. Michigan Ave., Chicago' (n140) and 'de Laurence, Dr. L. W., 179 N. Michigan Ave ... Author, publisher' (n28).",
    "reliability": "Trade directory compiled from returns; good for address.",
    "limitations": "1930, not 1927; OCR text only. The archive.org identifier is misleading (a mis-filed 'early English books' series)."
  },
  {
    "id": "SRC-CER-NEW-2",
    "authorOrInstitution": "R. R. Bowker Co.",
    "title": "The Publishers Weekly, 13 January 1917 (vol. 91, no. 2)",
    "publicationDate": "1917-01-13",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_publishers-weekly_1917-01-13_91_2",
    "locator": "weekly record of new books (OCR text)",
    "geography": "Chicago (publisher)",
    "summary": "New-book record: 'The illustrated key to the tarot ... Chic., De Laurence, Scott & Co. '16 c. 176 p. il. (part col.) por. 8° $3.50'.",
    "reliability": "Book-trade record of publication and list price.",
    "limitations": "OCR text only; does not say whether cards were included in 1916."
  },
  {
    "id": "SRC-CER-NEW-3",
    "authorOrInstitution": "H. W. Wilson Co.",
    "title": "Cumulative Book Index, 1938-1942",
    "publicationDate": "1938",
    "publicationDateNote": "Cumulation covering 1938-1942; the entry records a book still in print in that period.",
    "sourceType": "secondary-reference",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/cumulative-book-index_1938-1942",
    "locator": "entry 'Illustrated key to the tarot' (OCR text)",
    "geography": "Chicago (publisher)",
    "summary": "'Illustrated key to the tarot ... O 176p il with cards $3.50 '16 De Laurence'.",
    "reliability": "Standard book-trade bibliography.",
    "limitations": "OCR text only; post-1927. With the 1917 record it brackets 1927 at $3.50, but the 1927 price and whether cards were then included are inferred."
  },
  {
    "id": "SRC-CER-NEW-4",
    "authorOrInstitution": "Ancient and Mystical Order Rosae Crucis (AMORC)",
    "title": "The Mystic Triangle, May 1927 (vol. 5, no. 4)",
    "publicationDate": "1927-05",
    "sourceType": "primary-periodical",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/IAPSOP-mystic_triangle_v5_n4_1927_may",
    "locator": "archive.org leaf n26 (OCR text)",
    "geography": "United States (Tampa, Florida headquarters)",
    "summary": "Members of the National Lodge at headquarters 'pay their monthly dues of $2.00'; local lodge dues vary; no other assessments.",
    "reliability": "The order's own monthly; strong for its stated charges.",
    "limitations": "OCR text only. Describes the order's terms, not what members received; no Chicago lodge details."
  },
  {
    "id": "SRC-CER-NEW-5",
    "authorOrInstitution": "Ancient and Mystical Order Rosae Crucis (AMORC)",
    "title": "The Mystic Triangle, October 1928 (vol. 6, no. 9)",
    "publicationDate": "1928-10",
    "sourceType": "primary-periodical",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/IAPSOP-mystic_triangle_v6_n9_1928_oct",
    "locator": "OCR text search ('dues')",
    "geography": "United States",
    "summary": "'The monthly dues, amounting to $24.00 a year'.",
    "reliability": "The order's own monthly.",
    "limitations": "OCR text only; 1928."
  },
  {
    "id": "SRC-CER-NEW-6",
    "authorOrInstitution": "Toys and Novelties (trade monthly)",
    "title": "Toys and Novelties, vol. 17, nos. 7-12 (July-December 1920)",
    "publicationDate": "1920",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/toys-and-novelties-volume-17-issue-no.-7-12-july-december-1920",
    "locator": "Northwestern Toy and Manufacturing Co. advertisements (OCR text)",
    "geography": "St. Paul, Minnesota",
    "summary": "Advertisements of the Northwestern Toy and Manufacturing Co., 545-547 Mississippi St., St. Paul, successors to Goldman-Lineham Mfg. Co., for 'Snitch Baby, the New and Improved Ouija', reduced to sell at a dollar.",
    "reliability": "Trade advertising; strong for the firm's location and product in 1920.",
    "limitations": "OCR text only; contradicts, but does not disprove, a tertiary claim that a Chicago firm made Kennard's Volo board from 1892."
  },
  {
    "id": "SRC-CER-NEW-7",
    "authorOrInstitution": "A. P. Felsman",
    "title": "Novelties, Jokes, Tricks, Puzzles, Magic, From All Over the World and Every Where Else (catalogue), 1924",
    "publicationDate": "1924",
    "sourceType": "primary-catalog",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/Novelties-Jokes-Tricks-Puzzles-Magic-From-All-Over-The-World-And-Every-Where-Else-1924-A.P.Felsman",
    "locator": "item No. 600 (OCR text)",
    "geography": "Chicago",
    "summary": "Chicago novelty and magic dealer's catalogue. No. 600, 'Luminous paint, same as used by spiritualists', 50 cents.",
    "reliability": "Dealer's own catalogue; Chicago-specific.",
    "limitations": "OCR text only; 1924; composition of the paint not stated. Only the commercial listing is used here."
  }
]
```

#### priceObservations (5)

```json
[
  {
    "id": "PR-CER-NEW-1",
    "equipmentId": "EQ-CER-0049",
    "itemAsListed": "The illustrated key to the tarot, 176 p., il. (part col.), 8vo",
    "amount": 3.5,
    "currency": "USD",
    "unit": "copy",
    "priceType": "retail",
    "date": "1916",
    "place": "Chicago (publisher's list price)",
    "seller": "De Laurence, Scott & Co.",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-CER-NEW-2",
    "locator": "weekly record, 13 January 1917",
    "notes": "OCR text only. Labour time at 1927 rates: about 7 hours at 49 cents."
  },
  {
    "id": "PR-CER-NEW-2",
    "equipmentId": "EQ-CER-0049",
    "itemAsListed": "Illustrated key to the tarot, 176p il with cards",
    "amount": 3.5,
    "currency": "USD",
    "unit": "copy with cards",
    "priceType": "retail",
    "date": "1938",
    "place": "Chicago (publisher's list price)",
    "seller": "De Laurence",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-CER-NEW-3",
    "locator": "CBI 1938-1942 entry",
    "notes": "OCR text only. Same $3.50 as in 1916-17, now 'with cards'; a 1927 price of $3.50 is strongly inferred, not read."
  },
  {
    "id": "PR-CER-NEW-3",
    "equipmentId": "EQ-CER-0052",
    "itemAsListed": "AMORC National Lodge monthly dues",
    "amount": 2.0,
    "currency": "USD",
    "unit": "month",
    "priceType": "fee",
    "date": "1927-05",
    "place": "United States (members of the National Lodge at Tampa headquarters, by mail)",
    "seller": "AMORC",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-CER-NEW-4",
    "locator": "leaf n26",
    "notes": "OCR text only. Local lodge dues varied. October 1928: 'monthly dues, amounting to $24.00 a year' (SRC-CER-NEW-5). Labour time: about 4 hours a month, 49 hours a year, at 49 cents."
  },
  {
    "id": "PR-CER-NEW-4",
    "equipmentId": "EQ-CER-0047",
    "itemAsListed": "Luminous paint, 'same as used by spiritualists' (No. 600)",
    "amount": 0.5,
    "currency": "USD",
    "unit": "each",
    "priceType": "mail-order",
    "date": "1924",
    "place": "Chicago",
    "seller": "A. P. Felsman",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-CER-NEW-7",
    "locator": "No. 600",
    "notes": "OCR text only; page image not checked. Commerce only: a novelty dealer's listing. Matches the 50-cent bottle in the November 1927 listing (PR-CER-0029)."
  },
  {
    "id": "PR-CER-NEW-5",
    "equipmentId": "EQ-CER-0005",
    "itemAsListed": "'Snitch Baby, the New and Improved Ouija', reduced to sell at a dollar",
    "amount": 1.0,
    "currency": "USD",
    "unit": "board",
    "priceType": "retail",
    "date": "1920",
    "place": "St. Paul, Minnesota (maker's trade advertisement)",
    "seller": "Northwestern Toy and Manufacturing Co.",
    "observationType": "documented",
    "confidence": "strongly-inferred",
    "sourceId": "SRC-CER-NEW-6",
    "locator": "Northwestern Toy advertisement",
    "notes": "OCR text only. The intended retail price as stated to the trade; not Chicago."
  }
]
```

#### availabilityObservations (1)

```json
[
  {
    "id": "AV-CER-NEW-1",
    "equipmentId": "EQ-CER-0035",
    "region": "Chicago (179 North Michigan Avenue)",
    "date": "1930",
    "classification": "specialist",
    "practicalAccess": "open",
    "basis": "Hartmann's 1930 directory lists The de Laurence Co. and L. W. de Laurence, author and publisher, at 179 N. Michigan Ave.; the firm also appears as 'DeLaurence co.' in the 1924 Catalog of Copyright Entries.",
    "confidence": "directly-documented",
    "sourceIds": [
      "SRC-CER-NEW-1"
    ],
    "notes": "1930 address; the same address in 1927 is strongly inferred, not read. Earlier address 1514 Masonic Temple (1909, SRC-CER-006)."
  }
]
```

### communications.json

#### sources (3)

```json
[
  {
    "id": "SRC-COM-NEW-1",
    "authorOrInstitution": "Variety, Inc.",
    "title": "Variety, 9 March 1927 (vol. 86, no. 8)",
    "publicationDate": "1927-03-09",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_variety_1927-03-09_86_8",
    "locator": "'Capitol (Chicago)' review, dated Chicago, March 5 (OCR text)",
    "geography": "Chicago",
    "summary": "Capitol theatre (south side, Cooney brothers, about 3,000 seats) has had Vitaphone for about a month ('This Vitaphone is no gag'); the North Center on the north side has also installed it.",
    "reliability": "Show-business trade weekly, local correspondent.",
    "limitations": "OCR text only; page image not checked."
  },
  {
    "id": "SRC-COM-NEW-2",
    "authorOrInstitution": "Variety, Inc.",
    "title": "Variety, 4 May 1927 (vol. 87, no. 3)",
    "publicationDate": "1927-05-04",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_variety_1927-05-04_87_3",
    "locator": "'Granada (Chicago)' review, dated Chicago, April 22; Chicago neighbourhood-house survey (leaf n5) (OCR text)",
    "geography": "Chicago",
    "summary": "Granada (north side) review: 'Premiere Vitaphone and a good stage show'. Same issue lists Chicago's eight neighbourhood houses of 2,500 seats or more: Tivoli, Uptown, Capitol, Senate, Harding, Granada, Sheridan and Piccadilly.",
    "reliability": "Trade weekly.",
    "limitations": "OCR text only. A Variety item of 6 April 1927 (Marks Bros. house adding Vitaphone at Easter) was seen in search snippets only."
  },
  {
    "id": "SRC-COM-NEW-3",
    "authorOrInstitution": "Hirsch & Kaye",
    "title": "The Focus (dealer's photographic bulletin), San Francisco, 1925",
    "publicationDate": "1925",
    "sourceType": "primary-catalog",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/focus8321034sanf",
    "locator": "flash-powder listing (OCR text)",
    "geography": "San Francisco",
    "summary": "Newco flash powder and coloured flash powders at 50 cents per ounce.",
    "reliability": "Dealer's own price list.",
    "limitations": "OCR text only; San Francisco, 1925; a comparator, not Chicago."
  }
]
```

#### priceObservations (1)

```json
[
  {
    "id": "PR-COM-NEW-1",
    "equipmentId": "EQ-COM-0056",
    "itemAsListed": "Newco flash powder (and colours), per ounce",
    "amount": 0.5,
    "currency": "USD",
    "unit": "ounce",
    "priceType": "consumable",
    "date": "1925",
    "place": "San Francisco",
    "seller": "Hirsch & Kaye",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-COM-NEW-3",
    "locator": "flash-powder listing",
    "notes": "OCR text only. West Coast comparator; no Chicago 1927 price found."
  }
]
```

#### availabilityObservations (1)

```json
[
  {
    "id": "AV-COM-NEW-1",
    "equipmentId": "EQ-COM-0091",
    "region": "Chicago (neighbourhood picture houses)",
    "date": "1927-05",
    "classification": "uncommon",
    "practicalAccess": "open",
    "basis": "Variety reports Vitaphone at the Capitol (south side) from about February 1927 and at the North Center, and a Vitaphone premiere at the Granada (north side) in April 1927.",
    "confidence": "directly-documented",
    "sourceIds": [
      "SRC-COM-NEW-1",
      "SRC-COM-NEW-2"
    ],
    "notes": "A handful of named houses by spring 1927; The Jazz Singer reached Chicago in January 1928 (search snippets, not proposed as a source). Loop houses not established."
  }
]
```

### occupational-equipment.json

#### sources (1)

```json
[
  {
    "id": "SRC-OCC-NEW-1",
    "authorOrInstitution": "Musical America Co.",
    "title": "Musical America, 13 August 1927 (vol. 46, no. 17)",
    "publicationDate": "1927-08-13",
    "sourceType": "primary-periodical",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_musical-america_1927-08-13_46_17",
    "locator": "Chicago Symphony wage dispute (OCR text)",
    "geography": "Chicago",
    "summary": "The Chicago Symphony Orchestra's 1926-27 minimum was $80 a week; the Chicago Federation of Musicians (Petrillo) sought $10 more; a plan put forward by Paul Ash stipulated a $90 scale.",
    "reliability": "National music weekly, Chicago report.",
    "limitations": "OCR text only; symphony scale, not theatre, dance or recording scales."
  }
]
```

#### priceObservations (1)

```json
[
  {
    "id": "PR-OCC-NEW-1",
    "equipmentId": "EQ-OCC-0041",
    "itemAsListed": "Chicago Symphony Orchestra minimum weekly wage, 1926-27 season",
    "amount": 80.0,
    "currency": "USD",
    "unit": "week",
    "priceType": "wage",
    "date": "1927-08-13",
    "place": "Chicago",
    "seller": "Orchestral Association (employer)",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-OCC-NEW-1",
    "locator": "Chicago Symphony wage report",
    "notes": "OCR text only. The union sought $90. About 3.3 times the NICB unskilled male weekly wage ($24.13)."
  }
]
```

### domestic-and-institutional.json

#### sources (1)

```json
[
  {
    "id": "SRC-DOM-NEW-1",
    "authorOrInstitution": "Condé Nast Publications (magazine); Steinway & Sons (advertisement)",
    "title": "Vanity Fair, January 1927 (vol. 27, no. 5), Steinway advertisement",
    "publicationDate": "1927-01",
    "sourceType": "primary-advertisement",
    "accessLevel": "pages-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_vanity-fair_1927-01_27_5",
    "locator": "Steinway advertisement, archive.org image n126",
    "geography": "United States (national; Steinway Hall, New York)",
    "summary": "'Prices: $875 and up, Plus transportation'. A Steinway dealer in every community sells 'with a small cash deposit, and the balance will be extended over a period of two years. Used pianos accepted in partial exchange.'",
    "reliability": "Maker's own advertisement, read from the page image.",
    "limitations": "National price floor; model not stated; Chicago dealer not named."
  }
]
```

#### priceObservations (1)

```json
[
  {
    "id": "PR-DOM-NEW-1",
    "equipmentId": "EQ-DOM-0058",
    "itemAsListed": "Steinway pianos, 'Prices: $875 and up, plus transportation'",
    "amount": 875.0,
    "currency": "USD",
    "unit": "piano",
    "priceType": "retail",
    "date": "1927-01",
    "place": "United States (Steinway dealers; Steinway Hall, New York)",
    "seller": "Steinway & Sons",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-DOM-NEW-1",
    "locator": "image n126",
    "notes": "Read from the page image (EQT-095). Lowest Steinway (model not stated); small cash deposit and two years to pay. Labour time: about 1,790 hours (36 weeks) at 49 cents; 28 weeks at the Illinois male factory average."
  }
]
```

### transportation.json

#### sources (2)

```json
[
  {
    "id": "SRC-TRN-NEW-1",
    "authorOrInstitution": "Wallace Publishing Co.",
    "title": "Wallaces Farmer, 7 November 1924 (vol. 49, no. 45)",
    "publicationDate": "1924-11-07",
    "sourceType": "primary-periodical",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_wallaces-farmer_1924-11-07_49_45",
    "locator": "Lincoln Highway item (OCR text)",
    "geography": "Illinois",
    "summary": "The Lincoln Highway entered Illinois at Fulton from Clinton, Iowa, and crossed the state to Chicago Heights.",
    "reliability": "Farm weekly; route description.",
    "limitations": "OCR text only; 1924."
  },
  {
    "id": "SRC-TRN-NEW-2",
    "authorOrInstitution": "Public Works Journal Corp.",
    "title": "Public Works, April 1927 (vol. 58, no. 4)",
    "publicationDate": "1927-04",
    "sourceType": "primary-trade-journal",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_public-works_1927-04_58_4",
    "locator": "item on the Ideal Section lighting (OCR text)",
    "geography": "Lake County, Indiana (Dyer)",
    "summary": "The lighted 1.5-mile 'Ideal Section' of the Lincoln Highway at Dyer, Lake County, Indiana: the Lincoln Highway Association stopped maintaining the lighting in September 1926 and the town of Dyer took it over; it had cost $132.80 a month.",
    "reliability": "Municipal engineering journal.",
    "limitations": "OCR text only."
  }
]
```

### historical-economics.json

#### sources (1)

```json
[
  {
    "id": "SRC-ECO-NEW-1",
    "authorOrInstitution": "Chicago Tribune Company",
    "title": "Chicago Sunday Tribune, 20 November 1927 (vol. 86, no. 47), Wieboldt advertisement",
    "publicationDate": "1927-11-20",
    "sourceType": "primary-advertisement",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/per_chicago-daily-tribune_1927-11-20_86_47",
    "locator": "Wieboldt's advertisement, archive.org leaf n87 (OCR text)",
    "geography": "Chicago (Wieboldt's three stores)",
    "summary": "Wieboldt's announces a Deposit Charge Account from the next day at its three stores (Cash and Carry Basements excepted): a deposit at purchase, further deposits weekly or within 'liberal time limits', with a Wieboldt Plan Book identifying the customer.",
    "reliability": "Chicago store's own advertisement.",
    "limitations": "OCR text only; page image not checked; terms beyond those quoted not read."
  }
]
```

#### availabilityObservations (1)

```json
[
  {
    "id": "AV-ECO-NEW-1",
    "equipmentId": "EQ-ECO-0002",
    "region": "Chicago (Wieboldt's department stores)",
    "date": "1927-11-21",
    "classification": "common",
    "practicalAccess": "open",
    "basis": "Wieboldt's Deposit Charge Account, opened 21 November 1927 at its three stores; Steinway sold pianos nationally on a small deposit with two years to pay (January 1927).",
    "confidence": "strongly-inferred",
    "sourceIds": [
      "SRC-ECO-NEW-1",
      "SRC-DOM-NEW-1"
    ],
    "notes": "The Wieboldt plan is a deposit-and-weekly-payment charge account, related to but not the same as an instalment contract; classification `common` rests on the scale of the stores, not on counts of accounts."
  }
]
```

### clothing.json

#### priceObservations (1)

```json
[
  {
    "id": "PR-CLO-NEW-1",
    "equipmentId": "EQ-CLO-0023",
    "itemAsListed": "'Headquarters for Housewear': apron and house dresses, 36F335 chambray reversible apron dress 94 cents to 36F73 embroidered broadcloth apron frock $1.88",
    "amount": 0.94,
    "amountHigh": 1.88,
    "currency": "USD",
    "unit": "dress",
    "priceType": "mail-order",
    "date": "1927",
    "place": "United States, national mail order (Ward, Baltimore house edition)",
    "seller": "Montgomery Ward & Co.",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-CLO-001",
    "locator": "p. 54 (leaf n57)",
    "notes": "Read from the page image (EQT-095). Same page: 36F245 gingham 'Neighborhood Frock' $1.48, 36F17 broadcloth $1.39, 36F235 print $1.64, 36F239 rayon gingham $1.69, 36F91 white Indian Head $1.59 (PR-CLO-0069). Postage extra. Labour time: about 2 to 4 hours at 49 cents."
  }
]
```

## Edits to existing records

Old values are as in the registry on 2026-12-06; `append` adds one item to a list field. Full values are in the JSON after the table.

| Record | File | Field | New value (abridged) | Reason |
|---|---|---|---|---|
| PR-EDG-0041 | edged-weapons.json | notes | Wholesale per dozen ($1.75 a knife). Checked against the page image (EQT-095; p. 371 = archive.org image n12): RS 3333 Official Boy Scout and RS S4233 Junior bo... | UQ-015/UQ-048 image check. |
| PR-EDG-0042 | edged-weapons.json | notes | Wholesale per dozen. Checked against the page image (EQT-095; image n12): R1123 $30.00, R1306 $40.50. | UQ-015 image check. |
| PR-EDG-0043 | edged-weapons.json | notes | Postpaid. Checked against the page image (EQT-095; Boys' Life March 1928 p. 48 = image n47). | UQ-015/UQ-048 image check. |
| PR-EDG-0043 | edged-weapons.json | locator | p. 48 (archive.org image n47), Remington advertisement | Page number read from the image. |
| PR-CLO-0020 | clothing.json | notes | Checked against the page image (EQT-095): Genuine Panama 539F740 $4.95. Postage extra. | UQ-015 image check. |
| PR-CLO-0020 | clothing.json | locator | leaf n208 (printed page about 207; number partly cut off in the scan) | Page number from the image. |
| PR-CLO-0069 | clothing.json | notes | Price stated in running copy ('at $1.59') and in the price box (36F91). Checked against the page image (EQT-095; p. 54 = leaf n57). Postage extra. | UQ-015 image check. |
| PR-CLO-0069 | clothing.json | locator | p. 54 (leaf n57) | Printed page read from the image. |
| EQ-PER-0041 | personal-possessions.json | description | Wooden walking sticks and canes, carried for support and as a dress accessory. Sears sold a polished hickory 'Extra Stout Cane', 'ideal for hiking or for the la... | UQ-130 answered. |
| EQ-PER-0041 | personal-possessions.json | availability | {"classification": "commercially-available", "existedIn1927": "yes", "chicagoAvailability": "documented", "geographicNotes": "Chicago Loop men's outfitters (Fin... | UQ-130 answered. |
| EQ-PER-0041 | personal-possessions.json | confidence | directly-documented | Two page-image prices, one Chicago-specific. |
| EQ-PER-0041 | personal-possessions.json | citations | [{"sourceId": "SRC-PER-002", "locator": "p. 2 (image n5)", "supports": "Hickory cane 18F27, $1.19; hiking, support and dress wear."}, {"sourceId": "SRC-PER-NEW-... | UQ-130 answered. |
| EQ-PER-0041 | personal-possessions.json | unresolvedQuestions | ["How widely young men carried canes as fashion in 1927 Chicago is not measured; a Tribune advertisement of 16 February 1927 (OCR only) reports canes and walkin... | Remaining gap. |
| EQ-PER-0022 | personal-possessions.json | citations | [{"sourceId": "SRC-PER-001", "locator": "p. 275", "supports": "Locktite pouch, materials and prices."}, {"sourceId": "SRC-PER-003", "locator": "p. 513", "suppor... | UQ-131 answered. |
| EQ-PER-0022 | personal-possessions.json | unresolvedQuestions | [] | UQ-131 answered: the Locktite fastener was the Hookless Fastener Co.'s slide fastener (period term 'hookless fastener'; 'zipper' was then a B. F. Goodrich boot name). |
| EQ-PER-0018 | personal-possessions.json | misconceptions | append: Not every 1927 luminous dial was radium paint: the Monthly Labor Review (April 1926) reports that the maker of a large share of U.S. luminous composition used m... | UQ-137 answered. |
| EQ-EXP-0079 | survival-and-expedition.json | description | Tubular tin lantern with a glass globe burning kerosene on a flat wick, the ordinary farm, camp and railway-yard lantern of 1927. Ward's Spring 1927 catalogue o... | UQ-067: page image read. |
| EQ-EXP-0079 | survival-and-expedition.json | unresolvedQuestions | ["A Chicago retail price (hardware store) for 1927."] | Price question answered from the page image. |
| EQ-EXP-0030 | survival-and-expedition.json | introduction | {"date": "1923", "circa": true, "note": "Gasoline camp stoves were sold through the 1910s. Coleman Instant-Lite camp stoves (Nos. 2E, 9E, 10) were advertised by... | UQ-063 answered for 'by 1923'; first-year claim not tested further. |
| EQ-CER-0049 | occult-and-ceremonial.json | unresolvedQuestions | ["Its 1927 price: $3.50 in 1916-17 (SRC-CER-NEW-2) and $3.50 'with cards' in 1938-42 (SRC-CER-NEW-3); 1927 not read, and when cards were first included is not e... | UQ-150 partly answered. |
| EQ-CER-0052 | occult-and-ceremonial.json | unresolvedQuestions | ["Fees for AMORC's introductory lessons separate from dues (the order said dues 'do not pay for the teachings'); Chicago lodge dues."] | UQ-234 answered for national dues ($2.00 a month, PR-CER-NEW-3). |
| EQ-COM-0091 | communications.json | availability | {"classification": "uncommon", "existedIn1927": "yes", "chicagoAvailability": "documented", "basis": "National periodicals (SRC-COM-012, SRC-TRN-039); Variety n... | UQ-220 partly answered. |
| EQ-COM-0091 | communications.json | unresolvedQuestions | ["Which Loop theatres were wired in 1927; sound-on-film (Movietone) houses in Chicago in 1927."] | UQ-220 partly answered. |
| SRC-DOM-029 | domestic-and-institutional.json | accessLevel | pages-read | UQ-171: page images of pp. 112-115 read (EQT-095). |
| SRC-DOM-029 | domestic-and-institutional.json | locator | pp. 112-113 (plumbing systems), 114-115 (heating plants), page images read (low resolution, watermarked); price sheets pp. 138-139 not read | UQ-171. |
| SRC-DOM-029 | domestic-and-institutional.json | summary | Sears house catalogue. Pp. 112-113 'Plumbing Systems Furnished with Modern Homes': Ambassador bathroom outfit (Specification No. 10: built-in tub, pedestal lava... | UQ-171 answered. |
| EQ-TRN-0079 | transportation.json | citations | append: {"sourceId": "SRC-TRN-NEW-1", "locator": "Lincoln Highway item", "supports": "Route across Illinois from Fulton (Clinton, Iowa) to Chicago Heights (1924)."} | UQ-249 partly answered. |
| EQ-TRN-0079 | transportation.json | citations | append: {"sourceId": "SRC-TRN-NEW-2", "locator": "Ideal Section item", "supports": "Lighted Ideal Section at Dyer, Indiana; lighting handed to the town of Dyer in Septe... | UQ-249 partly answered. |
| EQ-PER-0018 | personal-possessions.json | citations | append: {"sourceId": "SRC-PER-NEW-5", "locator": "luminous-dial article", "supports": "Luminous compound: radium at one major maker, mesothorium principally at the othe... | UQ-137 answered. |

```json
[
  {
    "file": "edged-weapons.json",
    "kind": "priceObservations",
    "id": "PR-EDG-0041",
    "field": "notes",
    "new": "Wholesale per dozen ($1.75 a knife). Checked against the page image (EQT-095; p. 371 = archive.org image n12): RS 3333 Official Boy Scout and RS S4233 Junior both $21.00 a dozen.",
    "reason": "UQ-015/UQ-048 image check."
  },
  {
    "file": "edged-weapons.json",
    "kind": "priceObservations",
    "id": "PR-EDG-0042",
    "field": "notes",
    "new": "Wholesale per dozen. Checked against the page image (EQT-095; image n12): R1123 $30.00, R1306 $40.50.",
    "reason": "UQ-015 image check."
  },
  {
    "file": "edged-weapons.json",
    "kind": "priceObservations",
    "id": "PR-EDG-0043",
    "field": "notes",
    "new": "Postpaid. Checked against the page image (EQT-095; Boys' Life March 1928 p. 48 = image n47).",
    "reason": "UQ-015/UQ-048 image check."
  },
  {
    "file": "edged-weapons.json",
    "kind": "priceObservations",
    "id": "PR-EDG-0043",
    "field": "locator",
    "new": "p. 48 (archive.org image n47), Remington advertisement",
    "reason": "Page number read from the image."
  },
  {
    "file": "clothing.json",
    "kind": "priceObservations",
    "id": "PR-CLO-0020",
    "field": "notes",
    "new": "Checked against the page image (EQT-095): Genuine Panama 539F740 $4.95. Postage extra.",
    "reason": "UQ-015 image check."
  },
  {
    "file": "clothing.json",
    "kind": "priceObservations",
    "id": "PR-CLO-0020",
    "field": "locator",
    "new": "leaf n208 (printed page about 207; number partly cut off in the scan)",
    "reason": "Page number from the image."
  },
  {
    "file": "clothing.json",
    "kind": "priceObservations",
    "id": "PR-CLO-0069",
    "field": "notes",
    "new": "Price stated in running copy ('at $1.59') and in the price box (36F91). Checked against the page image (EQT-095; p. 54 = leaf n57). Postage extra.",
    "reason": "UQ-015 image check."
  },
  {
    "file": "clothing.json",
    "kind": "priceObservations",
    "id": "PR-CLO-0069",
    "field": "locator",
    "new": "p. 54 (leaf n57)",
    "reason": "Printed page read from the image."
  },
  {
    "file": "personal-possessions.json",
    "kind": "equipment",
    "id": "EQ-PER-0041",
    "field": "description",
    "new": "Wooden walking sticks and canes, carried for support and as a dress accessory. Sears sold a polished hickory 'Extra Stout Cane', 'ideal for hiking or for the lame; also suitable for dress wear', at $1.19 in 1926-27; the Finchley men's shop in the Chicago Loop advertised walking sticks at '$5 and more' for Christmas 1927. Sword canes belong to edged-weapons and mobility aids to medical-and-scientific.",
    "reason": "UQ-130 answered."
  },
  {
    "file": "personal-possessions.json",
    "kind": "equipment",
    "id": "EQ-PER-0041",
    "field": "availability",
    "new": {
      "classification": "commercially-available",
      "existedIn1927": "yes",
      "chicagoAvailability": "documented",
      "geographicNotes": "Chicago Loop men's outfitters (Finchley, Jackson Boulevard) and national mail order.",
      "basis": "Chicago Daily Tribune advertisement of 15 December 1927 (SRC-PER-NEW-3) and Sears 1926-27 (SRC-PER-002), both read from page images. Shows supply, not how many carried one."
    },
    "reason": "UQ-130 answered."
  },
  {
    "file": "personal-possessions.json",
    "kind": "equipment",
    "id": "EQ-PER-0041",
    "field": "confidence",
    "new": "directly-documented",
    "reason": "Two page-image prices, one Chicago-specific."
  },
  {
    "file": "personal-possessions.json",
    "kind": "equipment",
    "id": "EQ-PER-0041",
    "field": "citations",
    "new": [
      {
        "sourceId": "SRC-PER-002",
        "locator": "p. 2 (image n5)",
        "supports": "Hickory cane 18F27, $1.19; hiking, support and dress wear."
      },
      {
        "sourceId": "SRC-PER-NEW-3",
        "locator": "p. 7 (image n6)",
        "supports": "Walking sticks, $5 and more, Chicago, December 1927."
      }
    ],
    "reason": "UQ-130 answered."
  },
  {
    "file": "personal-possessions.json",
    "kind": "equipment",
    "id": "EQ-PER-0041",
    "field": "unresolvedQuestions",
    "new": [
      "How widely young men carried canes as fashion in 1927 Chicago is not measured; a Tribune advertisement of 16 February 1927 (OCR only) reports canes and walking sticks popular in women's resort fashion."
    ],
    "reason": "Remaining gap."
  },
  {
    "file": "personal-possessions.json",
    "kind": "equipment",
    "id": "EQ-PER-0022",
    "field": "citations",
    "new": [
      {
        "sourceId": "SRC-PER-001",
        "locator": "p. 275",
        "supports": "Locktite pouch, materials and prices."
      },
      {
        "sourceId": "SRC-PER-003",
        "locator": "p. 513",
        "supports": "Locktite fastener, drawstring and silk pouches, prices."
      },
      {
        "sourceId": "SRC-PER-NEW-1",
        "locator": "Hookless Fastener item",
        "supports": "The Locktite pouch used the Hookless Fastener Co.'s slide fastener."
      },
      {
        "sourceId": "SRC-PER-NEW-2",
        "locator": "Locktite advertisement",
        "supports": "'Locktite Tobacco Pouch with the Hookless Fasteners ... $1 and up'."
      }
    ],
    "reason": "UQ-131 answered."
  },
  {
    "file": "personal-possessions.json",
    "kind": "equipment",
    "id": "EQ-PER-0022",
    "field": "unresolvedQuestions",
    "new": [],
    "reason": "UQ-131 answered: the Locktite fastener was the Hookless Fastener Co.'s slide fastener (period term 'hookless fastener'; 'zipper' was then a B. F. Goodrich boot name)."
  },
  {
    "file": "personal-possessions.json",
    "kind": "equipment",
    "id": "EQ-PER-0018",
    "field": "misconceptions",
    "append": "Not every 1927 luminous dial was radium paint: the Monthly Labor Review (April 1926) reports that the maker of a large share of U.S. luminous composition used mesothorium principally (SRC-PER-NEW-5).",
    "reason": "UQ-137 answered."
  },
  {
    "file": "survival-and-expedition.json",
    "kind": "equipment",
    "id": "EQ-EXP-0079",
    "field": "description",
    "new": "Tubular tin lantern with a glass globe burning kerosene on a flat wick, the ordinary farm, camp and railway-yard lantern of 1927. Ward's Spring 1927 catalogue offered a large cold-blast model burning about 35 hours on a filling at $1.35 and a 48-hour, 2 1/2-pint model at $1.75, with junior, ruby and windproof driving lanterns from 85 cents to $1.65. Cheaper and simpler than the pressure gasoline lantern (EQ-EXP-0039).",
    "reason": "UQ-067: page image read."
  },
  {
    "file": "survival-and-expedition.json",
    "kind": "equipment",
    "id": "EQ-EXP-0079",
    "field": "unresolvedQuestions",
    "new": [
      "A Chicago retail price (hardware store) for 1927."
    ],
    "reason": "Price question answered from the page image."
  },
  {
    "file": "survival-and-expedition.json",
    "kind": "equipment",
    "id": "EQ-EXP-0030",
    "field": "introduction",
    "new": {
      "date": "1923",
      "circa": true,
      "note": "Gasoline camp stoves were sold through the 1910s. Coleman Instant-Lite camp stoves (Nos. 2E, 9E, 10) were advertised by Coleman's Los Angeles branch in a guide dated 1923 by its item record (SRC-EXP-NEW-1)."
    },
    "reason": "UQ-063 answered for 'by 1923'; first-year claim not tested further."
  },
  {
    "file": "occult-and-ceremonial.json",
    "kind": "equipment",
    "id": "EQ-CER-0049",
    "field": "unresolvedQuestions",
    "new": [
      "Its 1927 price: $3.50 in 1916-17 (SRC-CER-NEW-2) and $3.50 'with cards' in 1938-42 (SRC-CER-NEW-3); 1927 not read, and when cards were first included is not established."
    ],
    "reason": "UQ-150 partly answered."
  },
  {
    "file": "occult-and-ceremonial.json",
    "kind": "equipment",
    "id": "EQ-CER-0052",
    "field": "unresolvedQuestions",
    "new": [
      "Fees for AMORC's introductory lessons separate from dues (the order said dues 'do not pay for the teachings'); Chicago lodge dues."
    ],
    "reason": "UQ-234 answered for national dues ($2.00 a month, PR-CER-NEW-3)."
  },
  {
    "file": "communications.json",
    "kind": "equipment",
    "id": "EQ-COM-0091",
    "field": "availability",
    "new": {
      "classification": "uncommon",
      "existedIn1927": "yes",
      "chicagoAvailability": "documented",
      "basis": "National periodicals (SRC-COM-012, SRC-TRN-039); Variety names Chicago houses with Vitaphone in 1927: Capitol and North Center (March), Granada (April) (SRC-COM-NEW-1, SRC-COM-NEW-2)."
    },
    "reason": "UQ-220 partly answered."
  },
  {
    "file": "communications.json",
    "kind": "equipment",
    "id": "EQ-COM-0091",
    "field": "unresolvedQuestions",
    "new": [
      "Which Loop theatres were wired in 1927; sound-on-film (Movietone) houses in Chicago in 1927."
    ],
    "reason": "UQ-220 partly answered."
  },
  {
    "file": "domestic-and-institutional.json",
    "kind": "sources",
    "id": "SRC-DOM-029",
    "field": "accessLevel",
    "new": "pages-read",
    "reason": "UQ-171: page images of pp. 112-115 read (EQT-095)."
  },
  {
    "file": "domestic-and-institutional.json",
    "kind": "sources",
    "id": "SRC-DOM-029",
    "field": "locator",
    "new": "pp. 112-113 (plumbing systems), 114-115 (heating plants), page images read (low resolution, watermarked); price sheets pp. 138-139 not read",
    "reason": "UQ-171."
  },
  {
    "file": "domestic-and-institutional.json",
    "kind": "sources",
    "id": "SRC-DOM-029",
    "field": "summary",
    "new": "Sears house catalogue. Pp. 112-113 'Plumbing Systems Furnished with Modern Homes': Ambassador bathroom outfit (Specification No. 10: built-in tub, pedestal lavatory, Hiawatha one-piece deep-apron sink), De Luxe (No. 11), Fairview (No. 12: cast-iron roll-rim tub on legs, wall lavatory, Delaware roll-rim sink); galvanized range boiler and cast-iron soil pipe; bathroom trimmings not included. Pp. 114-115: Hercules hot-water and steam heating plants (boiler, radiators, pipe, valves, plans; special estimate). No prices on these pages.",
    "reason": "UQ-171 answered."
  },
  {
    "file": "transportation.json",
    "kind": "equipment",
    "id": "EQ-TRN-0079",
    "field": "citations",
    "append": {
      "sourceId": "SRC-TRN-NEW-1",
      "locator": "Lincoln Highway item",
      "supports": "Route across Illinois from Fulton (Clinton, Iowa) to Chicago Heights (1924)."
    },
    "reason": "UQ-249 partly answered."
  },
  {
    "file": "transportation.json",
    "kind": "equipment",
    "id": "EQ-TRN-0079",
    "field": "citations",
    "append": {
      "sourceId": "SRC-TRN-NEW-2",
      "locator": "Ideal Section item",
      "supports": "Lighted Ideal Section at Dyer, Indiana; lighting handed to the town of Dyer in September 1926."
    },
    "reason": "UQ-249 partly answered."
  },
  {
    "file": "personal-possessions.json",
    "kind": "equipment",
    "id": "EQ-PER-0018",
    "field": "citations",
    "append": {
      "sourceId": "SRC-PER-NEW-5",
      "locator": "luminous-dial article",
      "supports": "Luminous compound: radium at one major maker, mesothorium principally at the other."
    },
    "reason": "UQ-137 answered."
  }
]
```

## Register updates (unresolved-questions.md)

Replacement text is for a new "Update (EQT-095)" line under each entry; earlier status lines stay as they are. Provisional IDs are the ones in this file.

| UQ ID | New status | Replacement text for the status/answer line |
|---|---|---|
| UQ-013 | narrowed | **Update (EQT-095):** narrowed. Full-text searches of 1926-28 periodicals ("union card" + Chicago + musicians, 385 hits; "paid-up card" + musicians, 75 hits) gave no description of a Chicago union or lodge card; "paid-up card" hits are San Francisco *Labor Clarion* items. EQ-PER-0046 stays `unverified`. Best route: Chicago Federation of Musicians / Local 208 records (Chicago History Museum, Chicago Public Library Harsh collection) or a dated card in a museum collection. |
| UQ-015 | partly answered | **Update (EQT-095):** checked against page images: PR-EDG-0041 (RS 3333 $21.00/doz; junior RS S4233 also $21.00), PR-EDG-0042 (R1123 $30.00, R1306 $40.50), PR-EDG-0043 (Boys' Life March 1928 p. 48, $1.50 postpaid), PR-CLO-0020 (Panama 539F740 $4.95), PR-CLO-0069 (36F91 $1.59, p. 54); all correct. Ward Spring 1927 cold-blast lanterns read from the image (p. 360) and the Sears 1926-27 cane (p. 2). Still on the list: Ward 106 union suits, women's watches, Ward 105 mackinaws, MLR February 1927, Sears 157, Stoeger, the security, transportation and domestic Ward pages, *Defender* advertisements and the Benziger figures. |
| UQ-048 | answered | **Update (EQT-095):** answered. Both prices are read from page images and are for the same pattern, Remington RS 3333: $21.00 a dozen ($1.75 a knife) in the Albany jobber's 1927 catalogue and $1.50 postpaid from Remington in Boys' Life, March 1928. The jobber's figure is above the maker's retail price, so it is probably a list price subject to trade discount (inference; no discount note on the page). Boston jobbers quoted 'Scout Knives—Pocket, $14 per doz. net; Boy Scout, imported, $9.50' in April 1928 (Hardware Age, OCR). |
| UQ-049 | partly answered | **Update (EQT-095):** partly answered. Youth's Companion (November 1927, OCR) sold 'The New Fly Lock Pocket Knife' at $1.50 postpaid or as a subscription premium, for Boy Scouts, hunters, woodsmen and trappers; the Atlanta Constitution (23 December 1926) advertised 'Fly-lock knives to fasten on watch chain' at $3.50; Boston jobbers stocked an 'outdoor knife with fly lock' at $21 a dozen in 1928 (Hardware Age). So such knives were sold nationally by general retailers and premium offers. Open: the maker (a 2004 collectors' guide that may name it is on archive.org but loan-only) and the fall 1927 Ward catalogue. |
| UQ-050 | narrowed | **Update (EQT-095):** narrowed. Not in V.L.&A. 1926; Chicago Tribune full-text search 1925-28 ('machetes') gives 7 hits, all foreign news; other 1925-28 hits with 'Chicago' are Chicago-published fiction and travel about Central America. No retail listing found. Best route: Chicago hardware jobbers' catalogues (Hibbard, Spencer, Bartlett) or Collins & Co. export catalogues. |
| UQ-060 | answered | **Update (EQT-095):** answered. Spalding's fall/winter 1927 catalogue, 'Spalding Aviators' Equipment' (p. 80, dated 5 July 1927; page image checked), lists the Oxygen Helmet at $35.00 among soft leather flying helmets (beside the Radio Helmet $15 and Army and Navy helmets $7.50) and the Oxygen Mask at $35.00 among face masks; buyers are referred to Spalding's separate aviation catalogue. They were aviators' flying gear; that the users were high-altitude military and record flyers is inferred. |
| UQ-063 | answered | **Update (EQT-095):** answered for 'by 1923'. A Los Angeles motorists' guide dated 1923 by its item record (Hazard Super Service Station, *The High Sierra*) carries a Coleman Lamps and Stoves page (352 S. Los Angeles St.) offering the No. 2E Instant-Lite Camp Stove at $11.90 (stand $1.90), No. 9E $8.90 and No. 10 $5.95 (page images read). Whether 1923 was the first year is not tested further. |
| UQ-067 | partly answered | **Update (EQT-095):** lantern prices answered from the page image of Ward Spring 1927 p. 360: Cold Blast Lantern Large Size (35 hours) 86F2256 $1.35; 48-hour model 86F2254 $1.75; windproof driving lantern $1.65; junior 85 cents; ruby $1.00; safety gasoline lantern $5.50 ($6.79 with pump). Open: a Chicago store price; no Ward or Sears canteen was found, so the Boy Scouts' $2.75 remains the only canteen price. |
| UQ-068 | narrowed | **Update (EQT-095):** narrowed. V.L.&A. 1926 lists the Poirier pack sack but no pack basket; Carpenter, *Winter Camping* (1920), has gear 'stowed in pack baskets, pack sacks or pack bags' in eastern (Adirondack) practice; other 1920-30 hits are anthropological. No upper-Midwest evidence. Best route: Minnesota and Wisconsin outfitters' catalogues (Gokey, St. Paul; Duluth Tent & Awning). |
| UQ-074 | narrowed | **Update (EQT-095):** narrowed. V.L.&A. 1926 has only ice creepers and boots 'not intended for mountain climbing'; 1922-30 full-text hits for ice axes are the Alpine Journal and other foreign titles. No U.S. retail listing found. Best route: Abercrombie & Fitch and Sporting Goods Dealer 1920s issues; Sierra Club and Mountaineers bulletins (gear lists). |
| UQ-097 | narrowed | **Update (EQT-095):** narrowed. Comparator only: Hirsch & Kaye, San Francisco (*The Focus*, 1925), sold Newco flash powder at 50 cents an ounce. No Chicago 1927 price for flash powder, flash guns or photofinishing ('photofinishing' + 'per roll' 1926-28: 1 irrelevant hit). Best route: Burke & James (Chicago) catalogues; Chicago Tribune photofinishing advertisements by store name. |
| UQ-098 | narrowed | **Update (EQT-095):** narrowed. The Leitz advertisement in Photo-Era (April 1927, E. Leitz, New York) gives no price; a 1929 Leitz catalogue with price list exists on archive.org but was not read. 9.5 mm: a 1926 Pathex catalogue (Pathex Inc., New York) shows the format was sold in the U.S. (catalogue not read in depth). 16 mm film price not found (the 1927 Cine-Kodak booklet has no searchable text). |
| UQ-122 | narrowed | **Update (EQT-095):** narrowed. The Chicago & North Western's *Summer Tours Under Escort* (1927) gives only all-inclusive tour rates that vary by berth (e.g. 14-day Yellowstone tour $219.96 with one person in a double lower against $212.75 upper). No single-route berth tariff found; the $3.75 Chicago-Detroit figure stays an inference. Best route: the Official Guide of the Railways (1927) Pullman tables. |
| UQ-123 | still open | **Update (EQT-095):** still open for list prices. Searches tried, 1927: 'indian AND scout AND motorcycle AND price' (2,150 hits), 'excelsior AND henderson AND price' (2,347), '"indian scout" AND "$"' 1926-28 (860), 'schwinn AND bicycle' (43), 'harley-davidson AND "f.o.b."' (645); the top hits were unrelated (police, seed catalogues, a biography). Best route: Motorcycling and Bicycling or Motorcycle and Bicycle Illustrated trade weeklies, and Ward/Sears bicycle pages. |
| UQ-129 | narrowed | **Update (EQT-095):** narrowed. A New Yorker essay of 16 July 1927 is about hoarding safety-match books (search snippet only), and an Appleton (Wis.) Post-Crescent item of 14 July 1926 mentions a match-book cover, so printed matchbooks were familiar by 1926-27. No Chicago evidence on bar, hotel or diner give-aways. Best route: Diamond Match / Lion Match trade advertising in Printers' Ink 1926-28. |
| UQ-130 | answered | **Update (EQT-095):** answered. Sears 1926-27 (p. 2, page image): 'Extra Stout Cane of seasoned hickory ... ideal for hiking or for the lame; also suitable for dress wear', 18F27, 36 in., $1.19. Chicago: the Finchley Establishment, Jackson Boulevard east of State, advertised 'Walking sticks, $5 and more' (Chicago Daily Tribune, 15 December 1927, p. 7, page image). A Tribune advertisement of 16 February 1927 (OCR) reports canes and walking sticks popular in women's resort fashion. EQ-PER-0041 can move from `unverified` to `directly-documented`. |
| UQ-131 | answered | **Update (EQT-095):** answered: yes. Printers' Ink (15 April 1926) names the Hookless Fastener Co.'s fastener as 'the chief feature and talking point' of the Locktite pouch, and a 1926 Locktite advertisement reads 'Locktite Tobacco Pouch with the Hookless Fasteners ... $1 and up ... close tight with a Z-Z-Zip!' (both OCR). Closes the open note in ANA-001. |
| UQ-134 | partly answered | **Update (EQT-095):** partly answered (national). Kimura, *Variety Goods Business* (1926), gives the chains' fixed price lines as 5, 10 and 25 cents and says all variety chains except Woolworth had raised their original price limits. Chicago: a Woolworth store at 4449-51 S. Halsted is reported in the Tribune (December 1927). Open: a Chicago stock list (combs, handkerchiefs, compacts, harmonicas). |
| UQ-137 | answered | **Update (EQT-095):** answered: not necessarily radium. Monthly Labor Review (April 1926): of the two main U.S. makers of luminous composition, one used radium and the other, which made 'a large proportion of the luminous composition used in this country', used mesothorium principally. Watches were sold with and without luminous dials (Ingersoll 1927: Yankee $1.50, Yankee Radiolite $2.25; Wrist $3.50, Wrist Radiolite $4.00), and clocks with a 'radium dial' option (Hardware Age 1926). The seance-trade luminous paint (EQ-CER-0047) was sold in Chicago too (Felsman 1924, 50 cents); its composition is not stated. |
| UQ-149 | partly answered | **Update (EQT-095):** partly answered. The firm traded as 'De Laurence, Scott & Co.' in 1916-17 and as 'The de Laurence Company, Chicago' from 1918; 'DeLaurence co.' in the 1924 Catalog of Copyright Entries; and Hartmann's 1930 directory lists 'de Laurence Co., The, 179 N. Michigan Ave., Chicago' and L. W. de Laurence, author and publisher, at the same address. The 1927 address is strongly inferred to be 179 N. Michigan. No 1920s catalogue found. |
| UQ-150 | partly answered | **Update (EQT-095):** partly answered. De Laurence sold its *Illustrated Key to the Tarot* at $3.50 in 1916-17 (Publishers Weekly) and 'with cards' at $3.50 in 1938-42 (Cumulative Book Index); a secondary reference (Kaplan, snippet only) dates a 'de Laurence Tarot' deck to 1918. So de Laurence sold tarot cards from Chicago; the 1927 price of $3.50 is inferred. Open: sale of the London (Rider) deck in Chicago. |
| UQ-162 | narrowed | **Update (EQT-095):** narrowed. No full-text hit for a Volo board. The Northwestern Toy and Manufacturing Co. named by the tertiary source was at 545-547 Mississippi St., St. Paul, Minn., in 1920-21 (Toys and Novelties; Hardware Age), successor to Goldman-Lineham Mfg. Co., selling its own 'Snitch Baby, the New and Improved Ouija' at a dollar. The Chicago-from-1892 claim remains unverified. Best route: 1890s Chicago directories and patent records for Kennard. |
| UQ-171 | answered | **Update (EQT-095):** answered. Page images (low resolution) of pp. 112-113 'Plumbing Systems Furnished with Modern Homes' show three bathroom outfits: Ambassador (Specification No. 10: built-in tub, pedestal lavatory, Hiawatha one-piece deep-apron sink), De Luxe (No. 11) and Fairview (No. 12: cast-iron roll-rim tub on legs, wall lavatory, Delaware roll-rim sink), with galvanized range boiler and cast-iron soil pipe; bathroom trimmings not included. Pp. 114-115 offer Hercules hot-water and steam heating plants by special estimate. No prices on these pages (price sheets pp. 138-139 not read). Supports MIS-089. |
| UQ-180 | partly answered | **Update (EQT-095):** partly answered. Wieboldt's opened a Deposit Charge Account at its three Chicago stores on 21 November 1927 (Cash and Carry Basements excepted): a deposit at purchase, further deposits weekly or within 'liberal time limits', identified by a Wieboldt Plan Book (Tribune, 20 November 1927, OCR). Other Tribune advertisements of 1925 and 1927 (OCR, stores not identified) offer '5% discount on charge' accounts and free motor-truck delivery within 50 miles. Open: Marshall Field and Carson Pirie Scott terms. |
| UQ-203 | partly answered | **Update (EQT-095):** partly answered for one scale. Musical America (13 August 1927): the Chicago Symphony minimum in 1926-27 was $80 a week; the Federation under Petrillo sought $10 more, and a plan from Paul Ash stipulated $90. Theatre, dance-hall, cabaret and recording scales of Locals 10 and 208 not found (Variety, 30 November 1927, mentions the scale without figures). MIS-025 already has $87-$90 picture-house figures. |
| UQ-212 | still open | **Update (EQT-095):** no new evidence; Lyon & Healy instalment terms and who paid for uniforms not searched this round. Steinway's January 1927 terms (small deposit, two years to pay) show the instrument trade's instalment practice at the top end. |
| UQ-220 | partly answered | **Update (EQT-095):** partly answered. Variety (OCR) reports Vitaphone at the Capitol (south side, Cooney brothers, about 3,000 seats) from about February 1927 and at the North Center (north side) by March 1927, a Marks Bros. house adding it at Easter, and a 'Premiere Vitaphone' at the Granada (north side) in April 1927. The Film Daily (July-December 1928) lists many wired Chicago houses for 1928. Open: Loop houses in 1927 and sound-on-film installations. |
| UQ-221 | partly answered | **Update (EQT-095):** partly answered. Talking Machine World (1927, OCR): Victor's Chicago office at 952 N. Michigan Ave. from 29 January 1927 included 'the Chicago recording laboratory' (already in SRC-COM-041), and Columbia sent periodic 'recording expeditions' to Chicago that recorded Paul Ash, Ruth Etting and others. Open: musicians' pay and the locals' recording rules. |
| UQ-225 | still open | **Update (EQT-095):** still open. Tried '"soda fountain" AND chicago AND installed', 1926-28 (4,180 hits; top hits are Air Conditioning, Heating & Refrigeration News items on fountain refrigeration, no counts or installation prices). Best route: *The Soda Fountain* trade journal and Liquid Carbonic (Chicago) catalogues; Chicago Board of Health licence counts. |
| UQ-228 | narrowed | **Update (EQT-095):** narrowed. Not in Spalding 1927. A 'Blank Cartridge Pistol ... 50c' was a mail-order novelty in the American Legion Weekly (22 April 1921), and the Chicago novelty dealer Felsman listed stage pistols in 1924. No starter (track) pistol listing found ('starting pistol', 'starter's pistol' 1924-29: 55 and 146 hits, none a sale listing read). Best route: Spalding track-and-field catalogue; Stoeger 1925-27. |
| UQ-234 | answered | **Update (EQT-095):** answered for dues. The Mystic Triangle (May 1927): members of the National Lodge at headquarters 'pay their monthly dues of $2.00'; local lodge dues varied; no other assessments. October 1928: 'monthly dues, amounting to $24.00 a year'. The order said dues 'do not pay for the teachings'. $2.00 is about 4 hours' work at 49 cents. Commerce only; no claim of the teachings is endorsed. |
| UQ-249 | partly answered | **Update (EQT-095):** partly answered. Wallaces Farmer (7 November 1924): the Lincoln Highway entered Illinois at Fulton from Clinton, Iowa, and crossed to Chicago Heights, where a search snippet places St. James Hospital at its junction with Illinois route 22. Public Works (April 1927): the lighted 1.5-mile 'Ideal Section' at Dyer, Lake County, Indiana, passed from the Lincoln Highway Association to the town of Dyer in September 1926 (lighting had cost $132.80 a month). Open: the 1927 street route between Chicago Heights and the Loop, if any official one existed. |
| UQ-252 | narrowed | **Update (EQT-095):** narrowed. '"barber coats"' 1925-28 gave 3 hits, none a price. Ward 1927 sold a white Indian Head dress 'for business or professional duties' at $1.59 (women's). Best route: barber-supply catalogues (Koken, St. Louis; Chicago barber-supply houses) and druggists' trade journals. |
| UQ-253 | partly answered | **Update (EQT-095):** raccoon coats: Finchley, Chicago, advertised 'Raccoon and bearly greatcoats' in December 1927 (no price); a Chicago raccoon-coat price is already in PR-CLO-0105 ($195, August 1927). Finchley also sold cigarette lighters at $5 to $125 (lighter fluid and flints still not found). Other items on the list were not searched this round. |
| UQ-269 | narrowed | **Update (EQT-095):** narrowed. Benziger Brothers' Chicago store was at 205-207 W. Washington St. (American Ecclesiastical Review, April 1926). Its January 1927 advertisement prices a book about the breviary (*Autobiography of an Old Breviary*, $1.75), not a breviary. Search: 'breviary AND benziger', 1925-29 (443 hits). Best route: Benziger and Pustet catalogues; the *Catholic Directory* advertising pages. |
| UQ-283 | partly answered | **Update (EQT-095):** Steinway answered from the page image: Vanity Fair, January 1927 (image n126): 'Prices: $875 and up, Plus transportation', with a small cash deposit and the balance over two years through any Steinway dealer; used pianos accepted in exchange (the same floor appears in a New York concert programme of 14 December 1927, OCR). $875 is about 36 weeks of the NICB unskilled male wage. Open: Ampico and Duo-Art prices (searches 'ampico AND price' 1927, 1,106 hits; '"duo-art" AND "$"' 1926-28, 2,395 hits, no price read). |
