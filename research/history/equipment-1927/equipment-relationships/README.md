# Equipment relationships and dependencies, 1927

Task EQT-031 (dependency guide), batch EQB-004. Status: descriptive guide, 2026-12-04. Historical research, not approved rules or canon.

This guide describes what the relationship registry records: which 1927 objects needed, used up, carried, replaced or depended on other objects, services, institutions and knowledge. Every fact here comes from [`../registry/relationships.json`](../registry/relationships.json) and [`../registry/equipment.json`](../registry/equipment.json), which are generated from `../registry/records/*.json`. The evidence for each link is in the relationship's `sourceIds`, `basis` and `confidence`, and in the records it connects. This guide adds no new historical claims and proposes no mechanics.

Counts were made with Python over the two consolidated files on 2026-12-04, after the review fixes and merges, and recomputed after the coordinator regenerated the registry (one duplicate relationship, REL-SEC-0037, removed). The consolidated relationships file holds 418 relationships. If the registry is rebuilt, recount before quoting these figures.

## 1. What the registry holds

| Measure | Count |
|---|---:|
| Relationships | 418 |
| Linking two registry records (`to` set) | 344 |
| Pointing at something not registered (`toText` only) | 74 |
| `basis: documented` / `inferred` | 253 / 165 |
| Equipment records | 660 (8 of them merged stubs; 652 active) |
| Active records with at least one relationship | 439 |
| Active records with none | 213 |

One relationship (REL-COM-0004) has both a `to` and a `toText`. One (REL-COM-0031) starts from a merged stub, EQ-COM-0044 (ballpoint, merged into EQ-PER-0049).

Relationship confidence: `directly-documented` 209, `strongly-inferred` 123, `weakly-inferred` 73, `independently-corroborated` 11, `unverified` 1, `contradicted` 1.

Relationships defined in each workstream file (the "Relationships" column of [`../registry/registry-summary.md`](../registry/registry-summary.md)):

| Workstream file | Defined | To a record | `toText` | To another workstream's record |
|---|---:|---:|---:|---:|
| communications | 56 | 53 | 3 | 8 |
| occupational-equipment | 54 | 47 | 7 | 28 |
| security-and-investigation | 44 | 37 | 7 | 15 |
| survival-and-expedition | 37 | 29 | 8 | 5 |
| medical-and-scientific | 34 | 27 | 7 | 6 |
| transportation | 34 | 31 | 3 | 0 |
| personal-possessions | 31 | 25 | 6 | 7 |
| domestic-and-institutional | 27 | 26 | 1 | 5 |
| edged-weapons | 23 | 14 | 9 | 11 |
| firearms | 23 | 20 | 3 | 3 |
| protective-equipment | 22 | 11 | 11 | 1 |
| occult-and-ceremonial | 20 | 14 | 6 | 4 |
| clothing | 13 | 10 | 3 | 3 |
| historical-economics, character-profiles | 0 | 0 | 0 | 0 |

## 2. Relationship types

The schema allows twelve types ([`../registry/equipment.schema.json`](../registry/equipment.schema.json)). All twelve are used.

| Type | Meaning in practice | Total | To a record | `toText` |
|---|---|---:|---:|---:|
| `commonly-carried-with` | Usually found on the person or in the kit together | 63 | 59 | 4 |
| `part-of` | A component, variant or member of a larger kit or category | 62 | 56 | 6 |
| `alternative-to` | Could be used instead | 52 | 50 | 2 |
| `requires` | Does not work, or is not lawful, without the target | 44 | 36 | 8 |
| `consumable` | Used up in use and bought again | 39 | 28 | 11 |
| `compatible-with` | Works with, without needing it | 36 | 35 | 1 |
| `infrastructure` | Needs a service, network or institution | 33 | 16 | 17 |
| `optional-accessory` | Added by choice | 21 | 18 | 3 |
| `superseded-by` | Later replaced by (often a `comparative` record) | 20 | 19 | 1 |
| `knowledge` | Needs training, a reference work or know-how | 20 | 8 | 12 |
| `storage-or-transport` | Kept in, or moved by | 18 | 14 | 4 |
| `maintenance-resource` | Kept working by | 10 | 5 | 5 |

`infrastructure` and `knowledge` are the only types where `toText` is half or more of the total. The registry has records for few services, institutions and skills, so these dependencies are mostly named in words.

## 3. Main dependency chains

