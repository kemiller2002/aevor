# Equipment relationships and dependencies, 1927

Task EQT-031 (dependency guide), batch EQB-004; refreshed after batch EQB-006 and review EQT-056 (finding R3-01), and again after batch EQB-007 and review EQT-067. Status: descriptive guide, 2026-12-04; counts and examples refreshed 2026-12-05. Historical research, not approved rules or canon.

This guide describes what the relationship registry records: which 1927 objects needed, used up, carried, replaced or depended on other objects, services, institutions and knowledge. Every fact here comes from [`../registry/relationships.json`](../registry/relationships.json) and [`../registry/equipment.json`](../registry/equipment.json), which are generated from `../registry/records/*.json`. The evidence for each link is in the relationship's `sourceIds`, `basis` and `confidence`, and in the records it connects. This guide adds no new historical claims and proposes no mechanics.

Counts were recomputed with Python over `../registry/records/*.json` at commit `bc027fa` (2026-12-05), after the EQT-066 integration of batch EQB-007, the EQT-067 review fixes and the coordinator's follow-up; `build --check` confirms that the consolidated files match the record files. The registry holds 764 relationships. EQB-007 added 333 of them (323 between two records, 10 to text) and changed the endpoints or type of 27 existing ones, mostly text targets repointed at new records and links moved to the survivors of merges. Earlier versions of this guide counted 418 relationships and 660 records (first version) and 431 relationships and 677 records (after EQB-006). If the registry is rebuilt, recount before quoting these figures.

**Added after this count:** REL-ARM-0051 links tear-gas devices (EQ-ARM-0061) to the police squad car (EQ-TRN-0054), `documented` from the mayor's message of 3 November 1926. It brings the total to 765 relationships (707 between records, 429 `documented`) and the isolated active records to 166. The tables below are as counted at `bc027fa` and do not include it.

**After batch EQB-008 (integration EQT-086, 2026-12-06):** EQB-008 added 48 relationships (47 proposed by the research folders, plus REL-DOM-0062 linking the chain lunchroom, EQ-DOM-0067, to the restaurant record EQ-DOM-0061 as `alternative-to`). With eleven relationships added between `bc027fa` and the EQB-008 baseline, the registry now holds 824 relationships: 760 between two records and 64 to text only; 464 `documented` and 360 `inferred`; confidence `directly-documented` 378, `strongly-inferred` 273, `weakly-inferred` 157, `independently-corroborated` 14, `unverified` 1, `contradicted` 1. There are 979 equipment records (960 active, 19 merged stubs); 795 active records have at least one relationship and 165 have none. The tables and examples below are still as counted at `bc027fa`; EQB-008's links are described in [`../reviews/EQT-086-integration.md`](../reviews/EQT-086-integration.md).

**After review fixes (EQT-088, 2026-12-06):** resolving review EQT-087 deleted ten relationships and added two, so the registry holds 816: 753 between two records and 63 to text only; 461 `documented` and 355 `inferred`. Deleted: six reciprocal duplicates (REL-COM-0059, -0061, REL-OCC-0055, REL-MED-0034, REL-EXP-0037, -0071), REL-CER-0029 (it repeated REL-EDG-0015, the Templar sword as part of the uniform), REL-SEC-0058 and -0069 (inferred `alternative-to` links that added nothing) and REL-COM-0031 (it started from a merged stub). Added: REL-EXP-0086 (vacuum bottle part of the lunch kit) and REL-TRN-0073 (steamer staterooms part of the lake steamer). Thirteen `maintenance-resource` and `storage-or-transport` links had their direction reversed so that the thing kept working, stored or moved is the `from` record (REL-ARM-0037 to -0039, -0041, -0042, -0044; REL-EDG-0028 to -0031, -0034; REL-SEC-0022), REL-SEC-0062 now runs from the prescription whiskey to the druggist's permit it `requires`, and four types changed: REL-CER-0016 to `commonly-carried-with`, REL-EDG-0021 to `part-of`, REL-SEC-0008 to `optional-accessory`, and REL-CLO-0007 now points at EQ-CLO-0082. Active records with no relationship: 165 of 961. The tables below are not recounted ([reviews/EQT-087-A-review.md](../reviews/EQT-087-A-review.md) and the B and C reports, "Resolution").

## 1. What the registry holds

| Measure | Count |
|---|---:|
| Relationships | 764 |
| Linking two registry records (`to` set) | 706 |
| Pointing at something not registered (`toText` only) | 58 |
| `basis: documented` / `inferred` | 428 / 336 |
| Equipment records | 940 (19 of them merged stubs; 921 active) |
| Active records with at least one relationship | 754 |
| Active records with none | 167 |

One relationship (REL-COM-0004) has both a `to` and a `toText`. None starts from a merged stub: EQT-088 deleted REL-COM-0031, which started from EQ-COM-0044 (ballpoint, merged into EQ-PER-0049), because the survivor is already linked to the fountain pen by REL-PER-0016. No relationship points at a merged stub: EQT-066 moved the links of the eleven EQB-007 duplicates to their survivors, and EQT-067 removed REL-COM-0090, which linked a merged record to its own survivor.

Relationship confidence: `directly-documented` 346, `strongly-inferred` 252, `weakly-inferred` 152, `independently-corroborated` 12, `unverified` 1, `contradicted` 1.

Relationships defined in each workstream file (the "Relationships" column of [`../registry/registry-summary.md`](../registry/registry-summary.md)):

| Workstream file | Defined | To a record | `toText` | To another workstream's record |
|---|---:|---:|---:|---:|
| communications | 92 | 85 | 7 | 13 |
| survival-and-expedition | 85 | 78 | 7 | 14 |
| occupational-equipment | 84 | 78 | 6 | 53 |
| medical-and-scientific | 67 | 60 | 7 | 14 |
| security-and-investigation | 66 | 61 | 5 | 24 |
| transportation | 64 | 59 | 5 | 4 |
| personal-possessions | 52 | 49 | 3 | 18 |
| firearms | 50 | 48 | 2 | 7 |
| domestic-and-institutional | 48 | 48 | 0 | 9 |
| clothing | 43 | 41 | 2 | 16 |
| edged-weapons | 43 | 40 | 3 | 16 |
| protective-equipment | 36 | 29 | 7 | 7 |
| occult-and-ceremonial | 34 | 30 | 4 | 5 |
| historical-economics, character-profiles | 0 | 0 | 0 | 0 |

