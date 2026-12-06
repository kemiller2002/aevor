# EQB-008 verification (EQT-081): V.L.&A. page-image checks and priority-1 questions

Task EQT-081 of batch EQB-008, 2026-12-06. Two parts:

- **Part A** checked every V.L.&A. 1926 price against the catalogue's page images.
- **Part B** worked through the 16 priority-1 unresolved questions.

Nothing in `registry/records/*.json` or the shared registers was edited. Every change is a proposal, in these files:

- [proposed-registry-changes.md](proposed-registry-changes.md): edits to existing records, plus new sources and prices as JSON that validates against the schema.
- [register-candidates.md](register-candidates.md): updates to existing UQ entries.
- [sources.md](sources.md): every source read.

Reference wages (historical-economics.md):

- NICB unskilled male: $24.13 a week, which is 49c an hour.
- Illinois male factory: $31.12 a week.

## Headline findings

1. **V.L.&A. prices: 82 checked against page images, 9 wrong in the registry.** The catalogue is Von Lengerke & Antoine's 1926 Chicago sporting-goods catalogue, SRC-EXP-003.
   - 8 prices are wrong:
     - PR-ARM-0043, White Flyer practice trap: $4.10 should be $7.50. EQT-067's review wrongly marked it correct.
     - PR-ARM-0048, coppered-wire cleaning rod: $0.20 should be $0.10.
     - PR-ARM-0068, canvas gun case: $1.15 should be $1.75.
     - PR-EXP-0044, Point blanket: $16 should be $15.
     - PR-EXP-0046, toboggan: $12 should be $11 at the low end.
     - PR-EXP-0053, compasses: $1.25–1.50 should be $1.00–2.00.
     - PR-EDG-0069, safety axe: $2.25 should be $1.79 at the low end.
     - PR-EDG-0070, Manitou knife: $3.50 for 6–8 in. should be $3.25 for 5–8 in.
   - 1 page is wrong: PR-PRO-0038 is on p. 75, not "about p. 69".
   - The other 73 are confirmed. Several of them get tighter locators, units or item wording.
   - 2 more prices (PR-EDG-0050 and PR-ARM-0061) had already been checked against images by EQT-067 and were not re-checked.
2. **Illinois Bell's 1927 Chicago rates are now documented (UQ-088).** They come from the company's filed schedule, reproduced as Plaintiff's Exhibit 8 in the Supreme Court record of *Smith v. Illinois Bell* (1930). I read it from the page images.

   | Service | Rate | Messages included | Labour time |
   |---|---|---|---|
   | Residence, individual line | $3.75 a month | 75 | 7.7 hours |
   | Residence, two-party line | $2.75 a month | 55 | 5.6 hours |
   | Business line | $4.00 a month | 80 | 8.2 hours |

   - Further messages cost 4c, or 3½c each beyond 200.
   - Coin-box lines paid a daily guarantee:
     - 20c a day for a business pay station or a residence individual line.
     - 9c a day for a four-party residence line.
     - The caller paid 5c a call.
   - The company's regulations say that, by city ordinance, a single local message could not cost more than five cents.
   - Changes in 1927:
     - A handset cost 50c a month extra from 4 April 1927.
     - Three-slot coin boxes came in from 1 December 1927.
   - All of these rates were collected under an injunction and could later be refunded (more than $11 million had been reserved by 1930).
3. **Fortune telling was a state offence in 1927 (UQ-148).**
   - The Illinois act of 1917 fined anyone up to $500 for taking money for card reading, palmistry, clairvoyancy, astrology or mediumship, and up to $200 for advertising it. It exempted clergy and Spiritualist mediums.
   - The 1922 Chicago code had fortune-telling sections (ss. 2629–2631), but in 1926 the Corporation Counsel called their validity "extremely doubtful" and told the police to book under the state act.
4. **The 1925 Illinois weapons act had no carry permit at all (UQ-002).**
   - Section 4, as quoted in *People v. Sheldon* (1926), banned carrying a concealed pistol and exempted only peace officers and certain railroad and express employees, on duty.
   - Opinions of the Chicago Corporation Counsel in 1926–27 apply s. 4 to a revolver within reach in a car, and refuse an exemption to private association watchmen.
   - So in 1927 a private detective had no lawful way to carry concealed (strongly-inferred).
   - Any "gun-toting permit" from a justice of the peace had no basis in the statute.
5. **Narrowed questions.**
   - Blackjacks and knives (UQ-001):
     - State law banned blackjacks outright.
     - Knives were an offence only with intent to use them unlawfully.
     - The city ordinance reached weapons "primarily intended and used to inflict injury upon human beings", by the Corporation Counsel's 1928 reading.
   - Private drivers (UQ-003): state law left the city power only over commercial vehicles and vehicles for hire.
   - Detective agencies (UQ-138): the 1922 code's detective-agency ordinance (ss. 1029–1047) was held valid in 1924.
   - Race and access (UQ-023/190): the Illinois Supreme Court upheld the state Civil Rights Act in 1926 (*Pickett v. Kuchan*), a statewide case.
   - Police annual reports (UQ-186): a 1934 union list locates the police annual reports for 1913–32 and the 1924 police rules in four Chicago libraries.

## Part A: V.L.&A. 1926 catalogue, page-image check

### Method

