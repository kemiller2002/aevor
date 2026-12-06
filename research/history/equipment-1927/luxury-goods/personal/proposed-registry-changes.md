# Proposed registry changes: luxury goods, personal (EQT-084)

These are proposals only, and research agents do not edit `registry/records/*.json`.

**IDs.** Provisional IDs (SRC-CLO-NEW-1, EQ-PER-NEW-2, PR-DOM-NEW-3 and so on) are for the integrator to replace with real IDs, including inside other objects. Provisional IDs are numbered per target file and prefix. SRC-CLO-NEW-n sources are cited from personal-possessions and domestic records too.

**Validation.** Every object below was generated and checked by `build.py` (in the task scratchpad, `EQT-084/scripts/`):
- each object validates against `registry/equipment.schema.json`, with provisional IDs temporarily mapped to real-format IDs
- every referenced existing ID (EQ-CLO-0030, EQ-ECO-0002, SRC-EDG-005 and others) exists
- no new source URL duplicates a registered source

**Overlap with EQT-085.** The sibling task's proposals (`luxury-goods/lifestyle/`) also propose the Chicago Tribune issue of 13 March 1927 (`per_chicago-daily-tribune_1927-03-13_86_11`) as a source. Here that issue is SRC-DOM-NEW-1, cited for Mandel Brothers' rugs and china. If the integrator accepts EQT-085's source first, use its ID and add this summary's rug and china content to it.

**Notes on the content.**
- Labour time in price notes uses the NICB unskilled male rate (historical-economics.md §2.6): $24.13 a week, 49 cents an hour, about $1,206 for a 50-week year.
- `gameDesignNotes` on new records reads only "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)".
- New subcategory: `dining` in domestic-and-institutional (sterling and china). Use `furniture` instead if the integrator prefers not to add one.

Counts:
- clothing.json: 16 sources, 5 equipment, 20 priceObservations, 2 availabilityObservations, 7 relationships
- personal-possessions.json: 8 sources, 2 equipment, 13 priceObservations, 1 availabilityObservations, 3 relationships
- domestic-and-institutional.json: 6 sources, 3 equipment, 8 priceObservations, 1 availabilityObservations, 3 relationships
- transportation.json: 3 sources, 1 equipment, 3 priceObservations, 0 availabilityObservations, 1 relationships
- Edits to existing records: 7 field edits on 6 records (section at the end)

## clothing.json

### New sources (16)

```json
{
  "id": "SRC-CLO-NEW-1",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-08-08 (advertisements)",
  "publicationDate": "1927-08-08",
  "sourceType": "primary-advertisement",
  "accessLevel": "pages-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-08-08_86_188",
  "summary": "Miller & Co., 616 S. Michigan Ave., '19th Annual August Sale' of fur coats: mink $1,250 reduced to $695, $1,500 to $895, $2,200 to $1,495, $3,000 to $1,950; ermine coats ($850-$1,750 regular) at $650; raccoon from $195 ('Sorority' models); Hudson seal (dyed muskrat) from $235; 'Jap mink' and weasel from $375; sample coats up to $350 at $195. Carson Pirie Scott on the same page: squirrel coats $500; girls' 'Mendoza beaver' (dyed coney) coats $60-$75.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "Sale prices against stated 'regular' prices; regular prices are the seller's claim.",
  "locator": "page 12 (image n11); Page image checked for the prices cited.",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-CLO-NEW-2",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-06-16 (advertisements)",
  "publicationDate": "1927-06-16",
  "sourceType": "primary-advertisement",
  "accessLevel": "pages-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-06-16_86_143",
  "summary": "Lebolt & Co., 27 N. State St. ('importers of precious stones', with New York and Paris houses): emerald- and navette-cut diamond rings $325-$25,000; platinum diamond rings $135-$10,000; platinum diamond brooches $135-$5,000; platinum-top diamond bracelets $40-$250; fine platinum diamond bracelets $725-$16,000.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "Ranges only; the upper figures are 'up to' prices for single pieces and say nothing about how often they sold.",
  "locator": "page 6 (image n5); Page image checked for the prices cited.",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-CLO-NEW-3",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-01-12 (advertisements)",
  "publicationDate": "1927-01-12",
  "sourceType": "primary-advertisement",
  "accessLevel": "pages-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-01-12_86_10",
  "summary": "The Fair (State, Adams and Dearborn): Hudson seal coats formerly $425 now $345, '$86.25 down, $10.35 a week', '25% down, balance in 25 weekly payments' (86.25 + 25 x 10.35 = 345, no surcharge shown). The same issue's toilet-goods advertising lists imported perfumes by Coty, Caron, Houbigant, Bourjois, Rigaud, Vigny, D'Orsay, Lenthéric, Volnay, Gabilla, Lionceau and Corday.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "One department store's terms; whether a carrying charge was added at signing is not stated.",
  "locator": "image n8; Page image checked for the prices cited.",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-CLO-NEW-4",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-01-16 (advertisements)",
  "publicationDate": "1927-01-16",
  "sourceType": "primary-advertisement",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-01-16_86_3",
  "summary": "David Adler, 169 N. Michigan Ave.: 'Mink Coats, finest quality, all lengths. Prices—$875, $1,075, $1,275, $1,475.'",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "OCR text only; digits not checked against the page image.",
  "locator": "page n66 (OCR)",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-CLO-NEW-5",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-03-06 (advertisements)",
  "publicationDate": "1927-03-06",
  "sourceType": "primary-advertisement",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-03-06_86_10",
  "summary": "Sunday fur advertisements: 'Buy your fur coat on our deferred payment plan; we will hold the coat in our fur storage' with a down payment (pony, muskrat, caracul, raccoon listed). The Fair's rug department in the same issue offers Chinese rugs on 'terms as low as $5.00 per month—no interest—no extra charges'.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "OCR text only; digits not checked against the page image. The furrier's name and exact down payment are garbled.",
  "locator": "pages n135 (furs), n56 and n76 (rugs) (OCR)",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-CLO-NEW-6",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-03-23 (advertisements)",
  "publicationDate": "1927-03-23",
  "sourceType": "primary-advertisement",
  "accessLevel": "pages-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-03-23_86_70",
  "summary": "Maurice L. Rothschild: 'customized' topcoats at $65 offering 'everything the $150 custom tailor can give you'; customized suits $65, $75, $85, $95. Chas. A. Stevens & Bros.: an antique Etruscan carved bloodstone Medusa head $100; Stevens' own perfumes 'made in France' $3.50 to $30. Johnson & Harwood: 'reproductions of Parisian models', frocks $29.50-$75 (featured at $49.50). The Fair (same issue, furniture advertisement): smoker's humidor $29.75.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "The humidor price is OCR only (page n19); the other prices were checked on page image n4.",
  "locator": "page 5 (image n4); humidor page n19 (OCR)",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-CLO-NEW-7",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-12-16 (advertisements)",
  "publicationDate": "1927-12-16",
  "sourceType": "primary-advertisement",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-12-16_86_300",
  "summary": "Christmas-season advertisement: '$2,200 mink coats, reduced today $1,650'; squirrel and weasel coats ($395); 'imported frocks to $145'.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "OCR text only; digits not checked against the page image. Seller not legible in the OCR.",
  "locator": "page n11 (OCR)",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-CLO-NEW-8",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-04-20 (advertisements)",
  "publicationDate": "1927-04-20",
  "sourceType": "primary-advertisement",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-04-20_86_94",
  "summary": "C. D. Peacock: 'the famous Peacock Diamond Ring, admired and preferred for ninety years', $100 and up.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "OCR text only; digits not checked against the page image.",
  "locator": "page n12 (OCR)",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-CLO-NEW-9",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-04-17 (advertisements)",
  "publicationDate": "1927-04-17",
  "sourceType": "primary-advertisement",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-04-17_86_16",
  "summary": "Loftis Bros. & Co., 'the Old Reliable Credit Jewelers', 108 N. State St. and branch stores: diamonds and watches for cash or on weekly credit, with example terms of $1.75 and $5.00 a week.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "OCR text only; digits not checked against the page image.",
  "locator": "page n157 (OCR)",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-CLO-NEW-10",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-05-01 (advertisements)",
  "publicationDate": "1927-05-01",
  "sourceType": "primary-advertisement",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-05-01_86_18",
  "summary": "Fur storage advertisement: 'Largest cold storage vaults, with a capacity for 18,000 coats; freezing cold dry air; 18-ton capacity ice plant; average temperature 28°'. Other spring issues carry fur-storage notices by Marshall Field & Co. and other stores.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "OCR text only; digits not checked against the page image. No storage rate is given.",
  "locator": "page n120 (OCR)",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-CLO-NEW-11",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-03-02 (advertisements)",
  "publicationDate": "1927-03-02",
  "sourceType": "primary-advertisement",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-03-02_86_52",
  "summary": "Customized-suit advertisement (apparently Carson Pirie Scott): 'There are a few $150 custom tailors in the city—even they can't do a better job'; British woollens, customized.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "OCR text only; digits not checked against the page image. Seller's name partly garbled; price of the customized suit not legible.",
  "locator": "page n1 (OCR)",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-CLO-NEW-12",
  "authorOrInstitution": "Jewelers' Circular Publishing Co.",
  "title": "The Jewelers' Circular, 19 January 1927: 'Not Oriental Pearls'",
  "publicationDate": "1927-01-19",
  "sourceType": "primary-trade-journal",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/sim_jck_1927-01-19_93_25",
  "summary": "Dallas case: a jeweller who 'by honest mistake' bought and sold Japanese cultured pearls as genuine Oriental pearls. Two necklaces sold to Taber Mfg. Co. at $1,500 and $1,800 were resold for $2,600 and $3,600 before being questioned; testimony that cultured pearls 'have neither the weight, luster, and beauty of Oriental pearls' yet only an expert could distinguish them. The same 1927 volume carries K. Mikimoto's trade advertisements for cultured pearls (New York office at 535 Fifth Ave. from early 1927).",
  "reliability": "National jewellery trade weekly; reports court testimony.",
  "limitations": "OCR text only; digits not checked against the page image. Texas, not Chicago.",
  "locator": "page n28 (OCR)",
  "geography": "Dallas, Texas; national trade"
}
```

```json
{
  "id": "SRC-CLO-NEW-13",
  "authorOrInstitution": "Jewelers' Circular Publishing Co.",
  "title": "The Jewelers' Circular, 26 January 1927 (review of 1926)",
  "publicationDate": "1927-01-26",
  "sourceType": "primary-trade-journal",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/sim_jck_1927-01-26_93_26",
  "summary": "Trade review: one of 'the particularly bright spots in 1926 was the abolition, on Feb. 26, 1926, of the jewelry excise tax of 5 per cent', credited to the American National Retail Jewelers' Association tax committee.",
  "reliability": "Trade weekly; the date matches the Revenue Act of 1926.",
  "limitations": "OCR text only; digits not checked against the page image.",
  "locator": "page n30 (OCR)",
  "geography": "United States"
}
```

