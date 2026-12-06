# Proposed registry changes (EQT-082, batch EQB-008)

Research agents do not edit `registry/records/*.json`. Everything below is a proposal for the integrator. IDs are provisional (`…-NEW-n`); the integrator assigns real IDs and replaces every provisional ID, including those inside notes and profile possessions. `CP-NEW-1` to `CP-NEW-4` become CP-025 onward.

**Validation.** The objects were merged into a scratch copy of the registry with real-format IDs substituted (SRC-PER-021, SRC-TRN-063, SRC-COM-047/048, SRC-CLO-020/021, SRC-OCC-038, SRC-CHP-012 to 014; EQ-PER-0081, EQ-TRN-0082, EQ-COM-0098, EQ-CLO-0076; PR-PER-0106 to 0110, PR-CLO-0095 to 0099, PR-OCC-0079 to 0082; REL-TRN-0065, REL-COM-0094; CP-025 to CP-028), the edits below were applied, and the result was checked with `aevor-equipment validate --root` (15 workstream files, 0 errors; the 39 warnings are all pre-existing) and with Python `jsonschema` against `registry/equipment.schema.json` (0 errors). Every equipment and source ID referenced in the proposals exists in the registry or among the proposals. None of the new source URLs is already in the registry (no new W001).

| Target file | Sources | Equipment | Prices | Availability | Relationships | Profiles | Edits |
|---|---|---|---|---|---|---|---|
| character-profiles.json | 3 | 0 | 0 | 0 | 0 | 4 | 8 |
| clothing.json | 2 | 1 | 5 | 0 | 0 | 0 | 0 |
| communications.json | 2 | 1 | 0 | 0 | 1 | 0 | 0 |
| occupational-equipment.json | 1 | 0 | 4 | 0 | 0 | 0 | 1 |
| personal-possessions.json | 1 | 1 | 5 | 0 | 0 | 0 | 0 |
| transportation.json | 1 | 1 | 0 | 0 | 1 | 0 | 0 |

## character-profiles.json

### New sources (3)

```json
[
  {
    "id": "SRC-CHP-NEW-1",
    "authorOrInstitution": "Benjamin E. Mays and Joseph W. Nicholson (Institute of Social and Religious Research)",
    "title": "The Negro's Church",
    "publicationDate": "1933",
    "sourceType": "secondary-scholarly",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/the-negros-church",
    "locator": "pp. 185-187 (salaries and parsonages of 588 urban pastors), p. 264, Appendix tables 30-31 (p. 311); OCR text.",
    "geography": "Twelve cities including Chicago (field work 1930); national comparison",
    "summary": "Of 588 pastors of 609 urban Black churches in twelve cities (Chicago among five northern cities), 34.4% received under $1,000 in 1930, 35.0% $1,000 to $2,000, 21.3% $2,000 to $3,000, 7.8% $3,000 to $4,000 and 1.5% more; the average was $1,481.52. 334 of 599 churches (55.8%) furnished a parsonage, more often the higher the salary. Some pastors received 'free rent, light and heat, and often free cars and other gifts', others supplemented salary with other work. A comparison table from H. Paul Douglass, 1000 City Churches (1926), shows white city pastors' salaries mostly above $2,000.",
    "reliability": "Systematic field survey by trained researchers.",
    "limitations": "1930 data, not 1927; the salary figures are not given for Chicago separately in the passages read; OCR text, digits not checked against page images."
  },
  {
    "id": "SRC-CHP-NEW-2",
    "authorOrInstitution": "U.S. Bureau of the Census",
    "title": "Fifteenth Census of the United States: 1930. Distribution, Volume I, Retail Distribution, Part 1",
    "publicationDate": "1933",
    "sourceType": "primary-government",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/fifteenthcensuso11unit",
    "locator": "Introductory text, leaves about n26 and n35 (OCR); Illinois table 14 seen but its OCR is unusable.",
    "geography": "United States, 1929",
    "summary": "In 1929 the United States had 58,258 drug stores with sales of $1,690,398,682; 3,513 were run by 249 chains (18.5% of sales). Drug stores did 3.44% of all retail business, 'of which one-third to one-half is the sale of drug commodities and the balance is fountain sales, tobacco products, candy, books and miscellaneous merchandise'; 'contrary to general belief, more than 50,000 of the 58,258 drug stores are single-store independents'. Grocery stores sold groceries and seasonal produce, and 'combination stores' added fresh meats. 25,701 stores were operated by Black proprietors, with sales of $101,146,043, chiefly groceries, filling stations, restaurants, cigar stands and drug stores.",
    "reliability": "Federal census of retail trade.",
    "limitations": "1929, two years after 1927, and national; Chicago figures were not extracted. Sales are not proprietors' incomes."
  },
  {
    "id": "SRC-CHP-NEW-3",
    "authorOrInstitution": "Earl R. Beckner",
    "title": "A History of Labor Legislation in Illinois",
    "publicationDate": "1929",
    "sourceType": "secondary-scholarly",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/historyoflaborle00beck",
    "locator": "Chapter on child labor legislation, pp. 163, 169, 174-176; OCR text.",
    "geography": "Illinois",
    "summary": "The 1903 act prohibited employing children under fourteen at any gainful occupation in a theatre or place of amusement where liquor was sold, or in any mercantile institution, store, office, hotel, laundry, manufacturing establishment, bowling alley, elevator, factory or workshop, or as a messenger or driver therefor (p. 163). A 1910-11 campaign led by the Consumers' League to regulate the street trades, which the Child Labor Law did not cover, failed in committee (p. 169). The 1917 act (Laws of 1917, p. 511) made school authorities issue employment certificates for children of fourteen to sixteen on personal application with a parent, after examining the school record (able to read and write simple English sentences, five years of elementary school, 130 days' attendance in the preceding year), a physician's certificate of physical fitness, proof of age (birth certificate, baptismal certificate, passport, other record, or two physicians' statement) and the employer's statement of the job and hours (pp. 175-176).",
    "reliability": "Scholarly legislative history (University of Chicago Press) citing the statutes.",
    "limitations": "Secondary summary; the 1927 text of the statutes and any Chicago ordinance on street trades or newsboys were not read. OCR text."
  }
]
```

### New character profiles (4)

