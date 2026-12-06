# Proposed registry changes (EQT-081)

Proposals only. No record file was edited.

## What this file covers

- **Mainly edits to existing records:** the corrections and note and locator updates from the V.L.&A. page-image check, and the changes that follow from the Part B findings.
- **New sources and prices:** five new sources and seven new price observations, as full JSON objects.

## Counts by target file

| Target file | New sources | New prices | Price edits (records) | Other record edits |
|---|---|---|---|---|
| communications.json | 2 (SRC-COM-NEW-1, -2) | 7 (PR-COM-NEW-1 to -7) | 0 | EQ-COM-0002, -0005, -0009, -0010, -0072; SRC-COM-008 |
| security-and-investigation.json | 1 (SRC-SEC-NEW-1) | 0 | 0 | EQ-SEC-0037 |
| firearms.json | 1 (SRC-ARM-NEW-1) | 0 | 34 (3 corrections, 31 note and locator only) | EQ-ARM-0052, AV-ARM-0022 |
| domestic-and-institutional.json | 1 (SRC-DOM-NEW-1) | 0 | 0 | 0 |
| survival-and-expedition.json | 0 | 0 | 15 (3 corrections; confidence raised on all 15) | EQ-EXP-0019, -0042, -0052; SRC-EXP-003 |
| edged-weapons.json | 0 | 0 | 16 (2 corrections) | EQ-EDG-0057, -0058 |
| protective-equipment.json | 0 | 0 | 17 (1 page correction) | 0 |
| occupational-equipment.json | 0 | 0 | 0 | EQ-OCC-0043 (optional cross-reference) |

**Notes on the counts:**

- Price edits: 82 records in all, of which 9 are corrections. Two further V.L.&A. prices, PR-EDG-0050 and PR-ARM-0061, were already image-checked and are unchanged.
- Duplicate check:
  - None of the five new source URLs is in any record file (checked with a script over `registry/records/*.json`).
  - SRC-EDG-006 is a different archive.org microfilm item, `micro_IA40386008_0039`.
  - SRC-SEC-045 is a different Illinois case, `ill/322/0210`.
- Validation: all 12 new JSON objects (5 sources and 7 prices) validate against `registry/equipment.schema.json`. The script is `/tmp/claude-0/s/441526763285/scratchpad/EQT-081/scripts/validate.py`; it substitutes real-format IDs for the provisional ones. Its output: "12 objects checked, 0 errors".

---

## 1. Part A: V.L.&A. corrections (SRC-EXP-003)

All of these were read from archive.org page images of `von-lengerke-antoine-sporting-goods-1926`. The leaf rule is leaf n = even page / 2 + 1; the left page is even.

| Record (file) | Field | Old | New | Evidence |
|---|---|---|---|---|
| PR-ARM-0048 (firearms) | amount | 0.20 | 0.10 | G1050, twisted coppered-wire rod with bristle end, "Price, each $0.10 net", p. 36, leaf n19 (right page). The $0.20 on the neighbouring line is G1046, the "United States Government Rifle Cleaner". |
| PR-ARM-0048 | notes | (OCR sentence) | add: "Checked against page image n19 (EQT-081): $0.10; the earlier $0.20 was G1046's price." | as above |
| EQ-ARM-0052 (firearms) | description | "cheap twisted coppered-wire rifle rods with a bristle end (20 cents)" | "cheap twisted coppered-wire rifle rods with a bristle end (10 cents)" | follows PR-ARM-0048 |
| PR-ARM-0043 (firearms) | amount | 4.10 | 7.50 | G1297 White Flyer Practice Trap, $7.50 net, p. 42, n22 (G1296 Blue Rock Expert Trap $10.50). $4.10 is G1295B, targets per barrel F.O.B. factory. |
| PR-ARM-0043 | notes | (OCR sentence) | add: "Checked against page image n22 (EQT-081): $7.50 net. $4.10 was the F.O.B.-factory barrel price of targets (G1295B). Supersedes EQT-067 review R4 row 7." | |
| PR-ARM-0068 (firearms) | amount | 1.15 | 1.75 | G1435 canvas "Victoria" gun case with cleaning-rod pocket, $1.75 net, p. 47, n24, zoomed crop |
| AV-ARM-0022 (firearms) | basis | "from about $1.15 to $24" | "from $1.75 to $24" | follows PR-ARM-0068; $24 = PR-ARM-0067 (G1396), confirmed |
| PR-EXP-0044 (survival) | amount | 16 | 15 | K1571 Patrick-Duluth "Point" blankets, $15.00 net (K1570 also $15.00) |
| PR-EXP-0044 | locator | "p. 52" | "p. 51 (leaf n26)" | same image |
| EQ-EXP-0019 (survival) | description | "Patrick-Duluth 'point' blankets at $16" | "Patrick-Duluth 'point' blankets at $15" | follows |
| PR-EXP-0046 (survival) | amount | 12 | 11 | "V. L. & A." Imperial Toboggan K3654, sizes 5–10: $11.00, 12.00, 13.00, 14.50, 16.00, 17.50; p. 71, n36 |
| PR-EXP-0046 | itemAsListed | "Toboggans" | "'V. L. & A.' Imperial toboggan, sizes 5 to 10" | same image |
| EQ-EXP-0052 (survival) | description | "($12-17.50 at VL&A, OCR)" | "($11-17.50 at VL&A, page image n36)" | follows |
| PR-EXP-0053 (survival) | amount / amountHigh | 1.25 / 1.50 | 1.00 / 2.00 | Marble's Waterproof Compasses C6428–C6433, 1⅛ in. screw cases. Revolving dial $1.50; stationary $1.25; stationary without bracket $1.00; revolving without bracket $1.25; luminous without bracket $1.75; luminous with bracket and pin $2.00. |
| PR-EXP-0053 | locator | "p. 99" | "p. 98 (leaf n50, left page)" | same image |
| EQ-EXP-0042 (survival) | description | "with revolving or fixed dials at $1.25-1.50 and cheaper models (OCR, partly garbled)" | "with revolving, stationary or luminous dials at $1.00-2.00 (page image n50)" | follows |
| PR-EDG-0069 (edged) | amount | 2.25 | 1.79 | Marble's safety pocket axes, p. 113, n57: C8811 $3.25, C8812 $3.50, C8813 $4.50, C8814 $1.79, C8815 $2.25, C8816 $3.50; sheaths $1.10 and $0.85. The image clearly reads 1.79; a misprint for 1.75 cannot be ruled out. amountHigh 4.50 unchanged. |
| PR-EDG-0069 | notes | (OCR sentence) | add: "C8814 printed $1.79 (possible misprint)." | |
| EQ-EDG-0057 (edged) | description | "at about $2.25 to $4.50 with leather sheaths" | "at $1.79 to $4.50 (sheaths extra, 85 cents to $1.10)" | follows |
| PR-EDG-0070 (edged) | amount | 3.50 | 3.25 | "Manitou", made in England, C6750–C6751B: 5 in. $3.25, 6 in. $3.50, 7 in. $3.75, 8 in. $4.00; p. 103, n52. amountHigh 4.00 unchanged. |
| PR-EDG-0070 | itemAsListed | "'Manitou' English sheath knife, 6-8 in. blade" | "'Manitou' English sheath knife, 5-8 in. blade" | same image |
| EQ-EDG-0058 (edged) | description | "6-8 inch blades, $3.50-$4.00" | "5-8 inch blades, $3.25-$4.00" | follows |
| PR-PRO-0038 (protective) | locator | "about p. 69" | "p. 75 (leaf n38)" | A4062 boxing helmet, 7-oz tan cowhide, $5.00 confirmed |

