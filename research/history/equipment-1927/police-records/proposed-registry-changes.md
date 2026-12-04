# Police records (EQT-051): proposed registry changes

> **Source IDs (EQT-055, 2026-12-04):** the provisional source IDs in this file have been replaced by the final registry IDs assigned during integration. Outcomes for each proposal are in [../reviews/integration-log.md](../reviews/integration-log.md).

Status: proposals for the integration agent, 2026-12-04. These proposals were reviewed and applied, weakened or rejected in EQT-055 (see the integration log). Source IDs ending `-TBD` were placeholders; EQT-055 replaced them with final registry IDs. Sources are described in [sources.md](sources.md); assign final IDs (pattern `SRC-[A-Z]{3}-[0-9]{3}`) in whichever workstream file the integration agent chooses. Council *Journal* page numbers come from the archive.org OCR; images not checked.

Format: record, field, current value (abridged), proposed value, source with locator, reason.

## A. Sources

| # | Record | Field | Current | Proposed | Source / locator | Reason |
|---|---|---|---|---|---|---|
| A1 | new source (suggest `occupational-equipment` or `security-and-investigation`) | whole record | — | Add SRC-OCC-027 (Council *Journal* vol. 103), `primary-government`, `pages-read` | sources.md | Primary evidence for 1926–27 police purchases and the 1927 appropriation |
| A2 | new source | whole record | — | Add SRC-SEC-036 (Council *Journal* vol. 104), `primary-government`, `pages-read` | sources.md | Thompsons, motorcycles, patrol wagons, squad cars, 1928 ordinances |
| A3 | new source | whole record | — | Add SRC-OCC-028 (Council *Journal* vols. 106–108), `primary-government`, `excerpt-read` | sources.md | Police radio dates 1929 |
| A4 | new source | whole record | — | Add SRC-OCC-029 (*Chicago Daily News Almanac for 1926*), `secondary-reference`, `excerpt-read` | sources.md | Force size, 1925 salary table |
| A5 | new source | whole record | — | Add SRC-OCC-030 (Owings, *Women Police*, 1925), `secondary-scholarly`, `pages-read`, locator pp. 129–134, 255 | sources.md | Women police |
| A6 | new source | whole record | — | Add SRC-DOM-005 (*The Negro in Chicago*, 1922), `primary-government`, `excerpt-read`, locator pp. 5, 32 | sources.md | Black officers in 1919 |
| A7 | SRC-SEC-001 (Illinois Crime Survey) | `locator` / `summary` | ch. VIII pp. 357–372 among others | Add "ch. VIII read in full (pp. 355–372); Landesco passages pp. 917, 951, 965, 1011, 1013, 1035 (squads); juvenile chapter p. 680 (patrol wagon)" | SRC-SEC-001 = this source | Same publication; avoid a duplicate. SRC-ARM-008 is the same work (excerpt) and remains a W001 duplicate for the coordinator. |
| A8 | SRC-SEC-008 (Moss) | `locator` | pp. 156, 254–255 etc. | Add "pp. 236–237 (revolver knowledge), 255–258 (general rules: complete uniform except detective duty; equipment always ready; city property)" | Moss | Re-read this pass |
| A9 | SRC-SEC-016 (Wolffram) | `accessLevel` | `excerpt-read` | `pages-read` (sections "Introduction" and "Establishing the SCDL") | PMC8129488 | Re-read; dates quoted directly |

## B. Occupational equipment