Each chain follows the links the registry actually holds. Relationship IDs are given so the evidence can be checked. Where a step a reader might expect is not recorded, the chain says so.

### 3.1 Camera, film, finishing and flash

- **Amateur photography.** Box camera EQ-COM-0050 and folding roll-film camera EQ-COM-0051 consume roll film EQ-COM-0055 (REL-COM-0032, -0033). Roll film requires photofinishing by dealers, EQ-COM-0058 (REL-COM-0034). Photofinishing has an optional album, EQ-COM-0059 (REL-COM-0035). The 35 mm camera EQ-COM-0054 is recorded as an alternative to the folding camera (REL-COM-0039).
- **Press photography.** The reflex press camera EQ-COM-0052 and folding press camera EQ-COM-0053 take flash powder and flash lamp EQ-COM-0056 as an optional accessory (REL-COM-0036, -0037). Flash powder is superseded by the flashbulb EQ-COM-0057, a `comparative` record (REL-COM-0038). The reporter's and press photographer's kit EQ-OCC-0008 requires the reflex camera and flash powder (REL-OCC-0014, -0047) and the telephone exchange EQ-COM-0002 as infrastructure (REL-OCC-0015). A spirit photograph EQ-CER-0008 requires the reflex camera (REL-CER-0006).
- **Home movies.** The 16 mm camera EQ-COM-0064 requires film processing at the maker's finishing station, recorded as `toText` and included in the film price (REL-COM-0040). It works with the 16 mm projector EQ-COM-0065 (REL-COM-0043), which needs household electric service EQ-DOM-0001 (REL-COM-0041) and works with the Chicago film rental library EQ-COM-0066 (REL-COM-0042).
- **Police and medical photography.** Crime-scene examination EQ-SEC-0027 requires "police scene camera and photographic supplies" and Bertillon records EQ-SEC-0026 require identification photographs; both are `toText` (REL-SEC-0033, -0034). Diagnostic X-ray EQ-MED-0011 needs hospital electrical service, a darkroom and a radiographer, also `toText` (REL-MED-0031).
- **Not in the registry.** There are no records for photographic plates, an amateur darkroom or photographic chemicals. The darkroom appears only inside the X-ray `toText`. The amateur chain in the registry runs through dealer photofinishing, not home developing.

### 3.2 Car, fuel, garage and licence questions

- **The car and what it uses.** The low-priced new car EQ-TRN-0001 is the most connected record in the registry (17 relationships). It consumes gasoline EQ-TRN-0046 and tires EQ-TRN-0039 (REL-TRN-0002, -0003). It is commonly carried with a patch kit, a spare tire and a tool kit, EQ-TRN-0041 to -0043 (REL-TRN-0005 to -0007). Its optional accessories are tire chains EQ-TRN-0040, road maps EQ-TRN-0045, a lap robe EQ-TRN-0044 and an instalment contract EQ-TRN-0006 (REL-TRN-0004, -0012, -0032, -0009).
- **Storage, service and infrastructure.** It is stored in rented garage space EQ-TRN-0047 (REL-TRN-0010) and serviced with shop testing equipment EQ-TRN-0048 (REL-TRN-0030). Filling stations, paved streets and Loop parking limits are recorded as `toText` infrastructure (REL-TRN-0011).
- **Paper.** The car requires Illinois registration and plates, EQ-TRN-0050 (REL-TRN-0008). Used cars EQ-TRN-0007 and drive-yourself rental EQ-TRN-0008 are alternatives (REL-TRN-0016, -0015).
- **Gasoline elsewhere.** The gasoline camp stove EQ-EXP-0030 and pressure lantern EQ-EXP-0039 also consume EQ-TRN-0046 (REL-EXP-0014, -0015). The auto tent EQ-EXP-0004 and auto bed EQ-EXP-0013 require the car (REL-EXP-0010, -0011).
- **Licences.** No relationship links EQ-TRN-0001 to any driver's licence. The licence records link only to each other and to hired driving:
  - the taxicab EQ-TRN-0009 and the chauffeur-driven car EQ-TRN-0010 require the Chicago licence for drivers of vehicles for hire, EQ-TRN-0052 (REL-TRN-0013, -0014);
  - the Illinois chauffeur's licence EQ-OCC-0043 requires the chauffeur-driven car and is an alternative to EQ-TRN-0052 (REL-OCC-0043, -0054);
  - the Chicago operator's licence of the 1899 ordinance, EQ-COM-0072, whose scope is unestablished, is superseded by the state driver's licence EQ-TRN-0051 (a `comparative`, `anachronistic` record), and is an alternative to EQ-TRN-0052 and carried with EQ-OCC-0043 (REL-COM-0055, -0056, -0054). All three are `weakly-inferred`;
  - EQ-TRN-0051 is an alternative to EQ-TRN-0052 (REL-TRN-0029).

  Whether a private driver needed a city licence in 1927 is open (unresolved question UQ-003). The registry's links reflect that: they connect licences to paid driving, not to owning a car.

