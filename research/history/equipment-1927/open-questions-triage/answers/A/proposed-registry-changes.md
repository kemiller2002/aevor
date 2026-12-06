# Package A: proposed registry changes (EQT-091)

Proposals only; the integrator assigns real IDs and edits `registry/records/*.json`. Provisional IDs: SRC-XXX-NEW-n, EQ-XXX-NEW-n, PR-XXX-NEW-n, AV-XXX-NEW-n, REL-XXX-NEW-n. Objects are grouped by the target workstream file of their ID prefix; price observations go to the file of their equipment record.

**Validation.** Each group below was wrapped in a complete workstream document and validated with `jsonschema` (Draft 2020-12) against `registry/equipment.schema.json`, with provisional IDs temporarily replaced by real-format IDs (SRC-XXX-9nn, EQ/PR/AV/REL-XXX-90nn). Result: 0 errors. Every referenced existing EQ ID was checked to exist, and no new source URL duplicates an existing source URL (three already-registered issues are cited by their existing IDs instead). Script: `/tmp/claude-0/s/441526763285/scratchpad/EQT-091/proposals.py`.

```
files: ['clothing', 'communications', 'domestic-and-institutional', 'survival-and-expedition', 'personal-possessions', 'transportation']
counts: {"clothing": {"sources": 9, "equipment": 0, "priceObservations": 9, "availabilityObservations": 1, "relationships": 0, "characterProfiles": 0}, "communications": {"sources": 1, "equipment": 0, "priceObservations": 1, "availabilityObservations": 1, "relationships": 0, "characterProfiles": 0}, "domestic-and-institutional": {"sources": 6, "equipment": 1, "priceObservations": 13, "availabilityObservations": 2, "relationships": 1, "characterProfiles": 0}, "survival-and-expedition": {"sources": 0, "equipment": 0, "priceObservations": 4, "availabilityObservations": 0, "relationships": 0, "characterProfiles": 0}, "personal-possessions": {"sources": 2, "equipment": 0, "priceObservations": 5, "availabilityObservations": 2, "relationships": 0, "characterProfiles": 0}, "transportation": {"sources": 5, "equipment": 0, "priceObservations": 7, "availabilityObservations": 0, "relationships": 1, "characterProfiles": 0}}
errors: 0
```

| Target file | Sources | Equipment | Prices | Availability | Relationships |
|---|---|---|---|---|---|
| clothing.json | 9 | 0 | 9 | 1 | 0 |
| communications.json | 1 | 0 | 1 | 1 | 0 |
| domestic-and-institutional.json | 6 | 1 | 13 | 2 | 1 |
| survival-and-expedition.json | 0 | 0 | 4 | 0 | 0 |
| personal-possessions.json | 2 | 0 | 5 | 2 | 0 |
| transportation.json | 5 | 0 | 7 | 0 | 1 |

Labour-time notes in price observations use NICB unskilled male pay ($24.13 a week, 49c an hour) and, for large sums, the Illinois male factory average ($31.12).

## New objects

### Target: registry/records/clothing.json