| # | Record | Field | Current value | Proposed value | Source / locator | Reason |
|---|---|---|---|---|---|---|
| B1 | EQ-OCC-0001 patrolman's kit | `description` (ownership sentence) | "Uniform clothing appears to have been bought by the officer … who paid for the revolver is unresolved" | Add: "The city's 1927 and 1928 police appropriations contain lines for target-practice cartridges ($6,000), vehicles, motorcycles and horses but none for uniforms or revolvers. That is consistent with officer purchase, but it does not prove it. Moss's rules require 'complete uniform except those assigned to detective duty' and 'equipment always ready for use'." | SRC-OCC-027 pp. 5426–5430; SRC-SEC-036 about pp. 1934–1937; SRC-SEC-008 pp. 255–256 | Primary budget evidence |
| B2 | EQ-OCC-0001 | `citations` | SRC-OCC-003, -011, -001 | Add SRC-OCC-027 (pp. 5426–5430) and SRC-SEC-008 (pp. 255–258) | as above | |
| B3 | EQ-OCC-0001 | `unresolvedQuestions` | two questions | Keep both. Add: "Training: about one month for recruits in 1927–28 (Vollmer, Crime Survey p. 363)" to `description` instead | SRC-SEC-001 p. 363 | |
| B4 | EQ-OCC-0002 call box | `description` | "In 1927 the boxes were still the patrolman's link to the station; radio dispatch began only in 1929." | Add: "The street boxes belonged to the fire alarm and police telegraph system: 55 combined boxes were added in 1926, with 60–75 more proposed. At the stations, 125 patrolmen detailed as operators ran the Police Signal Division in 1927. Stations were linked to headquarters by teletype from 1926–27 (Morkrum-Kleinschmidt machines), but in Vollmer's words alarms 'end' at the station, which had no means of reaching the man on the beat." | SRC-OCC-027 about pp. 4559, 4695, 5326, 5428–5429; SRC-SEC-001 pp. 368–369 | Answers part of UQ-076 |
| B5 | EQ-OCC-0002 | `unresolvedQuestions` | box count; keys | Keep. Change the first to "Total number of police boxes in 1927 (only the 1926 additions, 55 combined fire and police, are documented)." | as above | |
| B6 | EQ-OCC-0045 radio patrol car | `description` / `basis` | secondary CPL account only; "annual reports themselves were not read" | Add primary dates: Chicago Crime Commission Committee on Police Radio report to Council, 30 March 1929; Council authorises $69,555 for a police radio communication system, 12 June 1929; three transmitting stations bought from Graybar Electric, 12 December 1929; "Supervisor — Radio" in the 1930 budget. The WGN experiment and the 96 cars of 1930 remain secondary. | SRC-OCC-028 vol. 106 p. 4851; vol. 107 p. 457; vol. 108 pp. 1642–1643 and about 1974 | Primary corroboration |
| B7 | EQ-OCC-0045 | `confidence` | `strongly-inferred` | `independently-corroborated` (for "no police radio in Chicago before 1929; system authorised and bought 1929") | SRC-OCC-028 + SRC-OCC-010 | Two independent sources read |
| B8 | EQ-OCC-0045 | `citations` | SRC-OCC-010 | Add SRC-OCC-028 (vol. 107 p. 457; vol. 108 pp. 1642–1643) | | |
| B9 | EQ-OCC-0004 police club | `unresolvedQuestions` | (unchanged) | Add: "Not in the 1927 or 1928 appropriations; issue at swearing-in is documented only for 1919." | SRC-OCC-027 | Negative evidence |

## C. Communications

| # | Record | Field | Current value | Proposed value | Source / locator | Reason |
|---|---|---|---|---|---|---|
| C1 | EQ-COM-0034 police radio | `description`, `citations`, `confidence` | secondary only, `strongly-inferred` | As B6–B8. `independently-corroborated` for the 1929 date. The 1939 two-way date stays secondary. | SRC-OCC-028 | Same evidence; duplicate pair noted in UQ list |
| C2 | EQ-COM-0015 street-box telegraph | `description` | network description | Add: "In 1926, 55 fire alarm and police telegraph boxes were added, mainly in outlying districts, and overloaded circuits were relieved." | SRC-OCC-027 about p. 4559 | |
| C3 | new record (communications, subcategory `telegraph`) | whole record | — | **Police teletype (page-printing telegraph) between stations**, `type`, `primary`, `institutional`, `existedIn1927: yes`, `chicagoAvailability: documented`, `confidence: independently-corroborated` | SRC-OCC-027 about pp. 4695, 5326; SRC-SEC-036 about pp. 897–898; SRC-SEC-001 pp. 368–369 | The 1927 period alternative to radio is missing from the registry. Description: Morkrum-Kleinschmidt No. 12 page teletypes in police stations; city-paid maintenance at $17 a month per machine (January 1927); alarms reached stations, not beat officers. Price observation: maintenance $17.00 a month per machine, institutional, January 1927. |

## D. Firearms