### 3.3 Firearm, ammunition commerce and law

- **Ammunition.** The police-service .38 revolver EQ-ARM-0002 consumes the ammunition category EQ-ARM-0035 (REL-ARM-0001). The pump shotgun EQ-ARM-0024 consumes shotgun shells EQ-ARM-0036, and the .22 rifle EQ-ARM-0015 consumes .22 cartridges EQ-ARM-0037 (REL-ARM-0002, -0003). Ammunition depends on railway express and freight as `toText` infrastructure, because it could not go by parcel post (REL-ARM-0017). The record's legal note gives Chicago seller licensing and a household storage limit (1905 code) and no federal ammunition control in 1927.
- **Law.** The handgun category EQ-ARM-0001 (classified `restricted`) has two `toText` links: knowledge of Illinois carrying law and the occupational exemptions of the 1925 act (REL-ARM-0015), and the police purchase-permit office and licensed dealer of the 1914 Chicago ordinance (REL-ARM-0016). The ordinance's continuity into 1927 is unverified in the record (UQ-001).
- **The repealed carry licence.** EQ-SEC-0037, the Illinois concealed-carry licence of the 1919 act, requires EQ-ARM-0001 (REL-SEC-0032) and is an optional accessory of the private investigator's kit EQ-OCC-0007 (REL-SEC-0025, `weakly-inferred`). EQ-SEC-0037 is the registry's only `contradicted` equipment record: the 1925 act repealed the 1919 act, and whether any permit existed in 1927 is contested.
- **Who carries.** The patrolman's kit EQ-OCC-0001 is carried with the revolver (REL-OCC-0004). The revolver is carried with the police star EQ-SEC-0035, handcuffs EQ-SEC-0022 and the whistle EQ-OCC-0005 (REL-ARM-0018, -0022, -0023). Small-bank defensive fittings EQ-SEC-0013 require handguns (REL-SEC-0031).
- **The submachine gun.** EQ-ARM-0028 is part of the category "automatic weapons in Chicago, 1926–1927", EQ-ARM-0029 (REL-ARM-0012). It is superseded by the later model EQ-ARM-0042 (REL-ARM-0013). The shortened shotgun EQ-ARM-0026 is an alternative to it (REL-ARM-0014).

### 3.4 Radio, batteries, mains and licences

- **The receiver.** The storage-battery receiver EQ-COM-0020 requires the storage A battery and hydrometer EQ-COM-0022 (REL-COM-0011) and consumes B and C batteries EQ-COM-0023 (REL-COM-0012). It has a loud speaker or head phones EQ-COM-0025 as an optional accessory (REL-COM-0015). It needs the call book and station log EQ-COM-0028 (knowledge, REL-COM-0016) and Chicago broadcasting stations EQ-COM-0029 (infrastructure, REL-COM-0017). The dry-cell receiver EQ-COM-0021 is an alternative (REL-COM-0018). A battery meter and set tester EQ-MED-0054 works with it (REL-MED-0028). Parlor furnishing EQ-DOM-0029 is commonly found with it (REL-DOM-0026).
- **Mains.** The B-battery eliminator and A power unit EQ-COM-0024 is an alternative to the batteries (REL-COM-0013) and needs household electric service EQ-DOM-0001 (REL-COM-0014). The all-electric AC receiver EQ-COM-0026 has no relationships.
- **Batteries as a shared consumable.** EQ-COM-0023 also feeds the magneto farm telephone EQ-COM-0007 (REL-COM-0007) and the carbon hearing aid EQ-MED-0033 (REL-MED-0020). It is linked in both directions to flashlight cells EQ-EXP-0038 (REL-COM-0053, REL-EXP-0037).
- **Licences.** No licence relationship attaches to the broadcast receiver. Licensing in the registry belongs to transmitting: the amateur station EQ-COM-0030 requires the station and operator licence EQ-COM-0031 (REL-COM-0019), Morse code and radio theory for the examination (`toText`, REL-COM-0020) and the government station list EQ-COM-0032 (REL-COM-0021). Naturalization papers EQ-COM-0071 are linked to the licence as knowledge (REL-COM-0052); the licence record notes that the station licence was barred to aliens.

