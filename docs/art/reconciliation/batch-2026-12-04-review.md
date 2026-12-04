# Intake batch 2026-12-04: review

The owner committed 29 files on 2026-12-04 (commit c41e30a). There are 27 new images, AEV-ART-INC-0123 to 0149, kept byte for byte in `artwork/originals/`. Two lossy copies, AEV-ART-INC-0131-LC01 and AEV-ART-INC-0148-LC01, are in `artwork/derivatives/lossy/`. They are JPEG files that were uploaded with a .webp extension; they were renamed to .jpg with their bytes unchanged.

**Provenance.** The owner states that the images were generated from the text-only briefs in `docs/art/regeneration-briefs-2026-12-03.md`, in a fresh context with no reference images. The manifest records this as owner-attested lineage. The tool and generation identifiers were not recorded. Unlike the first intake batch, these images can be approved once reviewed and corrected. No image is approved yet.

**Method.** Three independent inspectors reviewed each image at full resolution, with zoomed crops of faces, hands, text and skylines. They checked each image against its brief's acceptance checks and the character bible. The coordinator spot-checked the key findings. Full findings are in `qa-register.json`: entries have `briefAcceptance` and `characterChecks` fields.

## Recommended attempt per brief

| Brief | Task | Recommended | Next step | Why |
|---|---|---|---|---|
| R-01 | AEV-ART-CHR-0001 | AEV-ART-INC-0145 | fix, then owner review | Only attempt. The cloche and composition work; her hair is copper ringlets, not the chestnut bob, so recolour and reshape it with a masked text-only edit (ART-ORIG-012 (b)). Remove the steampunk coil and shorten the skirt. |
| R-02 | AEV-ART-CHR-0006 | AEV-ART-INC-0147 | fix, then owner review | Reads as 24, unarmed, no text. Replace the 1930s-style camera and the spiral notepad. INC-0127 fails: a generated text panel says he is 27. |
| R-03 | AEV-ART-CHR-0011 | AEV-ART-INC-0131 | fix, then owner review | Cleanest image in the batch; meets every acceptance check. Minor: his spectacles and hat are close to Lillian's and Jack's marks. INC-0148 is a strong alternate, but it is a parchment collage with pseudo-signage. |
| R-04 | AEV-ART-FU-0007 | AEV-ART-INC-0141 | fix, then owner review | Swap hoops for drop earrings, add the pencil behind her ear, and replace the post-1927 skyline and 1930s camera. INC-0139 is a good extra portrait of her, but its window shows a Willis-style tower and must be fixed before any use. |
| R-05 | AEV-ART-FU-0008 | AEV-ART-INC-0124 | fix, then owner review | No text and no emblem. Fix the hair to a low bun and the trousers to the teal skirt; the vignette should be the fire-escape herb garden. INC-0149 has a large generated text panel (it says she is 32) and red-cross emblems on her bags. |
| R-06 | AEV-ART-FU-0009 | AEV-ART-INC-0136 | fix, then owner review | Only attempt and a good likeness. Give him half-moon reading glasses indoors, a whiter beard, and a plain warm-grey background with three views. |
| R-07 | AEV-ART-FU-0010 | AEV-ART-INC-0128 | fix, then owner review | Best vignette: he exposes a seance wire, exactly as briefed. Remove the turbaned-mystic poster (stereotype) and separate the three views. INC-0125 and INC-0129 are near-identical and give him a moustache. |
| R-08 | AEV-ART-BRAND-0007 | — | rerun the brief | None of the five attempts meets the brief: no upward rain, no living moments, and drift on every face. INC-0133 could become a cast roster banner once its Chicago Theatre-style sign is replaced. Rerun R-08 after the character sheets are approved. |
| R-09 | AEV-ART-MAG-0015 | AEV-ART-INC-0130 | rerun the brief | Both attempts make the crystal glow and throw a beam, which the brief forbids, and neither shows the slate board. INC-0130 is the better study. As the top-priority scene, rerun R-09 with the glow excluded. |
| R-10 | AEV-ART-COS-0001 | AEV-ART-INC-0144 | fix, then owner review | Strong hero image. Fix the folding rule's reflection; tip Jack's fedora back. |
| R-11 | AEV-ART-CARD-0003 | AEV-ART-INC-0132 | fix, then owner review | Right three characters, correct hands, no glow. Replace the zodiac-like engravings on the disc, make the street read as Chicago, and give Hale half-moon glasses. |
| R-12 | AEV-ART-CARD-0001 | AEV-ART-INC-0143 | fix, then owner review | Five fingers on the hand, six on the shadow, no skeleton. Isaiah should be clean-shaven, and Lillian should hold the hand. INC-0137 adds a mirrored, oversized shadow and alarmed faces. |

## Critical findings