```json
{
  "sources": [
    {
      "id": "SRC-CLO-NEW-1",
      "authorOrInstitution": "Chicago Tribune Company",
      "title": "Chicago Daily Tribune, 1927-07-14 (advertisements)",
      "publicationDate": "1927-07-14",
      "sourceType": "primary-advertisement",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/per_chicago-daily-tribune_1927-07-14_86_167",
      "locator": "page n17",
      "geography": "Chicago",
      "summary": "Barney's Army Store, 25 W. Van Buren: vacation bargains - 7 x 7 ft auto tent $7.45, khaki folding cots $2.95, field glasses $5.75, 16-in. high-top boots $4.95, two-burner gasoline camp stoves $3.45, grey wool blankets $3.95, camp stools 49c.",
      "reliability": "Advertisers' own copy (or the paper's news report) in Chicago's leading daily; prices are asking prices on the stated date.",
      "limitations": "Read from the archive.org page image (IIIF crop) of the cited page; one issue only, so prices are a single dated observation."
    },
    {
      "id": "SRC-CLO-NEW-2",
      "authorOrInstitution": "Chicago Tribune Company",
      "title": "Chicago Daily Tribune, 1927-11-03 (advertisements)",
      "publicationDate": "1927-11-03",
      "sourceType": "primary-advertisement",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/per_chicago-daily-tribune_1927-11-03_86_263",
      "locator": "page n5",
      "geography": "Chicago",
      "summary": "Barney's Army Store, 25 W. Van Buren: hi-top boots $5.95 (\"$9\"), all-leather coats $7.95 (\"$20\"), women's plaid slickers $1.00.",
      "reliability": "Advertisers' own copy (or the paper's news report) in Chicago's leading daily; prices are asking prices on the stated date.",
      "limitations": "Read from the archive.org page image (IIIF crop) of the cited page; one issue only, so prices are a single dated observation."
    },
    {
      "id": "SRC-CLO-NEW-3",
      "authorOrInstitution": "Chicago Tribune Company",
      "title": "Chicago Daily Tribune, 1927-03-15 (advertisements)",
      "publicationDate": "1927-03-15",
      "sourceType": "primary-advertisement",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/per_chicago-daily-tribune_1927-03-15_86_63",
      "locator": "pages n2, n12",
      "geography": "Chicago",
      "summary": "Schulte optical stores (136 N. State, 16 S. Michigan, 17 W. Madison, 118 S. Dearborn): 'Colonial Glasses' $6, $9.50, $12.50; twenty styles $5 to $30; examination by registered optometrists without charge. Same issue p. n12: Hardinge fuel oil burner installed with 1,000-gallon tank for $1,000 on terms; others from $761.",
      "reliability": "Advertisers' own copy (or the paper's news report) in Chicago's leading daily; prices are asking prices on the stated date.",
      "limitations": "Read from the archive.org page image (IIIF crop) of the cited page; one issue only, so prices are a single dated observation."
    },
    {
      "id": "SRC-CLO-NEW-4",
      "authorOrInstitution": "Chicago Tribune Company",
      "title": "Chicago Sunday Tribune, 1927-05-15 (advertisements)",
      "publicationDate": "1927-05-15",
      "sourceType": "primary-advertisement",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/per_chicago-daily-tribune_1927-05-15_86_20",
      "locator": "pages n47, n80",
      "geography": "Chicago",
      "summary": "Chicago Sunday Tribune: The Fair optical department (seventh floor), double-sight spectacles $1.00, and men's broadcloth and madras shirts $1.45 (p. n47); Hillman's toric eyeglasses complete for $4 with free eye examination (p. n80).",
      "reliability": "Advertisers' own copy (or the paper's news report) in Chicago's leading daily; prices are asking prices on the stated date.",
      "limitations": "Read from the archive.org page image (IIIF crop) of the cited page; one issue only, so prices are a single dated observation."
    },
    {
      "id": "SRC-CLO-NEW-5",
      "authorOrInstitution": "Chicago Tribune Company",
      "title": "Chicago Daily Tribune, 1927-03-31 (advertisements)",
      "publicationDate": "1927-03-31",
      "sourceType": "primary-advertisement",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/per_chicago-daily-tribune_1927-03-31_86_77",
      "locator": "page n1",
      "geography": "Chicago",
      "summary": "The Davis Company Bargain Basement: oak-leather half soles with rubber heels, sewed or nailed, $1.00, done while you wait.",
      "reliability": "Advertisers' own copy (or the paper's news report) in Chicago's leading daily; prices are asking prices on the stated date.",
      "limitations": "Read from the archive.org page image (IIIF crop) of the cited page; one issue only, so prices are a single dated observation."
    },
    {
      "id": "SRC-CLO-NEW-6",
      "authorOrInstitution": "Chicago Tribune Company",
      "title": "Chicago Daily Tribune, 1927-06-27 (advertisements)",
      "publicationDate": "1927-06-27",
      "sourceType": "primary-advertisement",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/per_chicago-daily-tribune_1927-06-27_86_152",
      "locator": "page n14",
      "geography": "Chicago",
      "summary": "The Davis Store half-price sale of men's suits: regular $35 suits $17.50, $45 suits $22.50, $50 suits $25 (image); $60 and $65 grades at $30 and $32.50 (OCR).",
      "reliability": "Advertisers' own copy (or the paper's news report) in Chicago's leading daily; prices are asking prices on the stated date.",
      "limitations": "Read from the archive.org page image (IIIF crop) of the cited page; one issue only, so prices are a single dated observation."
    },
    {
      "id": "SRC-CLO-NEW-7",
      "authorOrInstitution": "Chicago Tribune Company",
      "title": "Chicago Daily Tribune, 1927-01-03 (advertisements)",
      "publicationDate": "1927-01-03",
      "sourceType": "primary-advertisement",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/per_chicago-daily-tribune_1927-01-03_86_2",
      "locator": "page n23",
      "geography": "Chicago",
      "summary": "Paullin's January clearance fur sale: blended Hudson's Bay sable coat $3,000 reduced to $1,875; natural mink coats $1,275 to $975 and $2,750 to $2,250; kolinsky, broadtail, Persian lamb and mole coats. Same page: Milgrim, 600 S. Michigan, dresses $35 formerly to $185.",
      "reliability": "Advertisers' own copy (or the paper's news report) in Chicago's leading daily; prices are asking prices on the stated date.",
      "limitations": "Read from the archive.org page image (IIIF crop) of the cited page; one issue only, so prices are a single dated observation."
    },
    {
      "id": "SRC-CLO-NEW-8",
      "authorOrInstitution": "Chicago Tribune Company",
      "title": "Chicago Daily Tribune, 1927-05-23 (advertisements)",
      "publicationDate": "1927-05-23",
      "sourceType": "primary-advertisement",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/per_chicago-daily-tribune_1927-05-23_86_122",
      "locator": "page n6",
      "geography": "Chicago",
      "summary": "Thomas E. McElroy Co., 17 N. State (Stevens Building): fur storage with free cleaning and glazing, bonded messenger, worldwide insurance; no rate stated.",
      "reliability": "Advertisers' own copy (or the paper's news report) in Chicago's leading daily; prices are asking prices on the stated date.",
      "limitations": "Read from the archive.org page image (IIIF crop) of the cited page; one issue only, so prices are a single dated observation."
    },
    {
      "id": "SRC-CLO-NEW-9",
      "authorOrInstitution": "Chicago Tribune Company",
      "title": "Chicago Daily Tribune, 1927-07-28 ('Show Prize Coat Bought by Mrs. Insull')",
      "publicationDate": "1927-07-28",
      "sourceType": "primary-newspaper",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/per_chicago-daily-tribune_1927-07-28_86_179",
      "locator": "page n20",
      "geography": "Chicago",
      "summary": "News item: the Russian sable coat shown at the annual fur show at the Chicago Theater was sold to Mrs. Samuel Insull; the $25,000 figure is from OCR of a line cut off in the image crop.",
      "reliability": "Advertisers' own copy (or the paper's news report) in Chicago's leading daily; prices are asking prices on the stated date.",
      "limitations": "Headline and text read from the page image except the price line, which is cut at the left margin of the crop and taken from OCR ('The $25,000 Russian sable coat')."
    }
  ],
  "priceObservations": [
    {
      "id": "PR-CLO-NEW-1",
      "equipmentId": "EQ-CLO-0011",
      "itemAsListed": "16-in. high-top boots",
      "amount": 4.95,
      "currency": "USD",
      "unit": "pair",
      "priceType": "retail",
      "date": "1927-07-14",
      "place": "Chicago",
      "seller": "Barney's Army Store, 25 W. Van Buren",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-CLO-NEW-1",
      "locator": "page n17",
      "notes": "Digits read from the page image. Labour time: 10 hours of NICB unskilled male pay (49 cents an hour)."
    },
    {
      "id": "PR-CLO-NEW-2",
      "equipmentId": "EQ-CLO-0011",
      "itemAsListed": "Hi-top boots for men and women, moccasin toe, brown leather ('$9' value)",
      "amount": 5.95,
      "currency": "USD",
      "unit": "pair",
      "priceType": "retail",
      "date": "1927-11-03",
      "place": "Chicago",
      "seller": "Barney's Army Store, 25 W. Van Buren",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-CLO-NEW-2",
      "locator": "page n5",
      "notes": "Digits read from the page image. Labour time: 12 hours of NICB unskilled male pay (49 cents an hour)."
    },
    {
      "id": "PR-CLO-NEW-3",
      "equipmentId": "EQ-CLO-0048",
      "itemAsListed": "Genuine oak leather half soles with durable rubber heels, sewed or nailed, while you wait",
      "amount": 1.0,
      "currency": "USD",
      "unit": "pair of shoes",
      "priceType": "repair",
      "date": "1927-03-31",
      "place": "Chicago",
      "seller": "The Davis Company, Bargain Basement",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-CLO-NEW-5",
      "locator": "page n1",
      "notes": "Digits read from the page image. Labour time: 2 hours of NICB unskilled male pay (49 cents an hour)."
    },
    {
      "id": "PR-CLO-NEW-4",
      "equipmentId": "EQ-CLO-0048",
      "itemAsListed": "'Hydro' wet wash, 25 lbs. (special Wednesday-Friday: 20 lbs. $1.50)",
      "amount": 1.95,
      "currency": "USD",
      "unit": "25-pound bundle",
      "priceType": "maintenance",
      "date": "1927-04-10",
      "place": "Chicago",
      "seller": "Alpha Wet Wash, 119-23 E. 69th St.",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-DOM-049",
      "locator": "page n114",
      "notes": "Wet wash: laundry washed and returned damp, unironed. Existing source SRC-DOM-049 (same issue); this page was read from its image in EQT-091. Digits read from the page image. Labour time: 4 hours of NICB unskilled male pay (49 cents an hour)."
    },
    {
      "id": "PR-CLO-NEW-5",
      "equipmentId": "EQ-CLO-0001",
      "itemAsListed": "Men's suits, half-price sale: regular $35 suits $17.50, regular $50 suits $25",
      "amount": 17.5,
      "currency": "USD",
      "unit": "suit",
      "priceType": "retail",
      "date": "1927-06-27",
      "place": "Chicago",
      "seller": "The Davis Store (second floor)",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-CLO-NEW-6",
      "locator": "page n14",
      "notes": "Sale prices; regular prices $35 to $50 (to $65 per OCR). Labour time of the regular $35 grade: 1.5 weeks of NICB pay. Digits read from the page image. Labour time: 36 hours of NICB unskilled male pay (49 cents an hour).",
      "amountHigh": 25.0
    },
    {
      "id": "PR-CLO-NEW-6",
      "equipmentId": "EQ-CLO-0004",
      "itemAsListed": "Men's broadcloth and madras shirts, 'very special'",
      "amount": 1.45,
      "currency": "USD",
      "unit": "shirt",
      "priceType": "retail",
      "date": "1927-05-15",
      "place": "Chicago",
      "seller": "The Fair",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-CLO-NEW-4",
      "locator": "page n47",
      "notes": "Digits read from the page image. Labour time: 3 hours of NICB unskilled male pay (49 cents an hour)."
    },
    {
      "id": "PR-CLO-NEW-7",
      "equipmentId": "EQ-CLO-0078",
      "itemAsListed": "Blended Hudson's Bay sable coat (former price $3,000)",
      "amount": 1875.0,
      "currency": "USD",
      "unit": "coat",
      "priceType": "retail",
      "date": "1927-01-03",
      "place": "Chicago",
      "seller": "Paullin's (direct importers and manufacturers)",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-CLO-NEW-7",
      "locator": "page n23",
      "notes": "January clearance price; OCR reads 1873.00, the image reads 1875.00. Former price $3,000 = 124 weeks of NICB pay. Digits read from the page image. Labour time: 77.7 weeks of NICB unskilled male pay ($24.13 a week; 60.3 weeks at the Illinois male factory average of $31.12)."
    },
    {
      "id": "PR-CLO-NEW-8",
      "equipmentId": "EQ-CLO-0078",
      "itemAsListed": "Natural mink coats (former prices $1,275 and $2,750)",
      "amount": 975.0,
      "currency": "USD",
      "unit": "coat",
      "priceType": "retail",
      "date": "1927-01-03",
      "place": "Chicago",
      "seller": "Paullin's",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-CLO-NEW-7",
      "locator": "page n23",
      "notes": "January clearance prices. Digits read from the page image. Labour time: 40.4 weeks of NICB unskilled male pay ($24.13 a week; 31.3 weeks at the Illinois male factory average of $31.12).",
      "amountHigh": 2250.0
    },
    {
      "id": "PR-CLO-NEW-9",
      "equipmentId": "EQ-CLO-0078",
      "itemAsListed": "Russian sable coat, prize coat of the annual fur show at the Chicago Theater, bought by Mrs. Samuel Insull",
      "amount": 25000.0,
      "currency": "USD",
      "unit": "coat",
      "priceType": "retail",
      "date": "1927-07-28",
      "place": "Chicago",
      "seller": null,
      "observationType": "documented",
      "confidence": "strongly-inferred",
      "sourceId": "SRC-CLO-NEW-9",
      "locator": "page n20",
      "notes": "News report of a sale. The $25,000 is from OCR; the line is cut off in the page-image crop. Labour time: 1036.1 weeks of NICB unskilled male pay ($24.13 a week; 803.3 weeks at the Illinois male factory average of $31.12)."
    }
  ],
  "availabilityObservations": [
    {
      "id": "AV-CLO-NEW-1",
      "equipmentId": "EQ-CLO-0078",
      "region": "Chicago",
      "date": "1927",
      "population": "the very rich",
      "classification": "rare",
      "basis": "Paullin's sold a blended Hudson's Bay sable coat ($1,875 on clearance) in January; a $25,000 Russian sable coat from the Chicago Theater fur show was sold to Mrs. Samuel Insull in July (SRC-CLO-NEW-7, SRC-CLO-NEW-9). No fur chinchilla coat found in 1927 Tribune full text.",
      "confidence": "directly-documented",
      "sourceIds": [
        "SRC-CLO-NEW-7",
        "SRC-CLO-NEW-9"
      ],
      "notes": "Sable ready-made in Chicago: yes. Chinchilla: not found."
    }
  ]
}
```

### Target: registry/records/communications.json

```json
{
  "sources": [
    {
      "id": "SRC-COM-NEW-1",
      "authorOrInstitution": "Chicago Tribune Company",
      "title": "Chicago Sunday Tribune, 1927-11-27 (advertisements)",
      "publicationDate": "1927-11-27",
      "sourceType": "primary-advertisement",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/per_chicago-daily-tribune_1927-11-27_86_48",
      "locator": "page n106",
      "geography": "Chicago",
      "summary": "Woodlawn Phonograph Co., 1314 E. 63d St.: Sparton all-electric A-C radio, light-socket operated, seven tubes, one dial, walnut cabinet with built-in cone speaker, complete $375; 'other models from $188 up'; convenient terms.",
      "reliability": "Advertisers' own copy (or the paper's news report) in Chicago's leading daily; prices are asking prices on the stated date.",
      "limitations": "Read from the archive.org page image (IIIF crop) of the cited page; one issue only, so prices are a single dated observation."
    }
  ],
  "priceObservations": [
    {
      "id": "PR-COM-NEW-1",
      "equipmentId": "EQ-COM-0026",
      "itemAsListed": "Sparton all-electric A-C radio, seven tubes, one dial, walnut cabinet, built-in cone speaker, complete; other models from $188 up",
      "amount": 375.0,
      "currency": "USD",
      "unit": "set",
      "priceType": "retail",
      "date": "1927-11-27",
      "place": "Chicago",
      "seller": "Woodlawn Phonograph Co., 1314 E. 63d St.",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-COM-NEW-1",
      "locator": "page n106",
      "notes": "Cheapest model $188 (7.8 weeks of NICB pay). Convenient terms offered. Digits read from the page image. Labour time: 15.5 weeks of NICB unskilled male pay ($24.13 a week; 12.1 weeks at the Illinois male factory average of $31.12)."
    }
  ],
  "availabilityObservations": [
    {
      "id": "AV-COM-NEW-1",
      "equipmentId": "EQ-COM-0026",
      "region": "Chicago South Side (Woodlawn)",
      "date": "1927-11",
      "population": "households with house current",
      "classification": "commercially-available",
      "basis": "Woodlawn Phonograph Co. advertised Sparton light-socket sets from $188 to $375 on terms (SRC-COM-NEW-1).",
      "confidence": "directly-documented",
      "sourceIds": [
        "SRC-COM-NEW-1"
      ],
      "notes": null
    }
  ]
}
```