The workstream agents of EQB-007 wrote most of the 333 new relationships while linking their new records and the records left isolated by earlier batches. EQT-066 added five while sorting out duplicates (REL-CLO-0043, REL-DOM-0048, REL-OCC-0084 to -0086), and EQT-067 added four (REL-ARM-0050, REL-EDG-0043, REL-EXP-0084, -0085). Nine relationships sit in a file other than their starting record's. REL-OCC-0001 starts from EQ-SEC-0035, to which it was repointed after an earlier merge. REL-OCC-0058, -0060, -0061, -0072, -0077 and -0079, and REL-EXP-0066 and -0067, were moved to the survivors of EQT-066 merges, which sit in personal-possessions, communications and transportation.

## 2. Relationship types

The schema allows twelve types ([`../registry/equipment.schema.json`](../registry/equipment.schema.json)). All twelve are used.

| Type | Meaning in practice | Total | To a record | `toText` |
|---|---|---:|---:|---:|
| `commonly-carried-with` | Usually found on the person or in the kit together | 150 | 149 | 1 |
| `alternative-to` | Could be used instead | 127 | 125 | 2 |
| `part-of` | A component, variant or member of a larger kit or category | 101 | 100 | 1 |
| `compatible-with` | Works with, without needing it | 80 | 80 | 0 |
| `requires` | Does not work, or is not lawful, without the target | 78 | 71 | 7 |
| `consumable` | Used up in use and bought again | 51 | 43 | 8 |
| `infrastructure` | Needs a service, network or institution | 41 | 27 | 14 |
| `storage-or-transport` | Kept in, or moved by | 33 | 30 | 3 |
| `knowledge` | Needs training, a reference work or know-how | 32 | 18 | 14 |
| `optional-accessory` | Added by choice | 27 | 26 | 1 |
| `maintenance-resource` | Kept working by | 22 | 16 | 6 |
| `superseded-by` | Later replaced by (often a `comparative` record) | 22 | 21 | 1 |

EQB-007 added 85 `commonly-carried-with`, 74 `alternative-to`, 40 `part-of`, 38 `compatible-with`, 32 `requires`, 13 `storage-or-transport`, 12 `maintenance-resource`, 12 `knowledge`, 11 `consumable`, 8 `infrastructure`, 6 `optional-accessory` and 2 `superseded-by`. `knowledge`, `infrastructure` and `maintenance-resource` still have the largest shares of `toText` (14 of 32, 14 of 41 and 6 of 22), because the registry has few records for services, institutions and skills. EQB-007 added some, and links now point at them: filling stations EQ-TRN-0057, freight and express EQ-TRN-0078, the Illinois mine rescue stations EQ-PRO-0061, clothing maintenance and commercial laundry EQ-CLO-0048, and the range boiler EQ-DOM-0057.

## 3. Main dependency chains

Each chain follows the links the registry actually holds. Relationship IDs are given so the evidence can be checked. Where a step a reader might expect is not recorded, the chain says so.

### 3.1 Camera, film, finishing and flash

- **Amateur photography.** Box camera EQ-COM-0050 and folding roll-film camera EQ-COM-0051 consume roll film EQ-COM-0055 (REL-COM-0032, -0033). Roll film requires photofinishing by dealers, EQ-COM-0058 (REL-COM-0034). Photofinishing has an optional album, EQ-COM-0059 (REL-COM-0035). The 35 mm camera EQ-COM-0054 is recorded as an alternative to the folding camera (REL-COM-0039).
- **Press photography.** The reflex press camera EQ-COM-0052 and folding press camera EQ-COM-0053 take flash powder and flash lamp EQ-COM-0056 as an optional accessory (REL-COM-0036, -0037). Flash powder is superseded by the flashbulb EQ-COM-0057, a `comparative` record (REL-COM-0038). The reporter's and press photographer's kit EQ-OCC-0008 requires the reflex camera and flash powder (REL-OCC-0014, -0047) and the telephone exchange EQ-COM-0002 as infrastructure (REL-OCC-0015). A spirit photograph EQ-CER-0008 requires the reflex camera (REL-CER-0006).
- **Home movies.** The 16 mm camera EQ-COM-0064 requires film processing at the maker's finishing station, recorded as `toText` and included in the film price (REL-COM-0040). It works with the 16 mm projector EQ-COM-0065 (REL-COM-0043), which needs household electric service EQ-DOM-0001 (REL-COM-0041) and works with the Chicago film rental library EQ-COM-0066 (REL-COM-0042).
- **Police and medical photography.** Crime-scene examination EQ-SEC-0027 requires "police scene camera and photographic supplies", still `toText` (REL-SEC-0033). Bertillon records EQ-SEC-0026 now require the rogues' gallery and identification photographs EQ-SEC-0061, an EQB-007 record, and the two are linked in both directions (REL-SEC-0034, -0054). Spirit-photography test controls EQ-CER-0054 are linked to the spirit photograph as knowledge (REL-CER-0033). Diagnostic X-ray EQ-MED-0011 needs hospital electrical service, a darkroom and a radiographer, also `toText` (REL-MED-0031).
- **Home developing (EQB-007).** Home developing and printing with a film tank, EQ-COM-0096, is an alternative to dealer photofinishing (REL-COM-0072) and requires roll film (REL-COM-0073, `weakly-inferred`). Lantern slides EQ-COM-0097 require a projection lantern and screen, named only in words (REL-COM-0074). There are still no records for photographic plates or a darkroom as a room.

### 3.2 Car, fuel, garage and licence questions

