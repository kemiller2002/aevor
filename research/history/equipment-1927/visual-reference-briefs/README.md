# Visual reference briefs: index and artwork continuity notes

Task EQT-035 (artwork continuity analyst), 2026-12-04. Batch EQB-004 (synthesis).

**Status: research aid.** This index approves no artwork, changes no character canon and changes nothing in the artwork production queue. The queue connections in [section 6](#6-proposed-connections-to-the-artwork-production-queue) are proposals for the owner. The policy findings in [section 7](#7-policy-audit-of-the-brief-files) are for the research coordinator to fix in the workstream files, which this index does not edit.

## 1. What these briefs are

Each workstream wrote one file of original written descriptions of 1927 objects for artists and reviewers: silhouette, materials, colours, textures, generic marks, wear, social signals, regional differences and common visual anachronisms. Each description is tied to a registry record (`EQ-CLO-0001` and so on) in `../registry/records/<workstream>.json`, so a reviewer can check the evidence behind it.

They are **reference material for writing production briefs**, not production briefs themselves. The artwork queue worker (`docs/art/production-workflow.md`) still expands each queue task's seed brief "with factual research, original composition, intended use, dimensions, continuity dependencies and acceptance criteria before generation". These files supply the factual research for that step and a checklist for the separate historical-plausibility review (ART-ORIG-008).

## 2. How the briefs relate to the original artwork policy

The governing documents are `docs/website/original-artwork-policy.md` and `docs/art/in-world-names.md`. Where anything here or in a brief file conflicts with them, they govern.

| Policy | What it requires | How the briefs apply it |
|---|---|---|
| **ART-ORIG-002** Text-only briefs | Generate from original written briefs grounded in Aevor lore and factual research. No third-party images supplied to tools, traced, or recreated. Historical facts may inform original designs. | Every brief is text only. Catalogue pages, museum records and photographs were consulted as **historical evidence only** and are never production inputs. No brief embeds or links a reference image. |
| **ART-ORIG-004** and **-012** Continuity inputs | Only approved Aevor assets may be visual inputs; a candidate may be input only for its own correction. | The briefs do not change this. Equipment descriptions are words for a prompt, not images to condition on. |
| **ART-ORIG-007** and **-008** Review | Independent review of originality, and separately of historical plausibility, quality and continuity. | [Section 4](#4-common-visual-anachronisms-checklist) consolidates the briefs' anachronism notes into one checklist for the plausibility review. |
| **ART-ORIG-014** Extras | Unnamed figures outside the ensemble get no profile or continuity tracking. | Figures in the briefs (a patrolman at his box, an iceman, a telegraph clerk, a rescue team) are extras. They are scene furniture, not new characters. |
| **ART-ORIG-015** Real names, marks and landmarks | No real business, newspaper, hotel, university, venue, product, film or song names; no mastheads, logos or vehicle badges; no real people's names; no identifiable proprietary landmarks or distinctive signage. Lettering is added afterwards by non-generative hand lettering. Invented names get a clearance search before prominent commercial use. | The briefs tell artists to leave maker's plates, labels, dials, mastheads and badges blank or illegible, or to use the approved in-world names. Several files note that real maker or model names in **registry record titles are for researchers only** and must not enter art. [Section 7](#7-policy-audit-of-the-brief-files) lists places where a real name still sits in brief text. |
| **ART-ORIG-016** Objects from real cultures | No sacred, ceremonial or funerary objects of real cultures as trophies, curios, décor or occult threats. Use the invented artifacts. A real culture appears only where a story needs it, researched and shown respectfully, with the owner's sign-off. | [occult-and-ceremonial.md](occult-and-ceremonial.md) restates the rule and points to the invented artifacts (the Hale orrery, seam-cast bronze, ring tablets, the Calder fragment, survey plates, the lantern-glass pendant) without extending them. Devotional objects are described only in their own devotional setting and marked as needing owner sign-off. |

**In-world names.** The approved replacements are The Lakefront Clarion and The Evening Lantern (newspapers), The Ashgrove (hotel), Calder University, The Aurelian (movie palace), the film "The Midnight Canary" with Lew Ardmore and the Vox-Lumen sound system, and the Clarion Tower. Every vehicle is a generic type with no badge, marque emblem or signature grille. Generated images carry no readable text. The owner approved these names on 2026-12-03; they still await the clearance search in queue task AEV-ART-FU-0005. `docs/art/in-world-names.md` has **no approved names yet** for gunmakers, cutlers, sporting-goods houses, telegraph companies, cab companies, dairies, oil companies, railroads, fraternal orders or tarot decks. Until the owner approves some, briefs leave those surfaces blank or illegible.

**Character canon.** `docs/art/recurring-character-bible.md` is authoritative for RC-01 to RC-11. The briefs supply period context for props and never override the bible.

## 3. The brief files

| File | Records | What it covers | Notes for artists |
|---|---|---|---|
| [clothing.md](clothing.md) | EQ-CLO | Men's suits, felt hats and caps, workwear, winter and rain wear, strap watches; women's day frocks, house dresses, cloches, sportswear, rainwear, furs, stockings; children; the documented police raincoat; Loop, stockyards, Bronzeville, Gold Coast and farm differences | Show wear. Police tunics, badges and cap devices are not yet researched: keep them generic and blank |
| [communications.md](communications.md) | EQ-COM | Candlestick desk telephones, magneto wall sets, pay stations, switchboards; telegraph counters, messengers, telegrams; battery radios, power units, studios, an amateur station for RC-01 contexts; typewriters, carbons, duplicators, Photostat, filing; box, folding, press and miniature cameras with flash powder; phonographs and records; home movies; newspapers and directories; identity documents | Mastheads only as The Lakefront Clarion or The Evening Lantern, hand-lettered afterwards. No call letters |
| [domestic-and-institutional.md](domestic-and-institutional.md) | EQ-DOM | Lighting, heating, kitchens, iceboxes and rare electric refrigerators, laundry, bathrooms and shared toilets, furniture by class; the Ashgrove hotel, apartment-hotel suites, cabarets, lake steamer staterooms; hospital wards, libraries, museums, offices, the Aurelian, factories | "Furnish by class": the commonest error is the over-modern room. Museums show only invented artifacts |
| [edged-weapons.md](edged-weapons.md) | EQ-EDG | Pocketknives, hunting knives, military surplus, daggers and bowies (antique-shop settings only), straight razors, dress and fraternal swords, fencing, sword canes and walking sticks, blackjacks and knuckles (as evidence only), ice picks, cleavers, hatchets, machetes | Objects at rest, never attacks or concealment. Invent fraternal insignia. Never the razor caricature |
| [firearms.md](firearms.md) | EQ-ARM | Police-service and cheap pocket revolvers, old revolvers and derringers, pocket and service automatics, imported pistols, .22s, hunting and military rifles, shotguns including shortened ones, station and vault guns, the 1921-pattern submachine gun, cases, holsters, ammunition boxes, air rifles | Museum-label level. Guns are small and mostly out of sight in the city; the submachine gun is rare. No roll-marks or lettering |
| [medical-and-scientific.md](medical-and-scientific.md) | EQ-MED | Physician's bag and contents, diagnostics, X-ray and ECG rooms, surgical instruments, first aid, stretchers and ambulances, crutches, wheelchairs, prostheses, hearing aids, quack devices, laboratory, surveying, meteorology, electrical measurement; notes for RC-01, RC-04, RC-05 | Instruments were heavy, boxed and cased; no plastics. Ambulances unlettered and unbadged |
| [occult-and-ceremonial.md](occult-and-ceremonial.md) | EQ-CER | Seance cabinets, trumpets, slates, talking boards, spirit photographs, investigators' control kits, storefront churches; crystals, mirrors, tarot, playing cards, tea cups, dream books; lodge regalia and esoteric robes; devotional objects; charms and spiritual supplies; mail-order and antiquarian books; museums and collecting | The 1927 occult world is commercial and modest, lit by red lamps, not glows. All emblems and titles invented. Religious objects need owner sign-off |
| [occupational-equipment.md](occupational-equipment.md) | EQ-OCC | Police kit, stars and signal boxes; drafting instruments; machinists', carpenters', masons', electricians' and mechanics' tools; time recorders, adding machines, trade scales; railway watches, lanterns and uniforms; dock, farm and mine kit; fire alarm boxes; musicians and barbers | Worker-owned tools look owned; employer kit looks issued. Pullman porters as skilled, dignified workers |
| [personal-possessions.md](personal-possessions.md) | EQ-PER | Money, wallets, purses, key cases; handbags, brief cases, music cases; pocket, railroad, strap and bracelet watches; pipes, cigars, cigarette cases, matches, lighters; razors and toiletries; spectacles, magnifiers, umbrellas, walking sticks; fountain pens, pencils, diaries, calling cards; Bibles and rosaries; playing cards and instruments | Invent all currency designs. Wristwatches on younger men only. Devotional items need owner sign-off |
| [protective-equipment.md](protective-equipment.md) | EQ-PRO | Plated and silk vests, steel body shields, antique armour; war helmets; goggles and welding helmets; dust respirators, gas masks, rescue apparatus, sandblasters' hoods; work gloves and lead-trade clothing; firefighting (not yet researched); sporting protection; flying helmets | Protective gear in 1927 is scarce, worn badly and dirty. Clean, complete safety gear on every worker is the commonest anachronism |
| [security-and-investigation.md](security-and-investigation.md) | EQ-SEC | Locks and keys, safes, vaults and time locks, bank counters; alarm gongs, central stations, watchmen; handcuffs; fingerprinting, Bertillon, crime scenes, exhibits, laboratories; police stars, agency badges, carry licences; check writers, safety paper, seals; Prohibition-era legal objects; contraband scenes | Never a technique of opening, forcing or bypassing. Private agency badges are never stars. Invented seals only |
| [survival-and-expedition.md](survival-and-expedition.md) | EQ-EXP | Umbrella, auto, wall and baker tents, an expedition felt-tent camp; cots, bed rolls, down robes, fur bags; pack sacks and rucksacks; water bags, stoves, cook kits, match boxes, axes; flashlights, gasoline lanterns, carbide lamps; compasses and prism binoculars; climbing and winter gear; life preservers, ring buoys, first-aid tins, pemmican; expedition scenes | Heavy, khaki or white, canvas, wood and brass; it arrives by car, wagon, boat or pack animal. No red cross emblem |
| [transportation.md](transportation.md) | EQ-TRN | Low-priced cars (old type, and the new type only from December 1927), medium and luxury cars, taxicabs, rental cars, chauffeurs; motorcycles, sidecars, bicycles; trucks and horse wagons; coaches, sleepers, dining cars, streetcars, the L, interurbans, motor coaches, suburban trains; lake steamers, lifesaving gear, liners; mail planes and airfields; luggage; motorist equipment and gas stations; documents | Draw types, not makes: plain radiator shells, no emblem, script or mascot. Plates plain stamped steel |

Thirteen files are listed. Historical prices and acquisition, the program's fourteenth role, has no artwork brief; it has nothing to depict on its own.

## 4. Common visual anachronisms checklist

A consolidated checklist for artists writing prompts and for reviewers checking candidates. Each line names the brief it comes from. Dates and qualifications are the briefs'; see the cited file before relying on one.

### Dress and appearance

- [ ] No zip flies; zippers only on expensive luggage, never on wallets or handbags ([clothing.md](clothing.md); [personal-possessions.md](personal-possessions.md)).
- [ ] No nylon sheen or synthetic fabrics anywhere ([clothing.md](clothing.md); [survival-and-expedition.md](survival-and-expedition.md)).
- [ ] Men's khaki trench coats are not the default coat; use melton overcoats, moleskin coats, slickers and rubber coats ([clothing.md](clothing.md)).
- [ ] Hat brims about 2.5 inches, not wide 1940s brims; a man outdoors wears a hat ([clothing.md](clothing.md)).
- [ ] No padded 1940s shoulders; men's jackets have natural shoulders and a high three-button front ([clothing.md](clothing.md)).
- [ ] Women's hems at or just below the knee, never mid-thigh; women in slacks only for sport and outdoors, not in town ([clothing.md](clothing.md)).
- [ ] Ordinary women do not wear black fishnet stockings ([clothing.md](clothing.md)).
- [ ] Not every wrist has a watch: the pocket watch is the default for men of every age, the strap watch for younger men only ([clothing.md](clothing.md); [personal-possessions.md](personal-possessions.md)).
- [ ] No shoulder-strap handbags of later styles ([personal-possessions.md](personal-possessions.md)).
- [ ] Show wear: shine on serge elbows, wilted collars late in the day, patched overalls, darned stockings ([clothing.md](clothing.md)).
- [ ] Protective gear is scarce and worn badly; no hard hats on Chicago construction workers, no hi-visibility colours ([protective-equipment.md](protective-equipment.md); [occupational-equipment.md](occupational-equipment.md)).
- [ ] No laminated ID cards, lanyards or modern patches ([occupational-equipment.md](occupational-equipment.md); [security-and-investigation.md](security-and-investigation.md)).
- [ ] No pinstripes as villainy shorthand; narrow stripes were ordinary business wear ([clothing.md](clothing.md); see also `../game-design-implications/clothing.md`).

### Vehicles and transport

- [ ] No badges, marque emblems, hood mascots, scripts or signature radiator outlines; plain rectangular shells with a honeycomb or slatted core ([transportation.md](transportation.md); `docs/art/in-world-names.md`).
- [ ] Nickel plate, not chrome everywhere ([transportation.md](transportation.md)).
- [ ] No sealed-beam headlamps, turn signals, built-in trunks or streamlined bodies ([transportation.md](transportation.md)).
- [ ] The newer low-priced car type appears only from December 1927 ([transportation.md](transportation.md)).
- [ ] Motorcycles have a rear drum brake only (front brakes from 1928 models) and no tank lettering ([transportation.md](transportation.md)).
- [ ] Bicycles without balloon tires as the norm ([transportation.md](transportation.md)).
- [ ] Licence plates are plain stamped steel with numbers and a state abbreviation, not a real plate design; no licence cards for private motorists. Note: whether Chicago licensed private drivers in 1927 is unresolved (EQ-COM-0072 against EQ-TRN-0051), so do not build a scene on either answer ([transportation.md](transportation.md); [communications.md](communications.md)).
- [ ] No radios in police cars ([occupational-equipment.md](occupational-equipment.md)).
- [ ] No orange lifesaving gear and no inflatable life jackets ([transportation.md](transportation.md); [survival-and-expedition.md](survival-and-expedition.md)).
- [ ] No red-and-white modern ambulance livery or paramedic uniforms ([medical-and-scientific.md](medical-and-scientific.md)).
- [ ] Period dirt: unpaved side streets, horse dung, coal smoke, mud on running boards ([transportation.md](transportation.md)).

### Technology and objects

- **Communications.** [ ] No dial on every telephone, no one-piece handset, no coiled cords ([communications.md](communications.md)). [ ] No small plug-in table radio with one knob, lit dial window or power cord as the only connection ([communications.md](communications.md)). [ ] No handheld transceivers, walkie-talkies or microphone-centred amateur stations ([communications.md](communications.md); [occupational-equipment.md](occupational-equipment.md)). [ ] No flashbulbs in polished reflectors; press flash is powder in a trough, with smoke ([communications.md](communications.md)). [ ] A 35 mm camera at the eye or a long telephoto lens only rarely, for an enthusiast ([communications.md](communications.md)).
- **Domestic.** [ ] No fluorescent tubes, recessed lighting or modern rectangular switch plates ([domestic-and-institutional.md](domestic-and-institutional.md)). [ ] No freezer compartments, chrome or rounded 1930s to 1950s appliance styling; the drum-top refrigerator only from late 1927 and only in wealthy homes or shop windows ([domestic-and-institutional.md](domestic-and-institutional.md)). [ ] No push-button elevators or air-conditioned hotel rooms ([domestic-and-institutional.md](domestic-and-institutional.md)). [ ] Working-class rooms are not furnished like bungalows: bathrooms, furnaces and refrigerators belong to the better-off ([domestic-and-institutional.md](domestic-and-institutional.md)).
- **Medical and scientific.** [ ] No plastic syringes, folding tubular wheelchairs, digital displays or oscilloscope screens; no latex or nitrile gloves; adhesive bandages are not the default dressing ([medical-and-scientific.md](medical-and-scientific.md)). [ ] Stethoscopes are not draped round the neck in the street ([medical-and-scientific.md](medical-and-scientific.md)).
- **Security and forensics.** [ ] No modern deadbolt thumb-turns, laminated padlocks, keypads, keycards, electronic safes, motion sensors, CCTV or strobes ([security-and-investigation.md](security-and-investigation.md)). [ ] No hinged or plastic handcuffs ([security-and-investigation.md](security-and-investigation.md)). [ ] No plastic evidence bags, crime-scene tape, fluorescent powders, comparison microscopes or polygraphs in Chicago police settings ([security-and-investigation.md](security-and-investigation.md)).
- **Protective.** [ ] No wraparound plastic safety glasses, auto-darkening welding masks, clear face shields, disposable paper dust masks, twin-cartridge half-masks or modern breathing sets ([protective-equipment.md](protective-equipment.md)). [ ] No external armour carriers or lettered panels; no visored helmets on police ([protective-equipment.md](protective-equipment.md)).
- **Weapons.** [ ] No plastic, matte-black coatings, rails or optics on handguns; no nylon holsters, speed-loaders or magazine pouches ([firearms.md](firearms.md)). [ ] No plastic shotgun shells; no telescopes on ordinary hunting rifles ([firearms.md](firearms.md)). [ ] The 1921-pattern submachine gun has a finned barrel and a vertical fore-grip and is rare: not in citizens' hands, not in every gangster scene, no later plain-barrel or stick-magazine models ([firearms.md](firearms.md)). [ ] A large .45 automatic is not every detective's gun ([firearms.md](firearms.md)). [ ] No handguns displayed in shop windows (continuity unverified) ([firearms.md](firearms.md)). [ ] No pocket clips, thumb studs, black coatings, nylon sheaths or serrated tactical edges on knives; no switchblade imagery; no Second World War knives ([edged-weapons.md](edged-weapons.md)). [ ] Daggers are not default gangster props; sword canes are curiosities, never on a detective's arm ([edged-weapons.md](edged-weapons.md)).
- **Personal.** [ ] No ballpoint or click pens, hinged-lid windproof lighters, plastic disposable lighters, credit cards, boxed tissues or zip-top bags ([personal-possessions.md](personal-possessions.md)). [ ] No small-size modern banknotes; notes are large ([personal-possessions.md](personal-possessions.md)).
- **Expedition.** [ ] No frame packs, hip belts, mesh pockets, bright colours, propane cylinders, LED or plastic lights, modern climbing harnesses or helmets, freeze-dried food ([survival-and-expedition.md](survival-and-expedition.md)).
- **Occult.** [ ] No branded talking boards or plastic planchettes; no glowing or electric crystal balls; no modern boxed tarot kits; no pentagram-heavy "black magic" décor; no Gothic candle-forest seance rooms; the period setting is a parlour with a red lamp ([occult-and-ceremonial.md](occult-and-ceremonial.md)).

### Signage, lettering and marks

- [ ] Generated images carry **no readable text**. Needed lettering is added afterwards by hand under ART-ORIG-012 (a) ([communications.md](communications.md); `docs/art/in-world-names.md`).
- [ ] No real brand, maker's mark, roll-mark, model name, label, trademark or logo on any object; plates and labels are blank, illegible, or carry an approved in-world name (every brief).
- [ ] Mastheads only The Lakefront Clarion or The Evening Lantern; no real masthead, no Tribune Tower and no white terracotta clock tower: use the Clarion Tower ([communications.md](communications.md)).
- [ ] No real call letters, telegraph-company logos or liveries; the two telegraph companies get distinct invented colour schemes ([communications.md](communications.md)).
- [ ] No real city seal, police department insignia, federal eagle, agency mark or union lettering; police stars, agency badges and seals are invented and generic ([occupational-equipment.md](occupational-equipment.md); [security-and-investigation.md](security-and-investigation.md)).
- [ ] No real fraternal or esoteric emblems, crosses, squares and compasses, apron designs or uniform patterns; invent plain insignia ([edged-weapons.md](edged-weapons.md); [occult-and-ceremonial.md](occult-and-ceremonial.md)).
- [ ] No real currency portraits, seals or serial formats; invented vignettes and coin designs ([personal-possessions.md](personal-possessions.md)).
- [ ] No protected red cross emblem on first-aid gear ([survival-and-expedition.md](survival-and-expedition.md)).
- [ ] No real book titles or covers for occult books; invented titles only ([occult-and-ceremonial.md](occult-and-ceremonial.md)).
- [ ] No recognisable real buildings or collections (hotels, theatres, university quadrangles, institutional headquarters, museum rooms); original period architecture only ([domestic-and-institutional.md](domestic-and-institutional.md); [medical-and-scientific.md](medical-and-scientific.md); [occult-and-ceremonial.md](occult-and-ceremonial.md); [protective-equipment.md](protective-equipment.md)).
- [ ] Rate boards, lot cards, notices and permits show unreadable figures or no text ([communications.md](communications.md); [edged-weapons.md](edged-weapons.md); [domestic-and-institutional.md](domestic-and-institutional.md)).

### People and social defaults

- [ ] No real people, including gangsters, police officials, performers and mediums ([firearms.md](firearms.md); [security-and-investigation.md](security-and-investigation.md); `docs/art/in-world-names.md`).
- [ ] Never the razor caricature; no "voodoo" imagery applied to African American religious life; Pullman porters and other workers shown as skilled and dignified; candle shops and storefront churches shown as cared-for neighbourhood places, not sinister ([edged-weapons.md](edged-weapons.md); [occult-and-ceremonial.md](occult-and-ceremonial.md); [occupational-equipment.md](occupational-equipment.md)).
- [ ] Expedition workers are skilled, paid participants, never scenery ([survival-and-expedition.md](survival-and-expedition.md)).
- [ ] Real religious objects never appear as occult props, trophies or threats ([occult-and-ceremonial.md](occult-and-ceremonial.md); ART-ORIG-016).
- [ ] Weapons and security objects are shown at rest or as evidence, never in use against people or locks ([edged-weapons.md](edged-weapons.md); [security-and-investigation.md](security-and-investigation.md)).

## 5. Recurring cast props

Historical context only. **This section changes no canon.** The canonical props, signature marks and accents are those in `docs/art/recurring-character-bible.md` and the text-only reference-sheet briefs R-01 to R-07 in `docs/art/regeneration-briefs-2026-12-03.md`. Where a brief and the bible differ, the bible wins. Where no brief describes a canonical prop, that is a research gap, not a reason to change the prop.

### RC-01 Eleanor Voss (electrical engineer, licensed amateur radio operator)

| Canonical prop | Period-accurate form in the briefs | Source |
|---|---|---|
| Burgundy cloche (signature) | High bell crown pulled to the eyebrows, narrow brim turned down at the front or rolled at the back, grosgrain band with a pleated rosette or cockade. Felt in winter, straw in summer. The burgundy colour is canon and is not changed | [clothing.md](clothing.md), EQ-CLO-0027 |
| Electrical meter | A polished hardwood box with a hinged lid, large white scale, knife-edge pointer and mirror strip, two brass binding posts and a leather strap; or a two-inch round nickel radio battery meter with a black face on a cord. The pocket meter fits the leather satchel of brief R-01; the box meter is carried by its own strap | [medical-and-scientific.md](medical-and-scientific.md), EQ-MED-0051, EQ-MED-0054 |
| Insulated tools | Forged side-cutting pliers with black rubber grips. The advertised voltage rating is a period claim, not protection | [occupational-equipment.md](occupational-equipment.md), EQ-OCC-0015 |
| Notebook; logs every odd signal in a cloth-bound book | A cloth-bound log book open with a pencil, beside a printed list of stations | [communications.md](communications.md), EQ-COM-0028, EQ-COM-0032 |
| Radio (amateur station; headphones) | A desk by a window: open breadboard transmitter with copper-tube coils, glowing tubes, needle meters and an open-frame key; a black-panelled receiver with dials and head phones; a framed licence with no readable text; the aerial lead-in through a porcelain insulator. Not a microphone-centred voice set, not a handheld transceiver | [communications.md](communications.md), EQ-COM-0030, EQ-COM-0031 |
| Circuit drawings | Blue prints with white lines, tracing cloth | [occupational-equipment.md](occupational-equipment.md), EQ-OCC-0014 |

Gap: women's everyday wool coats are not described in the clothing brief.

### RC-02 Jack Mercer (private investigator, former newspaper researcher)

| Canonical prop | Period-accurate form in the briefs | Source |
|---|---|---|
| Brown fedora worn tipped back (signature) | Felt hat with a crown about 5.5 inches and a centre crease, brim about 2.5 inches, a wide ribbon band with a flat side bow. Fur felt looks smooth and velvety, cheap wool felt coarse. Avoid wide 1940s brims, which push him toward the noir veteran the bible rules out | [clothing.md](clothing.md), EQ-CLO-0006 |
| Notebook and pencil | A small cloth pocket diary or memo book about 3½ by 5½ inches with a pencil in the spine loop; or a slim plated automatic pencil | [personal-possessions.md](personal-possessions.md), EQ-PER-0043, EQ-PER-0044; [communications.md](communications.md), EQ-COM-0047 |
| Camera when relevant | A folding roll-film camera: slim black body on a hinged bed, black leather bellows, small nickel shutter, wire-frame or brilliant finder. The brief names it as plausible for RC-02. Night work with a press camera and flash powder belongs to a newspaper photographer | [communications.md](communications.md), EQ-COM-0051 |
| Matchbooks (collection) | Folded matchbooks whose covers carry invented venue names; no readable text in generated art (brief R-02 agrees) | [personal-possessions.md](personal-possessions.md), EQ-PER-0025 |
| Practical wool suit and overcoat | Three-button business suit with cuffed trousers; long wool overcoat | [clothing.md](clothing.md), EQ-CLO-0001, EQ-CLO-0013 |
| Not invariably armed | Consistent with the firearms brief: a large .45 automatic is not every detective's gun, and in the city guns are mostly out of sight | [firearms.md](firearms.md) |

Open: whether Jack wears a wristwatch or a pocket watch is owner decision OD-EQ-08 in `../research-status.md`. The briefs say strap watches suit younger men and pocket watches are the default; neither is canon until the owner decides.

### RC-03 Isaiah Brooks (pianist and bandleader)

| Canonical prop | Period-accurate form in the briefs | Source |
|---|---|---|
| Round wire spectacles (signature) | Round lenses in thin wire or gold-filled frames. The brief defers to canon | [personal-possessions.md](personal-possessions.md), EQ-PER-0038 |
| Immaculate three-piece suit, bottle-green accent | Three-button suit with a matching vest and watch chain. The brief's usual suit colours are greys, browns and navy; the bottle green is a canonical accent and reviewers should not "correct" it | [clothing.md](clothing.md), EQ-CLO-0001 |
| Watch chain (brief R-03) | Open-face pocket watch, gold-filled or nickel case, bow ring on a chain to the vest | [personal-possessions.md](personal-possessions.md), EQ-PER-0016 |
| Felt hat outdoors | As RC-02's hat, in his own colour | [clothing.md](clothing.md), EQ-CLO-0006 |
| Music folio | A flat seal-grain music case with buckled straps and gilt initials (invented initials, illegible) | [personal-possessions.md](personal-possessions.md), EQ-PER-0014 |
| Instrument only when the scene calls for it | The instrument is the musician's own; the piano belongs to the venue. Dinner jacket for evening work. No union lettering | [occupational-equipment.md](occupational-equipment.md); [clothing.md](clothing.md), EQ-CLO-0033 |
| Phonograph records of other people's music | Black shellac discs in plain brown paper sleeves; labels as plain coloured circles with no readable text | [communications.md](communications.md), EQ-COM-0062 |

### RC-04 Isabel Reyes (architectural draftswoman)

| Canonical prop | Period-accurate form in the briefs | Source |
|---|---|---|
| Rolled architectural drawings (signature) | Blue prints with white lines and rolls of tracing cloth; no readable text | [occupational-equipment.md](occupational-equipment.md), EQ-OCC-0014 |
| Pencil (behind her ear); ruler | Boxwood triangular scales and celluloid triangles with a faint amber tint; a flat black case of nickel-silver compasses, dividers and ruling pens; a ten-inch slide rule in a dark sleeve | [occupational-equipment.md](occupational-equipment.md), EQ-OCC-0011 to EQ-OCC-0013 |
| Survey notebook; survey scenes | Transit, builder's level and plane table on wooden tripods. The brief notes the instruments are likely her employer's; this is an open owner question (OD-GDI-10 in the design report) | [medical-and-scientific.md](medical-and-scientific.md), EQ-MED-0042 to EQ-MED-0046 |
| Bicycle (cycles across the city) | Drop frame with a skirt guard, coaster brake hub, sprung leather saddle; balloon tires not yet usual | [transportation.md](transportation.md), EQ-TRN-0014 |
| Cloche outdoors | As RC-01's cloche, in her own colour | [clothing.md](clothing.md), EQ-CLO-0027 |

Gap: gold drop earrings (her signature) have no brief or record. The bible's instruction not to infer her birthplace, citizenship history or accent applies to any prop choice.

### RC-05 Dr. Lillian Chen (physician and researcher)

| Canonical prop | Period-accurate form in the briefs | Source |
|---|---|---|
| Leather physician's bag (signature) | A black bag 15 to 18 inches long, club-style on a hinged frame or a deeper emergency bag, pebbled or creased cowhide, brass or nickel clasp; inside, loops of small stoppered bottles, a pocket instrument roll, a folded stethoscope, a thermometer case and paper-wrapped dressings. No marks, or a blank brass plate | [medical-and-scientific.md](medical-and-scientific.md), EQ-MED-0001 to EQ-MED-0003 |
| Stethoscope | Black hard-rubber bell or flat nickel chest piece, nickel ear tubes, dark rubber tubing; folded in a pocket or the bag, round the neck only while examining | [medical-and-scientific.md](medical-and-scientific.md), EQ-MED-0004 |
| Slim round gold-rimmed spectacles (signature) | Round lenses in gold-filled frames | [personal-possessions.md](personal-possessions.md), EQ-PER-0038 |
| Fountain pens (collects them) | Flat-topped barrels in black hard rubber, jade green, orange-red or mottled finishes, gold lever and clip; women's pens sometimes with a ring for a black silk neck ribbon | [personal-possessions.md](personal-possessions.md), EQ-PER-0042 |
| Clinical notebook | As RC-02's pocket diary or memo book | [personal-possessions.md](personal-possessions.md), EQ-PER-0044 |

Gaps: the ivory clinical coat, the specimen case and the tennis racket have no brief or record.

### RC-06 Professor Edmund Hale (retired professor of comparative history)

| Canonical prop | Period-accurate form in the briefs | Source |
|---|---|---|
| Battered field glasses (birdwatching) | Black leather-covered Porro prism binoculars, worn strap, brass showing at worn edges; for his battered pair, a mended strap and a scratched objective rim. A good prism glass cost more than a week's skilled wage, so a battered pair suggests long use or an old institutional post (a proposal, not canon) | [survival-and-expedition.md](survival-and-expedition.md), EQ-EXP-0044 |
| Walking stick (outdoor look) | A plain dark crook or knob handle, a metal collar and a rubber tip (the tip is inferred). The ordinary walking stick is the default; never a sword cane | [personal-possessions.md](personal-possessions.md), EQ-PER-0041; [edged-weapons.md](edged-weapons.md) |
| Flat cap (outdoor look) | Full soft crown pulled forward over a short stiff visor, grey or brown tweed. The brief associates the cap with workmen, boys and drivers; on Hale with a field coat it reads as country walking dress. Canon is unchanged | [clothing.md](clothing.md), EQ-CLO-0008 |
| Tweed three-piece with watch chain (indoor look) | Three-button suit with matching vest; open-face pocket watch on a chain | [clothing.md](clothing.md), EQ-CLO-0001; [personal-possessions.md](personal-possessions.md), EQ-PER-0016 |
| Half-moon reading glasses (indoor look) | The briefs describe round wire or gold-filled spectacles and pince-nez only | [personal-possessions.md](personal-possessions.md), EQ-PER-0038 |
| Annotated notebook | As RC-02's pocket diary or memo book | [personal-possessions.md](personal-possessions.md), EQ-PER-0044 |

Gaps: half-moon reading glasses are canonical but not yet documented in the personal-possessions evidence; the registry should confirm the form for 1927 without changing the canon. The beekeeping veil has no brief. The Hale orrery is an invented artifact in `docs/art/in-world-names.md` and is not one of his personal props in the bible. `../game-design-implications/personal-possessions.md` mentions an "RC-06-style pipe affect"; the bible gives him no pipe, so artists should not add one.

### RC-11 Rory Fenwick (former vaudeville illusionist, debunker of fraudulent mediums)

| Canonical prop | Period-accurate form in the briefs | Source |
|---|---|---|
| A coin walking across his knuckles (signature) | Worn copper cents, nickel five-cent pieces, silver dimes and quarters, a heavy silver dollar. All coin designs must be invented | [personal-possessions.md](personal-possessions.md), EQ-PER-0003 |
| Deck of cards | Linen-finish deck with an invented back design, worn at the corners, in a tuck box. Not a real or well-known later deck design | [personal-possessions.md](personal-possessions.md), EQ-PER-0051; [occult-and-ceremonial.md](occult-and-ceremonial.md) |
| Pocket knife for prising open cabinets | A jack knife, closed 3 to 4 inches, curved like a fat cigar, bone or stag handle with a blank shield inlay. A tool, never shown as a weapon; no pocket clips or thumb studs | [edged-weapons.md](edged-weapons.md), EQ-EDG-0001, EQ-EDG-0002 |
| Shirtsleeves rolled over a waistcoat; pinstripe suit for evenings | Narrow stripes were ordinary business wear, not villainy | [clothing.md](clothing.md), EQ-CLO-0001 |
| Scene props for exposing frauds (not canon props) | The seance cabinet, telescoping trumpet with a luminous band, tied slates and talking board he exposes; an investigator's control kit (a plain hinged box with a push contact wired to a bell, dry cells, rope, tape, sealing wax). The hidden wire in brief R-07 fits this world | [occult-and-ceremonial.md](occult-and-ceremonial.md), EQ-CER-0001 to EQ-CER-0009 |

Gap: his scrapbook of exposed hoaxes has no brief; any newspaper clippings in it use only the in-world mastheads, hand-lettered.

## 6. Proposed connections to the artwork production queue

**Proposals only.** Nothing here edits `docs/art/production-queue.json`, claims a task, or changes a seed brief. Seed briefs in the queue are provisional until expanded (`docs/art/production-workflow.md`), and the expansion step is where these equipment briefs would be used. Character-bearing tasks still require approved identities of every recurring character shown, and no queue task is approved until the owner records it in `approval-register.json`.

### 6.1 Existing queue tasks that would benefit from equipment briefs

| Queue IDs | Task | Equipment briefs to consult during expansion | Notes |
|---|---|---|---|
| AEV-ART-EQ-0001 | Period camera | [communications.md](communications.md) (box, folding, press and miniature cameras; flash powder) | Pick one documented type; the press camera with powder flash is the most legible 1927 image |
| AEV-ART-EQ-0002 | Investigator equipment | [security-and-investigation.md](security-and-investigation.md) (fingerprint kit, cuffs, exhibits, agency credentials), [communications.md](communications.md) (notebook, folding camera), [personal-possessions.md](personal-possessions.md) (magnifier, pocket diary) | Private agency badge never a star; invented agency name only |
| AEV-ART-EQ-0003 | Electrical engineer toolkit | [medical-and-scientific.md](medical-and-scientific.md) (portable meter, galvanometer, Wheatstone bridge, battery meter), [occupational-equipment.md](occupational-equipment.md) (insulated pliers, lineman's kit), [communications.md](communications.md) (amateur station) | Consistent with RC-01's props in [section 5](#5-recurring-cast-props); ownership open (OD-GDI-10) |
| AEV-ART-EQ-0004 | Aviator equipment | [protective-equipment.md](protective-equipment.md) (flying helmet, aviation goggles), [transportation.md](transportation.md) (mail plane, airfield) | `../game-design-implications/survival-and-expedition.md` notes the 1926 Arctic flight kits as a planning model for RC-07; proposal only |
| AEV-ART-EQ-0005 | Expedition equipment | [survival-and-expedition.md](survival-and-expedition.md) | Show the outfit arriving by vehicle, wagon or pack animal; no real cultures' objects |
| AEV-ART-EQ-0006 | Medical equipment | [medical-and-scientific.md](medical-and-scientific.md) (bag and contents, diagnostics, first aid) | Fix the "Red Cross-type" wording first ([section 7](#7-policy-audit-of-the-brief-files)) |
| AEV-ART-EQ-0011 | Unidentified historical artifact | [occult-and-ceremonial.md](occult-and-ceremonial.md) (museums and collecting), `docs/art/in-world-names.md` invented artifacts | ART-ORIG-016 applies: an invented artifact only |
| AEV-ART-EQ-0007 to -0010, -0012; AEV-ART-MAG-0001, -0004, -0012, -0014 | Supernatural instruments and apparatus | [medical-and-scientific.md](medical-and-scientific.md) (electrical measurement, laboratory, spectroscope) as the period base | Only if the owner adopts OD-EQ-01 in `../research-status.md` (supernatural instruments built on 1927 instruments). Until then, no connection is proposed |
| AEV-ART-ENV-0001, -0002 | Chicago street, day and night | [transportation.md](transportation.md) (generic cars, streetcars, the L, horse wagons), [clothing.md](clothing.md), [occupational-equipment.md](occupational-equipment.md) (police signal box, fire alarm box), [communications.md](communications.md) (newsboys) | Vehicles as types with no badges |
| AEV-ART-ENV-0004, -0017 | Chicago river; Great Lakes waterfront | [transportation.md](transportation.md) (lake steamers, lifesaving gear), [survival-and-expedition.md](survival-and-expedition.md) (ring buoys) | Treat lake-steamer disaster history with care |
| AEV-ART-ENV-0005, -0006 | Jazz club; speakeasy | [occupational-equipment.md](occupational-equipment.md) (musicians), [domestic-and-institutional.md](domestic-and-institutional.md) (cabaret), [security-and-investigation.md](security-and-investigation.md) (flasks, near beer, Prohibition objects), [clothing.md](clothing.md) (dinner jackets, frocks) | Blank labels; no brand names on bottles |
| AEV-ART-ENV-0007 | Grand hotel ballroom | [domestic-and-institutional.md](domestic-and-institutional.md) (the Ashgrove), [clothing.md](clothing.md) (evening dress, furs) | Original architecture only |
| AEV-ART-ENV-0008, -0009 | University; research laboratory | [medical-and-scientific.md](medical-and-scientific.md) (laboratory, meteorology), [edged-weapons.md](edged-weapons.md) (fencing) | Calder University; not a recognisable real quadrangle |
| AEV-ART-ENV-0010, -0011 | Library; private study | [domestic-and-institutional.md](domestic-and-institutional.md) (card catalogues, wealthy furniture), [communications.md](communications.md) (filing), [personal-possessions.md](personal-possessions.md) | ENV-0011 already carries the ART-ORIG-016 dependency: invented artifacts only |
| AEV-ART-ENV-0012, -0013; AEV-ART-ACT-0003 | Railroad station; passenger train; train pursuit | [transportation.md](transportation.md) (coaches, sleepers, dining cars, luggage, baggage checks), [occupational-equipment.md](occupational-equipment.md) (railroad watch, lanterns, uniforms) | Porters as skilled, dignified workers; invented railroad monogram |
| AEV-ART-ENV-0014 | Industrial district | [occupational-equipment.md](occupational-equipment.md) (factory, trades), [protective-equipment.md](protective-equipment.md) (goggles worn badly), [domestic-and-institutional.md](domestic-and-institutional.md) (factory interiors) | Protective gear scarce and dirty |
| AEV-ART-ENV-0015; AEV-ART-ACT-0001 | Warehouse; warehouse confrontation | [security-and-investigation.md](security-and-investigation.md) (contraband scenes, locks), [survival-and-expedition.md](survival-and-expedition.md) (flashlights, lanterns), [firearms.md](firearms.md) (small, mostly hidden handguns), [edged-weapons.md](edged-weapons.md) | The 0.1 reference encounter is a 1927 warehouse; no submachine gun by default |
| AEV-ART-ENV-0016 | Residential neighborhood | [domestic-and-institutional.md](domestic-and-institutional.md) (furnish by class, coal delivery, iceman) | |
| AEV-ART-ENV-0018 | Airfield | [transportation.md](transportation.md) (mail planes, airfields), [protective-equipment.md](protective-equipment.md) (flying gear) | |
| AEV-ART-ACT-0002 | Automobile pursuit | [transportation.md](transportation.md) | Generic types; mud and period roads |
| AEV-ART-ACT-0004 | Criminal negotiation | [clothing.md](clothing.md), [security-and-investigation.md](security-and-investigation.md), [firearms.md](firearms.md) (social signals) | No real gangsters |
| AEV-ART-ACT-0005 | Crime scene investigation | [security-and-investigation.md](security-and-investigation.md) (crime scene, exhibits), [communications.md](communications.md) (press camera and powder flash), [medical-and-scientific.md](medical-and-scientific.md) (physician's bag) | No crime-scene tape or plastic evidence bags |
| AEV-ART-ACT-0006 | Private gathering infiltration | [clothing.md](clothing.md) (dress as access), [domestic-and-institutional.md](domestic-and-institutional.md), [occult-and-ceremonial.md](occult-and-ceremonial.md) (seance rooms) | |
| AEV-ART-ACT-0007, -0009 | Structural collapse rescue; civilian protection | [protective-equipment.md](protective-equipment.md) (respirators, rescue squads), [medical-and-scientific.md](medical-and-scientific.md) (stretchers, ambulances), [survival-and-expedition.md](survival-and-expedition.md) (flashlights) | Masks only on a rescue squad |
| AEV-ART-ACT-0011, -0014 | Unfamiliar terrain expedition; expedition return | [survival-and-expedition.md](survival-and-expedition.md) | Real cultures only with owner sign-off (ART-ORIG-016) |
| AEV-ART-CHR-0003, -0008, -0013; AEV-ART-CHR-0005, -0010, -0015 | Professional clothing and professional action for RC-01 to RC-03 | [clothing.md](clothing.md), [occupational-equipment.md](occupational-equipment.md), [section 5](#5-recurring-cast-props) | Bible governs; props from section 5 as historical check only |
| AEV-ART-CHR-0016 to -0020 | Clara Whitmore (RC-07) | [protective-equipment.md](protective-equipment.md) (flying helmet, goggles), [survival-and-expedition.md](survival-and-expedition.md) | Her face and age are pending portrait reconciliation |
| AEV-ART-FU-0007 to -0010; AEV-ART-BRAND-0007 | Reference sheets for RC-04, RC-05, RC-06, RC-11; ensemble (briefs R-04 to R-08) | [section 5](#5-recurring-cast-props) | Reviewer check against period forms; the R briefs are not changed |
| AEV-ART-MAG-0017 | Research notebook | [personal-possessions.md](personal-possessions.md) (pocket diaries), [communications.md](communications.md) (log books, carbons) | |
| AEV-ART-CARD-0014 | Just What I Needed | [personal-possessions.md](personal-possessions.md) | The card's mechanics are unresolved (see the design report on Prepared Focus); art can show an ordinary 1927 object produced at the right moment |

### 6.2 New assets that could be added later

Proposed for the owner. No IDs are assigned; if accepted, the queue maintainer would assign them in the `followup` batch pattern. All would be text-only, unlettered, and internal reference unless the owner decides otherwise.

1. **Generic vehicle type sheet**: old and new low-priced cars, medium and luxury cars, taxicab, light truck, horse wagon, streetcar, L car, motorcycle with sidecar, bicycle, all unbadged ([transportation.md](transportation.md)). Serves every street, pursuit and travel task, and makes the "types, not makes" rule visible to artists.
2. **Street furniture and public communication sheet**: police signal box, fire alarm box, pay station, newsstand, alarm gong, gas pump with visible-measure cylinder ([occupational-equipment.md](occupational-equipment.md), [communications.md](communications.md), [security-and-investigation.md](security-and-investigation.md), [transportation.md](transportation.md)).
3. **Dress silhouette sheet**: men's business, work, winter and rain dress; women's day frock, house dress, cloche, rainwear and furs; children ([clothing.md](clothing.md)). Serves the CHR professional-clothing tasks without touching faces.
4. **Household by class sheet**: a working-class kitchen and front room against a bungalow and a wealthy interior ([domestic-and-institutional.md](domestic-and-institutional.md)).
5. **Paper trail and credentials prop sheet**: a generic police star, a private agency wallet and shield, a telegram in its window envelope, carbons, a baggage check, a prescription stub book, a warehouse certificate, a licence card. Lettering hand-added with invented names only ([security-and-investigation.md](security-and-investigation.md), [communications.md](communications.md), [transportation.md](transportation.md)). Supports investigation scenes and the paper-trail pattern in the design report.
6. **Seance and debunking prop sheet**: cabinet, trumpet, slates, a generic talking board, crystal, investigator's control kit; for RC-11 scenes ([occult-and-ceremonial.md](occult-and-ceremonial.md)). No real trademarks or order emblems.
7. **Protective gear as actually worn**: goggles on foreheads, respirators round necks, a rescue squad in masks beside unmasked bystanders ([protective-equipment.md](protective-equipment.md)).
8. **Physician's bag open** and **expedition outfit laid out**: as expansions of AEV-ART-EQ-0006 and AEV-ART-EQ-0005 rather than new tasks ([medical-and-scientific.md](medical-and-scientific.md), [survival-and-expedition.md](survival-and-expedition.md)).
9. **Equipment or ledger cards** (conditional). Card art for equipment only if the owner decides how equipment appears in play (OD-GDI-01 and OD-GDI-03 in [`../game-design-implications/README.md`](../game-design-implications/README.md)) and which card or ledger entries exist. Candidate concepts already in `design/cards/artifact-collective-history-catalog-001.md` (for example H006 The Inherited Instrument, H010 Letters of Introduction, H011 The Dispatch Desk) and the illustrative card names in the workstream proposal files are unapproved, so no card art is proposed yet.
10. **Weapons at rest** (conditional). A museum-label sheet of the police revolver, a pocket revolver in a drawer, shotguns in a station rack and a cased long gun ([firearms.md](firearms.md)), only after the owner decides whether distinctive real-product silhouettes count as marks (finding R-1 in [section 7](#7-policy-audit-of-the-brief-files)).

## 7. Policy audit of the brief files

Audit of the thirteen brief files against ART-ORIG-015 (real names, marks, mastheads, landmarks, vehicle badges, real people) and ART-ORIG-016 (sacred objects of real cultures). Line numbers refer to the files as they stood on 2026-12-04. Brief text is likely to be pasted into prompts, so a real name in descriptive text is a risk even where the brief says not to letter it.

**Status (review EQT-056, R3-12, 2026-12-04).** A search of the brief files on 2026-12-04 found none of the F-items' wording; every Fix item and every Review item has been applied or marked in the brief files, by the EQT-040 and EQT-041 fix passes (see those reviews' resolution sections). R-1 and R-2 remain open as owner decision OD-EQ-11, and R-3 to R-6 still need owner sign-off before any art is made. No ART-ORIG-015 or ART-ORIG-016 problem remains in descriptive brief text. Line numbers below refer to the files before those fixes.

**Severity.** *Fix*: a real name or protected mark sits in descriptive text and would likely reach a prompt. *Review*: needs owner sign-off or a judgement call. *Note*: a real name appears only inside a prohibition ("do not show X"); acceptable for reviewers, but keep it out of prompt text.

No real people, real newspaper mastheads, real vehicle badges or real hotel, theatre or university names were found in descriptive text.

### Fix

| # | File:line | Finding | Suggested fix | Status (EQT-056 R3-12) |
|---|---|---|---|---|
| F-1 | [communications.md](communications.md):149 | Heading "Leica-type camera" names a real camera brand | "Miniature 35 mm camera (EQ-COM-0054)" | **Resolved.** Heading now "Compact 35 mm roll-film camera (EQ-COM-0054)" (EQT-040 fixes, R1-19). |
| F-2 | [domestic-and-institutional.md](domestic-and-institutional.md):40 | "The GE-type drum-top cabinet" names a real manufacturer | "The drum-top cabinet (compressor housed on top)" | **Resolved.** Now "a refrigerator with the cooling unit on top" (EQT-041 fixes, R2-13). |
| F-3 | [medical-and-scientific.md](medical-and-scientific.md):40 | "Red Cross-type outfit" names a real organisation whose emblem is legally protected | "First-aid packet" or "sling-diagram packet" | **Resolved.** Now "First-aid outfit" (EQT-041 fixes, §6.2). |
| F-4 | [medical-and-scientific.md](medical-and-scientific.md):38 | "A painted cross on a plain white disc": colour unstated, so a generator may produce a red cross on white, the protected emblem ([survival-and-expedition.md](survival-and-expedition.md):60 already forbids it) | Specify a non-red mark, or "a plain in-world mark", and add "no red cross emblem" | **Resolved.** The cross is now green, with "no red cross on white, which is a protected emblem" (EQT-041 fixes, §6.2). |
| F-5 | [firearms.md](firearms.md):24, 25, 150, 159 | "Thompson" and the heading "Thompson Model of 1921" name a real product in descriptive text | "1921-pattern submachine gun (EQ-ARM-0028)" in headings and anachronism lines; keep the model name in the registry only | **Resolved.** Now "compact submachine gun of the early 1920s" and "drum-fed submachine gun" (EQT-041 fixes, R2-13). |
| F-6 | [transportation.md](transportation.md):22, 42 | Invented names "Lakefront Cab Co.", "Ashgrove Dairy" and "Calder Coal & Ice" are not in the approved list in `docs/art/in-world-names.md`. "Ashgrove" is the approved name of the hotel; reusing it for a dairy blurs the world | Leave the lettering blank until the owner approves names, or propose them for `in-world-names.md` and the AEV-ART-FU-0005 clearance search | **Resolved.** The three names were removed and the signage left unlabelled or illegible (EQT-041 fixes, §6.2). "Ashgrove" now names only the hotel. |
| F-7 | [survival-and-expedition.md](survival-and-expedition.md):25 | "Duluth-style pack sack" uses a name also used by a current pack maker | "Portage pack sack with a tumpline" | **Resolved.** Now "canvas portage pack" (EQT-041 fixes, R2-13). |

### Review

| # | File:line | Finding | Suggested action | Status (EQT-056 R3-12) |
|---|---|---|---|---|
| R-1 | [firearms.md](firearms.md):71 to 75, 77 to 80, 82 to 85, 150 to 155 | The service .45, the "imported toggle-action pistol", the "large imported holster-stock pistol" and the 1921-pattern submachine gun are described closely enough to be single identifiable real products. The policy bans "signature grilles" for vehicles; it does not say whether a distinctive product silhouette counts as a mark for other objects | Owner decision (relates to OD-EQ-11, invented gunmaker names). Historical accuracy needs the forms; if silhouettes count, describe them more generically | **Marked, decision open.** An OD-EQ-11 note now precedes the service .45 entry (covering EQ-ARM-0011 to -0013) and the submachine-gun entry (EQT-041 fixes, §6.2). The owner decision is still pending. |
| R-2 | [transportation.md](transportation.md):14, 16 | The old and new low-priced car types track single real models closely; the December 1927 "new type" with a "rounded radiator shell" is effectively one maker's car | Blend features across makes and avoid a recognisable radiator outline, as `in-world-names.md` requires | **Marked, decision open.** An OD-EQ-11 note (by extension to vehicles) precedes the low-priced car entries and asks for generic silhouettes (EQT-041 fixes, §6.2). |
| R-3 | [occult-and-ceremonial.md](occult-and-ceremonial.md):26 | The storefront church shows a Bible, a table altar, candles and a devotional print. It sits outside the "owner sign-off required" note, which covers only the religious-objects section (line 46) | Apply the owner sign-off requirement to this scene too (scope question OD-EQ-06) | **Resolved.** The storefront church now carries the OD-EQ-06 sign-off note (EQT-041 fixes, §6.2). |
| R-4 | [security-and-investigation.md](security-and-investigation.md):114 | Sacramental wine in a sacristy is a sacred object of a real tradition. Dignity is asked for, but owner sign-off (ART-ORIG-016) is not mentioned | Add the owner sign-off requirement (OD-EQ-06) | **Resolved.** The sacramental-wine text now says it needs owner sign-off under ART-ORIG-016 and OD-EQ-06 (EQT-040 coordinator follow-ups). |
| R-5 | [domestic-and-institutional.md](domestic-and-institutional.md):57 | "Religious pictures" as working-class household furnishing. ART-ORIG-016 lists décor among prohibited uses, though a family's own devotional pictures are not curios | Owner judgement under OD-EQ-06; meanwhile prefer family photographs, or apply sign-off | **Resolved pending owner judgement.** The religious pictures now carry the OD-EQ-06 sign-off note and show family photographs meanwhile (EQT-041 fixes, §6.2). |
| R-6 | [survival-and-expedition.md](survival-and-expedition.md):13, 65 to 67 | A felt-tent expedition camp on the steppe, and an excavation with "local workers" and "foremen in headcloths", depict real cultures. Excavation imagery can also imply removal from sites, which ART-ORIG-016 names | Owner sign-off where a story needs it; excavations use survey plates and invented artifacts only | **Resolved.** ART-ORIG-016 / OD-EQ-06 sign-off notes were added to the Mongolian camp and the expedition scenes (EQT-041 fixes, §6.2). |
| R-7 | [occult-and-ceremonial.md](occult-and-ceremonial.md):42 | Heading "Theosophical headquarters" names a real institution as a depicted location (the text correctly asks for a generic library) | Retitle as "Esoteric society reading room"; keep the real name in the registry only | **Resolved.** Heading now "Esoteric society headquarters"; the real name stays in the registry only (EQT-041 fixes, §6.2). |
| R-8 | [protective-equipment.md](protective-equipment.md):18 | Foreign trophy helmets are described by nation; national insignia or decals are not excluded | Add "no insignia, decals or unit marks" | **Resolved.** The trophy helmets now show no national insignia, cockades, badges or unit markings (EQT-040 coordinator follow-ups). |
| R-9 | [personal-possessions.md](personal-possessions.md):9 | "Bakelite" was a trade name | "Early phenolic plastic", as [medical-and-scientific.md](medical-and-scientific.md):7 already says | **Resolved.** "Bakelite" was replaced; the materials line now reads "new cellulose plastics" (EQT-040 coordinator follow-ups). |
| R-10 | [occupational-equipment.md](occupational-equipment.md):46; [transportation.md](transportation.md):50 | "Pullman porters" and "Pullman sleeper" use a real company name as the period generic term ([protective-equipment.md](protective-equipment.md):65 uses Pullman as a district, which is geography and allowed) | Acceptable as description if nothing is lettered; for prompts, "sleeping-car porter" and "sleeping car" avoid the name | **Resolved.** Now "sleeping-car porters" and "Sleeping car" (EQT-040 coordinator follow-ups; EQT-041 R2-13). |

### Note (real names inside prohibitions)

These are correct instructions, but the names should stay in reviewer notes and out of prompt text: [communications.md](communications.md):179 (Tribune Tower); [occult-and-ceremonial.md](occult-and-ceremonial.md):5 (Ouija, Masonic, Odd Fellow and AMORC symbols), :65 (de Laurence; *The Sixth and Seventh Books of Moses*), :72 (Benin objects), :76 (branded Ouija boards); [edged-weapons.md](edged-weapons.md):70 (squares and compasses); [protective-equipment.md](protective-equipment.md):49 (Chicago Fire Department, as a research instruction).

### Outside the brief files

Registry record titles carry real maker and model names by design (for example EQ-CER-0006, a named talking-board maker); several briefs already say those titles are for researchers only. The game design proposal files also use real names as research shorthand; that question is OD-GDI-08 in [`../game-design-implications/README.md`](../game-design-implications/README.md).

## Related

- Game design implications report: [`../game-design-implications/README.md`](../game-design-implications/README.md).
- Artwork policy and names: `docs/website/original-artwork-policy.md`, `docs/art/in-world-names.md`.
- Character canon and reference-sheet briefs: `docs/art/recurring-character-bible.md`, `docs/art/regeneration-briefs-2026-12-03.md`.
- Queue and workflow: `docs/art/production-queue.json`, `docs/art/production-workflow.md`.