These block any use of the image until corrected.

- **AEV-ART-INC-0126** (cultural_sensitivity): Broken gold anthropomorphic face mask engraved with glyph-like marks, packed in straw in a shipping crate: reads as a looted ceremonial/funerary mask (Mesoamerican/ancient-world coding) used as an occult curio — exactly the "masks/idols in crates" case ART-ORIG-016 forbids.
- **AEV-ART-INC-0127** (text_signage): Generated readable text panels (name, role, age, background, expertise, personality) violate the no-text rule and state "Age 27", contradicting the bible's age 24.
- **AEV-ART-INC-0133** (rights_trademark): Red vertical illuminated sign with bulb letters 'A' and 'O' over an arched bulb-lit marquee: reads as the Chicago Theatre vertical sign, explicitly banned in ART-ORIG-015.
- **AEV-ART-INC-0135** (artistic_identity): Glowing golden star inside a circle on the pavement: a pentagram/star-in-circle glowing rune, banned by the brand and briefs ('no pentagrams, stars-in-circles, glowing runes').
- **AEV-ART-INC-0139** (historical): The window skyline shows the Willis (Sears) Tower (stacked tube form, twin antennas; completed 1973) and a second twin-antenna tower suggestive of the John Hancock Center (1969). in-world-names.md: 'Willis/Sears Tower: Remove'.
- **AEV-ART-INC-0142** (brief_compliance): Wrong cast: Rory missing, unbriefed flapper added, Isaiah and Hale off-model; posed line-up instead of a living moment; no upward-rain anomaly.
- **AEV-ART-INC-0149** (text_signage): Large readable generated text panels (name, role, age, background, expertise, bullets). Generated images must carry no readable text; text also states Age 32, contradicting the bible's 31, and invents biography (second-generation, Chicago, toxins) and 'Magical Researcher' framing the brief avoids.

## Patterns across the batch

- **Character drift repeats across images.** Some come from the briefs not being followed, so the briefs were tightened:
  - Eleanor gets copper ringlets instead of the chestnut bob.
  - Isaiah gets a moustache although he is clean-shaven.
  - Hale wears round glasses instead of half-moon, and his beard is grey instead of white.
  - Lillian's hair is loose instead of in a bun.
  - Isabel wears hoops instead of drop earrings.
- **Generated text.** Some character sheets have text panels with invented biography and wrong ages: Jack "27", Lillian "32". Generated images carry no text.
- **Skylines.** These include a Willis-style tower (INC-0139), a Chicago Theatre–style sign (INC-0133) and dense gothic spires. They break ART-ORIG-015 and the period.
- **Banned motifs.** The batch has a glowing star in a circle (INC-0135), gold masks as curios (INC-0126, INC-0142) and a turbaned-mystic poster (INC-0128). These break the brand rules and ART-ORIG-016.
- **Glitter speckle.** Many images have a fine gold speckle over everything, faces included. The `despeckle` command (ART-ORIG-012 (a)) can make corrected variants.
- **Resolution.** Every image is about 1.5 MP, so it is suitable for web and cards but not for full-bleed print (print strategy deferred, AEV-ART-FU-0012).

## All images

