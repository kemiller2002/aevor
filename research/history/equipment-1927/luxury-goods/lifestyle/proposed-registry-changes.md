# Proposed registry changes: luxury goods, lifestyle (EQT-085)

Proposals only. Provisional IDs (SRC-TRN-NEW-1, EQ-DOM-NEW-1, PR-COM-NEW-1 and so on) are for the integrator to replace with real IDs, including where they appear inside other objects. Every object below was validated against `registry/equipment.schema.json` with provisional IDs temporarily mapped to real-format IDs (script `validate.py` in the task scratchpad); every referenced existing ID exists, no new source URL duplicates an existing source, and the edited records validate after the edits are applied (`validate_edits.py`).

Counts: transportation.json: 6 sources, 3 equipment, 15 priceObservations, 1 availabilityObservations, 5 relationships; domestic-and-institutional.json: 5 sources, 5 equipment, 12 priceObservations, 1 availabilityObservations, 6 relationships; communications.json: 1 sources, 1 equipment, 3 priceObservations, 1 availabilityObservations, 3 relationships; historical-economics.json: 1 sources

## transportation.json

### New sources (6)

```json
{
  "id": "SRC-TRN-NEW-1",
  "authorOrInstitution": "Christian Science Publishing Society (column by Franklin Snow)",
  "title": "Christian Science Monitor, 11 February 1927: 'Among the Railroads'",
  "publicationDate": "1927-02-11",
  "sourceType": "primary-newspaper",
  "accessLevel": "pages-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_christian-science-monitor_1927-02-11_19_65",
  "summary": "Railroad column: the Twentieth Century Limited, a 20-hour New York-Chicago train, seldom left New York in fewer than three sections, and 'despite the extra fare—$9.60—more passengers use the Century than all the other New York-Chicago Pullman trains of the Central combined.' The Pennsylvania's Broadway Limited also ran in 20 hours.",
  "reliability": "Signed railroad column in a national daily.",
  "limitations": "One column; the extra fare is given for New York-Chicago only, without saying whether it was each way or how it varied by accommodation.",
  "locator": "page n11 (page image checked)",
  "geography": "New York-Chicago"
}
```

```json
{
  "id": "SRC-TRN-NEW-2",
  "authorOrInstitution": "Time Inc.",
  "title": "Time, vol. 10 no. 1 (4 July 1927)",
  "publicationDate": "1927-07-04",
  "sourceType": "primary-periodical",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/sim_time_1927-07-04_10_1",
  "summary": "Aeronautics item: Bellanca contracted to build five three-motor, 12-passenger planes, at $28,500 each, for a proposed New York-Chicago passenger service in 7½ hours; the fare was to be about $60 one way, '50% greater than railroad fare'.",
  "reliability": "National newsweekly reporting a company announcement.",
  "limitations": "OCR text; a proposal, not an operating service; the railroad fare it compares with is not stated.",
  "locator": "page n21",
  "geography": "New York-Chicago"
}
```

```json
{
  "id": "SRC-TRN-NEW-3",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Sunday Tribune, 27 March 1927 (steamship advertisements)",
  "publicationDate": "1927-03-27",
  "sourceType": "primary-advertisement",
  "accessLevel": "pages-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-03-27_86_13",
  "summary": "United States Lines advertisement in a Chicago paper: S.S. Leviathan first class from $290, second $147.50, third $92.50; S.S. George Washington first class from $231, second $136.25, third $87.50; S.S. Republic a cabin ship. Neighbouring travel advertisements on the same page.",
  "reliability": "Line's own advertisement; minimum fares.",
  "limitations": "'From' prices are the cheapest berth in each class, one way; suite prices not given.",
  "locator": "page n60 (w5000 page image checked)",
  "geography": "Chicago (advertised); New York-Europe"
}
```

```json
{
  "id": "SRC-TRN-NEW-4",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Sunday Tribune, 6 November 1927 (used-car advertisements)",
  "publicationDate": "1927-11-06",
  "sourceType": "primary-advertisement",
  "accessLevel": "pages-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-11-06_86_45",
  "summary": "A used 'LINCOLNS' list: 7-passenger sedan with 4-wheel brakes $4,500; club roadster $3,500; sedans $3,250, $3,150, $2,500 and $1,500; Le Baron sedan $3,250; sport phaetons $3,000, $925 and $450. A 1927 Peerless 8 sedan at $1,800 nearby.",
  "reliability": "Dealer's display advertisement read from the page image.",
  "limitations": "The seller's name was not legible in the crop read; model years of the Lincolns are not stated.",
  "locator": "page n185 (w5000 page image checked)",
  "geography": "Chicago"
}
```

```json
{
  "id": "SRC-TRN-NEW-5",
  "authorOrInstitution": "Motor Boating (International Magazine Co.)",
  "title": "Motor Boating, vol. 39 no. 2 (February 1927)",
  "publicationDate": "1927-02",
  "sourceType": "primary-periodical",
  "accessLevel": "pages-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/sim_motor-boating_1927-02_39_2",
  "summary": "Chris Smith & Sons (Algonac, Michigan) Chris-Craft advertisements: 26-foot runabout, 40 m.p.h., Kermath 150 h.p., $4,000; 22-foot 'Cadet', 25 m.p.h., Kermath 70 h.p., $2,250. Other advertisements (OCR only) include a Chicago yacht broker, Henry C. Grebe & Co., Wrigley Building.",
  "reliability": "Builders' advertisements in the leading motor-boat monthly.",
  "limitations": "National periodical; prices f.o.b. the yard; Chicago dealer not named.",
  "locator": "pages n219-n220 (page images checked); n143 (OCR)",
  "geography": "United States"
}
```

```json
{
  "id": "SRC-TRN-NEW-6",
  "authorOrInstitution": "Motor Boating (International Magazine Co.)",
  "title": "Motor Boating, vol. 39 no. 1 (January 1927, Motor Boat Show number)",
  "publicationDate": "1927-01",
  "sourceType": "primary-periodical",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/sim_motor-boating_1927-01_39_1",
  "summary": "Gar Wood advertisements, f.o.b. Detroit: Baby Gar Jr. 26-foot $3,500 (100 h.p.) or $4,000 (150 h.p.); Baby Gar 28 $6,000; Baby Gar 33-foot $9,800 (400 h.p.) and $11,800 (500 h.p.). A testimonial list names 'Mr. P. K. Wrigley, Sportsman, Chicago'.",
  "reliability": "Builder's advertisements; prices repeated consistently across several advertisements in the issue.",
  "limitations": "OCR text; digits not checked against page images.",
  "locator": "Gar Wood advertisements; testimonial page n272",
  "geography": "United States; Chicago (one named owner)"
}
```

### New equipment records (3)

```json
{
  "id": "EQ-TRN-NEW-1",
  "recordKind": "type",
  "registryClass": "historical",
  "temporalClass": "primary",
  "canonicalName": "Mahogany speed runabout (standardised motor boat)",
  "category": "transportation",
  "subcategory": "watercraft",
  "description": "Factory-built mahogany runabouts of 22 to 33 feet with inboard marine engines of 70 to 500 horsepower and speeds of 25 to 55 m.p.h., sold at advertised list prices: Chris-Craft 22-foot Cadet $2,250 and 26-foot $4,000; Gar Wood Baby Gar models $3,500 to $11,800 f.o.b. Detroit. Earlier custom racing and commuting boats were built to order at far higher prices.",
  "alternativeNames": [
    "runabout",
    "speed boat",
    "Baby Gar",
    "Chris-Craft"
  ],
  "periodTerminology": [
    "runabout",
    "standardized runabout",
    "speed boat"
  ],
  "introduction": {
    "date": "1927",
    "note": "Prices as advertised in Motor Boating, January and February 1927."
  },
  "availability": {
    "classification": "rare",
    "existedIn1927": "yes",
    "chicagoAvailability": "inferred",
    "basis": "National advertising with list prices; a Gar Wood testimonial names a Chicago owner (P. K. Wrigley, OCR only) and a Chicago yacht broker advertised in the same magazine. No Chicago dealer or Chicago price was read.",
    "geographicNotes": "Built at Algonac and Detroit, Michigan, on the Great Lakes; Lake Michigan harbours and yacht clubs would be the Chicago setting."
  },
  "confidence": "directly-documented",
  "citations": [
    {
      "sourceId": "SRC-TRN-NEW-5",
      "locator": "n219-n220",
      "supports": "Chris-Craft 26-foot $4,000 and 22-foot $2,250, speeds and engines"
    },
    {
      "sourceId": "SRC-TRN-NEW-6",
      "locator": "Gar Wood advertisements",
      "supports": "Gar Wood Baby Gar prices and a Chicago owner (OCR)"
    }
  ],
  "unresolvedQuestions": [
    "Chicago dealers for Chris-Craft and Gar Wood boats in 1927.",
    "Mooring, harbour and winter storage charges at Chicago Yacht Club and Columbia Yacht Club; club dues."
  ],
  "reviewStatus": "unreviewed",
  "manufacturers": [
    {
      "name": "Chris Smith & Sons Boat Co.",
      "note": "Algonac, Michigan",
      "sourceIds": [
        "SRC-TRN-NEW-5"
      ]
    },
    {
      "name": "Gar Wood",
      "note": "Detroit",
      "sourceIds": [
        "SRC-TRN-NEW-6"
      ]
    }
  ],
  "materials": [
    "mahogany planking",
    "bronze fittings"
  ],
  "typicalOwners": [
    "wealthy sportsmen",
    "North Shore and lake-front households"
  ],
  "acquisitionChannels": [
    "specialist-dealer",
    "secondhand"
  ],
  "socialAssociations": "Summer leisure of the rich; a boat at this price was two to nearly ten years of an unskilled man's wages.",
  "infrastructureDependencies": "A boathouse, mooring or club berth, and marine gasoline.",
  "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)",
  "artworkBrief": "A long, low varnished-mahogany runabout with a split windshield, open cockpits fore and aft of the engine hatch, chrome cleats and a flagstaff at the stern; no builder's name, script or emblem on the hull."
}
```