- **The car and what it uses.** The low-priced new car EQ-TRN-0001 is the most connected record in the registry (20 relationships). It consumes gasoline EQ-TRN-0046 and tires EQ-TRN-0039 (REL-TRN-0002, -0003). It is commonly carried with a patch kit, a spare tire and a tool kit, EQ-TRN-0041 to -0043 (REL-TRN-0005 to -0007). Its optional accessories are tire chains EQ-TRN-0040, road maps EQ-TRN-0045, a lap robe EQ-TRN-0044, an instalment contract EQ-TRN-0006 and, from EQB-007, a horn EQ-TRN-0064 (REL-TRN-0004, -0012, -0032, -0009, -0052). Most of the other EQB-007 motoring accessories (bumpers, windshield cleaners, spotlights, seat covers, clocks, shock absorbers, visors) have no relationship yet (section 7).
- **Storage, service and infrastructure.** It is stored in rented garage space EQ-TRN-0047 (REL-TRN-0010) and serviced with shop testing equipment EQ-TRN-0048 (REL-TRN-0030). Filling stations, paved streets and Loop parking limits are recorded as `toText` infrastructure (REL-TRN-0011), although gasoline EQ-TRN-0046 now needs the filling-station record EQ-TRN-0057 (REL-TRN-0039). A public garage keeps the register of cars it stores, EQ-SEC-0059, which requires the state plates and is part of rented garage space (REL-SEC-0050, -0051).
- **Paper.** The car requires Illinois registration and plates, EQ-TRN-0050 (REL-TRN-0008). Used cars EQ-TRN-0007, drive-yourself rental EQ-TRN-0008, the medium-priced car EQ-TRN-0004 and the suburban commuter train EQ-TRN-0026 are alternatives (REL-TRN-0016, -0015, -0054, -0060). The transit modes are now linked to each other: the L and the motor coach are alternatives to the street car, and the street car transfer is part of it (REL-TRN-0057, -0058, -0042).
- **Gasoline elsewhere.** The gasoline camp stove EQ-EXP-0030 and pressure lantern EQ-EXP-0039 also consume EQ-TRN-0046 (REL-EXP-0014, -0015). The auto tent EQ-EXP-0004 and auto bed EQ-EXP-0013 require the car (REL-EXP-0010, -0011).
- **Licences.** No relationship links EQ-TRN-0001 to any driver's licence. The licence records link only to each other and to hired driving:
  - the taxicab EQ-TRN-0009 and the chauffeur-driven car EQ-TRN-0010 require the Chicago licence for drivers of vehicles for hire, EQ-TRN-0052 (REL-TRN-0013, -0014);
  - the Illinois chauffeur's licence EQ-OCC-0043 requires the chauffeur-driven car and is commonly carried with EQ-TRN-0052 (REL-OCC-0043, -0054); the chauffeur's uniform EQ-CLO-0055 (EQB-007, `weakly-inferred`) is carried with the state licence and is part of the chauffeur-driven car (REL-CLO-0018, -0019);
  - the Chicago operator's licence of the 1899 ordinance, EQ-COM-0072, whose scope is unestablished, is superseded by the state driver's licence EQ-TRN-0051 (a `comparative`, `anachronistic` record), and is an alternative to EQ-TRN-0052 and carried with EQ-OCC-0043 (REL-COM-0055, -0056, -0054). All three are `weakly-inferred`;
  - EQ-TRN-0051 is an alternative to EQ-TRN-0052 (REL-TRN-0029).

  The registry now answers the private-driver question as far as the evidence allows. EQB-006 found no city licence for private drivers in the 1922 code sections read, the 1919–28 Council journals or the cases, and the state licensed only paid chauffeurs; EQ-COM-0072 records that an unpaid private motorist probably carried no licence, at `weakly-inferred` because the finding rests on absence (UQ-003, partly answered). The links agree: they connect licences to paid driving, not to owning a car. REL-OCC-0054, which once recorded the state chauffeur's licence as an alternative to the city for-hire licence, now records them as commonly carried together, matching the EQB-006 finding that a paid driver for hire needed both; its note says that no source read states that both were carried. The city vehicle tag EQ-TRN-0053 is now linked to the state plate it was carried with (REL-TRN-0063, `strongly-inferred`).

### 3.3 Firearm, ammunition commerce and law

- **Ammunition.** The police-service .38 revolver EQ-ARM-0002 consumes the ammunition category EQ-ARM-0035 (REL-ARM-0001). The pump shotgun EQ-ARM-0024 consumes shotgun shells EQ-ARM-0036, and the .22 rifle EQ-ARM-0015 consumes .22 cartridges EQ-ARM-0037 (REL-ARM-0002, -0003). Ammunition depends on freight and express shipment EQ-TRN-0078 as infrastructure, because it could not go by parcel post (REL-ARM-0017, a text target until EQT-066). EQB-007 added the sporting side: the trap gun EQ-ARM-0043 and the gallery rifle EQ-ARM-0044 consume shells and .22 cartridges (REL-ARM-0024, -0029); shells are carried in cartridge belts and shell bags (REL-ARM-0041, -0042; direction corrected in EQT-088 so that the shells are the `from` record, as for maintenance and storage links generally); factory cartridge boxes are part of the ammunition category (REL-ARM-0046). The record's legal note gives Chicago seller licensing and a household storage limit (1905 code) and no federal ammunition control in 1927. The municipal-code study did not find the 1905 household limit in the 1922–25 texts searched, so whether it survived to 1927 is open (UQ-001, secondary item).
- **Law.** The handgun category EQ-ARM-0001 (classified `restricted`) has one `toText` link: knowledge of Illinois carrying law and the occupational exemptions of the 1925 act (REL-ARM-0015). EQB-006 showed the 1914 Chicago ordinance carried into the 1922 code as ss. 1255–1264 and, with no amendment found, in force in 1927 (`strongly-inferred` in EQ-ARM-0001). The two papers it required are now linked: REL-ARM-0016, once a text target, points at the police purchase permit EQ-SEC-0055 as infrastructure, and REL-ARM-0049 links handguns to the dealer's licence and sales register EQ-SEC-0056.
- **Hunting.** The single-barrel and repeating shotguns and the .22 rifle require the Illinois hunting licence EQ-ARM-0051 (REL-ARM-0034 to -0036, `strongly-inferred`), and the licence requires citizenship or final naturalisation papers, named in words (REL-ARM-0033). The same sections covered bowie knives and dirks (s. 1255), and s. 1248 barred concealed carry of any knife, razor, dagger, dirk or bowie knife outright; no relationship records that city layer for the edged-weapons records, which carry it in their legal notes (EQ-EDG-0001, -0011, -0015, -0022 to -0024, -0032).
- **The repealed carry licence.** EQ-SEC-0037, the Illinois concealed-carry licence of the 1919 act, requires EQ-ARM-0001 (REL-SEC-0032) and is an optional accessory of the private investigator's kit EQ-OCC-0007 (REL-SEC-0025, `weakly-inferred`; since EQT-088 its note says the link holds only before the 1925 repeal). EQ-SEC-0037 is the registry's only `contradicted` equipment record: the 1925 act repealed the 1919 act, and whether any permit existed in 1927 is contested.
- **Who carries.** The patrolman's kit EQ-OCC-0001 is carried with the revolver (REL-OCC-0004). The revolver is carried with the police star EQ-SEC-0035, handcuffs EQ-SEC-0022 and the whistle EQ-OCC-0005 (REL-ARM-0018, -0022, -0023). Small-bank defensive fittings EQ-SEC-0013 require handguns (REL-SEC-0031).
- **The submachine gun.** EQ-ARM-0028 is part of the category "automatic weapons in Chicago, 1926–1927", EQ-ARM-0029 (REL-ARM-0012). It is superseded by the later model EQ-ARM-0042 (REL-ARM-0013). The shortened shotgun EQ-ARM-0026 is an alternative to it (REL-ARM-0014). The police squad car EQ-TRN-0054 is linked to it as storage or transport only from November 1927, when the city bought five Thompsons with carrying cases (REL-TRN-0036, `weakly-inferred`: that they rode in squad cars is not documented); see section 3.7.

