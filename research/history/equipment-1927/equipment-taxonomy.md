# Equipment taxonomy

Status: program standard, 2026-12-04. The `category` of every registry record is one of these workstreams. Subcategories are free text, but use the suggested ones where they fit, so that records from different researchers group together.

| Workstream (`category`) | Prefix | Directory | Suggested subcategories |
|---|---|---|---|
| `clothing` | CLO | `clothing/` | menswear, womenswear, childrenswear, formalwear, workwear, uniforms, outerwear, rainwear, sportswear, underwear, headwear, footwear, gloves, accessories, jewelry-and-watches, eyewear, grooming-and-cosmetics, textiles, tailoring |
| `firearms` | ARM | `firearms/` | revolvers, semiautomatic-pistols, sporting-rifles, military-rifles, shotguns, automatic-weapons, accessories-and-cases, ammunition-commerce, antique-firearms |
| `edged-weapons` | EDG | `edged-weapons/` | pocketknives, utility-and-hunting-knives, military-knives-and-bayonets, swords-and-sabers, fencing, walking-sticks-and-canes, blunt-implements, razors, machetes |
| `protective-equipment` | PRO | `protective-equipment/` | body-armor, helmets, eye-protection, respiratory, hand-protection, industrial-clothing, firefighting, sporting-protection, motoring-and-aviation |
| `survival-and-expedition` | EXP | `survival-and-expedition/` | shelter, bedding, packs-and-trunks, water, cooking-and-fire, lighting, navigation, optics, rope-and-climbing, winter-travel, fishing-and-hunting, signaling-and-lifesaving, provisions |
| `occupational-equipment` | OCC | `occupational-equipment/` | police, investigation, press, medicine, science-and-engineering, trades, factory, railway, maritime, agriculture, mining, construction, fire-service, office, retail, entertainment, domestic-service, clergy, chauffeuring |
| `communications` | COM | `communications/` | telephone, telegraph, radio, writing-and-office, photography, sound-recording, film, printing, reference-and-directories, identity-documents |
| `medical-and-scientific` | MED | `medical-and-scientific/` | physician-kit, first-aid, diagnostics, surgery, mobility-and-prosthetics, laboratory, optics, measurement, surveying, geology-and-archaeology, meteorology, electrical-measurement |
| `transportation` | TRN | `transportation/` | automobiles, motorcycles, bicycles, trucks, rail, watercraft, aircraft, horse-drawn, luggage, motorist-equipment, fuel, travel-documents, maps |
| `personal-possessions` | PER | `personal-possessions/` | money-and-wallets, bags, timekeeping, smoking, keys, toiletries, eyewear, umbrellas-and-canes, stationery, cards-and-identity, books, games-and-music, religious-personal, keepsakes, household-repair |
| `security-and-investigation` | SEC | `security-and-investigation/` | locks, safes-and-vaults, alarms, restraints, forensics, credentials, document-security, prohibition-commerce, contraband-categories |
| `occult-and-ceremonial` | CER | `occult-and-ceremonial/` | spiritualism, divination, esoteric-societies, religious-objects, ceremonial-clothing, amulets-and-talismans, manuscripts-and-books, collecting |
| `domestic-and-institutional` | DOM | `domestic-and-institutional/` | lighting, heating, cooking, refrigeration, sanitation, furniture, appliances, hotel, restaurant, hospital, office, factory, theater, club, station, ship |
| `historical-economics` | ECO | `historical-prices/` | wages, cost-of-living, credit, retail-channels (source and wage records only; prices for items stay with the item's workstream) |
| `character-profiles` | CHP | `character-profiles/` | possession profiles (`CP-NNN` records) and their sources |

## Boundary rules

Where an object fits two workstreams, it gets one record, in the workstream that owns its main use. Other workstreams link to it with a relationship.

- Clothing that is protective in an industrial sense (welding apron, firefighter's coat) goes to `protective-equipment`. Ordinary heavy coats stay in `clothing`.
- A police officer's revolver is a `firearms` record. The police occupational kit in `occupational-equipment` links to it.
- Luggage goes to `transportation` (subcategory `luggage`). Handbags, purses and briefcases go to `personal-possessions`.
- Cameras go to `communications`. A police fingerprint kit goes to `security-and-investigation`. A physician's bag goes to `medical-and-scientific`.
- Walking sticks go to `personal-possessions`. Sword canes go to `edged-weapons`, linked from the walking stick.
- Furniture, lighting and building services go to `domestic-and-institutional`. Portable lanterns and flashlights go to `survival-and-expedition`.
- Religious objects that a person carries (rosary, medal) go to `personal-possessions` when the record is about personal carry, and to `occult-and-ceremonial` when the record is about the tradition or the institution.

## Record kinds

- `category`: a broad class, such as "men's felt hats". Use it when the evidence describes a class, not a model.
- `type`: a recognizable kind within a class, such as "snap-brim fedora".
- `item`: a specific model or product, such as a named catalog model. Use it only where a source identifies that model.

Prefer `type` records. Add `item` records where a specific product matters for prices, anachronisms or widespread recognition.
