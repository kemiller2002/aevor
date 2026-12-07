# Intake batch 2026-12-07: review

This page is generated from `qa-register.json`, `asset-manifest.json` and `production-queue.json`. **No image is approved.**

## What arrived

The owner committed 118 files to `artwork/intake/` on 2026-12-07 (commit 0b0f009, "more possible images").

- **111 unique images**, now `artwork/originals/AEV-ART-INC-0150` to `0260` (git renames, bytes unchanged, in filename order).
- **6 lossy JPEG copies** saved with a `.webp` extension and "(1)" in the name, now `artwork/derivatives/lossy/<parent>--jpeg-copy.jpg`, recorded as `<parent>-LC01`.
- **1 byte-identical duplicate** (`… 2.png`), kept at `artwork/derivatives/duplicates/AEV-ART-INC-0156--exact-duplicate.png` and recorded as `AEV-ART-INC-0156-DUP01`. The validator warns about it (I004); that is expected.
- None of the images duplicates artwork already in the repository.

## Status

- **Lineage is unknown.** The owner has not said how these were generated. Every record says so, and that blocks approval (ART-ORIG-002) until the owner states it. Review and matching are not blocked.
- Every image is `candidate`. Matches to queue tasks are provisional, from visual review only; they are listed on each task as `intakeCandidates` with `intakeBatch: "2026-12-07"`. No task status changed.
- Each image was inspected at full resolution with zoomed crops by one of eight independent reviewers. The coordinator re-checked critical findings (Big Ben tower in INC-0220, skull in INC-0232, Willis Tower in INC-0206, hexagram logo in INC-0205): all confirmed.

| Recommended remediation | Images |
|---|---|
| R1 localized correction | 27 |
| R2 substantial targeted revision | 32 |
| R3 regenerate | 33 |
| R4 reassign | 4 |
| R5 technical reconstruction (mainly despeckle) | 11 |
| R6 research needed | 4 |

Defects found: 24 Critical, 97 Major, 160 Moderate, 136 Minor, 52 Observation.

## Critical findings

These block any use until corrected or replaced.