```json
{
  "id": "SRC-CLO-NEW-14",
  "authorOrInstitution": "Jewelers' Circular Publishing Co.",
  "title": "The Jewelers' Circular, 15 June 1927",
  "publicationDate": "1927-06-15",
  "sourceType": "primary-trade-journal",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/sim_jck_1927-06-15_94_20",
  "summary": "Report that C. D. Peacock, Inc. (founded 1837) opened its new store in the Palmer House building at State and Monroe streets on 6 June 1927: marble, walnut cases, crystal chandeliers, and a bronze elevator to the third-floor 'Silver Salon' gift department. Separate item: a United States customs sale of seized cut diamonds, lots of 188.88 carats ('home value' $21,136), 440.26 carats ($81,149) and 47.75 carats ($10,626).",
  "reliability": "Trade weekly with a Chicago correspondent.",
  "limitations": "OCR text only; digits not checked against the page image.",
  "locator": "pages n20 (Peacock), n22 (customs sale) (OCR)",
  "geography": "Chicago; New York (customs sale)"
}
```

```json
{
  "id": "SRC-CLO-NEW-15",
  "authorOrInstitution": "Hearst Corporation",
  "title": "Harper's Bazar, November 1927 (Lord & Taylor advertisement)",
  "publicationDate": "1927-11-01",
  "sourceType": "primary-advertisement",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/sim_harpers-bazaar_1927-11",
  "summary": "Lord & Taylor, New York: a Chanel in white crystal-beaded chiffon at $250, 'other gowns $75 to $325'; a Louiseboulanger frock $225; a 'copy of Premet's' metal-cloth evening wrap $395; misses' gowns $39.50-$225.",
  "reliability": "New York store in a national fashion monthly; a comparator, not Chicago evidence.",
  "limitations": "OCR text only; digits not checked against the page image. Whether the 'Chanel' was an original or a licensed reproduction is not stated.",
  "locator": "page n12 (OCR)",
  "geography": "New York (comparator)"
}
```

```json
{
  "id": "SRC-CLO-NEW-16",
  "authorOrInstitution": "United States Congress",
  "title": "The Statutes at Large of the United States, vol. 44 part 1: The Code of the Laws of the United States (in force December 7, 1925)",
  "publicationDate": "1926-12-06",
  "sourceType": "primary-legislation",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/sim_united-states-united-states-statutes-at-large_december-7-1925-december-6-1926_44",
  "summary": "Title 26: the 1924 excise sections (26 USC 881-887, from the Revenue Act of 2 June 1924) with their repeal by the Revenue Act of 26 February 1926 (c. 27, s. 1200, 44 Stat. 125); the 1924 Act had taxed jewellery, precious stones and watches over $30 ($60 for watches) at 5 per cent, sculpture and paintings at 5 per cent, and humidors and meerschaum or amber pipes and holders at 10 per cent. Title 19 s. 121 reprints the Tariff Act of 1922: jewellery including cigarette and vanity cases 80 per cent; unset pearls and cut diamonds 20 per cent; Oriental hand-made rugs 55 per cent; dressed furs 25 per cent and fur manufactures 40 per cent; perfumery 40 cents a pound plus 75 per cent; articles of gold, silver or platinum 60 per cent; original paintings and antiquities over 100 years old free.",
  "reliability": "Official codification.",
  "limitations": "OCR text only; digits not checked against the page image. Some rates (decorated china) were illegible and are not used.",
  "locator": "Title 19 s. 121; Title 26 ss. 881-887 (OCR)",
  "geography": "United States"
}
```

### New equipment records (5)

```json
{
  "id": "EQ-CLO-NEW-1",
  "recordKind": "type",
  "registryClass": "historical",
  "temporalClass": "primary",
  "canonicalName": "Luxury fur coat: mink, ermine, sable, chinchilla, Hudson seal and raccoon",
  "alternativeNames": [
    "mink coat",
    "ermine wrap",
    "Hudson seal coat",
    "raccoon coat"
  ],
  "periodTerminology": [
    "Hudson seal (dyed muskrat)",
    "Jap mink",
    "August fur sale",
    "deferred payment plan"
  ],
  "category": "clothing",
  "subcategory": "outerwear",
  "description": "Full-length fur coats of costly pelts sold by Chicago furriers and department stores. Mink was the standard luxury fur: Miller & Co. on Michigan Avenue listed regular prices of $1,250 to $3,000 and David Adler $875 to $1,475 in 1927. Ermine ran $850 to $1,750 and was cut to $650 in the August sale. Hudson seal, which was dyed and plucked muskrat sold under a seal name, cost $235 to $425. Raccoon was the college coat at about $195 to $550, and squirrel about $500. Sable and chinchilla belong to the class, but no 1927 Chicago coat price for them was found. Furs were sold in summer 'August sales', on deferred-payment plans with the coat held in the furrier's storage until paid for, and on department-store weekly terms. Dyed coney and marmot imitations (EQ-CLO-0030) gave the look for a tenth of the price.",
  "introduction": {
    "date": "1927-01-16",
    "circa": false,
    "note": "Earliest 1927 Chicago price seen; the class long predates 1927."
  },
  "availability": {
    "classification": "uncommon",
    "existedIn1927": "yes",
    "chicagoAvailability": "documented",
    "geographicNotes": null,
    "basis": "Chicago Tribune 1927 advertisements by Michigan Avenue and State Street furriers and department stores give prices for mink, ermine, Hudson seal, raccoon and squirrel."
  },
  "confidence": "directly-documented",
  "citations": [
    {
      "sourceId": "SRC-CLO-NEW-1",
      "locator": "page 12",
      "supports": "Mink, ermine, raccoon, Hudson seal and Jap mink prices; August sale"
    },
    {
      "sourceId": "SRC-CLO-NEW-4",
      "locator": "page n66",
      "supports": "Mink coats $875-$1,475"
    },
    {
      "sourceId": "SRC-CLO-NEW-3",
      "locator": "image n8",
      "supports": "Hudson seal $345 on weekly terms"
    },
    {
      "sourceId": "SRC-CLO-NEW-5",
      "locator": "page n135",
      "supports": "Deferred payment plan with the coat held in storage"
    },
    {
      "sourceId": "SRC-CLO-NEW-7",
      "locator": "page n11",
      "supports": "$2,200 mink reduced to $1,650 in December"
    }
  ],
  "unresolvedQuestions": [
    "Prices of sable and chinchilla coats in Chicago in 1927.",
    "Furriers' interest or carrying charges on deferred payment, if any beyond the advertised 'no interest' plans."
  ],
  "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)"
}
```

```json
{
  "id": "EQ-CLO-NEW-2",
  "recordKind": "category",
  "registryClass": "historical",
  "temporalClass": "primary",
  "canonicalName": "Fine diamond and platinum jewellery: rings, brooches and bracelets",
  "alternativeNames": [
    "platinum diamond ring",
    "diamond bar pin",
    "diamond bracelet"
  ],
  "periodTerminology": [
    "platinum-top",
    "navette-cut",
    "emerald-cut",
    "dinner ring"
  ],
  "category": "clothing",
  "subcategory": "jewelry-and-watches",
  "description": "Platinum and white-gold settings with diamonds, emeralds and sapphires, sold by State Street jewellers such as C. D. Peacock, Lebolt & Co. and Spaulding & Co. In June 1927 Lebolt advertised diamond rings at $135 to $25,000, platinum diamond brooches at $135 to $5,000, and fine platinum diamond bracelets at $725 to $16,000. Cheaper 'platinum-top' bracelets ran $40 to $250. Peacock opened a new marble-and-walnut store in the Palmer House building on 6 June 1927 and advertised its 'Peacock Diamond Ring' from $100. Credit jewellers such as Loftis Bros. sold diamonds on weekly payments. There was no federal excise on jewellery in 1927: the 5 per cent tax on jewellery, precious stones and watches had been repealed on 26 February 1926. Imported jewellery paid 80 per cent duty, and cut diamonds paid 20 per cent.",
  "introduction": {
    "date": "1927-06-16",
    "circa": false,
    "note": "Date of the Lebolt price range; the goods long predate 1927."
  },
  "availability": {
    "classification": "specialist",
    "existedIn1927": "yes",
    "chicagoAvailability": "documented",
    "geographicNotes": null,
    "basis": "Chicago jewellers' advertisements and trade-journal reports of Chicago stores."
  },
  "confidence": "directly-documented",
  "citations": [
    {
      "sourceId": "SRC-CLO-NEW-2",
      "locator": "page 6",
      "supports": "Lebolt price ranges"
    },
    {
      "sourceId": "SRC-CLO-NEW-8",
      "locator": "page n12",
      "supports": "Peacock diamond ring from $100"
    },
    {
      "sourceId": "SRC-CLO-NEW-14",
      "locator": "page n20",
      "supports": "Peacock's new Palmer House store opened 6 June 1927"
    },
    {
      "sourceId": "SRC-CLO-NEW-9",
      "locator": "page n157",
      "supports": "Credit jewellers' weekly terms"
    },
    {
      "sourceId": "SRC-CLO-NEW-13",
      "locator": "page n30",
      "supports": "Jewellery excise abolished 26 February 1926"
    },
    {
      "sourceId": "SRC-CLO-NEW-16",
      "locator": "Title 26 ss. 881-887; Title 19 s. 121",
      "supports": "Repealed 1924 excise; 1922 tariff rates"
    },
    {
      "sourceId": "SRC-EDG-005",
      "locator": "Revenue Act of 1921, s. 905",
      "supports": "Earlier 5 per cent jewellery excise (1922-24)"
    }
  ],
  "unresolvedQuestions": [
    "How many Chicago households owned jewellery above the old $30 excise threshold.",
    "Which Chicago jewellers sold on credit besides the specialist credit houses."
  ],
  "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)"
}
```

```json
{
  "id": "EQ-CLO-NEW-3",
  "recordKind": "type",
  "registryClass": "historical",
  "temporalClass": "primary",
  "canonicalName": "Pearl necklace: natural (Oriental) and Japanese cultured",
  "alternativeNames": [
    "string of pearls",
    "pearl rope",
    "pearl choker"
  ],
  "periodTerminology": [
    "Oriental pearls",
    "Japanese cultured pearls",
    "Mikimoto pearls"
  ],
  "category": "clothing",
  "subcategory": "jewelry-and-watches",
  "description": "A strand of real pearls was a leading jewel of the 1920s. Natural pearls were sold in the trade as 'Oriental' pearls. Japanese cultured pearls, made by K. Mikimoto, were sold openly to the American trade in 1927: they won a grand prize at the 1926 Sesqui-Centennial Exposition, and Mikimoto opened a New York office in early 1927. A Dallas lawsuit reported in January 1927 turned on two necklaces sold as Oriental pearls at $1,500 and $1,800. They were resold for $2,600 and $3,600 before being found to be cultured. Testimony said cultured pearls lacked the weight and lustre of natural ones, yet only an expert could tell them apart. Gem-testing laboratories were being set up in Europe for this purpose. Chicago's Lebolt & Co. advertised itself as the city's largest importer of pearls. Imitation 'indestructible' pearls at about $3 (EQ-CLO-0073) gave the look at a tiny fraction of the cost.",
  "introduction": {
    "date": "1927-01-19",
    "circa": false,
    "note": "Cultured pearls already in American trade by 1926-27; natural pearls long established."
  },
  "availability": {
    "classification": "rare",
    "existedIn1927": "yes",
    "chicagoAvailability": "inferred",
    "geographicNotes": null,
    "basis": "No Chicago price for a real-pearl necklace was found; Lebolt's pearl advertising and the national trade press establish the trade."
  },
  "confidence": "independently-corroborated",
  "citations": [
    {
      "sourceId": "SRC-CLO-NEW-12",
      "locator": "page n28",
      "supports": "Dallas cultured-pearl case and prices"
    },
    {
      "sourceId": "SRC-CLO-NEW-2",
      "locator": "page 6",
      "supports": "Lebolt as Chicago importer of precious stones"
    },
    {
      "sourceId": "SRC-CLO-NEW-16",
      "locator": "Title 19 s. 121, par. 1429",
      "supports": "Unset pearls dutiable at 20 per cent"
    }
  ],
  "unresolvedQuestions": [
    "A Chicago retail price for a natural or cultured pearl necklace in 1927.",
    "Whether Chicago jewellers stocked cultured pearls openly, and under what name."
  ],
  "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)"
}
```