### Other content edits

- **PR-ARM-0062:**
  - unit: "per box" → "per box of 25".
  - notes: add "12 gauge $1.05 (G945A)."
- **PR-ARM-0034:** notes: add "Printed 'Factory Price....$22.85' (G216B), not 'net'; resolves OCR 'B2285'."
- **PR-EDG-0067:**
  - itemAsListed: "Marble's tube sheath, 4.5, 5 and 6-inch lengths, …" → change "4.5" to "4¼".
  - notes: add "C6789, under 'Hunting Knife Sheaths'; 7-8 in. $0.75."
- **PR-ARM-0070:** notes: add "G1314A $3.50 for .32/.380 Colt and other automatics; G1314B $3.00 for .25 Colt."
- **PR-ARM-0041:** notes: add "$4.60 F.O.B. store; $5.10 F.O.B. freight depot in Chicago; $4.10 F.O.B. factory (G1295B); the catalogue says fixed prices cannot be quoted."
- **PR-ARM-0032:** notes: add "Higher grades: Eagle $178, Crown $250, Monogram $368 (legible on n2)."
- **PR-EXP-0056:**
  - itemAsListed: "Pocket scopes" → "Pockescopes".
  - notes: add "F28206 Sr. 6 power $2.00; F28206A 4½ power $1.50; F28206B Jr. 3 power $1.00."
- **PR-PRO-0046 and PR-EDG-0078:** notes: add "No 'net' printed against this price."
- **SRC-EXP-003 (survival):**
  - limitations: replace "EQT-067 checked the page images of pp. 34-35 and 102-103." with "EQT-067 checked the page images of pp. 34-35 and 102-103; EQT-081 (2026-12-06) checked every cited price against its page image (9 corrections)."
  - Replace "prices are excerpt-read unless a price note says its page image was checked" with "all cited prices have now been checked against page images; other text is OCR".
  - accessLevel: excerpt-read → pages-read. This is justified because every cited page was viewed as an image. If the integrator prefers to keep excerpt-read for the uncited text, leave it as is; the prices are directly documented either way.
  - locator: add "(mapping verified by EQT-081 on n2, n7, n18, n52, n64; the hOCR page index equals the leaf number)".
- **survival-and-expedition/README.md:**
  - Line 57: "Waterproof pocket compasses were $1.25-1.50" → "Waterproof pocket compasses were $1.00-2.00 (Marble's, six styles)".
  - Line 65: "Toboggans cost $12-17.50" → "Toboggans cost $11-17.50".
  - These edits belong to the dossier owner or the integrator.
- **reviews/EQT-067-review.md:** add an erratum to R4 row 7. "White Flyer trap $4.10 … correct" is wrong: the trap is $7.50 (G1297); $4.10 is the F.O.B.-factory price per barrel of targets.

### Locator, note and confidence edits for every checked price

- **notes:** replace the stated OCR phrase with the image-check phrase.
- **locator:** give the exact page with its leaf.
- **confidence:** survival prices PR-EXP-0042 to -0056 go from `strongly-inferred` to `directly-documented`, because the source is now image-checked.
- **Corrections:** the content corrections in the table above apply in addition to these.