### Target: registry/records/domestic-and-institutional.json

```json
{
  "sources": [
    {
      "id": "SRC-DOM-NEW-1",
      "authorOrInstitution": "Chicago Tribune Company",
      "title": "Chicago Daily Tribune, 1927-09-27 (classified advertisements)",
      "publicationDate": "1927-09-27",
      "sourceType": "primary-advertisement",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/per_chicago-daily-tribune_1927-09-27_86_231",
      "locator": "page n37",
      "geography": "Chicago",
      "summary": "Help Wanted - Female, household column: general housework $15 and $18 a week; maid, general housework, Winnetka $18-$20; second maid, Evanston, $22 a week; plain cooking $12 a week; assistant $8; mother's helper $8. Most advertisements specify 'white'.",
      "reliability": "Advertisers' own copy (or the paper's news report) in Chicago's leading daily; prices are asking prices on the stated date.",
      "limitations": "Read from the archive.org page image (IIIF crop) of the cited page; one issue only, so prices are a single dated observation."
    },
    {
      "id": "SRC-DOM-NEW-2",
      "authorOrInstitution": "Chicago Tribune Company",
      "title": "Chicago Daily Tribune, 1927-07-25 (classified advertisements)",
      "publicationDate": "1927-07-25",
      "sourceType": "primary-advertisement",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/per_chicago-daily-tribune_1927-07-25_86_176",
      "locator": "page n25",
      "geography": "Chicago",
      "summary": "Situations Wanted: about fourteen private-chauffeur notices (several 'col.' [colored]) with no wage stated; women's day work - 'col. ldry., clean. windows, woodwork: $3.50', 'cleaning, 50c an hr.'; stenographers $25-$30 a week.",
      "reliability": "Advertisers' own copy (or the paper's news report) in Chicago's leading daily; prices are asking prices on the stated date.",
      "limitations": "Read from the archive.org page image (IIIF crop) of the cited page; one issue only, so prices are a single dated observation."
    },
    {
      "id": "SRC-DOM-NEW-3",
      "authorOrInstitution": "Chicago Tribune Company",
      "title": "Chicago Daily Tribune, 1927-11-22 (advertisements)",
      "publicationDate": "1927-11-22",
      "sourceType": "primary-advertisement",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/per_chicago-daily-tribune_1927-11-22_86_279",
      "locator": "page n12",
      "geography": "Chicago",
      "summary": "Raklios: 25c chopped beefsteak special (35c with waitress service); 25c breakfast (35c with waitress service); coffee 5c a cup.",
      "reliability": "Advertisers' own copy (or the paper's news report) in Chicago's leading daily; prices are asking prices on the stated date.",
      "limitations": "Read from the archive.org page image (IIIF crop) of the cited page; one issue only, so prices are a single dated observation."
    },
    {
      "id": "SRC-DOM-NEW-4",
      "authorOrInstitution": "Chicago Tribune Company",
      "title": "Chicago Daily Tribune, 1927-09-29 (advertisements)",
      "publicationDate": "1927-09-29",
      "sourceType": "primary-advertisement",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/per_chicago-daily-tribune_1927-09-29_86_233",
      "locator": "page n6",
      "geography": "Chicago",
      "summary": "Hotel Eitel, 900 Rush Street: outside rooms with bath $2.50 a day, $16.50 a week and up; permanent and transient.",
      "reliability": "Advertisers' own copy (or the paper's news report) in Chicago's leading daily; prices are asking prices on the stated date.",
      "limitations": "Read from the archive.org page image (IIIF crop) of the cited page; one issue only, so prices are a single dated observation."
    },
    {
      "id": "SRC-DOM-NEW-5",
      "authorOrInstitution": "Chicago Tribune Company",
      "title": "Chicago Daily Tribune, 1927-08-03 (advertisements)",
      "publicationDate": "1927-08-03",
      "sourceType": "primary-advertisement",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/per_chicago-daily-tribune_1927-08-03_86_184",
      "locator": "page n15",
      "geography": "Chicago",
      "summary": "General Electric Refrigerator: 'the first completely self-contained refrigerator the world has ever known'; R. Cooper, Jr., Inc., Illinois distributors, 824 Tower Court (refrigeration salon). No price.",
      "reliability": "Advertisers' own copy (or the paper's news report) in Chicago's leading daily; prices are asking prices on the stated date.",
      "limitations": "Read from the page image; the advertisement gives no price. The earlier Tribune mention (1927-07-14) is OCR only."
    },
    {
      "id": "SRC-DOM-NEW-6",
      "authorOrInstitution": "Chicago Tribune Company",
      "title": "Chicago Daily Tribune, 1927-04-07 (advertisements)",
      "publicationDate": "1927-04-07",
      "sourceType": "primary-advertisement",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/per_chicago-daily-tribune_1927-04-07_86_83",
      "locator": "page n31",
      "geography": "Chicago",
      "summary": "Theatre advertisement (Belmont; vaudeville and feature photoplays): 'New Price Schedule 35c week nights. Attend the bargain mats., 25c. Children 10c.'",
      "reliability": "Advertisers' own copy (or the paper's news report) in Chicago's leading daily; prices are asking prices on the stated date.",
      "limitations": "Read from the archive.org page image (IIIF crop) of the cited page; one issue only, so prices are a single dated observation."
    }
  ],
  "equipment": [
    {
      "id": "EQ-DOM-NEW-1",
      "recordKind": "type",
      "registryClass": "historical",
      "temporalClass": "primary",
      "canonicalName": "Neighbourhood picture house and vaudeville theatre admission",
      "periodTerminology": [
        "picture show",
        "photoplays",
        "bargain matinee",
        "mats."
      ],
      "category": "domestic-and-institutional",
      "subcategory": "theater",
      "description": "A ticket to a neighbourhood theatre showing feature photoplays, often with vaudeville acts. A North Side house in April 1927 charged 35c on week nights, 25c at 'bargain matinees' and 10c for children, with two programme changes a week. The downtown movie palaces (EQ-DOM-0045) charged more.",
      "introduction": {
        "date": null,
        "note": "Established long before 1927; one 1927 price schedule documented."
      },
      "availability": {
        "classification": "ubiquitous",
        "existedIn1927": "yes",
        "chicagoAvailability": "documented",
        "basis": "Chicago Tribune theatre advertisement, 7 April 1927 (SRC-DOM-NEW-6); thirteen 1927 Tribune pages carry 'Children 10c' (full-text search)."
      },
      "typicalOwners": [
        "families",
        "children",
        "working people"
      ],
      "acquisitionChannels": [
        "retail-store"
      ],
      "socialAssociations": "Cheap evening entertainment for all classes; children's tickets at a dime put the show within a child's own pocket money.",
      "narrativeRelevance": "A dark, crowded room with a twice-weekly programme: a place to meet, wait or be seen.",
      "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved): below the threshold for a priced purchase; part of a character's standard of living.",
      "artworkBrief": "A small neighbourhood theatre front with a lit marquee of plain lettering, a glass ticket booth, a price card reading week nights, matinee and children's prices; families in queue. No real theatre names, studio marks or film posters.",
      "confidence": "directly-documented",
      "citations": [
        {
          "sourceId": "SRC-DOM-NEW-6",
          "locator": "page n31",
          "supports": "35c week nights, 25c bargain matinees, children 10c; vaudeville and feature photoplays"
        }
      ],
      "unresolvedQuestions": [
        "Children's street-car fare in 1927 Chicago (UQ-268).",
        "Admission at Black South Side theatres and whether practical access differed."
      ],
      "reviewStatus": "unreviewed"
    }
  ],
  "priceObservations": [
    {
      "id": "PR-DOM-NEW-1",
      "equipmentId": "EQ-DOM-0052",
      "itemAsListed": "Girl, general housework (two advertisements: $15, $18)",
      "amount": 15.0,
      "currency": "USD",
      "unit": "per week",
      "priceType": "wage",
      "date": "1927-09-27",
      "place": "Chicago",
      "seller": null,
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-DOM-NEW-1",
      "locator": "page n37",
      "notes": "Pay to a general houseworker offered by employers in the Tribune help-wanted column; board and room not stated but usual for live-in work. Most advertisements in the column specify 'white'. Digits read from the page image. Labour time: 31 hours of NICB unskilled male pay (49 cents an hour).",
      "amountHigh": 18.0
    },
    {
      "id": "PR-DOM-NEW-2",
      "equipmentId": "EQ-DOM-0052",
      "itemAsListed": "Maid, white, general housework, no washing, Winnetka",
      "amount": 18.0,
      "currency": "USD",
      "unit": "per week",
      "priceType": "wage",
      "date": "1927-09-27",
      "place": "Chicago",
      "seller": null,
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-DOM-NEW-1",
      "locator": "page n37",
      "notes": "Pay to a suburban live-in maid offered by employer. Digits read from the page image. Labour time: 37 hours of NICB unskilled male pay (49 cents an hour).",
      "amountHigh": 20.0
    },
    {
      "id": "PR-DOM-NEW-3",
      "equipmentId": "EQ-DOM-0052",
      "itemAsListed": "Maid, second, white, experienced, Evanston family of six",
      "amount": 22.0,
      "currency": "USD",
      "unit": "per week",
      "priceType": "wage",
      "date": "1927-09-27",
      "place": "Chicago",
      "seller": null,
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-DOM-NEW-1",
      "locator": "page n37",
      "notes": "Pay to a second maid in a larger household, offered by employer. Digits read from the page image. Labour time: 45 hours of NICB unskilled male pay (49 cents an hour)."
    },
    {
      "id": "PR-DOM-NEW-4",
      "equipmentId": "EQ-DOM-0052",
      "itemAsListed": "Housework, white, plain cooking, two adults, small apartment",
      "amount": 12.0,
      "currency": "USD",
      "unit": "per week",
      "priceType": "wage",
      "date": "1927-09-27",
      "place": "Chicago",
      "seller": null,
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-DOM-NEW-1",
      "locator": "page n37",
      "notes": "Pay offered by employer; mother's helper and assistant posts at $8 in the same column. Digits read from the page image. Labour time: 24 hours of NICB unskilled male pay (49 cents an hour)."
    },
    {
      "id": "PR-DOM-NEW-5",
      "equipmentId": "EQ-DOM-0052",
      "itemAsListed": "Colored laundress, cleaning windows and woodwork (situation wanted)",
      "amount": 3.5,
      "currency": "USD",
      "unit": "per day",
      "priceType": "wage",
      "date": "1927-07-25",
      "place": "Chicago",
      "seller": null,
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-DOM-NEW-2",
      "locator": "page n25",
      "notes": "Day rate asked by the worker (situations-wanted notice); the same column has 'cleaning, 50c an hr.' Digits read from the page image. Labour time: 7 hours of NICB unskilled male pay (49 cents an hour)."
    },
    {
      "id": "PR-DOM-NEW-6",
      "equipmentId": "EQ-DOM-0048",
      "itemAsListed": "Furnished rooms, West Side (clean room $3.50; single for young man $4.50; room in home $4 wk.; steam-heated suite $5-$6.50)",
      "amount": 3.5,
      "currency": "USD",
      "unit": "per week",
      "priceType": "rental",
      "date": "1927-04-10",
      "place": "Chicago",
      "seller": null,
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-DOM-049",
      "locator": "page n164",
      "notes": "Sunday furnished-rooms column, West Side section; period stated as weekly on one entry ('$4 wk.') and implied by the column for the rest. Existing source SRC-DOM-049; page read from its image in EQT-091. Labour time: 0.15-0.27 of a NICB week. Digits read from the page image. Labour time: 7 hours of NICB unskilled male pay (49 cents an hour).",
      "amountHigh": 6.5
    },
    {
      "id": "PR-DOM-NEW-7",
      "equipmentId": "EQ-DOM-0048",
      "itemAsListed": "Furnished rooms, North Side (Briar Place room $5-$10; large room near Belmont Hotel $10)",
      "amount": 5.0,
      "currency": "USD",
      "unit": "per week",
      "priceType": "rental",
      "date": "1927-04-10",
      "place": "Chicago",
      "seller": null,
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-DOM-049",
      "locator": "page n164",
      "notes": "Sunday furnished-rooms column, North Side section; weekly by context. Labour time: 0.2-0.4 of a NICB week. Digits read from the page image. Labour time: 10 hours of NICB unskilled male pay (49 cents an hour).",
      "amountHigh": 10.0
    },
    {
      "id": "PR-DOM-NEW-8",
      "equipmentId": "EQ-DOM-0048",
      "itemAsListed": "Furnished room, South Side (Woodlawn, 6133: 'well furn. rm. for business man, $5'; front room near 55th I.C. $5)",
      "amount": 5.0,
      "currency": "USD",
      "unit": "per week",
      "priceType": "rental",
      "date": "1927-04-10",
      "place": "Chicago",
      "seller": null,
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-DOM-049",
      "locator": "page n164",
      "notes": "Weekly by context. Labour time: 0.2 of a NICB week. Digits read from the page image. Labour time: 10 hours of NICB unskilled male pay (49 cents an hour)."
    },
    {
      "id": "PR-DOM-NEW-9",
      "equipmentId": "EQ-DOM-0065",
      "itemAsListed": "Argyle Hotel, 1067 Argyle: single rooms $6.50-$10; double $9-$12; two rooms with kitchenette $14-$16",
      "amount": 6.5,
      "currency": "USD",
      "unit": "per week",
      "priceType": "rental",
      "date": "1927-04-10",
      "place": "Chicago",
      "seller": "Argyle Hotel",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-DOM-049",
      "locator": "page n164",
      "notes": "Residential hotel listed in the furnished-rooms column; weekly by context. Digits read from the page image. Labour time: 13 hours of NICB unskilled male pay (49 cents an hour).",
      "amountHigh": 16.0
    },
    {
      "id": "PR-DOM-NEW-10",
      "equipmentId": "EQ-DOM-0065",
      "itemAsListed": "Hotel Eitel, 900 Rush St.: outside rooms with bath $2.50 per day, $16.50 per week and up",
      "amount": 16.5,
      "currency": "USD",
      "unit": "per week",
      "priceType": "rental",
      "date": "1927-09-29",
      "place": "Chicago",
      "seller": "Hotel Eitel",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-DOM-NEW-4",
      "locator": "page n6",
      "notes": "Daily rate $2.50 (5 hours of NICB pay). Digits read from the page image. Labour time: 34 hours of NICB unskilled male pay (49 cents an hour)."
    },
    {
      "id": "PR-DOM-NEW-11",
      "equipmentId": "EQ-DOM-0067",
      "itemAsListed": "Raklios chopped beefsteak special (35c with waitress service)",
      "amount": 0.25,
      "currency": "USD",
      "unit": "meal",
      "priceType": "retail",
      "date": "1927-11-22",
      "place": "Chicago",
      "seller": "Raklios",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-DOM-NEW-3",
      "locator": "page n12",
      "notes": "OCR misreads 25c as 23c. 25c breakfast also offered; coffee 5c a cup. Digits read from the page image. Labour time: 31 minutes of NICB unskilled male pay (49 cents an hour)."
    },
    {
      "id": "PR-DOM-NEW-12",
      "equipmentId": "EQ-DOM-0074",
      "itemAsListed": "Hardinge fuel oil burner, completely installed, automatic, thermostat, with 1,000-gallon tank",
      "amount": 1000.0,
      "currency": "USD",
      "unit": "installation",
      "priceType": "retail",
      "date": "1927-03-15",
      "place": "Chicago",
      "seller": "Hardinge",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-CLO-NEW-3",
      "locator": "page n12",
      "notes": "Terms: $100 with order, $100 when installed, $72 a month for 12 months (total $1,064). 'Others as low as $761.' Digits read from the page image. Labour time: 41.4 weeks of NICB unskilled male pay ($24.13 a week; 32.1 weeks at the Illinois male factory average of $31.12)."
    },
    {
      "id": "PR-DOM-NEW-13",
      "equipmentId": "EQ-DOM-NEW-1",
      "itemAsListed": "Neighbourhood vaudeville and picture house: 35c week nights; bargain matinees 25c; children 10c",
      "amount": 0.1,
      "currency": "USD",
      "unit": "admission",
      "priceType": "retail",
      "date": "1927-04-07",
      "place": "Chicago",
      "seller": "Belmont theatre (advertisement)",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-DOM-NEW-6",
      "locator": "page n31",
      "notes": "Children's admission 10c; adults 25c-35c. Labour time of the 35c ticket: 43 minutes of NICB pay. Digits read from the page image. Labour time: 12 minutes of NICB unskilled male pay (49 cents an hour).",
      "amountHigh": 0.35
    }
  ],
  "availabilityObservations": [
    {
      "id": "AV-DOM-NEW-1",
      "equipmentId": "EQ-DOM-0018",
      "region": "Chicago",
      "date": "1927-08",
      "population": "wealthy households",
      "classification": "uncommon",
      "basis": "Illinois distributor R. Cooper, Jr., Inc. showed the refrigerator at a salon at 824 Tower Court (advertisement 3 August 1927; an OCR mention on 14 July 1927).",
      "confidence": "directly-documented",
      "sourceIds": [
        "SRC-DOM-NEW-5"
      ],
      "notes": "No price in the advertisement."
    },
    {
      "id": "AV-DOM-NEW-2",
      "equipmentId": "EQ-DOM-0074",
      "region": "Chicago",
      "date": "1927-03",
      "population": "house owners",
      "classification": "commercially-available",
      "basis": "Hardinge installed burners $761 to $1,000 on terms (SRC-CLO-NEW-3).",
      "confidence": "directly-documented",
      "sourceIds": [
        "SRC-CLO-NEW-3"
      ],
      "notes": null
    }
  ],
  "relationships": [
    {
      "id": "REL-DOM-NEW-1",
      "from": "EQ-DOM-NEW-1",
      "to": "EQ-DOM-0045",
      "type": "alternative-to",
      "basis": "inferred",
      "confidence": "strongly-inferred",
      "sourceIds": [
        "SRC-DOM-NEW-6"
      ],
      "note": "The neighbourhood house as the cheap alternative to the downtown movie palace."
    }
  ]
}
```