### 3.5 Household electric service

EQ-DOM-0001 has 8 relationships, all incoming. The refrigerator EQ-DOM-0016, washing machine EQ-DOM-0019, vacuum cleaner EQ-DOM-0022 and iron EQ-DOM-0021 need it as infrastructure (REL-DOM-0001, -0011, -0013, -0014), as do the radio power unit and the 16 mm projector (above). House wiring EQ-DOM-0004 is part of it (REL-DOM-0015). Kerosene lamps EQ-DOM-0003 are its alternative (REL-DOM-0023). Three other electrical dependencies are recorded as `toText` rather than linked to EQ-DOM-0001: the violet-ray device EQ-MED-0034 ("household electric service, 105-120 V or 32 V farm plant", REL-MED-0021), the X-ray room and the miner's lamp-house.

### 3.6 Kits and credentials

Several records are kits that gather others:

- **Patrolman** EQ-OCC-0001 (9 relationships): the star EQ-SEC-0035, the club EQ-OCC-0004 and handcuffs EQ-SEC-0022 are part of it; the revolver, police uniforms EQ-CLO-0018, the raincoat EQ-CLO-0017 and police protective equipment EQ-PRO-0033 are carried with it; the police signal box EQ-OCC-0002 is its infrastructure (REL-OCC-0001 to -0008, REL-SEC-0040). The signal box is maintained by the city's Department of Gas and Electricity (`toText`, REL-OCC-0010) and is part of the street-box network EQ-COM-0015 (REL-OCC-0049), which is superseded by police radio EQ-COM-0034 (REL-COM-0022).
- **Physician** EQ-MED-0001 (8): the bag is carried with a sterilizer, stethoscope, syringe and thermometer (REL-MED-0001 to -0004), is part of the physician's occupational kit EQ-OCC-0009 (REL-MED-0033), and is carried with the liquor prescription permit and book EQ-SEC-0043 (REL-SEC-0035).
- **Private investigator** EQ-OCC-0007 (5): the folding camera and fingerprint inking outfit are carried with it, and agency credentials EQ-SEC-0036 are part of it (REL-OCC-0012, -0013, -0053, REL-SEC-0024).
- **Tradesman** EQ-OCC-0018 (5): machinist's, carpenter's, mason's and mechanic's tools are part of it, stored in the tool chest EQ-OCC-0021 (REL-OCC-0024, -0025, -0027 to -0029).

## 4. Infrastructure still recorded as `toText`

Seventeen `infrastructure` relationships name something that is not a registry record:

| Relationship | From | Depends on |
|---|---|---|
| REL-ARM-0016 | EQ-ARM-0001 handguns | Police purchase-permit office and licensed dealer (1914 ordinance) |
| REL-ARM-0017 | EQ-ARM-0035 ammunition | Railway express and freight (no parcel post) |
| REL-CLO-0008 | EQ-CLO-0005 detachable collar | Commercial laundry starching and finishing |
| REL-COM-0051 | EQ-COM-0072 Chicago operator's licence | Motor vehicle and street system |
| REL-EXP-0033 | EQ-EXP-0060 trip ration lists | Pack animals, camel caravans, vessels or motor transport |
| REL-EXP-0034 | EQ-EXP-0054 life preserver | Federal steamboat inspection and stamping |
| REL-MED-0015 | EQ-MED-0025 ambulance service | Manual telephone exchange and operator |
| REL-MED-0021 | EQ-MED-0034 violet ray | Household electric service (105–120 V, or 32 V farm plant) |
| REL-MED-0031 | EQ-MED-0011 diagnostic X-ray | Hospital electrical service, darkroom, radiographer |
| REL-OCC-0039 | EQ-OCC-0039 miner's electric cap lamp | Mine lamp-house charging racks |
| REL-PRO-0007 | EQ-PRO-0022 oxygen breathing apparatus | State or company mine rescue station, team and oxygen |
| REL-PRO-0022 | EQ-PRO-0024 air-supplied hood | Compressed-air supply line |
| REL-SEC-0045 | EQ-SEC-0008 safes | Railroad freight delivery from Cincinnati |
| REL-SEC-0046 | EQ-SEC-0017 central-station alarm | Leased telegraph or telephone circuits |
| REL-SEC-0047 | EQ-SEC-0025 fingerprint cards and files | Mail exchange with the federal Division of Identification |
| REL-TRN-0011 | EQ-TRN-0001 low-priced car | Filling stations, paved streets, Loop parking limits |
| REL-TRN-0034 | EQ-TRN-0038 checked baggage | Station baggage rooms, porters, baggage cars |