| File | Record | locator (old -> new) | notes: replace (old -> new) | confidence |
|---|---|---|---|---|
| firearms.json | PR-ARM-0031 | `p. 2` -> `p. 2 (leaf n2)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n2 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0032 | `p. 2` -> `p. 2 (leaf n2)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n2 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0033 | `p. 2` -> `p. 2 (leaf n2)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n2 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0034 | `p. 12` -> `p. 12 (leaf n7)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n7 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0035 | `p. 12` -> `p. 12 (leaf n7)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n7 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0037 | `p. 31` -> `p. 31 (leaf n16)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n16 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0038 | `p. 31` -> `p. 31 (leaf n16)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n16 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0039 | `p. 31` -> `p. 31 (leaf n16)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n16 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0040 | `p. 18` -> `p. 18 (leaf n10)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n10 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0041 | `p. 42` -> `p. 42 (leaf n22)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n22 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0042 | `p. 42` -> `p. 42 (leaf n22)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n22 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0043 | `p. 42` -> `p. 42 (leaf n22)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n22 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0046 | `p. 36` -> `p. 36 (leaf n19)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n19 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0047 | `p. 36` -> `p. 36 (leaf n19)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n19 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0048 | `p. 36` -> `p. 36 (leaf n19)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n19 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0049 | `p. 39` -> `p. 39 (leaf n20)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n20 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0050 | `p. 39` -> `p. 39 (leaf n20)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n20 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0051 | `about p. 45` -> `p. 45 (leaf n23)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n23 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0052 | `about p. 45` -> `p. 45 (leaf n23)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n23 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0053 | `about p. 45` -> `p. 45 (leaf n23)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n23 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0054 | `p. 43` -> `p. 43 (leaf n22)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n22 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0055 | `p. 43` -> `p. 43 (leaf n22)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n22 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0056 | `p. 43` -> `p. 43 (leaf n22)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n22 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0057 | `p. 47` -> `p. 47 (leaf n24)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n24 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0058 | `p. 47` -> `p. 47 (leaf n24)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n24 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0059 | `p. 47` -> `p. 47 (leaf n24)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n24 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0060 | `p. 47` -> `p. 47 (leaf n24)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n24 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0062 | `p. 31` -> `p. 31 (leaf n16)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n16 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0063 | `p. 31` -> `p. 31 (leaf n16)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n16 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0066 | `about p. 46` -> `p. 46 (leaf n24)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n24 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0067 | `about p. 46` -> `p. 46 (leaf n24)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n24 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0068 | `p. 47` -> `p. 47 (leaf n24)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n24 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0069 | `p. 44` -> `p. 44 (leaf n23)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n23 (EQT-081, 2026-12-06)` | (unchanged) |
| firearms.json | PR-ARM-0070 | `p. 44` -> `p. 44 (leaf n23)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n23 (EQT-081, 2026-12-06)` | (unchanged) |
| edged-weapons.json | PR-EDG-0057 | `p. 112` -> `p. 112 (leaf n57)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n57 (EQT-081, 2026-12-06)` | (unchanged) |
| edged-weapons.json | PR-EDG-0058 | `p. 112` -> `p. 112 (leaf n57)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n57 (EQT-081, 2026-12-06)` | (unchanged) |
| edged-weapons.json | PR-EDG-0065 | `p. 105` -> `p. 105 (leaf n53)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n53 (EQT-081, 2026-12-06)` | (unchanged) |
| edged-weapons.json | PR-EDG-0066 | `p. 105` -> `p. 105 (leaf n53)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n53 (EQT-081, 2026-12-06)` | (unchanged) |
| edged-weapons.json | PR-EDG-0067 | `p. 104` -> `p. 104 (leaf n53)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n53 (EQT-081, 2026-12-06)` | (unchanged) |
| edged-weapons.json | PR-EDG-0068 | `p. 113` -> `p. 113 (leaf n57)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n57 (EQT-081, 2026-12-06)` | (unchanged) |
| edged-weapons.json | PR-EDG-0069 | `p. 113` -> `p. 113 (leaf n57)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n57 (EQT-081, 2026-12-06)` | (unchanged) |
| edged-weapons.json | PR-EDG-0070 | `p. 103` -> `p. 103 (leaf n52)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n52 (EQT-081, 2026-12-06)` | (unchanged) |
| edged-weapons.json | PR-EDG-0071 | `p. 103` -> `p. 103 (leaf n52)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n52 (EQT-081, 2026-12-06)` | (unchanged) |
| edged-weapons.json | PR-EDG-0072 | `p. 104` -> `p. 104 (leaf n53)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n53 (EQT-081, 2026-12-06)` | (unchanged) |
| edged-weapons.json | PR-EDG-0073 | `p. 89` -> `p. 89 (leaf n45)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n45 (EQT-081, 2026-12-06)` | (unchanged) |
| edged-weapons.json | PR-EDG-0074 | `about p. 93` -> `p. 93 (leaf n47)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n47 (EQT-081, 2026-12-06)` | (unchanged) |
| edged-weapons.json | PR-EDG-0075 | `p. 89` -> `p. 89 (leaf n45)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n45 (EQT-081, 2026-12-06)` | (unchanged) |
| edged-weapons.json | PR-EDG-0076 | `p. 89` -> `p. 89 (leaf n45)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n45 (EQT-081, 2026-12-06)` | (unchanged) |
| edged-weapons.json | PR-EDG-0077 | `p. 113` -> `p. 113 (leaf n57)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n57 (EQT-081, 2026-12-06)` | (unchanged) |
| edged-weapons.json | PR-EDG-0078 | `p. 113` -> `p. 113 (leaf n57)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n57 (EQT-081, 2026-12-06)` | (unchanged) |
| survival-and-expedition.json | PR-EXP-0042 | `p. 52` -> `p. 52 (leaf n27)` | `Read from OCR text only; digits not checked against the page image.` -> `Checked against page image n27 (EQT-081, 2026-12-06).` | strongly-inferred -> directly-documented |
| survival-and-expedition.json | PR-EXP-0043 | `p. 52` -> `p. 52 (leaf n27)` | `Read from OCR text only; digits not checked against the page image.` -> `Checked against page image n27 (EQT-081, 2026-12-06).` | strongly-inferred -> directly-documented |
| survival-and-expedition.json | PR-EXP-0044 | `p. 52` -> `p. 51 (leaf n26)` | `Read from OCR text only; digits not checked against the page image.` -> `Checked against page image n26 (EQT-081, 2026-12-06).` | strongly-inferred -> directly-documented |
| survival-and-expedition.json | PR-EXP-0045 | `p. 70` -> `p. 70 (leaf n36)` | `Read from OCR text only; digits not checked against the page image.` -> `Checked against page image n36 (EQT-081, 2026-12-06).` | strongly-inferred -> directly-documented |
| survival-and-expedition.json | PR-EXP-0046 | `p. 71` -> `p. 71 (leaf n36)` | `Read from OCR text only; digits not checked against the page image.` -> `Checked against page image n36 (EQT-081, 2026-12-06).` | strongly-inferred -> directly-documented |
| survival-and-expedition.json | PR-EXP-0047 | `p. 71` -> `p. 71 (leaf n36)` | `Read from OCR text only; digits not checked against the page image.` -> `Checked against page image n36 (EQT-081, 2026-12-06).` | strongly-inferred -> directly-documented |
| survival-and-expedition.json | PR-EXP-0048 | `p. 73` -> `p. 73 (leaf n37)` | `Read from OCR text only; digits not checked against the page image.` -> `Checked against page image n37 (EQT-081, 2026-12-06).` | strongly-inferred -> directly-documented |
| survival-and-expedition.json | PR-EXP-0049 | `p. 74` -> `p. 74 (leaf n38)` | `Read from OCR text only; digits not checked against the page image.` -> `Checked against page image n38 (EQT-081, 2026-12-06).` | strongly-inferred -> directly-documented |
| survival-and-expedition.json | PR-EXP-0050 | `p. 74` -> `p. 74 (leaf n38)` | `Read from OCR text only; digits not checked against the page image.` -> `Checked against page image n38 (EQT-081, 2026-12-06).` | strongly-inferred -> directly-documented |
| survival-and-expedition.json | PR-EXP-0051 | `p. 74` -> `p. 74 (leaf n38)` | `Read from OCR text only; digits not checked against the page image.` -> `Checked against page image n38 (EQT-081, 2026-12-06).` | strongly-inferred -> directly-documented |
| survival-and-expedition.json | PR-EXP-0052 | `p. 96` -> `p. 96 (leaf n49)` | `Read from OCR text only; digits not checked against the page image.` -> `Checked against page image n49 (EQT-081, 2026-12-06).` | strongly-inferred -> directly-documented |
| survival-and-expedition.json | PR-EXP-0053 | `p. 99` -> `p. 98 (leaf n50)` | `Read from OCR text only; digits not checked against the page image.` -> `Checked against page image n50 (EQT-081, 2026-12-06).` | strongly-inferred -> directly-documented |
| survival-and-expedition.json | PR-EXP-0054 | `p. 125` -> `p. 125 (leaf n63)` | `Read from OCR text only; digits not checked against the page image.` -> `Checked against page image n63 (EQT-081, 2026-12-06).` | strongly-inferred -> directly-documented |
| survival-and-expedition.json | PR-EXP-0055 | `p. 126` -> `p. 126 (leaf n64)` | `Read from OCR text only; digits not checked against the page image.` -> `Checked against page image n64 (EQT-081, 2026-12-06).` | strongly-inferred -> directly-documented |
| survival-and-expedition.json | PR-EXP-0056 | `p. 126` -> `p. 126 (leaf n64)` | `Read from OCR text only; digits not checked against the page image.` -> `Checked against page image n64 (EQT-081, 2026-12-06).` | strongly-inferred -> directly-documented |
| protective-equipment.json | PR-PRO-0034 | `p. 89` -> `p. 89 (leaf n45)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n45 (EQT-081, 2026-12-06)` | (unchanged) |
| protective-equipment.json | PR-PRO-0035 | `p. 89` -> `p. 89 (leaf n45)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n45 (EQT-081, 2026-12-06)` | (unchanged) |
| protective-equipment.json | PR-PRO-0036 | `p. 89` -> `p. 89 (leaf n45)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n45 (EQT-081, 2026-12-06)` | (unchanged) |
| protective-equipment.json | PR-PRO-0037 | `p. 89` -> `p. 89 (leaf n45)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n45 (EQT-081, 2026-12-06)` | (unchanged) |
| protective-equipment.json | PR-PRO-0038 | `about p. 69` -> `p. 75 (leaf n38)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n38 (EQT-081, 2026-12-06)` | (unchanged) |
| protective-equipment.json | PR-PRO-0039 | `p. 86` -> `p. 86 (leaf n44)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n44 (EQT-081, 2026-12-06)` | (unchanged) |
| protective-equipment.json | PR-PRO-0040 | `p. 86` -> `p. 86 (leaf n44)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n44 (EQT-081, 2026-12-06)` | (unchanged) |
| protective-equipment.json | PR-PRO-0041 | `p. 86` -> `p. 86 (leaf n44)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n44 (EQT-081, 2026-12-06)` | (unchanged) |
| protective-equipment.json | PR-PRO-0046 | `p. 78` -> `p. 78 (leaf n40)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n40 (EQT-081, 2026-12-06)` | (unchanged) |
| protective-equipment.json | PR-PRO-0047 | `about p. 29` -> `p. 29 (leaf n15)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n15 (EQT-081, 2026-12-06)` | (unchanged) |
| protective-equipment.json | PR-PRO-0048 | `about p. 39` -> `p. 39 (leaf n20)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n20 (EQT-081, 2026-12-06)` | (unchanged) |
| protective-equipment.json | PR-PRO-0049 | `about p. 27` -> `p. 27 (leaf n14)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n14 (EQT-081, 2026-12-06)` | (unchanged) |
| protective-equipment.json | PR-PRO-0050 | `p. 78 area` -> `p. 78 (leaf n40)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n40 (EQT-081, 2026-12-06)` | (unchanged) |
| protective-equipment.json | PR-PRO-0052 | `p. 112` -> `p. 112 (leaf n57)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n57 (EQT-081, 2026-12-06)` | (unchanged) |
| protective-equipment.json | PR-PRO-0053 | `p. 80` -> `p. 80 (leaf n41)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n41 (EQT-081, 2026-12-06)` | (unchanged) |
| protective-equipment.json | PR-PRO-0054 | `p. 80` -> `p. 80 (leaf n41)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n41 (EQT-081, 2026-12-06)` | (unchanged) |
| protective-equipment.json | PR-PRO-0055 | `p. 80` -> `p. 80 (leaf n41)` | `OCR text, page numbers from running heads (approximate); digits not checked against page images` -> `page and digits checked against page image n41 (EQT-081, 2026-12-06)` | (unchanged) |