### 3.4 Radio, batteries, mains and licences

- **The receiver.** The storage-battery receiver EQ-COM-0020 requires the storage A battery and hydrometer EQ-COM-0022 (REL-COM-0011) and consumes B and C batteries EQ-COM-0023 (REL-COM-0012). It has a loud speaker or head phones EQ-COM-0025 as an optional accessory (REL-COM-0015). It needs the call book and station log EQ-COM-0028 (knowledge, REL-COM-0016) and Chicago broadcasting stations EQ-COM-0029 (infrastructure, REL-COM-0017). EQB-007 added the aerial and lightning arrester EQ-COM-0084 it requires and the receiving tubes EQ-COM-0085 it consumes (REL-COM-0062, -0063). The dry-cell receiver EQ-COM-0021, parts and kits for home-built sets EQ-COM-0086, the crystal set EQ-COM-0027 and the all-electric set EQ-COM-0026 are alternatives (REL-COM-0018, -0064, -0084, -0083). With 14 relationships the storage-battery receiver is now the second most connected record. A battery meter and set tester EQ-MED-0054 works with it (REL-MED-0028). Parlor furnishing EQ-DOM-0029 is commonly found with it (REL-DOM-0026).
- **Mains.** The B-battery eliminator and A power unit EQ-COM-0024 is an alternative to the batteries (REL-COM-0013) and needs household electric service EQ-DOM-0001 (REL-COM-0014). The all-electric AC receiver EQ-COM-0026 has one relationship, as an alternative to the battery set (REL-COM-0083); it is not linked to household electric service.
- **Batteries as a shared consumable.** EQ-COM-0023 also feeds the magneto farm telephone EQ-COM-0007 (REL-COM-0007) and the carbon hearing aid EQ-MED-0033 (REL-MED-0020). It is linked to flashlight cells EQ-EXP-0038 (REL-COM-0053; the reciprocal REL-EXP-0037 was deleted as a duplicate in EQT-088).
- **Licences.** No licence relationship attaches to the broadcast receiver. Licensing in the registry belongs to transmitting: the amateur station EQ-COM-0030 requires the station and operator licence EQ-COM-0031 (REL-COM-0019), Morse code and radio theory for the examination (`toText`, REL-COM-0020) and the government station list EQ-COM-0032 (REL-COM-0021). Naturalization papers EQ-COM-0071 are linked to the licence as knowledge (REL-COM-0052); the licence record notes that the station licence was barred to aliens.

### 3.5 Household electric service

EQ-DOM-0001 has 8 relationships, all incoming. The refrigerator EQ-DOM-0016, washing machine EQ-DOM-0019, vacuum cleaner EQ-DOM-0022 and iron EQ-DOM-0021 need it as infrastructure (REL-DOM-0001, -0011, -0013, -0014), as do the radio power unit and the 16 mm projector (above). House wiring EQ-DOM-0004 is part of it (REL-DOM-0015). Kerosene lamps EQ-DOM-0003 are its alternative (REL-DOM-0023). Three other electrical dependencies are recorded as `toText` rather than linked to EQ-DOM-0001: the violet-ray device EQ-MED-0034 ("household electric service, 105-120 V or 32 V farm plant", REL-MED-0021), the X-ray room and the miner's lamp-house. EQB-007 linked the parts of the house circuit to house wiring EQ-DOM-0004 rather than to the service: plug fuses and convenience outlets are part of it, lamp bulbs are its consumable, and the electric toy train requires it (REL-DOM-0037, -0039, REL-PER-0048). Sad irons EQ-DOM-0054 are superseded by the electric iron (REL-DOM-0035).

### 3.6 Kits and credentials

Several records are kits that gather others:

- **Patrolman** EQ-OCC-0001 (9 relationships): the star EQ-SEC-0035, the club EQ-OCC-0004 and handcuffs EQ-SEC-0022 are part of it; the revolver, police uniforms EQ-CLO-0018, the raincoat EQ-CLO-0017 and police protective equipment EQ-PRO-0033 are carried with it; the police signal box EQ-OCC-0002 is its infrastructure (REL-OCC-0001 to -0008, REL-SEC-0040). The signal box is maintained by the city's Department of Gas and Electricity (`toText`, REL-OCC-0010) and is part of the street-box network EQ-COM-0015 (REL-OCC-0049), which is superseded by police radio EQ-COM-0034 (REL-COM-0022). The signal box's links to the teletype and the patrol wagon are in section 3.7.
- **Physician** EQ-MED-0001 (8): the bag is carried with a sterilizer, stethoscope, syringe and thermometer (REL-MED-0001 to -0004), is part of the physician's occupational kit EQ-OCC-0009 (REL-MED-0033), and is carried with the liquor prescription permit and book EQ-SEC-0043 (REL-SEC-0035). EQB-007 linked the white coat EQ-MED-0056 to the occupational kit and the federal narcotic registration and order forms EQ-MED-0067 to it as knowledge (REL-MED-0035, -0049).
- **Private investigator** EQ-OCC-0007 (5): the folding camera and fingerprint inking outfit are carried with it, and agency credentials EQ-SEC-0036 are part of it (REL-OCC-0012, -0013, -0053, REL-SEC-0024).
- **Tradesman** EQ-OCC-0018 (5): machinist's, carpenter's, mason's and mechanic's tools are part of it, stored in the tool chest EQ-OCC-0021 (REL-OCC-0024, -0025, -0027 to -0029).
- **Boy Scout** EQ-EXP-0071 (10, from EQB-007): the haversack, mess kit and signal flags are part of it; the Scout knife, blankets, poncho and canteen are carried with it; a compass is optional; the Owasippe camp kit list requires it (REL-EXP-0051 to -0055, -0057, -0059, -0061, -0064; REL-EDG-0019).
- **Dance-band musician** (EQB-007): brass and reed instruments EQ-PER-0072 (7) are kept in instrument cases EQ-OCC-0052 and a sheet-music case EQ-PER-0014, carried with a folding stand EQ-PER-0074, played with the drum outfit EQ-PER-0073, and linked to musicians' union membership EQ-OCC-0041 as knowledge (REL-OCC-0058, -0060, REL-PER-0043 to -0046); the band uniform EQ-CLO-0056 is carried with them (REL-CLO-0042).