Service dependencies of the same kind also appear under other types: maintenance by the Department of Gas and Electricity (REL-OCC-0010, -0040), furriers' storage and repair (REL-CLO-0007), watch repair (REL-PER-0024), the optical trade (REL-PER-0025), hot-water supply (REL-DOM-0016), film processing (REL-COM-0040) and a surveying field crew (REL-MED-0024).

Some `toText` targets name something that now has a record. Household electric service is EQ-DOM-0001 (REL-MED-0021). Manual telephone service is EQ-COM-0003 (REL-MED-0015). All 74 `toText` relationships fall into two groups, as the priority 2 review recorded (EQT-041 §6.1):

- infrastructure and knowledge dependencies;
- objects with no record anywhere yet, such as the fencing mask, the Knights Templar and Boy Scout uniforms, butcher's trade tools, sheaths and scabbards, kerosene fuel, the expedition short-wave set, luminous bands, a tarot key, loose tea, policy-lottery numbers, nurses' uniforms and the oxy-acetylene outfit.

The `knowledge` type has 12 `toText` targets: carrying law, Morse code, fencing instruction, roped climbing, map reading and declination, microscopy training, departmental rules and court procedure, latent-print training, mine rescue training, car driving and city streets, a tarot key, and policy-lottery numbers for a dream book.

## 5. Records with the most relationships

Degree counts every relationship in which the record is the `from` or the `to`.

| Record | Name | Total | Out | In |
|---|---|---:|---:|---:|
| EQ-TRN-0001 | Low-priced new automobile | 17 | 11 | 6 |
| EQ-ARM-0002 | Police-service .38 double-action revolver | 9 | 5 | 4 |
| EQ-COM-0020 | Battery-powered broadcast receiver (storage-battery set) | 9 | 5 | 4 |
| EQ-OCC-0001 | Chicago patrolman's working kit | 9 | 6 | 3 |
| EQ-DOM-0001 | Household electric lighting service | 8 | 0 | 8 |
| EQ-MED-0001 | Physician's emergency bag | 8 | 5 | 3 |
| EQ-EXP-0001 | Camp and tourist tents | 7 | 0 | 7 |
| EQ-COM-0023 | Radio B and C batteries; bell and telephone dry cells | 6 | 1 | 5 |
| EQ-TRN-0052 | Chicago licence for drivers of vehicles for hire | 5 | 0 | 5 |
| EQ-OCC-0040 | Street fire alarm telegraph box | 5 | 4 | 1 |
| EQ-OCC-0007 | Private investigator's working kit | 5 | 3 | 2 |
| EQ-OCC-0018 | Tradesman's personally owned tool kit | 5 | 1 | 4 |
| EQ-SEC-0001 | Door locks and lock sets | 5 | 1 | 4 |

Eleven further records have 4, among them the police star EQ-SEC-0035. Among active records the distribution is: 0 relationships, 213; 1, 256; 2, 114; 3, 45; 4, 11; 5, 5; 6 or more, 8.

**Pairs recorded more than once.** Twelve pairs of records are linked by more than one relationship, usually one from each workstream file, such as the rosary pair (EQ-CER-0022 and EQ-PER-0048), the dry-cell pair (EQ-COM-0023 and EQ-EXP-0038) and the physician's bag and kit (EQ-MED-0001 and EQ-OCC-0009). No exact duplicates remain: REL-SEC-0037, which repeated REL-OCC-0001, was removed, and the validator now warns on repeated relationships (W015).

## 6. Links between workstreams

Of the 344 links between records, 247 stay within one workstream and 97 cross workstreams. Pairs, counting both directions:

