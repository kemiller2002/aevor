# EQT-067 — Independent review of batch EQB-007 and the EQT-066 integration

**Status:** review complete; findings open for the integrator. No registry or dossier file was edited by this review.
**Reviewer:** independent review agent (EQT-067)
**Scope:** the commits `5e0dcf6..HEAD` (EQB-007 batch, about 263 new equipment records with their sources, prices, availability observations and relationships, plus integration commit 9ff4eb9 / EQT-066). Checked against `expand.txt`, `registry/equipment.schema.json`, `owner-decisions.md`, `design/equipment-and-possessions.md`, `docs/website/original-artwork-policy.md` (ART-ORIG-015..018) and `research-methodology.md` §5. Counts in README and executive summary were out of scope.

## Method

- New and changed items were extracted from `git diff 5e0dcf6 HEAD -- registry/records/` and checked record by record against the sources listed below.
- **Validator:** `aevor-equipment validate --root /home/user/aevor` → *15 workstream files, 0 errors, 38 warnings* (20 W001, 7 W005, 11 W013). The batch adds W013 for PR-ARM-0036, PR-CER-0038, PR-DOM-0043, PR-DOM-0044 and PR-DOM-0045. No error is introduced.
- **Sources reached and opened** (page images unless marked OCR):
  - Von Lengerke & Antoine 1926 catalogue, https://archive.org/details/von-lengerke-antoine-sporting-goods-1926 (OCR text, plus page images n52 and others)
  - Montgomery Ward 1927 Baltimore edition, https://archive.org/details/montgomery-ward-catalogue-106-1927 (page images n335, n424, n454, n503; OCR for the Indian Head dress)
  - Montgomery Ward 1927 Portland edition, https://archive.org/details/montgomerywardca1927mont (OCR)
  - Sears 1926, https://archive.org/details/catalog1926sear (page images and OCR)
  - John Russell / Woodwell catalogue, archive.org item `JRussell1927` (OCR)
  - Landers, Frary & Clark catalogue (OCR)
  - Bannerman 1927 catalogue (image-only on archive.org)
  - Occult Digest, 1927 issues including https://archive.org/details/IAPSOP-occult_digest_v3_n11_nov_1927 (page images and OCR)
  - Post Office fraud order No. 6081 and its memorandum
  - Anderson, *The Hobo* (OCR)
  - Moss, *Chicago Police Manual / Municipal Code digest*, https://archive.org/details/mosschicagopolic00mossrich (OCR)
  - Illinois 1919 firearms act; Regulations No. 35; Illinois Crime Survey (p.217)
  - Seamen's Act 1915 (tile.loc.gov, llsl-c63)
  - Boys' Life, June 1927; aviation advertisements (Jennie, Waco); Owasippe "What to Take" list
  - Chicago City Council Proceedings vol. 103, https://archive.org/details/proceedingsofcit103chic (OCR)
  - loc.gov: Windham County Observer, 1 Apr 1925; Washington Daily News, 29 Jun 1927; Indianapolis Times, 2 Feb 1928, p.9 (ALTO full text)
- **Sources not reached or not attempted.** Nothing that cites only these is counted as verified: HathiTrust and Google Books (blocked); page images of the 1922 Chicago code; SRC-COM-041 (*Talking Machine World*) prices; Zorbaugh; Richardson; the Spiritualist Hymnal; Doyle; the Houdini Margery pamphlet; the K&E and Central Scientific catalogues; Spalding; *Motor Age*; *Railway Age*; *Electric Railway Journal*; *Hotel Monthly*; the 1941 Seamen's Act compilation; the Sanborn LOC records; the *Brownsville Herald*.

## 1. Verdicts by area