```json
{
  "id": "EQ-TRN-NEW-2",
  "recordKind": "item",
  "registryClass": "historical",
  "temporalClass": "primary",
  "canonicalName": "Extra-fare limited train (Twentieth Century Limited)",
  "category": "transportation",
  "subcategory": "rail",
  "description": "All-Pullman express trains that charged an extra fare on top of rail and Pullman fares for speed and service. The New York Central's Twentieth Century Limited ran New York-Chicago in 20 hours, with an extra fare of $9.60, and seldom left New York in fewer than three sections; it carried more passengers than all the Central's other New York-Chicago Pullman trains combined.",
  "alternativeNames": [
    "the Century"
  ],
  "periodTerminology": [
    "extra-fare train",
    "limited"
  ],
  "introduction": {
    "date": "1927-02",
    "note": "Fare and running time as reported in February 1927; the train itself dated from 1902 (background, not read)."
  },
  "availability": {
    "classification": "commercially-available",
    "existedIn1927": "yes",
    "chicagoAvailability": "documented",
    "basis": "New York-Chicago service reported in 1927 (SRC-TRN-NEW-1)."
  },
  "confidence": "directly-documented",
  "citations": [
    {
      "sourceId": "SRC-TRN-NEW-1",
      "locator": "n11",
      "supports": "Running time, sections and $9.60 extra fare"
    }
  ],
  "unresolvedQuestions": [
    "The total New York-Chicago fare (rail, Pullman and extra fare) for a lower berth, compartment and drawing room in 1927.",
    "Chicago station (LaSalle Street) departure time in 1927."
  ],
  "reviewStatus": "unreviewed",
  "typicalOwners": [
    "business travellers",
    "wealthy travellers"
  ],
  "acquisitionChannels": [
    "subscription-or-service"
  ],
  "socialAssociations": "Speed and status between the two largest cities; the extra fare alone was about 20 hours of unskilled pay.",
  "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)",
  "artworkBrief": "A long train of dark Pullman cars behind a steam locomotive at a covered city terminal, porters with luggage carts; no railway name boards, drumhead signs or company emblems."
}
```

```json
{
  "id": "EQ-TRN-NEW-3",
  "recordKind": "item",
  "registryClass": "historical",
  "temporalClass": "primary",
  "canonicalName": "Transatlantic liner passage (first class)",
  "category": "transportation",
  "subcategory": "watercraft",
  "description": "First-class one-way passage between New York and Europe, advertised to Chicago readers: United States Lines' Leviathan from $290 and George Washington from $231 (March 1927), against second class at $147.50 and $136.25 and third at $92.50 and $87.50 on the same ships.",
  "periodTerminology": [
    "first class",
    "saloon"
  ],
  "introduction": {
    "date": "1927-03",
    "note": "Fares as advertised in the Chicago Sunday Tribune, 27 March 1927."
  },
  "availability": {
    "classification": "rare",
    "existedIn1927": "yes",
    "chicagoAvailability": "documented",
    "basis": "Steamship advertisements in the Chicago Sunday Tribune (SRC-TRN-NEW-3)."
  },
  "confidence": "directly-documented",
  "citations": [
    {
      "sourceId": "SRC-TRN-NEW-3",
      "locator": "n60",
      "supports": "Minimum first, second and third-class fares on two United States Lines ships"
    }
  ],
  "unresolvedQuestions": [
    "Suite and de luxe cabin prices.",
    "Rail and Pullman cost from Chicago to the port, and tips at sea."
  ],
  "reviewStatus": "unreviewed",
  "typicalOwners": [
    "wealthy travellers"
  ],
  "acquisitionChannels": [
    "subscription-or-service"
  ],
  "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)"
}
```

### Price observations (15)

```json
{
  "id": "PR-TRN-NEW-1",
  "equipmentId": "EQ-TRN-0005",
  "itemAsListed": "Lincoln '8': 2-p sport roadster, 7-p sport touring, 4-p sport phaeton $4,700; 4-p coupe $4,800; 4-p sedan $5,000; 5-p sedan $5,100; 7-p sedan $5,300; 7-p limousine $5,500",
  "amount": 4700,
  "amountHigh": 5500,
  "currency": "USD",
  "unit": "each",
  "priceType": "retail",
  "date": "1927-01-27",
  "place": "United States (list prices, Chicago Show week)",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-TRN-014",
  "locator": "'Prices and Weights of Current Passenger Car Models', pages n41-n42",
  "notes": "Factory list prices. Motor Age of 6 January 1927 (SRC-TRN-015) notes Bendix four-wheel brakes as $200 extra. 194 to 228 weeks of unskilled pay ($24.13)."
}
```

```json
{
  "id": "PR-TRN-NEW-2",
  "equipmentId": "EQ-TRN-0005",
  "itemAsListed": "Pierce-Arrow '36' (runabout to French landau)",
  "amount": 5875,
  "amountHigh": 8000,
  "currency": "USD",
  "unit": "each",
  "priceType": "retail",
  "date": "1927-01-27",
  "place": "United States (list prices)",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-TRN-014",
  "locator": "pages n41-n42",
  "notes": "French limousine $7,500; French landau $8,000. 244 to 332 weeks of unskilled pay."
}
```

```json
{
  "id": "PR-TRN-NEW-3",
  "equipmentId": "EQ-TRN-0005",
  "itemAsListed": "Pierce-Arrow '80' (runabout to enclosed-drive limousine)",
  "amount": 2895,
  "amountHigh": 4045,
  "currency": "USD",
  "unit": "each",
  "priceType": "retail",
  "date": "1927-01-27",
  "place": "United States (list prices)",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-TRN-014",
  "locator": "pages n41-n42",
  "notes": "Limousine coach $3,450."
}
```

```json
{
  "id": "PR-TRN-NEW-4",
  "equipmentId": "EQ-TRN-0005",
  "itemAsListed": "Packard '8' (runabout to sedan limousine)",
  "amount": 3850,
  "amountHigh": 5100,
  "currency": "USD",
  "unit": "each",
  "priceType": "retail",
  "date": "1927-01-27",
  "place": "United States (list prices)",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-TRN-014",
  "locator": "pages n41-n42",
  "notes": "143-in. sedan $5,000; sedan limousine $5,100. Packard '6' $2,585-2,885 in the same table."
}
```

```json
{
  "id": "PR-TRN-NEW-5",
  "equipmentId": "EQ-TRN-0005",
  "itemAsListed": "Stutz AA (131-in. and 145-in. chassis, De Luxe and Custom)",
  "amount": 3150,
  "amountHigh": 3995,
  "currency": "USD",
  "unit": "each",
  "priceType": "retail",
  "date": "1927-01-27",
  "place": "United States (list prices)",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-TRN-014",
  "locator": "pages n41-n42",
  "notes": "Weymann flexible fabric bodies (SRC-TRN-015)."
}
```