| Workstream pair | Links |
|---|---:|
| communications – occupational-equipment | 8 |
| occupational-equipment – security-and-investigation | 7 |
| occult-and-ceremonial – personal-possessions | 6 |
| communications – domestic-and-institutional | 6 |
| edged-weapons – personal-possessions | 6 |
| firearms – security-and-investigation | 5 |
| clothing – occupational-equipment | 5 |
| survival-and-expedition – transportation | 4 |
| medical-and-scientific – occupational-equipment | 4 |
| communications – personal-possessions | 3 |
| medical-and-scientific – personal-possessions | 3 |
| occupational-equipment – protective-equipment | 3 |
| personal-possessions – security-and-investigation | 3 |
| 13 pairs with 2 links each | 26 |
| 8 pairs with 1 link each | 8 |
| **Total** | **97** |

The pairs with 2 links: firearms–occupational, clothing–security, communications–survival, communications–transportation, domestic–occupational, edged–firearms, edged–occult, communications–medical, occupational–personal, occupational–survival, occupational–transportation, security–transportation, medical–security. The pairs with 1: communications–occult, clothing–personal, clothing–protective, edged–occupational, domestic–edged, edged–survival, firearms–protective, protective–security.

Cross-workstream links per workstream (each link counted for both ends): occupational-equipment 38, communications 24, personal-possessions 24, security-and-investigation 22, edged-weapons 13, medical-and-scientific 11, firearms 10, transportation 10, occult-and-ceremonial 9, clothing 9, domestic-and-institutional 9, survival-and-expedition 9, protective-equipment 6.

The transportation file defines no link to another workstream's record; its 10 cross-workstream links are all defined by other files. Many cross-workstream links were converted from `toText` during the review fix passes (EQT-040 Resolution, "Cross-workstream links"; EQT-041 §6.1).

## 7. Records with no relationships

213 of the 652 active records (33%) have no relationship. Seven merged stubs also have none, as expected.

| Workstream | Isolated | Active records | Share |
|---|---:|---:|---:|
| clothing | 31 | 49 | 63% |
| personal-possessions | 20 | 56 | 36% |
| protective-equipment | 20 | 44 | 45% |
| domestic-and-institutional | 19 | 46 | 41% |
| survival-and-expedition | 19 | 60 | 32% |
| edged-weapons | 17 | 38 | 45% |
| medical-and-scientific | 16 | 55 | 29% |
| occult-and-ceremonial | 15 | 40 | 38% |
| communications | 14 | 71 | 20% |
| firearms | 13 | 42 | 31% |
| security-and-investigation | 12 | 54 | 22% |
| transportation | 10 | 52 | 19% |
| occupational-equipment | 5 | 43 | 12% |
| historical-economics | 2 | 2 | 100% |

By kind: 141 `type`, 43 `category`, 29 `item`. By temporal class: 183 `primary`, 27 `supporting`, 3 `comparative`. Isolation says nothing about evidence quality: 99 of them are `directly-documented`.

Some isolated records sit at the centre of the dossiers' findings:

- the transit modes behind the transportation dossier's central finding: street car EQ-TRN-0022, the L EQ-TRN-0023, interurban EQ-TRN-0024, motor coach EQ-TRN-0025, suburban train EQ-TRN-0026;
- the mail-order catalogue EQ-ECO-0001 and the instalment agreement EQ-ECO-0002 (the separate car instalment contract EQ-TRN-0006 is linked);
- the medium-priced and luxury cars EQ-TRN-0004 and -0005;
- the all-electric AC radio EQ-COM-0026;
- clothing maintenance EQ-CLO-0048 and secondhand clothing EQ-CLO-0046;
- the check writer EQ-SEC-0038, survivor of a merge;
- employer-furnished working clothing in poisonous trades EQ-PRO-0030.

Isolated record IDs, by workstream (prefix `EQ-` omitted):