```json
{
  "id": "EQ-CLO-NEW-4",
  "recordKind": "type",
  "registryClass": "historical",
  "temporalClass": "primary",
  "canonicalName": "Paris model gown and licensed copy",
  "alternativeNames": [
    "imported model",
    "Paris original",
    "copy of a Paris model"
  ],
  "periodTerminology": [
    "Paris model",
    "reproduction of a Parisian model",
    "copy of Premet's"
  ],
  "category": "clothing",
  "subcategory": "womenswear",
  "description": "Imported couture dresses and their American copies. Chicago stores sold 'imported frocks to $145' at Christmas 1927 and 'reproductions of Parisian models' at $29.50 to $75 (Johnson & Harwood, March 1927). In New York, Lord & Taylor priced a Chanel beaded chiffon at $250, other gowns at $75 to $325, a Louiseboulanger frock at $225, and a 'copy of Premet's' evening wrap at $395. The distance between the Paris original, the store copy and the $10 to $20 home-sewn or mail-order version (EQ-CLO-0075) was the point of the purchase.",
  "introduction": {
    "date": "1927-03-23",
    "circa": false,
    "note": "Earliest 1927 Chicago reference found."
  },
  "availability": {
    "classification": "uncommon",
    "existedIn1927": "yes",
    "chicagoAvailability": "documented",
    "geographicNotes": null,
    "basis": "Chicago advertisements for imported frocks and reproductions; New York prices as comparator."
  },
  "confidence": "directly-documented",
  "citations": [
    {
      "sourceId": "SRC-CLO-NEW-6",
      "locator": "page 5",
      "supports": "Reproductions of Parisian models $29.50-$75"
    },
    {
      "sourceId": "SRC-CLO-NEW-7",
      "locator": "page n11",
      "supports": "Imported frocks to $145"
    },
    {
      "sourceId": "SRC-CLO-NEW-15",
      "locator": "page n12",
      "supports": "New York prices for Chanel and other couture and copies"
    }
  ],
  "unresolvedQuestions": [
    "Prices of Paris model gowns at Marshall Field's or Saks in Chicago in 1927.",
    "Whether Chicago stores bought models under licence or copied them without one."
  ],
  "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)"
}
```

```json
{
  "id": "EQ-CLO-NEW-5",
  "recordKind": "type",
  "registryClass": "historical",
  "temporalClass": "primary",
  "canonicalName": "Cold-storage fur vault service",
  "alternativeNames": [
    "fur storage"
  ],
  "periodTerminology": [
    "cold dry-air storage"
  ],
  "category": "clothing",
  "subcategory": "tailoring",
  "description": "Summer storage of fur coats in refrigerated vaults, against moths and heat, offered by department stores and furriers. Marshall Field's advertised fur storage, and one Chicago vault claimed room for 18,000 coats at an average of 28 degrees. Furriers held coats bought on deferred payment in their own storage until paid for. The 1927 storage rate was not found.",
  "introduction": {
    "date": "1927-05-01",
    "circa": false,
    "note": "Date of the vault advertisement read; the service long predates 1927."
  },
  "availability": {
    "classification": "commercially-available",
    "existedIn1927": "yes",
    "chicagoAvailability": "documented",
    "geographicNotes": null,
    "basis": "Chicago storage advertisements, spring 1927."
  },
  "confidence": "directly-documented",
  "citations": [
    {
      "sourceId": "SRC-CLO-NEW-10",
      "locator": "page n120",
      "supports": "Vault for 18,000 coats"
    },
    {
      "sourceId": "SRC-CLO-NEW-5",
      "locator": "page n135",
      "supports": "Coat held in the furrier's storage under deferred payment"
    }
  ],
  "unresolvedQuestions": [
    "Fur storage rates in Chicago in 1927 (a percentage of valuation or a flat fee)."
  ],
  "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)"
}
```

### Price observations (20)

```json
{
  "id": "PR-CLO-NEW-1",
  "equipmentId": "EQ-CLO-NEW-1",
  "itemAsListed": "Mink coats, August sale (regular $1,250-$3,000)",
  "amount": 695,
  "amountHigh": 1950,
  "currency": "USD",
  "unit": "coat",
  "priceType": "retail",
  "date": "1927-08-08",
  "place": "Chicago",
  "seller": "Miller & Co., 616 S. Michigan Ave.",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-CLO-NEW-1",
  "locator": "page 12",
  "notes": "Four sale prices: $695, $895, $1,495, $1,950. Labour time: 1,418 hours or 28.8 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour); 0.58 years, to 3,980 hours or 80.8 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour); 1.62 years."
}
```

```json
{
  "id": "PR-CLO-NEW-2",
  "equipmentId": "EQ-CLO-NEW-1",
  "itemAsListed": "Mink coats, regular price before the sale",
  "amount": 1250,
  "amountHigh": 3000,
  "currency": "USD",
  "unit": "coat",
  "priceType": "retail",
  "date": "1927-08-08",
  "place": "Chicago",
  "seller": "Miller & Co., 616 S. Michigan Ave.",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-CLO-NEW-1",
  "locator": "page 12",
  "notes": "Regular prices are the seller's stated former prices. Labour time: 2,551 hours or 51.8 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour); 1.04 years, to 6,122 hours or 124.3 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour); 2.49 years."
}
```

```json
{
  "id": "PR-CLO-NEW-3",
  "equipmentId": "EQ-CLO-NEW-1",
  "itemAsListed": "Ermine coats, August sale (regular $850-$1,750)",
  "amount": 650,
  "currency": "USD",
  "unit": "coat",
  "priceType": "retail",
  "date": "1927-08-08",
  "place": "Chicago",
  "seller": "Miller & Co., 616 S. Michigan Ave.",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-CLO-NEW-1",
  "locator": "page 12",
  "notes": "Single sale price. Labour time: 1,327 hours or 26.9 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour); 0.54 years."
}
```

```json
{
  "id": "PR-CLO-NEW-4",
  "equipmentId": "EQ-CLO-NEW-1",
  "itemAsListed": "Hudson seal coats, from",
  "amount": 235,
  "currency": "USD",
  "unit": "coat",
  "priceType": "retail",
  "date": "1927-08-08",
  "place": "Chicago",
  "seller": "Miller & Co., 616 S. Michigan Ave.",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-CLO-NEW-1",
  "locator": "page 12",
  "notes": "Hudson seal is dyed muskrat. Labour time: 480 hours or 9.7 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-CLO-NEW-5",
  "equipmentId": "EQ-CLO-NEW-1",
  "itemAsListed": "Raccoon coats ('Sorority' models), reduced to",
  "amount": 195,
  "currency": "USD",
  "unit": "coat",
  "priceType": "retail",
  "date": "1927-08-08",
  "place": "Chicago",
  "seller": "Miller & Co., 616 S. Michigan Ave.",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-CLO-NEW-1",
  "locator": "page 12",
  "notes": "Regular prices up to $550 stated. Labour time: 398 hours or 8.1 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-CLO-NEW-6",
  "equipmentId": "EQ-CLO-NEW-1",
  "itemAsListed": "Mink coats, finest quality, all lengths",
  "amount": 875,
  "amountHigh": 1475,
  "currency": "USD",
  "unit": "coat",
  "priceType": "retail",
  "date": "1927-01-16",
  "place": "Chicago",
  "seller": "David Adler, 169 N. Michigan Ave.",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-CLO-NEW-4",
  "locator": "page n66",
  "notes": "Four prices: $875, $1,075, $1,275, $1,475. OCR text only; digits not checked against the page image. Labour time: 1,786 hours or 36.3 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour); 0.73 years, to 3,010 hours or 61.1 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour); 1.22 years."
}
```

```json
{
  "id": "PR-CLO-NEW-7",
  "equipmentId": "EQ-CLO-NEW-1",
  "itemAsListed": "Hudson seal coats, formerly $425",
  "amount": 345,
  "currency": "USD",
  "unit": "coat",
  "priceType": "retail",
  "date": "1927-01-12",
  "place": "Chicago",
  "seller": "The Fair",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-CLO-NEW-3",
  "locator": "image n8",
  "notes": "Terms: $86.25 down and $10.35 a week for 25 weeks, which equals the cash price. Labour time: 704 hours or 14.3 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-CLO-NEW-8",
  "equipmentId": "EQ-CLO-NEW-1",
  "itemAsListed": "Squirrel coats",
  "amount": 500,
  "currency": "USD",
  "unit": "coat",
  "priceType": "retail",
  "date": "1927-08-08",
  "place": "Chicago",
  "seller": "Carson Pirie Scott & Co.",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-CLO-NEW-1",
  "locator": "page 12",
  "notes": "Department-store price. Labour time: 1,020 hours or 20.7 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-CLO-NEW-9",
  "equipmentId": "EQ-CLO-NEW-2",
  "itemAsListed": "Emerald and navette-cut diamond rings",
  "amount": 325,
  "amountHigh": 25000,
  "currency": "USD",
  "unit": "ring",
  "priceType": "retail",
  "date": "1927-06-16",
  "place": "Chicago",
  "seller": "Lebolt & Co., 27 N. State St.",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-CLO-NEW-2",
  "locator": "page 6",
  "notes": "Range only. Labour time: 663 hours or 13.5 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour), to 51,020 hours or 1,036.1 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour); 20.72 years."
}
```

```json
{
  "id": "PR-CLO-NEW-10",
  "equipmentId": "EQ-CLO-NEW-2",
  "itemAsListed": "Platinum diamond rings",
  "amount": 135,
  "amountHigh": 10000,
  "currency": "USD",
  "unit": "ring",
  "priceType": "retail",
  "date": "1927-06-16",
  "place": "Chicago",
  "seller": "Lebolt & Co., 27 N. State St.",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-CLO-NEW-2",
  "locator": "page 6",
  "notes": "Range only. Labour time: 276 hours or 5.6 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour), to 20,408 hours or 414.4 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour); 8.29 years."
}
```