### Target: registry/records/survival-and-expedition.json

```json
{
  "priceObservations": [
    {
      "id": "PR-EXP-NEW-1",
      "equipmentId": "EQ-EXP-0004",
      "itemAsListed": "7 x 7 ft auto tent, 10-oz. duck, with stakes and ropes",
      "amount": 7.45,
      "currency": "USD",
      "unit": "tent",
      "priceType": "retail",
      "date": "1927-07-14",
      "place": "Chicago",
      "seller": "Barney's Army Store, 25 W. Van Buren",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-CLO-NEW-1",
      "locator": "page n17",
      "notes": "An 'army store' price; the advertisement does not say the stock is ex-government. Digits read from the page image. Labour time: 15 hours of NICB unskilled male pay (49 cents an hour)."
    },
    {
      "id": "PR-EXP-NEW-2",
      "equipmentId": "EQ-EXP-0012",
      "itemAsListed": "Khaki folding cots",
      "amount": 2.95,
      "currency": "USD",
      "unit": "cot",
      "priceType": "retail",
      "date": "1927-07-14",
      "place": "Chicago",
      "seller": "Barney's Army Store, 25 W. Van Buren",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-CLO-NEW-1",
      "locator": "page n17",
      "notes": "Digits read from the page image. Labour time: 6 hours of NICB unskilled male pay (49 cents an hour)."
    },
    {
      "id": "PR-EXP-NEW-3",
      "equipmentId": "EQ-EXP-0030",
      "itemAsListed": "Gasoline camp stoves, 2 burners",
      "amount": 3.45,
      "currency": "USD",
      "unit": "stove",
      "priceType": "retail",
      "date": "1927-07-14",
      "place": "Chicago",
      "seller": "Barney's Army Store, 25 W. Van Buren",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-CLO-NEW-1",
      "locator": "page n17",
      "notes": "Digits read from the page image. Labour time: 7 hours of NICB unskilled male pay (49 cents an hour)."
    },
    {
      "id": "PR-EXP-NEW-4",
      "equipmentId": "EQ-EXP-0019",
      "itemAsListed": "Wool blankets, grey, full size",
      "amount": 3.95,
      "currency": "USD",
      "unit": "blanket",
      "priceType": "retail",
      "date": "1927-07-14",
      "place": "Chicago",
      "seller": "Barney's Army Store, 25 W. Van Buren",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-CLO-NEW-1",
      "locator": "page n17",
      "notes": "Plain grey blankets, not point blankets; attached to the nearest blanket record. Digits read from the page image. Labour time: 8 hours of NICB unskilled male pay (49 cents an hour)."
    }
  ]
}
```