```json
{
  "id": "PR-TRN-NEW-6",
  "equipmentId": "EQ-TRN-0005",
  "itemAsListed": "Locomobile '48'",
  "amount": 7460,
  "amountHigh": 10300,
  "currency": "USD",
  "unit": "each",
  "priceType": "retail",
  "date": "1927-01-27",
  "place": "United States (list prices)",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-TRN-014",
  "locator": "pages n41-n42",
  "notes": "Highest list price in the table read; Cunningham $6,150-8,100 and McFarlan TV $5,600-9,000 also listed. Rolls-Royce: 'Manufacturers do not quote list prices.' Duesenberg not listed. $10,300 was about 8.2 years of unskilled pay."
}
```

```json
{
  "id": "PR-TRN-NEW-7",
  "equipmentId": "EQ-TRN-0005",
  "itemAsListed": "Used Lincoln 7-passenger sedan, 4-wheel brakes",
  "amount": 4500,
  "currency": "USD",
  "unit": "each",
  "priceType": "secondhand",
  "date": "1927-11-06",
  "place": "Chicago",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-TRN-NEW-4",
  "locator": "page n185",
  "notes": "Dealer's used-car list; model year not stated."
}
```

```json
{
  "id": "PR-TRN-NEW-8",
  "equipmentId": "EQ-TRN-0005",
  "itemAsListed": "Used Lincolns: club roadster, sedans, Le Baron sedan, sport phaetons",
  "amount": 450,
  "amountHigh": 3500,
  "currency": "USD",
  "unit": "each",
  "priceType": "secondhand",
  "date": "1927-11-06",
  "place": "Chicago",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-TRN-NEW-4",
  "locator": "page n185",
  "notes": "Sedans $1,500-3,250; sport phaetons $450, $925 and $3,000. The $450 phaeton (about 19 weeks of unskilled pay) shows an old luxury car within reach of a modest buyer, though not its running costs."
}
```

```json
{
  "id": "PR-TRN-NEW-9",
  "equipmentId": "EQ-TRN-NEW-1",
  "itemAsListed": "Chris-Craft 26-foot runabout, 40 m.p.h., Kermath 150 h.p.",
  "amount": 4000,
  "currency": "USD",
  "unit": "each",
  "priceType": "retail",
  "date": "1927-02",
  "place": "Algonac, Michigan (national advertisement)",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-TRN-NEW-5",
  "locator": "page n219",
  "notes": "166 weeks of unskilled pay."
}
```

```json
{
  "id": "PR-TRN-NEW-10",
  "equipmentId": "EQ-TRN-NEW-1",
  "itemAsListed": "Chris-Craft 'Cadet' 22-foot runabout, 25 m.p.h., Kermath 70 h.p.",
  "amount": 2250,
  "currency": "USD",
  "unit": "each",
  "priceType": "retail",
  "date": "1927-02",
  "place": "Algonac, Michigan (national advertisement)",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-TRN-NEW-5",
  "locator": "page n220",
  "notes": "93 weeks of unskilled pay."
}
```

```json
{
  "id": "PR-TRN-NEW-11",
  "equipmentId": "EQ-TRN-NEW-1",
  "itemAsListed": "Gar Wood Baby Gar Jr. 26-foot to Baby Gar 33-foot (500 h.p., 55 m.p.h.)",
  "amount": 3500,
  "amountHigh": 11800,
  "currency": "USD",
  "unit": "each",
  "priceType": "retail",
  "date": "1927-01",
  "place": "Detroit (f.o.b.; national advertisement)",
  "observationType": "documented",
  "confidence": "unverified",
  "sourceId": "SRC-TRN-NEW-6",
  "locator": "Gar Wood advertisements",
  "notes": "OCR only; the figures recur consistently across several advertisements but the digits were not checked against page images. Baby Gar 28 $6,000; Baby Gar 33 $9,800 (400 h.p.)."
}
```

```json
{
  "id": "PR-TRN-NEW-12",
  "equipmentId": "EQ-TRN-NEW-2",
  "itemAsListed": "Twentieth Century Limited extra fare, New York-Chicago",
  "amount": 9.6,
  "currency": "USD",
  "unit": "per journey",
  "priceType": "fee",
  "date": "1927-02-11",
  "place": "New York-Chicago",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-TRN-NEW-1",
  "locator": "page n11",
  "notes": "Charged on top of rail and Pullman fares. About 20 hours of unskilled pay."
}
```

```json
{
  "id": "PR-TRN-NEW-13",
  "equipmentId": "EQ-TRN-NEW-3",
  "itemAsListed": "S.S. Leviathan, first class, from",
  "amount": 290,
  "currency": "USD",
  "unit": "one way",
  "priceType": "retail",
  "date": "1927-03-27",
  "place": "Chicago (advertised); New York-Europe",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-TRN-NEW-3",
  "locator": "page n60",
  "notes": "Second class $147.50, third $92.50 on the same ship. 12 weeks of unskilled pay for the cheapest first-class berth."
}
```

```json
{
  "id": "PR-TRN-NEW-14",
  "equipmentId": "EQ-TRN-NEW-3",
  "itemAsListed": "S.S. George Washington, first class, from",
  "amount": 231,
  "currency": "USD",
  "unit": "one way",
  "priceType": "retail",
  "date": "1927-03-27",
  "place": "Chicago (advertised); New York-Europe",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-TRN-NEW-3",
  "locator": "page n60",
  "notes": "Second class $136.25, third $87.50."
}
```

```json
{
  "id": "PR-TRN-NEW-15",
  "equipmentId": "EQ-TRN-0031",
  "itemAsListed": "Proposed New York-Chicago air passenger fare (Bellanca three-motor planes)",
  "amount": 60,
  "currency": "USD",
  "unit": "one way",
  "priceType": "estimate",
  "date": "1927-07-04",
  "place": "New York-Chicago",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-TRN-NEW-2",
  "locator": "page n21",
  "notes": "A proposed fare for a service not yet operating, '50% greater than railroad fare'; the planes cost $28,500 each. OCR text."
}
```

### Availability observations (1)

```json
{
  "id": "AV-TRN-NEW-1",
  "equipmentId": "EQ-TRN-0005",
  "region": "Chicago",
  "date": "1927-11",
  "classification": "rare",
  "basis": "Used Lincolns from $450 to $4,500 were advertised by a Chicago dealer in the Sunday Tribune.",
  "confidence": "directly-documented",
  "sourceIds": [
    "SRC-TRN-NEW-4"
  ],
  "practicalAccess": "open",
  "notes": "Secondhand luxury cars reached buyers well below the new-car class; running costs and a chauffeur did not fall with the price."
}
```

### Relationships (5)

```json
{
  "id": "REL-TRN-NEW-1",
  "from": "EQ-TRN-NEW-2",
  "to": "EQ-TRN-0019",
  "type": "requires",
  "basis": "documented",
  "confidence": "directly-documented",
  "sourceIds": [
    "SRC-TRN-NEW-1"
  ],
  "note": "The Century was a Pullman train; passengers held Pullman accommodation as well as the extra fare."
}
```

```json
{
  "id": "REL-TRN-NEW-2",
  "from": "EQ-TRN-0031",
  "to": "EQ-TRN-NEW-2",
  "type": "alternative-to",
  "basis": "documented",
  "confidence": "directly-documented",
  "sourceIds": [
    "SRC-TRN-NEW-2"
  ],
  "note": "The proposed New York-Chicago air service was priced against the railroad fare."
}
```

```json
{
  "id": "REL-TRN-NEW-3",
  "from": "EQ-TRN-NEW-3",
  "to": "EQ-TRN-0029",
  "type": "alternative-to",
  "basis": "documented",
  "confidence": "directly-documented",
  "sourceIds": [
    "SRC-TRN-NEW-3"
  ],
  "note": "Class choices on the same crossing."
}
```

```json
{
  "id": "REL-TRN-NEW-4",
  "from": "EQ-TRN-NEW-1",
  "to": "EQ-TRN-0072",
  "type": "alternative-to",
  "basis": "inferred",
  "confidence": "strongly-inferred",
  "sourceIds": [],
  "note": "The outboard on a rowboat was the cheap way onto the water."
}
```