| # | Record | Field | Current value | Proposed value | Source / locator | Reason |
|---|---|---|---|---|---|---|
| D1 | EQ-ARM-0027 guard and police long guns | `description` | banks and polling-place shooting | Add: "Mayor Dever reported in November 1926 that the department's 33 Cadillac touring cars were 'fully equipped with shotguns, tear gas bombs and every known device used to apprehend criminals'. Squad car orders of December 1926 and May 1927 specify 'gun racks'." | SRC-OCC-027 p. 4550, p. 4932; SRC-SEC-036 pp. 286–288 | Answers part of UQ-005 |
| D2 | EQ-ARM-0027 | `unresolvedQuestions` | "Models and numbers of shotguns, rifles and machine guns held by the Chicago Police Department in 1927." | Replace with "Models and numbers of shotguns and rifles held by the department in 1927 (the Council orders read do not itemise them)." Machine guns move to D3. | | |
| D3 | EQ-ARM-0028 Thompson SMG / EQ-ARM-0029 automatic weapons | `description` and `availabilityObservations` | gang use from 1926; police holdings open | Add: "On 2 November 1927 the Council's Finance Committee recommended, and the Council then passed, the purchase of five Thompson submachine guns 'complete' at $175.00 each, with fifty-round drum magazines at $21.00 and carrying cases, from the Detective Publishing Company, 1029 South Wabash Avenue (superintendent's recommendation of 27 October 1927). No earlier Council order for Thompsons was found in the 1926–27 *Journal*." Add availability observation: institutional, Chicago Police Department, 1927-11, `directly-documented`. | SRC-SEC-036 pp. 1245, 1404 | Primary evidence of police acquisition and price |
| D4 | EQ-ARM-0028 | `priceObservations` | — | New price observation: Thompson submachine gun, complete, $175.00, institutional purchase, City of Chicago from the Detective Publishing Company, Chicago, 1927-11 (authorised 1927-11-02/passed later in November). Notes: "Council order; OCR text, page image not checked; dealer price to a city, not retail." Also magazine (50) $21.00 and gun case $20.00. | SRC-SEC-036 p. 1404 | |
| D5 | EQ-ARM-0002 police .38 revolver | `unresolvedQuestions` | issue question | Add: "The city's 1927–28 police budgets have no revolver line, only 'cartridges for target practice' ($6,000 a year)." | SRC-OCC-027 p. 5430 | Narrows UQ-004 |

## E. Security and investigation

| # | Record | Field | Current value | Proposed value | Source / locator | Reason |
|---|---|---|---|---|---|---|
| E1 | EQ-SEC-0025 identification files | `description` / `unresolvedQuestions` | 1927 size and staff unknown | Add: "The 1927 appropriation funded an Identification Division of five posts: a chief identification inspector ($3,850/$4,000), 2 assistant inspectors, a photographer-and-identification inspector, an assistant photographer and a stenographer. Detailed patrolmen are not visible. The 1928 ordinance is similar." Keep the card-exchange question. | SRC-OCC-027 p. 5428; SRC-SEC-036 about p. 1935 | Part of UQ-142 |
| E2 | EQ-SEC-0034 crime laboratory | `citations` / `description` | SRC-SEC-016 (excerpt) | Confirm dates (massacre 14 Feb 1929; established summer 1929; incorporated June, NU July 1929; sold to the city mid-1938). Add: "A city office of 'criminologist' was created by ordinance on 3 January 1928; its holder and work are not documented in sources read." | SRC-SEC-016 (re-read); SRC-SEC-036 pp. 1696–1697 | Dates verified; adds a pre-lab detail without overclaiming |
| E3 | EQ-SEC-0032 firearms identification | `unresolvedQuestions` | 1927 examiner? | Add: "No firearms examiner or laboratory post in the 1927 or 1928 police appropriations." | SRC-OCC-027; SRC-SEC-036 | Negative evidence |
| E4 | EQ-SEC-0035 police star | `description` | "Superintendent" usage | Add: "The head of the department was the Superintendent of Police until the ordinance of 3 January 1928 renamed him Commissioner of Police." (Useful for credentials and documents.) | SRC-SEC-036 pp. 1696–1697 | Period-accurate titles |

## F. Transportation