---

## 2. Part B: edits to existing records

### communications.json

**EQ-COM-0002 (local telephone service, Illinois Bell):**

- **unresolvedQuestions[0].** Remove "What were Illinois Bell's 1927 monthly rates in Chicago for residence and business, individual and party lines?" It is answered by PR-COM-NEW-1 to -5.
- **unresolvedQuestions.** Add "Did Illinois Bell offer flat-rate (unlimited) residence service in Chicago in 1927, and what were installation charges?"
- **description.** Append: "Its filed Chicago schedule (in force 1921-1927) sold message-rate service: residence individual lines $3.75 a month with 75 calls, two-party $2.75 with 55, business $4.00 with 80, extra calls 4c (3.5c over 200), and coin-box lines on a daily guarantee. These rates were collected under a 1923 injunction, subject to refund (SRC-COM-NEW-1)."
- **citations.** Add {"sourceId": "SRC-COM-NEW-1", "locator": "Plaintiff's Exhibit 8, printed pp. 68-69", "supports": "1927 Chicago residence, business and coin-box rates"}.

**EQ-COM-0009 (party-line service):**

- **description.** Replace "Whether and how many Chicago city subscribers were on party lines in 1927, and at what rate, was not established in this pass." with "Chicago city service included two-party residence lines at $2.75 a month (55 calls), and two- and four-party residence coin-box lines at a daily guarantee of 12.5c and 9c (Illinois Bell schedule, SRC-COM-NEW-1). How many subscribers used them is not established."
- **citations.** Add SRC-COM-NEW-1.