```json
{
  "id": "REL-TRN-NEW-5",
  "from": "EQ-TRN-NEW-1",
  "toText": "Boathouse, harbour mooring or yacht-club berth and winter storage",
  "type": "storage-or-transport",
  "basis": "inferred",
  "confidence": "strongly-inferred",
  "sourceIds": [],
  "note": "Charges not found."
}
```

## domestic-and-institutional.json

### New sources (5)

```json
{
  "id": "SRC-DOM-NEW-1",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Sunday Tribune, 6 February 1927 (1400 Lake Shore Drive co-operative advertisement)",
  "publicationDate": "1927-02-06",
  "sourceType": "primary-advertisement",
  "accessLevel": "pages-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-02-06_86_6",
  "summary": "Elmer A. Claar & Co., exclusive agents, for 1400 Lake Shore Drive, '100% co-operative': monthly assessments and equity costs by size, 4 rooms $56.38 up and $3,300 up; 5 rooms $114.66 up and $6,700 up; 6 rooms $165.71 up and $9,700 up; 7-8 rooms $319.46 and $18,760; occupancy 1 May.",
  "reliability": "Selling agent's display advertisement.",
  "limitations": "Asking terms; whether equity could be financed is not stated.",
  "locator": "page n25 (page image checked)",
  "geography": "Chicago, Near North Side (Lake Shore Drive)"
}
```

```json
{
  "id": "SRC-DOM-NEW-2",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Sunday Tribune, 10 April 1927 (apartment advertisements)",
  "publicationDate": "1927-04-10",
  "sourceType": "primary-advertisement",
  "accessLevel": "pages-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-04-10_86_15",
  "summary": "Monthly rents for large North Side apartments: Willoughby & Co., 1411 North State St. (3 master bedrooms, 3 baths, fireplace) $350; 411 Briar Place $250; 325 Fullerton Parkway (4 master bedrooms, 4 baths, 3 maids' rooms) $485; 2350 Lincoln Park West (4 master bedrooms, 5 baths, 3 maids' rooms) $500; 2335 Commonwealth Ave. $140, $165 and $200 with electric refrigeration and cedar closet. Claar: a 6-room apartment at 1400 Lake Shore Drive at $300 a month with hotel service available. Another advertisement offers apartments with maids' rooms at $80-140.",
  "reliability": "Agents' display advertisements read from the page image.",
  "limitations": "Asking rents; lease terms not given.",
  "locator": "page n169 (w5000 page image checked)",
  "geography": "Chicago, Near North Side and Lincoln Park"
}
```

```json
{
  "id": "SRC-DOM-NEW-3",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Sunday Tribune, 13 March 1927 (houses for sale)",
  "publicationDate": "1927-03-13",
  "sourceType": "primary-advertisement",
  "accessLevel": "pages-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-03-13_86_11",
  "summary": "E. P. Maynard & Co., Hubbard Woods: a new 6-room English-type house with fireplace, sun room, Kelvinator, automatic water heater, washer and mangle in the laundry, hot-water heat, oil burner and garage, $16,500; 'other real values, $11,000 to $60,000 and up'. An adjacent advertisement: East Side homes, 7 bedrooms, 3 baths and 2-car garage at $51,000, down to 5 bedrooms and 2 baths at $37,500.",
  "reliability": "Real-estate agents' display advertisements read from the page image.",
  "limitations": "Asking prices; the 'East Side' location was not identified further in the crop.",
  "locator": "page n170 (w5000 page image checked)",
  "geography": "Chicago North Shore suburbs (Winnetka/Hubbard Woods)"
}
```

```json
{
  "id": "SRC-DOM-NEW-4",
  "authorOrInstitution": "Chicago Tribune Company",
  "title": "Chicago Sunday Tribune, 2 January 1927 (Chicago Civic Opera advertisement)",
  "publicationDate": "1927-01-02",
  "sourceType": "primary-advertisement",
  "accessLevel": "pages-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/per_chicago-daily-tribune_1927-01-02_86_1",
  "summary": "Chicago Civic Opera at the Auditorium: 'Prices: $1 to $6'; a special performance (Otello) at $1, $1.50, $2, $2.50 and $3.",
  "reliability": "The company's own amusement advertisement.",
  "limitations": "Box subscriptions and box-holders' charges are not given.",
  "locator": "page n51 (w5000 page image checked)",
  "geography": "Chicago (Auditorium, Congress Street)"
}
```

```json
{
  "id": "SRC-DOM-NEW-5",
  "authorOrInstitution": "Porter Sargent",
  "title": "A Handbook of Private Schools for American Boys and Girls, 11th edition",
  "publicationDate": "1927",
  "sourceType": "primary-directory",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/in.ernet.dli.2015.89450",
  "summary": "Annual directory of private schools with tuition: Chicago Latin School (boys) $300-600; Chicago Latin School for Girls $400; Francis W. Parker School $180-300; University School for Girls day $200-450, boarding $1,500; Faulkner School for Girls $125-375; Harvard School for Boys $250-400; Lake Forest Academy boarding $1,100, day $340; Ferry Hall boarding $1,000, day $350; North Shore Country Day School (Winnetka) $175-475. Describes the North Side as 'the most fashionable residential section'.",
  "reliability": "Standard contemporary reference compiled from school returns.",
  "limitations": "OCR text of a Digital Library of India scan; digits not checked against page images; edition copyrighted 1927, figures may be from the preceding school year.",
  "locator": "East North Central section, about printed pp. 489-491 and 505",
  "geography": "Chicago and North Shore"
}
```

### New equipment records (5)

```json
{
  "id": "EQ-DOM-NEW-1",
  "recordKind": "category",
  "registryClass": "historical",
  "temporalClass": "primary",
  "canonicalName": "Luxury apartment, rented or co-operative (Lake Shore Drive and the North Side)",
  "category": "domestic-and-institutional",
  "subcategory": "housing",
  "description": "Large apartments of six to eight rooms or more on the Near North Side and Lincoln Park, with three or four master bedrooms, as many baths, fireplaces and up to three maids' rooms, rented at $250 to $500 a month in 1927, or bought as co-operative equities ($3,300 for four rooms to $18,760 for seven or eight at 1400 Lake Shore Drive) with monthly assessments of $56 to $319. Some offered hotel service; newer buildings advertised electric refrigeration.",
  "alternativeNames": [
    "co-operative apartment",
    "Lake Shore Drive apartment"
  ],
  "periodTerminology": [
    "100% co-operative",
    "master bedrooms",
    "maids' rooms"
  ],
  "introduction": {
    "date": "1927",
    "note": "Rents and equity prices as advertised in the Chicago Sunday Tribune, February-April 1927."
  },
  "availability": {
    "classification": "rare",
    "existedIn1927": "yes",
    "chicagoAvailability": "documented",
    "basis": "Agents' advertisements in the Chicago Sunday Tribune (SRC-DOM-NEW-1, SRC-DOM-NEW-2)."
  },
  "confidence": "directly-documented",
  "citations": [
    {
      "sourceId": "SRC-DOM-NEW-1",
      "locator": "n25",
      "supports": "Co-operative equity and assessment schedule"
    },
    {
      "sourceId": "SRC-DOM-NEW-2",
      "locator": "n169",
      "supports": "Rents, room counts, maids' rooms, electric refrigeration, hotel service"
    }
  ],
  "unresolvedQuestions": [
    "Whether co-operative equities were financed and on what terms.",
    "Gold Coast single-family mansion prices and running costs (no 1927 sale found)."
  ],
  "reviewStatus": "unreviewed",
  "typicalOwners": [
    "wealthy families",
    "professional and business households"
  ],
  "acquisitionChannels": [
    "rental",
    "specialist-dealer"
  ],
  "socialAssociations": "The address itself carried status; Zorbaugh (SRC-DOM-030) describes the Gold Coast beside the rooming-house district and the slum.",
  "infrastructureDependencies": "Resident servants for the maids' rooms; building staff (hotel service in some buildings).",
  "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)",
  "artworkBrief": "A tall lakefront apartment block of pale stone, a uniformed doorman under a canopy, a long drawing room with a fireplace and tall windows over the lake; buildings unnamed and not modelled on an identifiable real building."
}
```