| # | Record | Field | Current value | Proposed value | Source / locator | Reason |
|---|---|---|---|---|---|---|
| F1 | EQ-TRN-0011 motorcycle | `unresolvedQuestions` / availability | fleet size unknown | Add an availability observation: Chicago Police Department, institutional; on 30 November 1927 the Council authorised 114 motorcycles with sidecars from the Excelsior company (Chicago). The OCR reads $489.25 each, amended on 14 December 1927 to $449.25 from the "Excelsior Motor Manufacturing and Supply Company"; images not checked. Replace "fleet size in 1927" with "fleet size before the November 1927 order". | SRC-SEC-036 pp. 1471, 1505 | Institutional purchase |
| F2 | EQ-TRN-0012 sidecar outfit | `availabilityObservations` | — | Same observation as F1 (police motorcycles bought with sidecars). Add the relationship F1–F2. | as above | |
| F3 | new record (transportation, subcategory `automobiles`) | whole record | — | **Police squad car (seven-passenger touring car)**, `type`, `primary`, `institutional`, `confidence: directly-documented` | SRC-OCC-027 pp. 4550, 4932; SRC-SEC-036 pp. 286–288; SRC-SEC-001 pp. 1011, 1013 | Description: Cadillac (also Peerless) 7-passenger touring cars bought by the city 1926–27 with siren, gong, two spotlights, gun rack, heater, side curtains and reinforced auxiliary seats; 33 Cadillacs in service in 1926; 20 more ordered May 1927. Price observations: $4,002.50 (Dec 1926), $3,974.50 (May 1927), Peerless $3,450 (May 1927). Artwork: open touring car, side curtains, two spotlights, gong; no aerial. |
| F4 | new record (transportation, subcategory `trucks`) | whole record | — | **Police patrol wagon (motor)**, `type`, `primary`, `institutional`, `directly-documented` | SRC-OCC-027 pp. 4931–4932; SRC-SEC-036 pp. 1505–1506; SRC-SEC-001 p. 680 | Description: motor truck chassis (GMC K-17; Diamond-T 1-ton; International SF-36 1½-ton) with special police patrol bodies, with locomotive bell, spotlight and pneumatic tyres, replacing older White patrols; summoned through the box system; also used to carry prisoners and juveniles. Prices: GMC complete $4,367.40 (Dec 1926); International chassis $2,100 + body $2,262 (Dec 1927). Link to EQ-OCC-0002 and EQ-MED-0025. |
| F5 | new record or availability observation (transportation, `automobiles`) | — | — | Ford police cars: 207 in use (1926), F-series numbers, Ford roadsters "with standard police equipment" (two for $911.28 less trade-in, Nov 1926). Could be an availability observation on the existing Model T record if one exists, otherwise part of F3. | SRC-OCC-027 pp. 4550, 4619–4620 | |

## G. Other workstreams

| # | Record | Field | Current value | Proposed value | Source / locator | Reason |
|---|---|---|---|---|---|---|
| G1 | EQ-PRO-0033 police protective equipment | `description` | "mentions no armor, shield, helmet or gas mask" | Add: "The 1926 mayor's message lists 'tear gas bombs' carried in the 33 Cadillac squad cars. The 1927 and 1928 police appropriations contain no line for body armour, shields or helmets." | SRC-OCC-027 pp. 4550, 5430 | Gas equipment documented; armour still absent |
| G2 | EQ-MED-0025 ambulance service | `description` / `unresolvedQuestions` | police and hospital ambulances (blog) | Add: "The police department had a Police Ambulance Division (chief surgeon and 18 police surgeons in 1927). Patrol wagons carried the injured and prisoners; the Crime Survey records juveniles taken to detention 'in the patrol wagon'." | SRC-OCC-027 p. 5429; SRC-SEC-001 p. 680 | Part of UQ-104 |
| G3 | EQ-CLO-0018 police uniforms | `description` | "no 1927 Chicago rule read" | Add Moss's rule ("complete uniform except those assigned to detective duty"; "prescribed uniform in the prescribed manner"), and that the city's 1927–28 police appropriations have no uniform line. Keep `weakly-inferred`. | SRC-SEC-008 pp. 255–256; SRC-OCC-027 pp. 5426–5430 | |
| G4 | Relationships | — | — | Add, using the schema's relationship types: F3 squad car `storage-or-transport` → EQ-ARM-0027 (`documented`; gun racks and shotguns); F3 `storage-or-transport` → EQ-ARM-0028 (`inferred`; from November 1927 only); F4 patrol wagon `requires` → EQ-OCC-0002 (`documented`; summoned through the box system); C3 teletype `alternative-to` → EQ-OCC-0002 (`inferred`; station-to-station rather than street); C3 `compatible-with` → EQ-COM-0034 (`inferred`; radio was added from 1929 to reach cars, and teletype was not shown to be withdrawn, so `superseded-by` would overstate); EQ-OCC-0001 `commonly-carried-with` → EQ-ARM-0002 is unchanged. | | Linking |

Count: 9 source proposals (A1–A9), 9 occupational-equipment (B1–B9), 3 communications (C1–C3), 5 firearms (D1–D5), 4 security (E1–E4), 5 transportation (F1–F5), 4 other (G1–G4): **39 proposed changes**, of which 4 are new records (C3, F3, F4, and F5 if made a record) and 6 are new sources.