**EQ-COM-0010 (coin telephone pay station):**

- **description.** Replace "A 1915 Hammond remark suggests Chicago calls cost a nickel, and slugs troubled coin boxes in the 1920s, but neither was read in a primary source." with "Illinois Bell's 1927 regulations state that by city ordinance no more than five cents could be charged for a local call within Chicago (up to five minutes). Businesses hosting a coin box paid a daily guarantee (20c a day including four calls, single line), and three-slot coin-box equipment was introduced from 1 December 1927 (SRC-COM-NEW-1). Slugs in coin boxes remain unread in a primary source."
- **unresolvedQuestions.** Add "Were Chicago coin boxes prepay or postpay in 1927?"

**EQ-COM-0005 (handset desk telephone):**

- **description.** Append: "In Chicago, Illinois Bell charged 50c a month for a hand set from 4 April 1927, cut to 25c on 16 February 1928 (PR-COM-NEW-7)."
- **citations.** Add SRC-COM-NEW-1.

**EQ-COM-0072 (city operator licence):**

- **confidence.** weakly-inferred → strongly-inferred, for the conclusion that private drivers needed no city licence in 1927.
- **availability.basis.** Append: "The Corporation Counsel advised on 13 October 1926 that under Motor Vehicle Act s. 26 municipalities kept power only over trucks, commercial vehicles and vehicles for public hire, and that chauffeurs' licences and badges were a state matter (SRC-SEC-NEW-1, vol. XV pp. 392-394)."
- **citations.** Add SRC-SEC-NEW-1.
- The classification stays `unverified` as an artefact. The record's subject, a city licence for private drivers, is now `strongly-inferred` not to have existed in 1927. The integrator may prefer existedIn1927 "no".

**SRC-COM-008 (Lindheimer opinion), limitations.** Replace "Gives no tariff figures for 1927 and nothing on party-line or coin rates." with "Gives no tariff figures; the 1927 Chicago schedule is in the Smith record (SRC-COM-NEW-1)."

### security-and-investigation.json

**EQ-SEC-0037 (Illinois concealed-pistol licence, 1919 act):**

- **availability.existedIn1927.** "unknown" → "no".
- **availability.classification.** "unverified" → "anachronistic". There was no statutory carry licence in 1927.
- **availability.chicagoAvailability.** "unknown" → "not-available".
- **availability.basis.** Append: "Section 4 of the 1925 act, as quoted in People v. Sheldon, 322 Ill. 70 (1926) (SRC-ARM-NEW-1), bans concealed carry of pistols and exempts only peace officers and named railroad and express employees on duty; it contains no licence or permit procedure. The Chicago Corporation Counsel applied s. 4 in 1926-27 (a revolver within reach in a car; watchmen of a private protective association not exempt, 13 April 1927) without reference to any permit (SRC-SEC-NEW-1). 'Gun-toting permits' described by the Crime Survey therefore had no statutory basis."
- **confidence.** "contradicted" → "strongly-inferred", for the absence of a lawful permit in 1927. The Crime Survey's observation of permits in circulation stays recorded as a conflict about practice, not law.
- **description.** Replace "Whether any paper permit to carry was still issued in Chicago in 1927 is contradicted:" with "No statutory carry licence existed in 1927 (the 1925 act has only on-duty exemptions); papers called permits still circulated:".
- **anachronismWarnings.** Add "A 1927 Chicago private detective carrying a concealed pistol 'under licence' is anachronistic; the 1919 licence was repealed in 1925."
- **Conflict note.** The date in force: this record says 3 July 1925, while *Sheldon*'s informations say 1 July 1925. Flag it; it is not resolved.