```json
{
  "id": "EQ-DOM-NEW-2",
  "recordKind": "category",
  "registryClass": "historical",
  "temporalClass": "primary",
  "canonicalName": "New suburban house with modern equipment (North Shore)",
  "category": "domestic-and-institutional",
  "subcategory": "housing",
  "description": "Houses for sale in the North Shore suburbs and on the city's edge, advertised by their equipment: fireplace, sun room, mechanical refrigerator (Kelvinator, Frigidaire), automatic water heater, laundry washer and mangle, hot-water heat with an oil burner, and garage. A new 6-room house at Hubbard Woods cost $16,500; agents offered others from $11,000 to $60,000 and up; seven-bedroom houses $37,500 to $51,000.",
  "periodTerminology": [
    "English type",
    "sun room",
    "oil burner"
  ],
  "introduction": {
    "date": "1927",
    "note": "Prices as advertised in March 1927."
  },
  "availability": {
    "classification": "rare",
    "existedIn1927": "yes",
    "chicagoAvailability": "documented",
    "basis": "Agents' advertisements in the Chicago Sunday Tribune, 13 March 1927 (SRC-DOM-NEW-3)."
  },
  "confidence": "directly-documented",
  "citations": [
    {
      "sourceId": "SRC-DOM-NEW-3",
      "locator": "n170",
      "supports": "House prices and listed equipment"
    }
  ],
  "unresolvedQuestions": [
    "Mortgage terms for houses in this class."
  ],
  "reviewStatus": "unreviewed",
  "typicalOwners": [
    "business and professional families"
  ],
  "acquisitionChannels": [
    "specialist-dealer"
  ],
  "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)"
}
```

```json
{
  "id": "EQ-DOM-NEW-3",
  "recordKind": "type",
  "registryClass": "historical",
  "temporalClass": "supporting",
  "canonicalName": "Domestic oil burner (automatic oil heating)",
  "category": "domestic-and-institutional",
  "subcategory": "heating",
  "description": "An oil burner fitted to a house's boiler or furnace in place of hand-fired coal, advertised in 1927 as a selling point of new North Shore houses (with hot-water heat) alongside mechanical refrigerators. Brands named in advertisements included Nokol (OCR only).",
  "periodTerminology": [
    "oil burner"
  ],
  "introduction": {
    "date": "1927",
    "note": "As a feature of advertised houses, March 1927."
  },
  "availability": {
    "classification": "uncommon",
    "existedIn1927": "yes",
    "chicagoAvailability": "documented",
    "basis": "Named in a Hubbard Woods house advertisement in the Chicago Sunday Tribune (SRC-DOM-NEW-3)."
  },
  "confidence": "directly-documented",
  "citations": [
    {
      "sourceId": "SRC-DOM-NEW-3",
      "locator": "n170",
      "supports": "Oil burner with hot-water heat in an advertised house"
    }
  ],
  "unresolvedQuestions": [
    "Price of an installed oil burner and fuel oil cost in Chicago in 1927."
  ],
  "reviewStatus": "unreviewed",
  "typicalOwners": [
    "owners of new and expensive houses"
  ],
  "acquisitionChannels": [
    "specialist-dealer"
  ],
  "infrastructureDependencies": "Fuel oil delivery and storage; electric current for the burner motor and controls.",
  "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)"
}
```

```json
{
  "id": "EQ-DOM-NEW-4",
  "recordKind": "item",
  "registryClass": "historical",
  "temporalClass": "primary",
  "canonicalName": "Chicago Civic Opera seat (Auditorium season)",
  "category": "domestic-and-institutional",
  "subcategory": "theater",
  "description": "Tickets for the Chicago Civic Opera's season at the Auditorium, $1 to $6 in January 1927, with special performances at $1 to $3. Boxes, held by subscribers, are not priced in the advertisement read.",
  "introduction": {
    "date": "1927-01",
    "note": "Prices as advertised 2 January 1927."
  },
  "availability": {
    "classification": "commercially-available",
    "existedIn1927": "yes",
    "chicagoAvailability": "documented",
    "basis": "The company's advertisement in the Chicago Sunday Tribune (SRC-DOM-NEW-4)."
  },
  "confidence": "directly-documented",
  "citations": [
    {
      "sourceId": "SRC-DOM-NEW-4",
      "locator": "n51",
      "supports": "Seat prices"
    }
  ],
  "unresolvedQuestions": [
    "Box subscription prices and who held the boxes in 1927."
  ],
  "reviewStatus": "unreviewed",
  "typicalOwners": [
    "opera-goers of all classes in the upper galleries; society in the boxes"
  ],
  "acquisitionChannels": [
    "subscription-or-service"
  ],
  "socialAssociations": "Box-holding was a society institution; a gallery seat at $1 was two hours of unskilled pay.",
  "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)",
  "artworkBrief": "A horseshoe of gilded boxes in a great theatre, evening dress in the boxes and plainer clothes in the gallery; the building unnamed."
}
```

```json
{
  "id": "EQ-DOM-NEW-5",
  "recordKind": "category",
  "registryClass": "historical",
  "temporalClass": "supporting",
  "canonicalName": "Private day and boarding school (Chicago and North Shore)",
  "category": "domestic-and-institutional",
  "subcategory": "school",
  "description": "Private schools serving Chicago's wealthy families, with tuition as listed in Sargent's 1927 handbook: city day schools such as the Chicago Latin School ($300-600) and Francis W. Parker School ($180-300); girls' schools with boarding at about $1,500 (University School for Girls); North Shore boarding schools at $1,000-1,100 (Ferry Hall, Lake Forest Academy) and the North Shore Country Day School ($175-475).",
  "introduction": {
    "date": "1927",
    "note": "Tuition as listed in the 1927 edition."
  },
  "availability": {
    "classification": "specialist",
    "existedIn1927": "yes",
    "chicagoAvailability": "documented",
    "basis": "Chicago and North Shore schools listed in Sargent's handbook (SRC-DOM-NEW-5)."
  },
  "confidence": "strongly-inferred",
  "citations": [
    {
      "sourceId": "SRC-DOM-NEW-5",
      "locator": "about printed pp. 489-491, 505",
      "supports": "Schools and tuition (OCR)"
    }
  ],
  "unresolvedQuestions": [
    "Check the tuition digits against page images.",
    "Extras (books, uniforms, music, riding) beyond tuition."
  ],
  "reviewStatus": "unreviewed",
  "typicalOwners": [
    "wealthy and upper-middle-class families"
  ],
  "acquisitionChannels": [
    "institution"
  ],
  "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)"
}
```

### Price observations (12)

```json
{
  "id": "PR-DOM-NEW-1",
  "equipmentId": "EQ-DOM-NEW-1",
  "itemAsListed": "1400 Lake Shore Drive, 7-8 rooms, cost of equity",
  "amount": 18760,
  "currency": "USD",
  "unit": "each",
  "priceType": "retail",
  "date": "1927-02-06",
  "place": "Chicago (1400 Lake Shore Drive)",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-DOM-NEW-1",
  "locator": "page n25",
  "notes": "About 15 years of unskilled pay. 4 rooms $3,300 up; 5 rooms $6,700 up; 6 rooms $9,700 up."
}
```

```json
{
  "id": "PR-DOM-NEW-2",
  "equipmentId": "EQ-DOM-NEW-1",
  "itemAsListed": "1400 Lake Shore Drive, monthly assessment, 4 rooms up to 7-8 rooms",
  "amount": 56.38,
  "amountHigh": 319.46,
  "currency": "USD",
  "unit": "per month",
  "priceType": "maintenance",
  "date": "1927-02-06",
  "place": "Chicago (1400 Lake Shore Drive)",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-DOM-NEW-1",
  "locator": "page n25",
  "notes": "5 rooms $114.66 up; 6 rooms $165.71 up. The largest assessment was 13 weeks of unskilled pay every month."
}
```

```json
{
  "id": "PR-DOM-NEW-3",
  "equipmentId": "EQ-DOM-NEW-1",
  "itemAsListed": "2350 Lincoln Park West, 4 master bedrooms, 5 baths, 3 maids' rooms",
  "amount": 500,
  "currency": "USD",
  "unit": "per month",
  "priceType": "rental",
  "date": "1927-04-10",
  "place": "Chicago (Lincoln Park)",
  "seller": "Willoughby & Co.",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-DOM-NEW-2",
  "locator": "page n169",
  "notes": "325 Fullerton Parkway (4 master bedrooms, 4 baths, 3 maids' rooms) $485. About 21 weeks of unskilled pay a month."
}
```