```json
[
  {
    "id": "CP-NEW-1",
    "archetype": "Catholic parish priest (pastor or assistant) in a Chicago parish",
    "summary": "A Roman Catholic diocesan priest serving a Chicago parish, as pastor or as an assistant. Catholics were the largest religious body in the city; the type is described here with respect for a living tradition and as historical context only. He lives in the parish house, which by church practice belonged to and was furnished by the parish; he received a salary from the parish and at times presents from parishioners (SRC-CLO-NEW-1, pp. 1327-1328). He owns his clothing (cassocks, a black street suit, overcoat and hat), his prayer books and personal books, a watch and perhaps a car. The church, its altar furnishings and sacred vessels, the parish registers, the rectory and its furniture belong to the parish. His working day includes Mass, confessions, sick calls at any hour, parish records and, as one priest wrote in 1927, counting collections, directing repairs and 'operating automobiles, electric plants, and gasoline engines' (SRC-CLO-NEW-2, p. 410). Religious objects here have no mechanical or protective function.",
    "economicContext": "No Catholic priest's salary was found for Chicago or for 1927. Comparators, none of them a Catholic or Chicago 1927 figure: Methodist and Congregational ministers' U.S. average $1,826 in 1926 (SRC-ECO-011), $35.12 a week derived; pastors of 609 urban Black churches in twelve cities including Chicago averaged $1,481.52 in 1930, 34.4% under $1,000, and 55.8% of the churches furnished a parsonage (SRC-CHP-NEW-1, pp. 185-187). A priest's cash salary came with a furnished house and board, so it understates his living. Labour time against the NICB unskilled reference ($24.13 a week, 49 cents an hour, SRC-ECO-013): a tailor-made cassock from a Chicago dealer at $30 to $45 (1928) was 1.2 to 1.9 weeks; a confessional cloak at $45 to $65, 1.9 to 2.7 weeks (SRC-CLO-NEW-1); a 'Missionary's Companion' sick-call set at $17 net to clergy, 0.7 of a week (Benziger 1927, EQ-CER-0026); a Douay Bible at $3.98, about 8 hours (Ward 1927); a Model T touring car at $380, 15.7 weeks. The parish's chalice at $140 to $190 (5.8 to 7.9 weeks) and a portable altar case at $210 (8.7 weeks) show why such things were institutional.",
    "possessions": {
      "everydayCarry": [
        {
          "equipmentId": "EQ-PER-0016",
          "label": "Pocket watch",
          "note": "Sick calls and Mass times ran by the clock; grade not documented."
        },
        {
          "equipmentId": "EQ-PER-0048",
          "label": "Rosary and pocket prayer book",
          "note": "Ward 1927: rosaries 78 cents and $1.87, Key of Heaven 95 cents to $1.37. Personal devotional objects, no mechanical function."
        },
        {
          "equipmentId": null,
          "label": "Breviary",
          "note": "Not registered in the equipment registry. The Roman Breviary (the Divine Office, recited daily by priests) appears in clergy periodicals read (SRC-CLO-NEW-1, p. 1341), but no 1927 edition or price was read."
        },
        {
          "equipmentId": "EQ-PER-0044",
          "label": "Pocket memorandum book",
          "note": "Plausible, for sick-call addresses and appointments."
        },
        {
          "equipmentId": "EQ-PER-0008",
          "label": "Keys to church, sacristy and rectory",
          "note": "Plausible."
        },
        {
          "equipmentId": "EQ-PER-0004",
          "label": "Bill fold",
          "note": null
        }
      ],
      "clothing": [
        {
          "equipmentId": "EQ-CLO-NEW-1",
          "label": "Cassock, short cape and sash",
          "note": "Proposed record. Tailor-made, $30 to $45, cape $4.75 to $6, sash $4 to $5 (D. B. Hansen & Sons, Chicago, 1928)."
        },
        {
          "equipmentId": "EQ-CLO-NEW-1",
          "label": "Confessional cloak",
          "note": "$45 to $65 (same dealer); for long hours in a cold church."
        },
        {
          "equipmentId": "EQ-CLO-0001",
          "label": "Black suit for the street",
          "note": "Plausible; the colour and cut conventions and the price of clerical street suits were not researched."
        },
        {
          "equipmentId": "EQ-CLO-0005",
          "label": "Clerical collar",
          "note": "Partial: the detachable-collar record covers the collar-and-stud system; the clerical collar itself was not priced."
        },
        {
          "equipmentId": "EQ-CLO-0013",
          "label": "Black wool overcoat",
          "note": null
        },
        {
          "equipmentId": "EQ-CLO-0006",
          "label": "Black felt hat",
          "note": null
        },
        {
          "equipmentId": "EQ-CLO-0012",
          "label": "Black shoes",
          "note": null
        }
      ],
      "occupational": [
        {
          "equipmentId": "EQ-CER-0026",
          "label": "Sick-call set ('Missionary's Companion')",
          "note": "Stole, ritual book, oil stock, candle, holy-water bottle and crucifix in a small case, $17 net to clergy (Benziger, 1 January 1927). Whether his own or the parish's is not documented. Shown in art only as a closed case, never opened as a prop (ART-ORIG-016)."
        },
        {
          "equipmentId": "EQ-SEC-0045",
          "label": "Application for sacramental wine",
          "note": "Lawful religious exemption under the Volstead Act; the authenticated application was filed with a permitted winery or dealer. No mechanics (owner ruling)."
        },
        {
          "equipmentId": "EQ-CER-0024",
          "label": "Bible and prayer books",
          "note": "Douay Bible $3.98 (Ward 1927)."
        },
        {
          "equipmentId": null,
          "label": "Parish registers (baptisms, marriages, deaths)",
          "note": "Not registered in the equipment registry. The parish's sacramental records, kept by the priest; their form was not researched. Baptismal certificates drawn from them served as proof of age for child employment certificates (SRC-CHP-NEW-3, p. 176)."
        }
      ],
      "personallyOwned": [
        {
          "equipmentId": "EQ-PER-NEW-1",
          "label": "Personal books",
          "note": "Proposed record. Theology and devotional books; university-press monographs ran $1 to $2.50 in 1927-28. Catholic publishers' prices not read."
        },
        {
          "equipmentId": "EQ-TRN-0002",
          "label": "Ford Model T or other low-priced car",
          "note": "Plausible, not assumed: a priest wrote in 1927 that many priests operated automobiles (SRC-CLO-NEW-2, p. 410). $380 touring, 1927."
        },
        {
          "equipmentId": "EQ-PER-0028",
          "label": "Safety razor",
          "note": null
        },
        {
          "equipmentId": "EQ-PER-0056",
          "label": "Photographs and letters from family",
          "note": null
        },
        {
          "equipmentId": "EQ-PER-0038",
          "label": "Spectacles",
          "note": "If needed."
        }
      ],
      "household": [
        {
          "equipmentId": null,
          "label": "Parish house (rectory), furnished by the parish",
          "note": "Not registered in the equipment registry. 'The pastor ... live[s] in a house belonging to and furnished by the parish'; furniture should be bought from parish funds (SRC-CLO-NEW-1, pp. 1327-1328). Housekeeping arrangements were not researched."
        },
        {
          "equipmentId": "EQ-COM-0001",
          "label": "Rectory telephone",
          "note": "Essential for sick calls (inference)."
        },
        {
          "equipmentId": "EQ-DOM-0006",
          "label": "Central furnace",
          "note": "Plausible in a parish house; not documented."
        },
        {
          "equipmentId": "EQ-DOM-0001",
          "label": "Electric light",
          "note": null
        },
        {
          "equipmentId": "EQ-DOM-0024",
          "label": "Bathroom",
          "note": null
        }
      ],
      "occasionallyAccessible": [
        {
          "equipmentId": "EQ-TRN-NEW-1",
          "label": "Railroad pass for a minister of religion",
          "note": "Proposed record. Federal law permitted carriers to give passes to ministers of religion; whether Chicago carriers did so in 1927, and on what terms, was not found."
        },
        {
          "equipmentId": "EQ-TRN-0018",
          "label": "Railway coach travel",
          "note": null
        },
        {
          "equipmentId": "EQ-TRN-0009",
          "label": "Taxicab on an urgent sick call",
          "note": "Plausible."
        },
        {
          "equipmentId": "EQ-COM-0016",
          "label": "Telegrams",
          "note": null
        },
        {
          "equipmentId": "EQ-MED-0079",
          "label": "Physician met at a sickbed",
          "note": null
        }
      ],
      "employerOrInstitution": [
        {
          "equipmentId": "EQ-CER-0025",
          "label": "Altar furnishings and sacred vessels",
          "note": "Parish property: a gilt chalice $140 to $190 net to clergy (Benziger 1927). Not props in art (ART-ORIG-016)."
        },
        {
          "equipmentId": "EQ-CER-0026",
          "label": "Portable altar case for Mass away from church",
          "note": "$210 net (Benziger 1927); institutional."
        },
        {
          "equipmentId": "EQ-COM-0036",
          "label": "Rectory typewriter",
          "note": "Plausible, for parish correspondence and records."
        },
        {
          "equipmentId": "EQ-DOM-0039",
          "label": "Parish office files",
          "note": null
        },
        {
          "equipmentId": "EQ-SEC-0008",
          "label": "Parish safe for records and collections",
          "note": "Plausible; not documented for Chicago parishes."
        },
        {
          "equipmentId": "EQ-CLO-NEW-1",
          "label": "Altar boys' cassocks",
          "note": "Parish-bought: poplin, $5.25 for ages 11-14 (St. Paul dealer, 1927)."
        }
      ],
      "travel": [
        {
          "equipmentId": "EQ-TRN-0022",
          "label": "Street car",
          "note": null
        },
        {
          "equipmentId": "EQ-TRN-0023",
          "label": "The L",
          "note": null
        },
        {
          "equipmentId": "EQ-TRN-0002",
          "label": "His own car, if he has one",
          "note": null
        }
      ],
      "emergency": [
        {
          "equipmentId": "EQ-CER-0026",
          "label": "Sick-call set kept ready",
          "note": "He was the one called to the dying at any hour; religious objects have no mechanical function."
        },
        {
          "equipmentId": "EQ-COM-0001",
          "label": "Rectory telephone",
          "note": null
        },
        {
          "equipmentId": "EQ-COM-0010",
          "label": "Coin telephone",
          "note": null
        },
        {
          "equipmentId": "EQ-OCC-0040",
          "label": "Street fire alarm box",
          "note": null
        }
      ]
    },
    "variations": [
      {
        "name": "Protestant minister",
        "note": "Married, with a household of his own (CP-009 pattern of household goods at a higher grade), often in a parsonage. U.S. average for Methodist and Congregational ministers $1,826 in 1926 (SRC-ECO-011). Owns a Bible (EQ-PER-0047, EQ-CER-0024) and a larger personal library; no cassock. Sacramental wine was available to ministers on the same application (EQ-SEC-0045). Chicago figures by denomination were not found."
      },
      {
        "name": "Black Protestant pastor on the South Side",
        "note": "Pastors of urban Black churches in twelve cities including Chicago averaged $1,481.52 in 1930; 34.4% received under $1,000, and the likelihood of a parsonage rose with salary (55.8% of churches furnished one). Some received 'free rent, light and heat, and often free cars'; others supplemented their salary with other work (SRC-CHP-NEW-1, pp. 185-187). Storefront congregations met in rented shops (EQ-CER-0010). Recorded as documented conditions, not as traits of any pastor."
      },
      {
        "name": "Rabbi",
        "note": "Rabbis applied for sacramental wine under the same exemption (EQ-SEC-0045). Jewish ceremonial and devotional objects are an unverified record (EQ-CER-0028); congregational pay and housing were not researched, so no possessions are asserted here."
      }
    ],
    "confidence": "weakly-inferred",
    "sourceIds": [
      "SRC-CLO-NEW-1",
      "SRC-CLO-NEW-2",
      "SRC-CHP-NEW-1",
      "SRC-ECO-011",
      "SRC-ECO-013",
      "SRC-CER-020",
      "SRC-TRN-NEW-1",
      "SRC-PER-NEW-1"
    ],
    "notes": "Documented: Chicago dealer's cassock prices (1928); church-law practice that the parish house and furniture belonged to the parish and that the pastor drew a salary (1928); Benziger's 1927 church-goods prices; that priests operated automobiles (1927 opinion); the federal pass clause naming ministers of religion. Not found: any Catholic priest's salary, Chicago archdiocesan statutes, mass stipends and stole fees, and household staff of rectories. The type is generic; no individual or parish is described. Living religious tradition: no sacred object is used as a prop in art, and no religious object has a mechanical or protective function (OD-GDI-09)."
  },
  {
    "id": "CP-NEW-2",
    "archetype": "Neighbourhood druggist (proprietor-pharmacist of an independent corner drug store)",
    "summary": "A registered pharmacist who owns a corner drug store in a residential Chicago neighbourhood. Nationally in 1929 more than 50,000 of 58,258 drug stores were single-store independents, and only one-third to one-half of a drug store's sales were drugs; the rest came from the soda fountain, tobacco, candy, books and sundries (SRC-CHP-NEW-2). He compounds prescriptions on a prescription balance, sells patent medicines and toilet goods, runs a soda fountain, keeps the neighbourhood's telephone pay station, and holds federal papers: a narcotic registration under the Harrison Act and, if he sells whiskey on prescription, a federal liquor permit with records the prohibition authorities audit. The store's fixtures, fountain, cash register and safe are his capital, often bought on credit.",
    "economicContext": "No druggist's income was found. The 1929 Census of Distribution gives national drug-store sales of $1,690,398,682 across 58,258 stores, about $29,000 a store (derived, national, 1929); sales are not income. Capital and running costs as labour time against the NICB unskilled reference ($24.13 a week, SRC-ECO-013) and the Illinois male factory average ($31.12): 'fixtures and fountain' for a new confectionery and soda shop cost $15,000 in a 1921 South Dakota trade report (PR-DOM-0042, a comparator), about 622 weeks of unskilled pay, so fountains were presumably bought on terms (financing not researched); a fireproof safe $40 to $67 (1927 mail order, PR-SEC-0017/0018), 1.7 to 2.8 weeks; a platform scale legal for trade $14.90, 0.6 of a week; the Harrison Act special tax for retail dealers $6 a year (EQ-MED-0067). A Chicago laboratory supplier sold a white drill coat at $3.00 about 1922 (EQ-MED-0056), about 6 hours; a white professional dress was $1.59 by mail in 1927 (EQ-CLO-0054). Against the clerk who served at his fountain, see CP-NEW-3 and the NICB clerical figures (SRC-CHP-003).",
    "possessions": {
      "everydayCarry": [
        {
          "equipmentId": "EQ-PER-0016",
          "label": "Pocket watch",
          "note": null
        },
        {
          "equipmentId": "EQ-PER-0008",
          "label": "Keys to store, safe and narcotics cabinet",
          "note": "Plausible; the Harrison Act records had to be kept for inspection (EQ-MED-0067)."
        },
        {
          "equipmentId": "EQ-PER-0042",
          "label": "Fountain pen",
          "note": "For the prescription record and the federal reports."
        },
        {
          "equipmentId": "EQ-PER-0004",
          "label": "Bill fold",
          "note": null
        }
      ],
      "clothing": [
        {
          "equipmentId": "EQ-MED-0056",
          "label": "White pharmacist's coat",
          "note": "White drill laboratory coat $3.00 from a Chicago supplier about 1922; druggists' coats specifically are open (UQ-252)."
        },
        {
          "equipmentId": "EQ-CLO-0001",
          "label": "Suit",
          "note": null
        },
        {
          "equipmentId": "EQ-CLO-0004",
          "label": "Dress shirt",
          "note": null
        },
        {
          "equipmentId": "EQ-CLO-0005",
          "label": "Detachable collar",
          "note": null
        },
        {
          "equipmentId": "EQ-CLO-0068",
          "label": "Necktie",
          "note": null
        },
        {
          "equipmentId": "EQ-CLO-0066",
          "label": "Arm bands",
          "note": "Plausible for counter work."
        }
      ],
      "occupational": [
        {
          "equipmentId": "EQ-MED-0068",
          "label": "Torsion prescription balance",
          "note": "Central Scientific Co., Chicago, listed a prescription balance about 1922."
        },
        {
          "equipmentId": "EQ-MED-0067",
          "label": "Federal narcotic registration and order forms",
          "note": "Annual special tax, retail dealers $6. Regulated historical medicine; no dosing or procurement detail (owner ruling)."
        },
        {
          "equipmentId": "EQ-SEC-0066",
          "label": "Federal permit to sell liquor on prescription",
          "note": "If he holds one; retail permits went only to druggists or pharmacists (Regulations 60)."
        },
        {
          "equipmentId": "EQ-SEC-0042",
          "label": "Liquor prescription blanks and prescription file",
          "note": "Physicians' prescriptions filled once and kept for audit."
        },
        {
          "equipmentId": "EQ-SEC-0044",
          "label": "Medicinal whiskey stock",
          "note": "Illinois druggists sold 172,242 gallons on prescription in fiscal 1928."
        },
        {
          "equipmentId": "EQ-MED-0066",
          "label": "Patent medicines on the shelves",
          "note": null
        },
        {
          "equipmentId": "EQ-SEC-0050",
          "label": "Extracts, tonics and toilet preparations",
          "note": "Lawful when unfit for beverage use; not to be sold for drinking."
        },
        {
          "equipmentId": null,
          "label": "Illinois pharmacist's certificate of registration",
          "note": "Not registered in the equipment registry. State registration of pharmacists in 1927 (examination, fee, display) was not researched."
        }
      ],
      "personallyOwned": [
        {
          "equipmentId": "EQ-DOM-0062",
          "label": "Soda fountain",
          "note": "Owned outright or on a supplier's contract (not researched). Fixtures and fountain for a new South Dakota confectionery: $15,000 (1921 trade report, comparator)."
        },
        {
          "equipmentId": "EQ-DOM-0040",
          "label": "Cash register, counter cases and shelving",
          "note": "Partial: the record is a category with no 1927 source (unverified)."
        },
        {
          "equipmentId": "EQ-SEC-0008",
          "label": "Fire-resistive safe",
          "note": "$40 to $67 (1927 mail order)."
        },
        {
          "equipmentId": "EQ-PER-0009",
          "label": "Business checkbook",
          "note": null
        },
        {
          "equipmentId": "EQ-TRN-0001",
          "label": "Low-priced car or delivery car",
          "note": "Plausible, not assumed."
        }
      ],
      "household": [
        {
          "equipmentId": "EQ-DOM-0001",
          "label": "Electric light in the flat",
          "note": "Whether he lived above or behind the store is not documented."
        },
        {
          "equipmentId": "EQ-DOM-0009",
          "label": "Gas range",
          "note": null
        },
        {
          "equipmentId": "EQ-DOM-0014",
          "label": "Icebox",
          "note": null
        },
        {
          "equipmentId": "EQ-COM-0020",
          "label": "Radio",
          "note": "Plausible at his income."
        }
      ],
      "occasionallyAccessible": [
        {
          "equipmentId": "EQ-MED-0079",
          "label": "Neighbourhood physicians whose prescriptions he fills",
          "note": null
        },
        {
          "equipmentId": "EQ-COM-0016",
          "label": "Telegrams",
          "note": null
        },
        {
          "equipmentId": "EQ-ECO-0002",
          "label": "Instalment and trade credit",
          "note": "Fixtures and stock were commonly bought on terms (inference)."
        },
        {
          "equipmentId": "EQ-TRN-0014",
          "label": "Delivery boy's bicycle",
          "note": "Plausible; the delivery boy had to be at least 14 for store work under the 1903 act (SRC-CHP-NEW-3, p. 163)."
        }
      ],
      "employerOrInstitution": [
        {
          "equipmentId": "EQ-COM-0010",
          "label": "Telephone pay station in the store",
          "note": "The telephone company's coin box on his premises (inference from the record); the neighbourhood's public telephone."
        },
        {
          "equipmentId": "EQ-SEC-0043",
          "label": "Physicians' liquor permits and prescription books",
          "note": "The physicians' credentials he relied on; not his."
        }
      ],
      "travel": [
        {
          "equipmentId": "EQ-TRN-0022",
          "label": "Street car",
          "note": null
        }
      ],
      "emergency": [
        {
          "equipmentId": "EQ-MED-0016",
          "label": "First-aid outfits and dressings in stock",
          "note": "Neighbours came to the drug store first (inference)."
        },
        {
          "equipmentId": "EQ-MED-0022",
          "label": "Bandages and adhesive plaster",
          "note": null
        },
        {
          "equipmentId": "EQ-COM-0001",
          "label": "Store telephone",
          "note": null
        },
        {
          "equipmentId": "EQ-SEC-0018",
          "label": "Holdup alarm",
          "note": "Plausible for a cash business; not documented for drug stores."
        },
        {
          "equipmentId": "EQ-DOM-0033",
          "label": "Hand fire extinguisher",
          "note": null
        },
        {
          "equipmentId": "EQ-OCC-0040",
          "label": "Street fire alarm box",
          "note": null
        }
      ]
    },
    "variations": [
      {
        "name": "Neighbourhood grocer",
        "note": "A grocery store sold groceries with seasonal fruit and vegetables; a 'combination store' added fresh meat (SRC-CHP-NEW-2). He needs a scale legal for trade ($14.90 platform scale, Ward 1927, EQ-OCC-0029), a cash register and counters (EQ-DOM-0040), an icebox or cooler, a credit book for regular customers (EQ-COM-0047) and deliveries by boy, coaster wagon (EQ-PER-0076) or horse-drawn wagon (EQ-TRN-0017). No federal permits. No grocer's income was found."
      },
      {
        "name": "Pharmacist employed by a chain",
        "note": "Chains ran 3,513 of 58,258 drug stores nationally in 1929 with 18.5% of sales, nearly 40% of it by local chains (SRC-CHP-NEW-2). As an employee he owns his coat, licence and pen; the fixtures, fountain and permits are the company's. No pharmacist's wage was found."
      },
      {
        "name": "Black proprietor on the South Side",
        "note": "In 1929, 25,701 stores nationally had Black proprietors, with sales of $101,146,043; drug stores and groceries were among the principal kinds (SRC-CHP-NEW-2). Black-owned banks and insurance companies on the South Side (EQ-PER-0059, EQ-PER-0060) were part of the same business district. Chicago numbers and conditions of credit were not researched."
      }
    ],
    "confidence": "weakly-inferred",
    "sourceIds": [
      "SRC-CHP-NEW-2",
      "SRC-CHP-NEW-3",
      "SRC-ECO-013",
      "SRC-CHP-003"
    ],
    "notes": "Documented: the national structure of drug-store trade in 1929; the federal narcotic and liquor paperwork (existing SEC and MED records); equipment prices from Ward 1927 and trade reports. Not found: druggists' and pharmacists' incomes, the Illinois registration of pharmacists, Chicago drug-store numbers, fountain financing. Narcotics and liquor are described only as regulated commerce, with no dosing or procurement detail."
  },
  {
    "id": "CP-NEW-3",
    "archetype": "Office clerk-typist (young woman in a Loop office)",
    "summary": "A young woman working as a typist, stenographer or general clerk in a Loop office. In the National Industrial Conference Board's 1926 survey, women outnumbered men among Chicago office employees nearly two to one, and typing was 'an almost exclusively feminine occupation' (SRC-CHP-003). She operates the firm's typewriter, adding machine, files and telephone; she owns her clothes, handbag, fountain pen and perhaps a bracelet watch. She lives with her family or in a furnished room; the Near North Side's roomers in the mid-1920s were mostly clerks, stenographers and other white-collar workers (EQ-DOM-0048). She commutes by L or street car and lunches at a cafeteria or from a packed lunch. Office hours were shorter than factory hours, 'probably between seven and eight per day' (SRC-CHP-003).",
    "economicContext": "NICB 1926 (eighteen cities including Chicago, national tables): experienced typists, almost all women, were mostly paid $17.50 to $27.50 a week, about half above $20.50; inexperienced typists $13.50 to $23; the commonest salary for women typists was $17.50 or less (experienced) and $13.50 or less (inexperienced); median general clerks $19.38, junior stenographers $21.65, senior stenographers $27.47 (SRC-CHP-003, Tables 13, 14 and 19; OCR, digits unchecked). City of Chicago 1927 appropriations: typists $1,200 to $1,680 a year ($23.08 to $32.31 a week derived), junior stenographers $1,500 to $2,060 (SRC-ECO-007). A typist on $20.50 earned 85% of the NICB unskilled male reference ($24.13). Labour time at $20.50 a week: a silk frock at $8.89, 0.43 of a week; a bracelet watch at $7.35, 0.36; a cloche at $1.98 to $3.45, 0.10 to 0.17; rayon stockings 39 cents a pair (Ward 1927); twelve L rides at $1.20, 5.9% of the week; a furnished room at $5 to $7 a week, a quarter to a third of it (SRC-ECO-010, date of canvass uncertain). A portable typewriter of her own at $50 to $60 would be 2.4 to 2.9 weeks.",
    "possessions": {
      "everydayCarry": [
        {
          "equipmentId": "EQ-PER-0011",
          "label": "Handbag",
          "note": "$1.65 to $3.39 (Ward 1927)."
        },
        {
          "equipmentId": "EQ-PER-0005",
          "label": "Coin purse",
          "note": null
        },
        {
          "equipmentId": "EQ-PER-0037",
          "label": "Handkerchief",
          "note": null
        },
        {
          "equipmentId": "EQ-PER-0035",
          "label": "Compact and lipstick",
          "note": null
        },
        {
          "equipmentId": "EQ-PER-0034",
          "label": "Comb and bob pins",
          "note": null
        },
        {
          "equipmentId": "EQ-PER-0042",
          "label": "Fountain pen",
          "note": "$1.15 to $5.00 by mail."
        },
        {
          "equipmentId": "EQ-PER-0063",
          "label": "Packed lunch, if she does not eat out",
          "note": null
        }
      ],
      "clothing": [
        {
          "equipmentId": "EQ-CLO-0022",
          "label": "Day dresses for the office",
          "note": "Silk foulard $8.89; rayon coat dress $6.95 (Ward 1927)."
        },
        {
          "equipmentId": "EQ-CLO-0026",
          "label": "Stockings",
          "note": "Rayon 39 cents to silk $1.98 a pair; stockings were a constant expense."
        },
        {
          "equipmentId": "EQ-CLO-0025",
          "label": "Underwear and slips",
          "note": null
        },
        {
          "equipmentId": "EQ-CLO-0024",
          "label": "Corset-brassiere or girdle",
          "note": null
        },
        {
          "equipmentId": "EQ-CLO-0027",
          "label": "Cloche hat",
          "note": null
        },
        {
          "equipmentId": "EQ-CLO-0031",
          "label": "Cloth winter coat",
          "note": null
        },
        {
          "equipmentId": "EQ-CLO-0029",
          "label": "Raincoat",
          "note": null
        },
        {
          "equipmentId": "EQ-CLO-0034",
          "label": "Galoshes",
          "note": null
        },
        {
          "equipmentId": "EQ-CLO-0045",
          "label": "Gloves",
          "note": null
        }
      ],
      "occupational": [
        {
          "equipmentId": "EQ-OCC-0069",
          "label": "Stenographer's notebook and shorthand",
          "note": "Shorthand was learned at school or business college; tuition not researched."
        },
        {
          "equipmentId": "EQ-PER-0043",
          "label": "Pencils",
          "note": null
        }
      ],
      "personallyOwned": [
        {
          "equipmentId": "EQ-PER-0019",
          "label": "Bracelet watch",
          "note": "Plausible; $7.35 up (Ward 1927)."
        },
        {
          "equipmentId": "EQ-CLO-0040",
          "label": "Cosmetics",
          "note": null
        },
        {
          "equipmentId": "EQ-COM-0037",
          "label": "Portable typewriter",
          "note": "Not assumed; $50 to $60."
        },
        {
          "equipmentId": "EQ-PER-0056",
          "label": "Photographs and letters",
          "note": null
        }
      ],
      "household": [
        {
          "equipmentId": "EQ-DOM-0048",
          "label": "Furnished room, if living away from family",
          "note": "Shared bath down the hall, no meals, often no telephone."
        },
        {
          "equipmentId": "EQ-DOM-0011",
          "label": "Gas hotplate in a light-housekeeping room",
          "note": "If she cooks for herself."
        },
        {
          "equipmentId": "EQ-DOM-0027",
          "label": "A shared bed in the family flat, if living at home",
          "note": null
        },
        {
          "equipmentId": "EQ-DOM-0001",
          "label": "Electric light",
          "note": null
        }
      ],
      "occasionallyAccessible": [
        {
          "equipmentId": "EQ-DOM-0061",
          "label": "Cafeteria or lunchroom",
          "note": null
        },
        {
          "equipmentId": "EQ-COM-0010",
          "label": "Coin telephone",
          "note": null
        },
        {
          "equipmentId": "EQ-CLO-0048",
          "label": "Laundry, cleaning and pressing",
          "note": null
        },
        {
          "equipmentId": "EQ-ECO-0002",
          "label": "Instalment purchase",
          "note": null
        },
        {
          "equipmentId": "EQ-MED-0081",
          "label": "Dispensary visit",
          "note": null
        }
      ],
      "employerOrInstitution": [
        {
          "equipmentId": "EQ-COM-0036",
          "label": "Office typewriter",
          "note": "The city paid typists $1,200 to $1,680 a year to operate them (PR-COM-0076)."
        },
        {
          "equipmentId": "EQ-COM-0039",
          "label": "Carbon paper and onionskin",
          "note": null
        },
        {
          "equipmentId": "EQ-OCC-0027",
          "label": "Desk adding machine",
          "note": null
        },
        {
          "equipmentId": "EQ-COM-0045",
          "label": "Filing cabinets",
          "note": null
        },
        {
          "equipmentId": "EQ-DOM-0039",
          "label": "Letter files and card cabinets",
          "note": null
        },
        {
          "equipmentId": "EQ-DOM-0060",
          "label": "Office desk",
          "note": null
        },
        {
          "equipmentId": "EQ-COM-0001",
          "label": "Office telephones",
          "note": null
        },
        {
          "equipmentId": "EQ-COM-0090",
          "label": "Dictating machine",
          "note": "In some offices; specialist."
        },
        {
          "equipmentId": "EQ-COM-0041",
          "label": "Stencil duplicator",
          "note": null
        }
      ],
      "travel": [
        {
          "equipmentId": "EQ-TRN-0023",
          "label": "The L",
          "note": "10 cents cash, 3 tickets for 25 cents."
        },
        {
          "equipmentId": "EQ-TRN-0022",
          "label": "Street car",
          "note": "7 cents cash."
        }
      ],
      "emergency": [
        {
          "equipmentId": "EQ-MED-0017",
          "label": "Office first-aid cabinet",
          "note": null
        },
        {
          "equipmentId": "EQ-COM-0001",
          "label": "Office telephone",
          "note": null
        },
        {
          "equipmentId": "EQ-COM-0010",
          "label": "Coin telephone",
          "note": null
        }
      ]
    },
    "variations": [
      {
        "name": "Male clerk",
        "note": "Men held most of the higher-paid office posts: for senior clerks the NICB found the customary salary for men between $30 and $35 and for women between $20 and $25 (SRC-CHP-003). His route led to head bookkeeper ($41.34 median) or chief clerk ($49.87), CP-002's floor. He wears a suit, detachable collar and arm bands (EQ-CLO-0001, EQ-CLO-0005, EQ-CLO-0066)."
      },
      {
        "name": "City Hall clerk or stenographer",
        "note": "Appropriated city salaries were higher than the NICB medians: clerks $1,500 to $2,400 a year, junior stenographers $1,500 to $2,060, typists $1,200 to $1,680 (SRC-ECO-007). Posts were civil-service or patronage positions (not researched)."
      },
      {
        "name": "Black woman office worker",
        "note": "Not researched for Chicago offices in 1927. Black-owned insurance companies and banks on the South Side (EQ-PER-0059, EQ-PER-0060) employed office staff; their numbers and pay were not found. No barrier is asserted without a source."
      }
    ],
    "confidence": "weakly-inferred",
    "sourceIds": [
      "SRC-CHP-003",
      "SRC-ECO-007",
      "SRC-ECO-010",
      "SRC-ECO-013",
      "SRC-ECO-008",
      "SRC-CLO-001"
    ],
    "notes": "Documented: 1926 national office salary distributions by sex and occupation, Chicago's sex ratio in office work, 1927 city salaries, Ward 1927 prices, rooming-house population. Inferred: her own salary and living arrangement. Not found: Chicago private-office salaries for 1927, business-college tuition, office dress codes."
  },
  {
    "id": "CP-NEW-4",
    "archetype": "Child of about 10 to 12 in a working-class Chicago family",
    "summary": "A boy or girl in the upper grades of a public or parish elementary school, living with parents and siblings in a rented flat in a working-class district (the household of CP-009). The child owns little outright: everyday clothes and school shoes, one better outfit, perhaps skates, a ball glove or a pocketknife, and shares a coaster wagon or sled used for hauling groceries, coal and laundry as well as play. The flat, stove, icebox and beds are the family's; the school, the street, the park and the public library are the child's wider equipment. Under Illinois law a child under fourteen could not be employed at any gainful occupation in a store, office, hotel, laundry, factory or workshop, or as a messenger or driver for one; from fourteen to sixteen work needed an employment certificate issued by the school authorities (SRC-CHP-NEW-3). The street trades, such as selling newspapers, were outside the state child-labour law when reformers tried and failed to cover them in 1911; their 1927 position was not established. Children's earnings, where there were any, went into the family pool (SRC-ECO-009).",
    "economicContext": "The child has no wage. Household means are those of CP-009: Illinois male factory average $31.12 a week, NICB unskilled $24.13 (49 cents an hour) in 1927 (SRC-ECO-013); Houghteling's laborers' families of 1924 often had fewer beds than people and took boarders (SRC-ECO-009). Costs of the child's things as hours of the father's work at 49 cents: school shoes $1.89, 3.9 hours; a girls' play suit $1.39, 2.8 hours; a middy dress $3.98 (1926), 8.1 hours (Ward); a boys' two-pants suit at a November 1927 sale $8.50, 17.3 hours; a Barlow knife 35 to 45 cents, under an hour; a first baseman's mitt $1.35 to $2.95, 2.8 to 6.0 hours; ice skates $1.75 (1926), 3.6 hours; a metal lunch kit $1.38 (1926) to $1.78 (1927), 2.8 to 3.6 hours; a Boy Scout haversack $2.50, 5.1 hours; a First Communion set $1.47, 3 hours; a parish altar boy's cassock $5.25 (St. Paul dealer, 1927), bought by the parish. A 20-inch Scout bicycle at $24.95 was 50.9 hours, a full week, so it is not assumed.",
    "possessions": {
      "everydayCarry": [
        {
          "equipmentId": "EQ-PER-0003",
          "label": "A few coins",
          "note": "Pennies and nickels; amounts not documented."
        },
        {
          "equipmentId": "EQ-PER-0037",
          "label": "Handkerchief",
          "note": null
        },
        {
          "equipmentId": null,
          "label": "School books, tablet and pencils",
          "note": "Not registered in the equipment registry. Whether Chicago families bought elementary textbooks in 1927 or the Board of Education supplied them was not established."
        },
        {
          "equipmentId": "EQ-PER-0063",
          "label": "Lunch kit, if not going home at noon",
          "note": "Ward 1927 pitched its $1.78 kit at school lunches."
        }
      ],
      "clothing": [
        {
          "equipmentId": "EQ-CLO-0037",
          "label": "Everyday clothes and school shoes",
          "note": "Boys' blouse and overalls 59 cents each (Michigan sale, 1927); school shoes $1.89 (Ward 1927)."
        },
        {
          "equipmentId": "EQ-CLO-0036",
          "label": "Boy's knicker suit for Sunday",
          "note": "$8.50 two-pants suit, November 1927 sale."
        },
        {
          "equipmentId": "EQ-CLO-0063",
          "label": "Girl's school or middy dress",
          "note": "$3.98 (Ward 1926)."
        },
        {
          "equipmentId": "EQ-CLO-0008",
          "label": "Boy's cloth cap",
          "note": null
        },
        {
          "equipmentId": "EQ-CLO-0042",
          "label": "Canvas rubber-soled shoes for play",
          "note": null
        },
        {
          "equipmentId": "EQ-CLO-0045",
          "label": "Mittens",
          "note": null
        },
        {
          "equipmentId": "EQ-CLO-0034",
          "label": "Galoshes",
          "note": null
        },
        {
          "equipmentId": "EQ-CLO-0046",
          "label": "Hand-me-downs and secondhand clothing",
          "note": "Plausible in large families; not documented for children."
        }
      ],
      "occupational": [
        {
          "equipmentId": "EQ-PER-0076",
          "label": "Coaster wagon for errands",
          "note": "Used 'for hauling groceries, coal and laundry' as well as play (Ward 1927)."
        },
        {
          "equipmentId": "EQ-COM-0068",
          "label": "Newspapers, if selling them",
          "note": "Not assumed. The legal position of child newspaper sellers in 1927 Chicago was not established."
        }
      ],
      "personallyOwned": [
        {
          "equipmentId": "EQ-PER-0080",
          "label": "Roller skates or ice skates",
          "note": "Ice skates $1.75 (Sears 1926)."
        },
        {
          "equipmentId": "EQ-PER-0077",
          "label": "Baseball glove",
          "note": "Mitts $1.35 to $2.95 (Ward 1927)."
        },
        {
          "equipmentId": "EQ-EDG-0002",
          "label": "Barlow knife (boy)",
          "note": "35 to 45 cents (Ward 1927). A tool and a boy's possession; the city rule that concealed carry of any knife is an offence (OD-EQ-12) makes carrying it in a pocket a risk in principle; enforcement against children was not researched."
        },
        {
          "equipmentId": "EQ-PER-0052",
          "label": "Harmonica",
          "note": "25 cents up."
        },
        {
          "equipmentId": "EQ-PER-0048",
          "label": "First Communion prayer book and rosary (Catholic child)",
          "note": "$1.47 set (Ward 1927). Personal devotional objects; no mechanical function."
        },
        {
          "equipmentId": "EQ-EXP-0072",
          "label": "Boy Scout haversack, if a Scout",
          "note": "Not assumed; troop membership and minimum age not researched."
        }
      ],
      "household": [
        {
          "equipmentId": "EQ-DOM-0005",
          "label": "Coal heating stove",
          "note": "Stove heat in 87% of laborers' families (1924)."
        },
        {
          "equipmentId": "EQ-DOM-0027",
          "label": "A shared bed",
          "note": "More than half of laborers' families had fewer beds than one per person (1924)."
        },
        {
          "equipmentId": "EQ-DOM-0014",
          "label": "Icebox",
          "note": null
        },
        {
          "equipmentId": "EQ-DOM-0025",
          "label": "Shared or private water closet",
          "note": null
        },
        {
          "equipmentId": "EQ-DOM-0001",
          "label": "Electric light or gas light",
          "note": null
        },
        {
          "equipmentId": "EQ-COM-0061",
          "label": "The family phonograph",
          "note": "40.3% of laborers' families (1924)."
        }
      ],
      "occasionallyAccessible": [
        {
          "equipmentId": "EQ-DOM-0042",
          "label": "Public library",
          "note": "Branch libraries and the central building; children's use not researched."
        },
        {
          "equipmentId": "EQ-PER-0076",
          "label": "Sled in winter",
          "note": "Shared with siblings."
        },
        {
          "equipmentId": "EQ-TRN-0014",
          "label": "A friend's or brother's bicycle",
          "note": "Not owned: $24.95 was a week of a laborer's pay."
        },
        {
          "equipmentId": null,
          "label": "Neighbourhood picture show",
          "note": "Not registered in the equipment registry. Children's admission prices in Chicago in 1927 were not read."
        },
        {
          "equipmentId": "EQ-MED-0081",
          "label": "Dispensary visit",
          "note": null
        }
      ],
      "employerOrInstitution": [
        {
          "equipmentId": null,
          "label": "School building, desks and classroom",
          "note": "Not registered in the equipment registry. Public or parish school; not researched for this profile."
        },
        {
          "equipmentId": "EQ-EDG-0053",
          "label": "Manual-training knife in the school shop",
          "note": "School property; $4.50 a dozen wholesale (1927)."
        },
        {
          "equipmentId": "EQ-CLO-NEW-1",
          "label": "Altar boy's cassock (Catholic boy)",
          "note": "Proposed record. Parish-owned; $5.25 for sizes 11-14 (St. Paul dealer, 1927)."
        }
      ],
      "travel": [
        {
          "equipmentId": "EQ-TRN-0022",
          "label": "Street car, with a parent",
          "note": "Children's fares were not researched."
        },
        {
          "equipmentId": "EQ-PER-0080",
          "label": "Skates on the sidewalk",
          "note": null
        }
      ],
      "emergency": [
        {
          "equipmentId": "EQ-OCC-0040",
          "label": "Street fire alarm box",
          "note": null
        },
        {
          "equipmentId": "EQ-COM-0010",
          "label": "Coin telephone at the drug store",
          "note": "Only 19.7% of laborers' families had a telephone (1924)."
        },
        {
          "equipmentId": "EQ-MED-0022",
          "label": "Bandages at home",
          "note": null
        },
        {
          "equipmentId": "EQ-MED-0081",
          "label": "Free or low-cost dispensary",
          "note": null
        }
      ]
    },
    "variations": [
      {
        "name": "Girl",
        "note": "Middy and school dresses (EQ-CLO-0063), more household work and care of younger children (plausible; not documented here). No pocketknife assumed. At fourteen she faces the same employment-certificate rules as a boy (SRC-CHP-NEW-3)."
      },
      {
        "name": "Catholic parish-school child",
        "note": "First Communion set (EQ-CER-0023, EQ-PER-0048, $1.47 by mail); a boy may serve as altar boy in a parish-owned cassock and surplice ($5.25 and $1.25 up, St. Paul dealer, 1927, SRC-CLO-NEW-2). The baptismal certificate later served as proof of age for an employment certificate (SRC-CHP-NEW-3, p. 176). Parish-school fees and books were not researched."
      },
      {
        "name": "Fourteen-year-old leaving school for work",
        "note": "To work in a store, office or factory he or she needed an employment certificate from the school authorities, applied for in person with a parent, on a school record (able to read and write simple English sentences, five years of school, 130 days' attendance in the past year), a physician's certificate of fitness, proof of age and the employer's statement of the job and hours (Laws of 1917; SRC-CHP-NEW-3, pp. 175-176). The drug-store delivery boy and the telegraph messenger (EQ-COM-0018) belong here, not at ten to twelve."
      }
    ],
    "confidence": "weakly-inferred",
    "sourceIds": [
      "SRC-CHP-NEW-3",
      "SRC-ECO-009",
      "SRC-ECO-013",
      "SRC-DOM-004",
      "SRC-CLO-001",
      "SRC-CLO-NEW-2"
    ],
    "notes": "Documented: Illinois child-labour law as summarised in 1929; children's clothing, toys and sporting goods prices (Ward and Sears 1926-27); laborers' household equipment (1924 survey). Chicago forbade selling toy pistols to minors and discharging or possessing them for discharge in the city (EQ-ARM-0062), so a cap pistol is not given. Not found: who paid for textbooks, children's admission and fare prices, the 1927 regulation of child newspaper sellers, parish-school costs, and Black children's schooling conditions (not researched; nothing asserted). The type is generic; no individual child is described."
  }
]
```

