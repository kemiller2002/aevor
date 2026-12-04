# Representative character equipment profiles, Chicago 1927

Task EQT-030, batch EQB-004. Workstream `character-profiles` (prefix CHP). Registry file: [`../registry/records/character-profiles.json`](../registry/records/character-profiles.json): 20 profiles (CP-001 to CP-020), 3 new sources (SRC-CHP-001 to 003), no equipment records. Register candidates: [register-candidates.md](register-candidates.md). Unreviewed. Historical and descriptive only. Nothing here is Aevor canon, a character sheet or an approved mechanic.

## 1. What a profile is

A profile is a synthesis: what a representative person in one role in 1927 Chicago probably owned, carried, borrowed, was issued or could reach, and what it cost against a documented wage. It is assembled from the registry's records, not from a source that describes such a person. That is why almost every profile is `weakly-inferred` and only three (police patrolman, factory worker, railway employee) are `strongly-inferred`: for those three the wage and the core kit are both documented for Chicago or Illinois in or near 1927.

Each profile fills nine possession groups:

| Group | Meaning |
|---|---|
| everydayCarry | On the person on an ordinary day |
| clothing | Worn; the grade matters more than the garment |
| occupational | Needed for the work, whoever paid |
| personallyOwned | Owned outright, beyond work and carry |
| household | In the home, often shared with the family or a landlord |
| occasionallyAccessible | Used now and then: hired, borrowed, rented, visited |
| employerOrInstitution | Belongs to an employer, department, museum, hospital, ship or hotel |
| travel | How the person moves and what goes with them |
| emergency | What is to hand when something goes wrong |

Rules followed:

- Every possession links an existing registry `equipmentId` where one exists. 599 of 620 possessions do. The 21 others have `equipmentId: null` and a note beginning "Not registered" that says what is missing (section 6).
- A record's presence in a profile is not a claim that every such person had it. Notes say "not assumed", "plausible" or "if a member" where that applies. Expensive or specialised items (cars, firearms, microscopes, binoculars) are given only where the role or the evidence supports it, and are moved to `employerOrInstitution` when the employer owned them.
- `economicContext` names the wage figure, what kind of figure it is (union scale, average earnings, appropriated salary, survey median) and its source, then expresses key prices as labour time. Where no wage was found, the profile says so and uses the nearest documented comparator, labelled as such.
- `variations` give two or three economically plausible alternatives. Barriers (race, gender, citizenship) are stated only where a source read in this program documents them; otherwise the variation says the question was not researched.
- `linkedCharacters` connect seven profiles to the recurring cast as historical context only. No possession is assigned to a named character, and no canon is changed (section 5).

## 2. The twenty profiles

Wage figures are weekly unless stated. "Derived" means arithmetic on a documented figure.