```json
{
  "id": "PR-DOM-NEW-4",
  "equipmentId": "EQ-DOM-NEW-1",
  "itemAsListed": "1411 North State St., large living room with fireplace, 3 master bedrooms, 3 baths",
  "amount": 350,
  "currency": "USD",
  "unit": "per month",
  "priceType": "rental",
  "date": "1927-04-10",
  "place": "Chicago (Near North Side)",
  "seller": "Willoughby & Co.",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-DOM-NEW-2",
  "locator": "page n169",
  "notes": "411 Briar Place, 3 master bedrooms, 3 baths, $250."
}
```

```json
{
  "id": "PR-DOM-NEW-5",
  "equipmentId": "EQ-DOM-NEW-1",
  "itemAsListed": "1400 Lake Shore Drive, 6-room apartment, hotel service available",
  "amount": 300,
  "currency": "USD",
  "unit": "per month",
  "priceType": "rental",
  "date": "1927-04-10",
  "place": "Chicago (1400 Lake Shore Drive)",
  "seller": "Elmer A. Claar & Co.",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-DOM-NEW-2",
  "locator": "page n169",
  "notes": null
}
```

```json
{
  "id": "PR-DOM-NEW-6",
  "equipmentId": "EQ-DOM-NEW-1",
  "itemAsListed": "2335 Commonwealth Ave., apartments with electric refrigeration and cedar closet",
  "amount": 140,
  "amountHigh": 200,
  "currency": "USD",
  "unit": "per month",
  "priceType": "rental",
  "date": "1927-04-10",
  "place": "Chicago (Lincoln Park)",
  "seller": "Willoughby & Co.",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-DOM-NEW-2",
  "locator": "page n169",
  "notes": "$140, $165 and $200."
}
```

```json
{
  "id": "PR-DOM-NEW-7",
  "equipmentId": "EQ-DOM-NEW-2",
  "itemAsListed": "New 6-room English-type house, Hubbard Woods, with Kelvinator, oil burner and garage",
  "amount": 16500,
  "currency": "USD",
  "unit": "each",
  "priceType": "retail",
  "date": "1927-03-13",
  "place": "Hubbard Woods (Winnetka), Illinois",
  "seller": "E. P. Maynard & Co.",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-DOM-NEW-3",
  "locator": "page n170",
  "notes": "'Other real values, $11,000 to $60,000 and up'. About 13 years of unskilled pay."
}
```

```json
{
  "id": "PR-DOM-NEW-8",
  "equipmentId": "EQ-DOM-NEW-2",
  "itemAsListed": "East Side homes, 5 bedrooms and 2 baths to 7 bedrooms, 3 baths and 2-car garage",
  "amount": 37500,
  "amountHigh": 51000,
  "currency": "USD",
  "unit": "each",
  "priceType": "retail",
  "date": "1927-03-13",
  "place": "Chicago area ('East Side', not further identified)",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-DOM-NEW-3",
  "locator": "page n170",
  "notes": null
}
```

```json
{
  "id": "PR-DOM-NEW-9",
  "equipmentId": "EQ-DOM-NEW-4",
  "itemAsListed": "Chicago Civic Opera, Auditorium, seats",
  "amount": 1,
  "amountHigh": 6,
  "currency": "USD",
  "unit": "per seat per performance",
  "priceType": "retail",
  "date": "1927-01-02",
  "place": "Chicago (Auditorium)",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-DOM-NEW-4",
  "locator": "page n51",
  "notes": "Special performance $1, $1.50, $2, $2.50, $3. $6 was about 12 hours of unskilled pay."
}
```

```json
{
  "id": "PR-DOM-NEW-10",
  "equipmentId": "EQ-DOM-NEW-5",
  "itemAsListed": "Chicago Latin School (boys), tuition",
  "amount": 300,
  "amountHigh": 600,
  "currency": "USD",
  "unit": "per school year",
  "priceType": "fee",
  "date": "1927",
  "place": "Chicago (1531 N. Dearborn Parkway)",
  "observationType": "documented",
  "confidence": "unverified",
  "sourceId": "SRC-DOM-NEW-5",
  "locator": "about printed p. 489",
  "notes": "OCR only; digits not checked against the page image."
}
```

```json
{
  "id": "PR-DOM-NEW-11",
  "equipmentId": "EQ-DOM-NEW-5",
  "itemAsListed": "University School for Girls, boarding",
  "amount": 1500,
  "currency": "USD",
  "unit": "per school year",
  "priceType": "fee",
  "date": "1927",
  "place": "Chicago",
  "observationType": "documented",
  "confidence": "unverified",
  "sourceId": "SRC-DOM-NEW-5",
  "locator": "about printed p. 490",
  "notes": "Day pupils $200-450. OCR only."
}
```

```json
{
  "id": "PR-DOM-NEW-12",
  "equipmentId": "EQ-DOM-NEW-5",
  "itemAsListed": "Lake Forest Academy, boarding",
  "amount": 1100,
  "currency": "USD",
  "unit": "per school year",
  "priceType": "fee",
  "date": "1927",
  "place": "Lake Forest, Illinois",
  "observationType": "documented",
  "confidence": "unverified",
  "sourceId": "SRC-DOM-NEW-5",
  "locator": "about printed p. 505",
  "notes": "Day $340; Ferry Hall (girls) boarding $1,000, day $350. OCR only."
}
```

### Availability observations (1)

```json
{
  "id": "AV-DOM-NEW-1",
  "equipmentId": "EQ-DOM-0016",
  "region": "Chicago and North Shore",
  "date": "1927-03",
  "classification": "uncommon",
  "basis": "A Kelvinator named among the fittings of a $16,500 Hubbard Woods house (13 March 1927) and 'electric refrigeration' in Lincoln Park apartments at $140-200 a month (10 April 1927), both in Chicago Sunday Tribune advertisements read from page images.",
  "confidence": "directly-documented",
  "sourceIds": [
    "SRC-DOM-NEW-3",
    "SRC-DOM-NEW-2"
  ],
  "practicalAccess": "restricted-in-practice",
  "notes": "Advertised as a selling point of expensive houses and apartments, supporting ANA-053."
}
```

### Relationships (6)

```json
{
  "id": "REL-DOM-NEW-1",
  "from": "EQ-DOM-0052",
  "to": "EQ-DOM-NEW-1",
  "type": "part-of",
  "basis": "documented",
  "confidence": "directly-documented",
  "sourceIds": [
    "SRC-DOM-NEW-2"
  ],
  "note": "Large apartments were advertised with up to three maids' rooms."
}
```

```json
{
  "id": "REL-DOM-NEW-2",
  "from": "EQ-DOM-NEW-1",
  "to": "EQ-DOM-0016",
  "type": "optional-accessory",
  "basis": "documented",
  "confidence": "directly-documented",
  "sourceIds": [
    "SRC-DOM-NEW-2"
  ],
  "note": "Electric refrigeration advertised in some apartments."
}
```

```json
{
  "id": "REL-DOM-NEW-3",
  "from": "EQ-DOM-NEW-3",
  "to": "EQ-DOM-NEW-2",
  "type": "part-of",
  "basis": "documented",
  "confidence": "directly-documented",
  "sourceIds": [
    "SRC-DOM-NEW-3"
  ],
  "note": "Listed among the house's fittings."
}
```

```json
{
  "id": "REL-DOM-NEW-4",
  "from": "EQ-DOM-NEW-3",
  "to": "EQ-DOM-0006",
  "type": "requires",
  "basis": "documented",
  "confidence": "strongly-inferred",
  "sourceIds": [
    "SRC-DOM-NEW-3"
  ],
  "note": "The advertisement pairs the oil burner with hot-water heat, i.e. a boiler fired by oil instead of coal."
}
```

```json
{
  "id": "REL-DOM-NEW-5",
  "from": "EQ-DOM-NEW-3",
  "to": "EQ-DOM-0008",
  "type": "alternative-to",
  "basis": "inferred",
  "confidence": "strongly-inferred",
  "sourceIds": [],
  "note": "Oil replaced delivered coal and the work of firing it."
}
```

```json
{
  "id": "REL-DOM-NEW-6",
  "from": "EQ-DOM-NEW-2",
  "to": "EQ-DOM-0016",
  "type": "optional-accessory",
  "basis": "documented",
  "confidence": "directly-documented",
  "sourceIds": [
    "SRC-DOM-NEW-3"
  ],
  "note": "Kelvinator listed with the house."
}
```

## communications.json

### New sources (1)