### Edits to existing records (8)

**CP-003**, field `possessions.occupational.4`. Reason: New record EQ-PER-NEW-1 covers what the note said was unresearched.

Old value:

```json
{
  "equipmentId": null,
  "label": "Personal working library",
  "note": "Not registered in the equipment registry. Books and offprints; no 1927 prices for scholarly books were researched (antiquarian books are EQ-CER-0038)."
}
```

New value:

```json
{
  "equipmentId": "EQ-PER-NEW-1",
  "label": "Personal working library",
  "note": "Partial match: the record gives publishers' net prices for new scholarly books, 1927-28 (University of Chicago Press: 12mo monographs $1.50 to $2.50, series volumes $4.00, a five-volume set $22.00, pamphlets 25 cents). Offprints, review copies, gifts and secondhand books are not covered; antiquarian books are EQ-CER-0038."
}
```

**CP-011**, field `possessions.travel.0`. Reason: New record EQ-TRN-NEW-1.

Old value:

```json
{
  "equipmentId": null,
  "label": "Employee pass",
  "note": "Not registered in the equipment registry. Railroad employee passes were not researched."
}
```

New value:

```json
{
  "equipmentId": "EQ-TRN-NEW-1",
  "label": "Employee pass",
  "note": "Federal law let carriers give free passes to their own employees and families (including furloughed, pensioned and disabled employees, and widows and minor children of those who died in service) and to interchange passes for each other's employees (SRC-TRN-NEW-1). How Chicago railroads issued them to shop and yard men in 1927 was not found."
}
```