### occupational-equipment.json (optional)

**EQ-OCC-0043, legalConsiderations or description.** Add "The Corporation Counsel (13 October 1926) confirmed that chauffeurs' licences and badges were a state matter, beyond city regulation (SRC-SEC-NEW-1)."

### occult-and-ceremonial.json (record edits proposed only where a record exists)

- No equipment record was found that cites UQ-148. Any fortune-telling record (cards, tea leaves, palmistry charts) should carry in legalConsiderations:
  > "Illinois 1917 act (Criminal Code ch. 38 par. 273): taking money for fortune telling, palmistry, astrology, clairvoyance or mediumship fined up to $500, advertising up to $200; spiritual functions of ministers and Spiritualist mediums exempt. Chicago code ss. 2629-2631 regulated fortune telling but the Corporation Counsel thought them of doubtful validity (1926) (SRC-SEC-NEW-1)."
- The integrator should match this to the relevant records, for example those citing SRC-CER-030 and SRC-CER-031.

---

## 3. New objects (JSON, validated)

The objects are grouped by target file. The IDs are provisional.

### communications.json

#### sources

```json
{
  "id": "SRC-COM-NEW-1",
  "authorOrInstitution": "Supreme Court of the United States (record filed by the parties)",
  "title": "Smith v. Illinois Bell Telephone Co., 282 U.S. 133 (1930): Transcript of Record, including Plaintiff's Exhibit 8 (Illinois Bell Telephone Company, Chicago Exchange schedule I.P.U.C. No. 1)",
  "publicationDate": "1930",
  "publicationDateNote": "Record printed for the October Term 1930 appeal; the exhibit reproduces tariff sheets issued 1920-1927 with a list of schedule changes to February 1928.",
  "sourceType": "primary-government",
  "accessLevel": "pages-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/micro_IA40386007_0431",
  "locator": "Plaintiff's Exhibit 8, printed pp. 68-69 (archive.org page images n1266-n1267); rest of record OCR only",
  "geography": "Chicago",
  "summary": "Illinois Bell's filed Chicago Exchange rate schedule. Sheet 3 (issued 27 December 1920, effective 1 January 1921): business individual message rate (1 MB) $4.00 a month including 80 outgoing messages, 81-200 at 4c, over 200 at 3.5c; residence individual (1 MR) $3.75 including 75; residence two-party (2 MR) $2.75 including 55, then 4c and 3.5c; message registers 50c a month. Coin-box service: business individual (1 CB) guarantee 20c a day including 4 messages, two-party (2 CB) 15c including 3, residence two-party (2 CR) 12.5c including 2.5, residence four-party (4 CR) 9c including 1.8; extra messages 5c. Sheet 7: residence individual coin box (1 CR) 20c a day including 4 (effective 1 December 1922). Sheet 2 regulations (revised, effective 1 December 1927): a local message is a call of up to 5 minutes; by city ordinance no more than five cents may be charged for a single message within the city; reinstatement $2.00. Front page lists changes since 1 October 1923: hand set rate 50c a month from 4 April 1927 (25c from 16 February 1928), deposits to establish credit (1 September 1927), time-of-day service (1 October 1927), three-slot coin-box equipment and rotation billing (1 December 1927).",
  "reliability": "High: the company's own filed tariff, reproduced as an exhibit in federal litigation; underlining marks the rates increased over the earlier schedule.",
  "limitations": "Only printed pp. 68-69 were read from page images; other pages via OCR. The rates in force from 1 October 1923 were collected under an interlocutory injunction against the Commission's reduction order and subject to refund (282 U.S. 133), so a 1927 subscriber's effective cost could later be reduced by refund. The exhibit does not say whether coin boxes were prepay or postpay.",
  "conflicts": null
}
```

```json
{
  "id": "SRC-COM-NEW-2",
  "authorOrInstitution": "Supreme Court of the United States (record filed by the parties)",
  "title": "Lindheimer v. Illinois Bell Telephone Co., 292 U.S. 151 (1934): Transcript of Record (Defendant's Exhibit D-12, schedule changes)",
  "publicationDate": "1933",
  "publicationDateNote": "Record printed for the 1933-34 appeal; date approximate.",
  "sourceType": "primary-government",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/micro_IA40386009_0055",
  "locator": "Defendant's Exhibit D-12 (OCR text)",
  "geography": "Chicago",
  "summary": "Lists changes in Illinois Bell's Chicago schedules after 1 October 1923, matching the front page of Plaintiff's Exhibit 8 in the Smith record: hand set charge from April 1927, deposits, time-of-day service, three-slot coin boxes and rotation billing from late 1927; no change to the basic residence message rates.",
  "reliability": "High: company figures entered in evidence.",
  "limitations": "Read through OCR only; used as corroboration of SRC-COM-NEW-1, not for digits.",
  "conflicts": null
}
```

#### priceObservations

```json
{
  "id": "PR-COM-NEW-1",
  "equipmentId": "EQ-COM-0002",
  "itemAsListed": "Residence, individual line, message rate (1 MR): $3.75 per month including 75 messages; next 125 at 4c; over 200 at 3.5c",
  "amount": 3.75,
  "currency": "USD",
  "unit": "per month (75 messages included)",
  "priceType": "rental",
  "date": "1927",
  "place": "Chicago",
  "seller": "Illinois Bell Telephone Company",
  "observationType": "documented",
  "confidence": "strongly-inferred",
  "sourceId": "SRC-COM-NEW-1",
  "locator": "Plaintiff's Exhibit 8, Sheet 3, printed p. 68 (image n1266)",
  "notes": "Checked against page image n1266. Schedule effective 1 January 1921; the exhibit's list of later changes (to February 1928) shows no change to this rate, so the 1927 date is an inference. Collected under injunction, subject to refund (282 U.S. 133). About 7.7 hours at 49c."
}
```