```json
{
  "id": "SRC-COM-NEW-1",
  "authorOrInstitution": "Curtis Publishing Co. (Victor Talking Machine Co. advertisement)",
  "title": "Saturday Evening Post, vol. 199 no. 30 (22 January 1927): Victor 'Victrola with Radiola' advertisement",
  "publicationDate": "1927-01-22",
  "sourceType": "primary-advertisement",
  "accessLevel": "pages-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/sim_saturday-evening-post_1927-01-22_199_30",
  "summary": "Victor advertisement for combination instruments: the Orthophonic Victrola-Orthophonic Electrola and Radiola Number Nine-forty, with an eight-tube Radiola Super-Heterodyne, operating 'from electric-light socket', no batteries needed, list price $1,000; Number Nine-fifteen $600; Electrola Number Twelve-twenty-five $625.",
  "reliability": "Manufacturer's national advertisement with list prices.",
  "limitations": "National, not Chicago; whether the Nine-fifteen also ran without batteries was not established from the text read; a facing page (n97, OCR only) lists a Number Seven-three at $375, not checked.",
  "locator": "page n98, printed p. 97 (page image checked)",
  "geography": "United States"
}
```

### New equipment records (1)

```json
{
  "id": "EQ-COM-NEW-1",
  "recordKind": "type",
  "registryClass": "historical",
  "temporalClass": "primary",
  "canonicalName": "Radio-phonograph combination console and electrically amplified phonograph",
  "category": "communications",
  "subcategory": "sound-recording",
  "description": "Large walnut cabinets combining an Orthophonic phonograph, an electrical reproducing system (Victor's Electrola, Brunswick's Panatrope) and a radio receiver, sold as the top of the 1927 market: Victor's Number Nine-forty with an eight-tube Radiola Super-Heterodyne, running from the light socket, listed at $1,000; the Nine-fifteen at $600; the Electrola Twelve-twenty-five at $625. Ordinary cabinet phonographs cost a few tens of dollars by mail (EQ-COM-0061).",
  "alternativeNames": [
    "Electrola",
    "Panatrope",
    "radio-phonograph"
  ],
  "periodTerminology": [
    "Orthophonic Victrola",
    "Electrola",
    "Victrola with Radiola"
  ],
  "introduction": {
    "date": "1927-01",
    "note": "Models and prices as advertised in January 1927."
  },
  "availability": {
    "classification": "rare",
    "existedIn1927": "yes",
    "chicagoAvailability": "inferred",
    "basis": "National advertising with list prices (SRC-COM-NEW-1); a Chicago Tribune advertisement of 21 October 1927 for a Panatrope-radio combination was seen in OCR only."
  },
  "confidence": "directly-documented",
  "citations": [
    {
      "sourceId": "SRC-COM-NEW-1",
      "locator": "n98",
      "supports": "Models, list prices and socket operation of the Nine-forty"
    }
  ],
  "unresolvedQuestions": [
    "Chicago dealers' prices and time terms for combination consoles in 1927.",
    "Brunswick Panatrope and Atwater Kent console prices from a read page."
  ],
  "reviewStatus": "unreviewed",
  "manufacturers": [
    {
      "name": "Victor Talking Machine Co.",
      "note": "with Radio Corporation of America receivers",
      "sourceIds": [
        "SRC-COM-NEW-1"
      ]
    }
  ],
  "materials": [
    "walnut cabinet"
  ],
  "typicalOwners": [
    "wealthy households"
  ],
  "acquisitionChannels": [
    "specialist-dealer",
    "department-store"
  ],
  "infrastructureDependencies": "An AC lighting circuit for the socket-powered models.",
  "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved)",
  "artworkBrief": "A tall walnut console on turned legs with doors closing over a speaker grille, a lid over the turntable and a small dial panel; no maker's name, dog-and-gramophone trademark or nameplate."
}
```

### Price observations (3)

```json
{
  "id": "PR-COM-NEW-1",
  "equipmentId": "EQ-COM-NEW-1",
  "itemAsListed": "Orthophonic Victrola-Orthophonic Electrola and Radiola Number Nine-forty",
  "amount": 1000,
  "currency": "USD",
  "unit": "each",
  "priceType": "retail",
  "date": "1927-01-22",
  "place": "United States (list price)",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-COM-NEW-1",
  "locator": "page n98",
  "notes": "Eight-tube Radiola Super-Heterodyne; operates from the light socket. About 41 weeks of unskilled pay."
}
```

```json
{
  "id": "PR-COM-NEW-2",
  "equipmentId": "EQ-COM-NEW-1",
  "itemAsListed": "Victrola with Radiola Number Nine-fifteen",
  "amount": 600,
  "currency": "USD",
  "unit": "each",
  "priceType": "retail",
  "date": "1927-01-22",
  "place": "United States (list price)",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-COM-NEW-1",
  "locator": "page n98",
  "notes": null
}
```

```json
{
  "id": "PR-COM-NEW-3",
  "equipmentId": "EQ-COM-NEW-1",
  "itemAsListed": "Electrola Number Twelve-twenty-five",
  "amount": 625,
  "currency": "USD",
  "unit": "each",
  "priceType": "retail",
  "date": "1927-01-22",
  "place": "United States (list price)",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-COM-NEW-1",
  "locator": "page n98",
  "notes": null
}
```

### Availability observations (1)

```json
{
  "id": "AV-COM-NEW-1",
  "equipmentId": "EQ-COM-0026",
  "region": "United States",
  "date": "1927-01",
  "classification": "rare",
  "basis": "Victor advertised a socket-operated combination with an eight-tube Radiola at $1,000 list in the Saturday Evening Post (SRC-COM-NEW-1).",
  "confidence": "directly-documented",
  "sourceIds": [
    "SRC-COM-NEW-1"
  ],
  "practicalAccess": "restricted-in-practice",
  "notes": "Socket operation existed at the top of the market in January 1927; it does not show that cheap all-electric sets were common (ANA-044 stands)."
}
```

### Relationships (3)

```json
{
  "id": "REL-COM-NEW-1",
  "from": "EQ-COM-0026",
  "to": "EQ-COM-NEW-1",
  "type": "part-of",
  "basis": "documented",
  "confidence": "directly-documented",
  "sourceIds": [
    "SRC-COM-NEW-1"
  ],
  "note": "The Nine-forty's Radiola ran from the light socket."
}
```

```json
{
  "id": "REL-COM-NEW-2",
  "from": "EQ-COM-NEW-1",
  "to": "EQ-COM-0061",
  "type": "alternative-to",
  "basis": "inferred",
  "confidence": "strongly-inferred",
  "sourceIds": [],
  "note": "The ordinary cabinet phonograph at a small fraction of the price."
}
```

```json
{
  "id": "REL-COM-NEW-3",
  "from": "EQ-COM-NEW-1",
  "to": "EQ-COM-0062",
  "type": "consumable",
  "basis": "inferred",
  "confidence": "strongly-inferred",
  "sourceIds": [],
  "note": "Records."
}
```

## historical-economics.json

### New sources (1)

```json
{
  "id": "SRC-ECO-NEW-1",
  "authorOrInstitution": "U.S. Treasury Department, Bureau of Internal Revenue",
  "title": "Statistics of Income for 1927 (individual and corporation returns)",
  "publicationDate": "1929",
  "sourceType": "primary-government",
  "accessLevel": "pages-read",
  "accessed": "2026-12-06",
  "url": "https://www.irs.gov/pub/irs-soi/27soirepar.pdf",
  "summary": "Individual income-tax returns for 1927. Table 9 (Illinois, printed pp. 105-106): 378,858 returns by net-income class; derived, 88,417 (23.3%) reported $5,000 or more, 32,226 (8.5%) $10,000 or more, 8,593 (2.3%) $25,000 or more, 3,106 (0.8%) $50,000 or more, 994 (0.26%) $100,000 or more and 24 $1,000,000 or more. Table 4: Illinois population 7,296,000, 378,859 returns, net income $2,093,908,574. Table 11 (printed pp. 199-201): returns filed by place, Chicago 246,639, Evanston 8,520, Oak Park 9,355, Winnetka 1,913, Kenilworth 455, Glencoe 886, Highland Park 1,390, Lake Forest 736. Filing requirement under the Revenue Act of 1926 (printed p. 33): single persons with net income of $1,500, married persons $3,500, or anyone with gross income of $5,000.",
  "reliability": "Official tabulation of filed returns.",
  "limitations": "Returns, not households or persons: husband and wife could file separately, most wage earners filed no return, and figures are net income as defined for tax. Table 11 gives counts by place, not income classes. The PDF's page numbers run four ahead of the printed pages.",
  "locator": "Tables 4, 9 and 11; printed pp. 33, 105-106, 199-201 (page images checked except Lake Forest and Highland Park counts, OCR)",
  "geography": "Illinois; Chicago and suburbs"
}
```