- **Source.** SRC-EXP-003, https://archive.org/details/von-lengerke-antoine-sporting-goods-1926.
- **Finding the prices.** I parsed the item's hOCR into lines with bounding boxes and found each catalogue number. I then opened the page image (`/download/<id>/page/n<N>.jpg`, 3140×1960) and cropped or zoomed the price column, so every digit was read from the image, not the OCR.
- **Leaf mapping, verified.** Each leaf is a two-page spread, and leaf n = even page / 2 + 1. I checked this on n2 (pp. 2–3), n7 (pp. 12–13), n18, n52 (pp. 102–103) and n64 (pp. 126–127). The left page is the even one, at x < 1570. The hOCR page index equals the leaf number.
- **Scope.** 84 price observations cite SRC-EXP-003. Two were already image-checked by EQT-067 and were not re-checked, leaving 82.
- **Confidence of the EXP prices.** PR-EXP-0042 to -0056 are `strongly-inferred` in the registry. With the images checked they can become `directly-documented`; see proposed changes.

### Results

| Result | Count |
|---|---|
| Confirmed (amount, range and page as in the registry) | 73, of which 21 also get a locator, unit, item or note refinement |
| Corrected (amount, range or page wrong) | 9 (8 amounts or ranges, 1 page only) |
| Already image-checked by EQT-067, not re-checked | 2 |
| **Total citing SRC-EXP-003** | **84** |

What went wrong in the corrected records:

- **Wrong catalogue number.** OCR put a neighbouring item's price on the wrong line. This happened with:
  - PR-ARM-0048, which took G1046's 20c.
  - PR-ARM-0043, which took G1295B's $4.10 freight price for targets.
- **Misread digits:**
  - PR-ARM-0068: 1.75 was read as 1.15.
  - PR-EXP-0044: 15 was read as 16.
- **Incomplete ranges.** The low end of a series was missed in PR-EXP-0046, PR-EXP-0053, PR-EDG-0069 and PR-EDG-0070.

### Every price checked

The "Registry" columns show the current record. "Page image" is the printed page and the archive.org leaf where it was read.