### Target: registry/records/personal-possessions.json

```json
{
  "sources": [
    {
      "id": "SRC-PER-NEW-1",
      "authorOrInstitution": "Chicago Tribune Company",
      "title": "Chicago Sunday Tribune, 1927-12-11 (advertisements)",
      "publicationDate": "1927-12-11",
      "sourceType": "primary-advertisement",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/per_chicago-daily-tribune_1927-12-11_86_50",
      "locator": "page n92",
      "geography": "Chicago",
      "summary": "Department-store gift advertisement (first floor, Wabash; probably Mandel Brothers, store name from OCR only): 'New Ronson lighters, $5. Assorted leather and nickel finish.'",
      "reliability": "Advertisers' own copy (or the paper's news report) in Chicago's leading daily; prices are asking prices on the stated date.",
      "limitations": "Price read from the page image; the store's name is from OCR of the same page and was not image-checked."
    },
    {
      "id": "SRC-PER-NEW-2",
      "authorOrInstitution": "Chicago Tribune Company",
      "title": "Chicago Sunday Tribune, 1927-07-17 (advertisements)",
      "publicationDate": "1927-07-17",
      "sourceType": "primary-advertisement",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/per_chicago-daily-tribune_1927-07-17_86_29",
      "locator": "page n94",
      "geography": "Chicago",
      "summary": "American Express Travelers Cheques: denominations $10, $20, $50 and $100; 'they cost only 75c per $100'; sold at banks and American Express and American Railway Express offices.",
      "reliability": "Advertisers' own copy (or the paper's news report) in Chicago's leading daily; prices are asking prices on the stated date.",
      "limitations": "Read from the archive.org page image (IIIF crop) of the cited page; one issue only, so prices are a single dated observation."
    }
  ],
  "priceObservations": [
    {
      "id": "PR-PER-NEW-1",
      "equipmentId": "EQ-PER-0038",
      "itemAsListed": "Schulte 'Colonial Glasses' $6, $9.50, $12.50; twenty styles $5 to $30; eyes examined by registered optometrists without charge",
      "amount": 5.0,
      "currency": "USD",
      "unit": "pair of glasses",
      "priceType": "retail",
      "date": "1927-03-15",
      "place": "Chicago",
      "seller": "Schulte optical stores (four Loop stores)",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-CLO-NEW-3",
      "locator": "page n2",
      "notes": "Digits read from the page image. Labour time: 10 hours of NICB unskilled male pay (49 cents an hour).",
      "amountHigh": 30.0
    },
    {
      "id": "PR-PER-NEW-2",
      "equipmentId": "EQ-PER-0038",
      "itemAsListed": "Double-sight spectacles (far and near vision), Zylo frames, three-day offer",
      "amount": 1.0,
      "currency": "USD",
      "unit": "pair",
      "priceType": "retail",
      "date": "1927-05-15",
      "place": "Chicago",
      "seller": "The Fair, Optical Department, seventh floor",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-CLO-NEW-4",
      "locator": "page n47",
      "notes": "Digits read from the page image. Labour time: 2 hours of NICB unskilled male pay (49 cents an hour)."
    },
    {
      "id": "PR-PER-NEW-3",
      "equipmentId": "EQ-PER-0038",
      "itemAsListed": "'$10.00' toric eyeglasses, shell frame, complete, with free eye examination",
      "amount": 4.0,
      "currency": "USD",
      "unit": "pair",
      "priceType": "retail",
      "date": "1927-05-15",
      "place": "Chicago",
      "seller": "Hillman's, second floor",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-CLO-NEW-4",
      "locator": "page n80",
      "notes": "Digits read from the page image. Labour time: 8 hours of NICB unskilled male pay (49 cents an hour)."
    },
    {
      "id": "PR-PER-NEW-4",
      "equipmentId": "EQ-PER-0024",
      "itemAsListed": "New Ronson lighters, assorted leather and nickel finish",
      "amount": 5.0,
      "currency": "USD",
      "unit": "lighter",
      "priceType": "retail",
      "date": "1927-12-11",
      "place": "Chicago",
      "seller": "Loop department store, first floor Wabash (probably Mandel Brothers; name from OCR)",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-PER-NEW-1",
      "locator": "page n92",
      "notes": "Digits read from the page image. Labour time: 10 hours of NICB unskilled male pay (49 cents an hour)."
    },
    {
      "id": "PR-PER-NEW-5",
      "equipmentId": "EQ-PER-0062",
      "itemAsListed": "American Express Travelers Cheques, $10, $20, $50 and $100 denominations",
      "amount": 0.75,
      "currency": "USD",
      "unit": "per $100 of cheques",
      "priceType": "fee",
      "date": "1927-07-17",
      "place": "Chicago",
      "seller": "American Express Company (sold through banks and express offices)",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-PER-NEW-2",
      "locator": "page n94",
      "notes": "National advertisement in a Chicago paper; no Chicago bank named. Labour time: about 1.5 hours of NICB pay per $100. Digits read from the page image. Labour time: 2 hours of NICB unskilled male pay (49 cents an hour)."
    }
  ],
  "availabilityObservations": [
    {
      "id": "AV-PER-NEW-1",
      "equipmentId": "EQ-PER-0038",
      "region": "Chicago Loop",
      "date": "1927",
      "population": "general public",
      "classification": "common",
      "basis": "Four Schulte optical stores, The Fair's optical department and Hillman's advertised spectacles with free examination by registered optometrists, $1 to $30 (SRC-CLO-NEW-3, SRC-CLO-NEW-4).",
      "confidence": "directly-documented",
      "sourceIds": [
        "SRC-CLO-NEW-3",
        "SRC-CLO-NEW-4"
      ],
      "notes": "Resolves the negative mail-order evidence: corrective glasses were bought over the counter in Chicago."
    },
    {
      "id": "AV-PER-NEW-2",
      "equipmentId": "EQ-PER-0024",
      "region": "Chicago Loop",
      "date": "1927-12",
      "population": "department-store customers",
      "classification": "commercially-available",
      "basis": "Ronson lighters at $5 in a State/Wabash department store's Christmas advertisement (SRC-PER-NEW-1).",
      "confidence": "directly-documented",
      "sourceIds": [
        "SRC-PER-NEW-1"
      ],
      "notes": null
    }
  ]
}
```

### Target: registry/records/transportation.json

