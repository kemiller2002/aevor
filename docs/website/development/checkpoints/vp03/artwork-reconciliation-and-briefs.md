# VP03: priority artwork reconciliation and production briefs

Date: 2026-12-11. Scope: the smallest set of assets that would bring the visitable preview (`/preview/cinematic/`) close to VP-REF-001. This document maps the VP slot identifiers onto existing production-queue tasks, so no duplicate assignment is created. It also expands the queue's one-line briefs into briefs that can be generated against. It approves nothing: publication approval stays with the owner, asset by asset (OD-WEB-006).

Image generation is not available to the implementing agent. No artwork was produced or altered here. The CSS-drawn scenes on the preview (`website/brand/scenes.css`) are geometric stand-ins, not artwork candidates. An approved asset assigned in `website/art-slots.json` replaces them without code changes.

## 1. Slot to task reconciliation

| Priority | Slot | Purpose | Existing task (no new ID) | Existing candidate bytes | Recommendation |
|---|---|---|---|---|---|
| P0 | VP-A01 | Cinematic hero | **AEV-ART-ENV-0004** "Chicago river" (awaiting_review) | ENV-0004-V001: 1536×1024, sha256 `4e3bbf71…`. **Not in the repository**; the bytes are only in the owner's library (`libraryBytesVerified`). | Bring ENV-0004-V001 into the repository for review against the brief in §2. If it fails the night/riverfront brief, regenerate under ENV-0004 (new variant V002), not under a new ID. ENV-0003 (daylight skyline, landmark-like towers, flag) and ENV-0017 (daylight harbour) do not fit VP-A01. |
| P0 | VP-A03 | Characters feature | **AEV-ART-BRAND-0007** "Character ensemble" (brief_ready) | None that fits. CHR-0001-V004 (Eleanor) is a full-figure reference on a blank ground: a continuity reference, not a feature image. | Produce under BRAND-0007 per §3, after the six-character reference sheet the character bible requires. BRAND-0006 "Character hero" stays for a later single-character hero; do not merge them. |
| P0 | VP-A04 | Adventures feature | **AEV-ART-ACT-0005** "Crime scene investigation" | **ACT-0005-V002**, candidate, 1670×941, sha256 `ad0ed815508de44afdd5eb0ecc1bf3dc2d14fe3d6489b2834d4742706b9c21d7`, QA: R1 (localized correction), assignment exact match. | **Review for publication** (see the approval package, §6). It shows an investigation in progress at night with warm practical light, which is the brief. Known risks are listed in §6. BRAND-0004 "Adventure hero" and BRAND-0005 "Mystery hero" remain for wider heroes; they are not needed for the feature slot. |
| P0 | VP-A05 | Gameplay feature | **AEV-ART-BRAND-0015** "Gameplay gateway: a decision at the table" (planned) | None. | Produce per §5. |
| P1 | VP-A07 | Ornament vocabulary | **AEV-ART-BRAND-0017** (planned) | None. The preview's CSS hairline, lozenge and clipped corners stand in. | Vector specification; not raster art. |
| P1 | VP-A06 | Editorial world plate | **AEV-ART-BRAND-0016** (planned) | None. The preview draws a plain atlas plate in CSS. | Produce after P0. |
| P2 | VP-A02 | Investigative foreground layers | No task exists. | None. | Do not create until VP-A01 is approved: the layers must match its lighting and perspective. |
| P2 | VP-A08 | Additional Archive treatments | No task exists. | None. | Not needed now. The preview's Archive scene treatment is CSS (a sepia palette plus an edge dissolve), so an approved VP-A01 serves both appearances unless review shows otherwise. |

## 2. VP-A01 brief (task AEV-ART-ENV-0004)