```json
{
  "id": "PR-COM-NEW-2",
  "equipmentId": "EQ-COM-0009",
  "itemAsListed": "Residence, two-party line, message rate (2 MR): $2.75 per month including 55 messages; next 145 at 4c; over 200 at 3.5c",
  "amount": 2.75,
  "currency": "USD",
  "unit": "per month (55 messages included)",
  "priceType": "rental",
  "date": "1927",
  "place": "Chicago",
  "seller": "Illinois Bell Telephone Company",
  "observationType": "documented",
  "confidence": "strongly-inferred",
  "sourceId": "SRC-COM-NEW-1",
  "locator": "Plaintiff's Exhibit 8, Sheet 3, printed p. 68 (image n1266)",
  "notes": "Checked against page image n1266. Same schedule and inference as PR-COM-NEW-1. About 5.6 hours at 49c."
}
```

```json
{
  "id": "PR-COM-NEW-3",
  "equipmentId": "EQ-COM-0002",
  "itemAsListed": "Business, individual line, message rate (1 MB): $4.00 per month including 80 outgoing messages; 81-200 at 4c; over 200 at 3.5c",
  "amount": 4.0,
  "currency": "USD",
  "unit": "per month (80 messages included)",
  "priceType": "rental",
  "date": "1927",
  "place": "Chicago",
  "seller": "Illinois Bell Telephone Company",
  "observationType": "documented",
  "confidence": "strongly-inferred",
  "sourceId": "SRC-COM-NEW-1",
  "locator": "Plaintiff's Exhibit 8, Sheet 3, printed p. 68 (image n1266)",
  "notes": "Checked against page image n1266. Business message trunk (M Trunk) $2.00 a month with no messages included; message registers 50c a month."
}
```

```json
{
  "id": "PR-COM-NEW-4",
  "equipmentId": "EQ-COM-0010",
  "itemAsListed": "Business, individual line, coin box service (1 CB): guarantee 20c per day including 4 messages; extra messages 5c",
  "amount": 0.2,
  "currency": "USD",
  "unit": "per day (guarantee, 4 messages included)",
  "priceType": "rental",
  "date": "1927",
  "place": "Chicago",
  "seller": "Illinois Bell Telephone Company",
  "observationType": "documented",
  "confidence": "strongly-inferred",
  "sourceId": "SRC-COM-NEW-1",
  "locator": "Plaintiff's Exhibit 8, Sheet 3, printed p. 68 (image n1266)",
  "notes": "Checked against page image n1266. The daily guarantee paid by the business that hosts a coin box (a shop or hotel pay station); two-party business coin box (2 CB) 15c a day including 3. The user paid 5c a call. Coin-box rates were the classes the 1923 Commission order reduced, so these were collected under injunction subject to refund."
}
```

```json
{
  "id": "PR-COM-NEW-5",
  "equipmentId": "EQ-COM-0009",
  "itemAsListed": "Residence, four-party line, coin box service (4 CR): guarantee 9c per day including 1.8 messages; extra messages 5c",
  "amount": 0.09,
  "currency": "USD",
  "unit": "per day (guarantee, 1.8 messages included)",
  "priceType": "rental",
  "date": "1927",
  "place": "Chicago",
  "seller": "Illinois Bell Telephone Company",
  "observationType": "documented",
  "confidence": "strongly-inferred",
  "sourceId": "SRC-COM-NEW-1",
  "locator": "Plaintiff's Exhibit 8, Sheet 3, printed p. 68 (image n1266)",
  "notes": "Checked against page image n1266. Underlined in the schedule (an increased rate). Residence two-party coin box (2 CR) 12.5c a day including 2.5 messages; residence individual coin box (1 CR) 20c a day including 4 (Sheet 7, effective 1 December 1922). About $2.70 for a 30-day month before extra calls."
}
```

```json
{
  "id": "PR-COM-NEW-6",
  "equipmentId": "EQ-COM-0010",
  "itemAsListed": "Single local message within the city: not more than five cents (city ordinance, as stated in the company's regulations)",
  "amount": 0.05,
  "currency": "USD",
  "unit": "per local message (up to 5 minutes)",
  "priceType": "consumable",
  "date": "1927-12-01",
  "place": "Chicago",
  "seller": "Illinois Bell Telephone Company",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-COM-NEW-1",
  "locator": "Plaintiff's Exhibit 8, Sheet 2 (Regulations, revised, effective 1 December 1927), printed p. 68 or 69 (images n1266-n1267)",
  "notes": "Checked against page images n1266-n1267. A local message is a call of up to five minutes. The ordinance itself was not read; the limit is as the company's regulations state it."
}
```

```json
{
  "id": "PR-COM-NEW-7",
  "equipmentId": "EQ-COM-0005",
  "itemAsListed": "Hand set (handset telephone), monthly rate: $0.50 from 4 April 1927 (reduced to $0.25 on 16 February 1928)",
  "amount": 0.5,
  "currency": "USD",
  "unit": "per month (in addition to service)",
  "priceType": "rental",
  "date": "1927-04-04",
  "place": "Chicago",
  "seller": "Illinois Bell Telephone Company",
  "observationType": "documented",
  "confidence": "directly-documented",
  "sourceId": "SRC-COM-NEW-1",
  "locator": "Plaintiff's Exhibit 8, front page (list of schedule changes since 1 October 1923), printed p. 68 (image n1266)",
  "notes": "Checked against page image n1266; corroborated by Defendant's Exhibit D-12 in the Lindheimer record (SRC-COM-NEW-2, OCR). Shows the handset was a chargeable extra in Chicago from April 1927."
}
```