```json
{
  "sources": [
    {
      "id": "SRC-TRN-NEW-1",
      "authorOrInstitution": "Chicago Tribune Company",
      "title": "Chicago Daily Tribune, 1927-02-18 (advertisements)",
      "publicationDate": "1927-02-18",
      "sourceType": "primary-advertisement",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/per_chicago-daily-tribune_1927-02-18_86_42",
      "locator": "page n12",
      "geography": "Chicago",
      "summary": "Rates for Hertz Driv-ur-self Service: 18c a mile for large six-cylinder cars, 16c for Chevrolets (minimum 2 miles an hour), 35c an hour extra evenings Saturday and all day Sundays and holidays; weekly $36 and $32 (7 days, 200 miles); gas and oil included; $10 deposit for trips of 24 hours or less.",
      "reliability": "Advertisers' own copy (or the paper's news report) in Chicago's leading daily; prices are asking prices on the stated date.",
      "limitations": "Read from the archive.org page image (IIIF crop) of the cited page; one issue only, so prices are a single dated observation."
    },
    {
      "id": "SRC-TRN-NEW-2",
      "authorOrInstitution": "Chicago Tribune Company",
      "title": "Chicago Daily Tribune, 1927-10-19 (advertisements)",
      "publicationDate": "1927-10-19",
      "sourceType": "primary-advertisement",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/per_chicago-daily-tribune_1927-10-19_86_250",
      "locator": "page n15",
      "geography": "Chicago",
      "summary": "Hertz Driv-ur-self: '$3.95 pays for a trip of 20 miles, allowing 10 hours, any week day or week night. Gas and oil included.'",
      "reliability": "Advertisers' own copy (or the paper's news report) in Chicago's leading daily; prices are asking prices on the stated date.",
      "limitations": "Read from the archive.org page image (IIIF crop) of the cited page; one issue only, so prices are a single dated observation."
    },
    {
      "id": "SRC-TRN-NEW-3",
      "authorOrInstitution": "Chicago Tribune Company",
      "title": "Chicago Sunday Tribune, 1927-05-29 (advertisements)",
      "publicationDate": "1927-05-29",
      "sourceType": "primary-advertisement",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/per_chicago-daily-tribune_1927-05-29_86_22",
      "locator": "page n95",
      "geography": "Chicago",
      "summary": "Chicago Tribune's Special Detailed Road Map of Chicagoland, pocket size, five colours: 25c (35c by mail) at the Tribune Public Service Office, 1 S. Dearborn, or the Tribune Tower lobby.",
      "reliability": "Advertisers' own copy (or the paper's news report) in Chicago's leading daily; prices are asking prices on the stated date.",
      "limitations": "Read from the page image; left edges of some lines are cut in the crop. Publisher's own advertisement."
    },
    {
      "id": "SRC-TRN-NEW-4",
      "authorOrInstitution": "Chicago Tribune Company",
      "title": "Chicago Daily Tribune, 1927-07-29 (advertisements)",
      "publicationDate": "1927-07-29",
      "sourceType": "primary-advertisement",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/per_chicago-daily-tribune_1927-07-29_86_180",
      "locator": "page n11",
      "geography": "Chicago",
      "summary": "Excursion steamer advertisements: steamer Iroquois daylight cruise 75c round trip daily, Saturday and Sunday round trip $1.50, Benton Harbor and St. Joe 50c (South Haven Line docks, Municipal Pier); steamer Theodore Roosevelt $1.50 round trip Sundays and holidays, $1.25 and $1.75 one way, $3.00 round trip unlimited; a Goodrich Steamship Lines panel adjoins.",
      "reliability": "Advertisers' own copy (or the paper's news report) in Chicago's leading daily; prices are asking prices on the stated date.",
      "limitations": "Read from the page image. Advertisement boundaries are unclear, so the operator of the Theodore Roosevelt advertisement is not asserted."
    },
    {
      "id": "SRC-TRN-NEW-5",
      "authorOrInstitution": "Chicago Tribune Company",
      "title": "Chicago Sunday Tribune, 1927-07-10 (classified advertisements)",
      "publicationDate": "1927-07-10",
      "sourceType": "primary-advertisement",
      "accessLevel": "pages-read",
      "accessed": "2026-12-06",
      "url": "https://archive.org/details/per_chicago-daily-tribune_1927-07-10_86_28",
      "locator": "page n125",
      "geography": "Chicago",
      "summary": "Boats for sale classified: '18 foot canoe. $25.' (private seller, 1530 Holt St.); amphibious motor boat $400; Karl Marx Boat Shop, 2937 Elston Ave.",
      "reliability": "Advertisers' own copy (or the paper's news report) in Chicago's leading daily; prices are asking prices on the stated date.",
      "limitations": "Read from the archive.org page image (IIIF crop) of the cited page; one issue only, so prices are a single dated observation."
    }
  ],
  "priceObservations": [
    {
      "id": "PR-TRN-NEW-1",
      "equipmentId": "EQ-TRN-0008",
      "itemAsListed": "Hertz Driv-ur-self: large six-cylinder cars 18c a mile; Chevrolets 16c a mile (minimum 2 miles an hour)",
      "amount": 0.16,
      "currency": "USD",
      "unit": "per mile",
      "priceType": "rental",
      "date": "1927-02-18",
      "place": "Chicago",
      "seller": "Hertz Driv-ur-self System",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-TRN-NEW-1",
      "locator": "page n12",
      "notes": "35c an hour extra after 6 p.m. Saturdays and all day Sundays and holidays; 1c off a mile for 50-99 miles a day, 2c for 100 or more; gas and oil included; $10 deposit for trips of 24 hours or less. Digits read from the page image. Labour time: 20 minutes of NICB unskilled male pay (49 cents an hour).",
      "amountHigh": 0.18
    },
    {
      "id": "PR-TRN-NEW-2",
      "equipmentId": "EQ-TRN-0008",
      "itemAsListed": "Hertz Driv-ur-self weekly rate (7 days, 200 miles): Chevrolets $32, large six-cylinder $36",
      "amount": 32.0,
      "currency": "USD",
      "unit": "per week",
      "priceType": "rental",
      "date": "1927-02-18",
      "place": "Chicago",
      "seller": "Hertz Driv-ur-self System",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-TRN-NEW-1",
      "locator": "page n12",
      "notes": "Extra miles over 200 at 16c or 18c. Digits read from the page image. Labour time: 1.3 weeks of NICB unskilled male pay ($24.13 a week; 1.0 weeks at the Illinois male factory average of $31.12).",
      "amountHigh": 36.0
    },
    {
      "id": "PR-TRN-NEW-3",
      "equipmentId": "EQ-TRN-0008",
      "itemAsListed": "Hertz Driv-ur-self example: 20 miles, 10 hours, any week day or week night, gas and oil included",
      "amount": 3.95,
      "currency": "USD",
      "unit": "trip",
      "priceType": "rental",
      "date": "1927-10-19",
      "place": "Chicago",
      "seller": "Hertz Driv-ur-self System",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-TRN-NEW-2",
      "locator": "page n15",
      "notes": "Digits read from the page image. Labour time: 8 hours of NICB unskilled male pay (49 cents an hour)."
    },
    {
      "id": "PR-TRN-NEW-4",
      "equipmentId": "EQ-TRN-0045",
      "itemAsListed": "Chicago Tribune's Special Detailed Road Map of Chicagoland, pocket size, five colours",
      "amount": 0.25,
      "currency": "USD",
      "unit": "map",
      "priceType": "retail",
      "date": "1927-05-29",
      "place": "Chicago",
      "seller": "Chicago Tribune Public Service Office, 1 S. Dearborn, and Tribune Tower lobby",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-TRN-NEW-3",
      "locator": "page n95",
      "notes": "35c by mail. Digits read from the page image. Labour time: 31 minutes of NICB unskilled male pay (49 cents an hour)."
    },
    {
      "id": "PR-TRN-NEW-5",
      "equipmentId": "EQ-TRN-0027",
      "itemAsListed": "Daylight cruise, steamer Iroquois: 75c round trip daily; Saturday and Sunday round trip $1.50",
      "amount": 0.75,
      "currency": "USD",
      "unit": "round trip",
      "priceType": "retail",
      "date": "1927-07-29",
      "place": "Chicago",
      "seller": "South Haven Line docks, Municipal Pier",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-TRN-NEW-4",
      "locator": "page n11",
      "notes": "Same advertisement: Benton Harbor and St. Joe 50c (weekdays). Digits read from the page image. Labour time: 2 hours of NICB unskilled male pay (49 cents an hour).",
      "amountHigh": 1.5
    },
    {
      "id": "PR-TRN-NEW-6",
      "equipmentId": "EQ-TRN-0027",
      "itemAsListed": "Steamer Theodore Roosevelt: $1.50 round trip Sundays and holidays; $1.25 one way (10 a.m.), $1.75 one way other service; $3.00 round trip unlimited",
      "amount": 1.25,
      "currency": "USD",
      "unit": "fare",
      "priceType": "retail",
      "date": "1927-07-29",
      "place": "Chicago",
      "seller": "Municipal Pier docks (operator not asserted; a Goodrich panel adjoins)",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-TRN-NEW-4",
      "locator": "page n11",
      "notes": "Digits read from the page image. Labour time: 3 hours of NICB unskilled male pay (49 cents an hour).",
      "amountHigh": 3.0
    },
    {
      "id": "PR-TRN-NEW-7",
      "equipmentId": "EQ-TRN-0047",
      "itemAsListed": "Heated garage with a South Shore apartment (6833 East End Ave.), '$15, if desired'",
      "amount": 15.0,
      "currency": "USD",
      "unit": "per month (by context)",
      "priceType": "rental",
      "date": "1927-04-20",
      "place": "Chicago",
      "seller": "H. H. Decker & Co.",
      "observationType": "documented",
      "confidence": "directly-documented",
      "sourceId": "SRC-CLO-029",
      "locator": "page n35",
      "notes": "Apartment $135 a month. Existing source SRC-CLO-029 (same issue); this page was read from its image in EQT-091. Digits read from the page image. Labour time: 31 hours of NICB unskilled male pay (49 cents an hour)."
    }
  ],
  "relationships": [
    {
      "id": "REL-TRN-NEW-1",
      "from": "EQ-TRN-0047",
      "to": "EQ-DOM-0072",
      "type": "commonly-carried-with",
      "basis": "documented",
      "confidence": "directly-documented",
      "sourceIds": [
        "SRC-CLO-029"
      ],
      "note": "Better apartments offered a heated garage at extra monthly rent ($15 with a $135 South Shore apartment)."
    }
  ]
}
```

## Edits to existing records

Field paths are given as in the record JSON. "Append" means add to the end of the existing text or list; "remove" means delete that exact list item. Reasons cite the new evidence (README.md section per UQ).

### Sources