| Area | Verdict |
|---|---|
| Source fidelity (prices) | Mostly sound. About 60 prices checked: 56 correct, 2 misread or misattributed (R4-01, R4-10), 1 attached to the wrong record (R4-08), plus 1 open conflict that is now resolved (R4-07). |
| Source fidelity (records) | Mostly sound. 2 bases misread a source (R4-04, R4-10); 2 legal notes contradict an owner decision (R4-02); 1 record ignores evidence already in the registry (R4-03). |
| Confidence and access levels | Should-fix: OCR sources marked `pages-read` (R4-05); inference from 1923 text marked `directly-documented` (R4-06). |
| Integration: 11 merges | Correct. All losers carry `mergedInto` and "Merged into…" descriptions, with no dangling references. One stray relationship was missed (R4-09), and one documented price is left on a loser (R4-19). |
| Integration: 32 profile links | Sample correct; partial links are caveated. |
| Register additions ANA-098..108, MIS-147..172, UQ-217..253 | Mostly sound. ANA-098 is unsupported (R4-11); UQ-229 duplicates UQ-005 (R4-03); MIS-172 is over-generalised (R4-17). |
| Remaining duplicates | One price split between a pre-existing near-duplicate pair (R4-14); otherwise none found. |
| Safety and policy | No blocker. Two visual-brief items are at risk under ART-ORIG-015 (R4-20), and there are two game-design wording nits (R4-21). |

## 2. Spot-check table