| Asset | Brief | Task | Quality (1–5) | Worst defect | Remediation | Alt text |
|---|---|---|---|---|---|---|
| AEV-ART-INC-0123 | R-08 | AEV-ART-BRAND-0007 | 3 | Major | R3 | Seven 1920s investigators gather around a map-covered library table at night, a woman in a burgundy cloche at centre. |
| AEV-ART-INC-0124 | R-05 | AEV-ART-FU-0008 | 3 | Major | R2 | Character sheet of a 1920s woman physician in round gold spectacles and ivory lab coat, with turnaround heads and a microscope vignette. |
| AEV-ART-INC-0125 | R-07 | AEV-ART-FU-0010 | 3 | Major | R2 | Character sheet of a curly-haired 1920s showman in a mustard waistcoat, with top hat and cards, performing a card trick. |
| AEV-ART-INC-0126 | — | unassigned | 2 | Critical | R3 | Seven 1920s investigators crouch in the rain beneath elevated railway tracks around a crate holding a broken gold mask. |
| AEV-ART-INC-0127 | R-02 | AEV-ART-CHR-0006 | 2 | Critical | R3 | Character sheet of a 1920s private investigator in a brown fedora and overcoat, with portrait views, a desk vignette and text panels. |
| AEV-ART-INC-0128 | R-07 | AEV-ART-FU-0010 | 3 | Major | R2 | A curly-haired 1920s showman in a mustard waistcoat, shown three times, lifts a séance tablecloth to reveal a hidden wire. |
| AEV-ART-INC-0129 | R-07 | AEV-ART-FU-0010 | 3 | Major | R2 | Character sheet of a curly-haired 1920s showman in a mustard waistcoat, with magician props and a coin trick over a crystal ball. |
| AEV-ART-INC-0130 | R-09 | AEV-ART-MAG-0015 | 3 | Major | R2 | In a 1920s laboratory, a quartz crystal casts the shadow of a standing man on a screen as two women scientists watch and take notes. |
| AEV-ART-INC-0131 | R-03 | AEV-ART-CHR-0011 | 4 | Observation | R1 | Character sheet of a Black 1920s pianist in round spectacles and a bottle-green three-piece suit, smiling at an upright piano. |
| AEV-ART-INC-0132 | R-11 | AEV-ART-CARD-0003 | 4 | Moderate | R2 | Three investigators fit the last fragment into a bronze disc on a lamplit table while the rainy street outside curls upward. |
| AEV-ART-INC-0133 | R-08 | AEV-ART-BRAND-0007 | 3 | Critical | R2 | Seven 1920s investigators walk side by side down a rain-soaked night street beneath elevated train tracks and theatre lights. |
| AEV-ART-INC-0134 | — | unassigned | 3 | Moderate | R2 | A woman in a red scarf and two men in 1920s suits stand on a river dock at dusk beside an aircraft engine and raised bridges. |
| AEV-ART-INC-0135 | — | unassigned | 3 | Critical | R2 | A woman in a burgundy cloche crouches on a rainy street beneath elevated train tracks, touching a glowing symbol on the pavement. |
| AEV-ART-INC-0136 | R-06 | AEV-ART-FU-0009 | 4 | Moderate | R2 | Reference sheet of a white-bearded professor in tweed: portrait, full-length with cap and cane, and birdwatching beside rooftop beehives. |
| AEV-ART-INC-0137 | R-12 | AEV-ART-CARD-0001 | 4 | Moderate | R2 | A doctor shines a torch on a seated man's raised hand; on the wall behind, the hand's shadow has six fingers. |
| AEV-ART-INC-0138 | R-08 | AEV-ART-BRAND-0007 | 2 | Major | R3 | Seven 1920s investigators crowd around a map-strewn table in a lamplit workroom, all looking upward. |
| AEV-ART-INC-0139 | — | unassigned | 4 | Critical | R1 | A dark-haired draftswoman in a waistcoat sits at a drafting table covered in building plans, a surveyor's instrument behind her. |
| AEV-ART-INC-0140 | R-08 | AEV-ART-BRAND-0007 | 2 | Major | R3 | Seven people in 1920s clothes stand in a loose line on a city street at dusk beneath an elevated train. |
| AEV-ART-INC-0141 | R-04 | AEV-ART-FU-0007 | 4 | Major | R2 | Character sheet of a curly-haired woman in an olive jacket and trousers, with head studies, a full-length view and her sketching beside a bicycle. |
| AEV-ART-INC-0142 | R-08 | AEV-ART-BRAND-0007 | 2 | Critical | R3 | Seven people in 1920s dress posed around a library table with books, a brass armillary sphere and a metal mask. |
| AEV-ART-INC-0143 | R-12 | AEV-ART-CARD-0001 | 4 | Moderate | R1 | A physician in round spectacles watches as a seated man raises his hand under a lamp; the hand's wall shadow has six fingers. |
| AEV-ART-INC-0144 | R-10 | AEV-ART-COS-0001 | 4 | Moderate | R1 | In a grand hotel lobby, a kneeling woman measures a polished floor that reflects an upside-down gothic city and full moon while a man in a fedora watches. |
| AEV-ART-INC-0145 | R-01 | AEV-ART-CHR-0001 | 3 | Major | R1 | Character sheet of a freckled woman in a burgundy cloche and tweed jacket, with head studies, a full-length view and her taking radio notes. |
| AEV-ART-INC-0146 | R-09 | AEV-ART-MAG-0015 | 3 | Major | R2 | Two women in a lamp-lit workroom watch a quartz crystal on a brass stand cast the shadow of a standing man onto a cloth screen. |
| AEV-ART-INC-0147 | R-02 | AEV-ART-CHR-0006 | 4 | Moderate | R1 | Character sheet of a young man in a brown fedora and camel overcoat, with head studies, a full-length view and a cafe scene with matchbooks. |
| AEV-ART-INC-0148 | R-03 | AEV-ART-CHR-0011 | 4 | Moderate | R1 | Collage of a man in round gold spectacles and a green three-piece suit: standing, studying music, laughing and playing piano in a jazz club. |
| AEV-ART-INC-0149 | R-05 | AEV-ART-FU-0008 | 3 | Critical | R1 | Character sheet of a woman physician in round gold spectacles and an ivory lab coat, shown standing and at a microscope, beside a text panel. |