- **clothing:** CLO-0002, 0003, 0006, 0007, 0008, 0010, 0011, 0013, 0014, 0015, 0019, 0020, 0021, 0022, 0023, 0025, 0027, 0028, 0029, 0031, 0032, 0035, 0036, 0037, 0042, 0043, 0044, 0046, 0048, 0049, 0052
- **communications:** COM-0005, 0006, 0008, 0012, 0013, 0026, 0027, 0033, 0035, 0046, 0048, 0049, 0069, 0073
- **domestic-and-institutional:** DOM-0002, 0010, 0012, 0023, 0025, 0026, 0027, 0028, 0030, 0031, 0033, 0037, 0040, 0041, 0042, 0043, 0044, 0045, 0046
- **edged-weapons:** EDG-0001, 0003, 0004, 0007, 0008, 0009, 0010, 0014, 0016, 0021, 0022, 0023, 0025, 0026, 0029, 0030, 0035
- **firearms:** ARM-0008, 0011, 0012, 0014, 0016, 0017, 0018, 0022, 0025, 0030, 0033, 0034, 0041
- **historical-economics:** ECO-0001, 0002
- **medical-and-scientific:** MED-0002, 0010, 0012, 0013, 0019, 0020, 0030, 0031, 0035, 0036, 0039, 0040, 0041, 0044, 0047, 0055
- **occult-and-ceremonial:** CER-0001, 0004, 0010, 0017, 0018, 0019, 0027, 0028, 0029, 0030, 0033, 0034, 0036, 0038, 0039
- **occupational-equipment:** OCC-0027, 0029, 0033, 0037, 0042
- **personal-possessions:** PER-0006, 0010, 0012, 0014, 0015, 0019, 0021, 0026, 0032, 0034, 0036, 0037, 0039, 0040, 0052, 0053, 0054, 0055, 0056, 0057
- **protective-equipment:** PRO-0004, 0005, 0006, 0008, 0012, 0013, 0023, 0025, 0027, 0028, 0029, 0030, 0031, 0037, 0038, 0039, 0041, 0042, 0043, 0044
- **security-and-investigation:** SEC-0015, 0023, 0033, 0038, 0040, 0041, 0045, 0048, 0049, 0050, 0052, 0053
- **survival-and-expedition:** EXP-0015, 0017, 0018, 0019, 0020, 0023, 0024, 0028, 0029, 0032, 0043, 0044, 0045, 0049, 0051, 0053, 0055, 0057, 0059
- **transportation:** TRN-0004, 0005, 0021, 0022, 0023, 0024, 0025, 0026, 0036, 0037

Merged stubs with no relationships: EQ-CLO-0038, -0039, -0041, EQ-COM-0070, EQ-OCC-0003, -0028, EQ-PER-0017.

## 8. How to use this guide

**What it is.** A map of recorded links, not a complete account of what 1927 objects depended on. A missing link means nobody has recorded one yet. It does not mean that no dependency existed. Read the relationship's `basis` and `confidence` before relying on it: 165 of the 418 are `inferred`, and 73 are `weakly-inferred`.

**For designers and writers.**

- Start from the object a character wants and follow `requires`, `consumable`, `infrastructure`, `knowledge` and `maintenance-resource` links outward. They show what else the object pulled in: a supplier, a service, a licence office, a skill, a repair trade.
- Many chains end in an institution or a service, not in another object: the telephone operator, the express office, the mine rescue station, the identification bureau in Washington, the city electrical department. The game design report draws on this pattern (section 3.1, "institutional access", in [`../game-design-implications/README.md`](../game-design-implications/README.md)). How, or whether, play represents it is an owner decision (OD-GDI-01 and -03). This guide decides nothing.
- `superseded-by` links usually point at `comparative` records. They mark the edge of 1927: flashbulbs, police radio, the state driver's licence, the photocopier, the 1928 submachine-gun model. Check them against [`../anachronism-register.md`](../anachronism-register.md).
- Licence and law links (sections 3.2 to 3.4) carry the registry's open legal questions with them: UQ-001 (the 1914 ordinance in 1927), UQ-002 (carry permits after 1925) and UQ-003 (private drivers). Do not build an adventure that depends on an answer the registry does not have.

**For artists and art reviewers.**

- `commonly-carried-with` and `part-of` show what belongs in the same picture. A patrolman (EQ-OCC-0001) comes with star, club, revolver, uniform, raincoat and signal box. A physician's bag (EQ-MED-0001) comes with stethoscope, thermometer and syringe. A low-priced car (EQ-TRN-0001) comes with spare tire, tool kit and plates.
- `infrastructure` links show the setting an object needs: the gas pump and paved street, the baggage room, the pay telephone line.
- `alternative-to` and `superseded-by` links give the period form to draw instead of a later one.
- Record titles carry real maker and model names for researchers. Artwork follows `docs/website/original-artwork-policy.md` (ART-ORIG-015 and -016) and the descriptions in [`../visual-reference-briefs/`](../visual-reference-briefs/README.md).

**For researchers.** The isolated records in section 7 and the `toText` targets in section 4 are where linking work remains. Add or change relationships in `../registry/records/<workstream>.json`, never in the generated files, then rebuild and validate (methodology §13).