| Record | Field | Old value | New value | Reason |
|---|---|---|---|---|
| SRC-COM-052 | summary | "A reader's letter refers to the buzz (dial tone) of 'machine switching telephones in the loop', confirming dial service in the Loop in 1927." | Append: " Page n3 (read from the page image, EQT-091): Hertz Driv-ur-self advertisement listing Chicago stations (333 S. Franklin, 357 N. State, 1131 Devon, 4340 Broadway, 3742 Lawrence, 344 E. 63rd and others), the phone-book rental rule, insurance cover, and 'backed by the Yellow Truck & Coach Manufacturing Company—a subsidiary of the General Motors Corporation'; '300 cities, 10,000 cars'." | Same issue; avoids a duplicate URL (W001). UQ-118. |
| SRC-COM-052 | limitations | "OCR only; incidental mention." | "Letter: OCR only, incidental mention. Hertz advertisement on page n3: read from the page image; rates not given on this page." | Access differs by page. |
| SRC-DOM-049 | summary | (apartment rents, as now) | Append: " Page n164 (image, EQT-091): furnished-rooms column by district - West Side $3.50-$6.50 a week, North Side $5-$10 and the Argyle Hotel (1067 Argyle) $6.50-$16 a week, Woodlawn $5. Page n114 (image): Alpha Wet Wash, 119-23 E. 69th St., 25 lbs. $1.95 (20 lbs. $1.50 Wednesday-Friday)." | Same issue. UQ-223, UQ-168, UQ-028. |
| SRC-DOM-049 | locator | "page n169 (w5000 page image checked)" | "pages n114, n164, n169 (page images checked)" | |
| SRC-CLO-029 | summary | "C. D. Peacock: 'the famous Peacock Diamond Ring ...', $100 and up." | Append: " Page n35 (image, EQT-091): South Shore apartment, 6833 East End Ave., 6 rooms $135 a month, 'Heated garage: $15, if desired' (H. H. Decker & Co.)." | Same issue. UQ-124. |
| SRC-CLO-029 | limitations | "OCR text only; digits not checked against the page image." | "Page n12: OCR text only, digits not checked. Page n35: read from the page image." | Access differs by page; accessLevel stays excerpt-read for the source as a whole. |

### Equipment records

| Record | Field | Old value | New value | Reason |
|---|---|---|---|---|
| EQ-TRN-0008 | description | (as now) | Append: " Rates in February 1927: 18 cents a mile for large six-cylinder cars and 16 cents for Chevrolets (minimum 2 miles an hour), 35 cents an hour extra on Saturday evenings, Sundays and holidays, weekly $36 or $32 for 7 days and 200 miles, gas and oil included, $10 deposit on short trips; in October '$3.95 pays for a trip of 20 miles, allowing 10 hours'. In June the company listed Loop, North Side and South Side stations and advertised itself as 'backed by the Yellow Truck & Coach Manufacturing Company—a subsidiary of the General Motors Corporation'." | SRC-TRN-NEW-1, SRC-TRN-NEW-2, SRC-COM-052 (n3). |
| EQ-TRN-0008 | unresolvedQuestions | includes "1927 Chicago rental rates (per mile or per hour) not found." and "Station locations in Chicago in 1927." | Remove both. Replace "Whether the GM acquisition is 1926 or 1927 (sources differ)." with "Exact date of General Motors' acquisition: GM control through Yellow Truck & Coach is documented by January 1927 (SRC-TRN-014) and June 1927 (SRC-COM-052), so it was not later than January 1927; the earlier date is not established from a source read." | UQ-118 answered. |
| EQ-TRN-0008 | citations | (as now) | Add {"sourceId": "SRC-TRN-NEW-1", "locator": "page n12", "supports": "1927 Chicago rates"}, {"sourceId": "SRC-TRN-NEW-2", "locator": "page n15", "supports": "$3.95 example trip"}, {"sourceId": "SRC-COM-052", "locator": "page n3", "supports": "Chicago stations; GM backing; phone-book rule"} | |
| EQ-PER-0038 | availability | classification "unverified", chicagoAvailability "inferred", basis "Not classified: no ... optician advertisement ... was read ..." | classification "common", chicagoAvailability "documented", basis "1927 Tribune advertisements: Schulte's four Loop optical stores ($5-$30, free examination by registered optometrists), The Fair's optical department (double-sight spectacles $1.00) and Hillman's (toric glasses complete $4, free examination) (SRC-CLO-NEW-3, SRC-CLO-NEW-4). Mail-order catalogues sold none, so spectacles were bought over the counter." | The reconciliation note asked for "an optician or optometry source"; three retailers are now read from page images. |
| EQ-PER-0038 | unresolvedQuestions | includes "Prices of an eye examination and spectacles from a Chicago optician, jeweller or department store optical counter." | Remove it. Keep the licensing and frame-style items. Replace the merge note's last clause "reconciled to classification unverified until an optician or optometry source is read" with "reconciled; reclassified common/documented in EQB-009 from Chicago optical advertisements". | UQ-012 answered. |
| EQ-CLO-0041 (merged) | unresolvedQuestions | "Price of an eye examination and spectacles from a Chicago optician in 1927." | Remove (answered in survivor EQ-PER-0038). | |
| EQ-CLO-0048 | availability.chicagoAvailability | "inferred" | "documented"; append to basis: " Chicago 1927: half soles with rubber heels $1 at the Davis Company basement (SRC-CLO-NEW-5); wet wash at 25 lbs. for $1.95 (SRC-DOM-049, page n114)." | Chicago-specific evidence. |
| EQ-CLO-0048 | unresolvedQuestions | "1927 Chicago prices for laundering a shirt or collar, pressing a suit and half-soling shoes." | "1927 Chicago prices for laundering a shirt or collar and pressing a suit (half-soling and wet wash now priced)." | UQ-028 partly answered. |
| EQ-DOM-0048 | unresolvedQuestions | first item "Weekly rents for furnished rooms in 1927 Chicago by district; ..." | "Weekly furnished-room rents for the Near North Side rooming-house district and the Black Belt (West, North and Woodlawn sides priced from one April 1927 column, SRC-DOM-049 page n164)." | UQ-223 partly answered. |
| EQ-DOM-0052 | unresolvedQuestions | (as now) | Append: "Whether advertised 1927 wages ($8-$22 a week) included room and board as standard; the column rarely says." | UQ-177. |
| EQ-DOM-0067 | unresolvedQuestions | first item "1927 Chicago menu prices at Thompson's or Raklios (Tribune advertisement OCR too poor; lead: microfilm or menu collections)." | "1927 Chicago menu prices at Thompson's (Raklios priced from a November 1927 page image: 25c specials, 35c with waitress service, coffee 5c)." | UQ-272 partly answered. |
| EQ-DOM-0018 | introduction.note | (as now) | Append: " Chicago: the Illinois distributor R. Cooper, Jr., Inc. showed it at a salon at 824 Tower Court; Tribune advertisement 3 August 1927 (image), first Tribune mention 14 July 1927 (OCR)." | UQ-165. |
| EQ-DOM-0018 | unresolvedQuestions | includes "First Chicago sales date." | "First Chicago sales date: on view at the distributor's Tower Court salon from mid-July 1927 (SRC-DOM-NEW-5); first sale not documented." | Narrowed. |
| EQ-PER-0024 | description | (as now) | Append: " In December 1927 a Loop department store sold 'new Ronson lighters' at $5 in leather or nickel finish (SRC-PER-NEW-1)." | UQ-132 partly answered. |
| EQ-PER-0062 | unresolvedQuestions | includes "The 1927 fee for travelers' cheques (a lead says 75 cents per $100; not verified)." | Remove. Keep the Chicago-banks item. | Fee confirmed from a July 1927 advertisement (SRC-PER-NEW-2). |
| EQ-PER-0062 | description | (as now) | Append: " American Express advertised in Chicago in July 1927: sky-blue cheques of $10, $20, $50 and $100 costing 75 cents per $100, signed once on purchase and again before the acceptor, sold at banks and express offices." | |
| EQ-COM-0026 | unresolvedQuestions | "Prices of cheaper stand-alone all-electric receivers in 1927 (RCA, Atwater Kent, Crosley), and when such sets became common in Chicago." | "Prices of RCA, Atwater Kent and Crosley all-electric receivers in 1927 (a Chicago dealer sold Sparton light-socket sets from $188 to $375 in November 1927), and when such sets became common in Chicago." | UQ-094 partly answered. |
| EQ-TRN-0027 | unresolvedQuestions | first item "1927 lines and fares from Chicago (leads: Goodrich Transit, Graham & Morton, Michigan City excursion boats)." | "Goodrich and Graham & Morton fares from Chicago in 1927 (excursion fares documented: Iroquois 75c round trip, $1.50 weekends; Theodore Roosevelt $1.25-$3.00; SRC-TRN-NEW-4)." | UQ-119 partly answered. |
| EQ-TRN-0047 | unresolvedQuestions | "Chicago garage rents in 1927." | "Chicago garage rents in 1927 beyond one apartment's heated garage at $15 a month (SRC-CLO-029, page n35); Loop parking charges." | UQ-124 partly answered. |
| EQ-DOM-0074 | unresolvedQuestions | "Price of an installed oil burner and fuel oil cost in Chicago in 1927." | "Fuel oil cost in Chicago in 1927 (installed burner priced: Hardinge $1,000 with tank, others from $761; SRC-CLO-NEW-3)." | UQ-284 partly answered. |
| EQ-DOM-0065 | unresolvedQuestions | includes "Room rates at Chicago commercial hotels in 1927." | "Room rates at Loop commercial hotels in 1927 (Near North residential hotels priced: Hotel Eitel $2.50 a day, $16.50 a week; Argyle Hotel $6.50-$16 a week)." | UQ-168 partly answered. |
| EQ-CLO-0078 | unresolvedQuestions | "Prices of sable and chinchilla coats in Chicago in 1927." | "Price of a fur chinchilla coat in Chicago in 1927 (none found in 1927 Tribune full text; sable priced at $1,875 clearance and a reported $25,000)." | UQ-277 partly answered. |
| EQ-TRN-0045 | representativeExamples | (as now) | Add {"name": "Chicago Tribune Special Detailed Road Map of Chicagoland", "note": "Pocket size, five colours; 25c at the Tribune Public Service Office, 35c by mail (May 1927)", "sourceIds": ["SRC-TRN-NEW-3"]} | UQ-101. |

No profile links are proposed (profile-links.md not written): CP-004, CP-012 and CP-019 already link to EQ-DOM-0048 and EQ-TRN-0010, which this package prices but does not change.