### security-and-investigation.json

#### sources

```json
{
  "id": "SRC-SEC-NEW-1",
  "authorOrInstitution": "City of Chicago, Department of Law (Corporation Counsel)",
  "title": "Opinions of the Corporation Counsel and Assistants, vols. for 1920-1928 (incl. vol. XIV, April 1925-April 1926; vol. XV, April 1926-April 1927; vol. XVI, 1927-1928)",
  "publicationDate": "1928",
  "publicationDateNote": "Annual bound volumes of typed or printed opinions; volumes for 1920-23, 1924-25, XIV, XV and XVI read.",
  "sourceType": "primary-government",
  "accessLevel": "excerpt-read",
  "accessed": "2026-12-06",
  "url": "https://archive.org/details/chicagocorporationcounsel1872-1984",
  "locator": "Files opcorca0011-opcorca0017 in the item. Fortune telling: vol. XIV p. 42 (23 April 1925), vol. XV pp. 50-54 (1 May 1926). Concealed weapons: vol. XV pp. 42-43 (26 April 1926), pp. 365-368 (30 September 1926), about p. 716 (13 April 1927); vol. XVI pp. 552-556 (about 7 April 1928); 1920-23 vol. pp. 68-69 (10 July 1920). Detective agencies: 1924-25 vol. p. 347 (1 August 1924). Motor vehicles: vol. XV pp. 392-394 (13 October 1926).",
  "geography": "Chicago",
  "summary": "Legal opinions given to the Superintendent of Police, the Commissioner of Police and city departments. They report that the 1922 Municipal Code ss. 2629-2631 purported to regulate fortune telling but their validity was 'extremely doubtful', and that fortune tellers should be prosecuted under the 1917 state act (Criminal Code s. 273), which exempts ministers and Spiritualist mediums; that under the 1925 deadly weapons act a revolver within easy reach in a car can violate s. 4 and private association watchmen were not exempt; that the city weapons ordinance (ss. 1255-1260; $2 permit, refused to persons with convictions and to minors) covers concealable weapons 'primarily intended and used to inflict injury upon human beings', not ordinary sporting arms; that the detective-agency licensing ordinance (1922 code ss. 1029-1047) was valid and to be enforced while being redrafted; and that the 1919 Motor Vehicle Act s. 26 left the city power over licensing only trucks, commercial vehicles and vehicles for hire.",
  "reliability": "High for the city's own legal position in the 1920s; these are advisory opinions, not court decisions.",
  "limitations": "Read through archive.org OCR only (not checked against page images); page numbers are approximate where the OCR running heads are damaged. Opinions state the law as the city's lawyers read it, and some report enforcement problems rather than practice.",
  "conflicts": null
}
```

### firearms.json

#### sources

```json
{
  "id": "SRC-ARM-NEW-1",
  "authorOrInstitution": "Supreme Court of Illinois",
  "title": "People v. Sheldon, 322 Ill. 70 (1926)",
  "publicationDate": "1926-06-16",
  "sourceType": "primary-government",
  "accessLevel": "full-text-read",
  "accessed": "2026-12-06",
  "url": "https://static.case.law/ill/322/cases/0070-01.json",
  "locator": "322 Ill. 70",
  "geography": "Illinois (Chicago prosecution)",
  "summary": "Quotes sections 1 and 4 of the 1925 deadly weapons act (Senate Bill 348; the informations call it 'in effect July 1, 1925'). Section 1 bans carrying or possessing a blackjack, slung-shot, sand-bag, metal knuckles or bludgeon outright, and a dagger, dirk, billy, dangerous knife, razor or stiletto only with intent to use it unlawfully against another. Section 4 bans carrying a concealed pistol, revolver or other firearm on or about the person, exempting peace officers on duty and named railroad and express employees on duty; it contains no permit procedure. Convictions for a loaded revolver on a car seat, charged under s. 1, were reversed because s. 1 does not reach firearms.",
  "reliability": "High: published state supreme court opinion, Caselaw Access Project text.",
  "limitations": "The quoted exemptions are as the court printed them; the full session law was not read. The effective date 'July 1, 1925' comes from the charging informations as quoted, not from the court.",
  "conflicts": "EQ-SEC-0037 gives the act's date in force as July 3, 1925; Sheldon's informations say July 1, 1925. Not resolved."
}
```

### domestic-and-institutional.json

#### sources

```json
{
  "id": "SRC-DOM-NEW-1",
  "authorOrInstitution": "Supreme Court of Illinois",
  "title": "Pickett v. Kuchan, 323 Ill. 138 (1926)",
  "publicationDate": "1926-10-28",
  "sourceType": "primary-government",
  "accessLevel": "full-text-read",
  "accessed": "2026-12-06",
  "url": "https://static.case.law/ill/323/cases/0138-01.json",
  "locator": "323 Ill. 138",
  "geography": "Illinois (Canton, Fulton County)",
  "summary": "Upholds the Illinois Civil Rights Act (equal enjoyment of places of public accommodation regardless of race) against a constitutional challenge. A theatre refused a Black woman a main-floor ticket and offered only the gallery; a $70 verdict was affirmed (statutory recovery $25 to $500).",
  "reliability": "High: published state supreme court opinion.",
  "limitations": "Statewide law, decided on a downstate theatre; says nothing about Chicago practice or hotels. A search of Ill. App. vols. 238-252 (1925-29) and Ill. vols. 319-327 for 'civil rights' found no other case in these years.",
  "conflicts": null
}
```

### Relationships

None proposed.