| Record | Item as listed (registry) | Registry amount | Registry locator | Page image | Result | Image reading |
|---|---|---|---|---|---|---|
| PR-ARM-0031 | Ithaca One-Barrel Trap, Victory Grade Ejector | 95 | p. 2 | p. 2, n2 | confirmed | G1A Victory Grade $95.00 |
| PR-ARM-0032 | L. C. Smith Single Barrel Trap Gun | 130 | p. 2 | p. 2, n2 | confirmed | G8¾ $130.00; higher grades now legible: Eagle $178, Crown $250, Monogram $368 |
| PR-ARM-0033 | Parker single barrel trap gun | 140 | p. 2 | p. 2, n2 | confirmed | G8¼ $140.00 |
| PR-ARM-0034 | Remington No. 12B 'Gallery Special' | 22.85 | p. 12 | p. 12, n7 | confirmed (note) | G216B printed 'Factory Price....$22.85' (not 'net'); resolves OCR 'B2285' |
| PR-ARM-0035 | Remington No. 12BN 'Gallery Special', nickel-plated trimming | 27.1 | p. 12 | p. 12, n7 | confirmed | G216C $27.10 |
| PR-ARM-0040 | 'V. L. & A.' gallery paper targets for pistol and rifle, 12  | 1 | p. 18 | p. 18, n10 | confirmed | G515R $1.00 per 100 |
| PR-PRO-0049 | Soft rubber finger guard | 0.35 | about p. 27 | p. 27, n14 | confirmed (locator) | G830 $0.35; 'about p. 27' -> p. 27 |
| PR-PRO-0047 | Elliott ear protector, celluloid, per pair postpaid | 1 | about p. 29 | p. 29, n15 | confirmed (locator) | G871 $1.00 per pair postpaid; locator 'about p. 29' -> p. 29 |
| PR-ARM-0037 | Standard gallery target, round 12-inch iron, open bull's-eye | 3 | p. 31 | p. 31, n16 | confirmed | G946 $3.00 |
| PR-ARM-0038 | Quackenbush steel bell target, reset by rope | 4.25 | p. 31 | p. 31, n16 | confirmed | G947 $4.25 |
| PR-ARM-0039 | Iron target, six falling objects (birds, stars, pipes) | 2.5-3.5 | p. 31 | p. 31, n16 | confirmed | G948 $2.50, G948A $3.50 |
| PR-ARM-0062 | Blank cartridges for saluting, 10 gauge, per box | 0.95 | p. 31 | p. 31, n16 | confirmed (unit) | G945A 10 ga. $0.95, 12 ga. $1.05; unit should read 'per box of 25' |
| PR-ARM-0063 | Winchester breech-loading cannon for saluting and celebratin | 11.55 | p. 31 | p. 31, n16 | confirmed | G945 $11.55 |
| PR-ARM-0061 | 'United States' Cartridge Co. smokeless powder factory loade | 19.36-24.7 | p. 35 (leaf n18) | p. 35, n18 | prior | Already image-checked by EQT-067 (leaf n18); not re-checked |
| PR-ARM-0046 | The 'Powers' brass shotgun cleaning rod with oil can and scr | 1.75-2 | p. 36 | p. 36, n19 | confirmed | G1030 $1.75, G1030A $2.00 |
| PR-ARM-0047 | Four-jointed brass rifle cleaning rod in canvas bag | 0.45 | p. 36 | p. 36, n19 | confirmed | G1040 $0.45 |
| PR-ARM-0048 | Twisted coppered-wire rifle cleaning rod with bristle end | 0.2 | p. 36 | p. 36, n19 | CORRECTED | G1050 twisted coppered-wire rod is $0.10 net; $0.20 is G1046 'United States Government Rifle Cleaner' |
| PR-ARM-0049 | Hoppe's Nitro Powder Solvent No. 9, 2-oz. bottle | 0.35 | p. 39 | p. 39, n20 | confirmed | G1180 $0.35 |
| PR-ARM-0050 | Hoppe's Gun Cleaning Pack (solvent, oil, grease, patches) | 0.9 | p. 39 | p. 39, n20 | confirmed | G1180A $0.90 |
| PR-PRO-0048 | Heikes' hand protector, regular length, 12, 16 and 20 gauge | 1.25-1.5 | about p. 39 | p. 39, n20 | confirmed (locator) | G1196 $1.25, G1197 $1.50; 'about p. 39' -> p. 39 |
| PR-ARM-0041 | 'Black Diamond' or 'White Flyer' targets, per barrel, F. O.  | 4.6-5.1 | p. 42 | p. 42, n22 | confirmed (note) | $4.60 F.O.B. store to $5.10 F.O.B. Chicago freight depot; $4.10 F.O.B. factory; catalogue says it cannot quote fixed prices |
| PR-ARM-0042 | The Dupont hand trap | 5 | p. 42 | p. 42, n22 | confirmed | G1290 Dupont hand trap $5.00 |
| PR-ARM-0043 | White Flyer practice trap | 4.1 | p. 42 | p. 42, n22 | CORRECTED | G1297 White Flyer Practice Trap $7.50 net; $4.10 is G1295B targets per barrel F.O.B. factory (EQT-067 R4 row 7 erred) |
| PR-ARM-0054 | Trap shooters' shell bag, 15-oz. tan duck, belt sewn on | 0.8 | p. 43 | p. 43, n22 | confirmed | G1305 $0.80 |
| PR-ARM-0055 | Trap shooters' shell bag, soft bag leather | 2 | p. 43 | p. 43, n22 | confirmed | G1306 $2.00 |
| PR-ARM-0056 | 'Uncle John' trap shooters' shell bag, army duck, holds 25 s | 0.5 | p. 43 | p. 43, n22 | confirmed | G1312 Uncle John $0.50 |
| PR-ARM-0069 | Heiser moulded holster, revolvers 5.5-7.5 in. barrels | 5.5 | p. 44 | p. 44, n23 | confirmed | G1313 $5.50 |
| PR-ARM-0070 | Heiser safety-strap belt holster for automatics (.25 Colt) | 3-3.5 | p. 44 | p. 44, n23 | confirmed (item) | G1314A $3.50 (.32/.380 Colt and other automatics); G1314B $3.00 (.25 Colt) |
| PR-ARM-0051 | Leather cartridge belt with shoulder straps, 10, 12 and 16 g | 1.4 | about p. 45 | p. 45, n23 | confirmed (locator) | G1378 $1.40; 'about p. 45' -> p. 45 |
| PR-ARM-0052 | Bridle-leather belt, 3 inches wide, for heavy rifle cartridg | 2.3 | about p. 45 | p. 45, n23 | confirmed (locator) | G1380 $2.30 |
| PR-ARM-0053 | Leather belt, 1.5 inches wide, plain buckle, .22-.45 calibre | 1.25 | about p. 45 | p. 45, n23 | confirmed (locator) | G1381 $1.25 |
| PR-ARM-0066 | Gun case, heavy orange leather, hinged partition, flannel li | 9.75 | about p. 46 | p. 46, n24 | confirmed (locator) | G1392 $9.75; 'about p. 46' -> p. 46 |
| PR-ARM-0067 | Gun case, oil-tanned dark brown leather, billiard-cloth line | 24 | about p. 46 | p. 46, n24 | confirmed (locator) | G1396 $24.00 |
| PR-ARM-0057 | Russet leather shell bag with shoulder strap, 75 to 200 roun | 2.75-6 | p. 47 | p. 47, n24 | confirmed | G1444-G1446 $2.75-6.00 |
| PR-ARM-0058 | Hobart shot gun shell case, holds 8 boxes, tray, lock | 5 | p. 47 | p. 47, n24 | confirmed | G1454 $5.00 |
| PR-ARM-0059 | 'V. L. & A. Hobart' steel shell box, 150 shells | 3.5 | p. 47 | p. 47, n24 | confirmed | G1456 $3.50 |
| PR-ARM-0060 | 'V. L. & A. Kennedy' all-metal shell box, 225 shells | 4.5 | p. 47 | p. 47, n24 | confirmed | G1456A $4.50 |
| PR-ARM-0068 | Gun case, heavy coarse canvas, leather reinforced, pocket fo | 1.15 | p. 47 | p. 47, n24 | CORRECTED | G1435 canvas Victoria case with rod pocket $1.75 net (zoomed); not $1.15 |
| PR-EXP-0044 | Patrick-Duluth point blanket | 16 | p. 52 | p. 51, n26 | CORRECTED | K1571 Patrick-Duluth 'Point' blankets $15.00 net (K1570 also $15.00); page is p. 51 (n26), not p. 52 |
| PR-EXP-0042 | Wood's Arctic Eiderdown Robe, 72 x 84 to 90 x 90 in | 52-65 | p. 52 | p. 52, n27 | confirmed | K1611 / K1610A / K1610 $52 / $58 / $65 |
| PR-EXP-0043 | Abercrombie's waterproof sleeping bag, unlined to 12 thickne | 9.4-59.5 | p. 52 | p. 52, n27 | confirmed | K1620 $9.40 to K1614 $59.50 |
| PR-EXP-0045 | VL&A snowshoes, children's to men's | 7.5-12 | p. 70 | p. 70, n36 | confirmed | K3639 children's $7.50 to K3635/K3636 $12.00 |
| PR-EXP-0046 | Toboggans | 12-17.5 | p. 71 | p. 71, n36 | CORRECTED | 'V. L. & A.' Imperial Toboggan K3654 sizes 5-10: $11.00, 12.00, 13.00, 14.50, 16.00, 17.50; low is $11 not $12 |
| PR-EXP-0047 | Poirier Patent Pack Sack | 6 | p. 71 | p. 71, n36 | confirmed | K3708 Poirier $6.00 |
| PR-EXP-0048 | Abercrombie cross-country pack | 9 | p. 73 | p. 73, n37 | confirmed | K3822A Abercrombie cross-country pack $9.00 |
| PR-EXP-0049 | Coleman Quick-Lite lantern | 8.5 | p. 74 | p. 74, n38 | confirmed | K3823 $8.50 |
| PR-EXP-0050 | Coleman camp stove | 12.5 | p. 74 | p. 74, n38 | confirmed | K3824 without stand $12.50 |
| PR-EXP-0051 | Kampkook gasoline stoves, No. 3 to No. 10 | 7-14.3 | p. 74 | p. 74, n38 | confirmed | Kampkook No. 3 $7.00 to No. 10 $14.30 |
| PR-PRO-0038 | Boxing helmet, 7-oz. tan cowhide, asbestos felt lined | 5 | about p. 69 | p. 75, n38 | CORRECTED (locator) | A4062 boxing helmet $5.00 confirmed; on p. 75 (n38), not 'about p. 69' |
| PR-PRO-0046 | Eye protector for players who wear glasses | 3.5 | p. 78 | p. 78, n40 | confirmed | A4329A $3.50 (no 'net' printed) |
| PR-PRO-0050 | Thumb and wrist supporter, strap leather | 1 | p. 78 area | p. 78, n40 | confirmed (locator) | A4329C $1.00; 'p. 78 area' -> p. 78 |
| PR-PRO-0053 | Stall & Dean football helmet, black harness leather, asbesto | 8 | p. 80 | p. 80, n41 | confirmed | A4382 $8.00 |
| PR-PRO-0054 | College football helmet | 4 | p. 80 | p. 80, n41 | confirmed | A4384 $4.00 |
| PR-PRO-0055 | Boys' football head helmet | 3 | p. 80 | p. 80, n41 | confirmed | A4386 $3.00 |
| PR-PRO-0039 | Aluminum abdominal protector, 6-inch elastic belt | 3.5 | p. 86 | p. 86, n44 | confirmed | A4605 $3.50 |
| PR-PRO-0040 | Aluminum cup only, for ordinary jock strap | 2.25 | p. 86 | p. 86, n44 | confirmed | A4605B $2.25 |
| PR-PRO-0041 | 'Black Tom' wrestling supporter | 1.5 | p. 86 | p. 86, n44 | confirmed | A4610 $1.50 |
| PR-EDG-0073 | Bell guard broadswords, 35 in. blade | 10 | p. 89 | p. 89, n45 | confirmed | A4725 $10.00 per pair |
| PR-EDG-0075 | Bell guard fencing foils, 35 in. blade | 7.5 | p. 89 | p. 89, n45 | confirmed | A4726 $7.50 per pair |
| PR-EDG-0076 | Fencing glove, French mocha leather, patent-leather gauntlet | 2.25 | p. 89 | p. 89, n45 | confirmed | A4731 $2.25 per glove |
| PR-PRO-0034 | Heavy fencing foil and sabre mask, French | 3.75 | p. 89 | p. 89, n45 | confirmed | A4729 $3.75 |
| PR-PRO-0035 | Fencing foil mask, French make | 2.5 | p. 89 | p. 89, n45 | confirmed | A4729A $2.50 |
| PR-PRO-0036 | Fencing plastron, men's single | 4.5-5.5 | p. 89 | p. 89, n45 | confirmed | A4730S $4.50, A4730M $5.50 |
| PR-PRO-0037 | Fencing plastron, ladies' double | 6 | p. 89 | p. 89, n45 | confirmed | A4730L $6.00 |
| PR-EDG-0074 | 'So Handy' pocket knife tool kit, in leather pouch | 2 | about p. 93 | p. 93, n47 | confirmed (locator) | C5965 $2.00; 'about p. 93' -> p. 93 |
| PR-EXP-0052 | Eveready 3-cell tubular flashlight | 1.75 | p. 96 | p. 96, n49 | confirmed | C6260 $1.75 |
| PR-EXP-0053 | Marble's waterproof pocket compass | 1.25-1.5 | p. 99 | p. 98, n50 | CORRECTED | Marble's waterproof compasses C6428-C6433 $1.00-2.00 (six styles); on p. 98 (n50), not p. 99 |
| PR-EDG-0050 | C6757 Skinning Knives—4, 4½, and 5 in. blades (V. L. & A. ha | 15 | p. 103 (leaf n52) | p. 103, n52 | prior | Already image-checked by EQT-067 (leaf n52); not re-checked |
| PR-EDG-0070 | 'Manitou' English sheath knife, 6-8 in. blade | 3.5-4 | p. 103 | p. 103, n52 | CORRECTED | 'Manitou' C6750-C6751B: 5 in. $3.25, 6 in. $3.50, 7 in. $3.75, 8 in. $4.00; range is 5-8 in. from $3.25 |
| PR-EDG-0071 | Wade & Butcher 'Guide', 5 in. blade, with sheath | 2 | p. 103 | p. 103, n52 | confirmed | C6751C 5 in. $2.00 (6 in. $2.50) |
| PR-EDG-0067 | Marble's tube sheath, 4.5, 5 and 6-inch lengths, sold separa | 0.6-0.75 | p. 104 | p. 104, n53 | confirmed (item) | C6789 Marble's hunting-knife sheaths, 4¼, 5 and 6 in. $0.60; 7-8 in. $0.75 |
| PR-EDG-0072 | Rodgers 'Pioneer' knife, 5 in. blade | 5-6 | p. 104 | p. 104, n53 | confirmed | C6768 $5.00, C6768A $6.00 |
| PR-EDG-0065 | Wade & Butcher Press Button Self Opener, stag handle, 4 in.  | 1.75 | p. 105 | p. 105, n53 | confirmed | C6817 $1.75 |
| PR-EDG-0066 | KA-BAR 'Grizzly' fly-open knife, buckhorn handle | 5 | p. 105 | p. 105, n53 | confirmed | C6815 $5.00 |
| PR-EDG-0057 | Carborundum combination stone, 8 x 2 x 1 in. | 1.75 | p. 112 | p. 112, n57 | confirmed | C8762 8x2x1 $1.75 (6x2x1 $1.25; 4x1¾x⅝ $1.00) |
| PR-EDG-0058 | Pocket hone for pocket knives and scissors | 0.2 | p. 112 | p. 112, n57 | confirmed | C8760 $0.20 |
| PR-PRO-0052 | 'Autoglas' automobile eye protector and shooting glasses, am | 5 | p. 112 | p. 112, n57 | confirmed | C8772 Autoglas $5.00 per pair |
| PR-EDG-0068 | Marble's double-bitted axe, 28 in. handle | 3.5 | p. 113 | p. 113, n57 | confirmed | C8800 $3.50 (sheath $1.25, handles $0.75) |
| PR-EDG-0069 | Marble's safety pocket axe | 2.25-4.5 | p. 113 | p. 113, n57 | CORRECTED | Marble's safety axes C8811 $3.25, C8812 $3.50, C8813 $4.50, C8814 $1.79 (possible misprint for 1.75), C8815 $2.25, C8816 $3.50; low is $1.79 not $2.25 |
| PR-EDG-0077 | Marble's Boy Scout axe, 20 oz. | 1.5 | p. 113 | p. 113, n57 | confirmed | C8805 $1.50 |
| PR-EDG-0078 | Boy Scout axe, hand forged, with nail puller and sheath | 1.75 | p. 113 | p. 113, n57 | confirmed | C8797 $1.75 (no 'net') |
| PR-EXP-0054 | Floating hard-rubber match box | 0.75 | p. 125 | p. 125, n63 | confirmed | C10642 $0.75 |
| PR-EXP-0055 | Zeiss prism binoculars, 6 x 30 to 7 x 50 | 66-90 | p. 126 | p. 126, n64 | confirmed | F28190 6x30 $66, F28192 8x30 $72, F28194 7x50 $90, F28195 12x40 $86 |
| PR-EXP-0056 | Pocket scopes | 1-2 | p. 126 | p. 126, n64 | confirmed (item) | 'Pockescopes' F28206 Sr. 6 power $2.00, F28206A 4½ power $1.50, F28206B Jr. 3 power $1.00 |


### Labour time for the corrected prices (Chicago retail, 1926 catalogue)

| Item | Corrected price | Hours at 49c |
|---|---|---|
| White Flyer practice trap | $7.50 | 15.3 |
| "V. L. & A." Imperial toboggan, size 5 | $11.00 | 22.4 |
| Patrick-Duluth Point blanket | $15.00 | 30.6, about 0.6 of an NICB week |
| Marble's waterproof compass, cheapest to dearest | $1.00–2.00 | 2.0–4.1 |
| Marble's safety pocket axe, cheapest | $1.79 | 3.7 |

## Part B: the 16 priority-1 questions

| ID | Question | Proposed status | Basis |
|---|---|---|---|
| UQ-001 | Sheath knives and blackjacks under the city weapons sections | narrowed | Blackjacks banned outright by state law (1925 act s. 1, quoted in *Sheldon*). Knives an offence only with intent to use them unlawfully. Corporation Counsel 1928 reads the city ordinance as reaching only concealable weapons "primarily intended" to injure people. |
| UQ-002 | Concealed-carry permits after 1925 | answered in substance | The act has no permit procedure, only on-duty exemptions (*Sheldon*). Corporation Counsel 1926–27 opinions apply it. |
| UQ-003 | Private drivers | narrowed and strengthened | The Corporation Counsel, 13 Oct 1926, reads Motor Vehicle Act s. 26 as leaving the city power only over trucks, commercial vehicles and vehicles for hire. |
| UQ-004 | Patrolmen's uniforms and revolvers | still open (lead found) | No Corporation Counsel opinion 1920–28. The 1924 *Rules and Regulations* of the Police Department (136 pp.) is held in four Chicago libraries but was not readable online. |
| UQ-010 | Household electricity | still open | Full-text searches of Commonwealth Edison material found no 1927 residential rate. |
| UQ-014 | 1927 Sears and Chicago-house Ward catalogues | narrowed | An open 1927 Sears reprint (Mirken, 1970) has readable page images. It is the Philadelphia house edition and its OCR is unusable. Ward 108 (1928) is the Baltimore edition. |
| UQ-018 | Women's wages, including Black women | still open | Full-text searches found national Women's Bureau and Massachusetts figures only. No 1927 Chicago figure. |
| UQ-023 | Race and access | narrowed | *Pickett v. Kuchan* (1926) upheld the Civil Rights Act, statewide. No other civil-rights case in Ill. or Ill. App., 1925–29. |
| UQ-075 | Private detective licensing | stays answered | The Corporation Counsel 1924 opinion is consistent with it (see UQ-138). |
| UQ-088 | Illinois Bell tariffs | answered (largely) | Filed schedule, *Smith* record Exhibit 8, page images. |
| UQ-099 | Statewide driver's licence date | stays answered | Not re-researched. Nothing found contradicts 1939. |
| UQ-115 | Barriers for minority and women physicians | still open | Full-text searches gave only biographical directory hits (Provident Hospital). Nothing new on 1927 staff privileges. |
| UQ-138 | 1922 detective-agency ordinance | narrowed | Held valid and ordered enforced, 1 Aug 1924. Printed text and fees still unread. |
| UQ-148 | Fortune-telling law | answered | State act 1917. City code ss. 2629–2631 existed but were of doubtful validity (Corporation Counsel 1925, 1926). |
| UQ-186 | Where the 1924–29 police annual reports can be read | narrowed | The 1934 union list gives holdings at Crerar, the Municipal Reference Library, Chicago Public Library and the University of Chicago. Nothing found online. |
| UQ-190 | Loop hotels and Black guests | still open | Statute and *Pickett* only. The *Defender* was not reachable. |

### Chicago evidence

**UQ-088: Illinois Bell, Chicago Exchange schedule I.P.U.C. No. 1.**

- **Source.** *Smith v. Illinois Bell*, Transcript of Record, Plaintiff's Exhibit 8, printed pp. 68–69 (images n1266–n1267). Read from page images.
- **Sheet 3** (issued 27 Dec 1920, effective 1 Jan 1921; increased rates underlined):
  - **Message-rate service:**

    | Class | Line | Monthly rate | Messages included | Further messages |
    |---|---|---|---|---|
    | Business 1 MB | individual | $4.00 | 80 outgoing | 81–200 at 4c; over 200 at 3½c |
    | Business M Trunk | trunk | $2.00 | none | |
    | Residence 1 MR | individual | $3.75 | 75 | next 125 at 4c; over 200 at 3½c |
    | Residence 2 MR | two-party | $2.75 | 55 | next 145 at 4c; over 200 at 3½c |

    Message registers cost 50c a month.
  - **Coin-box service** (daily guarantee, messages included; extra messages 5c):

    | Class | Line | Daily guarantee | Messages included |
    |---|---|---|---|
    | 1 CB | business, individual | 20c | 4 |
    | 2 CB | business, two-party | 15c | 3 |
    | 2 CR | residence, two-party | 12½c | 2½ |
    | 4 CR | residence, four-party | 9c (underlined) | 1.8 |

- **Sheet 7:** residence individual coin box, 1 CR, 20c a day including 4 messages, from 1 Dec 1922.
- **Sheet 2, Regulations** (revised, effective 1 Dec 1927):
  - A local message is a call of up to five minutes.
  - Under the city ordinance no more than five cents may be charged for a single message within the city.
  - Reinstatement costs $2.00.
- **Changes since 1 Oct 1923**, listed on the exhibit's front page and also in Defendant's Exhibit D-12 of the *Lindheimer* record (OCR):
  - Hand set 50c a month from 4 Apr 1927, reduced to 25c on 16 Feb 1928.
  - Deposits to establish credit, 1 Sept 1927.
  - Time-of-day service, 1 Oct 1927.
  - Three-slot coin-box equipment, 1 Dec 1927.
  - Rotation billing, 1 Dec 1927.
  - No change to the basic residence message rates. The 1927 rates are therefore those of the 1921 schedule (strongly-inferred).
- **The rate litigation** (282 U.S. 133 and the record):
  - The Illinois Commerce Commission's order of 16 Aug 1923, effective 1 Oct 1923, "reduced rates for four classes of coin box service".
  - An interlocutory injunction was granted on 21 Dec 1923, on condition of refund.
  - More than $11,000,000 had been reserved for refunds by 31 Jan 1930.
  - A 1927 subscriber therefore paid the schedule rates, with a contingent refund.
- **Labour time.**
  - Individual residence line: $45 a year before extra calls, 92 hours at 49c, or 1.9 NICB weeks (1.4 Illinois factory weeks).
  - Two-party line: $33 a year, 67 hours.
  - Four-party coin line: about $2.70 a month in guarantees, 5.5 hours.
  - Handset extra: 50c, about an hour a month.
- **What this changes in the registry.**
  - EQ-COM-0009 can now say Chicago city lines were sold as two-party (message rate and coin box) and four-party (coin box) residence service.
  - EQ-COM-0010 gets the nickel limit and the 1927 three-slot box.
  - EQ-COM-0005 gets the handset charge, which confirms the handset as a chargeable novelty in 1927.
  - Still open: whether boxes were prepay or postpay, and the household share with telephones.

**UQ-148: fortune telling.** Source: Corporation Counsel opinions (OCR).

- **State act.** "An Act to prohibit fortune telling and other practices whereby money is obtained on the pretense of the exercise of occult powers", in force 1 July 1917 (Criminal Code ch. 38, par. 273).
  - Section 1 fines up to $500 anyone who obtains money by holding himself out as skilled in fortune telling, card reading, palmistry, clairvoyancy, astrology, seership or spirit mediumship. That is 20.7 NICB weeks.
  - Its provisos exempt the spiritual functions of any priest, minister or accredited representative of any religion, and "the practice of the belief known as Spiritualism or … so-called mediums".
  - Section 2 fines advertising up to $200.
- **Opinion of 23 Apr 1925** (vol. XIV p. 42): the penny-in-slot "Sphinx" fortune machine should be booked under s. 273, because a prosecution under city code s. 2630 had been discharged following *City of Chicago v. Ross*, 257 Ill. 76.
- **Opinion of 1 May 1926** (vol. XV pp. 50–54, "Power of Police in Suppressing Fortune Telling"):
  - The 1922 code ss. 2629–2631 purport to regulate fortune telling, but their validity is "extremely doubtful".
  - A licensed medium of the Spiritualist Church at 19 W. Adams Street was held exempt.
- **What it means.** The register's "no city provision found" should change: there was a city provision, of doubtful validity, and the working law was the state act.
- **Presentation.** The register records these as legal categories only. No occult claim is treated as real, and Spiritualism, a living religious tradition with a statutory exemption, is described neutrally.

**UQ-002 and UQ-001: weapons law, legal construction only.**

- **The 1925 act** (Laws 1925 p. 339, Senate Bill 348). The informations quoted in *Sheldon* say it was "in effect July 1, 1925"; EQ-SEC-0037 says 3 July, a conflict this task did not resolve.
  - It repealed the 1919 permit system.
  - Section 1 bans carrying or possessing a blackjack, slung-shot, sand-bag, metal knuckles or bludgeon. A dagger, dirk, billy, dangerous knife, razor or stiletto is an offence only "with intent to use the same unlawfully against another".
  - Section 4 bans carrying a concealed pistol, revolver or other firearm on or about the person. It exempts sheriffs, coroners, constables, policemen and other peace officers and prison wardens and keepers on duty, certain railroad and express employees on duty, and persons summoned by an officer. There is no licence or permit clause.
  - Section 6 makes a violation a felony after a conviction within five years for murder, robbery, burglary or assault.
  - *People v. Sheldon*, 322 Ill. 70 (16 June 1926), reversed Chicago informations because they charged a revolver under s. 1, which does not reach firearms.
- **Corporation Counsel opinions:**
  - 26 Apr 1926: booking under s. 6.
  - 30 Sept 1926: a revolver in a car within easy reach can violate s. 4.
  - 13 Apr 1927: watchmen of the Builders' Protective Association are not exempt, and police had threatened to arrest them.
  - About 7 Apr 1928, to Commissioner Michael Hughes, on the city ordinance (ss. 1255, 1259, 1260):
    - Its "other weapon of like character" covers concealable weapons "primarily intended and used to inflict injury upon human beings", by ejusdem generis.
    - The ordinary shotgun, "habitually employed for such useful and ordinary purposes", is outside it.
    - The city permit cost $2 (4.1 hours) and was refused to persons with convictions and to minors.
  - 10 July 1920: under the 1914 ordinance's s. 4a, sales delivered outside Chicago were exempt.
- **What it means.**
  - In 1927 Chicago a private detective, store detective or watchman had no lawful concealed carry unless he was a peace officer or a railroad or express employee on duty (strongly-inferred from the statute and the 1927 opinion).
  - An ordinary hunting knife was outside the city ordinance by the same reasoning as the shotgun (weakly-inferred; no opinion addresses knives).
  - No weapon specifics are recorded here.

**UQ-003: private drivers.**

- Corporation Counsel, 13 Oct 1926 (vol. XV pp. 392–394), on the Motor Vehicle Act of 1919 s. 26 (Cahill 1925 ch. 95A s. 26):
  - A registered owner need not comply with other conditions on the use of his vehicle except as the act provides.
  - Municipalities keep power over trucks, commercial vehicles and vehicles for public hire only.
  - The state covers the "licenses and badges of chauffeurs" (*Ayers v. Chicago*, 239 Ill. 237).
- This is the city's own lawyer saying it could not license private drivers. It supports raising EQ-COM-0072's conclusion (no city licence for private drivers in 1927) from weakly-inferred to strongly-inferred.

**UQ-138: detective agencies.**

- Corporation Counsel, 1 Aug 1924 (1924–25 vol. p. 347):
  - The detective-agency licensing ordinance, ss. 1029–1047 of the 1922 code, was valid.
  - It was to be enforced while the Judiciary Committee redrafted it.
- The 1923 licence classification list includes "Detective Agency".
- Not read: the printed wording, the fees, and the 7 Apr 1920 amendment.

**UQ-186: police annual reports.**

- *Chicago and Cook County: a union list of their official publications* (University of Chicago Libraries, 1934; archive.org `chicagocookcount00univ`, OCR) lists "Report of the General superintendent of police ... to the City council", titled "Annual report" from 1913. Holdings:
  - John Crerar: scattered runs from 1867/68, continuous from the 1890s to 1932 (OCR years partly garbled).
  - Municipal Reference Library: 1873–1932.
  - Public Library Civics Room: 1906–32.
  - University of Chicago: 1921–32.
- The same list gives:
  - *Rules and regulations ... in force October first, nineteen hundred twenty-four* (F. J. Ringley Co., 136 pp.; held by J, M, P and U). This is the likeliest printed source for UQ-004 (uniform and equipment duties).
  - The *Daily bulletin* (1914–32).
  - A July 1927 police-district map (M).
- None of these was found on archive.org.

### Comparators (not Chicago)

**UQ-023/190: statewide civil rights law.**

- *Pickett v. Kuchan*, 323 Ill. 138 (28 Oct 1926), is about a theatre in Canton, Illinois.
  - The Illinois Supreme Court upheld the Civil Rights Act.
  - A Black woman refused a main-floor ticket and offered the gallery recovered $70 (2.9 NICB weeks); the statutory range is $25–500.
- This is statewide law that applied in Chicago, but it is not Chicago practice.
- A full-text search of Ill. App. vols. 238–252 and Ill. vols. 319–327 (1925–29) for "civil rights" found no other case.

**UQ-014: catalogue editions.**

- The open 1927 Sears reprint (`The1927EditionOfSEARSROEBUCKCatalogue1970ReprintAlanMirken`) is the Philadelphia house edition, going by "Phila." on the index page (printed p. 553, image n300).
- Ward No. 108 (spring 1928) is the Baltimore edition.
- Both are national mail-order evidence, not Chicago.

## Gaps

- **UQ-088:**
  - Whether coin boxes were prepay or postpay in 1927.
  - Business flat rates, if any.
  - Installation charges.
  - The household share with telephones.
  - The ordinance behind the nickel limit (not read).
- **UQ-148:** the text of code ss. 2629–2631 (only described by the Corporation Counsel), and how often the state act was used against storefront readers.
- **UQ-001:** no opinion or case on ordinary sheath knives under the city ordinance.
- **UQ-138:** the printed detective-agency ordinance text and fees.
- **UQ-004:** the 1924 police rules and the annual reports (paper only).
- **UQ-010, UQ-018, UQ-115, UQ-190:** no usable 1927 Chicago source was reached. What was tried is listed in register-candidates.md.
- **Access.** The Corporation Counsel opinions were read through OCR only. Page numbers are approximate where running heads were damaged, and quotations should be checked against page images before being quoted in game text.
- **PR-EDG-0069:** the $1.79 reading is clear on the image but may be a printer's error for $1.75.

## Visual note

- **V.L.&A. catalogue pages.** Each spread is set in dense two-column trade layout:
  - Catalogue numbers in bold with a letter prefix: G for guns and shooting, K for camping and winter sport, A for athletic goods, C for cutlery and tools, F for optics.
  - Prices set flush right after dot leaders. Most say "net"; a few, like the $22.85 Remington, say "Factory Price".
  - Line cuts of the goods.
  - This is useful for an in-world catalogue prop. The prop should not reproduce the firm's name, monogram or cover; follow ART-ORIG-015 to -018.
- **Illinois Bell tariff sheet.** A typed and printed regulatory sheet with:
  - Class codes (1 MR, 2 MR, 4 CR).
  - Underlined increased rates.
  - "Issued … Effective …" lines at the foot.
  - It would suit a desk document in a utility office or a lawyer's file. Draw it as a generic tariff form with no company emblem.

## Game-design note

**Proposal only (follows owner-approved direction in design/equipment-and-possessions.md: money as means and obligations, significant purchases read against labour time; no mechanics)**

- **The telephone was a monthly obligation, not a one-off purchase.**
  - An individual residence line was $3.75 a month (about a day's unskilled pay) before extra calls.
  - A two-party line was $2.75.
  - A four-party coin line asked a 9c daily guarantee.
  - A household choosing between them is choosing privacy against a standing bill. From April 1927 a modern handset added 50c a month.
- **Pay phones cost the caller a nickel,** capped by ordinance. A drugstore paying a 20c daily guarantee had a reason to want customers to use its phone.
- **Telephone rates in 1927 were provisional.** They were collected under a court injunction with refunds pending. A character might know their bill could be partly refunded years later.
- **Legal obligations attached to possessions:**
  - A blackjack was illegal to carry or possess outright.
  - A concealed pistol was illegal for anyone but an on-duty officer or certain railroad and express employees, with no permit route after July 1925.
  - Advertising fortune telling risked a $200 fine, and taking money for it $500, unless done as Spiritualist ministry. The register records these only as legal categories.