| # | WS | Claim | Record / source | What I found | Verdict |
|---|---|---|---|---|---|
| 1 | ARM | Ithaca $95 | PR on EQ-ARM-0031 / V.L.&A. | Matches OCR | correct |
| 2 | ARM | L.C. Smith $130 | EQ-ARM-0032 / V.L.&A. | Matches | correct |
| 3 | ARM | Parker $140 | EQ-ARM-0033 / V.L.&A. | Matches | correct |
| 4 | ARM | Gallery Special $22.85 | EQ-ARM-0034 / V.L.&A. | Matches | correct |
| 5 | ARM | Quackenbush $3.00, $4.25 | EQ-ARM-0037, -0038 / V.L.&A. | Matches | correct |
| 6 | ARM | Targets $4.60 F.O.B. store | EQ-ARM-0041 / V.L.&A. | Matches | correct |
| 7 | ARM | White Flyer trap $4.10 | EQ-ARM-0043 / V.L.&A. | Matches | correct |
| 8 | ARM | Hoppe's pack $0.90 | EQ-ARM-0050 / V.L.&A. | Matches | correct |
| 9 | ARM | Blanks: 10-ga $0.95, 12-ga $1.05 | EQ-ARM-0059 / V.L.&A. | Matches | correct |
| 10 | ARM | Winchester breech-loading cannon $11.55 | EQ-ARM-0063 / V.L.&A. | "WINCHESTER BREECH LOADING CANNON", $11.55 | correct |
| 11 | ARM | Heiser .25 Colt holster | EQ-ARM-0070 / V.L.&A. | OCR reads "$3.50 net / 3.00 net"; the record's ambiguity note is fair | correct |
| 12 | ARM | 12-ga shells, case of 500, $19.55–22.38 | PR-ARM-0061 / V.L.&A. | Price correct; wrong record | see R4-08 |
| 13 | ARM | Very Mark IV $3.85 each, $40.00/dz | EQ-ARM-0064 / Bannerman (image) | Matches | correct |
| 14 | ARM | Bannerman item $10.85 | EQ-ARM-0065 / Bannerman (image) | Matches | correct |
| 15 | ARM | Licence 75¢ + 25¢; $10 + 50¢; expires 31 March | EQ-ARM-0044, -0045 / Illinois 1919 act | Matches | correct |
| 16 | ARM | Toy-pistol ordinance; shooting galleries | EQ-ARM-0062, -0045 / Moss ss.1229, 1226–1227 | As described | correct |
| 17 | EDG | V.L.&A. hand-made skinning knife $5.00 | PR-EDG-0050 / V.L.&A. p.103 | Page shows $15.00; $5.00 is the trout knife | see R4-01 |
| 18 | EDG | Press Button $1.75 | EQ-EDG-0065 / V.L.&A. | Matches | correct |
| 19 | EDG | KA-BAR Grizzly $5.00 | EQ-EDG-0066 / V.L.&A. | Matches | correct |
| 20 | EDG | Broadswords $10.00/pair | EQ-EDG-0073 / V.L.&A. | Matches | correct |
| 21 | EDG | Foils $7.50 | EQ-EDG-0075 / V.L.&A. | Matches | correct |
| 22 | EDG | Russell No. 21012 $10.50/dz | EQ-EDG-0047 / JRussell1927 | Matches | correct |
| 23 | EDG | Russell No. 012 skinning $7.50/dz | EQ-EDG-0049 / JRussell1927 | Matches; V.L.&A. putty knife confirms Chicago claim | correct |
| 24 | EDG | Russell No. 08 $12.50 | EQ-EDG-0051 / JRussell1927 | Matches | correct |
| 25 | EDG | No. 3059 $4.00; paper hangers' $4.50; shoe $3.50; 2HM $4.50 | EQ-EDG-0053, -0059, -0061, -0064 | Matches | correct |
| 26 | EDG | LF&C 2A $4.20; 04300 $6.00; V7220 $8.50; 23R $3.60 | EQ-EDG-0052, -0055, -0056, -0063 | Matches | correct |
| 27 | EDG | Letter-opener knife 89¢, "bolsters and guard … 8¾ in" | PR-EDG-0062 / Sears 1926 n536 | Price right; description mixes in the adjacent hunting knife | see R4-10 |
| 28 | CLO | Indian Head dress $1.59 | EQ-CLO-0069 / Ward Baltimore | Matches OCR | correct |
| 29 | CLO | Solitaire $62.25; Waldemar 65¢ | EQ-CLO-0091, -0090 / Sears 1926 | Matches | correct |
| 30 | COM | Antenna $2.29; Storm King 79¢; AX-201-A $1.39; tube tester $3.59; TRF kit $7.45; Victoreen $26.69 | EQ-COM-0063..0068 / Ward n424 (p.421) | All match the page image | correct |
| 31 | COM | Letter postage 2¢ an ounce | EQ-COM-0055 | Matches | correct |
| 32 | COM | Postal card 1¢, picture cards 2¢, special delivery 10¢ | EQ-COM-0056..0058 / Windham County Observer 1 Apr 1925 | Matches | correct |
| 33 | COM | Addressograph operator $1,740–$2,480 | EQ-COM-0071 / Council vol.103 | Matches; priceType mislabelled | see R4-23 |
| 34 | TRN | Moto-Meter $7.40 (list $10) and $2.55 (list $3.50) | EQ-TRN-0059, -0060 / Ward n503 (p.490) | Matches | correct |
| 35 | TRN | Radiator cap $2.50; seat covers $5.95; clock $1.95 | EQ-TRN-0061, -0069, -0070 / Ward n503 | Matches | correct |
| 36 | TRN | Neptune $118.75; Cantsink $23.95; paddle $1.58; freight $2.60/150 mi | EQ-TRN-0073..0076 / Ward n454 (p.451) | Matches | correct |
| 37 | TRN | Filling-station lease $75/month | EQ-TRN-0057 / Council vol.103 | Matches | correct |
| 38 | TRN | "Jennie $700"; "1926 Waco-Dual-Hartzell, $1,400 … Embry-Riddle" | EQ-TRN-0078, -0079 | Matches | correct |
| 39 | OCC | Ticonderoga 25¢; lunch kit $1.78 | EQ-OCC-0053, -0060 / Ward n335 (p.334) | Matches | correct |
| 40 | PER | Lunch kit $1.58 | PR-PER-0089 / Ward n335 | $1.58 is the laundry case | see R4-07 |
| 41 | PRO | Black Tom $1.50; eye protector $3.50; Autoglas $5.00 | EQ-PRO-0041, -0046, -0052 / V.L.&A. | Matches | correct |
| 42 | PRO | Goggles 45¢ | EQ-PRO-0051 / Sears 1926 | Matches | correct |
| 43 | CER | Astrology $10, Brandon Libra, 1904 N. Clark | EQ-CER-0027..0030 / Occult Digest | Matches (wording nit, R4-22) | correct |
| 44 | CER | Hypnotism course $2, 430 Milwaukee Ave | EQ-CER-0034 | Matches | correct |
| 45 | CER | 30¢, Success Supply Co. | EQ-CER-0035 | Matches | correct |
| 46 | CER | Rosten, New York, $2.00 | EQ-CER-0037 | Matches | correct |
| 47 | CER | Fraud order, $7.50 | EQ-CER-0036 / Order No. 6081 (3 Nov 1927; memorandum 27 Oct 1927) | Matches | correct |
| 48 | CER | Trumpet, "with a Chicago dealer listed" | EQ-CER-0047 / Occult Digest Nov 1927 p.46 | Dealer is in Anderson, Indiana | see R4-04 |
| 49 | DOM | Flop 50¢ to a dime; Mohawk 40–70¢; James Restaurant | EQ-DOM-0033..0035 / *The Hobo* | Matches | correct |
| 50 | MED | Regulations No. 35, $3 per annum | EQ-MED-0046 | Matches | correct |
| 51 | SEC | Moss s.2905, $600 per annum | EQ-SEC-0031 | Matches | correct |
| 52 | EXP | Haversack $2.50; searchlight $3.30; Upton mess kit; store at 37 So. Wabash | EQ-EXP-0069, -0077 / Boys' Life June 1927 | Matches | correct |
| 53 | EXP | Pflueger, Oreno, creel 88¢ | Ward Portland | Found (text index ≈ printed page + 4) | correct |
| 54 | EXP | Owasippe "What to Take" | EXP records | Matches | correct |
| 55 | CLO | Travellers' cheques $10, $20, $50, $100 | Washington Daily News 29 Jun 1927 | Matches | correct |
| 56 | MIS | Forfeiture judgments not pursued before 1927 | MIS-157 / Illinois Crime Survey p.217 | "until 1927 no serious efforts were made to collect forfeiture judgments" | correct |
| 57 | OCC | Seamen's Act sea-time rule (EQT-066 correction) | Seamen's Act 1915, llsl-c63 | 3 years at sea; 18 months Great Lakes; 12 months school-ship; cap of one quarter | correct |
| 58 | CLO | Chauffeur uniform (ANA-098) | SRC-CLO-018 / Indianapolis Times 2 Feb 1928 p.9 | Text confirms only "being fitted with a chauffeur's uniform" | see R4-11 |
| 59 | TRN | Sanborn atlas lines; Sanborn Map Expert post | Council vol.103 | Matches | correct |
| 60 | ARM | Tear-gas availability in Chicago "unknown" | EQ-ARM-0061 | Contradicted by vol.103 p.4550 | see R4-03 |

