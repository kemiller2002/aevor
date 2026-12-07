# EQT-087-A: Record-level review of firearms, edged weapons, protective equipment, security and investigation, and occult and ceremonial

**Status:** The review is complete. The reviewer edited no registry, register or dossier file and made no commit.
**Reviewer:** independent review agent, EQT-087 group A.
**Scope:** every equipment record (310), price observation (308), availability observation (90) and relationship (243) in five workstream files under `registry/records/`:

| File | Equipment | Prices | AV | Relationships |
|---|---:|---:|---:|---:|
| `firearms.json` | 62 | 70 | 23 | 51 |
| `edged-weapons.json` | 60 | 78 | 19 | 43 |
| `protective-equipment.json` | 62 | 56 | 18 | 39 |
| `security-and-investigation.json` | 71 | 64 | 19 | 76 |
| `occult-and-ceremonial.json` | 55 | 40 | 11 | 34 |

The review checked them against:
- `research-methodology.md` §§4–7
- `availability-methodology.md`
- `equipment-taxonomy.md`
- `registry/equipment.schema.json`
- `owner-decisions.md`
- `design/equipment-and-possessions.md`
- ART-ORIG-015 to -018
- the earlier reviews EQT-056 and EQT-067, and the EQT-086 integration

## Method

**Validator.** `~/.dotnet/dotnet run --project src/Aevor.Equipment -- validate --root /home/user/aevor` reports 15 files, 0 errors and 39 warnings.
- W013 in these files: PR-EDG-0045, PR-ARM-0023, -0024, -0025, -0036, PR-CER-0006, -0026, -0038, PR-SEC-0040.
- W001 in these files: SRC-ARM-014, SRC-OCC-027 (vol. 103) and SRC-SEC-008 (Moss).

None of these is new.

**Pass 1: every record, scripted and read.** The scripts are in `/tmp/claude-0/s/441526763285/scratchpad/eqt087/A/`, functional style:
- `load.py`: loaders and indexes.
- `dump.py`: compact per-record dump. Every equipment record, AV observation and relationship was dumped and read.
- `checks.py`: writes `checks.out`. It checks:
  - OCR wording in sources marked `pages-read` or `full-text-read`
  - Chicago-documented records without a Chicago source
  - single-source `directly-documented` records
  - price unit, type, date and place against notes
  - observationType against confidence
  - gameDesignNotes labelling
  - duplicate names
  - relationship basis against confidence
  - merged records
  - confidence against the access level of the citations
- `pr.py`: price lookup.
- `ocrcheck.py` and `ocrcheck2.py`: does a price's amount appear in the OCR of the cited printed page or leaf?
- `find.py`: leaf search.
- `crop.py`: crops page images.

**Pass 2: sources opened.** Prices were checked on page images unless marked OCR. In all, 110 price observations were checked against the source, plus legal or textual claims on further records, covering 66 equipment records. The table below gives every page that was opened.

| Source (URL) | Pages opened | What was checked |
|---|---|---|
| The Occult Digest, Dec 1927, https://archive.org/details/IAPSOP-occult_digest_v3_n12_dec_1927 | p. 41 (leaf n45), page image | PR-CER-0002 to -0005: Ouija $1.15; crystals $2.00 to $10.50 with the intermediate sizes; stand $1.50; "glossy black leather rug ... 50c". Address "105 North Clark St." |
| The Occult Digest, Nov 1927, https://archive.org/details/IAPSOP-occult_digest_v3_n11_nov_1927 | p. 46 (leaf n49), page image | PR-CER-0027 to -0029 (Eckel's trumpets, bands and paint). Simmons at "35 N. Market St." |
| Chicago Council Proceedings 1912–13, https://archive.org/details/proceedingsofcit70chic | Law Department letter of 19 Dec 1912 (OCR) | SRC-CER-033 summary, used by EQ-CER-0001 and EQ-CER-0042 |
| Ward Catalogue No. 106 (1927), https://archive.org/details/montgomery-ward-catalogue-106-1927 | Page images: p. 320 (n321), p. 330 (n331), p. 335 (n336), p. 460 (n463), p. 461 (n464), p. 463 (n466), p. 523 (n536), p. 529 (n542) | Knives, Fly-Lock wording, devotional goods, safes and Protectograph, rifles and shells, catcher's gear, locks and padlocks, axes and hatchets |
| Ward Catalogue No. 105 (1926–27), https://archive.org/details/montgomery-ward-catalogue-105 | p. 425 (n436), page image | PR-EDG-0001 to -0015 |
| Von Lengerke & Antoine 1926, https://archive.org/details/von-lengerke-antoine-sporting-goods-1926 | Page images n2 (pp. 2–3), n16 (pp. 30–31), n45 (pp. 88–89). OCR of every leaf cited in a V.L.&A. price locator (`ocrcheck2.out`), including n38 (p. 75) | Trap guns, saluting cannon and blanks, gallery targets, fencing goods, boxing helmet |
| Spalding Bros. 1927, https://archive.org/details/spalding-bros-catalog-1927 | p. 80 (leaf n41), page image | PR-PRO-0021 to -0029 |
| Stoeger 1925, https://archive.org/details/stoeger-1925_202506 | p. 47 (leaf n48), page image. Wholesale price list (leaves n1 to n3), OCR | PR-ARM-0004, -0005, -0007 |
| Illinois Crime Survey, https://archive.org/details/illinoiscrimesur00illi | pp. 915 and 916 (leaves n950, n951), page images | PR-SEC-0030 |
| Moss' Chicago Police Manual, https://archive.org/details/mosschicagopolic00mossrich | pp. 115–119 (ss. 1248–1260), p. 150 (s. 2905), s. 3118 (OCR) | PR-SEC-0031; EQ-SEC-0035, -0055 and -0056 texts |
| Council Proceedings vol. 75, https://archive.org/details/proceedingsofcit75chic | 1914 weapons ordinance (OCR) | PR-ARM-0023 and -0024 |
| Council Proceedings vol. 104, https://archive.org/details/proceedingsofcit104chic | Pages 1245 and 1404 (OCR) | PR-ARM-0028 to -0030 |
| Dean, *Helmets and Body Armor*, https://archive.org/details/helmetsbodyarmor00dean | Pages 112, 123, 291 and 293 (OCR) | PR-PRO-0001 to -0005 |
| Daily Worker, 21 Jan 1924, https://archive.org/details/per_daily-worker_1924-01-21_1_318 | p. 4 (OCR) | EQ-PRO-0032 basis; PR-PRO-0056 |

The table continues with the Caselaw Access Project cases, all read in full on static.case.law:

| Case (URL) | What was checked |
|---|---|
| *Komorowski v. Boston Store*, 263 Ill. App. 88, https://static.case.law/ill-app/263/cases/0088-01.json | PR-SEC-0037 |
| *People ex rel. Chicago Bar Ass'n v. Olson*, 322 Ill. 210, https://static.case.law/ill/322/cases/0210-01.json | PR-SEC-0049 |
| *People v. Sheldon*, 322 Ill. 70, https://static.case.law/ill/322/cases/0070-01.json | SRC-ARM-037 summary; EQ-SEC-0037 |
| *Luthmers v. Hazel*, 212 Ill. App. 199, https://static.case.law/ill-app/212/cases/0199-01.json | PR-SEC-0052 |
| *People v. Greenberg*, 222 Ill. App. 243, https://static.case.law/ill-app/222/cases/0243-01.json | PR-SEC-0051 |
| *McQueeny v. County of Whiteside*, 286 Ill. App. 345, https://static.case.law/ill-app/286/cases/0345-01.json | PR-SEC-0059 |
| *City of Chicago v. O'Brien*, 268 Ill. 228, at static.case.law | HTTP status only (200). Content not re-read. |

**Not opened.** Nothing that cites only these sources is counted as source-checked:
- Price-list prices with no locator: Stoeger PR-ARM-0006, -0008 to -0013.
- Ward 106 p. ~268 rubber gloves (PR-PRO-0032, -0033): the page was not located.
- Ward 106 p. 314 (lodge emblems).
- Ward 106 p. 338 and p. 342.
- Spalding pp. 6, 44 and the football and soccer sections.
- The John Russell, Landers Frary & Clark, Marble's, Remington knives and IOOF catalogues.
- Bannerman.
- Sears 1926 and 1928.
- The Benziger, de Laurence and Oaks catalogues.
- The other Occult Digest issues (Feb, May, Oct 1927).
- *Rays from the Rose Cross*.
- The Chicago Defender (dangerouspress.org).
- The trade journals (sim_*).
- The ABA Journal.
- American Rifleman and Smithsonian (web articles).
- SRC-SEC-038 (Bar Association fee schedule).
- The 1922 Chicago code itself.
- HathiTrust and Google Books (blocked).

**Not re-done.** The EQT-067 checks of V.L.&A. prices, of the Nov 1927 Occult Digest p. 46, and of Moss s. 1248 were not repeated except where listed above.

## 1. Verdicts by area

| Area | Verdict |
|---|---|
| Prices, checked against the source | Sound. Of 110 prices checked, every amount matches the page. Wrong locators: 16 Ward lock prices give p. 524 but the page is p. 523 (R5-A-02); the Crime Survey beer price gives p. 916 but the page is p. 915 (R5-A-04); one boxing-helmet citation is wrong (R5-A-17). One price is attributed to two models when the page prices them differently (R5-A-03). |
| Records, checked against the source | Mostly sound. One classification is contradicted by its own source (R5-A-08). Three legal or descriptive texts are stale or contradictory (R5-A-06, -07, -09). Newer fee evidence is recorded in the text but not as prices (R5-A-05). |
| Confidence and access levels | Should-fix: about 35 OCR-read sources are marked `pages-read` or `full-text-read` (R5-A-01, a repeat of the EQT-067 R4-05 pattern). |
| Availability classification | Should-fix: `ubiquitous` without survey evidence (R5-A-10); a gang-weapon prevalence used for a general classification (R5-A-11); an `institutional` classification contradicted by the source (R5-A-08). |
| Relationships | Should-fix: 15 relationships run in the wrong direction or have the wrong type (R5-A-13); one points at a licence that no longer existed (R5-A-14). Notes on weak type choices (R5-A-26). |
| Description claims | Should-fix: nine records state claims that their citations do not support (R5-A-15). |
| Duplicates and taxonomy | Notes: overlapping pairs (R5-A-22); subcategory vocabulary outside the taxonomy (R5-A-21). |
| Safety and policy | No finding. No operational weapon, construction, concealment, evasion or bypass detail was found. Occult items are framed as claims and practices; religions are treated respectfully; every gameDesignNote is labelled a proposal. |
| Owner decisions | No new conflict. The open EQT-086 items still stand, see §4. |

## 2. Spot-check table (pass 2)