### 3.7 Police squad car, teletype, call box and patrol wagon (EQB-006)

The police-records study (EQT-051) added three records from the City Council's 1926–27 purchase orders and the links between them (integration log, police-records G4):

- **Squad car.** The seven-passenger Cadillac touring car EQ-TRN-0054 (`directly-documented`; equipped with siren, spotlights, gong and gun rack) carries the guard and police long guns EQ-ARM-0027 (REL-TRN-0035, `storage-or-transport`, `directly-documented`: shotguns in 1926, gun racks in 1926–27) and, from November 1927 only, the Thompson EQ-ARM-0028 (REL-TRN-0036, `weakly-inferred`).
- **Patrol wagon.** The motor patrol wagon EQ-TRN-0055 requires the police signal box EQ-OCC-0002, because it was summoned through the box system (REL-TRN-0037; basis `documented` for the system from 1880, confidence `strongly-inferred` for the 1927 motor patrols).
- **Teletype.** The station teletype EQ-COM-0074 and the call box EQ-OCC-0002 are compatible with each other (REL-COM-0057, `strongly-inferred`; the reciprocal REL-OCC-0055 was deleted as a duplicate in EQT-088): the teletype linked headquarters and stations, the box linked station and beat. They were links in one chain, not alternatives; the proposal's `alternative-to` was changed for that reason. The teletype and police radio EQ-COM-0034 are also compatible (REL-COM-0058, `weakly-inferred`; reciprocal REL-COM-0059 deleted in EQT-088), not `superseded-by`, because radio was added from 1929 and the teletype was not shown to be withdrawn.

So the 1927 police chain in the registry runs: patrolman's kit → call box → (station) → teletype → headquarters, with the patrol wagon and squad car sent out from the station. Nothing in it reaches a car on the street: police radio, and the radio-dispatched patrol car EQ-OCC-0045, are `comparative` records of 1929 and later. The signal box has 7 relationships (section 5). The patrol wagon also carried the injured (EQ-MED-0025), but that link is recorded in prose, not as a relationship. EQB-007 added a `weakly-inferred` link from older restraints (leg irons and come-alongs, EQ-SEC-0023) to the patrol wagon (REL-SEC-0068). Tear-gas devices EQ-ARM-0061 now record that squad cars carried "tear gas bombs" in 1926 (review EQT-067, R4-03), and REL-ARM-0051, added after the count, now links them to the squad car.

### 3.8 Papers, services and race-and-access records (EQB-006)

The race-and-access study (EQT-052) produced a few links and several records that are not linked yet.

- **Status papers.** The Chinese certificate of residence EQ-COM-0075 and naturalization papers EQ-COM-0071 are alternatives (REL-COM-0060, basis `inferred`, `strongly-inferred`; reciprocal REL-COM-0061 deleted in EQT-088): Chinese immigrants were barred from naturalization, and the certificate was the status document they carried. Naturalization papers also link to the amateur station licence as knowledge (REL-COM-0052, section 3.4). A proposed link making naturalization papers a requirement for buying a pistol was rejected, because native-born citizens needed none; the citizenship rule is in the notes of EQ-COM-0071 and of observation AV-ARM-0018 on EQ-ARM-0001.
- **Beauty culture.** The beauty culturist's kit and diploma EQ-OCC-0048 consumes the hair preparations and pressing goods EQ-CLO-0053 (REL-OCC-0056, `strongly-inferred`), which are compatible in both directions with cosmetics EQ-CLO-0040 (REL-CLO-0014, REL-CLO-0015, `weakly-inferred`: sold side by side in the Black press).
- **Union card.** Musicians' union membership EQ-OCC-0041 requires the membership card EQ-PER-0046 (REL-OCC-0057, `weakly-inferred`, because no 1927 card was read and EQ-PER-0046 stays `unverified`).
- **Bus ticket.** The intercity motor-stage ticket EQ-TRN-0056 is now linked as an alternative to the railway day coach EQ-TRN-0018 (REL-TRN-0064, `strongly-inferred`), the journey it competed for. A proposed `alternative-to` link with the city motor coach EQ-TRN-0025 was rejected in EQB-006, because the two served different journeys; the contrast (open city transit, intercity agents who seated Black passengers at the rear or refused them tickets in November 1927) is in the prose of both records.
- **Bank account and remittance draft, not linked.** The account and passbook at a Black-owned bank EQ-PER-0060 and the remittance draft to Mexico with the Spanish-language bank department EQ-PER-0061 have no relationships. What they depended on (the bank itself; for the draft, a Spanish-language department selling New York drafts, and pre-addressed envelopes for men with no fixed address) is described in the records, not linked; nor is either linked to the personal checkbook EQ-PER-0009, although travellers' cheques EQ-PER-0062 (EQB-007) are (REL-PER-0034). EQ-PER-0060's later history is in conflict between sources (UQ-216).
- **Pawn ticket and junk licence, now linked.** The pawnbroker's record book EQ-SEC-0057 requires the pawn ticket EQ-PER-0058 (REL-SEC-0048), and the junk dealer's licence EQ-OCC-0046 is recorded as an alternative to the pawnbroker's book (REL-OCC-0082, `weakly-inferred`); see section 3.9.
- **Still not linked:** Black-owned life insurance and premium receipt books EQ-PER-0059, the dog licence tag EQ-DOM-0047 and the peddler's badge EQ-OCC-0047 (section 7).

### 3.9 Paper trails, services and new kits (EQB-007)

EQB-007 added records for the books, registers and services behind ordinary transactions, and linked them:

- **Police paper trails from the 1922 code.** The pawnbroker's record book and daily police report EQ-SEC-0057 requires the pawn ticket EQ-PER-0058 (REL-SEC-0048, `directly-documented`). The second-hand dealer's record book EQ-SEC-0058 is an alternative to it (REL-SEC-0049). The public garage register EQ-SEC-0059 requires the state plates (REL-SEC-0050). Observation AV-SEC-0018 records that pawning was open to anyone, while every pledge went into the book reported to the police.
- **Policy.** Policy tickets EQ-SEC-0065 are commonly carried with both dream-book records, EQ-CER-0016 and EQ-CER-0045 (REL-SEC-0059, -0060). The dream books' own links to the lottery stay in words (REL-CER-0018, -0025).
- **Shipping.** Freight and express EQ-TRN-0078 is the infrastructure for ammunition and for safes shipped from Cincinnati (REL-ARM-0017, REL-SEC-0045) and an alternative to parcel post EQ-COM-0080 (REL-COM-0068). Parcel post works with the mail-order catalogue EQ-ECO-0001 (REL-COM-0067), which had no relationship before EQB-007.
- **Mine rescue.** The oxygen breathing apparatus EQ-PRO-0022 needs the Illinois state mine rescue stations EQ-PRO-0061 (REL-PRO-0007, a text target until EQB-007). The stations' training is still named in words (REL-PRO-0036).
- **Credentials.** The federal prohibition agent's commission and badge EQ-SEC-0068 is recorded as an alternative to the Chicago police star (REL-SEC-0066, `strongly-inferred`).