```json
{
  "id": "PR-CLO-NEW-11",
  "equipmentId": "EQ-CLO-NEW-2",
  "itemAsListed": "Fine platinum diamond bracelets",
  "amount": 725,
  "amountHigh": 16000,
  "currency": "USD",
  "unit": "bracelet",
  "priceType": "retail",
  "date": "1927-06-16",
  "place": "Chicago",
  "seller": "Lebolt & Co., 27 N. State St.",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-CLO-NEW-2",
  "locator": "page 6",
  "notes": "Range only; 'platinum-top' bracelets $40-$250 in the same advertisement. Labour time: 1,480 hours or 30.0 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour); 0.60 years, to 32,653 hours or 663.1 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour); 13.26 years."
}
```

```json
{
  "id": "PR-CLO-NEW-12",
  "equipmentId": "EQ-CLO-NEW-2",
  "itemAsListed": "Platinum diamond brooches",
  "amount": 135,
  "amountHigh": 5000,
  "currency": "USD",
  "unit": "brooch",
  "priceType": "retail",
  "date": "1927-06-16",
  "place": "Chicago",
  "seller": "Lebolt & Co., 27 N. State St.",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-CLO-NEW-2",
  "locator": "page 6",
  "notes": "Range only. Labour time: 276 hours or 5.6 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour), to 10,204 hours or 207.2 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour); 4.14 years."
}
```

```json
{
  "id": "PR-CLO-NEW-13",
  "equipmentId": "EQ-CLO-NEW-2",
  "itemAsListed": "Peacock Diamond Ring, $100 and up",
  "amount": 100,
  "currency": "USD",
  "unit": "ring",
  "priceType": "retail",
  "date": "1927-04-20",
  "place": "Chicago",
  "seller": "C. D. Peacock",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-CLO-NEW-8",
  "locator": "page n12",
  "notes": "Entry price only. OCR text only; digits not checked against the page image. Labour time: 204 hours or 4.1 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-CLO-NEW-14",
  "equipmentId": "EQ-CLO-NEW-2",
  "itemAsListed": "Lot of cut diamonds, 188.88 carats, seized goods ('home value')",
  "amount": 21136,
  "currency": "USD",
  "unit": "lot of 188.88 carats",
  "priceType": "estimate",
  "date": "1927-06-15",
  "place": "New York (United States customs)",
  "seller": "United States customs",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-CLO-NEW-14",
  "locator": "page n22",
  "notes": "About $112 a carat. Other lots: 440.26 ct at $81,149 (about $184 a carat); 47.75 ct at $10,626 (about $222 a carat). Customs valuation, not a retail price. OCR text only; digits not checked against the page image. Labour time: 43,135 hours or 875.9 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour); 17.52 years."
}
```

```json
{
  "id": "PR-CLO-NEW-15",
  "equipmentId": "EQ-CLO-NEW-3",
  "itemAsListed": "Two necklaces sold as 'genuine Oriental pearls' (found to be cultured)",
  "amount": 1500,
  "amountHigh": 1800,
  "currency": "USD",
  "unit": "necklace",
  "priceType": "retail",
  "date": "1927-01-19",
  "place": "Dallas, Texas",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-CLO-NEW-12",
  "locator": "page n28",
  "notes": "$1,500 and $1,800, paid by Taber Mfg. Co.; resold for $2,600 and $3,600. Prices reported in court testimony. OCR text only; digits not checked against the page image. Labour time: 3,061 hours or 62.2 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour); 1.24 years, to 3,673 hours or 74.6 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour); 1.49 years."
}
```