| # | WS | Claim | Record or price | What the source shows | Verdict |
|---|---|---|---|---|---|
| 1 | CER | Hardwood Ouija $1.15, Dec 1927 | PR-CER-0002 | "Hardwood Ouija Boards, each $1.15", J. M. Simmons, 105 North Clark St. (p. 41 image) | correct |
| 2 | CER | Crystals $2.00 to $10.50, intermediate sizes | PR-CER-0003, -0004 | 2-in $2.00, 2½ $2.50, 3 $3.00, 3½ $3.60, 4 $6.00, 5 $10.50. The OCR reads "8.00" for the 4-inch; the image shows 6.00, as recorded. | correct |
| 3 | CER | Stand $1.50, mat 50c | PR-CER-0005 | "Glass stand, pyramid style $1.50. Glossy black leather rug ... each 50c" | correct |
| 4 | CER | Eckel's trumpets, bands, paint | PR-CER-0027 to -0029 | "Aluminum Three Section $2.50, Brass 2.25, Fiber 2.00, Luminous Bands .50, Luminous Paint, bottle 50c & $1.00, By Parcel Post" (p. 46 image) | correct |
| 5 | CER | Simmons address | EQ-CER-0047 vs -0005, -0011, -0048 | Nov 1927: "J. M. SIMMONS, 35 N. Market St"; Dec 1927: "105 North Clark St." Both addresses are right for their issues. | correct (R5-A-27) |
| 6 | CER | Ordinance s. 1988 held void 17 Dec 1912 | SRC-CER-033; EQ-CER-0001, -0042 | Law Dept, 19 Dec 1912: "The Supreme Court in a decision upon December 17, 1912, in case of City of Chicago vs. Professor Ross, denied the power ..." Both records' wording is supported. | correct |
| 7 | CER | Rosaries, communion set, Douay, Key of Heaven | PR-CER-0014 to -0018 | 78c, $1.87, $1.47, $3.98, 95c (p. 330 image) | correct |
| 8 | SEC | Lock and padlock prices | PR-SEC-0001 to -0015 | $7.10, $3.25, $1.80, $1.69, 65c, $1.95, $1.39 ("usual retail price ... $2.50"), $2.49, $4.49, 25c, $1.00, $1.30, 52c. The printed page is **523**. | prices correct; locator wrong (R5-A-02) |
| 9 | SEC | Safes $40 to $67, vault $12.45, box $5.45, Protectograph $6.75, freight 44/53/88c | PR-SEC-0017 to -0022 | All match (p. 335 image) | correct |
| 10 | SEC | Beer "$50 a barrel or more" | PR-SEC-0030 | Daily News, 17 Nov 1924, quoted on **p. 915** (leaf n950). p. 916 is the Sieben case. | quote correct; locator wrong (R5-A-04) |
| 11 | SEC | Pawnbroker licence $600 | PR-SEC-0031 | Moss p. 150: "Sect. 2905 ... six hundred ($600) dollars per annum" | correct |
| 12 | SEC | Store detectives $10 a day | PR-SEC-0037 | "two detectives ... from eight o'clock ... until six o'clock ... The first party agrees to pay McGuire & White $10 a day for each working day"; contract of 3 Sept 1907, continued orally to 1923; arrest of 23 Sept 1920 | correct |
| 13 | SEC | Divorce fee $100 plus $25 costs | PR-SEC-0049 | "he should pay $100 attorney's fee, $25 court costs and $100 at the time of the decree" | correct |
| 14 | SEC | Costs $6.50, $1.50 a day | PR-SEC-0051 | "costs of suit, taxed at $6.50, the same to be paid or worked out at the rate of $1.50 per day" | correct |
| 15 | SEC | Bondsmen $75 on $1,500 bail | PR-SEC-0052 | "bail was fixed at $1,500, which made it necessary for him to employ bondsmen, costing him $75". The 5 per cent is derived. | correct |
| 16 | SEC | $10 per investigator-day | PR-SEC-0059 | "$10 per day for each investigator, with necessary expenses"; $8,260 and $5,945.76 | correct |
| 17 | SEC | 1925 act s. 4: on-duty exemptions only | EQ-SEC-0037 / SRC-ARM-037 | s. 4 quoted; no permit procedure | correct |
| 18 | SEC | Star impersonation s. 3118 | EQ-SEC-0035 | "wear or use the badge or star used by the department of police ... fined not less than $10, nor more than $100" | correct |
| 19 | SEC | Purchase permit $2, dealer licence $100 (1922 code) | EQ-SEC-0055, -0056 texts | Moss s. 1260 "upon the payment of a fee of $2"; s. 1256 dealer licence | correct, but not recorded as prices (R5-A-05) |
| 20 | ARM | 1914 permit $1, dealer $25 | PR-ARM-0023, -0024 | "an annual license fee of Twenty-five Dollars ($25.00)"; "upon the payment of a fee of one dollar" (vol. 75, OCR) | correct for 1914 (R5-A-05) |
| 21 | ARM | Thompson $175, drum $21, case $20 | PR-ARM-0028 to -0030 | "five (5) Thompson sub-machine guns, complete, at $175.00 each and five (5) fifty-capacity magazines at $21.00 each, five (5) carrying cases ... at $20.00 each" from the Detective Publishing Company; deferred 2 Nov, passed (p. 1404) | correct |
| 22 | ARM | Trap guns $95, $130, $140 | PR-ARM-0031 to -0033 | Match (V.L.&A. p. 2 image) | correct |
| 23 | ARM | Cannon $11.55, blanks 95c per 25, targets $3.00, $4.25, $2.50 | PR-ARM-0037 to -0039, -0062, -0063 | Match (p. 31 image) | correct |
| 24 | ARM | Derringer $11.65, Handy Gun $16.60, Walther $32.50 | PR-ARM-0004, -0005, -0007 | The p. 47 image has the Derringer at $11.65 but prints no Handy Gun price. The wholesale price list (OCR) reads "Model 95 Double Derringer 946 11.65 Page 47 / H. & R. Handy Gun ... 12.00 16.60 Page 48". Walther "Price $32.50" (OCR). | correct (OCR for $16.60 and $32.50) |
| 25 | ARM | Winchester .22 "Models 1890 and 1906" $20.65 | PR-ARM-0014 | Model 1890 (560 F 321/322/323) $20.65; **Model 1906 (560 F 319) $17.98** (p. 460 image) | misattributed (R5-A-03) |
| 26 | ARM | Red Head trap load 97c and $18.45; rifle case $1.98 | PR-ARM-0015 to -0017 | Match (p. 461 image) | correct; locator vague (R5-A-03) |
| 27 | EDG | 15 Ward 105 knife prices | PR-EDG-0001 to -0015 | All match (p. 425 image) | correct |
| 28 | EDG | 10 Ward 106 knife prices, Fly-Lock $2.28 | PR-EDG-0019 to -0028; EQ-EDG-0015 | All match. Fly-Lock: "Knurled sliding button releases blade which flies open and automatically locks ... 46 F 3149 ... $2.28" | correct |
| 29 | EDG | Axe 95c, half hatchet $1.10, scout axe $1.35 | PR-EDG-0032 to -0034 | Match (leaf n542, printed p. 529) | correct |
| 30 | EDG/PRO | Fencing: broadswords $10 pair, foils $7.50, glove $2.25, masks $3.75 and $2.50, plastrons $4.50 and $6.00 | PR-EDG-0073, -0075, -0076; PR-PRO-0034 to -0037 | Match (V.L.&A. p. 89 image) | correct |
| 31 | PRO | Spalding aviation helmets, goggles, masks | PR-PRO-0021 to -0029 | No. 5 $5.00; No. 6 $12.00; No. 375 $7.50; RS $5.00; SA $15.00; No. 1 goggles $7.50; Oxygen Mask $35.00; AH $50.00; hard sole-leather Nos. 11–18 $8.00 to $12.00 (p. 80, "July 5, 1927", image) | correct (R5-A-28) |
| 32 | PRO | Catcher's mask $3.25, leg guards $5.85 | PR-PRO-0030, -0031 | "Regulation League Mask ... $3.25"; "Catchers' Leg Guard ... $5.85" (p. 463 image) | correct; place and locator wrong (R5-A-12) |
| 33 | PRO | Boxing helmet $5.00 | PR-PRO-0038; EQ-PRO-0047 citation | "BOXING HELMET ... Lined with finest white asbestos felt ... $5.00 net" on V.L.&A. leaf n38 (pp. 74–75, OCR). The citation says "about p. 69". | price correct; citation wrong (R5-A-17) |
| 34 | PRO | Dean body-armour prices | PR-PRO-0001 to -0005 | "(about $80)" p. 291; "retailed for about $25" and "forty-odd dollars" p. 123; "($15)"; "$27 per yard of 24 inches" (OCR) | correct |
| 35 | PRO | Firemen bought their own gear | EQ-PRO-0032; PR-PRO-0056 | "We have to buy our uniforms ... [b]uy helmets and rubber coats a[nd] fire clothes ... $9 or $10 for a new pair ... The city gives us a hose and axes for fires. All the other stuff we have to buy. Our boots ..." (OCR) | price correct; classification contradicted (R5-A-08) |

## 3. Findings

### R5-A-01 (should-fix): OCR-read sources marked `pages-read` or `full-text-read`
**Files:** all five.

**Affected (34 sources):**
- `firearms.json`: SRC-ARM-011, -013, -014, -031, -032
- `edged-weapons.json`: SRC-EDG-001, -002, -003, -004, -005, -014, -018, -020, -041
- `protective-equipment.json`: SRC-PRO-001, -011
- `security-and-investigation.json`: SRC-SEC-001, -002, -003, -004, -008, -009, -030 (`full-text-read`), -031, -033, -036
- `occult-and-ceremonial.json`: SRC-CER-001, -006, -007, -009, -019, -030, -033, -034

**Evidence:** Each source's own `limitations` or `notes` says the reading was OCR. Examples:
- SRC-EDG-014: "OCR only; prices not verified against page images".
- SRC-SEC-036: "OCR text; page images not checked".
- SRC-CER-033: "OCR text; the court opinion itself was not read".
- SRC-PRO-001: "OCR text of specific pages, not page images".

Methodology §5 says: "`excerpt-read`: an extract, OCR snippet or quoted passage was read, not the page image." This is the same pattern EQT-067 R4-05 fixed for eight other sources.