## 3. Findings

### R4-01 (should-fix) V.L.&A. hand-made skinning knife misread as $5.00
**Affected:** `registry/records/edged-weapons.json`: PR-EDG-0050, EQ-EDG-0041.
**Evidence:** V.L.&A. 1926 catalogue, p.103 (leaf n52), https://archive.org/details/von-lengerke-antoine-sporting-goods-1926 (page image read): "C6755 Trout Knives. Price, each … $5.00 net / C6756 Hunting Knives—4, 4½, 5, and 6 in. blades. Price, each … $15.00 net / C6757 Skinning Knives—4, 4½, and 5 in. blades. Price, each … $15.00 net". The record gives $5.00 for the skinning knife. Its own note flagged doubt, yet it is marked `directly-documented`.
**Fix:** Set PR-EDG-0050 to $15.00 net (C6757), or re-target it to a trout-knife item at $5.00. Remove the uncertainty note, and update any EQ-EDG-0041 text that relies on $5.00.

### R4-02 (should-fix) Knife-carry legal notes repeat the error EQT-056 R3-02 corrected
**Affected:** `registry/records/edged-weapons.json`: EQ-EDG-0039, EQ-EDG-0054.
**Evidence:**
- EQ-EDG-0039 says carrying a "dangerous knife" "was an offence only with intent".
- EQ-EDG-0054 cites only the state acts ("turned on intent") and says no Chicago ordinance was found.
- Moss, s.1248, https://archive.org/details/mosschicagopolic00mossrich: "Unlawful for any person, within city, to carry or wear under clothes, or concealed about his person, any pistol, revolver, derringer, bowie-knife, dirk, knife, razor or dagger…".
- OD-GDI-07 (owner-decisions.md) adopts this: concealed carry of any knife in Chicago is an offence in itself. EQ-OCC-0067 already states it correctly.
- EQ-EDG-0054's game-design note cites OD-GDI-02, but the relevant ruling is OD-GDI-07.