| Image | Finding | Remediation |
|---|---|---|
| AEV-ART-INC-0154 | Vertical 'CHICAGO' marquee closely resembling the Chicago Theatre sign. | R2 |
| AEV-ART-INC-0155 | Twin-antenna stacked black skyscraper resembles the Willis (Sears) Tower (1973): anachronism and real landmark. | R2 |
| AEV-ART-INC-0158 | Willis-Tower-like twin-antenna skyscraper on the skyline. | R2 |
| AEV-ART-INC-0167 | Glowing, smoking spellbook is precisely the generic witchcraft/fantasy cliche the brand avoids (gratuitous glow, grimoire trope). No science-of-the-occult… | R3 |
| AEV-ART-INC-0174 | A calendar-stone-like disc with figurative reliefs and glyph bands is presented as a broken trophy alongside colonial expedition photographs (pith helmet,… | R3 |
| AEV-ART-INC-0176 | Real newspaper names 'CHICAGO TRIBUNE' and 'DAILY NEWS' painted on the building (ART-ORIG-015). | R1 |
| AEV-ART-INC-0181 | Vertical marquee reading 'CHICAGO' in the style of the Chicago Theatre sign: a real landmark/mark (ART-ORIG-015) and readable text. | R1 |
| AEV-ART-INC-0185 | Vertical marquee reading 'CHICAGO' in the style of the Chicago Theatre sign: a real landmark/mark (ART-ORIG-015) and readable text. The marquee shape also… | R1 |
| AEV-ART-INC-0187 | Readable marquee 'CHICAGO / GRAND THEATRE': real-venue style name, explicitly listed as a rights finding. | R1 |
| AEV-ART-INC-0200 | Living Artifacts pendant has a hexagram (six-pointed star) inside a ring of pseudo-runes, glowing - violates the no-hexagram / no-glowing-runes rule and uses… | R3 |
| AEV-ART-INC-0201 | Top photo skyline contains a dark tower with twin antennas closely resembling the Willis (Sears) Tower (1973); other photo shows spired skyscraper clusters.… | R1 |
| AEV-ART-INC-0205 | An upward triangle (A) interlaced with a downward triangle (V) inside a circle reads as a hexagram / Star of David in a circle - a religious symbol and… | R3 |
| AEV-ART-INC-0206 | Tallest skyline tower is an unmistakable Willis (Sears) Tower silhouette: black stepped bundled tube with twin antennas. Real landmark (ART-ORIG-015) and… | R1 |
| AEV-ART-INC-0215 | Vertical "CHICAGO" marquee and canopy replicate the Chicago Theatre sign (ART-ORIG-015). | R1 |
| AEV-ART-INC-0216 | Chicago Theatre "CHICAGO" vertical sign and marquee (ART-ORIG-015). | R1 |
| AEV-ART-INC-0218 | Readable real masthead "The Chicago Daily News" plus readable headline. | R1 |
| AEV-ART-INC-0218 | Chicago Theatre vertical sign and horizontal "CHICAGO" marquee. | R1 |
| AEV-ART-INC-0220 | Window view shows a Gothic clock tower closely resembling the Elizabeth Tower (Big Ben), Westminster - a real identifiable landmark (ART-ORIG-015) and the… | R1 |
| AEV-ART-INC-0222 | Vertical "CHICAGO" sign and marquee imitate the Chicago Theatre (explicit ART-ORIG-015 rights finding). | R1 |
| AEV-ART-INC-0224 | Window shows a stepped, lit tower with a mast closely resembling the Empire State Building (opened 1931; New York) - verified anachronism and landmark, listed… | R1 |
| AEV-ART-INC-0232 | A human skull sits on the shelf - skulls are explicitly forbidden. | R1 |
| AEV-ART-INC-0233 | Marquee reads "CHICAGO" and "ORPHEUM", real venue/circuit names (ART-ORIG-015). | R1 |
| AEV-ART-INC-0241 | Readable real newspaper masthead 'The Chicago Daily News' and a headline naming the real Field Museum. | R1 |
| AEV-ART-INC-0245 | Vertical 'CHICAGO' theatre sign and marquee visible through the window - explicitly a rights finding (Chicago Theatre). | R1 |

## Patterns across the batch

- **Real Chicago landmarks and names (ART-ORIG-015).** The vertical "CHICAGO" theatre sign appears in about a dozen street scenes, along with "Grand Theatre" and "Orpheum" marquees, two real newspaper mastheads ("The Chicago Daily News", "Chicago Tribune"), and skylines with towers like the Willis Tower (1973), the Empire State Building (1931), the Tribune Tower and Big Ben. Every street or window view needs a check.
- **Gold and white speckle** covers most images. It is the same artefact as earlier batches; `aevor-artwork despeckle` (ART-ORIG-012 (a)) is the first correction step.
- **Readable generated text**: chalkboards, notebooks, signs and captions (for example "Experimental Series IV", "THE LAKEFRONT SOCIAL CLUB", "PLANAR TOPOLOGY"). One notebook (INC-0211) gives Quiet Steel effects that contradict the magic catalog. Text has to be painted out.
- **Cast drift.** Jack usually reads 30 to 40 rather than 24; under OR-15 that needs the owner's confirmation per image and is recorded as an observation, not a defect. Isabel, Isaiah or Lillian are often missing; extra unnamed figures (a blond man in spectacles, an unnamed Black woman, men in flat caps) and Clara Whitmore often take their places. Lillian is several times shown in a fitted qipao, which the bible warns against.
- **Off-brand imagery.** Glossy high-fantasy vistas with glow and purple palettes, two brass steampunk robots, a glowing spellbook, tentacle-like creatures, a horned goat-faced trader and a skull. The brand asks for restrained anomalies in a believable world.
- **Symbols.** Two logo concepts read as a hexagram in a circle (INC-0205) and the Deathly Hallows (INC-0194); a pendant carries a hexagram in runes (INC-0200); an Eye of Providence poster (INC-0226); stars in circles (INC-0228, INC-0231, INC-0253). None of the five logo concepts follows the chosen direction D; they are raster explorations only.
- **Sacred or cultural objects (ART-ORIG-016).** A calendar-stone-like disc shown with colonial expedition photos (INC-0174), Egyptian-style reliefs (INC-0221), Celtic-like interlace (INC-0214), an Angkor-like stone face (INC-0242), and a headline about "Relics from Africa" (INC-0241).

## Strongest candidates

Quality 4 or better with no critical defect, best match first. These are the ones worth correcting.

| Image | Best task | Remediation | Major defects | Summary |
|---|---|---|---|---|
| AEV-ART-INC-0226 | AEV-ART-ACT-0004 (Criminal negotiation, Medium) | R1 | 1 | Atmospheric stakeout with Eleanor, a Jack-like man and a Black man in a flat cap watching a clandestine meeting; good period detail. Main issue: an Eye-of-Providence… |
| AEV-ART-INC-0166 | AEV-ART-ACT-0009 (Civilian protection, High) | R1 | 1 | One of the strongest images in the group: a coherent, dramatic Spatial Dissonance event (streets folding inward) with investigators actively protecting civilians.… |
| AEV-ART-INC-0157 | AEV-ART-ACT-0011 (Unfamiliar terrain expedition, High) | R5 | 1 | A lively expedition scene matching ACT-0011: the six central-cast candidates survey a colossal arch-and-waterfall otherworld with a transit, binoculars and a… |
| AEV-ART-INC-0169 | AEV-ART-ACT-0013 (Hidden civilization discovery, Medium) | R1 | 0 | A well-composed expedition vista: the party shelters under a ruined arch and looks out at an impossible arcaded city with structures hanging upside down from the sky.… |
| AEV-ART-INC-0192 | AEV-ART-ACT-0013 (Hidden civilization discovery, Medium) | R2 | 0 | Polished six-person expedition vista of a hidden cliffside citadel. Faces and hands are clean (five fingers where visible). Likely cast: Hale, Isaiah (goatee, no… |
| AEV-ART-INC-0179 | AEV-ART-ACT-0015 (Victory celebration, High) | R4 | 0 | Polished, warm celebration scene with natural expressions and clean anatomy, no text. It fits ACT-0015 Victory celebration well. Character mapping is weak: a Hale-like… |
| AEV-ART-INC-0238 | AEV-ART-CHR-0016 (Clara Whitmore: facial portrait, Medium) | R6 | 0 | A well-rendered portrait of a smiling woman aviator in leather helmet, goggles, jacket and silk scarf before a radial-engined biplane. It is the best Clara Whitmore… |
| AEV-ART-INC-0186 | AEV-ART-COS-0001 (Spatial impossibility interior, Medium) | R2 | 0 | One of the stronger Spatial Dissonance images: a credible, detailed room rotated impossibly beyond an iron arch, watched by investigators while a Hale-like scholar… |
| AEV-ART-INC-0193 | AEV-ART-COS-0001 (Spatial impossibility interior, Medium) | R5 | 0 | Strong, on-brand Spatial Dissonance interior: an Isabel-like woman on a hotel staircase looks up at stairways running at impossible orientations. Hands correct (five… |
| AEV-ART-INC-0199 | AEV-ART-COS-0001 (Spatial impossibility interior, High) | R4 | 1 | Strong R-10-type image: Eleanor (burgundy cloche) and an Isaiah-like man crouch on a hotel lobby floor that reflects an inverted gothic city; guests remain unaware.… |
| AEV-ART-INC-0207 | AEV-ART-COS-0005 (Unfamiliar natural environment A, Medium) | R2 | 0 | Clean, attractive painterly landscape of travertine terraces and giant arches with no defects of note, no text and no clichés. It reads as an exaggerated Earth… |
| AEV-ART-INC-0198 | AEV-ART-COS-0007 (Extraplanar civilization A, Medium) | R5 | 0 | Original, restrained concept of a nonhuman tidal civilisation: lattice-bodied starfish beings on porous grown architecture beside sorted stores of minerals. No text, no… |
| AEV-ART-INC-0229 | AEV-ART-ECO-0005 (Animals, Medium) | R1 | 0 | Handsome expedition scene with an anatomically convincing okapi and Isabel- and Hale-like figures; correct hands. Issues: the camera looks post-1927, a speckle overlay,… |
| AEV-ART-INC-0153 | AEV-ART-ECO-0010 (Echoes, High) | R5 | 1 | A striking and on-brand temporal-echo image: a woman in a cloche leaves translucent after-images across a station concourse while a fedora-wearing man watches. It… |
| AEV-ART-INC-0156 | AEV-ART-ENV-0002 (Chicago street night, High) | R1 | 1 | A rich, well-rendered 1927 street corner under the L at dusk, with a probable Eleanor (burgundy cloche) and Jack watching from a doorway. It fits ENV-0002 Chicago… |
| AEV-ART-INC-0221 | AEV-ART-ENV-0013 (Passenger train, Medium) | R1 | 1 | Strong ensemble investigation in a train lounge car with correct hands (pointing hand, magnifier hands, chin hands all five-fingered). Main issues: an Egyptian-style… |
| AEV-ART-INC-0180 | AEV-ART-FU-0026 (Reference sheet: generic vehicle types, High) | R6 | 0 | A clean, useful vehicle type sheet that matches FU-0026 almost item for item (low-priced old/new cars, sedans, taxicab, light truck, horse wagon, plus streetcar, L,… |
| AEV-ART-INC-0239 | AEV-ART-FU-0028 (Reference sheet: dress silhouettes, High) | R2 | 0 | A clean, unlettered 1920s dress-silhouette reference sheet of eleven figures (men's business, work, winter and rain dress; women's house dress, day frock, cloche… |
| AEV-ART-INC-0182 | AEV-ART-FU-0029 (Reference sheet: households by class, High) | R6 | 0 | Strong match for FU-0029: a clear 2x2 class comparison (working-class kitchen, front room, bungalow, wealthy parlour) with convincing period furniture and no readable… |
| AEV-ART-INC-0162 | AEV-ART-FU-0030 (Reference sheet: paper trail and credentials, High) | R1 | 0 | A clean, useful flat-lay reference sheet for FU-0030 (paper trail and credentials): police wallet and badges, telegram blank, ledgers, tags, prescription pad,… |
| AEV-ART-INC-0248 | AEV-ART-FU-0031 (Reference sheet: seance and debunking props, High) | R1 | 0 | A clean, item-complete match for FU-0031 (seance and debunking props): cabinet, trumpet, slates, unlettered talking board, crystal and an investigator's control kit,… |
| AEV-ART-INC-0240 | AEV-ART-FU-0032 (Reference sheet: protective gear as actually worn, High) | R6 | 0 | A four-panel reference showing protective gear as actually worn: a factory worker with goggles on his forehead, a woman with a respirator at her neck, masked… |
| AEV-ART-INC-0151 | AEV-ART-MAG-0002 (Copper Window operation, High) | R2 | 1 | The strongest image in this group: all six central characters appear once, each doing something characteristic, gathered around a copper-framed apparatus showing a… |
| AEV-ART-INC-0175 | AEV-ART-MAG-0005 (Hidden Seam result, Medium) | R1 | 0 | A strong on-premise image: Isabel crouches and lays her hand on a seam in a brick wall that opens onto a lamplit arcade and staircase far too large to fit, while… |
| AEV-ART-INC-0190 | AEV-ART-MAG-0005 (Hidden Seam result, Medium) | R1 | 0 | One of the best in this group: Eleanor-like and Isabel-like investigators measure a fine seam of light in a brick wall with a brass optical instrument and meter.… |
| AEV-ART-INC-0160 | AEV-ART-MAG-0009 (Object Provenance result, High) | R5 | 1 | A quiet, on-brand provenance image (MAG-0009): Hale holds a cracked medallion while a glass dome reflects it whole, as Jack looks on. It is a good use of divergent… |
| AEV-ART-INC-0246 | AEV-ART-MAG-0014 (Controlled experiment setup, High) | R1 | 2 | Probable Eleanor and Lillian run twin bell-jar crystal experiments labelled 'Control' and 'Experimental' in a sunlit 1920s laboratory, with a chalkboard listing… |
| AEV-ART-INC-0227 | AEV-ART-MAG-0017 (Research notebook, Medium) | R1 | 1 | Attractive planar-research still life with a floating-city map. It carries five readable invented book titles, a later atom emblem and a modern-looking skyline photo.… |
| AEV-ART-INC-0228 | AEV-ART-MAG-0017 (Research notebook, High) | R2 | 2 | Excellent-looking research notebook for MAG-0017, but fully covered in readable generated text that invents rules-like claims, plus a star-in-circle diagram. Text must… |
| AEV-ART-INC-0159 | AEV-ART-MAG-0018 (Failed experiment consequences, High) | R2 | 1 | A well-staged failed-experiment aftermath (MAG-0018): Eleanor rewires the apparatus, Lillian tends a bleeding Hale and Isabel notices a corridor buckling out of true.… |
| AEV-ART-INC-0219 | none | R2 | 0 | Striking, well-made portrait of a self-assured Black woman on a 1920s railway platform with no anatomy or text issues. She matches no central-six profile (possible… |

## Owner questions

These are also in `owner-review-queue.md` (OR-16 to OR-19).

1. **OR-16 Lineage.** How were these images made? If each came from a text-only prompt in a new conversation with no reference images, they can be approved after correction. If not, or if unknown, they stay design studies (ART-ORIG-013).
2. **OR-17 Jack's age.** In most of this batch Jack looks 30 to 40. Is that temporal displacement (OR-15) in any of these scenes, or should the scenes be corrected to 24?
3. **OR-18 New faces.** A strong portrait of a Black woman in a travelling coat (INC-0219), and an unnamed Black woman who recurs in INC-0168 and INC-0172, match no recurring character. Is one of them the Protector (RC-10), a new character, or a background figure?
4. **OR-19 Out-of-scope subjects.** The batch has generic fantasy cities, brass robots and ordinary animals (a wolf, deer, an okapi). Keep them as design studies, or reject them as off-brand?

## All images

| Image | Original filename | Subject | Best task | Quality | Remediation | Critical / Major |
|---|---|---|---|---|---|---|
| AEV-ART-INC-0150 | `018C2BED-0D5F-46C6-B8CD-383CA897773D.webp` | Six investigators clustered over a stone altar-table in classical ruins at dusk,… | AEV-ART-ACT-0013 (Hidden civilization discovery, Medium) | 3 | R3 | 0 / 2 |
| AEV-ART-INC-0151 | `020A0191-C009-434A-99C1-0B3114C18D4D.webp` | Six investigators around a copper-framed viewing apparatus whose glass shows an… | AEV-ART-MAG-0002 (Copper Window operation, High) | 4 | R2 | 0 / 1 |
| AEV-ART-INC-0152 | `038976E9-368F-4DB3-B8F5-BC460438902A.webp` | Six-person ensemble posed in a line on the front steps of a brownstone townhouse in… | AEV-ART-BRAND-0007 (Character ensemble, Medium) | 3 | R3 | 0 / 3 |
| AEV-ART-INC-0153 | `03AC07A0-82EE-4A75-9968-79334A4B9BD1.webp` | A man in a fedora, seen from behind, watches a woman in a cloche leave a trail of… | AEV-ART-ECO-0010 (Echoes, High) | 4 | R5 | 0 / 1 |
| AEV-ART-INC-0154 | `08C60940-F2C8-4E97-BCDD-1FF535C9DA25.webp` | Six investigators stride toward camera along a rain-soaked night street lit by theatre… | none | 3 | R3 | 1 / 2 |
| AEV-ART-INC-0155 | `09A9C1F2-153E-448B-AC7E-8BA78BDCA004.webp` | Seven investigators on a riverside promenade at dusk look up at an inverted city hanging… | AEV-ART-COS-0004 (Overlapping realities landscape, High) | 3 | R2 | 1 / 3 |
| AEV-ART-INC-0156 | `0BBB56AD-A7BB-4394-94EA-8E82839601C4.png` | Rainy dusk street corner with elevated railway, streetcar and brick buildings, watched… | AEV-ART-ENV-0002 (Chicago street night, High) | 4 | R1 | 0 / 1 |
| AEV-ART-INC-0157 | `0EBCFE6B-2472-4E56-B07A-54A22EA0EE28.webp` | Six investigators on a rocky overlook survey an impossible landscape of giant stone… | AEV-ART-ACT-0011 (Unfamiliar terrain expedition, High) | 4 | R5 | 0 / 1 |
| AEV-ART-INC-0158 | `0F75FF78-EB30-4A9E-BCCF-C4FDDB45356D.webp` | Six investigators on a Lake Michigan beach gaze at an alien forest of giant… | AEV-ART-COS-0004 (Overlapping realities landscape, Medium) | 3 | R3 | 1 / 2 |
| AEV-ART-INC-0159 | `129B3CA5-2C10-4466-8513-AD07D8AB4C2D.webp` | Aftermath of a failed experiment in a university laboratory: shattered glassware, an… | AEV-ART-MAG-0018 (Failed experiment consequences, High) | 4 | R2 | 0 / 1 |
| AEV-ART-INC-0160 | `12D807FE-73D0-48B3-9533-408AE20EA2B9.webp` | Professor Hale and a young investigator examine a cracked silver medallion whose… | AEV-ART-MAG-0009 (Object Provenance result, High) | 4 | R5 | 0 / 1 |
| AEV-ART-INC-0161 | `14AAD3E6-9D46-414D-9245-D6C978AD9022.webp` | Uninhabited extraplanar landscape of colossal stone arches, rock spires, floating… | AEV-ART-COS-0005 (Unfamiliar natural environment A, Medium) | 3 | R2 | 0 / 2 |
| AEV-ART-INC-0162 | `155955DA-41BC-4F17-A1F1-BF0E854BE8EA.webp` | Flat-lay reference sheet of period paper trail and credentials on a wooden desk | AEV-ART-FU-0030 (Reference sheet: paper trail and credentials, High) | 4 | R1 | 0 / 0 |
| AEV-ART-INC-0163 | `16263874-E268-47F8-A363-AACA464CCF86.webp` | Seven investigators gathered around a map in a luxurious railway parlour car at night,… | AEV-ART-ENV-0013 (Passenger train, Medium) | 3 | R3 | 0 / 2 |
| AEV-ART-INC-0164 | `16BEA523-2F5A-463E-9977-B58633D815F2.webp` | Older bearded scholar leaning in to examine a large ornate brass armillary/orrery-like… | AEV-ART-EQ-0012 (Magical research apparatus, Medium) | 3 | R2 | 0 / 1 |
| AEV-ART-INC-0165 | `19D03ED6-23DE-492F-89C2-1C292B63F550.webp` | Seven 1920s investigators standing in a line-up pose on wet autumn pavement in front of… | AEV-ART-BRAND-0007 (Character ensemble, Medium) | 3 | R3 | 0 / 1 |
| AEV-ART-INC-0166 | `1FC93393-EBA1-46E0-B88A-6CDA27F10FE5.webp` | Panicked crowd and investigators fleeing down a rainy 1920s street as the surrounding… | AEV-ART-ACT-0009 (Civilian protection, High) | 4 | R1 | 0 / 1 |
| AEV-ART-INC-0167 | `24AD25DF-32F5-44EF-A80E-6C2043A07673.webp` | Ornate leather grimoire with metal clasps, glowing vortex on its cover and light leaking… | none | 2 | R3 | 1 / 0 |
| AEV-ART-INC-0168 | `29398C6A-D23B-483E-945A-0A4DD3CD8B8D.webp` | 1920s expedition party on a rocky outcrop looking out at a vast gleaming fantasy city of… | AEV-ART-ACT-0013 (Hidden civilization discovery, High) | 3 | R3 | 0 / 1 |
| AEV-ART-INC-0169 | `2E0DE89F-0082-4AA0-A40D-E408CDFC45AA.webp` | Seven-person 1920s expedition sheltering under a ruined arch, gazing at a vast ruined… | AEV-ART-ACT-0013 (Hidden civilization discovery, Medium) | 4 | R1 | 0 / 0 |
| AEV-ART-INC-0170 | `2E954813-4667-47B3-B0C9-E6E4CEC3B967.webp` | A man and a woman in a 1920s railway engine shed whose open side gives directly onto an… | AEV-ART-ACT-0012 (Dangerous boundary crossing, Medium) | 3 | R2 | 0 / 0 |
| AEV-ART-INC-0171 | `2E994FFF-E93B-4BC2-A191-EDCD9BAEE4F1.webp` | Alien shoreline of coral-like growths and stone spires beneath enormous floating lenses… | AEV-ART-COS-0011 (Extraordinary natural phenomenon, Medium) | 2 | R3 | 0 / 1 |
| AEV-ART-INC-0172 | `303B83A7-4088-4847-A981-F76BD71FE86A.webp` | Five investigators around a club table studying a city map and photographs while a jazz… | AEV-ART-ENV-0005 (Jazz club, Medium) | 3 | R1 | 0 / 1 |
| AEV-ART-INC-0173 | `30BB3045-842A-433D-BA8E-77A6FF3971B0.webp` | Flat-lay of 1920s investigator equipment on a rough wooden table | AEV-ART-EQ-0002 (Investigator equipment, High) | 3 | R1 | 0 / 1 |
| AEV-ART-INC-0174 | `330F6508-8B62-4F26-BCB8-DA4943D4C14A.webp` | Broken bronze disc in five fragments, carved with figurative reliefs and glyph bands, on… | AEV-ART-EQ-0011 (Unidentified historical artifact, Medium) | 2 | R3 | 1 / 0 |
| AEV-ART-INC-0175 | `3608F617-3A72-4FD8-BCC7-B28F0870DD3B.webp` | Two women in a workshop discover a shimmering seam in a brick wall through which a… | AEV-ART-MAG-0005 (Hidden Seam result, Medium) | 4 | R1 | 0 / 0 |
| AEV-ART-INC-0176 | `3627BF4E-0716-4CC7-A2A1-1DEDC50ABD91.webp` | 1920s Chicago street with elevated railway, where the city beyond curls upward into a… | AEV-ART-COS-0002 (Spatial impossibility exterior, High) | 4 | R1 | 1 / 0 |
| AEV-ART-INC-0177 | `3741B936-4CA7-477B-B2A2-44B2AE7E5E6B.webp` | Six investigators gathered at a library table over maps and books around a glowing brass… | AEV-ART-BRAND-0007 (Character ensemble, Medium) | 3 | R2 | 0 / 1 |
| AEV-ART-INC-0178 | `393102AF-A79D-4697-A272-CC577C7A8D6E.webp` | Young dark-haired man holding his hands over a small quartz crystal on an engraved brass… | AEV-ART-MAG-0016 (Apprenticeship, Medium) | 3 | R2 | 0 / 1 |
| AEV-ART-INC-0179 | `3932CB4F-F8A4-449F-A4BB-E000032968AB.webp` | Five well-dressed people laughing and toasting at a candlelit restaurant table | AEV-ART-ACT-0015 (Victory celebration, High) | 4 | R4 | 0 / 0 |
| AEV-ART-INC-0180 | `3A47F91A-D982-42F8-BE19-3AA2BD6A9207.webp` | Reference sheet of 1920s vehicle types on a parchment background | AEV-ART-FU-0026 (Reference sheet: generic vehicle types, High) | 4 | R6 | 0 / 0 |
| AEV-ART-INC-0181 | `3AE7F1B2-05F2-4236-A75F-19D430879CC3.webp` | Group line-up of six investigators standing in the rain on a Chicago street at night,… | none | 3 | R3 | 1 / 2 |
| AEV-ART-INC-0182 | `3D4F2963-8840-4698-B345-303A0294ADC9.webp` | Four-panel reference sheet of 1920s domestic interiors by class | AEV-ART-FU-0029 (Reference sheet: households by class, High) | 4 | R6 | 0 / 0 |
| AEV-ART-INC-0183 | `3D918D52-4E1D-4ED5-800F-EB6C33AC81E3.webp` | Black explorer in a fedora crouching opposite a robed reptilian extraplanar being, both… | AEV-ART-ECO-0002 (Extraplanar beings, Medium) | 3 | R2 | 0 / 0 |
| AEV-ART-INC-0184 | `41C7511C-1E43-4316-9E83-54F69BA49168.webp` | Impossible landscape of broken stone arches and aqueduct fragments floating in the sky… | AEV-ART-COS-0005 (Unfamiliar natural environment A, Medium) | 3 | R3 | 0 / 1 |
| AEV-ART-INC-0185 | `46AE8484-833C-45B0-8555-BD68FFDD2A4C.webp` | Rainy night Chicago street under the L with a lit vertical 'CHICAGO' theatre sign and… | AEV-ART-ENV-0002 (Chicago street night, High) | 3 | R1 | 1 / 1 |
| AEV-ART-INC-0186 | `48280A96-4A6A-4CA6-A54A-A7676A5EB79D.webp` | Investigators at a riveted iron arch look into an impossible room whose floor, walls and… | AEV-ART-COS-0001 (Spatial impossibility interior, Medium) | 4 | R2 | 0 / 0 |
| AEV-ART-INC-0187 | `4AE96E50-254D-4ACF-B538-AFF5DCE382EB.webp` | Young man in a fedora, a curly-haired woman in a burgundy coat and a stout cigar-smoking… | none | 3 | R1 | 1 / 0 |
| AEV-ART-INC-0188 | `4E285EE8-3EB1-4A45-84A7-511B8E3E236E.webp` | Ancient tree whose canopy shows all four seasons at once: spring blossom, summer leaf,… | AEV-ART-COS-0009 (Temporal relationships, Medium) | 3 | R2 | 0 / 0 |
| AEV-ART-INC-0189 | `5622E68A-E937-414F-B809-F089953ADE13.webp` | Vast cavern city with glowing domed buildings, arched bridges, waterfalls and a… | AEV-ART-COS-0007 (Extraplanar civilization A, Medium) | 2 | R3 | 0 / 1 |
| AEV-ART-INC-0190 | `574127D4-F5F3-484E-87C2-B1C84EBCBAA0.webp` | Two women at a laboratory bench: a red-haired woman adjusts a brass optical instrument… | AEV-ART-MAG-0005 (Hidden Seam result, Medium) | 4 | R1 | 0 / 0 |
| AEV-ART-INC-0191 | `59549ABE-5DBE-495C-895E-BA9DB323DB31.webp` | Humanoid riveted-metal construct with a sculpted face holding up a pocket watch on a chain | AEV-ART-ECO-0012 (Constructs, Medium) | 3 | R3 | 0 / 1 |
| AEV-ART-INC-0192 | `59C99943-D783-4E7C-A6B4-8B505175068B.webp` | Six expedition members sheltering under a rock overhang gaze at a vast cliffside stone… | AEV-ART-ACT-0013 (Hidden civilization discovery, Medium) | 4 | R2 | 0 / 0 |
| AEV-ART-INC-0193 | `5B72B8D0-4305-492F-894A-3220B008DE1D.webp` | A curly-haired woman on a grand marble hotel staircase looks up at impossible… | AEV-ART-COS-0001 (Spatial impossibility interior, Medium) | 4 | R5 | 0 / 0 |
| AEV-ART-INC-0194 | `5C57FDFE-CF00-4EA4-B821-D36F09DE117E.webp` | Logo concept: an impossible-triangle letter A in textured bronze inside a ringed… | AEV-ART-BRAND-0001 (Impossible geometry logo, Medium) | 3 | R4 | 0 / 2 |
| AEV-ART-INC-0195 | `60D6F528-38FC-4DB3-B4B8-8F106A630D02.webp` | Six investigators crowd around a laboratory press as a red-haired woman adjusts it and a… | AEV-ART-BRAND-0007 (Character ensemble, Medium) | 3 | R5 | 0 / 1 |
| AEV-ART-INC-0196 | `638CB42E-FE97-44E5-A17C-37FF813E962D.webp` | Three explorers on a rocky ledge overlook an otherworldly landscape split by a glowing… | AEV-ART-ACT-0012 (Dangerous boundary crossing, Medium) | 2 | R3 | 0 / 3 |
| AEV-ART-INC-0197 | `64978D41-E0BE-4156-AE92-0336EB648C19.webp` | Unpeopled extraplanar landscape of enormous natural stone arches and floating inverted… | AEV-ART-COS-0005 (Unfamiliar natural environment A, Medium) | 3 | R3 | 0 / 0 |
| AEV-ART-INC-0198 | `6C1AE6CC-5F90-4A6B-A6B6-EE27C8672552.webp` | Alien shoreline settlement of porous bone/coral-like structures tended by large… | AEV-ART-COS-0007 (Extraplanar civilization A, Medium) | 4 | R5 | 0 / 0 |
| AEV-ART-INC-0199 | `6E9F284D-3E80-4885-A0BA-D5CB128B3DF3.webp` | A woman in a burgundy cloche and a Black man crouch on a hotel lobby's polished floor… | AEV-ART-COS-0001 (Spatial impossibility interior, High) | 4 | R4 | 0 / 1 |
| AEV-ART-INC-0200 | `6EB7F449-3236-4664-B8C4-F6DA7D573301.webp` | Four-panel presentation board with typeset captions for ECO-0009 Ghosts, ECO-0010… | AEV-ART-ECO-0009 (Ghosts, Medium) | 2 | R3 | 1 / 3 |
| AEV-ART-INC-0201 | `70DC8327-08C5-44E4-A346-FC603C41FF96.webp` | Still life: worn leather journal embossed with an impossible-triangle emblem in a ring… | AEV-ART-MAG-0017 (Research notebook, Medium) | 3 | R1 | 1 / 1 |
| AEV-ART-INC-0202 | `71A39ECD-605D-4D80-B9FF-5F34B08A276D.webp` | Unpeopled landscape where iridescent translucent membranes split the view into… | AEV-ART-COS-0004 (Overlapping realities landscape, High) | 3 | R2 | 0 / 0 |
| AEV-ART-INC-0203 | `71C286C1-8884-46BE-B56C-754478BEA63F.webp` | Mud-stained expedition party returns to a research institute hall, greeted with… | AEV-ART-ACT-0014 (Expedition return, High) | 3 | R3 | 0 / 2 |
| AEV-ART-INC-0204 | `752FD360-3EA1-40C4-9490-2FD7E975CF21.webp` | Bioluminescent extraplanar city of mushroom-like tiered platforms inhabited by… | AEV-ART-ECO-0002 (Extraplanar beings, Medium) | 2 | R3 | 0 / 2 |
| AEV-ART-INC-0205 | `7620762B-0452-4244-A90D-ABEF969A2B38.webp` | Logo concept: bronze letter A interlocked with an inverted V/triangle and flanking serif… | none | 2 | R3 | 1 / 1 |
| AEV-ART-INC-0206 | `76B1D7F4-4F2C-4D3E-AFAA-1355F171704A.webp` | Lake Michigan beach with a period-smoky Chicago skyline on the left and an impossible… | AEV-ART-COS-0004 (Overlapping realities landscape, Medium) | 2 | R3 | 1 / 2 |
| AEV-ART-INC-0207 | `77BBE2E8-9686-42C1-A6D0-11C366D7F831.webp` | Vast canyon of stepped travertine terraces and reflective pools beneath colossal natural… | AEV-ART-COS-0005 (Unfamiliar natural environment A, Medium) | 4 | R2 | 0 / 0 |
| AEV-ART-INC-0208 | `816A7C60-620B-43E9-B01C-E87525C59659.webp` | Reference sheet of six pieces of 1920s street furniture on a parchment background | AEV-ART-FU-0027 (Reference sheet: street furniture and public communication, High) | 3 | R1 | 0 / 0 |
| AEV-ART-INC-0209 | `821949C1-BB86-4198-A228-CBA969D85A14.webp` | Emaciated, wet, hybrid creature (hairless mammal-like head, bat-wing/fin spines, long… | AEV-ART-ECO-0007 (Aberrations, Medium) | 3 | R2 | 0 / 0 |
| AEV-ART-INC-0210 | `8332C411-73D9-4FCC-ACF3-67D131E2520A.webp` | Six expedition members plan around a map table under a canvas tent at dusk in a desert… | AEV-ART-ACT-0011 (Unfamiliar terrain expedition, Medium) | 3 | R2 | 0 / 0 |
| AEV-ART-INC-0211 | `8409EC81-8FC8-4139-9690-7BED49369423.webp` | Freckled red-haired young woman scrutinises a small steel bar in a cluttered 1920s… | AEV-ART-MAG-0007 (Quiet Steel result, High) | 3 | R1 | 0 / 1 |
| AEV-ART-INC-0212 | `84390C0F-CB54-426B-9935-B830B2D50A8C.webp` | A woman at a desk in a rainy-night study converses with a translucent glowing ghost of a… | AEV-ART-ECO-0009 (Ghosts, High) | 3 | R2 | 0 / 0 |
| AEV-ART-INC-0213 | `847123C8-67BF-4BC2-8C36-5022861023D1.webp` | Six expedition members on a rocky lookout gaze over an impossible landscape of giant… | AEV-ART-COS-0012 (Beyond reality expedition, Medium) | 2 | R5 | 0 / 1 |
| AEV-ART-INC-0214 | `8AF52BB7-B3DE-40A9-83A6-FB28FDF42DEE.webp` | Bearded scholar contemplates an ornate verdigris-bronze claw-like mechanical artifact on… | AEV-ART-EQ-0011 (Unidentified historical artifact, Medium) | 3 | R2 | 0 / 1 |
| AEV-ART-INC-0215 | `9017A5B6-5AAD-481C-9E4E-9265C0405EAB.webp` | Busy rainy daytime Chicago street with a "CHICAGO" vertical theatre sign, an elevated… | AEV-ART-ENV-0001 (Chicago street daylight, High) | 3 | R1 | 1 / 1 |
| AEV-ART-INC-0216 | `91C309F0-19A8-4DF6-A5D2-2156CB472149.webp` | Eight investigators walk abreast down a rain-wet Chicago street at night beneath the L… | AEV-ART-BRAND-0005 (Mystery hero, Medium) | 2 | R3 | 1 / 1 |
| AEV-ART-INC-0217 | `926183ED-1891-45EA-88BB-F0CB9540014C.webp` | Colossal scaled, ribbed organism-like landform curling over a valley like a frozen wave,… | AEV-ART-ECO-0001 (Primordials, Medium) | 3 | R5 | 0 / 0 |
| AEV-ART-INC-0218 | `948EDB23-2190-42E6-BEF8-948E49799343.webp` | Rainy night street under the L: a lantern-lit newsstand with a "Chicago Daily News"… | AEV-ART-ENV-0002 (Chicago street night, High) | 3 | R1 | 2 / 0 |
| AEV-ART-INC-0219 | `95129936-E3EC-4C4F-837E-04059D062551.webp` | Head-and-chest portrait of a confident Black woman in a dark wool coat with leather… | none | 4 | R2 | 0 / 0 |
| AEV-ART-INC-0220 | `9B4A157A-47F7-4856-8B1A-15665ACBBDF0.webp` | Woman scientist leaning over a laboratory desk with an open notebook, beside a glowing… | AEV-ART-ENV-0009 (Research laboratory, Medium) | 3 | R2 | 1 / 1 |
| AEV-ART-INC-0221 | `9EB9E78B-9D4D-4224-A12E-D375B237F7E0.webp` | Six investigators around a table in a luxury railway lounge car examining maps and an… | AEV-ART-ENV-0013 (Passenger train, Medium) | 4 | R1 | 0 / 1 |
| AEV-ART-INC-0222 | `A104535E-ED0A-4665-9D88-26978DD2322C.webp` | Six investigators standing in a line on a rainy night street, looking up | AEV-ART-BRAND-0007 (Character ensemble, Medium) | 3 | R2 | 1 / 1 |
| AEV-ART-INC-0223 | `A7E1FF01-ABF8-4B14-8BFA-879C61FB51A6.webp` | A private investigator smoking in a leather chair behind a desk in his office | none | 3 | R3 | 0 / 2 |
| AEV-ART-INC-0224 | `A86AA48E-B7FC-4289-85D6-9976374E4D2F.webp` | Investigators crouch at the edge of a polished hotel-lobby floor whose reflection shows… | AEV-ART-COS-0001 (Spatial impossibility interior, High) | 4 | R2 | 1 / 1 |
| AEV-ART-INC-0225 | `A9C3DE00-C270-4308-8777-EE4EF6BB5F7A.webp` | Alien desert landscape with towering iridescent crystal spires, natural crystal arches… | AEV-ART-COS-0005 (Unfamiliar natural environment A, Medium) | 3 | R3 | 0 / 1 |
| AEV-ART-INC-0226 | `B76199FE-6290-4988-8E31-072390BA5D98.webp` | Three investigators press against a brick wall in a rainy alley, watching a group of men… | AEV-ART-ACT-0004 (Criminal negotiation, Medium) | 4 | R1 | 0 / 1 |
| AEV-ART-INC-0227 | `B8567F2E-01D1-418E-83BE-2355BE4D99AA.webp` | Desk still life: a map of floating island-cities connected by orbital paths, surrounded… | AEV-ART-MAG-0017 (Research notebook, Medium) | 4 | R1 | 0 / 1 |
| AEV-ART-INC-0228 | `BB52EB24-D4B3-40B1-838D-1275063F3014.webp` | Open laboratory notebook with handwritten experiment notes, crystal diagrams and a… | AEV-ART-MAG-0017 (Research notebook, High) | 4 | R2 | 0 / 2 |
| AEV-ART-INC-0229 | `BEF4D5BA-3E89-427E-B253-9571A61B998C.webp` | Expedition party in a rainforest observes and photographs an okapi near a waterfall | AEV-ART-ECO-0005 (Animals, Medium) | 4 | R1 | 0 / 0 |
| AEV-ART-INC-0230 | `C02437F3-8BDE-41A9-AED0-9FC9148ECBA5.webp` | North American woodland animals gathered by a forest stream | AEV-ART-ECO-0005 (Animals, Medium) | 3 | R3 | 0 / 1 |
| AEV-ART-INC-0231 | `C3470B0A-2BAD-4030-AC2E-971CC167FCB1.webp` | "AEVOR" gold wordmark over a night city vignette inside an astrolabe-like circle | none | 3 | R3 | 0 / 2 |
| AEV-ART-INC-0232 | `C905B6EA-9313-4FA4-B15A-8A59CA9AED56.webp` | Physician examines a young man's clouded eye with a penlight while violet glowing veins… | AEV-ART-ECO-0004 (Altered humanity, Medium) | 4 | R1 | 1 / 0 |
| AEV-ART-INC-0233 | `CC45AD13-1B1B-4AD0-A0D8-4B437AAE794F.webp` | Busy downtown street in daylight with investigators under an elevated train and a… | AEV-ART-ENV-0001 (Chicago street daylight, Medium) | 4 | R1 | 1 / 1 |
| AEV-ART-INC-0234 | `CD321BA7-8494-40AB-BFEB-6D3AA81BCD86.webp` | Split landscape: an alpine lake with waterfalls and conifers on the left meets a… | AEV-ART-COS-0004 (Overlapping realities landscape, Medium) | 2 | R3 | 0 / 1 |
| AEV-ART-INC-0235 | `CFE20100-EC43-4590-A163-A2FB8822C374.webp` | Ruined classical/Gothic stone archway and stair leading toward floating rock islands… | none | 2 | R3 | 0 / 1 |
| AEV-ART-INC-0236 | `D089114B-2273-4E33-A677-4DD5573094B8.webp` | Four investigators in 1920s coats looking up, framed low-angle against a stormy night… | AEV-ART-BRAND-0005 (Mystery hero, Medium) | 3 | R2 | 0 / 2 |
| AEV-ART-INC-0237 | `D127BEFC-A06E-4A34-BD87-1306DE9ECE62.webp` | 'Return Beacon Mark II' apparatus in an open leather suitcase: large copper coil… | AEV-ART-EQ-0010 (Return Beacon apparatus, High) | 3 | R1 | 0 / 2 |
| AEV-ART-INC-0238 | `D3D402DF-57EA-44E7-B423-12A68110B71C.webp` | Portrait of a woman aviator in leather flying helmet with goggles pushed up, ivory silk… | AEV-ART-CHR-0016 (Clara Whitmore: facial portrait, Medium) | 4 | R6 | 0 / 0 |
| AEV-ART-INC-0239 | `D6F81C92-D5FC-4458-AFF9-E438EC0D59C4.webp` | Period dress reference sheet: eleven full-length 1920s figures in two rows on a… | AEV-ART-FU-0028 (Reference sheet: dress silhouettes, High) | 4 | R2 | 0 / 0 |
| AEV-ART-INC-0240 | `D84C1476-9EA5-4E5A-97CA-0FD5B91C52CB.webp` | Four-panel protective gear reference: factory worker with goggles on forehead; woman… | AEV-ART-FU-0032 (Reference sheet: protective gear as actually worn, High) | 4 | R6 | 0 / 0 |
| AEV-ART-INC-0241 | `E03FC458-DEEF-4AAA-883E-FAF6982B3CCF.webp` | Pallid man with grey skin and blue-black vein tracery on face, neck and hands, reclining… | AEV-ART-ECO-0008 (Undead, Medium) | 4 | R1 | 1 / 2 |
| AEV-ART-INC-0242 | `E2375099-A7A2-478E-B7C4-3B1EE28FABE0.webp` | East Asian woman in a dark gold-patterned qipao leaning on a desk in a 1920s office… | AEV-ART-COS-0003 (Overlapping realities interior, High) | 3 | R2 | 0 / 1 |
| AEV-ART-INC-0243 | `E30DD559-B606-4475-A8C4-9D32148BB059.webp` | Extraplanar market city: humanoid aliens with crested heads in robes trade glowing… | AEV-ART-COS-0007 (Extraplanar civilization A, Medium) | 2 | R3 | 0 / 1 |
| AEV-ART-INC-0244 | `E45E0AFE-A40D-41F5-927E-3D033531043D.webp` | Constructed landscape: terraced hexagonal basins of water and fields cascading in… | AEV-ART-COS-0010 (Constructed plane, High) | 3 | R5 | 0 / 0 |
| AEV-ART-INC-0245 | `E5E9B0AC-6D14-4B10-8BC3-338444F38EEE.webp` | Six investigators around a table covered with a city map strung with red thread and… | AEV-ART-BRAND-0007 (Character ensemble, Medium) | 4 | R1 | 1 / 0 |
| AEV-ART-INC-0246 | `E65A94F1-DFAC-486C-A8DD-9D0B435AD609.webp` | Two women run a controlled experiment: twin bell-jar apparatuses with quartz crystals… | AEV-ART-MAG-0014 (Controlled experiment setup, High) | 4 | R1 | 0 / 2 |
| AEV-ART-INC-0247 | `EA6F190D-0F21-4767-B353-6297216E9EBD.webp` | Raster logo concept: interlocking 'A' and 'V' letterforms in flat tan/gold on black,… | AEV-ART-BRAND-0003 (Architectural monogram, Medium) | 2 | R4 | 0 / 1 |
| AEV-ART-INC-0248 | `EBBEEFAF-E09B-4531-BDDA-CAC06E82521B.webp` | Reference sheet of seance and debunking props on parchment ground | AEV-ART-FU-0031 (Reference sheet: seance and debunking props, High) | 4 | R1 | 0 / 0 |
| AEV-ART-INC-0249 | `EC865D48-349C-489B-9CEA-FE47AFE98651.webp` | Two women conduct a controlled crystal experiment with twin bell jars | AEV-ART-MAG-0014 (Controlled experiment setup, Medium) | 3 | R2 | 0 / 2 |
| AEV-ART-INC-0250 | `EF8F2260-EC55-4C5A-A6A7-2C79602F99CF.webp` | Bioluminescent extraplanar city of organic tree-arch terraces with alien inhabitants | AEV-ART-COS-0007 (Extraplanar civilization A, Medium) | 2 | R3 | 0 / 2 |
| AEV-ART-INC-0251 | `F0BD0FF5-3E81-45A1-80C6-01E23B656928.webp` | Six investigators gaze through a large copper-framed window onto an impossible city | AEV-ART-MAG-0003 (Copper Window result, Medium) | 3 | R2 | 0 / 0 |
| AEV-ART-INC-0252 | `F0D2E587-52D5-4AFD-B3B5-769CCB8C499C.webp` | Eleanor-like engineer operates a portable valve receiver on an alien ridge while two men… | AEV-ART-COS-0012 (Beyond reality expedition, Medium) | 3 | R5 | 0 / 0 |
| AEV-ART-INC-0253 | `F560E269-FC2F-46FB-93CC-4FA97C9C51B3.webp` | AEVOR wordmark concept in hammered bronze on black | none | 3 | R3 | 0 / 1 |
| AEV-ART-INC-0254 | `F5C9AED2-482A-4182-9FC2-9F10F2590475.webp` | Grey wolf stalking over snowy mossy rocks beside a forest stream | AEV-ART-ECO-0005 (Animals, Medium) | 3 | R5 | 0 / 0 |
| AEV-ART-INC-0255 | `F8EE614F-886F-408C-B94A-61E4B98EEDCA.webp` | Valley of waterfalls beneath floating rock islands and airborne ribbons of river water | AEV-ART-COS-0011 (Extraordinary natural phenomenon, Medium) | 3 | R2 | 0 / 0 |
| AEV-ART-INC-0256 | `FAED6F8A-9B5A-4F2E-9F27-66CBD3C9410E.webp` | A ruined colonnade split by a shimmering seam into autumn (left) and winter (right),… | AEV-ART-COS-0009 (Temporal relationships, High) | 3 | R2 | 0 / 0 |
| AEV-ART-INC-0257 | `FDB7E417-0436-4FAD-8E1B-D8B4D89F4048.webp` | A brass-and-ivory humanoid construct examines a test tube in a laboratory while three… | AEV-ART-ECO-0012 (Constructs, Medium) | 3 | R3 | 0 / 1 |
| AEV-ART-INC-0258 | `FE75D608-BC3D-4A47-870B-E7A0AA916EDC.webp` | Extraplanar crystal market where robed alien beings trade glowing crystals | AEV-ART-COS-0008 (Extraplanar civilization B, Medium) | 2 | R3 | 0 / 2 |
| AEV-ART-INC-0259 | `FF0DC884-FFA6-4D9E-8298-A662FA2B6C1F.webp` | An expedition team belays a climber up a cliff beside a torrential waterfall, with a… | AEV-ART-ACT-0012 (Dangerous boundary crossing, Medium) | 3 | R2 | 0 / 1 |
| AEV-ART-INC-0260 | `FFFA5C31-4E57-4A47-9EC3-A03792FC00C6.webp` | In a factory hall, an engineer, a pianist and a draughtswoman study a glowing seam where… | AEV-ART-COS-0003 (Overlapping realities interior, Medium) | 3 | R2 | 0 / 0 |

## Copies

| Record | Original filename | Copy of |
|---|---|---|
| AEV-ART-INC-0156-DUP01 | `0BBB56AD-A7BB-4394-94EA-8E82839601C4 2.png` | AEV-ART-INC-0156 |
| AEV-ART-INC-0157-LC01 | `0EBCFE6B-2472-4E56-B07A-54A22EA0EE28 (1).webp` | AEV-ART-INC-0157 |
| AEV-ART-INC-0171-LC01 | `2E994FFF-E93B-4BC2-A191-EDCD9BAEE4F1 (1).webp` | AEV-ART-INC-0171 |
| AEV-ART-INC-0195-LC01 | `60D6F528-38FC-4DB3-B4B8-8F106A630D02 (1).webp` | AEV-ART-INC-0195 |
| AEV-ART-INC-0213-LC01 | `847123C8-67BF-4BC2-8C36-5022861023D1 (1).webp` | AEV-ART-INC-0213 |
| AEV-ART-INC-0225-LC01 | `A9C3DE00-C270-4308-8777-EE4EF6BB5F7A (1).webp` | AEV-ART-INC-0225 |
| AEV-ART-INC-0228-LC01 | `BB52EB24-D4B3-40B1-838D-1275063F3014 (1).webp` | AEV-ART-INC-0228 |