These links describe what the sources show about records and services. They are not a model of policing or commerce, and they decide nothing about play.

## 4. Infrastructure still recorded as `toText`

Fourteen `infrastructure` relationships name something that is not a registry record:

| Relationship | From | Depends on |
|---|---|---|
| REL-COM-0051 | EQ-COM-0072 Chicago operator's licence | Motor vehicle and street system |
| REL-COM-0075 | EQ-COM-0091 sound motion pictures | A theatre wired for synchronised sound (EQB-007) |
| REL-COM-0078 | EQ-COM-0095 veteran's adjusted service certificate | A bank loan on the veteran's note secured by the certificate (EQB-007) |
| REL-EXP-0033 | EQ-EXP-0060 trip ration lists | Pack animals, camel caravans, vessels or motor transport |
| REL-EXP-0034 | EQ-EXP-0054 life preserver | Federal steamboat inspection and stamping |
| REL-MED-0015 | EQ-MED-0025 ambulance service | Manual telephone exchange and operator |
| REL-MED-0021 | EQ-MED-0034 violet ray | Household electric service (105–120 V, or 32 V farm plant) |
| REL-MED-0031 | EQ-MED-0011 diagnostic X-ray | Hospital electrical service, darkroom, radiographer |
| REL-OCC-0039 | EQ-OCC-0039 miner's electric cap lamp | Mine lamp-house charging racks |
| REL-PRO-0022 | EQ-PRO-0024 air-supplied hood | Compressed-air supply line |
| REL-SEC-0046 | EQ-SEC-0017 central-station alarm | Leased telegraph or telephone circuits |
| REL-SEC-0047 | EQ-SEC-0025 fingerprint cards and files | Mail exchange with the federal Division of Identification |
| REL-TRN-0011 | EQ-TRN-0001 low-priced car | Filling stations, paved streets, Loop parking limits |
| REL-TRN-0034 | EQ-TRN-0038 checked baggage | Station baggage rooms, porters, baggage cars |

Five of the seventeen in the previous version now point at records: REL-ARM-0016 (the purchase permit EQ-SEC-0055), REL-ARM-0017 and REL-SEC-0045 (freight and express EQ-TRN-0078), REL-CLO-0008 (clothing maintenance and commercial laundry EQ-CLO-0048) and REL-PRO-0007 (mine rescue stations EQ-PRO-0061).

Service dependencies of the same kind also appear under other types: maintenance by the Department of Gas and Electricity (REL-OCC-0010, -0040), furriers' storage and repair (REL-CLO-0007, which since EQT-088 points at the fur-storage record EQ-CLO-0082), watch repair (REL-PER-0024), the optical trade (REL-PER-0025), the city's Sanborn map expert (REL-OCC-0072), film processing (REL-COM-0040) and a surveying field crew (REL-MED-0024). Hot-water supply (REL-DOM-0016) now points at the range boiler EQ-DOM-0057.

Some `toText` targets name something that now has a record. Household electric service is EQ-DOM-0001 (REL-MED-0021). Manual telephone service is EQ-COM-0003 (REL-MED-0015). Filling stations are EQ-TRN-0057 (REL-TRN-0011, which also names streets and parking). The 58 `toText` relationships fall into two groups, as the priority 2 review recorded (EQT-041 §6.1):

- infrastructure and knowledge dependencies;
- objects with no record yet, such as a projection lantern, a knife chain, a metal scabbard, stump socks, respirator filters, welding filter glass, loose tea, lighter fluid and flints, and kerosene for a pressure stove.

EQB-007 converted many of the objects the previous version listed here into links: the fencing mask, the Knights Templar and Boy Scout uniforms, butcher's knives, sheaths, the expedition short-wave set, luminous paint, the tarot key, nurses' uniforms and the oxy-acetylene outfit now have records, and the links point at them.

The `knowledge` type has 14 `toText` targets: carrying law, Morse code and radio theory, radio circuit diagrams, fencing instruction, microscopy training, departmental rules and court procedure, latent-print training, two for mine rescue training, roped climbing, map reading and declination, car driving and city streets, and policy-lottery numbers for two dream books.

## 5. Records with the most relationships

Degree counts every relationship in which the record is the `from` or the `to`.

| Record | Name | Total | Out | In |
|---|---|---:|---:|---:|
| EQ-TRN-0001 | Low-priced new automobile | 20 | 11 | 9 |
| EQ-COM-0020 | Battery-powered broadcast receiver (storage-battery set) | 14 | 7 | 7 |
| EQ-EXP-0071 | Boy Scout camping outfit | 10 | 5 | 5 |
| EQ-ARM-0002 | Police-service .38 double-action revolver | 9 | 5 | 4 |
| EQ-OCC-0001 | Chicago patrolman's working kit | 9 | 6 | 3 |
| EQ-DOM-0001 | Household electric lighting service | 8 | 0 | 8 |
| EQ-MED-0001 | Physician's emergency bag | 8 | 5 | 3 |
| EQ-COM-0023 | Radio B and C batteries; bell and telephone dry cells | 7 | 1 | 6 |
| EQ-EXP-0001 | Camp and tourist tents | 7 | 0 | 7 |
| EQ-OCC-0002 | Police patrol and signal box (call box) | 7 | 4 | 3 |
| EQ-PER-0072 | Brass and reed band instruments | 7 | 5 | 2 |
| EQ-ARM-0001 | Handguns (revolvers and pistols) in Chicago, 1927 | 6 | 3 | 3 |
| EQ-ARM-0043 | Single-barrel trap gun | 6 | 4 | 2 |
| EQ-COM-0002 | Local telephone exchange service in Chicago | 6 | 1 | 5 |