```json
{
  "id": "PR-CLO-NEW-16",
  "equipmentId": "EQ-CLO-NEW-4",
  "itemAsListed": "Reproductions of Parisian models (frocks)",
  "amount": 29.5,
  "amountHigh": 75,
  "currency": "USD",
  "unit": "frock",
  "priceType": "retail",
  "date": "1927-03-23",
  "place": "Chicago",
  "seller": "Johnson & Harwood",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-CLO-NEW-6",
  "locator": "page 5",
  "notes": "Featured model $49.50. Labour time: 60 hours or 1.2 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour), to 153 hours or 3.1 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-CLO-NEW-17",
  "equipmentId": "EQ-CLO-NEW-4",
  "itemAsListed": "Imported frocks, to",
  "amount": 145,
  "currency": "USD",
  "unit": "frock",
  "priceType": "retail",
  "date": "1927-12-16",
  "place": "Chicago",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-CLO-NEW-7",
  "locator": "page n11",
  "notes": "Upper figure only. OCR text only; digits not checked against the page image. Labour time: 296 hours or 6.0 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-CLO-NEW-18",
  "equipmentId": "EQ-CLO-NEW-4",
  "itemAsListed": "A Chanel in white crystal-beaded chiffon",
  "amount": 250,
  "currency": "USD",
  "unit": "gown",
  "priceType": "retail",
  "date": "1927-11-01",
  "place": "New York",
  "seller": "Lord & Taylor",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-CLO-NEW-15",
  "locator": "page n12",
  "notes": "New York comparator; other gowns $75-$325. OCR text only; digits not checked against the page image. Labour time: 510 hours or 10.4 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-CLO-NEW-19",
  "equipmentId": "EQ-CLO-0047",
  "itemAsListed": "'Customized' suits",
  "amount": 65,
  "amountHigh": 95,
  "currency": "USD",
  "unit": "suit",
  "priceType": "retail",
  "date": "1927-03-23",
  "place": "Chicago",
  "seller": "Maurice L. Rothschild",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-CLO-NEW-6",
  "locator": "page 5",
  "notes": "Four grades: $65, $75, $85, $95; the advertisement compares them with 'the $150 custom tailor'. Labour time: 133 hours or 2.7 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour), to 194 hours or 3.9 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-CLO-NEW-20",
  "equipmentId": "EQ-CLO-0047",
  "itemAsListed": "Custom tailor's suit (as stated in a ready-to-wear advertisement)",
  "amount": 150,
  "currency": "USD",
  "unit": "suit",
  "priceType": "retail",
  "date": "1927-03-23",
  "place": "Chicago",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-CLO-NEW-6",
  "locator": "page 5",
  "notes": "The custom-tailor price is a competitor's claim, not a tailor's own price list; a similar figure appears in a 2 March 1927 advertisement (SRC-CLO-NEW-11). Labour time: 306 hours or 6.2 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

### Availability observations (2)

```json
{
  "id": "AV-CLO-NEW-1",
  "equipmentId": "EQ-CLO-NEW-1",
  "region": "Chicago",
  "date": "1927-06-30",
  "population": "Wealthy and upper-middle-class women; Hudson seal and raccoon reached salaried households on weekly terms.",
  "classification": "uncommon",
  "basis": "Sold openly by Michigan Avenue furriers and State Street stores, cash or deferred payment; a mink coat cost one to two and a half years of unskilled wages.",
  "confidence": "directly-documented",
  "sourceIds": [
    "SRC-CLO-NEW-1",
    "SRC-CLO-NEW-4",
    "SRC-CLO-NEW-3"
  ],
  "notes": "Raccoon was advertised to college women as 'Sorority' models."
}
```

```json
{
  "id": "AV-CLO-NEW-2",
  "equipmentId": "EQ-CLO-NEW-2",
  "region": "Chicago",
  "date": "1927-06-30",
  "population": "Wealthy buyers; engagement-ring buyers of all classes at the low end.",
  "classification": "specialist",
  "basis": "State Street jewellers stocked fine diamond and platinum pieces from about $100 to $25,000; credit jewellers sold diamonds on weekly payments.",
  "confidence": "directly-documented",
  "sourceIds": [
    "SRC-CLO-NEW-2",
    "SRC-CLO-NEW-8",
    "SRC-CLO-NEW-9"
  ]
}
```

### Relationships (7)

```json
{
  "id": "REL-CLO-NEW-1",
  "from": "EQ-CLO-NEW-1",
  "to": "EQ-CLO-0030",
  "type": "alternative-to",
  "basis": "documented",
  "confidence": "directly-documented",
  "sourceIds": [
    "SRC-CLO-NEW-1"
  ],
  "note": "Dyed coney and marmot coats sold under names like 'Mendoza beaver', 'Sealine' and 'Marcoon' imitated mink, seal and raccoon at a tenth of the price; Carson Pirie Scott's $60-$75 girls' 'Mendoza beaver' coats appear on the same page as $695-$1,950 mink."
}
```

```json
{
  "id": "REL-CLO-NEW-2",
  "from": "EQ-CLO-NEW-1",
  "to": "EQ-CLO-NEW-5",
  "type": "maintenance-resource",
  "basis": "documented",
  "confidence": "directly-documented",
  "sourceIds": [
    "SRC-CLO-NEW-10",
    "SRC-CLO-NEW-5"
  ],
  "note": "Summer cold storage protected furs from moths and heat."
}
```

```json
{
  "id": "REL-CLO-NEW-3",
  "from": "EQ-CLO-NEW-1",
  "to": "EQ-ECO-0002",
  "type": "compatible-with",
  "basis": "documented",
  "confidence": "directly-documented",
  "sourceIds": [
    "SRC-CLO-NEW-3",
    "SRC-CLO-NEW-5"
  ],
  "note": "Fur coats were sold on weekly department-store terms (25 per cent down) and furriers' deferred-payment plans."
}
```

```json
{
  "id": "REL-CLO-NEW-4",
  "from": "EQ-CLO-NEW-3",
  "to": "EQ-CLO-0073",
  "type": "alternative-to",
  "basis": "documented",
  "confidence": "strongly-inferred",
  "sourceIds": [
    "SRC-CLO-NEW-12"
  ],
  "note": "Indestructible imitation pearls at about $3 and cultured pearls both stood in for natural pearls worth hundreds or thousands of dollars."
}
```

```json
{
  "id": "REL-CLO-NEW-5",
  "from": "EQ-CLO-NEW-2",
  "to": "EQ-ECO-0002",
  "type": "compatible-with",
  "basis": "documented",
  "confidence": "directly-documented",
  "sourceIds": [
    "SRC-CLO-NEW-9"
  ],
  "note": "Credit jewellers sold diamonds on weekly payments."
}
```

```json
{
  "id": "REL-CLO-NEW-6",
  "from": "EQ-CLO-0072",
  "to": "EQ-CLO-NEW-2",
  "type": "part-of",
  "basis": "inferred",
  "confidence": "strongly-inferred",
  "sourceIds": [
    "SRC-CLO-NEW-2",
    "SRC-CLO-NEW-8"
  ],
  "note": "The engagement ring is the most widely bought piece of the fine-jewellery category; Peacock's and Lebolt's prices start at $100-$135, against Sears' $62.25."
}
```

```json
{
  "id": "REL-CLO-NEW-7",
  "from": "EQ-CLO-NEW-4",
  "to": "EQ-CLO-0075",
  "type": "alternative-to",
  "basis": "inferred",
  "confidence": "strongly-inferred",
  "sourceIds": [
    "SRC-CLO-NEW-6"
  ],
  "note": "Home dressmaking from paper patterns copied the same Paris lines at a fraction of the price."
}
```

## personal-possessions.json

### New sources (8)

```json
{
  "id": "SRC-PER-NEW-1",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-02-26 (advertisements)",
  "publicationDate": "1927-02-26",
  "sourceType": "primary-advertisement",
  "accessLevel": "pages-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-02-26_86_49",
  "summary": "Mandel Brothers men's accessories: Dunhill lighters, plated silver small $10, gold and black leather large $17.50; cigarette case in sterling silver banded with gold $27; sterling belt buckle with black enamel $6; sterling money clip $2.95; amber cigarette holder with solid-gold bands $10; briar pipe $10.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "One store's gift selection.",
  "locator": "image n1; Page image checked for the prices cited.",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-PER-NEW-2",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-02-11 (advertisements)",
  "publicationDate": "1927-02-11",
  "sourceType": "primary-advertisement",
  "accessLevel": "pages-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-02-11_86_36",
  "summary": "Lebolt & Co.: men's strap watches $40 (14-karat white or green gold-filled case, 15-jewel Elgin, Illinois or Waltham movement); 'other nationally known makes—Hamilton, Longines and Vacheron Constantin—up to $300'. Marshall Field & Co. Store for Men on the same page: overcoats $45, $55, $65 and up.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "One jeweller's range.",
  "locator": "page 16 (image n15); Page image checked for the prices cited.",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-PER-NEW-3",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-04-13 (advertisements)",
  "publicationDate": "1927-04-13",
  "sourceType": "primary-advertisement",
  "accessLevel": "pages-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-04-13_86_88",
  "summary": "The Fair toilet goods: Caron 'Nuit de Noël' $26.35; Rigaud 'Un Air Embaumé' $3.00; D'Orsay 'Toujours Fidèle' $5.00; Coty Chypre or L'Origan $1.98. Easter frocks $39.75 and coats $49.75 on the same page.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "Bottle sizes are not stated, so prices are not comparable between brands.",
  "locator": "page 22 (image n21); Page image checked for the prices cited.",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-PER-NEW-4",
  "authorOrInstitution": "Condé Nast",
  "title": "Vogue, 1 May 1927 (Gruen advertisement)",
  "publicationDate": "1927-05-01",
  "sourceType": "primary-advertisement",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/sim_vogue_1927-05-01_69_9",
  "summary": "Gruen Guild diamond wristlets 'priced moderately at $75 upward, with a few extra fine pieces as high as $15,000'. Gruen advertisements in Vogue the same season (15 June 1927) price a Cartouche set with four diamonds at $85, a platinum-top Cartouche at $250, and a wristlet with 28 diamonds in iridium-platinum at $350.",
  "reliability": "National advertisement by the maker; sold through jewellers nationally.",
  "limitations": "OCR text only; digits not checked against the page image.",
  "locator": "page n158 (OCR)",
  "geography": "United States (comparator)"
}
```

```json
{
  "id": "SRC-PER-NEW-5",
  "authorOrInstitution": "Condé Nast",
  "title": "Vogue, 1 December 1927 (gift advertisements)",
  "publicationDate": "1927-12-01",
  "sourceType": "primary-advertisement",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/sim_vogue_1927-12-01_69_11",
  "summary": "Douglass lighter, standard $10, leather-covered $7.50-$17.50; Wadsworth-designed cigarette case in solid 14-karat rose gold $165, in sterling $35; International Sterling men's eleven-piece dresser set with razor and shaving brush in a brown buffalo-hide case, $167.",
  "reliability": "National advertisements.",
  "limitations": "OCR text only; digits not checked against the page image.",
  "locator": "pages n141 (lighter and case), n32 (dresser set) (OCR)",
  "geography": "United States (comparator)"
}
```

```json
{
  "id": "SRC-PER-NEW-6",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-04-29 (advertisements)",
  "publicationDate": "1927-04-29",
  "sourceType": "primary-advertisement",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-04-29_86_102",
  "summary": "Sheaffer advertisement: 'Regular Lifetime pen, $8.75', guaranteed for life.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "OCR text only; digits not checked against the page image.",
  "locator": "page n15 (OCR)",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-PER-NEW-7",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-04-01 (advertisements)",
  "publicationDate": "1927-04-01",
  "sourceType": "primary-advertisement",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-04-01_86_78",
  "summary": "Parker Duofold advertisement: '$7 is the first and last cost', with a 25-year guaranteed point and non-breakable Permanite barrel; Parker service station at 202 S. State St.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "OCR text only; digits not checked against the page image. The $5 Junior and Lady Duofold appear in the 11 April 1927 issue (OCR).",
  "locator": "OCR text",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-PER-NEW-8",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-03-11 (advertisements)",
  "publicationDate": "1927-03-11",
  "sourceType": "primary-advertisement",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-03-11_86_60",
  "summary": "Sheaffer desk sets 'prices $10 to $35, complete with Lifetime pens'; de luxe desk-set lamp $75; decorated single sets for ladies' desks $15.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "OCR text only; digits not checked against the page image.",
  "locator": "page n13 (OCR)",
  "geography": "Chicago"
}
```

### New equipment records (2)

```json
{
  "id": "EQ-PER-NEW-1",
  "recordKind": "type",
  "registryClass": "historical",
  "temporalClass": "primary",
  "canonicalName": "Imported French perfume",
  "alternativeNames": [
    "French perfume",
    "extract"
  ],
  "periodTerminology": [
    "imported perfumes",
    "toilet water"
  ],
  "category": "personal-possessions",
  "subcategory": "toiletries",
  "description": "Perfumes from the Paris houses, including Coty, Caron, Houbigant, Guerlain, Lenthéric, D'Orsay, Rigaud and Bourjois, sold at State Street department-store toilet-goods counters. In April 1927 The Fair priced Caron's 'Nuit de Noël' at $26.35, against Coty's Chypre or L'Origan at $1.98, so the range ran from a few hours' pay to more than a week's. Chas. A. Stevens sold its own perfumes 'made in France' at $3.50 to $30. Imported perfume paid 40 cents a pound plus 75 per cent duty. The lower Coty prices put a Paris name within reach of office workers.",
  "introduction": {
    "date": "1927-01-12",
    "circa": false,
    "note": "Earliest 1927 Chicago listing read."
  },
  "availability": {
    "classification": "commercially-available",
    "existedIn1927": "yes",
    "chicagoAvailability": "documented",
    "geographicNotes": null,
    "basis": "Chicago department-store advertisements listing brand names and prices."
  },
  "confidence": "directly-documented",
  "citations": [
    {
      "sourceId": "SRC-PER-NEW-3",
      "locator": "page 22",
      "supports": "Brand prices"
    },
    {
      "sourceId": "SRC-CLO-NEW-3",
      "locator": "image n8",
      "supports": "Brand list at The Fair"
    },
    {
      "sourceId": "SRC-CLO-NEW-6",
      "locator": "page 5",
      "supports": "Stevens perfumes $3.50-$30"
    },
    {
      "sourceId": "SRC-CLO-NEW-16",
      "locator": "Title 19 s. 121, par. 62",
      "supports": "Duty on perfumery"
    }
  ],
  "unresolvedQuestions": [
    "Bottle sizes behind the advertised prices.",
    "Prices of Guerlain and Chanel No. 5 in Chicago in 1927."
  ],
  "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)"
}
```

```json
{
  "id": "EQ-PER-NEW-2",
  "recordKind": "type",
  "registryClass": "historical",
  "temporalClass": "primary",
  "canonicalName": "Precious-metal cigarette case and smoker's accessories (sterling, gold, amber)",
  "alternativeNames": [
    "gold cigarette case",
    "silver cigarette case",
    "amber holder",
    "humidor"
  ],
  "periodTerminology": [],
  "category": "personal-possessions",
  "subcategory": "smoking",
  "description": "The luxury end of the smoker's kit: cigarette cases in sterling silver or gold, amber holders with gold bands, and humidors. In February 1927 Mandel Brothers sold a sterling cigarette case banded with gold for $27 and an amber cigarette holder with solid-gold bands for $10. National advertisements priced a solid 14-karat rose-gold case at $165 and enamel on 14-karat gold at $150. The Fair sold a furniture humidor at $29.75. Until 26 February 1926 humidors and amber or meerschaum holders and pipes had carried a 10 per cent federal excise, and gold or silver articles one of 5 per cent; neither tax applied in 1927.",
  "introduction": {
    "date": "1927-02-26",
    "circa": false,
    "note": "Date of the Chicago prices read."
  },
  "availability": {
    "classification": "commercially-available",
    "existedIn1927": "yes",
    "chicagoAvailability": "documented",
    "geographicNotes": null,
    "basis": "Chicago department-store advertisements."
  },
  "confidence": "directly-documented",
  "citations": [
    {
      "sourceId": "SRC-PER-NEW-1",
      "locator": "image n1",
      "supports": "Sterling and gold case $27; amber holder $10"
    },
    {
      "sourceId": "SRC-PER-NEW-5",
      "locator": "page n141",
      "supports": "Gold case $165, sterling $35"
    },
    {
      "sourceId": "SRC-CLO-NEW-6",
      "locator": "page n19",
      "supports": "Humidor $29.75"
    },
    {
      "sourceId": "SRC-CLO-NEW-16",
      "locator": "Title 26 ss. 881-887",
      "supports": "Repealed excise on humidors and amber holders"
    }
  ],
  "unresolvedQuestions": [
    "Whether Chicago women carried gold cigarette cases in 1927."
  ],
  "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)"
}
```

### Price observations (13)

```json
{
  "id": "PR-PER-NEW-1",
  "equipmentId": "EQ-PER-NEW-1",
  "itemAsListed": "Caron 'Nuit de Noël'",
  "amount": 26.35,
  "currency": "USD",
  "unit": "bottle (size not stated)",
  "priceType": "retail",
  "date": "1927-04-13",
  "place": "Chicago",
  "seller": "The Fair",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-PER-NEW-3",
  "locator": "page 22",
  "notes": "Top of the range on the page. Labour time: 54 hours or 1.1 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-PER-NEW-2",
  "equipmentId": "EQ-PER-NEW-1",
  "itemAsListed": "Coty Chypre or L'Origan",
  "amount": 1.98,
  "currency": "USD",
  "unit": "bottle (size not stated)",
  "priceType": "retail",
  "date": "1927-04-13",
  "place": "Chicago",
  "seller": "The Fair",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-PER-NEW-3",
  "locator": "page 22",
  "notes": "Rigaud $3.00 and D'Orsay $5.00 on the same page. Labour time: 4 hours or 0.1 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-PER-NEW-3",
  "equipmentId": "EQ-PER-NEW-1",
  "itemAsListed": "Stevens perfumes made in France",
  "amount": 3.5,
  "amountHigh": 30,
  "currency": "USD",
  "unit": "bottle",
  "priceType": "retail",
  "date": "1927-03-23",
  "place": "Chicago",
  "seller": "Chas. A. Stevens & Bros.",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-CLO-NEW-6",
  "locator": "page 5",
  "notes": "Store's own brand. Labour time: 7 hours or 0.1 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour), to 61 hours or 1.2 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-PER-NEW-4",
  "equipmentId": "EQ-PER-NEW-2",
  "itemAsListed": "Cigarette case in sterling banded with gold",
  "amount": 27,
  "currency": "USD",
  "unit": "case",
  "priceType": "retail",
  "date": "1927-02-26",
  "place": "Chicago",
  "seller": "Mandel Brothers",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-PER-NEW-1",
  "locator": "image n1",
  "notes": "Against 69 cents for Ward's leather case (EQ-PER-0023). Labour time: 55 hours or 1.1 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-PER-NEW-5",
  "equipmentId": "EQ-PER-NEW-2",
  "itemAsListed": "Amber cigarette holder with solid-gold bands",
  "amount": 10,
  "currency": "USD",
  "unit": "holder",
  "priceType": "retail",
  "date": "1927-02-26",
  "place": "Chicago",
  "seller": "Mandel Brothers",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-PER-NEW-1",
  "locator": "image n1",
  "notes": "Briar pipe $10 on the same page. Labour time: 20 hours or 0.4 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-PER-NEW-6",
  "equipmentId": "EQ-PER-NEW-2",
  "itemAsListed": "Cigarette case in solid 14-karat rose gold (Wadsworth design)",
  "amount": 165,
  "currency": "USD",
  "unit": "case",
  "priceType": "retail",
  "date": "1927-12-01",
  "place": "United States (national advertisement)",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-PER-NEW-5",
  "locator": "page n141",
  "notes": "National comparator; sterling version $35. OCR text only; digits not checked against the page image. Labour time: 337 hours or 6.8 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-PER-NEW-7",
  "equipmentId": "EQ-PER-NEW-2",
  "itemAsListed": "Smoker's humidor",
  "amount": 29.75,
  "currency": "USD",
  "unit": "humidor",
  "priceType": "retail",
  "date": "1927-03-23",
  "place": "Chicago",
  "seller": "The Fair",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-CLO-NEW-6",
  "locator": "page n19",
  "notes": "Furniture-type humidor stand. OCR text only; digits not checked against the page image. Labour time: 61 hours or 1.2 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-PER-NEW-8",
  "equipmentId": "EQ-PER-0024",
  "itemAsListed": "Dunhill lighter, plated silver, small",
  "amount": 10,
  "amountHigh": 17.5,
  "currency": "USD",
  "unit": "lighter",
  "priceType": "retail",
  "date": "1927-02-26",
  "place": "Chicago",
  "seller": "Mandel Brothers",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-PER-NEW-1",
  "locator": "image n1",
  "notes": "Large in gold and black leather $17.50. Labour time: 20 hours or 0.4 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour), to 36 hours or 0.7 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-PER-NEW-9",
  "equipmentId": "EQ-PER-0018",
  "itemAsListed": "Men's strap watch, 14k gold-filled, 15-jewel Elgin, Illinois or Waltham",
  "amount": 40,
  "amountHigh": 300,
  "currency": "USD",
  "unit": "watch",
  "priceType": "retail",
  "date": "1927-02-11",
  "place": "Chicago",
  "seller": "Lebolt & Co.",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-PER-NEW-2",
  "locator": "page 16",
  "notes": "Hamilton, Longines and Vacheron Constantin 'up to $300'. Labour time: 82 hours or 1.7 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour), to 612 hours or 12.4 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-PER-NEW-10",
  "equipmentId": "EQ-PER-0019",
  "itemAsListed": "Gruen diamond wristlets",
  "amount": 75,
  "amountHigh": 15000,
  "currency": "USD",
  "unit": "watch",
  "priceType": "retail",
  "date": "1927-05-01",
  "place": "United States (national advertisement)",
  "seller": "Gruen Guild jewellers",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-PER-NEW-4",
  "locator": "page n158",
  "notes": "National comparator; 'a few extra fine pieces as high as $15,000'. OCR text only; digits not checked against the page image. Labour time: 153 hours or 3.1 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour), to 30,612 hours or 621.6 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour); 12.43 years."
}
```

```json
{
  "id": "PR-PER-NEW-11",
  "equipmentId": "EQ-PER-0042",
  "itemAsListed": "Parker Duofold pen",
  "amount": 7,
  "currency": "USD",
  "unit": "pen",
  "priceType": "retail",
  "date": "1927-04-01",
  "place": "Chicago",
  "seller": "Parker (national advertisement in a Chicago paper)",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-PER-NEW-7",
  "locator": "OCR text",
  "notes": "Junior and Lady Duofold $5 (11 April 1927, OCR). OCR text only; digits not checked against the page image. Labour time: 14 hours or 0.3 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-PER-NEW-12",
  "equipmentId": "EQ-PER-0042",
  "itemAsListed": "Sheaffer 'Regular Lifetime pen'",
  "amount": 8.75,
  "currency": "USD",
  "unit": "pen",
  "priceType": "retail",
  "date": "1927-04-29",
  "place": "Chicago",
  "seller": "Sheaffer (national advertisement in a Chicago paper)",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-PER-NEW-6",
  "locator": "page n15",
  "notes": "OCR text only; digits not checked against the page image. Labour time: 18 hours or 0.4 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-PER-NEW-13",
  "equipmentId": "EQ-PER-0042",
  "itemAsListed": "Sheaffer desk set complete with Lifetime pen",
  "amount": 10,
  "amountHigh": 35,
  "currency": "USD",
  "unit": "desk set",
  "priceType": "retail",
  "date": "1927-03-11",
  "place": "Chicago",
  "seller": "Sheaffer (national advertisement in a Chicago paper)",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-PER-NEW-8",
  "locator": "page n13",
  "notes": "De luxe desk-set lamp $75. OCR text only; digits not checked against the page image. Labour time: 20 hours or 0.4 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour), to 71 hours or 1.5 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

### Availability observations (1)

```json
{
  "id": "AV-PER-NEW-1",
  "equipmentId": "EQ-PER-NEW-1",
  "region": "Chicago",
  "date": "1927-06-30",
  "population": "Women across classes at the Coty level; the dearest Caron and Guerlain extracts for the wealthy.",
  "classification": "commercially-available",
  "basis": "Several State Street department stores advertised imported perfumes by brand.",
  "confidence": "directly-documented",
  "sourceIds": [
    "SRC-PER-NEW-3",
    "SRC-CLO-NEW-3"
  ]
}
```

### Relationships (3)

```json
{
  "id": "REL-PER-NEW-1",
  "from": "EQ-PER-NEW-2",
  "to": "EQ-PER-0023",
  "type": "alternative-to",
  "basis": "documented",
  "confidence": "directly-documented",
  "sourceIds": [
    "SRC-PER-NEW-1"
  ],
  "note": "Sterling and gold cases ($27-$165) against leather or nickel cases at 48 cents to $1.69."
}
```

```json
{
  "id": "REL-PER-NEW-2",
  "from": "EQ-PER-NEW-2",
  "to": "EQ-PER-0024",
  "type": "commonly-carried-with",
  "basis": "documented",
  "confidence": "directly-documented",
  "sourceIds": [
    "SRC-PER-NEW-1"
  ],
  "note": "Sold together as men's gifts: Dunhill lighter, sterling case and amber holder."
}
```

```json
{
  "id": "REL-PER-NEW-3",
  "from": "EQ-PER-NEW-1",
  "to": "EQ-PER-0035",
  "type": "alternative-to",
  "basis": "inferred",
  "confidence": "strongly-inferred",
  "sourceIds": [
    "SRC-PER-NEW-3"
  ],
  "note": "Imported perfume as the luxury tier of the cosmetics records."
}
```

## domestic-and-institutional.json

### New sources (6)

```json
{
  "id": "SRC-DOM-NEW-1",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-03-13 (advertisements)",
  "publicationDate": "1927-03-13",
  "sourceType": "primary-advertisement",
  "accessLevel": "pages-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-03-13_86_11",
  "summary": "Mandel Brothers Oriental rug sale: 9 x 12 ft Sarouks $650; 9 x 12 Chinese $365; 9 x 12 Mongolians $175; 9.4 x 12 Serapi $215; larger Chinese $250 and $325; Persian hall runners $42.50; Mosul rugs $23.25; Anatolian mats $6.25. Same store: 100-piece English semi-porcelain dinner set $24.50.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "Sale prices.",
  "locator": "Sunday p. 14 (image n85); Page image checked for the prices cited.",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-DOM-NEW-2",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-06-05 (advertisements)",
  "publicationDate": "1927-06-05",
  "sourceType": "primary-advertisement",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-06-05_86_23",
  "summary": "Oriental rug list with sizes: Kirman 9.1 x 12.3 $625; Sarouks 9.2 x 12.4 $625 and 9.11 x 12.6 $550; Kandahar 9 x 12.5 $425; Arak 8.10 x 11.8 $325; Kirman 7.11 x 9.9 $450.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "OCR text only; digits not checked against the page image. Seller not identified.",
  "locator": "page n139 (OCR)",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-DOM-NEW-3",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-08-15 (advertisements)",
  "publicationDate": "1927-08-15",
  "sourceType": "primary-advertisement",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-08-15_86_194",
  "summary": "China advertisement: a 97-piece set of Haviland china with gold incrustations $195; a dinner set of Chas. Field Haviland china $45.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "OCR text only; digits not checked against the page image. Seller not identified.",
  "locator": "page n23 (OCR)",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-DOM-NEW-4",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-09-12 (advertisements)",
  "publicationDate": "1927-09-12",
  "sourceType": "primary-advertisement",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-09-12_86_218",
  "summary": "French china (Limoges and Haviland): 92-piece Haviland set, gold rim and pink-rose medallion border, $180, now $90.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "OCR text only; digits not checked against the page image.",
  "locator": "page n11 (OCR)",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-DOM-NEW-5",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-01-24 (advertisements)",
  "publicationDate": "1927-01-24",
  "sourceType": "primary-advertisement",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-01-24_86_20",
  "summary": "January china clearance: Minton bread-and-butter plates and cups $100 a dozen, now $50; Rosenthal gold-encrusted pieces; Royal Worcester demitasses; wine glasses $1.50 each, now 75 cents.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "OCR text only; digits not checked against the page image.",
  "locator": "page n14 (OCR)",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-DOM-NEW-6",
  "authorOrInstitution": "Condé Nast",
  "title": "Vogue, 1 March 1927 ('Treasure' Solid Silver advertisement)",
  "publicationDate": "1927-03-01",
  "sourceType": "primary-advertisement",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/sim_vogue_1927-03-01_69_5",
  "summary": "Rogers, Lunt & Bowlen 'Treasure' Solid Silver: complete flat silver for twelve people, 258 pieces, with 36 pieces of dinner hollow-ware, $2,450; smaller 'Highboy' chest sets from $375. A Treasure Early American six-piece tea set at $675 appears in Vogue of 1 April 1927.",
  "reliability": "Maker's national advertisement.",
  "limitations": "OCR text only; digits not checked against the page image.",
  "locator": "page n102 (OCR)",
  "geography": "United States (comparator)"
}
```

### New equipment records (3)

```json
{
  "id": "EQ-DOM-NEW-1",
  "recordKind": "type",
  "registryClass": "historical",
  "temporalClass": "primary",
  "canonicalName": "Sterling flatware and hollowware service",
  "alternativeNames": [
    "solid silver",
    "flat silver",
    "silver chest"
  ],
  "periodTerminology": [
    "flat silver",
    "hollow-ware",
    "sterling"
  ],
  "category": "domestic-and-institutional",
  "subcategory": "dining",
  "description": "Solid (sterling) silver table service, bought by the piece or in chests, and a mark of an established household (its role as a wedding gift is assumed here, not documented). A complete 'Treasure' service for twelve (258 flat pieces plus 36 pieces of hollow-ware) was advertised nationally at $2,450, about two years of unskilled wages. Smaller chests started at $375, and a six-piece tea set cost $675. In Chicago, C. D. Peacock gave its new Palmer House store a third-floor 'Silver Salon' in June 1927, and Mandel Brothers sold small sterling accessories. Silver plate, which was exempt even from the 1924 jewellery excise, was the middle-class substitute.",
  "introduction": {
    "date": "1927-03-01",
    "circa": false,
    "note": "Date of the price read; the class long predates 1927."
  },
  "availability": {
    "classification": "specialist",
    "existedIn1927": "yes",
    "chicagoAvailability": "documented",
    "geographicNotes": null,
    "basis": "Peacock's Silver Salon is documented in Chicago; the prices are national."
  },
  "confidence": "independently-corroborated",
  "citations": [
    {
      "sourceId": "SRC-DOM-NEW-6",
      "locator": "page n102",
      "supports": "Service for twelve $2,450; chests from $375"
    },
    {
      "sourceId": "SRC-CLO-NEW-14",
      "locator": "page n20",
      "supports": "Peacock's Silver Salon, Chicago"
    }
  ],
  "unresolvedQuestions": [
    "A Chicago price for a sterling flatware service in 1927.",
    "Typical size of a Chicago bride's silver chest."
  ],
  "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)"
}
```

```json
{
  "id": "EQ-DOM-NEW-2",
  "recordKind": "type",
  "registryClass": "historical",
  "temporalClass": "primary",
  "canonicalName": "Fine china dinner service (Haviland, Minton, Rosenthal)",
  "alternativeNames": [
    "Haviland china",
    "Limoges"
  ],
  "periodTerminology": [
    "dinner set",
    "gold incrustation"
  ],
  "category": "domestic-and-institutional",
  "subcategory": "dining",
  "description": "Imported porcelain dinner services from Limoges (Haviland), England (Minton, Royal Worcester) and Germany (Rosenthal). In Chicago, a 97-piece Haviland set with gold incrustation cost $195 in August 1927. A 92-piece Haviland set was cut from $180 to $90 in September, and Minton cups ran $100 a dozen before a January clearance. Ordinary households bought domestic semi-porcelain: Mandel Brothers sold a 100-piece English semi-porcelain set for $24.50.",
  "introduction": {
    "date": "1927-01-24",
    "circa": false,
    "note": "Earliest 1927 Chicago price read."
  },
  "availability": {
    "classification": "specialist",
    "existedIn1927": "yes",
    "chicagoAvailability": "documented",
    "geographicNotes": null,
    "basis": "Chicago china advertisements."
  },
  "confidence": "directly-documented",
  "citations": [
    {
      "sourceId": "SRC-DOM-NEW-3",
      "locator": "page n23",
      "supports": "Haviland 97-piece $195"
    },
    {
      "sourceId": "SRC-DOM-NEW-4",
      "locator": "page n11",
      "supports": "Haviland 92-piece $180 reduced to $90"
    },
    {
      "sourceId": "SRC-DOM-NEW-5",
      "locator": "page n14",
      "supports": "Minton cups $100 a dozen"
    },
    {
      "sourceId": "SRC-DOM-NEW-1",
      "locator": "image n85",
      "supports": "Semi-porcelain set $24.50"
    }
  ],
  "unresolvedQuestions": [
    "Chicago prices for fine crystal (Steuben, Baccarat, Waterford-style cut glass) in 1927."
  ],
  "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)"
}
```

```json
{
  "id": "EQ-DOM-NEW-3",
  "recordKind": "type",
  "registryClass": "historical",
  "temporalClass": "primary",
  "canonicalName": "Oriental rug (Persian, Chinese and Anatolian hand-knotted)",
  "alternativeNames": [
    "Persian rug",
    "Sarouk",
    "Kirman",
    "Chinese rug"
  ],
  "periodTerminology": [
    "Oriental rug",
    "Anatolian mat",
    "Mosul"
  ],
  "category": "domestic-and-institutional",
  "subcategory": "furniture",
  "description": "Hand-knotted rugs from Persia, Turkey, China and Mongolia, and the floor of the well-off Chicago home. In March 1927 Mandel Brothers sold a 9 x 12 ft Sarouk at $650, a Chinese at $365 and a Mongolian at $175, with Anatolian mats at $6.25. Kirmans ran about $625. The Fair sold Chinese rugs on terms 'as low as $5.00 per month, no interest'. The 1922 tariff charged 55 per cent on hand-made Oriental rugs, and the 1921 excise on rugs over $6 a square yard had lapsed by 1924. The ordinary alternative was the felt-base printed rug (EQ-DOM-0030).",
  "introduction": {
    "date": "1927-03-13",
    "circa": false,
    "note": "Date of the Chicago prices read."
  },
  "availability": {
    "classification": "specialist",
    "existedIn1927": "yes",
    "chicagoAvailability": "documented",
    "geographicNotes": null,
    "basis": "Chicago department-store rug advertisements."
  },
  "confidence": "directly-documented",
  "citations": [
    {
      "sourceId": "SRC-DOM-NEW-1",
      "locator": "image n85",
      "supports": "Mandel rug prices"
    },
    {
      "sourceId": "SRC-DOM-NEW-2",
      "locator": "page n139",
      "supports": "Kirman and Sarouk prices"
    },
    {
      "sourceId": "SRC-CLO-NEW-5",
      "locator": "page n56",
      "supports": "Rugs on monthly terms, no interest"
    },
    {
      "sourceId": "SRC-CLO-NEW-16",
      "locator": "Title 19 s. 121, par. 1116",
      "supports": "55 per cent duty"
    },
    {
      "sourceId": "SRC-EDG-005",
      "locator": "Revenue Act of 1921, s. 904",
      "supports": "Earlier excise on rugs over $6 a square yard"
    }
  ],
  "unresolvedQuestions": [
    "Whether 'Chinese' rugs at The Fair were hand-knotted or machine-made imitations."
  ],
  "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)"
}
```

### Price observations (8)

```json
{
  "id": "PR-DOM-NEW-1",
  "equipmentId": "EQ-DOM-NEW-3",
  "itemAsListed": "Sarouk rug, 9 x 12 ft",
  "amount": 650,
  "currency": "USD",
  "unit": "rug",
  "priceType": "retail",
  "date": "1927-03-13",
  "place": "Chicago",
  "seller": "Mandel Brothers",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-DOM-NEW-1",
  "locator": "image n85",
  "notes": "Sale price. Labour time: 1,327 hours or 26.9 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour); 0.54 years."
}
```

```json
{
  "id": "PR-DOM-NEW-2",
  "equipmentId": "EQ-DOM-NEW-3",
  "itemAsListed": "Chinese rug, 9 x 12 ft",
  "amount": 365,
  "currency": "USD",
  "unit": "rug",
  "priceType": "retail",
  "date": "1927-03-13",
  "place": "Chicago",
  "seller": "Mandel Brothers",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-DOM-NEW-1",
  "locator": "image n85",
  "notes": "Mongolian 9 x 12 $175 on the same page. Labour time: 745 hours or 15.1 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-DOM-NEW-3",
  "equipmentId": "EQ-DOM-NEW-3",
  "itemAsListed": "Anatolian mats",
  "amount": 6.25,
  "currency": "USD",
  "unit": "mat",
  "priceType": "retail",
  "date": "1927-03-13",
  "place": "Chicago",
  "seller": "Mandel Brothers",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-DOM-NEW-1",
  "locator": "image n85",
  "notes": "Entry price of the department. Labour time: 13 hours or 0.3 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-DOM-NEW-4",
  "equipmentId": "EQ-DOM-NEW-3",
  "itemAsListed": "Kirman rug, 9.1 x 12.3 ft",
  "amount": 625,
  "currency": "USD",
  "unit": "rug",
  "priceType": "retail",
  "date": "1927-06-05",
  "place": "Chicago",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-DOM-NEW-2",
  "locator": "page n139",
  "notes": "OCR text only; digits not checked against the page image. Labour time: 1,276 hours or 25.9 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour); 0.52 years."
}
```

```json
{
  "id": "PR-DOM-NEW-5",
  "equipmentId": "EQ-DOM-NEW-2",
  "itemAsListed": "Haviland china with gold incrustations, 97 pieces",
  "amount": 195,
  "currency": "USD",
  "unit": "set",
  "priceType": "retail",
  "date": "1927-08-15",
  "place": "Chicago",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-DOM-NEW-3",
  "locator": "page n23",
  "notes": "Chas. Field Haviland dinner set $45 in the same advertisement. OCR text only; digits not checked against the page image. Labour time: 398 hours or 8.1 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-DOM-NEW-6",
  "equipmentId": "EQ-DOM-NEW-2",
  "itemAsListed": "Haviland 92-piece set, gold rim, rose medallion border (was $180)",
  "amount": 90,
  "currency": "USD",
  "unit": "set",
  "priceType": "retail",
  "date": "1927-09-12",
  "place": "Chicago",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-DOM-NEW-4",
  "locator": "page n11",
  "notes": "OCR text only; digits not checked against the page image. Labour time: 184 hours or 3.7 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-DOM-NEW-7",
  "equipmentId": "EQ-DOM-NEW-2",
  "itemAsListed": "English semi-porcelain dinner set, 100 pieces",
  "amount": 24.5,
  "currency": "USD",
  "unit": "set",
  "priceType": "retail",
  "date": "1927-03-13",
  "place": "Chicago",
  "seller": "Mandel Brothers",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-DOM-NEW-1",
  "locator": "image n85",
  "notes": "The ordinary comparison. Labour time: 50 hours or 1.0 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-DOM-NEW-8",
  "equipmentId": "EQ-DOM-NEW-1",
  "itemAsListed": "Treasure Solid Silver, flat silver for twelve (258 pieces) and 36 pieces of hollow-ware",
  "amount": 2450,
  "currency": "USD",
  "unit": "service",
  "priceType": "retail",
  "date": "1927-03-01",
  "place": "United States (national advertisement)",
  "seller": "Rogers, Lunt & Bowlen",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-DOM-NEW-6",
  "locator": "page n102",
  "notes": "National comparator; smaller chests from $375. OCR text only; digits not checked against the page image. Labour time: 5,000 hours or 101.5 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour); 2.03 years."
}
```

### Availability observations (1)

```json
{
  "id": "AV-DOM-NEW-1",
  "equipmentId": "EQ-DOM-NEW-3",
  "region": "Chicago",
  "date": "1927-06-30",
  "population": "Upper-middle-class and wealthy households; room-size pieces on terms for the salaried.",
  "classification": "specialist",
  "basis": "Department-store rug floors sold Persian and Chinese rugs from $6 mats to $650 room-size Sarouks, some on monthly terms.",
  "confidence": "directly-documented",
  "sourceIds": [
    "SRC-DOM-NEW-1",
    "SRC-CLO-NEW-5"
  ]
}
```

### Relationships (3)

```json
{
  "id": "REL-DOM-NEW-1",
  "from": "EQ-DOM-NEW-3",
  "to": "EQ-DOM-0030",
  "type": "alternative-to",
  "basis": "inferred",
  "confidence": "strongly-inferred",
  "sourceIds": [
    "SRC-DOM-NEW-1"
  ],
  "note": "Felt-base printed rugs imitated Oriental patterns at a few dollars."
}
```

```json
{
  "id": "REL-DOM-NEW-2",
  "from": "EQ-DOM-NEW-3",
  "to": "EQ-ECO-0002",
  "type": "compatible-with",
  "basis": "documented",
  "confidence": "directly-documented",
  "sourceIds": [
    "SRC-CLO-NEW-5"
  ],
  "note": "Rugs sold on monthly terms, 'no interest'."
}
```

```json
{
  "id": "REL-DOM-NEW-3",
  "from": "EQ-DOM-NEW-1",
  "to": "EQ-DOM-NEW-2",
  "type": "commonly-carried-with",
  "basis": "inferred",
  "confidence": "weakly-inferred",
  "sourceIds": [
    "SRC-DOM-NEW-6"
  ],
  "note": "Silver service and fine china were bought and displayed together on the formal dinner table."
}
```

## transportation.json

### New sources (3)

```json
{
  "id": "SRC-TRN-NEW-1",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-03-07 (advertisements)",
  "publicationDate": "1927-03-07",
  "sourceType": "primary-advertisement",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-03-07_86_56",
  "summary": "Hartmann wardrobe trunks 'for European travel': specials $49.50 and $56.50, with a small carrying charge on deferred-payment purchases. A Hartmann wardrobe 'regularly $65' is advertised on 25 July 1927.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "OCR text only; digits not checked against the page image. Seller's name partly garbled (West Madison Street store).",
  "locator": "page n11 (OCR)",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-TRN-NEW-2",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-02-24 (advertisements)",
  "publicationDate": "1927-02-24",
  "sourceType": "primary-advertisement",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-02-24_86_47",
  "summary": "'Fitted cases priced only $25 each': a traycase in black grain cowhide with a removable fitted tray and 11 celluloid fittings in white pearl, blue pearl or amber.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "OCR text only; digits not checked against the page image. Seller not identified.",
  "locator": "page n12 (OCR)",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-TRN-NEW-3",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Daily Tribune, 1927-12-26 (advertisements)",
  "publicationDate": "1927-12-26",
  "sourceType": "primary-advertisement",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-1927-12-26_86_308",
  "summary": "After-Christmas luggage sale: leather suitcases 28 and 30 inch $13.75-$41.50; 'a few imported fitted cases for women' $36.50 to $145.",
  "reliability": "Retailers' own advertisements in Chicago's leading daily; prices are asking prices on the stated date.",
  "limitations": "OCR text only; digits not checked against the page image. Seller not identified.",
  "locator": "page n27 (OCR)",
  "geography": "Chicago"
}
```

### New equipment records (1)

```json
{
  "id": "EQ-TRN-NEW-1",
  "recordKind": "type",
  "registryClass": "historical",
  "temporalClass": "primary",
  "canonicalName": "Fitted dressing case (fitted toilet case)",
  "alternativeNames": [
    "dressing case",
    "traycase",
    "fitted bag"
  ],
  "periodTerminology": [
    "fitted case",
    "toilet case"
  ],
  "category": "transportation",
  "subcategory": "luggage",
  "description": "A hand case with a fitted lining of brushes, combs, mirror, bottles and boxes, in celluloid at the low end and in silver, gold or tortoiseshell at the top. In Chicago in 1927 a cowhide traycase with 11 celluloid fittings cost $25, and imported fitted cases for women ran $36.50 to $145. A man's eleven-piece sterling dresser set in a buffalo-hide case was advertised nationally at $167. The 1921 federal excise had taxed fitted toilet cases over $25; it was not in force in 1927.",
  "introduction": {
    "date": "1927-02-24",
    "circa": false,
    "note": "Date of the Chicago price read."
  },
  "availability": {
    "classification": "specialist",
    "existedIn1927": "yes",
    "chicagoAvailability": "documented",
    "geographicNotes": null,
    "basis": "Chicago luggage advertisements."
  },
  "confidence": "directly-documented",
  "citations": [
    {
      "sourceId": "SRC-TRN-NEW-2",
      "locator": "page n12",
      "supports": "Traycase $25"
    },
    {
      "sourceId": "SRC-TRN-NEW-3",
      "locator": "page n27",
      "supports": "Imported fitted cases $36.50-$145"
    },
    {
      "sourceId": "SRC-PER-NEW-5",
      "locator": "page n32",
      "supports": "Sterling dresser set in buffalo-hide case $167"
    },
    {
      "sourceId": "SRC-EDG-005",
      "locator": "Revenue Act of 1921, s. 904",
      "supports": "Former excise on fitted toilet cases over $25"
    }
  ],
  "unresolvedQuestions": [
    "Chicago prices for gold- or silver-fitted cases at Spaulding & Co. or Peacock."
  ],
  "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)"
}
```

### Price observations (3)

```json
{
  "id": "PR-TRN-NEW-1",
  "equipmentId": "EQ-TRN-0033",
  "itemAsListed": "Hartmann wardrobe trunk specials",
  "amount": 49.5,
  "amountHigh": 56.5,
  "currency": "USD",
  "unit": "trunk",
  "priceType": "retail",
  "date": "1927-03-07",
  "place": "Chicago",
  "seller": "Hartmann dealer, West Madison Street",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-TRN-NEW-1",
  "locator": "page n11",
  "notes": "Two specials, $49.50 and $56.50; a small carrying charge on deferred payment. OCR text only; digits not checked against the page image. Labour time: 101 hours or 2.1 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour), to 115 hours or 2.3 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-TRN-NEW-2",
  "equipmentId": "EQ-TRN-NEW-1",
  "itemAsListed": "Traycase with 11 celluloid fittings",
  "amount": 25,
  "currency": "USD",
  "unit": "case",
  "priceType": "retail",
  "date": "1927-02-24",
  "place": "Chicago",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-TRN-NEW-2",
  "locator": "page n12",
  "notes": "OCR text only; digits not checked against the page image. Labour time: 51 hours or 1.0 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

```json
{
  "id": "PR-TRN-NEW-3",
  "equipmentId": "EQ-TRN-NEW-1",
  "itemAsListed": "Imported fitted cases for women",
  "amount": 36.5,
  "amountHigh": 145,
  "currency": "USD",
  "unit": "case",
  "priceType": "retail",
  "date": "1927-12-26",
  "place": "Chicago",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-TRN-NEW-3",
  "locator": "page n27",
  "notes": "Sale prices. OCR text only; digits not checked against the page image. Labour time: 74 hours or 1.5 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour), to 296 hours or 6.0 weeks of NICB unskilled male pay ($24.13 a week, 49 cents an hour)."
}
```

### Relationships (1)

```json
{
  "id": "REL-TRN-NEW-1",
  "from": "EQ-TRN-NEW-1",
  "to": "EQ-TRN-0033",
  "type": "commonly-carried-with",
  "basis": "inferred",
  "confidence": "strongly-inferred",
  "sourceIds": [
    "SRC-TRN-NEW-3"
  ],
  "note": "Fitted case carried in hand alongside the checked wardrobe trunk."
}
```

## Edits to existing records

Each edit below answers an open question that the existing record lists. The records still validate after the edits (lists of strings; a citation object of the schema's shape).

| Record | Field | Old value | New value | Reason |
|---|---|---|---|---|
| EQ-CLO-0047 | unresolvedQuestions | `["Chicago custom tailor and alteration prices in 1927."]` | `["Chicago alteration prices in 1927, and a custom tailor's own 1927 price list (the $150 figure is a ready-to-wear competitor's claim)."]` | PR-CLO-NEW-19 and -20: Rothschild "customized" suits $65-$95 against "the $150 custom tailor" (Tribune 23 Mar 1927, page image checked). |
| EQ-CLO-0072 | unresolvedQuestions | `["Prices at Chicago jewellers and on credit (jewellers' instalment terms) in 1927."]` | `["Average engagement-ring spend in Chicago in 1927, and credit jewellers' interest or carrying charges."]` | Peacock diamond ring from $100 (SRC-CLO-NEW-8); Lebolt rings $135-$25,000 (SRC-CLO-NEW-2); Loftis credit terms $1.75 and $5 a week (SRC-CLO-NEW-9). Add a `part-of` relationship REL-CLO-NEW-6. |
| EQ-CLO-0073 | unresolvedQuestions | `["Cultured pearl imports and prices in 1927 Chicago (not researched)."]` | `["A Chicago retail price for cultured pearls in 1927 (national trade evidence is in EQ-CLO-NEW-3)."]` | SRC-CLO-NEW-12: Mikimoto cultured pearls in open trade, and the Dallas case at $1,500-$1,800. |
| EQ-PER-0024 | unresolvedQuestions | `["A 1927 Chicago price for a pocket lighter.", "Introduction date of the Ronson automatic lighter (often given as 1926 in popular histories; not read)."]` | `["Introduction date of the Ronson automatic lighter (often given as 1926 in popular histories; not read)."]` | PR-PER-NEW-8: Dunhill lighters $10 and $17.50 at Mandel Brothers, 26 Feb 1927 (page image checked). |
| EQ-PER-0024 | citations (append one object) | existing array | existing array plus `{"sourceId": "SRC-PER-NEW-1", "locator": "image n1", "supports": "Dunhill lighters at Mandel Brothers, Chicago, February 1927: plated silver $10, gold and black leather $17.50"}` | As above. |
| EQ-PER-0042 | unresolvedQuestions | `["Prices of the premium branded pens ($7-$15) at Chicago stationers.", "Communications agent may hold office-writing records; reconcile (fountain pens recorded here per brief)."]` | `["Chicago stationers' own prices for premium pens (the 1927 Parker $7 and Sheaffer $8.75 figures are makers' national prices in Chicago papers, OCR only).", "Communications agent may hold office-writing records; reconcile (fountain pens recorded here per brief)."]` | PR-PER-NEW-11 to -13. |
| EQ-TRN-0033 | unresolvedQuestions | `["Hartmann's 1927 Chicago retail prices."]` | `["Hartmann's 1927 Chicago prices from a page image (the $49.50, $56.50 and $65 figures are OCR only)."]` | PR-TRN-NEW-1 (Tribune 7 Mar 1927, OCR); a Hartmann wardrobe "regularly $65" also appears on 25 Jul 1927 (OCR). |

### Existing records not changed

- EQ-CLO-0030 (women's fur coats) stays the mass-market record. The luxury tier is the new EQ-CLO-NEW-1, linked by REL-CLO-NEW-1.
- EQ-PER-0023 (cigarette case) stays the ordinary record. The precious-metal case is EQ-PER-NEW-2, linked by REL-PER-NEW-1.