## Register updates

Replacement text for each entry's status line in unresolved-questions.md (the "Update (EQT-091)" line to append).

| UQ ID | New status | Replacement text for the status/answer lines |
|---|---|---|
| UQ-007 | partly answered | **Update (EQT-091):** partly answered. Barney's Army Store, 25 W. Van Buren, advertised 7 x 7 ft auto tents $7.45, cots $2.95, field glasses $5.75, 16-in. boots $4.95, camp stoves $3.45, wool blankets $3.95 (Tribune 14 July 1927) and hi-top boots $5.95, leather coats $7.95 (3 November); no ex-government stock, helmets, bayonets or trench knives advertised ("trench knives" 0 hits 1925-29). Open: helmets and bayonets; best route the 1927 city directory and Bannerman 1927. |
| UQ-012 | answered | **Update (EQT-091):** answered. Over the counter with free examination by registered optometrists: Schulte (four Loop stores) $5-$30, Colonial glasses $6-$12.50 (15 March 1927); The Fair double-sight spectacles $1.00; Hillman's toric glasses complete $4 (15 May 1927). EQ-PER-0038. |
| UQ-019 | still open | **Update (EQT-091):** still open. Tribune full text 1927 for dress-suit and tuxedo rental (about 140 hits) gave no price in the snippets; best route the city directory "Dress Suits to Rent" and image-read classifieds. |
| UQ-026 | partly answered | **Update (EQT-091):** partly answered. Davis Store men's suits half price: $35 grade $17.50, $50 grade $25 (27 June 1927); The Fair shirts $1.45 (15 May); Milgrim dresses $35, formerly to $185 (3 January). Open: Field's and Carson's women's ready-to-wear. |
| UQ-028 | partly answered | **Update (EQT-091):** partly answered. Half soles with rubber heels $1, while you wait (Davis Co. basement, 31 March 1927); wet wash 25 lbs. $1.95 (Alpha Wet Wash, 10 April). Open: pressing and collar starching. |
| UQ-035 | still open | **Update (EQT-091):** still open. No 1927 Tribune advertisement priced revolvers or ammunition (four searches, all crime news). Best route: the VL&A 1926 catalogue. |
| UQ-066 | still open | **Update (EQT-091):** still open. "primus AND stove" 0 Tribune hits in 1927. Best route: VL&A and Abercrombie catalogues. |
| UQ-070 | still open | **Update (EQT-091):** still open. No Field's camping prices found in 170 hits; Loop comparator at Barney's Army Store (UQ-007). |
| UQ-092 | still open | **Update (EQT-091):** still open. Three "messenger boys" hits in 1927, none with pay. Best route: Children's Bureau studies; image-read "Boys wanted" classifieds. |
| UQ-094 | partly answered | **Update (EQT-091):** partly answered. Stand-alone all-electric: Sparton A-C sets, $375 complete, other models from $188, Woodlawn Phonograph Co. (27 November 1927). Crystal and portable sets still open. |
| UQ-101 | answered | **Update (EQT-091):** answered. The Tribune's Special Detailed Road Map of Chicagoland, pocket size, five colours, 25c (35c by mail) at 1 S. Dearborn or the Tribune Tower lobby (29 May 1927). No separate street guide found. |
| UQ-106 | still open | **Update (EQT-091):** still open. One irrelevant "band-aid" hit 1925-29. Best route: drug trade price lists. |
| UQ-118 | answered | **Update (EQT-091):** answered. Rates (18 February 1927): 18c a mile for large six-cylinder cars, 16c for Chevrolets (minimum 2 miles an hour), 35c an hour extra evenings and Sundays, weekly $36 or $32 (200 miles), gas and oil included, $10 deposit; a 20-mile, 10-hour trip $3.95 (19 October). GM control through Yellow Truck & Coach is documented by January 1927 and June 1927, so the acquisition was not later than January 1927. |
| UQ-119 | partly answered | **Update (EQT-091):** partly answered. Steamer Iroquois 75c round trip daily, $1.50 weekends, Benton Harbor-St. Joe 50c; Theodore Roosevelt $1.25-$1.75 one way, $3.00 round trip (29 July 1927), both from Municipal Pier. Open: Goodrich's and Graham & Morton's own fares. |
| UQ-124 | partly answered | **Update (EQT-091):** partly answered. Heated garage $15 (a month, by context) with a $135 South Shore apartment (20 April 1927). Open: parking and repair labour. |
| UQ-132 | partly answered | **Update (EQT-091):** partly answered. "New Ronson lighters, $5", leather and nickel finish, Loop department store (11 December 1927). Introduction date still open. |
| UQ-139 | narrowed | **Update (EQT-091):** narrowed. Tribune 1927 OCR suggests A.D.T. burglar alarm service in Chicago (OCR leads, February and March); no rates. Best route: city directory and insurance press. |
| UQ-140 | still open | **Update (EQT-091):** still open. No rent figure in 36 hits; best route bank advertisements image-read. |
| UQ-164 | still open | **Update (EQT-091):** still open. Ice-price searches (five queries, 41 hits) found no price; ice cards mentioned only. Best route: Ice and Refrigeration; city hearings. |
| UQ-165 | partly answered | **Update (EQT-091):** partly answered. On view at the Illinois distributor's salon, 824 Tower Court, from mid-July 1927 (advertisement 3 August, "the first completely self-contained refrigerator"); no price. |
| UQ-168 | partly answered | **Update (EQT-091):** partly answered. Hotel Eitel, 900 Rush, rooms with bath $2.50 a day, $16.50 a week (29 September 1927); Argyle Hotel single $6.50-$10, double $9-$12 a week (10 April). Open: furnishing; Loop commercial hotels. |
| UQ-169 | still open | **Update (EQT-091):** still open. Four theatre-cooling searches; no 1927 Tribune theatre advertisement found in snippets. Best route: image-read Balaban & Katz summer advertisements. |
| UQ-177 | answered | **Update (EQT-091):** answered for 1927. Tribune help-wanted, 27 September 1927 (image): general housework $15-$18 a week; Winnetka maid $18-$20; Evanston second maid $22; plain cooking $12; mother's helper and assistant $8; most entries specify "white". Day workers asked $3.50 a day or 50c an hour (25 July). |
| UQ-206 | still open | **Update (EQT-091):** still open. One Tribune query (13 hits) found no guide rate. Best route: Wisconsin and Minnesota conservation reports. |
| UQ-223 | partly answered | **Update (EQT-091):** partly answered. One Sunday column (10 April 1927): West Side $3.50-$6.50 a week, North Side $5-$10 (Argyle Hotel $6.50-$16), Woodlawn $5. Open: Near North rooming district and the Black Belt. |
| UQ-238 | partly answered | **Update (EQT-091):** partly answered. American Express advertisement, Chicago Tribune 17 July 1927: 75c per $100, denominations $10-$100, sold at banks and express offices. No Chicago or Black-owned bank named. |
| UQ-246 | still open | **Update (EQT-091):** still open. Five Tribune hits 1925-29, news only. |
| UQ-250 | partly answered | **Update (EQT-091):** partly answered. Secondhand 18-foot canoe $25 (classified, 10 July 1927). Liveries open; no canoe record exists. |
| UQ-251 | narrowed | **Update (EQT-091):** narrowed. One OCR store line, "Chauffeurs' light weight uniforms and overcoats" (11 May 1927), suggests ready-made chauffeurs' uniforms sold in Chicago; not image-checked, no price. |
| UQ-260 | still open | **Update (EQT-091):** still open. Three dental searches (178 hits), no fee in snippets; best route the 148 "plates" hits image-read. |
| UQ-268 | partly answered | **Update (EQT-091):** partly answered. Neighbourhood vaudeville and picture house: 35c week nights, bargain matinees 25c, children 10c (7 April 1927). Children's street-car fare open. |
| UQ-272 | partly answered | **Update (EQT-091):** partly answered. Raklios: 25c chopped beefsteak special and 25c breakfast (35c with waitress service), coffee 5c (22 November 1927). Thompson's open. |
| UQ-273 | narrowed | **Update (EQT-091):** narrowed. Cemetery-lot advertisements (Rosehill) and a mourning-etiquette article found by OCR, no prices; "mourning veils" 0 hits. Best route: Gebhart (1928). |
| UQ-274 | narrowed | **Update (EQT-091):** narrowed. McElroy Co. (17 N. State) advertised storage with free cleaning and glazing, bonded messenger and insurance but no rate (23 May 1927). |
| UQ-275 | narrowed | **Update (EQT-091):** narrowed. Peacock synthetic pearls $5 (OCR lead, 24 June); Milgrim Paris-model clearance $35 (image). Best route: December Peacock advertisements image-read. |
| UQ-277 | partly answered | **Update (EQT-091):** partly answered. Sable ready-made in Chicago: Paullin's blended Hudson's Bay sable coat $3,000 reduced to $1,875 (3 January 1927); a Russian sable coat reported at $25,000 (OCR) bought by Mrs. Samuel Insull (28 July). No fur chinchilla coat found. |
| UQ-280 | narrowed | **Update (EQT-091):** narrowed. About 14 private-chauffeur situations-wanted notices (25 July 1927, image) state no wage; several offer combined houseman or butler work. Best route: the employers' help-wanted column, image-read. |
| UQ-281 | still open | **Update (EQT-091):** still open. 107 Tribune hits (Duesenberg, Rolls-Royce) not examined; best route the January 1927 Automobile Show issues. |
| UQ-284 | partly answered | **Update (EQT-091):** partly answered. Hardinge burner installed with 1,000-gallon tank $1,000 ($100 + $100 + $72 a month for 12 months), others from $761 (15 March 1927). Fuel-oil price open. |
| UQ-285 | still open | **Update (EQT-091):** still open. Two "extra fare" hits give no amount. Best route: Official Guide 1927. |