Fifteen records have 5: the fraternal emblem ring EQ-CER-0021, the office typewriter EQ-COM-0036, house wiring EQ-DOM-0004, parlour furnishing EQ-DOM-0029, the straight razor EQ-EDG-0024, the butcher knife EQ-EDG-0039, the gasoline camp stove EQ-EXP-0030, fishing tackle EQ-EXP-0053, the private investigator's kit EQ-OCC-0007, the tradesman's tool kit EQ-OCC-0018, the street fire alarm box EQ-OCC-0040, membership and union cards EQ-PER-0046, door locks EQ-SEC-0001, the police star EQ-SEC-0035 and the Chicago licence for drivers for hire EQ-TRN-0052. Three of the fourteen records with 6 or more are EQB-007 records (the Boy Scout outfit, band instruments and the trap gun). Among active records the distribution is: 0 relationships, 167; 1, 367; 2, 215; 3, 99; 4, 44; 5, 15; 6 or more, 14.

**Pairs recorded more than once.** Twenty-seven pairs of records are linked by more than one relationship, usually one from each workstream file or a reciprocal pair for a symmetric type. Eleven of them involve EQB-007 links, for example golf hose and golf clubs (EQ-CLO-0058, EQ-PER-0078), the watch chain and the pocket watch (EQ-CLO-0071, EQ-PER-0016), the fencing mask and the foil (EQ-PRO-0045, EQ-EDG-0031), and the rogues' gallery and Bertillon records (EQ-SEC-0061, EQ-SEC-0026). Earlier ones include the rosary pair (EQ-CER-0022 and EQ-PER-0048), the dry-cell pair (EQ-COM-0023 and EQ-EXP-0038) and the physician's bag and kit (EQ-MED-0001 and EQ-OCC-0009). No exact duplicates remain, and the validator reports no W015 (repeated relationship) warning.

## 6. Links between workstreams

Of the 706 links between records, 506 stay within one workstream and 200 cross workstreams (104 before EQB-007). Pairs with five or more links, counting both directions:

| Workstream pair | Links |
|---|---:|
| clothing – personal-possessions | 12 |
| communications – occupational-equipment | 12 |
| occupational-equipment – personal-possessions | 12 |
| clothing – occupational-equipment | 10 |
| domestic-and-institutional – occupational-equipment | 9 |
| medical-and-scientific – occupational-equipment | 8 |
| occupational-equipment – security-and-investigation | 8 |
| firearms – security-and-investigation | 7 |
| security-and-investigation – transportation | 7 |
| communications – domestic-and-institutional | 6 |
| edged-weapons – personal-possessions | 6 |
| occult-and-ceremonial – personal-possessions | 6 |
| occupational-equipment – protective-equipment | 6 |
| survival-and-expedition – transportation | 6 |
| communications – transportation | 5 |
| edged-weapons – occupational-equipment | 5 |
| personal-possessions – security-and-investigation | 5 |
| 6 pairs with 4 links each | 24 |
| 7 pairs with 3 links each | 21 |
| 5 pairs with 2 links each | 10 |
| 15 pairs with 1 link each | 15 |
| **Total** | **200** |

The pairs with 4 links: communications–personal, edged–survival, edged–occult, medical–survival, occupational–survival, occupational–transportation. With 3: clothing–protective, communications–survival, edged–protective, firearms–protective, firearms–transportation, medical–personal, medical–security. With 2: clothing–security, communications–medical, edged–firearms, firearms–occupational, occult–security. With 1: clothing–firearms, clothing–medical, clothing–occult, clothing–survival, clothing–transportation, communications–historical-economics, communications–occult, domestic–edged, domestic–occult, domestic–personal, firearms–survival, medical–protective, personal–protective, personal–transportation, protective–security.

Cross-workstream links per workstream (each link counted for both ends): occupational-equipment 80, personal-possessions 51, security-and-investigation 35, communications 34, clothing 32, transportation 27, edged-weapons 25, survival-and-expedition 23, medical-and-scientific 22, firearms 19, domestic-and-institutional 18, protective-equipment 18, occult-and-ceremonial 15, historical-economics 1.

Occupational equipment stays the hub: its file defines 53 links to other workstreams' records, many of them from EQB-007 records for musicians, reporters, engineers and service workers, or moved there with the EQT-066 merges. The clothing–personal-possessions pair grew from 1 link to 12, mostly the EQB-007 jewellery, golf and grooming records. The historical-economics records now have one cross-workstream link (parcel post to the mail-order catalogue, REL-COM-0067). Many cross-workstream links were converted from `toText` during the review fix passes (EQT-040 Resolution, "Cross-workstream links"; EQT-041 §6.1) and the EQB-007 linking work.

## 7. Records with no relationships

167 of the 921 active records (18%) have no relationship, down from 224 of 669 (33%) before EQB-007. Eighteen of the 19 merged stubs also have none, as expected; the other, EQ-COM-0044, was the start of REL-COM-0031, deleted in EQT-088 (section 1). These counts predate EQT-088. Of the 252 active records EQB-007 added, 32 are isolated. Of the 17 records EQB-006 added, five are still isolated: EQ-DOM-0047, EQ-OCC-0047 and EQ-PER-0059 to -0061. The other six EQB-006 records that were isolated before (EQ-OCC-0046, EQ-PER-0058, EQ-SEC-0055, EQ-SEC-0056, EQ-TRN-0053, EQ-TRN-0056) are now linked.

| Workstream | Isolated | Active records | Share |
|---|---:|---:|---:|
| edged-weapons | 22 | 60 | 37% |
| clothing | 25 | 72 | 35% |
| protective-equipment | 21 | 61 | 34% |
| domestic-and-institutional | 17 | 65 | 26% |
| occult-and-ceremonial | 13 | 55 | 24% |
| firearms | 14 | 61 | 23% |
| personal-possessions | 18 | 79 | 23% |
| occupational-equipment | 6 | 61 | 10% |
| medical-and-scientific | 7 | 78 | 9% |
| transportation | 7 | 81 | 9% |
| communications | 7 | 95 | 7% |
| security-and-investigation | 4 | 68 | 6% |
| survival-and-expedition | 5 | 83 | 6% |
| historical-economics | 1 | 2 | 50% |

By kind: 122 `type`, 32 `category`, 13 `item`. By temporal class: 150 `primary`, 15 `supporting`, 2 `comparative`. Isolation says nothing about evidence quality: 75 of them are `directly-documented`.

Records that the earlier version of this list singled out and that are now linked: the five transit modes EQ-TRN-0022 to -0026, the mail-order catalogue EQ-ECO-0001, the medium-priced and luxury cars EQ-TRN-0004 and -0005, the all-electric radio EQ-COM-0026, clothing maintenance EQ-CLO-0048, the check writer EQ-SEC-0038, the purchase permit and dealer's licence EQ-SEC-0055 and -0056, the city vehicle tag EQ-TRN-0053 and the intercity bus ticket EQ-TRN-0056.