**CP-014**, field `possessions.employerOrInstitution.0`. Reason: Honest treatment of a person: wage observations, not an equipment record (precedent: servants' wages on EQ-DOM-0052).

Old value:

```json
{
  "equipmentId": null,
  "label": "Hired man's labour and keep",
  "note": "Not registered in the equipment registry. Hired men lived with the family; the 1922-24 survey included them (SRC-CHP-001)."
}
```

New value:

```json
{
  "equipmentId": null,
  "label": "Hired man's labour and keep",
  "note": "Not registered in the equipment registry: a hired man is a person, not equipment. His pay is recorded as wage observations on farm hand tools (EQ-OCC-0037), the tools he worked with: Illinois, July 1927, $44.00 a month with board, $56.00 without, $2.30 and $2.90 a day (PR-OCC-NEW-1 to PR-OCC-NEW-4; SRC-OCC-NEW-1). $44 a month is about $10.15 a week in cash plus board. Hired men lived with the family; the 1922-24 survey included them (SRC-CHP-001)."
}
```

**CP-018**, field `possessions.occupational.0`. Reason: New record EQ-COM-NEW-1.

Old value:

```json
{
  "equipmentId": null,
  "label": "Discharge certificate",
  "note": "Not registered in the equipment registry. Military discharge papers were not researched."
}
```

New value:

```json
{
  "equipmentId": "EQ-COM-NEW-1",
  "label": "Discharge certificate",
  "note": "Veterans kept the original and mailed it in as proof of service for claims (6,664 unreturnable originals at the Army Finance Office in 1920); the 1924 Adjusted Compensation application asked for the 'character given on discharge certificate' (SRC-COM-NEW-1, SRC-COM-NEW-2). The form itself was not seen."
}
```

**CP-003**, field `sourceIds`. Reason: Source of the linked record's prices.

Old value:

```json
[
  "SRC-CHP-002",
  "SRC-ECO-005",
  "SRC-TRN-039",
  "SRC-COM-001",
  "SRC-MED-001",
  "SRC-MED-028",
  "SRC-MED-036",
  "SRC-DOM-018",
  "SRC-CER-037",
  "SRC-EXP-003",
  "SRC-OCC-022",
  "SRC-ECO-027"
]
```

New value:

```json
[
  "SRC-CHP-002",
  "SRC-ECO-005",
  "SRC-TRN-039",
  "SRC-COM-001",
  "SRC-MED-001",
  "SRC-MED-028",
  "SRC-MED-036",
  "SRC-DOM-018",
  "SRC-CER-037",
  "SRC-EXP-003",
  "SRC-OCC-022",
  "SRC-ECO-027",
  "SRC-PER-NEW-1"
]
```

**CP-011**, field `sourceIds`. Reason: Source of the linked record.

Old value:

```json
[
  "SRC-ECO-011",
  "SRC-ECO-001",
  "SRC-EDG-012",
  "SRC-OCC-001",
  "SRC-OCC-004",
  "SRC-OCC-005",
  "SRC-OCC-014",
  "SRC-OCC-016",
  "SRC-COM-006",
  "SRC-MED-015",
  "SRC-PER-001"
]
```

New value:

```json
[
  "SRC-ECO-011",
  "SRC-ECO-001",
  "SRC-EDG-012",
  "SRC-OCC-001",
  "SRC-OCC-004",
  "SRC-OCC-005",
  "SRC-OCC-014",
  "SRC-OCC-016",
  "SRC-COM-006",
  "SRC-MED-015",
  "SRC-PER-001",
  "SRC-TRN-NEW-1"
]
```

**CP-014**, field `sourceIds`. Reason: Source of the hired man's wage.

Old value:

```json
[
  "SRC-CHP-001",
  "SRC-EDG-011",
  "SRC-EDG-012",
  "SRC-COM-001",
  "SRC-DOM-001",
  "SRC-OCC-001",
  "SRC-TRN-002",
  "SRC-CLO-001",
  "SRC-PER-001",
  "SRC-ARM-004"
]
```

New value:

```json
[
  "SRC-CHP-001",
  "SRC-EDG-011",
  "SRC-EDG-012",
  "SRC-COM-001",
  "SRC-DOM-001",
  "SRC-OCC-001",
  "SRC-TRN-002",
  "SRC-CLO-001",
  "SRC-PER-001",
  "SRC-ARM-004",
  "SRC-OCC-NEW-1"
]
```

**CP-018**, field `sourceIds`. Reason: Sources of the linked record.

Old value:

```json
[
  "SRC-ECO-013",
  "SRC-ECO-011",
  "SRC-EDG-019",
  "SRC-MED-005",
  "SRC-MED-030",
  "SRC-PRO-001",
  "SRC-PRO-003",
  "SRC-PRO-007",
  "SRC-ARM-007",
  "SRC-ARM-008",
  "SRC-CLO-003",
  "SRC-PER-003"
]
```

New value:

```json
[
  "SRC-ECO-013",
  "SRC-ECO-011",
  "SRC-EDG-019",
  "SRC-MED-005",
  "SRC-MED-030",
  "SRC-PRO-001",
  "SRC-PRO-003",
  "SRC-PRO-007",
  "SRC-ARM-007",
  "SRC-ARM-008",
  "SRC-CLO-003",
  "SRC-PER-003",
  "SRC-COM-NEW-1",
  "SRC-COM-NEW-2"
]
```

## clothing.json

### New sources (2)

```json
[
  {
    "id": "SRC-CLO-NEW-1",
    "authorOrInstitution": "The Homiletic and Pastoral Review (Joseph F. Wagner, New York)",
    "title": "The Homiletic and Pastoral Review, vol. 28, no. 12 (September 1928): D. B. Hansen & Sons advertisements; 'Parish Property and Property of Sisterhood Teaching in Parochial School' (Answers to Questions)",
    "publicationDate": "1928-09",
    "sourceType": "primary-periodical",
    "accessLevel": "pages-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/homiletic-pastoral-review_1928-09_28_12",
    "locator": "Advertisement pages at leaves n2 and n3 (page images read); Answers to Questions, pp. 1327-1328 (OCR text read).",
    "geography": "Chicago (advertiser D. B. Hansen & Sons, 27 North Franklin St.); national Catholic clergy readership",
    "summary": "D. B. Hansen & Sons, Chicago, advertised 'Tailor-Made Cassocks for Priests': cassocks $30.00 to $45.00 by cloth (mohair, serge, Henrietta, flambeau silk, Poiret twill serge), short capes $4.75 to $6.00, sashes $4.00 to $5.00; sleeveless cassocks for travelling $2 less; confessional cloaks $45.00 to $65.00; self-measurement blanks or fitting in the workrooms. The same firm advertised votive stands ($24, $48), candelabra and an offering box. In the answers column the editor states that the pastor and teaching Sisters 'live in a house belonging to and furnished by the parish, both do work for the parish and get their salary for such work, and both at times get presents or donations from parishioners'; furniture and fixtures should be bought from parish funds, and articles donated by individuals or societies are presumed donated to the parish (Third Plenary Council of Baltimore, n. 276).",
    "reliability": "Catholic clergy trade journal; dealer's own printed prices; canonical answer by the journal's editor.",
    "limitations": "September 1928, not 1927. Advertised prices from one Chicago dealer. The canonical answer states general church law and practice, not Chicago archdiocesan statutes or salary amounts."
  },
  {
    "id": "SRC-CLO-NEW-2",
    "authorOrInstitution": "The Fortnightly Review (St. Louis)",
    "title": "The Fortnightly Review, vol. 34 (1927): E. M. Lohmann Co. advertisement for altar boys' cassocks and surplices; F. J. Martin, 'Clerical Editors' (October 15, 1927)",
    "publicationDate": "1927",
    "sourceType": "primary-periodical",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/fortnightlyrevie34unse",
    "locator": "Lohmann advertisement, leaves about n76, n108, n190 (OCR, repeated), printed p. 73; Martin, p. 410 (leaf about n414).",
    "geography": "St. Paul, Minnesota (advertiser); national Catholic readership",
    "summary": "The E. M. Lohmann Co., St. Paul, clerical tailors and church-goods dealers, sold altar boys' cassocks of poplin 'in all church colors': sizes 7-9 years $4.75, 11-14 years $5.25, 15-16 years $6.00, 17-18 years $8.00, 10% off on 24 at once; altar boys' surplices $1.25 to $7.50. A Kentucky priest wrote that many priests had to do work 'not apparently suggested by Holy Orders': counting collections, directing repairs, and 'operating automobiles, electric plants, and gasoline engines'.",
    "reliability": "Catholic periodical; dealer's printed prices; a priest's first-hand opinion.",
    "limitations": "OCR text only; prices not checked against page images. St. Paul dealer, not Chicago. Martin's remark is general, not a count of priests with cars."
  }
]
```

### New equipment records (1)

```json
[
  {
    "id": "EQ-CLO-NEW-1",
    "recordKind": "type",
    "registryClass": "historical",
    "temporalClass": "primary",
    "canonicalName": "Priest's cassock and clerical outerwear (tailor-made)",
    "alternativeNames": [
      "soutane",
      "Roman cassock",
      "Jesuit-style cassock",
      "confessional cloak"
    ],
    "category": "clothing",
    "subcategory": "uniforms",
    "description": "The ankle-length black garment worn by Catholic priests about church and rectory, with an optional short cape and sash, and the heavy confessional cloak. D. B. Hansen & Sons of 27 North Franklin Street, Chicago, advertised tailor-made cassocks in 1928 at $30 to $45 according to cloth (mohair, serge, Henrietta, flambeau silk, twill serge), short capes $4.75 to $6.00, sashes $4.00 to $5.00, Roman and Jesuit styles, sleeveless cassocks for travelling $2 less, and confessional cloaks of kersey with Venetian lining at $45 to $65, made to a self-measurement blank or fitted in the workrooms. Altar boys' cassocks were a separate cheap line (poplin, $4.75 to $8.00 by age, St. Paul dealer, 1927). The cassock is everyday clerical dress, distinct from the liturgical vestments recorded in occult-and-ceremonial.",
    "introduction": {
      "date": null,
      "note": "Long established."
    },
    "availability": {
      "classification": "specialist",
      "existedIn1927": "yes",
      "chicagoAvailability": "documented",
      "geographicNotes": "Chicago church-goods houses and clerical tailors served the archdiocese; national dealers advertised in clergy journals.",
      "basis": "Chicago dealer's advertisement with prices, September 1928 (SRC-CLO-NEW-1, page image read); 1927 altar boys' cassock prices from a St. Paul dealer (SRC-CLO-NEW-2)."
    },
    "manufacturers": [
      {
        "name": "D. B. Hansen & Sons, Chicago",
        "note": "Cassocks, capes, sashes and confessional cloaks, 1928.",
        "sourceIds": [
          "SRC-CLO-NEW-1"
        ]
      },
      {
        "name": "E. M. Lohmann Co., St. Paul",
        "note": "Clerical tailors; altar boys' cassocks and surplices, 1927.",
        "sourceIds": [
          "SRC-CLO-NEW-2"
        ]
      }
    ],
    "materials": [
      "wool serge",
      "mohair",
      "Henrietta cloth",
      "silk",
      "kersey (cloaks)",
      "poplin (altar boys')"
    ],
    "typicalOwners": [
      "Catholic priests (CP-NEW-1)",
      "Parishes, for altar boys"
    ],
    "occupationalAssociations": [
      "clergy"
    ],
    "acquisitionChannels": [
      "tailor-or-maker",
      "specialist-dealer",
      "mail-order"
    ],
    "socialAssociations": "Marked the wearer as a priest at once; worn in and around church and rectory.",
    "culturalConsiderations": "Living religious tradition; depict respectfully. Everyday clerical dress may be shown; liturgical vestments, sacred vessels and rites are not props (ART-ORIG-016, OD-GDI-09). No mechanical or protective function.",
    "narrativeRelevance": "A priest is recognised by his dress in any Chicago street; the confessional cloak places him in an unheated church in winter.",
    "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved). Clothing as social background (OD-EQ-04): it opens and closes doors. Religious dress has no mechanical or protective function.",
    "artworkBrief": "Plain black ankle-length cassock with a close row of small buttons down the front, standing collar with a narrow white band at the throat, optional elbow-length short cape and broad sash; worn with black shoes. Confessional cloak: full black kersey cape to below the knee with a velvet or silk collar. No insignia, crucifix or sacred objects as props.",
    "confidence": "directly-documented",
    "citations": [
      {
        "sourceId": "SRC-CLO-NEW-1",
        "locator": "Advertisement, leaf n2",
        "supports": "Chicago dealer, styles, cloths and prices of cassocks, capes, sashes and confessional cloaks, 1928."
      },
      {
        "sourceId": "SRC-CLO-NEW-2",
        "locator": "Lohmann advertisement, p. 73",
        "supports": "Altar boys' cassock and surplice prices, 1927."
      }
    ],
    "unresolvedQuestions": [
      "1927 (rather than 1928) Chicago prices; the price of the black street suit and Roman collar that priests wore outside church.",
      "Whether parishes or the priest paid for his cassocks, and whether archdiocesan statutes regulated street dress in Chicago."
    ],
    "reviewStatus": "unreviewed"
  }
]
```

### Price observations (5)

```json
[
  {
    "id": "PR-CLO-NEW-1",
    "equipmentId": "EQ-CLO-NEW-1",
    "itemAsListed": "Tailor-made priest's cassock (Nos. 1119 mohair and 8614 serge $30.00; 9714 serge $36.00; 719 all-wool serge $40.00; 427 serge, 2113 Henrietta, 9282 flambeau silk, 3007 Poiret twill serge $45.00)",
    "amount": 30.0,
    "amountHigh": 45.0,
    "currency": "USD",
    "unit": "cassock",
    "priceType": "retail",
    "date": "1928-09",
    "place": "Chicago",
    "seller": "D. B. Hansen & Sons, 27 North Franklin St.",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-CLO-NEW-1",
    "locator": "leaf n2",
    "notes": "Made to measure; sleeveless travelling cassocks $2 less. 1928, a year after 1927. 1.24 to 1.86 weeks at the NICB unskilled $24.13. Page image read."
  },
  {
    "id": "PR-CLO-NEW-2",
    "equipmentId": "EQ-CLO-NEW-1",
    "itemAsListed": "Short cape to match cassock",
    "amount": 4.75,
    "amountHigh": 6.0,
    "currency": "USD",
    "unit": "cape",
    "priceType": "retail",
    "date": "1928-09",
    "place": "Chicago",
    "seller": "D. B. Hansen & Sons, 27 North Franklin St.",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-CLO-NEW-1",
    "locator": "leaf n2",
    "notes": "Page image read."
  },
  {
    "id": "PR-CLO-NEW-3",
    "equipmentId": "EQ-CLO-NEW-1",
    "itemAsListed": "Sash to match cassock",
    "amount": 4.0,
    "amountHigh": 5.0,
    "currency": "USD",
    "unit": "sash",
    "priceType": "retail",
    "date": "1928-09",
    "place": "Chicago",
    "seller": "D. B. Hansen & Sons, 27 North Franklin St.",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-CLO-NEW-1",
    "locator": "leaf n2",
    "notes": "Page image read."
  },
  {
    "id": "PR-CLO-NEW-4",
    "equipmentId": "EQ-CLO-NEW-1",
    "itemAsListed": "Confessional cloak, kersey, Venetian lining, velvet or silk collar (Nos. 1 to 4)",
    "amount": 45.0,
    "amountHigh": 65.0,
    "currency": "USD",
    "unit": "cloak",
    "priceType": "retail",
    "date": "1928-09",
    "place": "Chicago",
    "seller": "D. B. Hansen & Sons, 27 North Franklin St.",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-CLO-NEW-1",
    "locator": "leaf n2",
    "notes": "1.86 to 2.69 weeks at the NICB unskilled $24.13. Page image read."
  },
  {
    "id": "PR-CLO-NEW-5",
    "equipmentId": "EQ-CLO-NEW-1",
    "itemAsListed": "Altar boys' cassocks, poplin, lined to waist, in all church colors (sizes 7-9 years $4.75; 11-14 $5.25; 15-16 $6.00; 17-18 $8.00)",
    "amount": 4.75,
    "amountHigh": 8.0,
    "currency": "USD",
    "unit": "cassock",
    "priceType": "mail-order",
    "date": "1927",
    "place": "St. Paul, Minnesota (national mail order)",
    "seller": "E. M. Lohmann Co.",
    "observationType": "documented",
    "confidence": "strongly-inferred",
    "sourceId": "SRC-CLO-NEW-2",
    "locator": "p. 73 (OCR)",
    "notes": "10% off on 24 at one time, so usually a parish purchase (inference). OCR digits not checked against the page image."
  }
]
```

## communications.json

### New sources (2)

```json
[
  {
    "id": "SRC-COM-NEW-1",
    "authorOrInstitution": "The American Legion Weekly",
    "title": "News item on original discharge certificates held by the Army Finance Office (The American Legion Weekly, vol. 2, no. 48, December 24, 1920)",
    "publicationDate": "1920-12-24",
    "sourceType": "primary-periodical",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/sim_american-legion-weekly_1920-12-24_2_48",
    "locator": "Leaf n12 (OCR text), item following the additional travel pay notice.",
    "geography": "United States",
    "summary": "The Army Finance Office, Washington, had on hand 6,664 original discharge certificates sent in by their owners as verification of claims (additional wartime travel pay), which could not be returned because of wrong or changed addresses; men who had not received back their discharge papers were told to write to the Miscellaneous Accounts Division giving all particulars.",
    "reliability": "Veterans' organisation weekly reporting an official notice.",
    "limitations": "1920, not 1927; national; OCR text, page image not checked. Shows that veterans held and mailed their original discharge certificates as proof of service, not the certificate's form."
  },
  {
    "id": "SRC-COM-NEW-2",
    "authorOrInstitution": "National Personnel Records Center (digitised by a private researcher; Internet Archive)",
    "title": "World War I military record file (U.S. Marine Corps officer), including a 1924 application for Adjusted Compensation",
    "publicationDate": "1919",
    "publicationDateNote": "Archive date; the file contains documents from 1917 to 1924 or later.",
    "sourceType": "primary-military",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/military-records-leon-hollis-caverly-1",
    "locator": "OCR text of the Adjusted Compensation application (items 8, 16-20) and the service-record book instructions (paras. 3 and 14).",
    "geography": "United States (New York)",
    "summary": "The printed War and Navy Department application for Adjusted Compensation (World War Adjusted Compensation Act, 1924) asked the veteran to state the 'Character given on discharge certificate', whether he was or was not discharged for alienage, and whether he had refused to wear the uniform, and required two identifying witnesses; it was mailed in a printed envelope. The Marine Corps service-record book instructions refer to the discharge certificate being prepared at headquarters on expiration of enlistment.",
    "reliability": "Original government forms in an individual's service file.",
    "limitations": "One Marine Corps officer's file, not an Army enlisted man's; OCR only, images not checked. Used here only for the wording of the printed form; no detail of the individual is used."
  }
]
```

### New equipment records (1)

```json
[
  {
    "id": "EQ-COM-NEW-1",
    "recordKind": "type",
    "registryClass": "historical",
    "temporalClass": "primary",
    "canonicalName": "Military discharge certificate (World War)",
    "alternativeNames": [
      "discharge papers",
      "honorable discharge"
    ],
    "category": "communications",
    "subcategory": "identity-documents",
    "description": "The certificate issued to a soldier, sailor or marine on separation from service, stating among other things the character of his service. Veterans kept the original and sent it in as proof of service when they claimed benefits: in December 1920 the Army Finance Office held 6,664 original discharge certificates that owners had mailed in to verify claims and that could not be returned because of changed addresses. The 1924 application for Adjusted Compensation asked the veteran to state the 'character given on discharge certificate' and whether he had been discharged for alienage.",
    "introduction": {
      "date": null,
      "note": "Issued throughout the period; World War certificates from 1917 to about 1920."
    },
    "availability": {
      "classification": "common",
      "existedIn1927": "yes",
      "chicagoAvailability": "inferred",
      "geographicNotes": "Held by every discharged World War serviceman, in Chicago as elsewhere.",
      "basis": "Veterans' weekly report of original certificates mailed as proof (SRC-COM-NEW-1) and the 1924 application form (SRC-COM-NEW-2). Chicago-specific evidence not read."
    },
    "typicalOwners": [
      "World War veterans (CP-018)"
    ],
    "acquisitionChannels": [
      "government-issued"
    ],
    "legalConsiderations": "Proof of honourable service for federal and state benefits; the Adjusted Compensation application asked for the character recorded on it.",
    "socialAssociations": "Kept with family papers, sometimes framed; its character entry mattered for benefits.",
    "narrativeRelevance": "Losing it, or mailing it away to support a claim, left a veteran without his proof of service.",
    "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved). A credential on the sheet for veteran characters; it supports claims (bonus certificate, preference) and its character entry is a fact the fiction can use.",
    "artworkBrief": "A large printed certificate on heavy paper with a decorative border, typed or handwritten name and dates, folded in quarters for keeping; no real seal, emblem or signature reproduced.",
    "confidence": "directly-documented",
    "citations": [
      {
        "sourceId": "SRC-COM-NEW-1",
        "locator": "leaf n12",
        "supports": "Veterans held original discharge certificates and mailed them as proof of claims; 6,664 unreturned in 1920."
      },
      {
        "sourceId": "SRC-COM-NEW-2",
        "locator": "Adjusted Compensation application, items 8 and 17",
        "supports": "The 1924 form asked for the character given on the discharge certificate and whether discharged for alienage."
      }
    ],
    "unresolvedQuestions": [
      "The War Department form number and wording of the World War honourable discharge, and of the separate enlisted record.",
      "Whether Cook County recorded veterans' discharges free of charge, as several states did, and how lost certificates were replaced in 1927.",
      "Whether the original discharge had to accompany an Adjusted Compensation application or a 1927 bank loan on the certificate (EQ-COM-0095)."
    ],
    "reviewStatus": "unreviewed"
  }
]
```

### Relationships (1)

```json
[
  {
    "id": "REL-COM-NEW-1",
    "from": "EQ-COM-0095",
    "to": "EQ-COM-NEW-1",
    "type": "requires",
    "basis": "inferred",
    "confidence": "weakly-inferred",
    "sourceIds": [
      "SRC-COM-NEW-2",
      "SRC-COM-NEW-1"
    ],
    "note": "The 1924 application asked for the character given on the discharge certificate; whether the certificate itself had to be submitted was not read."
  }
]
```

## occupational-equipment.json

### New sources (1)

```json
[
  {
    "id": "SRC-OCC-NEW-1",
    "authorOrInstitution": "U.S. Department of Agriculture, Bureau of Agricultural Economics",
    "title": "Average Wages Paid to Hired Farm Labor, by States, July, 1925-1927 (Crops and Markets, vol. 4, no. 7, July 1927)",
    "publicationDate": "1927-07",
    "sourceType": "primary-government",
    "accessLevel": "pages-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/cropsmarket47unit",
    "locator": "p. 247 (leaf n16), page image read; Illinois row.",
    "geography": "Illinois; other states and divisions for comparison",
    "summary": "Illinois, July 1927: hired farm labour per month with board $44.00 (1926 $45.00, 1925 $43.00); per month without board $56.00; per day with board $2.30; per day without board $2.90. North Central division averages, July 1927: $42.97 a month with board, $56.65 without; $2.32 a day with board, $3.04 without.",
    "reliability": "Federal statistical series from crop reporters' returns.",
    "limitations": "July rates (harvest season, higher than winter); state averages of reporters' estimates, not payrolls; the value of board is not stated."
  }
]
```

### Price observations (4)

```json
[
  {
    "id": "PR-OCC-NEW-1",
    "equipmentId": "EQ-OCC-0037",
    "itemAsListed": "Hired farm labor, Illinois, per month, with board (July 1927)",
    "amount": 44.0,
    "amountHigh": null,
    "currency": "USD",
    "unit": "per month",
    "priceType": "wage",
    "date": "1927-07",
    "place": "Illinois",
    "seller": null,
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-OCC-NEW-1",
    "locator": "p. 247 (leaf n16)",
    "notes": "Wage of the hired man who used the farmer's tools (CP-014), not a price of the tools. State average of crop reporters' estimates for July, the harvest season; board in addition. Derived: about $10.15 a week in cash (x 12 / 52), 42% of the NICB unskilled male $24.13. Page image read."
  },
  {
    "id": "PR-OCC-NEW-2",
    "equipmentId": "EQ-OCC-0037",
    "itemAsListed": "Hired farm labor, Illinois, per month, without board (July 1927)",
    "amount": 56.0,
    "amountHigh": null,
    "currency": "USD",
    "unit": "per month",
    "priceType": "wage",
    "date": "1927-07",
    "place": "Illinois",
    "seller": null,
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-OCC-NEW-1",
    "locator": "p. 247 (leaf n16)",
    "notes": "Wage of a hired man who boarded himself. The $12 gap from the with-board rate is the reporters' implicit value of board, not a stated price. Page image read."
  },
  {
    "id": "PR-OCC-NEW-3",
    "equipmentId": "EQ-OCC-0037",
    "itemAsListed": "Hired farm labor, Illinois, per day, with board (July 1927)",
    "amount": 2.3,
    "amountHigh": null,
    "currency": "USD",
    "unit": "per day",
    "priceType": "wage",
    "date": "1927-07",
    "place": "Illinois",
    "seller": null,
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-OCC-NEW-1",
    "locator": "p. 247 (leaf n16)",
    "notes": "Day rate for casual and harvest hands. Page image read."
  },
  {
    "id": "PR-OCC-NEW-4",
    "equipmentId": "EQ-OCC-0037",
    "itemAsListed": "Hired farm labor, Illinois, per day, without board (July 1927)",
    "amount": 2.9,
    "amountHigh": null,
    "currency": "USD",
    "unit": "per day",
    "priceType": "wage",
    "date": "1927-07",
    "place": "Illinois",
    "seller": null,
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-OCC-NEW-1",
    "locator": "p. 247 (leaf n16)",
    "notes": "Page image read."
  }
]
```

### Edits to existing records (1)

**EQ-OCC-0037**, field `citations`. Reason: Cites the source of the new wage observations on this record.

Old value:

```json
[
  {
    "sourceId": "SRC-OCC-001",
    "locator": "p. 595",
    "supports": "Hay forks, hay carriers, grinders with prices."
  }
]
```

New value:

```json
[
  {
    "sourceId": "SRC-OCC-001",
    "locator": "p. 595",
    "supports": "Hay forks, hay carriers, grinders with prices."
  },
  {
    "sourceId": "SRC-OCC-NEW-1",
    "locator": "p. 247",
    "supports": "Wages of the hired farm labour who used the tools, Illinois, July 1927 (PR-OCC-NEW-1 to -4)."
  }
]
```

## personal-possessions.json

### New sources (1)

```json
[
  {
    "id": "SRC-PER-NEW-1",
    "authorOrInstitution": "University of Chicago Press (in R. R. Bowker Co., The Publishers' Trade List Annual)",
    "title": "Catalogue of Books, 1927-1928 (University of Chicago Press), bound in The Publishers' Trade List Annual, 1927",
    "publicationDate": "1927",
    "sourceType": "primary-catalog",
    "accessLevel": "pages-read",
    "accessed": "2026-12-06",
    "url": "https://archive.org/details/publisherstradel1927unse",
    "locator": "University of Chicago Press section: contents p. iii (leaf n6518), p. 26 (n6545), p. 38 (n6557), p. 40 (n6559); page images read.",
    "geography": "Chicago (publisher); national trade list",
    "summary": "The Press's 1927-28 list of its publications with net prices. Religion and theology (p. 26): 12mo cloth monographs $1.50 to $2.50 net (e.g. Case, The Social Origins of Christianity, 264 pp., $2.50; Goodspeed, The Formation of the New Testament, cloth $1.50, popular edition $1.00), an 18-page paper pamphlet $0.25. Series (p. 38): Studies in Classical Philology $1.50 a volume; Harper's Assyrian and Babylonian Letters $6.00 a volume; Oriental Institute Publications vols. I and II, 4to boards, $4.00 each; Breasted's Edwin Smith Surgical Papyrus about $15.00; Breasted's Ancient Records of Egypt, 5 vols., 1,774 pp., sold only in sets, $22.00. Language texts (p. 40) $1.00 to $1.50; a set of ten phonograph records for French lessons $12.00.",
    "reliability": "Publisher's own trade list; net list prices as printed.",
    "limitations": "List (net) prices of one university press, not retail shop prices, discounts to faculty or secondhand prices. Prices marked * may carry a postage or other condition explained elsewhere in the list (the key was not read). Trade fiction and Catholic publishers' lists in the same annual were not read."
  }
]
```

### New equipment records (1)

```json
[
  {
    "id": "EQ-PER-NEW-1",
    "recordKind": "category",
    "registryClass": "historical",
    "temporalClass": "primary",
    "canonicalName": "New scholarly and general books (publishers' list prices)",
    "alternativeNames": [
      "working library",
      "monographs",
      "professional books"
    ],
    "category": "personal-possessions",
    "subcategory": "books",
    "description": "New books bought for work and study: scholarly monographs, series volumes, multi-volume sets and pamphlets. The University of Chicago Press's 1927-28 list priced 12mo cloth monographs in religion and theology at $1.50 to $2.50 net and some 'popular editions' at $1.00, an 18-page paper pamphlet at 25 cents, quarto Oriental Institute volumes at $4.00, a two-volume facsimile edition at about $15.00 and Breasted's five-volume Ancient Records of Egypt, sold only in sets, at $22.00. A scholar's or clergyman's personal working library was built from such purchases, review copies, gifts and secondhand books; the expensive reference sets and periodicals were usually the institution's (inference).",
    "introduction": {
      "date": null,
      "note": "Long established; recorded for 1927 prices."
    },
    "availability": {
      "classification": "commercially-available",
      "existedIn1927": "yes",
      "chicagoAvailability": "documented",
      "geographicNotes": "Chicago was the seat of the University of Chicago Press; its list was national.",
      "basis": "The Chicago publisher's 1927-28 net price list (SRC-PER-NEW-1), page images read."
    },
    "manufacturers": [
      {
        "name": "University of Chicago Press",
        "note": "Publisher of the list read.",
        "sourceIds": [
          "SRC-PER-NEW-1"
        ]
      }
    ],
    "typicalOwners": [
      "University teachers and students (CP-003)",
      "Clergy (CP-NEW-1)",
      "Professionals: engineers, physicians, lawyers"
    ],
    "acquisitionChannels": [
      "retail-store",
      "department-store",
      "mail-order",
      "specialist-dealer",
      "secondhand",
      "institution"
    ],
    "socialAssociations": "A shelf of cloth-bound books was a visible marker of education and profession; a $22 set was most of a week of an unskilled man's pay.",
    "documentedUse": null,
    "narrativeRelevance": "A personal library is where marginalia, letters and bookplates leave a trail; a borrowed institutional book leaves a library record.",
    "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved). Usually assumed kit for scholarly characters; a rare or expensive volume can be a signature possession or a ledger entry.",
    "artworkBrief": "Rows of plain cloth-bound octavos and duodecimos in dark blue, green and maroon with gilt spine titles, a few paper-covered pamphlets and grey boards of quarto series volumes; no legible real titles or publishers' devices.",
    "confidence": "directly-documented",
    "citations": [
      {
        "sourceId": "SRC-PER-NEW-1",
        "locator": "pp. 26, 38, 40",
        "supports": "Net prices of monographs, pamphlets, series volumes and sets, 1927-28."
      }
    ],
    "unresolvedQuestions": [
      "Retail bookshop prices and faculty or clergy discounts in Chicago in 1927 (for example the University's own bookstore, McClurg's, Catholic booksellers).",
      "Prices of Catholic theological books and the Roman Breviary from Catholic publishers' 1927 lists (Benziger, Pustet) were not read.",
      "How large a professor's or priest's personal library typically was, and how much of it came by gift, review copy or secondhand purchase."
    ],
    "reviewStatus": "unreviewed"
  }
]
```

### Price observations (5)

```json
[
  {
    "id": "PR-PER-NEW-1",
    "equipmentId": "EQ-PER-NEW-1",
    "itemAsListed": "The Social Origins of Christianity, by Shirley Jackson Case, 264 pages, 12mo, cloth",
    "amount": 2.5,
    "amountHigh": null,
    "currency": "USD",
    "unit": "book",
    "priceType": "retail",
    "date": "1927",
    "place": "Chicago (publisher's national list)",
    "seller": "University of Chicago Press",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-PER-NEW-1",
    "locator": "p. 26 (leaf n6545)",
    "notes": "Publisher's net list price, page image read. About 5.1 hours at the NICB unskilled rate of 49 cents."
  },
  {
    "id": "PR-PER-NEW-2",
    "equipmentId": "EQ-PER-NEW-1",
    "itemAsListed": "The Formation of the New Testament, by Edgar J. Goodspeed, 210 pages, 12mo: popular edition and cloth",
    "amount": 1.0,
    "amountHigh": 1.5,
    "currency": "USD",
    "unit": "book",
    "priceType": "retail",
    "date": "1927",
    "place": "Chicago (publisher's national list)",
    "seller": "University of Chicago Press",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-PER-NEW-1",
    "locator": "p. 26 (leaf n6545)",
    "notes": "Net list prices; $1.00 popular edition, $1.50 cloth. Page image read."
  },
  {
    "id": "PR-PER-NEW-3",
    "equipmentId": "EQ-PER-NEW-1",
    "itemAsListed": "The Function of Death in Human Experience, by George Burman Foster, 18 pages, 8vo, paper",
    "amount": 0.25,
    "amountHigh": null,
    "currency": "USD",
    "unit": "pamphlet",
    "priceType": "retail",
    "date": "1927",
    "place": "Chicago (publisher's national list)",
    "seller": "University of Chicago Press",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-PER-NEW-1",
    "locator": "p. 26 (leaf n6545)",
    "notes": "Net list price of a paper pamphlet. Page image read."
  },
  {
    "id": "PR-PER-NEW-4",
    "equipmentId": "EQ-PER-NEW-1",
    "itemAsListed": "Oriental Institute Publications, vol. I or II, 4to, boards",
    "amount": 4.0,
    "amountHigh": null,
    "currency": "USD",
    "unit": "volume",
    "priceType": "retail",
    "date": "1927",
    "place": "Chicago (publisher's national list)",
    "seller": "University of Chicago Press",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-PER-NEW-1",
    "locator": "p. 38 (leaf n6557)",
    "notes": "Net list price. Page image read."
  },
  {
    "id": "PR-PER-NEW-5",
    "equipmentId": "EQ-PER-NEW-1",
    "itemAsListed": "Ancient Records of Egypt, by James H. Breasted, 5 vols., 1,774 pages, 8vo, cloth, sold only in sets",
    "amount": 22.0,
    "amountHigh": null,
    "currency": "USD",
    "unit": "set of 5 volumes",
    "priceType": "retail",
    "date": "1927",
    "place": "Chicago (publisher's national list)",
    "seller": "University of Chicago Press",
    "observationType": "documented",
    "confidence": "directly-documented",
    "sourceId": "SRC-PER-NEW-1",
    "locator": "p. 38 (leaf n6557)",
    "notes": "Net list price, marked * in the list (key to the mark not read). 0.91 of a week at the NICB unskilled $24.13; 0.30 of a week at the national professors' average of $3,798 a year (SRC-ECO-027). Page image read."
  }
]
```

## transportation.json

### New sources (1)

```json
[
  {
    "id": "SRC-TRN-NEW-1",
    "authorOrInstitution": "Supreme Court of the United States (Caselaw Access Project text)",
    "title": "Louisville & Nashville Railroad Co. v. United States, 282 U.S. 740 (1931)",
    "publicationDate": "1931-02-25",
    "sourceType": "primary-legislation",
    "accessLevel": "excerpt-read",
    "accessed": "2026-12-06",
    "url": "https://static.case.law/us/282/cases/0740-01.json",
    "locator": "Opinion of Hughes, C.J., including the quotation of U.S.C. Title 49, s. 1(7) and s. 22(1); passages on passes and the Commission's pass regulations.",
    "geography": "United States (interstate carriers)",
    "summary": "Quotes the Interstate Commerce Act's pass clause as in force (49 U.S.C. s. 1(7)): no carrier might issue an interstate free pass except to its employees and their families, its officers, agents, surgeons, physicians and attorneys; to ministers of religion, travelling secretaries of railroad YMCAs, inmates of hospitals and charitable institutions and those engaged in charitable work; to indigent and homeless persons; inmates of soldiers' homes; caretakers of livestock, poultry, milk and fruit; employees on sleeping and express cars, telegraph and telephone linemen, Railway Mail Service and other inspectors, newsboys on trains, baggage agents, certain witnesses, persons injured in wrecks and those attending them; and carriers might interchange passes for each other's officers, agents and employees and their families. 'Employees' included furloughed, pensioned, superannuated and disabled employees; 'families' included widows during widowhood and minor children of those who died in service. Section 22 allowed railroads to give free carriage to their own officers and employees. The Court notes the Commission's 1917 conference rulings and pass regulations prescribing a form of pass for railway officials and employees, and its 1929 amendment of the regulations 'governing the form and recording of passes'. The pass 'is in lieu of the passenger's fare'.",
    "reliability": "Supreme Court opinion quoting the statute as codified; authoritative for the law's text.",
    "limitations": "Decided 1931 on 1923-25 returns about private cars; it quotes the codified statute (U.S. Code, 1926 edition era) rather than giving 1927 practice. It does not say how many employees held passes, what they looked like, or how Chicago railroads issued them. Read as CAP JSON text, relevant passages only."
  }
]
```

### New equipment records (1)

```json
[
  {
    "id": "EQ-TRN-NEW-1",
    "recordKind": "type",
    "registryClass": "historical",
    "temporalClass": "primary",
    "canonicalName": "Railroad free pass (employee, family and other statutory passes)",
    "alternativeNames": [
      "annual pass",
      "trip pass",
      "employee pass",
      "clergy pass"
    ],
    "category": "transportation",
    "subcategory": "travel-documents",
    "description": "A pass issued by a railroad in lieu of the passenger's fare. Federal law (Interstate Commerce Act, s. 1(7), as codified) forbade interstate free passes except to defined classes: the carrier's own employees and their families (including furloughed, pensioned, superannuated and disabled employees, and widows and minor children of those who died in service), officers, agents, surgeons, physicians and attorneys; ministers of religion; travelling secretaries of railroad YMCAs; inmates of hospitals and soldiers' homes; indigent persons; caretakers of livestock and produce; certain inspectors and mail clerks; newsboys on trains; and a few others. Carriers could interchange passes for each other's employees and their families. The Interstate Commerce Commission prescribed a form of pass for officials and employees in 1917 and regulated the form and recording of passes.",
    "introduction": {
      "date": "1906",
      "note": "Pass restrictions of the Hepburn amendment to the Interstate Commerce Act (date from background knowledge, not read); the codified text in force about 1926-31 was read."
    },
    "availability": {
      "classification": "restricted",
      "existedIn1927": "yes",
      "chicagoAvailability": "inferred",
      "geographicNotes": "Chicago was the hub of many carriers; the statute applied to interstate carriage everywhere. State law for intrastate passes was not read.",
      "basis": "Statute quoted in a Supreme Court opinion (SRC-TRN-NEW-1). Issue practice for Chicago railroad employees is inferred, not documented."
    },
    "typicalOwners": [
      "Railroad employees and their families (CP-011)",
      "Railroad officers",
      "Ministers of religion, where a carrier chose to issue (CP-NEW-1)"
    ],
    "occupationalAssociations": [
      "railway",
      "clergy"
    ],
    "acquisitionChannels": [
      "employer-issued"
    ],
    "legalConsiderations": "Lawful only for the classes the statute named; a pass to anyone else was an unlawful discrimination by the carrier. The Commission regulated the form and recording of passes (1917 rulings; 1929 amendment).",
    "socialAssociations": "Free travel was a recognised perquisite of railroad employment and extended to the employee's family.",
    "narrativeRelevance": "A pass is both a credential and a record: it names the holder and the carrier, and its misuse could be traced.",
    "gameDesignNotes": "Proposal only (follows the owner-approved direction in design/equipment-and-possessions.md; not approved). A credential on the sheet for railway characters: access to travel without fare, tied to employment.",
    "artworkBrief": "A small printed card or pocket booklet with a ruled space for the holder's name, the issuing officer's signature and a validity period; no real railroad name or emblem.",
    "confidence": "directly-documented",
    "citations": [
      {
        "sourceId": "SRC-TRN-NEW-1",
        "locator": "Opinion, quoting 49 U.S.C. s. 1(7) and s. 22(1)",
        "supports": "Classes permitted to receive free passes; interchange of passes; Commission's 1917 pass form regulations; pass in lieu of fare."
      }
    ],
    "unresolvedQuestions": [
      "How Chicago railroads issued passes to shop, yard and train employees in 1927 (annual against trip passes, eligibility after a period of service, family passes) and what the 1917 ICC form looked like.",
      "Whether Chicago carriers issued passes or half-fare clergy certificates to ministers of religion in 1927, and on what conditions.",
      "Illinois law on intrastate passes."
    ],
    "reviewStatus": "unreviewed"
  }
]
```

### Relationships (1)

```json
[
  {
    "id": "REL-TRN-NEW-1",
    "from": "EQ-TRN-NEW-1",
    "to": "EQ-TRN-0018",
    "type": "alternative-to",
    "basis": "documented",
    "confidence": "directly-documented",
    "sourceIds": [
      "SRC-TRN-NEW-1"
    ],
    "note": "'The pass which the statute allows is in lieu of the passenger's fare.'"
  }
]
```