**Subject.** A historically grounded but fictional Chicago riverfront at night in 1927, seen across the river from a slightly raised embankment. In the middle distance stands a group of masonry setback towers, lit window by window, with a low arched bascule-era road bridge crossing the river. On the near bank are a lamp-lit quay, two or three people at work (a lamplighter's ladder, a night watchman, a delivery cart) and the end of a moored barge. The scene suggests a city still at work after dark. One upper window is lit differently from the rest. It is the only hint of mystery, and it carries no symbol.

**Light.** Cool blue-green ambient sky and water; warm sodium/incandescent practical light from windows, bridge lamps and the quay. Reflections are broken by the current. No moon disc, no fog bank hiding the architecture.

**Period and accuracy.** Brick, limestone and terracotta; 1920s setback massing; streetcars or motor trucks of the period if any vehicles appear. **No identifiable landmark:** no Wrigley Building, no Tribune Tower, no Michigan Avenue Bridge towers, no Water Tower and no Merchandise Mart, which was not built until 1930. No signs, logos, flags or legible text.

**Exclusions.** No occult symbols, eyes, tentacles, sigils or astrolabes. No generic horror tropes (silhouetted figure, blood, cultists). No overall heavy grunge texture.

**Format.** Native generation at the largest landscape size the tool offers. Record the actual native dimensions in the manifest; the proposed master is about 3840×1800 (2.13:1). If the native output is smaller, record it as native. **Do not upscale and call it an original.** A derivative made for the slot is registered separately with its own hash.

**Composition and crops.**

| Crop | Region (of master, x×y %) | Use | Text-safe |
|---|---|---|---|
| Desktop 1536×471 slot (≈3.26:1) | x 0–100, y 22–78 | Hero. Focal tower group at x 55–65, horizon at ~70% of slot height | x 0–42: dark sky and water with no figures or bright windows (the headline sits here) |
| Tablet 1024 (≈2.2:1) | x 15–100, y 10–90 | Hero | x 15–45 |
| Mobile 390×280, behind copy (≈1.4:1) | x 45–95, y 5–75 | Opening band above the headline | the bottom 30% must be dark water so the eyebrow and headline read over it |
| Mobile portrait alternative (4:5) | x 50–90, y 0–100 | Only if review rejects the band crop | top 35% sky |

The preview's CSS scene already uses this geometry (focal group at about 55–60%, horizon at 70%, copy-safe field at the start, mobile crop to the end half). An approved image should drop in at `--aevor-scene-focus: 60% 55%` on desktop and `75% 40%` on mobile.

**Budget.** The hero derivative must be ≤500 KiB (art slot budget). Provide AVIF or WebP at 1600 and 2400 px wide, plus an 800 px mobile crop.

## 3. VP-A03 brief (task AEV-ART-BRAND-0007)

**Subject.** Two or three members of the central ensemble at work together, not posing. For example: Eleanor Voss (RC-01) adjusting a portable meter while Isabel Reyes (RC-04) checks a measured drawing against a doorway, with Isaiah Brooks (RC-03) holding the lamp. The image should convey competence, personality and a shared task. Use the character bible's established ages, builds, skin tones and wardrobe. Do not use recent generated scenes as continuity authority. The bible requires a definitive six-character reference sheet before further central-ensemble production; that sheet is the prerequisite.

**Format and crop.** Landscape 3:2 master. The gateway plate is about 445×260 px at 1536 wide (≈1.7:1) and about 358×260 on mobile (≈1.4:1). The faces and hands must sit in x 0–55 so the text block at the end and bottom stays clear (the gateway places Characters text at the end side). The bottom 35% should be low-detail, because a dark scrim sits there.

**Exclusions.** No single generic portrait. No posed lineup. No props that imply mechanics.

## 4. VP-A04 (task AEV-ART-ACT-0005): review the existing candidate first

ACT-0005-V002 already depicts an investigation in progress. Review it for publication (§6) before commissioning anything new. If it is rejected, the brief for a new variant: a group examining an ordinary place where something does not fit (a warehouse floor, a ledger, marks on a door), at night with warm practical light. It must pose a question without showing any answer, and must not depict *The Warehouse That Remembered*'s solution, NPCs or concealed events.

**Crop.** The gateway shows the Adventures text at the start and bottom, so the subject sits in x 40–100 and y 0–65.

## 5. VP-A05 brief (task AEV-ART-BRAND-0015)

**Subject.** Hands and the edge of a table at the moment of a decision: one player's hand over one twenty-sided die, a small fan of blank-backed cards, a pencil and a character sheet with **no legible text or numbers**. Warm lamp light on wood, dark surroundings.

**Accuracy.** The die is a correct icosahedron, with numbering on a real d20 layout or none at all. Card faces are backs only; no invented card names, effects or values (rules are prototypes, WEB-COPY-006). Cards and dice must agree with the approved foundations: one d20, Agency cards in hand, a shared World card.

**Crop.** The gateway places The Game text at the end side, so the die and cards sit in x 0–55, with the bottom 35% low-detail.

## 6. Focused approval package

Only one existing asset is ready for a publication decision against a P0 slot:

| Field | AEV-ART-ACT-0005-V002 |
|---|---|
| Intended placement | VP-A04, Adventures gateway on the home page, and the feature plate on `/adventures/` |
| Bytes | `artwork/originals/AEV-ART-ACT-0005-V002.webp`, 1670×941, 1,993,526 bytes |
| SHA-256 | `ad0ed815508de44afdd5eb0ecc1bf3dc2d14fe3d6489b2834d4742706b9c21d7` |
| Desktop crop | x 35–100 %, y 5–75 %: the kneeling investigator, the footprints and the woman at the floor; the table and lamp at the start are covered by the text scrim |
| Mobile crop | x 40–95 %, y 10–80 % |
| Continuity | Four figures. They may read as central ensemble members (the woman in the burgundy cloche resembles RC-01; the man in the waistcoat could be Jack Mercer, RC-02). The character bible records identity drift in recent ensemble images, so a continuity review is needed. If the figures are not meant as specific characters, the caption must not name them. |
| Historical review | Period clothing and interior are plausible for 1927. A city skyline is visible through the windows; check that no identifiable landmark appears. |
| Originality and provenance | "Unverified; ChatGPT-generated Library item. Not approved for reuse." Lineage needs owner confirmation under the original-artwork policy. |
| Known defects | QA R1 (localized correction). Glowing footprints may read as supernatural; acceptable as mystery only if intended. The open book shows a circular diagram that may read as occult symbolism (the mission excludes overt occult imagery). Check hands and faces at full size. |
| Size | 1.9 MB: over the 250 KiB gateway budget. A reviewed derivative (about 900 px WebP) must be registered with its own hash before the slot can use it (`artslots.fsx` enforces this). |
| Recommended disposition | **Conditional.** Approve for publication only after (a) the owner confirms provenance, (b) a localized correction removes or neutralizes the book diagram, and (c) a continuity decision is made on who is depicted. Otherwise **reject for VP-A04** and produce a new variant per §4. |

No candidate exists for VP-A01, VP-A03 or VP-A05. Each needs production under the existing task, using the briefs above.

## 7. Next tasks for the artwork production agent

1. ENV-0004: import V001 bytes into `artwork/originals/` with manifest `repositoryPath` and verify the hash `4e3bbf71…`. Review against §2; if it fails, generate V002 to §2.
2. BRAND-0007: produce the six-character reference sheet (bible prerequisite), then the VP-A03 feature to §3.
3. ACT-0005: apply the owner's decision on V002 (§6). If corrected, register V003 with its own hash; then register a ≤250 KiB derivative.
4. BRAND-0015: produce VP-A05 to §5.
5. For each, record native dimensions, the desktop and mobile focal regions and the text-safe region in the manifest, then request an individual owner decision. Never infer approval from approval of the layout, the preview or another variant.