Isolated records that sit close to the dossiers' findings:

- the instalment agreement EQ-ECO-0002 (the car instalment contract EQ-TRN-0006 is linked);
- secondhand clothing EQ-CLO-0046;
- employer-furnished working clothing in poisonous trades EQ-PRO-0030;
- from EQB-006: the bank account at a Black-owned bank EQ-PER-0060, the remittance draft to Mexico EQ-PER-0061 and Black-owned life insurance EQ-PER-0059 (section 3.8);
- from EQB-007: toy pistols EQ-ARM-0062; the postal records for letter postage, postal cards, registered mail and city delivery (EQ-COM-0076, -0077, -0079, -0082); engagement rings and costume jewellery (EQ-CLO-0072, -0073); most of the motorists' accessories (EQ-TRN-0062, -0063, -0065, -0067, -0069 to -0071); several kitchen and trade knives.

Isolated record IDs, by workstream (prefix `EQ-` omitted):

- **clothing:** CLO-0002, 0003, 0006, 0007, 0008, 0010, 0013, 0014, 0015, 0020, 0021, 0022, 0023, 0027, 0028, 0029, 0031, 0032, 0035, 0036, 0043, 0046, 0052, 0072, 0073
- **communications:** COM-0035, 0076, 0077, 0079, 0082, 0089, 0092
- **domestic-and-institutional:** DOM-0002, 0012, 0025, 0026, 0027, 0028, 0030, 0033, 0037, 0040, 0041, 0042, 0043, 0044, 0045, 0046, 0047
- **edged-weapons:** EDG-0003, 0004, 0007, 0008, 0009, 0014, 0021, 0022, 0023, 0025, 0026, 0029, 0030, 0035, 0042, 0043, 0045, 0046, 0049, 0050, 0051, 0053
- **firearms:** ARM-0008, 0011, 0012, 0014, 0016, 0017, 0018, 0025, 0030, 0033, 0034, 0041, 0061, 0062
- **historical-economics:** ECO-0002
- **medical-and-scientific:** MED-0002, 0010, 0013, 0020, 0030, 0036, 0041
- **occult-and-ceremonial:** CER-0001, 0019, 0027, 0028, 0029, 0030, 0033, 0034, 0036, 0038, 0039, 0043, 0052
- **occupational-equipment:** OCC-0027, 0029, 0033, 0037, 0047, 0062
- **personal-possessions:** PER-0010, 0012, 0015, 0019, 0021, 0026, 0032, 0036, 0037, 0039, 0040, 0052, 0053, 0054, 0056, 0059, 0060, 0061
- **protective-equipment:** PRO-0004, 0005, 0006, 0008, 0012, 0013, 0023, 0025, 0027, 0028, 0030, 0031, 0039, 0041, 0042, 0043, 0044, 0052, 0054, 0057, 0058
- **security-and-investigation:** SEC-0015, 0033, 0045, 0049
- **survival-and-expedition:** EXP-0017, 0024, 0029, 0045, 0055
- **transportation:** TRN-0062, 0063, 0065, 0067, 0069, 0070, 0071

Merged stubs with no relationships: EQ-ARM-0060, EQ-CLO-0038, -0039, -0041, EQ-COM-0070, EQ-EXP-0078, EQ-OCC-0003, -0028, -0049, -0050, -0051, -0053, -0056, -0059, -0064, -0068, -0071, EQ-PER-0017.

## 8. How to use this guide

**What it is.** A map of recorded links, not a complete account of what 1927 objects depended on. A missing link means nobody has recorded one yet. It does not mean that no dependency existed. Read the relationship's `basis` and `confidence` before relying on it: 336 of the 764 are `inferred`, and 152 are `weakly-inferred`.

**For designers and writers.**

- Start from the object a character wants and follow `requires`, `consumable`, `infrastructure`, `knowledge` and `maintenance-resource` links outward. They show what else the object pulled in: a supplier, a service, a licence office, a skill, a repair trade.
- Many chains end in an institution or a service, not in another object: the telephone operator, the express office, the mine rescue station, the identification bureau in Washington, the city electrical department. The game design report draws on this pattern (section 3.1, "institutional access", in [`../game-design-implications/README.md`](../game-design-implications/README.md)). How, or whether, play represents it is an owner decision (OD-GDI-01 and -03). This guide decides nothing.
- `superseded-by` links usually point at `comparative` records. They mark the edge of 1927: flashbulbs, police radio, the radio patrol car, the state driver's licence, the photocopier, the 1928 submachine-gun model. Check them against [`../anachronism-register.md`](../anachronism-register.md).
- Licence and law links (sections 3.2 to 3.4) carry the registry's legal questions with them. EQB-006 settled much of them: the 1914 ordinance's purchase permit and dealer licence were in force in 1927 (`strongly-inferred`), and no city licence for private drivers was found (`weakly-inferred`, UQ-003). Still open: whether ordinary sheath knives counted as weapons "of like character" under the city code (UQ-001) and carry permits after 1925 (UQ-002, contested). In Chicago, carrying any knife, razor, dagger, dirk or bowie knife concealed was a city offence in itself, with the 1925 state intent rules on top; the links do not show this, the records' legal notes do. Do not build an adventure that depends on an answer the registry does not have.

**For artists and art reviewers.**

- `commonly-carried-with`, `part-of` and `storage-or-transport` show what belongs in the same picture. A patrolman (EQ-OCC-0001) comes with star, club, revolver, uniform, raincoat and signal box; a 1927 squad car (EQ-TRN-0054) carries long guns in a rack, and a Thompson only from November 1927. A physician's bag (EQ-MED-0001) comes with stethoscope, thermometer and syringe. A low-priced car (EQ-TRN-0001) comes with spare tire, tool kit and plates.
- `infrastructure` links show the setting an object needs: the gas pump and paved street, the baggage room, the pay telephone line.
- `alternative-to` and `superseded-by` links give the period form to draw instead of a later one.
- Record titles carry real maker and model names for researchers. Artwork follows `docs/website/original-artwork-policy.md` (ART-ORIG-015 and -016) and the descriptions in [`../visual-reference-briefs/`](../visual-reference-briefs/README.md).

**For researchers.** The isolated records in section 7 and the `toText` targets in section 4 are where linking work remains. Add or change relationships in `../registry/records/<workstream>.json`, never in the generated files, then rebuild and validate (methodology §13).