| ID | Role | Wage basis (kind, source) | Signature possessions | What they would not have |
|---|---|---|---|---|
| CP-001 | Wealthy socialite | None found; measured by others' wages: senior patrolman $46.63 (appropriated, SRC-ECO-007); city chauffeur $38 | Genuine fur coat, luxury car with chauffeur, electric refrigerator, AC radio, 16 mm home movies, wardrobe trunk, Cabin-class passage | Nothing for want of money; but no driver's licence (none existed in Illinois) and no air travel worth the name |
| CP-002 | Business executive | None found; floor is NICB 1926 chief clerk median $49.87 (survey, SRC-CHP-003) | Gold watch, fountain pen, brief case, good suits; the firm's typewriters, adding machine, safe, check writer, files | A photocopier, a dial telephone on most exchanges, and usually a car at the office: 8% of downtown patrons came by car |
| CP-003 | University professor | None found; below physicians' 1929 median $3,827 a year (SRC-CHP-002); comparator senior high teacher $2,580 a year (SRC-ECO-005) | Personal library, portable typewriter ($50 to $60), card index, spectacles; institutional libraries and laboratories | A personal microscope or laboratory; a physician's income |
| CP-004 | Archaeologist | None found; institutional money documented ($30,000 donor gift; $250,000 over five years) | Field notebooks, pocket transit ($30), passport, steamer trunk; the expedition's transits, plane tables, tents, house and labour force | Ownership of the survey instruments, the dig house or the finds |
| CP-005 | Physician | 1929 national: median net $3,827, big-city median about $4,700, GP average $3,900; first year at a loss (SRC-CHP-002) | Black bag, stethoscope, thermometer, sphygmomanometer, syringes, liquor prescription book, office telephone, car for calls | X-ray, ECG, laboratory chemistry, major surgery: all hospital-owned |
| CP-006 | Private investigator | None found; bracketed by patrolman $39.71 to $46.63 (SRC-ECO-007) and general clerk $19.38 (SRC-CHP-003) | Notebook, directories, telephone and coin phones, folding camera, typewriter and carbons, agency card | A state licence (1937), anything like the police star, a radio, a lawful concealed pistol by default |
| CP-007 | Journalist | None found; compositors' day scale $61 in the same building (union scale, SRC-ECO-001) | Notebook, pencils, coins for pay phones; the paper's typewriters, telephones, Graflex and flash powder | A known press pass, flashbulbs (about 1929-30), his own press camera (unresolved) |
| CP-008 | Police patrolman | $2,065 first year, $2,425 after three years; $46.63 a week (appropriated salary, SRC-ECO-007) | Star, club, whistle, .38 revolver, memo book, $7.85 police raincoat, signal box | Radio car (1929), documented body armor, a personal telephone on the beat |
| CP-009 | Factory worker | Illinois male factory average $31.12 (earnings, SRC-ECO-013); women $17.92 (SRC-PER-007) | Overalls, work shoes, cloth cap, time card, pocketknife, lunch; stove, icebox, phonograph at home | His machines, tools in most production work, a radio (about 7% in 1924), a car (3%) |
| CP-010 | Auto mechanic | None found; city machinists $12 a day (SRC-ECO-007); NICB skilled $31.09, 65 cents an hour (SRC-ECO-013) | Socket set ($3.89), lockable tool chest, micrometer, insulated pliers, overalls | The garage's tester, lifts and power |
| CP-011 | Railway employee | U.S. steam railroad average $1,613 a year (1926; $31.02 derived) (SRC-ECO-011) | Certified railroad watch ($36.75 to $51), inspection card, rule book, prescribed uniform; company lanterns, flags, fusees | An uninspected watch on duty; company signal stock as personal property |
| CP-012 | Great Lakes seaman | No lake wage; ocean able seamen $15.06 a week (1926, Douglas Table 57; SRC-ECO-011) | Sea bag, slicker, mackinaw, wool, gloves, jack knife, pipe | Lifesaving gear of his own (the ship's, federally regulated); documented papers (unresearched) |
| CP-013 | Hunter (urban working man) | NICB skilled $31.09, 65 cents an hour (SRC-ECO-013) | Pump or single-barrel shotgun, shells ($0.97 a box), canvas gun case, hunting coat, sheath knife | A place to shoot in the city (discharge banned outside licensed galleries and clubs); an imported double |
| CP-014 | Northern Illinois farm household | Kirkpatrick 1922-24: North Central families used $1,613 of goods a year, 41.6% farm-furnished (SRC-CHP-001; not Illinois) | Model T, magneto farm telephone, kerosene lamps, coal-and-wood range, washtubs, mail-order catalogue, shotgun and .22, stock knife | Central heat, running water and bathroom (about 1 home in 20 had all), city gas and electric mains |
| CP-015 | Expedition leader | None found; funding documented (Rawson $30,000; Andrews $250,000 over five years) | Prism binoculars ($66 to $90), pocket transit, eiderdown robe, passport; the expedition's tents, stoves, radio, vehicles, vessels, labour | Personal ownership of the expedition's kit; insurance on the cars (Andrews was refused) |
| CP-016 | Occult researcher | No income from the work; comparator general clerk $19.38 (SRC-CHP-003) | Notebook, watch, flashlight, camera and flash powder, books ($2 to $15), talking board ($1.15), crystal; test apparatus built for sittings | A crime laboratory or lie detector (both later); any claim that the occult is fact |
| CP-017 | International traveller (teacher) | Elementary teacher median $2,008 a year, senior high $2,580 (SRC-ECO-005) | Passport ($10), Tourist Third round trip ($170 to $190, 4.4 to 4.9 weeks), steamer trunk, money belt, folding camera | Cabin class ($290 up), air passage, travellers' cheques (not researched) |
| CP-018 | WWI veteran | His civilian job: NICB skilled $31.09 (SRC-ECO-013); postal average $2,128 a year (SRC-ECO-011) | Strap watch, surplus mittens, souvenir helmet, surplus gas mask, perhaps a souvenir Luger or trench knife | The Springfield rifle (institutional); a gas mask that worked against carbon monoxide |
| CP-019 | Professional chauffeur | City chauffeurs $38 (appropriated, SRC-ECO-007); union chauffeurs $24 to $54 (SRC-ECO-001) | Illinois chauffeur's licence, keys, motorist kit, chains, moleskin suit; the employer's luxury car (84 to 145 weeks of his pay) | The car, the garage, the gasoline bill |
| CP-020 | Hotel employee | None found; Illinois department-store women $16.07, men $35.76 (SRC-PER-007); city janitress $1,440 a year | Uniform (payer unresolved), coin purse for tips, pass keys for the shift; the hotel's elevators, vacuums, linens | Any of the hotel's equipment as her own; a documented tip income |

## 3. What separates classes and occupations materially

1. **Ownership, more than the object, marks class.** Working people owned clothing, small tools and household goods. Skilled tradesmen owned their hand and measuring tools as capital (CP-010). Professionals owned instruments (CP-005). The wealthy owned services and staff (CP-001, CP-019). The most expensive equipment in nearly every profile belonged to an institution: X-ray and ECG to hospitals, transits and plane tables to employers and expeditions, microscopes to universities, the patrol wagon and signal system to the city, lifeboats to ships, elevators to hotels.
2. **The same outline at every price.** Suit, hat, watch and overcoat appear in almost every urban profile. What differed was grade: fur felt against wool felt, genuine muskrat at $198.98 against dyed rabbit at $42.50, a $5.35 nickel watch against a $39.97 gold-filled one. Art should vary condition and cloth, not silhouette.
3. **Running costs separated the rich from the comfortable.** A chauffeur at the city's $38 a week cost a household about $1,976 a year, nearly a first-year patrolman's salary (CP-001, CP-019). Buying a car was within reach of many on time; keeping a driver, a garage and a luxury car was not.
4. **In the city the car was the exception; on the farm it was normal.** 8.0% of downtown patrons arrived by car (SRC-TRN-031) and 3% of regularly employed laborers' families had one in 1924 (SRC-DOM-004), while 78.2% of North Central farm families used one in 1922-24 (SRC-CHP-001). The farm family with a Model T and kerosene lamps (CP-014) and the city family with electric light and no car (CP-009) are both typical.
5. **Credit, not cash, furnished working homes.** Radios, phonographs, washers and iceboxes came on easy payments 11 to 13% above cash (domestic dossier). A profile's household goods often carry an instalment agreement (EQ-ECO-0002) and a creditor.
6. **Paperwork was equipment.** The star (CP-008), the chauffeur's licence (CP-019), the railroad watch certificate (CP-011), the liquor prescription book and permit (CP-005), the passport and naturalization papers (CP-017) defined what people could do. Equally telling are the absences: no Illinois driver's licence, no state private detective licence, no general photo identity document.
7. **Women's wages doubled the labour cost of the same object.** Illinois women in manufacturing averaged 57.3% of men's earnings (SRC-PER-007); women bindery workers' union scale was 56.8% of men's (SRC-ECO-001). A $7.35 bracelet watch was two-fifths of a woman factory worker's week (CP-009 variation). Policewomen were the documented exception, appropriated on the patrolmen's scale (CP-008).
8. **Race worked through earnings and housing, not through different objects.** Houghteling's 1924 survey found half of Black laborers under $1,200 a year against a fifth of white laborers, and higher rent burdens for Black families (SRC-ECO-009). Housing confinement placed Black renters in older stock with gas light, stove heat and shared toilets (SRC-DOM-005). Black households that could buy good houses had the same equipment as white ones (CP-001 variation).
9. **Firearms followed occupation and geography.** Patrolmen and detectives carried revolvers and pocket automatics; farm families kept shotguns and .22s as tools; city hunters kept long guns cased and could not fire them in town; carrying concealed was prosecuted (CP-006, CP-008, CP-013, CP-014). No profile carries a handgun by default except the patrolman.
10. **The telephone was the dividing service.** Professionals and businesses could not work without one; only 19.7% of laborers' families had one in 1924 (SRC-DOM-004). Coin telephones, operators and the absence of an emergency number appear in nearly every `emergency` group.

## 4. Method notes

- Wage figures come from [historical-economics.md](../historical-economics.md) and its sources, except three added here: Kirkpatrick's 1926 USDA farm study (SRC-CHP-001), the Committee on the Costs of Medical Care's 1933 summary of 1929 physicians' incomes (SRC-CHP-002) and the NICB's 1926 clerical salaries (SRC-CHP-003). All three were read as archive.org OCR text; digits were not checked against page images.
- The Great Lakes seaman's figure ($15.06 a week, 1926) was read for this task from the OCR of Douglas, *Real Wages*, Table 57, p. 173, and is cited under the existing SRC-ECO-011 to avoid duplicating the source. It is for ocean able seamen.
- Prices are those already registered as price observations in other workstreams. Most are national mail-order prices (Ward 1927, Sears 1926 and 1928), some are 1916 to 1925 supply-house prices; the profile text gives the year when it is not 1927.
- Labour-time figures are derived and assume steady full-time work, which most workers did not have all year (historical-economics.md, section 4.3).
- The edged-weapons and occult-and-ceremonial files were published during this task and are used (pocketknives, stock and hunting knives, ice picks, souvenir trench knives; occult goods and Chicago dealers).

## 5. Recurring cast: historical context only

These links supply period context. They assign no possession to any character and change no canon in [docs/art/recurring-character-bible.md](../../../../docs/art/recurring-character-bible.md).

| Character | Profiles | Context supplied |
|---|---|---|
| RC-01 Eleanor Voss, electrical engineer | CP-010 | Hand tools and small meters personally owned; laboratory and heavy equipment held by employers. Her amateur licences are covered in the communications dossier. |
| RC-02 Jack Mercer, private investigator | CP-006, CP-007 | No state licence or star; the period kit is notebook, directories, telephone and an occasional folding camera; the newsroom's division of equipment. |
| RC-04 Isabel Reyes, draftswoman | CP-004 | Survey instruments were institutional; an individual owned drawing instruments and perhaps a pocket transit. |
| RC-05 Dr. Lillian Chen, physician | CP-005 | The economics of practice and what was hospital-owned. Barriers she might meet were not researched in any source read. |
| RC-06 Professor Edmund Hale, retired professor | CP-003, CP-016 | Institutional dependence of academic work; scholarly resources for comparative and occult study. |
| RC-11 Rory Fenwick, debunker | CP-016 | The cheap occult marketplace and investigators' test apparatus. |
| RC-03 Isaiah Brooks, pianist and bandleader | none | No musician profile was built. See gaps. |

## 6. Gaps

**Wages not found** (each weakens a profile's `economicContext`): business executives; professors and university staff; reporters; private investigators and agency operatives; archaeologists and museum scientists; Great Lakes seamen; private-family chauffeurs and taxi drivers; hotel and domestic workers and their tips; physicians in 1927 rather than 1929; Illinois farm households rather than neighbouring states.

**Practice not found:** who paid for police, railway and hotel uniforms in 1927; lake seamen's papers, quarters and season; hunting licences; veterans' discharge papers, identity tags and the 1924 adjusted compensation certificates; employee rail passes; chauffeurs' livery and housing; women's posts in policing, journalism, medicine and the university, beyond policewomen's pay.

**Unregistered items used in profiles** (21 possessions with `equipmentId: null`): jewellery; personal working library; sun helmet and tropical field dress; archaeological expedition house and light railway; museum staff housing; white clinical coat; reporters' pencils and copy paper; patrol wagon; lunch pail; seaman's papers; seamen's lodging; state hunting licence; gun club facilities; hired man's keep; rural free delivery; employee rail pass; military discharge certificate; chauffeur's livery and cap; chauffeur's lodging; travellers' cheques; hotel linens.

**Populations not covered.** No profile for musicians (relevant to RC-03), draftsmen and engineers (RC-04, RC-01), domestic servants, clergy, shopkeepers, clerical workers or children. The race and ethnicity of Pullman porters, hotel workers, chauffeurs and police were not researched; profiles do not assert them.

**Next steps.** Chicago newspaper classified advertisements for 1927 (servants', chauffeurs' and hotel wages; used cars; rooms); the University of Chicago's 1927 annual register for faculty salaries; the Lake Carriers' Association's 1927 annual report for lake wages; the Chicago Police Department's 1927 annual report for issued equipment; a musician profile built on the Chicago Federation of Musicians' and Local 208's scales.

## 7. Sources

All sources are in the registry. New in this task: SRC-CHP-001 (Kirkpatrick 1926), SRC-CHP-002 (Falk, Rorem and Ring 1933), SRC-CHP-003 (NICB 1926). Each profile's `sourceIds` lists the sources from other workstreams that it relies on, principally SRC-ECO-001, -005, -007, -009, -011 and -013, SRC-PER-007, the Ward 1926-27 and 1927 catalogues as read by each workstream, and the dossiers' repository-research sources.