**Kept as they are.** These sources had their prices checked on the page images, by their authors and again in this review (§2 rows 1–3, 7, 27–28):
- SRC-EDG-011 (Ward 105) and SRC-EDG-012 (Ward 106)
- SRC-CER-012 (Dec 1927 Occult Digest) and SRC-CER-021 (Ward 106)
- SRC-SEC-007 (Ward 106; the author's note says page images were read)
- SRC-SEC-038 (leaves n94 and n98 to n102 read as images)

SRC-EDG-013 is mixed: the Ideal prices were checked on the image, the others are OCR. It can stay `pages-read` if its locator is narrowed to the image-checked page.

**Fix:**
- For each of the 34 sources, change `accessLevel` from `pages-read` (or `full-text-read`) to `excerpt-read`, and append to `limitations`: "EQT-087: OCR text only; accessLevel set to excerpt-read (methodology §5)."
- The validator's E011 treats `excerpt-read` as read, so no confidence needs to change.
- Pages this review read as images can be recorded on the source where the owner wishes, as EQT-067 did for SRC-EXP-024:
  - Crime Survey pp. 915–916 (SRC-SEC-001)
  - Moss is OCR only in this review, so nothing for SRC-SEC-008.

### R5-A-02 (should-fix): The Ward lock and padlock page is p. 523, not p. 524
**File:** `security-and-investigation.json`.

**Affected:**
- Prices PR-SEC-0001 to PR-SEC-0016 (`locator`).
- The citations and basis texts of EQ-SEC-0001 to EQ-SEC-0007.
- SRC-SEC-007 `locator`.

**Evidence:** https://archive.org/download/montgomery-ward-catalogue-106-1927/page/n536_w1600.jpg. The page with "20th Century Design Cylinder Front Door Locks ... $7.10", "Safety Night Latch ... $1.39", "Jimmy-Proof ... $2.49 / $4.49" and "Safety Padlocks" is folio **523**, printed bottom right. Every amount on it matches the records. Only the folio is wrong. The source locator already pairs "524 (leaf n536)", and the leaf is correct.

**Fix:**
- In the 16 prices, change `locator` from "p. 524" to "p. 523 (leaf n536)".
- In EQ-SEC-0001 to -0007, change citation `locator` from "p. 524" to "p. 523 (leaf n536)". In their `availability.basis` texts, replace "(p. 524" or "p. 524" with "p. 523".
- In SRC-SEC-007 `locator`, change "524 (leaf n536)" to "523 (leaf n536)".

### R5-A-03 (should-fix): The Winchester price covers only the Model 1890, and the Ward 106 firearms locators are vague
**File:** `firearms.json`.

**Affected:** PR-ARM-0014 on EQ-ARM-0016; PR-ARM-0015, -0016, -0017; EQ-ARM-0016 and EQ-ARM-0017 citations.

**Evidence:** https://archive.org/download/montgomery-ward-catalogue-106-1927/page/n463_w1600.jpg. The page reads:
- "Winchester Model 1890 ... 560 F 321 ... 560 F 322 ... 560 F 323 ... $20.65"
- "Winchester Model 1906 .22 Caliber Repeater 560 F 319 ... $17.98"
- On the same page: "Remington Auto-Loading No. 24 ... $23.54".

The next leaf, n464 (p. 461), has "Red Head Triumph ... trap load ... 97c ... $18.45" and "Shotgun and Repeating Rifle Cases ... $1.98". PR-ARM-0014's note already says "attribution to both models uncertain".

**Fix:**
- **PR-ARM-0014.** `itemAsListed`: change "Winchester slide-action .22 repeating rifle (Models 1890 and 1906)" to "Winchester Model 1890 .22 slide-action, octagon barrel (560 F 321-323)". `locator`: change "Catalogue 106" to "p. 460 (leaf n463)". `notes`: change to "Page image checked (EQT-087)."
- **New price on EQ-ARM-0016.** "Winchester Model 1906 .22 Caliber Repeater (560 F 319)", 17.98, each, SRC-ARM-004, p. 460 (leaf n463), mail-order, documented, directly-documented, "Page image checked (EQT-087)".
- **PR-ARM-0015, -0016, -0017.** `locator`: change "Catalogue 106" to "p. 461 (leaf n464)". `notes`: replace the "digits not checked" text with "Page image checked (EQT-087)."
- **Optional new price on EQ-ARM-0017.** Remington No. 24, $23.54, p. 460 (leaf n463).

### R5-A-04 (should-fix): The Crime Survey beer price is on p. 915
**File:** `security-and-investigation.json`. **Affected:** PR-SEC-0030 on EQ-SEC-0051.

**Evidence:** Page image https://archive.org/download/illinoiscrimesur00illi/page/n950_w1600.jpg (folio 915): "...after paying the syndicate $50 a barrel or more, and $35 easily covered the cost of production and the expense of 'fixing' ... —Daily News, November 17, 1924." Folio 916 (leaf n951) begins "Hoffman out of his dives" and is about the Sieben case.

**Fix:**
- `locator`: change "p. 916" to "p. 915 (leaf n950)".
- `date`: change "1924" to "1924-11-17".

### R5-A-05 (should-fix): The 1922 code fees for the purchase permit and dealer licence are in the text but not recorded as prices
**Files:** `firearms.json` and `security-and-investigation.json`.

**Affected:** PR-ARM-0023 and -0024 on EQ-ARM-0001; EQ-SEC-0055 and EQ-SEC-0056, which have no price observations.

**Evidence:**
- Council Proceedings vol. 75, 1914 ordinance (OCR), https://archive.org/details/proceedingsofcit75chic: "an annual license fee of Twenty-five Dollars ($25.00)" and "upon the payment of a fee of one dollar". PR-ARM-0023 and -0024 are correct for 1914.
- Moss 1923 (OCR, pp. 117–119), https://archive.org/details/mosschicagopolic00mossrich: "Permit to Purchase Required. Sect. 1260 ... upon the payment of a fee of $2." The dealer licence is ss. 1255–1256 at $100 a year, as EQ-SEC-0056's own description says.

So the only prices in the registry are the superseded 1914 ones. PR-ARM-0023 uses `priceType` `fee` and PR-ARM-0024 uses `license` for the same kind of city charge.

**Fix:**
- **New price on EQ-SEC-0055.** "Permit to purchase a concealable weapon (s. 1260)", 2.00, per permit, SRC-SEC-008, "pp. 118-119 (s. 1260)", Chicago, 1923, `license`, documented, directly-documented, notes "Fee as printed in 1923 (1922 code); in force in 1927 strongly-inferred. OCR text."
- **New price on EQ-SEC-0056.** "Deadly-weapon dealer's licence (ss. 1255-1256)", 100.00, per year, same source, `license`, with the same notes.
- **PR-ARM-0023.** `priceType`: change `fee` to `license`. Append to `notes`: "Superseded by the $2 fee of the 1922 code (see EQ-SEC-0055)."
- **PR-ARM-0024.** Append to `notes`: "Superseded by $100 under the 1922 code (EQ-SEC-0056)."

### R5-A-06 (should-fix): EQ-SEC-0013 still says a carry licence existed
**File:** `security-and-investigation.json`. **Affected:** EQ-SEC-0013 `legalConsiderations`.

**Evidence:**
- The record says: "carrying concealed outside needed a licence (see EQ-SEC-0037)".
- EQ-SEC-0037, as revised, says: "No statutory carry licence existed in 1927 (the 1925 act has only on-duty exemptions)".
- People v. Sheldon (https://static.case.law/ill/322/cases/0070-01.json) quotes s. 4 of the 1925 act: "No person shall carry concealed on or about his person a pistol, revolver or other fire-arm. This provision does not apply, however, to the following officers while engaged in the discharge of their official duties ..."

**Fix:** In `legalConsiderations`, replace "carrying concealed outside needed a licence (see EQ-SEC-0037)" with "carrying a concealed pistol off the premises was an offence under s. 4 of the 1925 act unless an on-duty exemption applied; the pre-1925 carry licence had been repealed (EQ-SEC-0037)".

### R5-A-07 (should-fix): EQ-SEC-0036's description contradicts itself
**File:** `security-and-investigation.json`. **Affected:** EQ-SEC-0036 `description`.

**Evidence:** The record says "the 1922 Chicago Municipal Code contains a section on detective agencies whose terms were not read", and later in the same description "The licence terms are now known from the 1920 ordinance and its 1926 amendment (see availability basis); the printed 1922 wording was not seen."

**Fix:** Delete "whose terms were not read", so the sentence ends "contains a section on detective agencies". Keep the later sentence.

### R5-A-08 (should-fix): EQ-PRO-0032 is classified `institutional`, but its own source says firemen bought their own gear
**File:** `protective-equipment.json`. **Affected:** EQ-PRO-0032 `description` and `availability.classification`.

**Evidence:** Daily Worker, 21 Jan 1924, p. 4 (OCR), https://archive.org/details/per_daily-worker_1924-01-21_1_318: "We have to buy our uniforms ... [b]uy helmets and rubber coats a[nd] fire clothes ... The city gives us a hose and axes for fires. All the other stuff we have to buy. Our boots have to be the best ..."

The record's basis already reports this. Its description still says "The sources read for this pass describe fire department breathing protection but not helmets, coats or boots, so this category is recorded as unverified", while classification is `institutional` and Chicago availability is `documented`.

**Fix:**
- `availability.classification`: change `institutional` to `specialist`. The gear was bought individually by members of one occupation.
- `description`: replace the second sentence with "A 1924 Chicago account (a partisan labour paper) says firemen bought their own uniforms, helmets, rubber coats, fire clothes and boots, while the city supplied hose and axes; makers, types and prices of helmets and coats were not found."
- Keep `confidence` `strongly-inferred`: 1924 to 1927, one partisan source.

### R5-A-09 (should-fix): EQ-CER-0042's description stops at 1912 and omits the law in force in 1927
**File:** `occult-and-ceremonial.json`. **Affected:** EQ-CER-0042 `description`.

**Evidence:**
- The description: "Chicago had tried and failed in 1912 to punish fortune-telling for money by ordinance, and the City Council then asked the legislature for power to forbid it".
- The record's own `legalConsiderations`: "In 1927: Illinois act in force 1 July 1917 (Criminal Code ch. 38 par. 273): taking money for fortune telling ..."
- The 1912 failure is confirmed (§2 row 6).

A reader of the description alone would conclude that paid readings were unregulated in 1927.

**Fix:** Append to `description`: "The legislature acted in 1917: from 1 July 1917 taking money for fortune-telling was a state offence, and the 1922 city code has its own sections (see legal considerations)."

This is wording only. It does not touch the open conflict with OD-GDI-07 and OD-EQ-15 recorded by EQT-086, which stays with the owner (§4).

### R5-A-10 (should-fix): `ubiquitous` without survey or census evidence
**File:** `edged-weapons.json`. **Affected:** EQ-EDG-0039 (butcher knife), EQ-EDG-0044 (kitchen knife set), EQ-EDG-0051 (letter opener).

**Evidence:**
- Their bases cite only a jobber's catalogue and national mail order, for example EQ-EDG-0044: "Jobber's listing (SRC-EDG-042) and Sears (SRC-CLO-003)".
- `availability-methodology.md` requires survey or census evidence for `ubiquitous`.
- EQ-EDG-0001 already applies the rule: "Classified `common`, not `ubiquitous`: `ubiquitous` needs survey or census evidence".

**Fix:** In all three records, change `availability.classification` from `ubiquitous` to `common`, and append to `basis` the EQ-EDG-0001 sentence.

### R5-A-11 (should-fix): The sawed-off shotgun is classified `common` on gang prevalence alone
**File:** `firearms.json`. **Affected:** EQ-ARM-0026.

**Evidence:** The basis reads "Classified by documented prevalence in Chicago gang violence and rural bank defence (SRC-ARM-008)." The classification is for the object generally. The gang-population prevalence is already carried by AV-ARM-0006, and the methodology says to use availability observations for population differences. The sources cited do not show that an ordinary buyer met or owned shortened shotguns commonly.

**Fix:**
- `availability.classification`: change `common` to `uncommon`.
- Append to `basis`: "Gang prevalence is recorded in AV-ARM-0006; no evidence of general ownership."
- Keep AV-ARM-0006.

### R5-A-12 (should-fix): Ward prices placed in Chicago, with missing locators
**File:** `protective-equipment.json`. **Affected:** PR-PRO-0030 and -0031 (EQ-PRO-0037); PR-PRO-0032 and -0033 (EQ-PRO-0029).

**Evidence:**
- SRC-PRO-002 is the Ward Catalogue 106. Its own geography is "National mail order (Baltimore house edition)", yet the four prices give `place` "Chicago (national mail order)".
- Page image https://archive.org/download/montgomery-ward-catalogue-106-1927/page/n466_w1600.jpg (folio 463) shows "Regulation League Mask ... $3.25" and "Catchers' Leg Guard ... $5.85". PR-PRO-0030 and -0031 have `locator` null.
- The rubber-glove page "~268" was not found in this review.
- The four prices are `documented` but carry `weakly-inferred` or `strongly-inferred` confidence for printed prices.

**Fix:**
- All four: change `place` to "United States, national mail order (Ward, Baltimore house edition)".
- PR-PRO-0030 and -0031: set `locator` to "p. 463 (leaf n466)" and `confidence` to `directly-documented`, with notes "Page image checked (EQT-087)."
- PR-PRO-0032 and -0033: leave the confidence unless the page is found. Add "page not located in EQT-087" to `notes`.

### R5-A-13 (should-fix): Relationships in the wrong direction or with the wrong type
**Files:** `firearms.json`, `edged-weapons.json`, `security-and-investigation.json`, `occult-and-ceremonial.json`.

**Evidence:** `equipment-relationships/README.md` §2 defines `maintenance-resource` as "Kept working by" and `storage-or-transport` as "Kept in, or moved by". The `from` record is the thing kept working, stored or moved. REL-EDG-0002 (razor → strop) and REL-ARM-0005 (shotgun → gun case) follow this. The following do not:

| Relationship | Now | Fix |
|---|---|---|
| REL-ARM-0037 | EQ-ARM-0052 (cleaning rods) `maintenance-resource` EQ-ARM-0023 | swap: from EQ-ARM-0023, to EQ-ARM-0052 |
| REL-ARM-0038 | EQ-ARM-0052 → EQ-ARM-0015 | swap: from EQ-ARM-0015, to EQ-ARM-0052 |
| REL-ARM-0039 | EQ-ARM-0053 (Hoppe's) → EQ-ARM-0001 | swap: from EQ-ARM-0001, to EQ-ARM-0053 |
| REL-EDG-0028 to -0031 | EQ-EDG-0047 (stones) → knives and axe | swap each: from the knife or axe, to EQ-EDG-0047 |
| REL-ARM-0041 | EQ-ARM-0054 (cartridge belt) `storage-or-transport` EQ-ARM-0036 (shells) | swap: from EQ-ARM-0036, to EQ-ARM-0054 |
| REL-ARM-0042 | EQ-ARM-0055 (shell bag) → EQ-ARM-0036 | swap: from EQ-ARM-0036, to EQ-ARM-0055 |
| REL-ARM-0044 | EQ-ARM-0056 (shell box carrier) → EQ-ARM-0057 (factory box) | swap: from EQ-ARM-0057, to EQ-ARM-0056 |
| REL-EDG-0034 | EQ-EDG-0055 (sheath) → EQ-EDG-0058 (knife) | swap: from EQ-EDG-0058, to EQ-EDG-0055 (as REL-EDG-0010 and -0011) |
| REL-SEC-0022 | EQ-SEC-0029 (case file and exhibit custody) → EQ-SEC-0051 (liquor) | swap: from EQ-SEC-0051, to EQ-SEC-0029 |
| REL-SEC-0062 | EQ-SEC-0066 (druggist's permit) `requires` EQ-SEC-0044 (prescription whiskey) | swap: from EQ-SEC-0044, to EQ-SEC-0066. The note "Prescription whiskey was sold through permitted retail druggists" describes the whiskey needing the permit. |
| REL-CER-0016 | EQ-CER-0037 (periodical) `storage-or-transport` EQ-CER-0035 (mail-order books) | change `type` to `commonly-carried-with`. The periodical did not store or move the books; the note says it "served as its publisher's mail-order catalogue". |

After a swap, a relationship whose new `from` sits in another file may stay where it is. The README already allows "a file other than their starting record's". All the swaps above stay within one file.

### R5-A-14 (should-fix): REL-SEC-0025 links the private investigator's kit to a licence repealed in 1925
**File:** `security-and-investigation.json`. **Affected:** REL-SEC-0025.

**Evidence:** The relationship is EQ-SEC-0037 `optional-accessory` EQ-OCC-0007, with the note "Carry licence by application to the chief of police." EQ-SEC-0037 says "The licence on these terms was therefore superseded before 1927." See also R5-A-06.

**Fix:** Delete REL-SEC-0025. Alternatively, keep it and change `note` to "Pre-1925 only: the 1919 carry licence (by application to the chief of police) was repealed in 1925 and was not available to a 1927 investigator."

### R5-A-15 (should-fix): Description claims the citations do not support
| Record | Claim | Problem | Fix |
|---|---|---|---|
| EQ-EDG-0050 | "Every shoe-repair shop, a fixture of Chicago's neighbourhoods, used them." | The only source is a Russell wholesale listing (SRC-EDG-042) | Replace with "Shoe-repair shops were the main users." (inference) |
| EQ-EDG-0021 | "brought home by soldiers or sold by dealers" | Single source, a 1924 New York auction; `directly-documented` | Change to "sold by dealers (a German trench bayonet-dagger appears in a 1924 New York auction); souvenirs brought home by soldiers are likely but not documented here", or cite a source for souvenirs |
| EQ-PRO-0010 | "in 1927 Chicago, construction and steel workers wore cloth caps and felt hats" | The citation (SRC-PRO-023, Smithsonian web article) dates hard-hat mandates and has no 1927 Chicago headwear evidence | Change to "before the mandates, construction workers generally wore cloth caps or felt hats" and mark as an inference, or add a Chicago photograph or source |
| EQ-PRO-0046 | "so women fenced in Chicago clubs as well" | A ladies' plastron in a catalogue shows a market, not Chicago club practice | Change to "a ladies' plastron was stocked, so the shop expected women customers" |
| EQ-PRO-0047 | "Worn in gymnasium sparring, not in professional bouts." | Not stated by V.L.&A. or Spalding | Delete the sentence, or mark it as inference |
| EQ-PRO-0055 | misconception "most shooters wore none" | No source on usage | Change to "Hearing protectors were sold in 1927; how widely shooters used them is not documented." |
| EQ-SEC-0014 | "safe deposit boxes were the normal place for bonds, deeds and jewelry of the middle and upper classes" | No Chicago usage evidence among the citations | Change "were the normal place" to "were a usual place offered by banks"; or cite |
| EQ-SEC-0020 | basis "Watchmen were a routine occupation in industrial Chicago" | Supports existence; `common` and "routine" rest on one homicide count | Add the 1927 appropriation-ordinance watchmen (PR-SEC-0036, SRC-ECO-007) to `citations` and `basis`. These are documented city watchmen, which supports the classification. |
| EQ-CER-0005 | misconception "That reputation grew after 1971 (The Exorcist)." | The film is not in the citations; SRC-CER-005 says "post-1970" | Cite SRC-CER-005 for the date, and change "(The Exorcist)" to "(popular horror films and religious campaigns from the 1970s)", or add a source |

### R5-A-16 (should-fix): Sources used but not cited
**File:** `occult-and-ceremonial.json`.
- **EQ-CER-0016.** Its price PR-CER-0032 uses SRC-CER-044, which is not in the record's `citations`. **Fix:** add `{sourceId: "SRC-CER-044", locator: <PR-CER-0032 locator>, supports: "1927 dream-book price"}`.
- **EQ-CER-0036.** The basis and introduction rely on "archive record" (archive.org `sixthseventhbook00dela`) and an "1880 English edition". Neither is a registered source. **Fix:** register the 1910 de Laurence edition (archive.org `sixthseventhbook00dela`) as a source, typed `primary-manual`, and cite it. Otherwise change `introduction.note` to "Date from the archive.org record; not registered as a source."

### R5-A-17 (should-fix): Wrong citation locator for the boxing helmet
**File:** `protective-equipment.json`. **Affected:** EQ-PRO-0047, citation of SRC-EXP-003.

**Evidence:** The record cites SRC-EXP-003 at "about p. 69". The boxing helmet ("Lined with finest white asbestos felt ... $5.00 net") is on V.L.&A. leaf n38, pp. 74–75 (OCR), https://archive.org/details/von-lengerke-antoine-sporting-goods-1926. PR-PRO-0038 has it right.

**Fix:** Change the citation `locator` from "about p. 69" to "p. 75 (leaf n38)".

### R5-A-18 (should-fix): A sentence in EQ-PRO-0017 has lost its subject
**File:** `protective-equipment.json`. **Affected:** EQ-PRO-0017 `description`.

**Evidence:** "... and a gas-mask canister with cotton filters about 63 per cent; were hot, irritated the skin and resisted breathing, and that workers often preferred handkerchiefs ..."

**Fix:** Replace "about 63 per cent; were hot, irritated the skin and resisted breathing, and that workers often preferred" with "about 63 per cent. The same summary reports that respirators were hot, irritated the skin and resisted breathing, and that workers often preferred".

### R5-A-19 (should-fix): A court case is typed as legislation, at a demo URL
**File:** `security-and-investigation.json`. **Affected:** SRC-SEC-005 (cited by EQ-SEC-0036); SRC-SEC-011 (cited by EQ-SEC-0024).

**Evidence:**
- SRC-SEC-005 is *City of Chicago v. O'Brien*, a court decision. Its `sourceType` is `primary-legislation`, and its `url` is `https://cap-redacted-demo.lil.tools/ill/268/cases/0228-01.json`, a Caselaw Access Project demo host.
- The same case is at `https://static.case.law/ill/268/cases/0228-01.json`, which returns HTTP 200.
- SRC-SEC-011 (*Jennings*) is also a court case typed `primary-legislation`.
- Every other case in these files is typed `primary-government` (for example SRC-SEC-039 and SRC-ARM-037).

**Fix:**
- SRC-SEC-005: change `url` to `https://static.case.law/ill/268/cases/0228-01.json`, and `sourceType` from `primary-legislation` to `primary-government`.
- SRC-SEC-011: change `sourceType` from `primary-legislation` to `primary-government`.

### R5-A-20 (should-fix): The unit of the Russell kitchen set disagrees with its notes
**File:** `edged-weapons.json`. **Affected:** PR-EDG-0053 (EQ-EDG-0044).

**Evidence:** `unit` "per set", but `notes` says "Jobber's wholesale price per dozen". The source was not opened, so it cannot be said which is right.

**Fix:** Check JRussell1927 at the locator. If the price is per dozen sets, change `unit` to "per dozen sets". If not, delete "per dozen" from `notes`.

### R5-A-21 (note): Subcategory vocabulary is not in the taxonomy
`equipment-taxonomy.md` does not list these subcategories:
- **ARM:** `ranges-and-licences` (EQ-ARM-0045 to -0051).
- **EDG:**
  - `hunting-and-sheath-knives`
  - `daggers-and-fighting-knives`
  - `fraternal-and-ceremonial-swords`
  - `occupational-implements`
  - `cane-swords-and-combination-canes`
  - `blackjacks-saps-and-knuckles`
  - `trade-and-kitchen-knives`
  - `desk-and-domestic`
  - `pocket-and-sporting-knives`
  - `sporting-blades`
- **PRO:** `sports-protection` (EQ-PRO-0045 to -0057), `industrial-protection` (EQ-PRO-0053, -0058 to -0061).
- **SEC:** `professional-services` (EQ-SEC-0069 to -0071).

Two concrete inconsistencies:
- EQ-EDG-0058, an imported *sheath* knife, is in `pocket-and-sporting-knives`, not `hunting-and-sheath-knives`.
- PRO uses `sports-protection` where the taxonomy wording is sporting protection.

**Suggested:** either add the EDG and PRO subcategory lists to the taxonomy, or rename. Move EQ-EDG-0058 to `hunting-and-sheath-knives`.

### R5-A-22 (note): Overlapping pairs
None is a clear duplicate, but each pair shares one object. Consider merging, or a sentence in each record that marks the boundary.

| Pair | Overlap | Suggestion |
|---|---|---|
| EQ-EDG-0031 "Fencing foil, mask and gloves" / EQ-PRO-0045 "Fencing mask" | The EDG record's name includes the mask. REL-EDG-0013 `requires` the mask. | Rename EQ-EDG-0031 to "Fencing foil and glove". |
| EQ-EDG-0027 Knights Templar sword / EQ-CER-0050 Templar uniform | REL-EDG-0015 makes the sword `part-of` the uniform. REL-CER-0029 makes them `commonly-carried-with`. | Keep one of the two relationships. |
| EQ-CER-0016 Dream book / EQ-CER-0045 Policy players' dream book | REL-CER-0024: "The policy dream book is the dream book with number sets added." | Merge, or state the split in both descriptions. |
| EQ-CER-0011 Gazing crystal / EQ-CER-0048 Crystal stand and mat | The same Simmons advertisement and prices appear in both. | Keep the stand price only on EQ-CER-0048. |
| EQ-EDG-0038 Hatchet and household axe / EQ-EDG-0057, EQ-EXP-0036 | The EQT-067 R4-14 pattern: Boy Scout axes are priced on EQ-EDG-0038 (PR-EDG-0077, -0078). | Move them to EQ-EDG-0057 or EQ-EXP-0036. |

### R5-A-23 (note): Introduction dates taken from the source date or from background knowledge
- **EQ-ARM-0016.** `introduction.date` "1927" for "Models 1890 and 1906".
- **EQ-ARM-0017.** "1927" ("described as new").
- **EQ-ARM-0043.** "1915" circa, with no source for the year.
- **EQ-EDG-0057.** "1898", noted "background knowledge". Methodology §5: "Background knowledge can guide where to look. It is not a citation."

**Suggested:** for EQ-ARM-0016, set the date to null and give "Model years 1890 and 1906 per catalogue model names; not verified" in the note, or use circa 1890. Give EQ-EDG-0057 a null date with an unresolved question.

### R5-A-24 (note): `priceType` choices
- **PR-ARM-0028 to -0030** (the city's Thompson purchase, verified) use `retail`, though the notes say "institutional purchase, not an advertised retail price". No schema value fits exactly. Keep it, or use `wholesale` with the note.
- **PR-SEC-0064** is an insurance premium typed `fee`. That is acceptable, but `estimate` fits "about $60,000" better.
- **PR-ARM-0023 and -0024:** see R5-A-05.

### R5-A-25 (note): `documented` prices and relationships with lower confidence
`checks.out` lists 13 `documented` prices whose confidence is below `directly-documented`, plus PR-PRO-0030 to -0033 (R5-A-12):
- PR-ARM-0021, -0027
- PR-EDG-0046
- PR-SEC-0008, -0030, -0037, -0039, -0040, -0041, -0046, -0062, -0063, -0064

It also lists 32 relationships with basis `documented` and confidence below `directly-documented`:
- REL-ARM-0013, -0022, -0023, -0027, -0033 to -0036
- REL-EDG-0013, -0015, -0024, -0032, -0037, -0038
- REL-PRO-0020, -0026 to -0028, -0032 to -0034
- REL-SEC-0008 to -0011, -0015, -0033, -0036, -0059, -0060
- REL-CER-0002, -0025

The methodology allows this when the printed figure is carried over one stated step, as in the EQT-067 R4-06 precedent. Most have that step in their notes. For example, PR-SEC-0037 is a 1907 contract applied to 1920; PR-SEC-0008 is the catalogue's own "usual retail price" claim, which is printed (§2 row 8), so it could be `directly-documented` with a note that it is the seller's claim.

No change is required. The owner may want a convention so that the step is always stated in `notes`.

### R5-A-26 (note): Weak relationship types
- **REL-ARM-0014.** Sawed-off shotgun `alternative-to` Thompson: the Crime Survey "names both".
- **REL-EDG-0021.** Fly-Lock `compatible-with` the switchblade category; `part-of` fits better.
- **REL-EDG-0022.** Trench knife `alternative-to` brass knuckles.
- **REL-SEC-0008.** Burglar-resistive safes `requires` time lock; only bank vaults and cannonball safes used time locks, so `optional-accessory` fits.
- **REL-SEC-0058.** Bail bond `alternative-to` handcuffs.
- **REL-SEC-0064.** Padlock injunction `requires` padlocks.
- **REL-SEC-0069.** Burglar's tools `alternative-to` second-hand dealer's record book.

All are labelled inferences. **Suggested:** delete REL-SEC-0058 and REL-SEC-0069, which add no information. Retype the others as indicated.

### R5-A-27 (note): The Simmons address is right in both records
The pass-1 concern was an apparent conflict between 105 North Clark St. and 35 N. Market St. The page images (§2 rows 1–5) show the dealer at 35 N. Market St. in November 1927 and at 105 North Clark St. in December 1927. **Suggested:** EQ-CER-0011 or EQ-CER-0048 may add "(35 N. Market St. in November 1927)". The November crystal sizes and prices also differ: 2¼-in $2.00, 3¼-in $4.00, 4-in $5.00.

### R5-A-28 (note): Prices now checked on the image whose notes still say OCR
These prices now match the page image:
- PR-PRO-0021 to -0029 (Spalding p. 80)
- PR-ARM-0014 to -0017 (handled in R5-A-03)
- PR-EDG-0032 to -0034 (Ward p. 529)

**Suggested:**
- Spalding notes: change "Taken from archive.org OCR text; page image not checked; digits may be misread" to "Page image checked (EQT-087)".
- PR-PRO-0029: add "Nos. 11-18 range $8.00-$12.00".
- PR-EDG-0032 to -0034: add "p. 529" to the locator "hardware page, leaf n542".

### R5-A-29 (note): Smaller record-level items
- **EQ-SEC-0003.** The basis keeps "'Ubiquitous' is an inference from its universal fitting in period housing" although the classification is `common`. Delete the sentence.
- **EQ-CER-0055.** Houdini's Margery box is classified `unverified` although the record is `directly-documented` and the object existed. `rare` (a single apparatus) or `experimental` fits better.
- **EQ-CER-0010.** `common` and Chicago `documented` rest on a 1928 count and 1930s fieldwork. Add "strongly-inferred for 1927" to the basis, or lower the confidence.
- **EQ-CER-0012.** "Hindu Black Magic Mirror" is the seller's term. Say so in the description, as other CER records do for trade names.
- **EQ-ARM-0062.** Chicago availability is `documented` from the ban alone. A ban shows the object existed and was regulated, not that it was on sale in 1927. This is acceptable with the classification `restricted`, but the basis should say so.
- **EQ-PRO-0034 against EQ-PRO-0035, -0036, -0038, -0040 to -0042 and -0050.** These rest on the same Spalding catalogue with "a Chicago store at 211 South State Street", but only EQ-PRO-0034 is `documented`; the rest are `inferred`. Likewise SRC-PRO-019 supports EQ-PRO-0016 as `documented` but EQ-PRO-0015 as `inferred`. **Suggested:** decide once whether a national catalogue that names a Chicago store counts as Chicago evidence, and apply it to all of them.
- **EQ-ARM-0060** is merged into EQ-EXP-0082. It is correct and carries nothing.

## 4. Owner decisions

No new conflict was found. These items, raised in EQT-086, are still open in these files, and this review does not resolve them:
- **Fortune-telling.** The 1917 Illinois act and 1922 city code ss. 2629–2631, recorded in the CER `legalConsiderations` fields, against OD-GDI-07 and OD-EQ-15 (fortune-telling as lawful commerce). R5-A-09 only aligns EQ-CER-0042's description with its own legal field.
- **Knives.** The 1928 Corporation Counsel narrowing of s. 1248 against the OD-GDI-07 city default. This review re-read s. 1248 in Moss: "any pistol, revolver, derringer, bowie-knife, dirk, knife, razor or dagger ... unless licensed to do so under ... an Act of the general assembly ... or ... a duly ... qualified peace officer". This is consistent with the records as they stand.
- **Blackjacks.** The per se ban for private persons (Sheldon quotes s. 1: "any blackjack, slung-shot, sand-club, sand-bag, metal knuckles, bludgeon") against the OD-EQ-13 police personal-kit default (EQ-EDG-0033; REL-EDG-0005's note "banned per se for private persons" is consistent with both).
- **The E010 schema gap.**

## 5. Checked and found correct

- **Prices.** Every amount on the 35 spot-check rows matches the source. The only problems are the locators and attribution in R5-A-02, -03, -04, -12 and -17.
- **Fly-Lock.** EQ-EDG-0015's quotation is exact. Its framing (sold openly in 1927; the federal definition came in 1958) is sound.
- **Sheldon.** SRC-ARM-037's summary of ss. 1 and 4 is exact. EQ-SEC-0037's "no permit procedure" is right.
- **Moss.** The weapons, pawnbroker and police-star sections match EQ-SEC-0035, -0055, -0056 and -0057.
- **Caselaw fee prices.** PR-SEC-0037, -0049, -0051, -0052 and -0059 match their cases. Their dates, places and derived figures (the 5 per cent bond rate; 826 investigator-days) are stated as derived.
- **Thompson.** The Council order matches PR-ARM-0028 to -0030. The seller was the Detective Publishing Company, 1029 South Wabash, as the records already say.
- **AV observations.** All 90 were read. They are consistent with their records, apart from AV-ARM-0006, which is consistent but bears on R5-A-11.
- **Safety and policy.** Nothing was found against methodology §7.
  - Lock, safe and alarm records give prices and legal context, with no bypass detail.
  - Weapons records give no loading, modification, concealment or construction detail.
  - The occult records frame claims as claims, for example EQ-CER-0046, the postal fraud orders and EQ-CER-0009 investigator controls.
  - Catholic, Spiritualist, Theosophical and fraternal items are described neutrally.
  - All gameDesignNotes are labelled "Proposal only"; the check gave 0 exceptions.

## 6. Finding counts

| Severity | Count | IDs |
|---|---:|---|
| Blocker | 0 | none |
| Should-fix | 20 | R5-A-01 to R5-A-20 |
| Note | 9 | R5-A-21 to R5-A-29 |

## 7. Per-record status

**How the table is built.**
- `reviewed-with-findings` lists every finding that needs a change to the equipment record itself, to its prices or availability observations, or to a relationship whose `from` is the record.
- Source-level findings (R5-A-01, R5-A-19) are not repeated here, except R5-A-19 on the records whose only use of the source is the fixed item.
- Notes that suggest no concrete change (R5-A-25, R5-A-27) do not change status.
- `source-checked = yes` means that at least one of the record's prices or claims was compared with the opened source in pass 2 (§2).


### firearms.json

| Record | Proposed reviewStatus | Source-checked |
|---|---|---|
| EQ-ARM-0001 | reviewed-with-findings (R5-A-05) | yes |
| EQ-ARM-0002 | reviewed | no |
| EQ-ARM-0003 | reviewed | no |
| EQ-ARM-0004 | reviewed | no |
| EQ-ARM-0005 | reviewed | no |
| EQ-ARM-0006 | reviewed | no |
| EQ-ARM-0007 | reviewed | no |
| EQ-ARM-0008 | reviewed | no |
| EQ-ARM-0009 | reviewed | no |
| EQ-ARM-0010 | reviewed | no |
| EQ-ARM-0011 | reviewed | no |
| EQ-ARM-0012 | reviewed | no |
| EQ-ARM-0013 | reviewed | no |
| EQ-ARM-0014 | reviewed | yes |
| EQ-ARM-0015 | reviewed | no |
| EQ-ARM-0016 | reviewed-with-findings (R5-A-03, R5-A-23) | yes |
| EQ-ARM-0017 | reviewed-with-findings (R5-A-03, R5-A-23) | no |
| EQ-ARM-0018 | reviewed | no |
| EQ-ARM-0019 | reviewed | no |
| EQ-ARM-0020 | reviewed | no |
| EQ-ARM-0021 | reviewed | no |
| EQ-ARM-0022 | reviewed | no |
| EQ-ARM-0023 | reviewed | no |
| EQ-ARM-0024 | reviewed | no |
| EQ-ARM-0025 | reviewed | no |
| EQ-ARM-0026 | reviewed-with-findings (R5-A-11, R5-A-26) | no |
| EQ-ARM-0027 | reviewed | no |
| EQ-ARM-0028 | reviewed-with-findings (R5-A-24) | yes |
| EQ-ARM-0029 | reviewed | no |
| EQ-ARM-0030 | reviewed | yes |
| EQ-ARM-0031 | reviewed | no |
| EQ-ARM-0032 | reviewed | no |
| EQ-ARM-0033 | reviewed | yes |
| EQ-ARM-0034 | reviewed | no |
| EQ-ARM-0035 | reviewed | no |
| EQ-ARM-0036 | reviewed-with-findings (R5-A-03) | yes |
| EQ-ARM-0037 | reviewed | no |
| EQ-ARM-0038 | reviewed-with-findings (R5-A-03) | yes |
| EQ-ARM-0039 | reviewed | no |
| EQ-ARM-0040 | reviewed | no |
| EQ-ARM-0041 | reviewed | no |
| EQ-ARM-0042 | reviewed | no |
| EQ-ARM-0043 | reviewed-with-findings (R5-A-23) | yes |
| EQ-ARM-0044 | reviewed | no |
| EQ-ARM-0045 | reviewed | no |
| EQ-ARM-0046 | reviewed | no |
| EQ-ARM-0047 | reviewed | yes |
| EQ-ARM-0048 | reviewed | no |
| EQ-ARM-0049 | reviewed | no |
| EQ-ARM-0050 | reviewed | no |
| EQ-ARM-0051 | reviewed | no |
| EQ-ARM-0052 | reviewed-with-findings (R5-A-13) | no |
| EQ-ARM-0053 | reviewed-with-findings (R5-A-13) | no |
| EQ-ARM-0054 | reviewed-with-findings (R5-A-13) | no |
| EQ-ARM-0055 | reviewed-with-findings (R5-A-13) | no |
| EQ-ARM-0056 | reviewed-with-findings (R5-A-13) | no |
| EQ-ARM-0057 | reviewed | no |
| EQ-ARM-0058 | reviewed | yes |
| EQ-ARM-0059 | reviewed | yes |
| EQ-ARM-0060 | reviewed | no |
| EQ-ARM-0061 | reviewed | no |
| EQ-ARM-0062 | reviewed-with-findings (R5-A-29) | no |

### edged-weapons.json

| Record | Proposed reviewStatus | Source-checked |
|---|---|---|
| EQ-EDG-0001 | reviewed | no |
| EQ-EDG-0002 | reviewed | yes |
| EQ-EDG-0003 | reviewed | yes |
| EQ-EDG-0004 | reviewed | yes |
| EQ-EDG-0005 | reviewed | yes |
| EQ-EDG-0006 | reviewed | no |
| EQ-EDG-0007 | reviewed | yes |
| EQ-EDG-0008 | reviewed | yes |
| EQ-EDG-0009 | reviewed | yes |
| EQ-EDG-0010 | reviewed | yes |
| EQ-EDG-0011 | reviewed | no |
| EQ-EDG-0012 | reviewed | yes |
| EQ-EDG-0013 | reviewed | yes |
| EQ-EDG-0014 | reviewed | no |
| EQ-EDG-0015 | reviewed-with-findings (R5-A-26) | yes |
| EQ-EDG-0016 | reviewed | yes |
| EQ-EDG-0017 | reviewed | no |
| EQ-EDG-0018 | reviewed-with-findings (R5-A-26) | no |
| EQ-EDG-0019 | reviewed | no |
| EQ-EDG-0020 | reviewed | no |
| EQ-EDG-0021 | reviewed-with-findings (R5-A-15) | no |
| EQ-EDG-0022 | reviewed | no |
| EQ-EDG-0023 | reviewed | no |
| EQ-EDG-0024 | reviewed | no |
| EQ-EDG-0025 | reviewed | no |
| EQ-EDG-0026 | reviewed | no |
| EQ-EDG-0027 | reviewed-with-findings (R5-A-22) | no |
| EQ-EDG-0028 | reviewed | no |
| EQ-EDG-0029 | reviewed | no |
| EQ-EDG-0030 | reviewed | no |
| EQ-EDG-0031 | reviewed-with-findings (R5-A-22) | yes |
| EQ-EDG-0032 | reviewed | no |
| EQ-EDG-0033 | reviewed | no |
| EQ-EDG-0034 | reviewed | no |
| EQ-EDG-0035 | reviewed | no |
| EQ-EDG-0036 | reviewed | no |
| EQ-EDG-0037 | reviewed | no |
| EQ-EDG-0038 | reviewed-with-findings (R5-A-22, R5-A-28) | yes |
| EQ-EDG-0039 | reviewed-with-findings (R5-A-10) | no |
| EQ-EDG-0040 | reviewed | no |
| EQ-EDG-0041 | reviewed | no |
| EQ-EDG-0042 | reviewed | no |
| EQ-EDG-0043 | reviewed | no |
| EQ-EDG-0044 | reviewed-with-findings (R5-A-10, R5-A-20) | no |
| EQ-EDG-0045 | reviewed | no |
| EQ-EDG-0046 | reviewed | no |
| EQ-EDG-0047 | reviewed-with-findings (R5-A-13) | no |
| EQ-EDG-0048 | reviewed | no |
| EQ-EDG-0049 | reviewed | no |
| EQ-EDG-0050 | reviewed-with-findings (R5-A-15) | no |
| EQ-EDG-0051 | reviewed-with-findings (R5-A-10) | no |
| EQ-EDG-0052 | reviewed | no |
| EQ-EDG-0053 | reviewed | no |
| EQ-EDG-0054 | reviewed | no |
| EQ-EDG-0055 | reviewed-with-findings (R5-A-13) | no |
| EQ-EDG-0056 | reviewed | no |
| EQ-EDG-0057 | reviewed-with-findings (R5-A-23) | no |
| EQ-EDG-0058 | reviewed-with-findings (R5-A-21) | no |
| EQ-EDG-0059 | reviewed | yes |
| EQ-EDG-0060 | reviewed | no |

### protective-equipment.json

| Record | Proposed reviewStatus | Source-checked |
|---|---|---|
| EQ-PRO-0001 | reviewed | no |
| EQ-PRO-0002 | reviewed | yes |
| EQ-PRO-0003 | reviewed | no |
| EQ-PRO-0004 | reviewed | no |
| EQ-PRO-0005 | reviewed | yes |
| EQ-PRO-0006 | reviewed | no |
| EQ-PRO-0007 | reviewed | no |
| EQ-PRO-0008 | reviewed | no |
| EQ-PRO-0009 | reviewed | no |
| EQ-PRO-0010 | reviewed-with-findings (R5-A-15) | no |
| EQ-PRO-0011 | reviewed | no |
| EQ-PRO-0012 | reviewed | no |
| EQ-PRO-0013 | reviewed | no |
| EQ-PRO-0014 | reviewed-with-findings (R5-A-28) | yes |
| EQ-PRO-0015 | reviewed-with-findings (R5-A-29) | no |
| EQ-PRO-0016 | reviewed-with-findings (R5-A-29) | no |
| EQ-PRO-0017 | reviewed-with-findings (R5-A-18) | no |
| EQ-PRO-0018 | reviewed | no |
| EQ-PRO-0019 | reviewed | no |
| EQ-PRO-0020 | reviewed | no |
| EQ-PRO-0021 | reviewed | no |
| EQ-PRO-0022 | reviewed | no |
| EQ-PRO-0023 | reviewed | no |
| EQ-PRO-0024 | reviewed | no |
| EQ-PRO-0025 | reviewed | no |
| EQ-PRO-0026 | reviewed | no |
| EQ-PRO-0027 | reviewed | no |
| EQ-PRO-0028 | reviewed | no |
| EQ-PRO-0029 | reviewed-with-findings (R5-A-12) | no |
| EQ-PRO-0030 | reviewed | no |
| EQ-PRO-0031 | reviewed | no |
| EQ-PRO-0032 | reviewed-with-findings (R5-A-08) | yes |
| EQ-PRO-0033 | reviewed | no |
| EQ-PRO-0034 | reviewed-with-findings (R5-A-29) | no |
| EQ-PRO-0035 | reviewed-with-findings (R5-A-29) | no |
| EQ-PRO-0036 | reviewed-with-findings (R5-A-29) | no |
| EQ-PRO-0037 | reviewed-with-findings (R5-A-12) | yes |
| EQ-PRO-0038 | reviewed-with-findings (R5-A-29) | no |
| EQ-PRO-0039 | reviewed | no |
| EQ-PRO-0040 | reviewed-with-findings (R5-A-28, R5-A-29) | yes |
| EQ-PRO-0041 | reviewed-with-findings (R5-A-28, R5-A-29) | yes |
| EQ-PRO-0042 | reviewed-with-findings (R5-A-28, R5-A-29) | yes |
| EQ-PRO-0043 | reviewed | no |
| EQ-PRO-0044 | reviewed | no |
| EQ-PRO-0045 | reviewed-with-findings (R5-A-21, R5-A-22) | yes |
| EQ-PRO-0046 | reviewed-with-findings (R5-A-15, R5-A-21) | yes |
| EQ-PRO-0047 | reviewed-with-findings (R5-A-15, R5-A-17, R5-A-21) | yes |
| EQ-PRO-0048 | reviewed-with-findings (R5-A-21) | no |
| EQ-PRO-0049 | reviewed-with-findings (R5-A-21) | no |
| EQ-PRO-0050 | reviewed-with-findings (R5-A-21, R5-A-29) | no |
| EQ-PRO-0051 | reviewed-with-findings (R5-A-21) | no |
| EQ-PRO-0052 | reviewed-with-findings (R5-A-21) | no |
| EQ-PRO-0053 | reviewed | no |
| EQ-PRO-0054 | reviewed-with-findings (R5-A-21) | no |
| EQ-PRO-0055 | reviewed-with-findings (R5-A-15, R5-A-21) | no |
| EQ-PRO-0056 | reviewed-with-findings (R5-A-21) | no |
| EQ-PRO-0057 | reviewed-with-findings (R5-A-21) | no |
| EQ-PRO-0058 | reviewed | no |
| EQ-PRO-0059 | reviewed | no |
| EQ-PRO-0060 | reviewed | no |
| EQ-PRO-0061 | reviewed | no |
| EQ-PRO-0062 | reviewed | no |

### security-and-investigation.json

| Record | Proposed reviewStatus | Source-checked |
|---|---|---|
| EQ-SEC-0001 | reviewed-with-findings (R5-A-02) | yes |
| EQ-SEC-0002 | reviewed-with-findings (R5-A-02) | yes |
| EQ-SEC-0003 | reviewed-with-findings (R5-A-02, R5-A-29) | yes |
| EQ-SEC-0004 | reviewed-with-findings (R5-A-02) | yes |
| EQ-SEC-0005 | reviewed-with-findings (R5-A-02) | yes |
| EQ-SEC-0006 | reviewed-with-findings (R5-A-02) | yes |
| EQ-SEC-0007 | reviewed-with-findings (R5-A-02) | no |
| EQ-SEC-0008 | reviewed | yes |
| EQ-SEC-0009 | reviewed | yes |
| EQ-SEC-0010 | reviewed | yes |
| EQ-SEC-0011 | reviewed-with-findings (R5-A-26) | no |
| EQ-SEC-0012 | reviewed | no |
| EQ-SEC-0013 | reviewed-with-findings (R5-A-06) | no |
| EQ-SEC-0014 | reviewed-with-findings (R5-A-15) | no |
| EQ-SEC-0015 | reviewed | no |
| EQ-SEC-0016 | reviewed | no |
| EQ-SEC-0017 | reviewed | no |
| EQ-SEC-0018 | reviewed | no |
| EQ-SEC-0019 | reviewed | no |
| EQ-SEC-0020 | reviewed-with-findings (R5-A-15) | no |
| EQ-SEC-0021 | reviewed | no |
| EQ-SEC-0022 | reviewed | no |
| EQ-SEC-0023 | reviewed | no |
| EQ-SEC-0024 | reviewed-with-findings (R5-A-19) | no |
| EQ-SEC-0025 | reviewed | no |
| EQ-SEC-0026 | reviewed | no |
| EQ-SEC-0027 | reviewed | no |
| EQ-SEC-0028 | reviewed | no |
| EQ-SEC-0029 | reviewed-with-findings (R5-A-13) | no |
| EQ-SEC-0030 | reviewed | no |
| EQ-SEC-0031 | reviewed | no |
| EQ-SEC-0032 | reviewed | no |
| EQ-SEC-0033 | reviewed | no |
| EQ-SEC-0034 | reviewed | no |
| EQ-SEC-0035 | reviewed | yes |
| EQ-SEC-0036 | reviewed-with-findings (R5-A-07, R5-A-19) | no |
| EQ-SEC-0037 | reviewed-with-findings (R5-A-14) | yes |
| EQ-SEC-0038 | reviewed | yes |
| EQ-SEC-0039 | reviewed | no |
| EQ-SEC-0040 | reviewed | no |
| EQ-SEC-0041 | reviewed | no |
| EQ-SEC-0042 | reviewed | no |
| EQ-SEC-0043 | reviewed | no |
| EQ-SEC-0044 | reviewed | no |
| EQ-SEC-0045 | reviewed | no |
| EQ-SEC-0046 | reviewed | no |
| EQ-SEC-0047 | reviewed | no |
| EQ-SEC-0048 | reviewed | no |
| EQ-SEC-0049 | reviewed | no |
| EQ-SEC-0050 | reviewed | no |
| EQ-SEC-0051 | reviewed-with-findings (R5-A-04) | yes |
| EQ-SEC-0052 | reviewed | no |
| EQ-SEC-0053 | reviewed-with-findings (R5-A-26) | no |
| EQ-SEC-0054 | reviewed | no |
| EQ-SEC-0055 | reviewed-with-findings (R5-A-05) | yes |
| EQ-SEC-0056 | reviewed-with-findings (R5-A-05) | yes |
| EQ-SEC-0057 | reviewed | yes |
| EQ-SEC-0058 | reviewed | no |
| EQ-SEC-0059 | reviewed | no |
| EQ-SEC-0060 | reviewed | no |
| EQ-SEC-0061 | reviewed | no |
| EQ-SEC-0062 | reviewed | no |
| EQ-SEC-0063 | reviewed-with-findings (R5-A-26) | yes |
| EQ-SEC-0064 | reviewed | no |
| EQ-SEC-0065 | reviewed | no |
| EQ-SEC-0066 | reviewed-with-findings (R5-A-13) | no |
| EQ-SEC-0067 | reviewed-with-findings (R5-A-26) | no |
| EQ-SEC-0068 | reviewed | no |
| EQ-SEC-0069 | reviewed | yes |
| EQ-SEC-0070 | reviewed | yes |
| EQ-SEC-0071 | reviewed-with-findings (R5-A-24) | no |

### occult-and-ceremonial.json

| Record | Proposed reviewStatus | Source-checked |
|---|---|---|
| EQ-CER-0001 | reviewed | yes |
| EQ-CER-0002 | reviewed | no |
| EQ-CER-0003 | reviewed | yes |
| EQ-CER-0004 | reviewed | no |
| EQ-CER-0005 | reviewed-with-findings (R5-A-15) | yes |
| EQ-CER-0006 | reviewed | no |
| EQ-CER-0007 | reviewed | no |
| EQ-CER-0008 | reviewed | no |
| EQ-CER-0009 | reviewed | no |
| EQ-CER-0010 | reviewed-with-findings (R5-A-29) | no |
| EQ-CER-0011 | reviewed-with-findings (R5-A-22) | yes |
| EQ-CER-0012 | reviewed-with-findings (R5-A-29) | no |
| EQ-CER-0013 | reviewed | no |
| EQ-CER-0014 | reviewed | no |
| EQ-CER-0015 | reviewed | no |
| EQ-CER-0016 | reviewed-with-findings (R5-A-16, R5-A-22) | no |
| EQ-CER-0017 | reviewed | no |
| EQ-CER-0018 | reviewed | no |
| EQ-CER-0019 | reviewed | no |
| EQ-CER-0020 | reviewed | no |
| EQ-CER-0021 | reviewed | no |
| EQ-CER-0022 | reviewed | yes |
| EQ-CER-0023 | reviewed | yes |
| EQ-CER-0024 | reviewed | yes |
| EQ-CER-0025 | reviewed | no |
| EQ-CER-0026 | reviewed | no |
| EQ-CER-0027 | reviewed | no |
| EQ-CER-0028 | reviewed | no |
| EQ-CER-0029 | reviewed | no |
| EQ-CER-0030 | reviewed | no |
| EQ-CER-0031 | reviewed | no |
| EQ-CER-0032 | reviewed | no |
| EQ-CER-0033 | reviewed | no |
| EQ-CER-0034 | reviewed | no |
| EQ-CER-0035 | reviewed | no |
| EQ-CER-0036 | reviewed-with-findings (R5-A-16) | no |
| EQ-CER-0037 | reviewed-with-findings (R5-A-13) | no |
| EQ-CER-0038 | reviewed | no |
| EQ-CER-0039 | reviewed | no |
| EQ-CER-0040 | reviewed | no |
| EQ-CER-0041 | reviewed | no |
| EQ-CER-0042 | reviewed-with-findings (R5-A-09) | yes |
| EQ-CER-0043 | reviewed | no |
| EQ-CER-0044 | reviewed | no |
| EQ-CER-0045 | reviewed-with-findings (R5-A-22) | no |
| EQ-CER-0046 | reviewed | no |
| EQ-CER-0047 | reviewed | yes |
| EQ-CER-0048 | reviewed-with-findings (R5-A-22) | no |
| EQ-CER-0049 | reviewed | no |
| EQ-CER-0050 | reviewed-with-findings (R5-A-22) | no |
| EQ-CER-0051 | reviewed | no |
| EQ-CER-0052 | reviewed | no |
| EQ-CER-0053 | reviewed | no |
| EQ-CER-0054 | reviewed | no |
| EQ-CER-0055 | reviewed-with-findings (R5-A-29) | no |

## 8. Resolution (EQT-088)

Status: resolved by the integrator, 2026-12-06. Nothing committed. Each should-fix finding that turned on a source was checked against it before any change. The edits were made with scripts kept outside the repository (`fix_a.py`, `owner.py`, `status.py`, `fix_post.py`, `fix_post2.py` in the session scratchpad; JSON loaded and dumped with indent 2, key order kept, every text replacement asserted against the old text). No other agent's script was rerun.

Sources re-read for the fixes (page images unless marked OCR):

- Montgomery Ward 106 (Baltimore), `montgomery-ward-catalogue-106-1927`: leaves n463 (p. 460), n464 (p. 461), n466 (p. 463), n536 (p. 523).
- Illinois Crime Survey, `illinoiscrimesur00illi`: leaf n950 (p. 915).
- Moss, *Chicago Police Manual* (OCR): ss. 1255-1256 (p. 117) and s. 1260 (pp. 118-119).
- John Russell 1927 jobber's compilation (OCR): No. 3059, "Per Set ... $4 00".
- Von Lengerke & Antoine 1926: leaf n38 (p. 75), as PR-PRO-0038 already records (EQT-081 image check).
- static.case.law, `ill/268/cases/0228-01.json` (HTTP 200); archive.org metadata of `sixthseventhbook00dela`.

Validation after all EQT-088 fixes: `validate --root /home/user/aevor` gives *15 workstream files, 0 errors, 39 warnings*, the same warning set as before. `build` rewrote the consolidated files and `registry-summary.md`; `build --check` passed (exit 0).

Net changes in this group's files: prices +4 (PR-ARM-0071, -0072, PR-SEC-0065, -0066); sources +1 (SRC-CER-056); relationships −3 (REL-CER-0029, REL-SEC-0058, REL-SEC-0069).

| Finding | Outcome | What changed | Files |
|---|---|---|---|
| R5-A-01 | Fixed | The 34 sources changed to `excerpt-read`, each with "EQT-087: OCR text only; accessLevel set to excerpt-read (methodology §5)." in `limitations`. SRC-SEC-001's locator now records pp. 915-916 (leaves n950-n951) as read from page images. No confidence changed (E011 treats `excerpt-read` as read). | all five |
| R5-A-02 | Fixed | **Check:** leaf n536 is folio 523. PR-SEC-0001 to -0016 locators "p. 523 (leaf n536)"; EQ-SEC-0001 to -0007 citation locators and bases; SRC-SEC-007 locator. | `security-and-investigation.json` |
| R5-A-03 | Fixed | **Check:** leaf n463 (p. 460) has the Model 1890 (560 F 321-323) at $20.65, the Model 1906 (560 F 319) at $17.98 and the Remington No. 24 at $23.54; n464 is p. 461. PR-ARM-0014 itemAsListed, locator and note as proposed; new PR-ARM-0071 (Model 1906, $17.98) on EQ-ARM-0016 and PR-ARM-0072 (Remington No. 24, $23.54) on EQ-ARM-0017; PR-ARM-0015 to -0017 locators "p. 461 (leaf n464)" with "Page image checked (EQT-087)."; EQ-ARM-0016 and -0017 citation locators; EQ-ARM-0016's description gives both prices and its "check the page image" question was removed. | `firearms.json` |
| R5-A-04 | Fixed | **Check:** leaf n950 (folio 915) has "$50 a barrel or more", citing the *Daily News* of 17 November 1924. PR-SEC-0030 locator and date. | `security-and-investigation.json` |
| R5-A-05 | Fixed | **Check:** Moss (OCR) gives the s. 1260 permit fee of $2 and the ss. 1255-1256 dealer fee of $100. New PR-SEC-0065 ($2, EQ-SEC-0055) and PR-SEC-0066 ($100 a year, EQ-SEC-0056), `license`, 1923, with the proposed note. PR-ARM-0023 retyped `license`; both 1914 prices note that they were superseded. | `security-and-investigation.json`, `firearms.json` |
| R5-A-06 | Fixed | EQ-SEC-0013 `legalConsiderations` as proposed. | `security-and-investigation.json` |
| R5-A-07 | Fixed | "whose terms were not read" deleted from EQ-SEC-0036. | `security-and-investigation.json` |
| R5-A-08 | Fixed | EQ-PRO-0032 classification `specialist`; description sentence replaced as proposed; confidence kept. | `protective-equipment.json` |
| R5-A-09 | Fixed | The proposed sentence appended to EQ-CER-0042's description. The owner has since ruled on fortune-telling (below). | `occult-and-ceremonial.json` |
| R5-A-10 | Fixed | EQ-EDG-0039, -0044, -0051 classification `common`, with the EQ-EDG-0001 sentence in each basis. | `edged-weapons.json` |
| R5-A-11 | Fixed | EQ-ARM-0026 classification `uncommon`; basis points to AV-ARM-0006. | `firearms.json` |
| R5-A-12 | Fixed | **Check:** leaf n466 (p. 463) shows the mask at $3.25 and leg guard at $5.85. All four prices have the national mail-order `place`; PR-PRO-0030 and -0031 have locator "p. 463 (leaf n466)" and `directly-documented`; PR-PRO-0032 and -0033 note that the page was not located. | `protective-equipment.json` |
| R5-A-13 | Fixed | The 13 listed relationships had `from` and `to` swapped (REL-ARM-0037 to -0039, -0041, -0042, -0044; REL-EDG-0028 to -0031, -0034; REL-SEC-0022, -0062); REL-CER-0016 retyped `commonly-carried-with`. The dependency guide notes the change. | `firearms.json`, `edged-weapons.json`, `security-and-investigation.json`, `occult-and-ceremonial.json`, `equipment-relationships/README.md` |
| R5-A-14 | Fixed (the alternative) | REL-SEC-0025 kept, with the proposed "Pre-1925 only ..." note. | `security-and-investigation.json` |
| R5-A-15 | Fixed | All nine rows as proposed. EQ-PRO-0047's sentence is kept as an inference ("Made for sparring (inference from the catalogue descriptions)"). EQ-SEC-0020 now cites SRC-ECO-007 (PR-SEC-0036's locator) for the city watchmen; EQ-CER-0005 cites SRC-CER-005 for the post-1970 reputation. | `edged-weapons.json`, `protective-equipment.json`, `security-and-investigation.json`, `occult-and-ceremonial.json` |
| R5-A-16 | Fixed | EQ-CER-0016 cites SRC-CER-044 for PR-CER-0032. New SRC-CER-056 (the 1910 de Laurence edition, archive.org `sixthseventhbook00dela`, `primary-manual`, `catalog-record-only`: only the Library of Congress catalogue record was read), cited by EQ-CER-0036 in its citations, introduction note and basis. | `occult-and-ceremonial.json` |
| R5-A-17 | Fixed | EQ-PRO-0047 citation locator "p. 75 (leaf n38)". | `protective-equipment.json` |
| R5-A-18 | Fixed | EQ-PRO-0017 sentence as proposed. | `protective-equipment.json` |
| R5-A-19 | Fixed | **Check:** the static.case.law URL returns HTTP 200. SRC-SEC-005 URL and type; SRC-SEC-011 type `primary-government`. | `security-and-investigation.json` |
| R5-A-20 | Fixed | **Check:** the Russell OCR reads "Per Set ... No. 3059 ... $4 00". The unit "per set" stands; "per dozen" removed from PR-EDG-0053's note, with the OCR reading quoted. | `edged-weapons.json` |
| R5-A-21 | Applied (rename) | PRO `sports-protection` renamed `sporting-protection` (12 records), the taxonomy's wording; EQ-EDG-0058 moved to `hunting-and-sheath-knives`. The other subcategory names stand (the taxonomy calls its lists suggestions); adding them to `equipment-taxonomy.md` is left to the taxonomy's owner. | `protective-equipment.json`, `edged-weapons.json` |
| R5-A-22 | Applied, except the axes | EQ-EDG-0031 renamed "Fencing foil and glove", pointing to EQ-PRO-0045 for the mask; REL-CER-0029 deleted (REL-EDG-0015 kept); EQ-CER-0016 and -0045 each state the split; PR-CER-0005 (the $1.50 stand) moved to EQ-CER-0048. **Not applied:** the Boy Scout axe prices stay on EQ-EDG-0038, as the coordinator's EQT-067 follow-up decided (axe and hatchet records separate, linked as alternatives). | `edged-weapons.json`, `occult-and-ceremonial.json` |
| R5-A-23 | Applied | EQ-ARM-0016, -0017 and EQ-EDG-0057 have `introduction.date` null with notes; EQ-EDG-0057 has an unresolved question for the date; EQ-ARM-0043's note says the year is not from a source read. | `firearms.json`, `edged-weapons.json` |
| R5-A-24 | Not applied | The schema has no value for an institutional purchase or a premium estimate, and each note already says what the figure is. | — |
| R5-A-25 | No change | As the review says, the step is stated in the notes; a convention is for the owner. | — |
| R5-A-26 | Applied | REL-SEC-0058 and -0069 deleted; REL-EDG-0021 `part-of`; REL-SEC-0008 `optional-accessory`. REL-ARM-0014, REL-EDG-0022 and REL-SEC-0064 kept as labelled inferences. | `edged-weapons.json`, `security-and-investigation.json` |
| R5-A-27 | Applied | EQ-CER-0048's description gives the dealer's November address (35 N. Market St.). | `occult-and-ceremonial.json` |
| R5-A-28 | Applied | PR-PRO-0021 to -0029 notes "Page image checked (EQT-087)."; PR-PRO-0029 adds "Nos. 11-18 range $8.00-$12.00."; PR-EDG-0032 to -0034 locators "p. 529 (hardware page, leaf n542)". | `protective-equipment.json`, `edged-weapons.json` |
| R5-A-29 | Applied, one part left open | EQ-SEC-0003 sentence deleted; EQ-CER-0055 `rare`; EQ-CER-0010 basis says the 1927 position is strongly-inferred; EQ-CER-0012 marks the seller's trade name; EQ-ARM-0062 basis explains the ban. **Spalding rule:** a catalogue that names the seller's own Chicago store or branch counts as Chicago evidence, as review C accepted for the K&E Chicago branch (R5-C-03); EQ-PRO-0035, -0036, -0038, -0040, -0041, -0042 and -0050 are now Chicago `documented` like EQ-PRO-0034, each basis stating the rule. **Left open:** EQ-PRO-0015 against EQ-PRO-0016 (SRC-PRO-019). | `security-and-investigation.json`, `occult-and-ceremonial.json`, `firearms.json`, `protective-equipment.json` |

### 8.1 Owner rulings applied (§4)

The owner ruled on the three EQT-086 points on 2026-12-06 (`owner-decisions.md`, "Rulings on new legal evidence"). EQT-088 brought the records into line; owner-decisions.md and the design document were not edited.

- **Fortune-telling (changed).** EQ-CER-0001, -0011, -0013, -0014, -0015, -0042 and -0043: `legalConsiderations` add that in play paid fortune-telling is illegal and a risk, readers still worked openly and enforcement frequency is undocumented (UQ-148). EQ-CER-0042's first question is narrowed to enforcement.
- **Knives (kept).** EQ-EDG-0001, -0011, -0015, -0039, -0054 and EQ-OCC-0067: s. 1248 stays the default, and the 1928 Corporation Counsel reading is noted as a grey area for ordinary pocket and hunting knives (UQ-001). The dagger, bowie knife, razor and sword cane records (EQ-EDG-0022 to -0024, -0032) were left alone: s. 1248 names those weapons, so the grey area does not reach them.
- **Blackjacks (clarified).** EQ-EDG-0033 (legal note and first question), EQ-OCC-0004 (rewritten from the 1925 act's s. 1, with no officer exemption found; now cites SRC-ARM-037) and REL-EDG-0005.
- Registers: UQ-001 and UQ-148 have "Update (EQT-088)" lines and new summary rows; MIS-178's implication, the OD-GDI-07 row of the game-design register, the municipal-code study §4 and research-status were updated.

### 8.2 Disagreements and corrections to this review

- R5-A-17: PR-PRO-0038's locator, which the review cites as correct, reads "p. 75 (leaf n38)"; the citation now matches it exactly rather than "pp. 74-75".
- R5-A-29: the review offered either direction for the Spalding records. EQT-088 raised them to `documented` rather than lowering EQ-PRO-0034, so that the PRO and MED workstreams follow one rule for a catalogue naming a Chicago branch.

### 8.3 Left open

- R5-A-29: EQ-PRO-0015 against EQ-PRO-0016 (one source, two Chicago levels).
- R5-A-21: whether to add the EDG, ARM, PRO and SEC subcategory lists to `equipment-taxonomy.md`.
- R5-A-12: the page of the rubber gloves (PR-PRO-0032, -0033).
- The E010 schema gap (§4) is unchanged.

### 8.4 Record-level status

`reviewStatus` is set from §7 adjusted for this resolution: every finding fixed or not applied with a reason counts as closed. In this group's 310 equipment records, 308 are `reviewed` and 2 `reviewed-with-findings` (EQ-PRO-0015 and EQ-PRO-0016, R5-A-29).