## Edits to existing records

### EQ-TRN-0005 (transportation.json): `availability.chicagoAvailability`

- **Old:** inferred
- **New:** documented
- **Reason:** A Chicago dealer advertised used Lincolns in the Sunday Tribune, 6 November 1927 (SRC-TRN-NEW-4); Motor Age's Chicago Show issue printed the 1927 list prices (SRC-TRN-014).

### EQ-TRN-0005 (transportation.json): `availability.basis`

- **Old:** Prices of 55 to 140 weeks of a $40 contract wage (pass 11); ownership limited to the wealthy, firms and hire services.
- **New:** New-car list prices of $2,585 (Packard Six) to $10,300 (Locomobile 48) in January 1927 (SRC-TRN-014), 107 to 427 weeks of unskilled pay ($24.13); ownership limited to the wealthy, firms and hire services. Used Lincolns were advertised in Chicago from $450 to $4,500 (SRC-TRN-NEW-4).
- **Reason:** Adds the 1927 price table and Chicago evidence.

### EQ-TRN-0005 (transportation.json): `citations`

- **Old:** [SRC-TRN-004]
- **New:** [{"sourceId": "SRC-TRN-004", "supports": "1927 luxury price ranges, coachbuilders, GMAC terms"}, {"sourceId": "SRC-TRN-014", "locator": "pages n41-n42", "supports": "1927 list prices of Lincoln, Pierce-Arrow, Packard, Stutz, Locomobile, Cunningham and McFarlan; Rolls-Royce quoted no list price"}, {"sourceId": "SRC-TRN-NEW-4", "locator": "page n185", "supports": "Used Lincolns advertised in Chicago, $450-4,500"}]
- **Reason:** New evidence.

### EQ-TRN-0005 (transportation.json): `unresolvedQuestions`

- **Old:** ["Chicago luxury dealers and coachbuilders active in 1927.", "Lincoln 1927 prices (pass 11 gap)."]
- **New:** ["Chicago luxury dealers and coachbuilders active in 1927.", "Rolls-Royce (Springfield) and Duesenberg prices in 1927: Motor Age's table says Rolls-Royce did not quote list prices and does not list Duesenberg.", "Delivered Chicago prices (freight, tax and extras) as against f.o.b. list prices."]
- **Reason:** Lincoln list prices are now documented ($4,700-5,500; PR-TRN-NEW-1).

### EQ-TRN-0029 (transportation.json): `unresolvedQuestions`

- **Old:** ["First-class transatlantic fares in 1927.", "Chicago steamship ticket agencies."]
- **New:** ["Chicago steamship ticket agencies."]
- **Reason:** First-class minimum fares are documented in EQ-TRN-NEW-3 (Leviathan $290, George Washington $231, March 1927).

### EQ-COM-0026 (communications.json): `description`

- **Old:** Receivers designed to run entirely from AC house current, without batteries or add-on power units. The add-on units in Ward's 1927 catalogue show the industry moving that way, but no all-electric set was documented in this pass.
- **New:** Receivers designed to run entirely from AC house current, without batteries or add-on power units. In January 1927 Victor advertised a combination with an eight-tube Radiola Super-Heterodyne that 'operates from electric-light socket', no batteries needed, at $1,000 list (SRC-COM-NEW-1); the add-on units in Ward's 1927 catalogue show cheaper sets still depended on batteries or eliminators.
- **Reason:** A 1927 advertisement for a socket-powered set has now been read.

### EQ-COM-0026 (communications.json): `introduction`

- **Old:** {"date": null, "note": "Not dated in this pass."}
- **New:** {"date": "1927-01", "note": "Earliest date documented in this program: Victor's 22 January 1927 advertisement; earlier introduction not researched."}
- **Reason:** Dated by SRC-COM-NEW-1.

### EQ-COM-0026 (communications.json): `availability`

- **Old:** {"classification": "uncommon", "existedIn1927": "yes", "chicagoAvailability": "unknown", "basis": "Inferred from the add-on power units in Ward 1927 (SRC-COM-001); no 1927 advertisement for an all-electric set was read."}
- **New:** {"classification": "rare", "existedIn1927": "yes", "chicagoAvailability": "inferred", "basis": "A national advertisement offers a socket-powered set only in a $1,000 combination (SRC-COM-NEW-1); add-on power units for battery sets in Ward 1927 (SRC-COM-001). No Chicago advertisement for an all-electric set was read."}
- **Reason:** Existence documented; price places it at the top of the market.

### EQ-COM-0026 (communications.json): `confidence`

- **Old:** weakly-inferred
- **New:** directly-documented
- **Reason:** Existence in 1927 is now documented.

### EQ-COM-0026 (communications.json): `citations`

- **Old:** [SRC-COM-001]
- **New:** [{"sourceId": "SRC-COM-001", "locator": "leaf n425", "supports": "Add-on AC power units for battery sets."}, {"sourceId": "SRC-COM-NEW-1", "locator": "page n98", "supports": "Socket-operated Victrola-Electrola-Radiola Nine-forty at $1,000 list"}]
- **Reason:** New evidence.

### EQ-COM-0026 (communications.json): `unresolvedQuestions`

- **Old:** ["Find a 1927 advertisement for an all-electric set and its price; when did such sets become common in Chicago?"]
- **New:** ["Prices of cheaper stand-alone all-electric receivers in 1927 (RCA, Atwater Kent, Crosley), and when such sets became common in Chicago."]
- **Reason:** The first half is answered.

### EQ-DOM-0016 (domestic-and-institutional.json): `availability.chicagoAvailability`

- **Old:** inferred
- **New:** documented
- **Reason:** A Kelvinator is listed in a Hubbard Woods house advertisement (13 March 1927) and electric refrigeration in Lincoln Park apartment advertisements (10 April 1927), both read from Chicago Sunday Tribune page images (AV-DOM-NEW-1).

### EQ-DOM-0016 (domestic-and-institutional.json): `availability.basis`

- **Old:** Prices of $180-225 equal roughly 7.5 to 9 weeks of an unskilled worker's average weekly earnings of $24.13 (SRC-DOM-023), before electricity costs; required electric service. National advertising (SRC-DOM-008, SRC-DOM-010, SRC-DOM-011); no Chicago advertisement or ownership figure was read, so Chicago availability is inferred.
- **New:** Prices of $180-225 equal roughly 7.5 to 9 weeks of an unskilled worker's average weekly earnings of $24.13 (SRC-DOM-023), before electricity costs; required electric service. National advertising (SRC-DOM-008, SRC-DOM-010, SRC-DOM-011). Chicago real-estate advertisements of 1927 list a Kelvinator in a $16,500 North Shore house and electric refrigeration in $140-200-a-month apartments (SRC-DOM-NEW-3, SRC-DOM-NEW-2); no Chicago dealer price or ownership figure was read.
- **Reason:** Chicago-specific evidence.

### EQ-DOM-0016 (domestic-and-institutional.json): `citations`

- **Old:** (six citations, SRC-DOM-008 to SRC-DOM-023)
- **New:** append: {"sourceId":"SRC-DOM-NEW-3","locator":"page n170","supports":"Kelvinator among the fittings of a $16,500 Hubbard Woods house"} and {"sourceId":"SRC-DOM-NEW-2","locator":"page n169","supports":"Electric refrigeration advertised in Lincoln Park apartments"}
- **Reason:** New evidence.

### CP-001 (character-profiles.json): `economicContext`

- **Old:** begins "No income figure for wealthy Chicago households was found in this program; her means are inferred from what she buys, not documented. ..."
- **New:** replace the first sentence with: "No household income figure was found, but the 1927 income-tax returns give the scale of wealth: of 378,858 Illinois returns, 8,593 (2.3%) reported net income of $25,000 or more, 994 (0.26%) $100,000 or more and 24 a million or more, while 246,639 returns were filed from Chicago (SRC-ECO-NEW-1, Tables 9 and 11; returns are not households). Her means are inferred from what she buys." Keep the rest unchanged.
- **Reason:** answers the stated gap at the level the source allows; $25,000 was about 20 years of unskilled pay ($24.13 a week).