**Fix:** Rewrite both notes to give the city ordinance (Moss s.1248) as the operative 1927 Chicago rule, with the state intent test as secondary. Change the citation in EDG-0054 to OD-GDI-07.

### R4-03 (should-fix) Tear-gas record and UQ-229 ignore Chicago evidence already in the registry
**Affected:** `registry/records/armaments.json` EQ-ARM-0061 and its AV observation; `registers/unresolved-questions` UQ-229.
**Evidence:**
- Chicago City Council Proceedings vol.103, p.4550 (mayor's message, 3 Nov 1926), https://archive.org/details/proceedingsofcit103chic: "33 Cadillac cars now in use, which are fully equipped with shotguns, tear gas bombs and every known device used to apprehend criminals."
- This passage is already cited by EQ-PRO-0033, the police-records README and UQ-005.
- EQ-ARM-0061 nevertheless says Chicago use is "not established by any source read" and records availability as unknown. UQ-229 asks whether the Chicago police held any.

**Fix:** Cite SRC-OCC-027 p.4550 on EQ-ARM-0061. Set Chicago availability to documented (institutional, police). Close UQ-229, or make it refer to UQ-005.

### R4-04 (should-fix) EQ-CER-0047 basis misreads the advertisement
**Affected:** `registry/records/ceremonial-and-occult.json` (or the CER workstream file): EQ-CER-0047; note on EQ-CER-0003 and PR-CER-0027.
**Evidence:** Occult Digest, Nov 1927, p.46 (leaf n49), https://archive.org/details/IAPSOP-occult_digest_v3_n11_nov_1927 (page image read).
- The trumpet advertisement is Eckel's, of Anderson, Indiana: "Aluminum Three Section $2.50, Brass 2.25, Fiber 2.00, Luminous Bands .50, Luminous Paint, bottle 50c & $1.00, By Parcel Post".
- J. M. Simmons, 35 N. Market St, Chicago, is a separate advertisement on the same page, for imported crystals ($2, $4, $5) and Ouija boards ($1.15). It does not sell trumpets.

The basis's "with a Chicago dealer listed" is therefore wrong.
**Fix:** Say the dealer is in Anderson, Indiana, selling by parcel post, and lower the Chicago-availability wording to match. Also, EQ-CER-0003 still says the nickel-silver and aluminium prices are illegible and lists nickel silver. The 1927 advertisement gives aluminium ($2.50) and brass ($2.25), which also confirms PR-CER-0027, so update CER-0003.

### R4-05 (should-fix) OCR-only sources recorded as `pages-read` or `full-text-read`
**Affected:** source records SRC-DOM-030, SRC-DOM-031, SRC-DOM-032, SRC-CER-042, SRC-CER-050, SRC-CER-051, SRC-CER-053, SRC-CER-054 (`pages-read`), and SRC-EXP-024 (`full-text-read`).
**Evidence:**
- Each of the eight `pages-read` sources says in its limitations "Read as OCR text". research-methodology §5 defines `excerpt-read` as "an extract, OCR snippet … not the page image".
- SRC-EXP-024's own notes say only sections were read.
- SRC-ARM-035 and SRC-ARM-036 (Bannerman) are correctly `pages-read`, because the page images were read.

**Fix:** Change these to `excerpt-read`. Alternatively, if whole-page OCR is meant to count as `pages-read`, amend §5 to say so, and apply it the same way across all batches.

### R4-06 (should-fix) Code claims inferred from 1923 marked `directly-documented` with documented Chicago availability
**Affected:** EQ-SEC-0057, EQ-SEC-0058, EQ-SEC-0059, EQ-SEC-0064, EQ-SEC-0065; EQ-TRN-0076.
**Evidence:**
- Each SEC basis says "applied to 1927 by inference from the 1923 text", yet confidence is `directly-documented` and availability is `documented`.
- The EQB-006 precedent is that claims carried forward from the 1922/1923 code are `strongly-inferred` (EQT-056 R3-03; UQ-001).
- EQ-TRN-0076 has documented availability with `strongly-inferred` confidence, and its basis is a proposal. The two fields disagree with each other.

**Fix:** Lower the five SEC records to `strongly-inferred`, with availability likely or with a matching note. Make TRN-0076's availability and confidence agree.

### R4-07 (should-fix) Lunch-kit price conflict: $1.58 belongs to the adjacent laundry case
**Affected:** PR-PER-0089 on EQ-PER-0063; the open item and unresolved question on PER-0063; `personal-possessions/README.md` line 437 ("$1.38 and $1.58").
**Evidence:** Ward 1927 Baltimore, p.334 (leaf n335), https://archive.org/details/montgomery-ward-catalogue-106-1927 (page image read): "$1.78 Metal Lunch Kit with Pint Vacuum Bottle … 57 F 8240". The $1.58 figure belongs to the next item, the Laundry Mailing Case 57 F 8216 ("Complete … $1.58"). The correct $1.78 is already recorded for EQ-OCC-0060.
**Fix:** Correct PR-PER-0089 to $1.78 (or retire it in favour of the OCC price). Close the open item and the question, and fix the README line.

### R4-08 (should-fix) Shotgun-shell price attached to the packaging record
**Affected:** PR-ARM-0061 (on EQ-ARM-0057); EQ-ARM-0036.
**Evidence:** The V.L.&A. OCR gives 12-gauge factory-loaded shells, case of 500, $19.55–22.38. That price is for the shells. It sits on EQ-ARM-0057, the packaging record, and there is no relationship between ARM-0057 and EQ-ARM-0036 (shotgun shells). The price's note also says "digits uncertain".
**Fix:** Move PR-ARM-0061 to EQ-ARM-0036, or add a relationship and say why it is attached to the packaging. Check the digits against the page image before keeping `directly-documented`.

### R4-09 (should-fix) New relationship links a merged loser to its own survivor
**Affected:** REL-COM-0090.
**Evidence:** REL-COM-0090 is new in this batch. It links EQ-COM-0070, which is merged into EQ-TRN-0049, to EQ-TRN-0049 as `compatible-with`, with no sources. EQT-066 cleared the other relationships on losers but missed this one.
**Fix:** Delete REL-COM-0090.

### R4-10 (should-fix) PR-EDG-0062 itemAsListed combines two catalogue entries
**Affected:** PR-EDG-0062, EQ-EDG-0051; MIS-150 (note).
**Evidence:** Sears 1926, p.529 (leaf n536), https://archive.org/details/catalog1926sear (page image read).
- The 89¢ "Letter Opener Knife" 6F7125 has a handle "resembling abalone pearl. German silver bolsters, brass lined. Two-inch blade and strong 5-inch letter opener."
- "Bolsters and guard … 8¾ in" belongs to the adjacent "Hunting Knife With Guard" 6F7038 at $1.18.

**Fix:** Rewrite itemAsListed with the 6F7125 text only, and correct the description in EDG-0051. MIS-150 should note that the letter-opener knife also has a sharp 2-inch blade. Also, the EDG records cite SRC-CLO-003 by text index ("leaf 537/543") while the CLO records use the image leaf ("n690"). Use one convention.

### R4-11 (should-fix) ANA-098 (chauffeur dress) is not supported by its source
**Affected:** register ANA-098; UQ-251.
**Evidence:** The only source, SRC-CLO-018 (Indianapolis Times, 2 Feb 1928, p.9, loc.gov ALTO text read), says only that the coachman "is being fitted with a chauffeur's uniform". Nothing there makes a plain cap and suit anachronistic, and the entry is itself `weakly-inferred`.
**Fix:** Withdraw ANA-098, or turn it into a question folded into UQ-251, which already asks this.

### R4-12 (note) Template wording in EQ-ARM-0046 basis
EQ-ARM-0046 (gun-club membership) says V.L.&A. "listed it". The evidence is the club material, not a catalogue listing. Reword the basis.

### R4-13 (note) Missing relationships
There is no relationship between EQ-ARM-0022 and EQ-ARM-0043, between EQ-EDG-0011 and EQ-EDG-0058, or between EQ-EXP-0053 and EQ-EXP-0065 / EQ-EXP-0067, though each pair covers overlapping items. Add `alternative-to` or `component-of` links as appropriate.

### R4-14 (note) Boy Scout axe prices split across a near-duplicate pair
EQ-EXP-0036 (camp axe) and EQ-EDG-0038 (hatchet) existed before the batch and are already linked as `alternative-to`. The batch added Boy Scout axe prices to both (PR-EDG-0077, PR-EDG-0078 and PR-EXP-0076). Either merge the two records, or draw a clear line (hand-axe versus hatchet) and move the prices to match. EQ-EDG-0031 and EQ-PRO-0045 overlap as well, but EQT-066 kept them apart on purpose; no action.

### R4-15 (note) SRC-EXP-003 (V.L.&A.) locator and verification notes are stale
The source's locator still reads "pp. 51-52, 70-74…" with the old access date, while new prices cite pp. 2–113. About 69 V.L.&A. prices are `directly-documented` with notes saying "digits not checked against page images". The prices this review sampled matched (§2), apart from R4-01. Update the locator, and either check the digits or lower the access level to match (see R4-05).

### R4-16 (note) Supply advertisements used as evidence of "common"
EQ-EXP-0071, AV-EXP-0012 and AV-EXP-0013 class the Scout outfit and the camp kit as `common` on the strength of supply advertisements. This is the same issue as EQT-056 R3-07. Use `available` or `likely` unless there is evidence of how many people used them.

### R4-17 (note) MIS-172 generalises from one dealer
MIS-172 rests on one 1913 dealer's disclaimer and is marked `directly-documented`, but some 1920s mentalists did claim real powers. Narrow it to "dealers sold the effects as tricks", or lower its confidence.

### R4-18 (note) Profile link CP-013 may point at the wrong record
CP-013 "Gun club or gallery" is linked to EQ-ARM-0045 (licensing). EQ-ARM-0046 (membership) seems the closer fit; consider linking both.

### R4-19 (note) PR-OCC-0061 still on a merged loser
PR-OCC-0061 remains on EQ-OCC-0071, which is merged, and has no EQT-066 note. Move it to the survivor, or add the note explaining why it stays.

### R4-20 (note) Visual brief at risk under ART-ORIG-015
The communications visual brief asks for "small red 2-cent letter stamps" and the government postal card. Drawn faithfully, both would show a real portrait or seal (ART-ORIG-015). Specify an indistinct or invented design. Separately, the firearms visual brief cites merged loser EQ-ARM-0060; dossiers keep loser IDs by design, so this is acceptable, but the survivor ID could be added.

### R4-21 (note) Game-design wording
- The security dossier's game-design note says "a rogues' gallery photograph is a condition", which uses the mechanical term in a history text. Reword it, for example "can be modelled as…".
- The protective dossier's "canister time limits" could be read as a real-time clock (OD-GDI-05). Say "limited duration", or similar.
- EQ-CER-0042's game-design note cites ART-ORIG-016 for advertising, where ART-ORIG-015 and ART-ORIG-018 apply.

### R4-22 (note) PR-CER-0031 wording
The February 1927 advertisement reads "ASTROLOGICAL SURVEY FOR YEAR 1926. Give birthdate. $1. … 1904 North Clark Street, Chicago". The record says "for the year". Quote "for year 1926", and note that the 1927 issue was offering the previous year's survey.

### R4-23 (note) PR-COM-0071 priceType
PR-COM-0071 has priceType `estimate`, although the salary range is printed in Council vol.103. Change it to the documented type. The same source lists Addressograph operators at $1,500 as well, which could be added as a lower grade.

### R4-24 (note) Older catalogues used as 1927 Chicago evidence
The K&E (1921) and Central Scientific (1922) Chicago-branch listings are recorded as documented 1927 Chicago availability. That is reasonable for long-lived firms, but the AV notes should say the evidence is from 1921–22. I did not open these catalogues.

## 4. Checked and found correct

- **Validator:** 0 errors. Warnings are listed in Method.
- **Prices:** every row marked "correct" in §2, about 56 prices across V.L.&A., Ward Baltimore (page images), Ward Portland, Sears 1926, Russell/Woodwell, Landers Frary & Clark, Bannerman (page images), Occult Digest, the fraud order, *The Hobo*, the statutes and ordinances, Boys' Life, aviation advertisements, loc.gov newspapers and Council vol.103.
- **Records read in full against their sources or the registry:** EQ-CER-0046, -0053, -0054, -0055; EQ-ARM-0044, -0046, -0057, -0058, -0059, -0062; EQ-EDG-0049, -0051, -0054, -0058; EQ-DOM-0063, -0064; EQ-EXP-0082; EQ-COM-0083, -0095; EQ-SEC-0068; EQ-PRO-0060; EQ-MED-0062; EQ-TRN-0076; EQ-OCC-0072; EQ-CLO-0055.
- **Merges:** all 11 losers have `mergedInto`, a description beginning "Merged into", and no remaining prices, AV observations or relationships, apart from R4-09 and R4-19. There are no dangling references, and moved items carry EQT-066 notes. Losers from before this batch that still hold references (OCC-0028, COM-0044, COM-0070, CLO-0038, CLO-0041, PER-0017) are not new.
- **Seamen's Act correction** in EQT-066 is right (see §2 row 57).
- **Profile links:** the sample matches the profiles, and partial links are caveated.
- **Registers:** apart from the UQ-229/UQ-005 overlap, no new entry duplicates an earlier one. MIS-149, -151, -152, -157, -161, -162 and -168 agree with their sources.
- **Safety:**
  - No record gives operational detail on weapon use, concealment or getting around a law.
  - Narcotics records give no doses.
  - Occult records carry "no occult claim presented as established".
  - Fraternal regalia is not drawn, and there are no skin-whitening items.
  - Visual briefs forbid logos.
  - All 263 records are historical (254 primary, 8 supporting, 1 comparative).
  - Every game-design note is labelled a proposal and gives no numbers.

## 5. Finding counts

- Blockers: 0
- Should-fix: 11 (R4-01 to R4-11)
- Notes: 13 (R4-12 to R4-24)
