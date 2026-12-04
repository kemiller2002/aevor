# Text-only regeneration briefs, 2026-12-03

Owner decision OR-11 (2026-12-03): the intake images cannot have their lineage recovered, so production art is **regenerated** from text-only briefs (ART-ORIG-002, ART-ORIG-005, ART-ORIG-013). The intake images stay preserved as design studies. They inform these written briefs, but they must never be supplied to a generator.

These briefs are ready to run. No image was generated in this session, because the reconciliation environment has no image-generation capability.

## How to run a brief

1. Use a fresh generation context with no images attached and no earlier images selected. Paste the brief's prompt text exactly.
2. Record the result under ART-ORIG-006:
   - stable ID, brief ID, tool, and any generation or execution identifier;
   - original bytes and SHA-256;
   - dimensions.
3. Commit the file to `artwork/originals/<ID>.<ext>` and register it in `asset-manifest.json` as `candidate`.
4. Inspect it at 100% against the brief's acceptance checks. Then request owner review. Creative, continuity and publication approvals stay separate.
5. Run in this order: character sheets first (R-01 to R-07). Their approved faces become the continuity baseline (ART-ORIG-004) for the scenes, but the scene briefs still describe faces in words only.

## Scene priority (OR-08b, 2026-12-03)

After the character sheets, run the Spatial Dissonance scenes in this order:

1. R-09, the crystal with a human shadow (MAG-0015). This is the clearest single image of the brand's premise.
2. R-10, the hotel floor reflecting an inverted city (COS-0001).
3. R-12, the wrong shadow (CARD-0001 "They Have Noticed"). The six-fingered shadow is the moment the characters realize something is aware of them.
4. R-11, the street curling upward (CARD-0003 "The Missing Piece").

## Shared style (already included in every prompt below)

Editorial painterly realism, Chicago 1927. The palette is midnight ink, deep petrol and ivory parchment, with aged brass and oxblood as accents. Lighting is warm and practical. Faces are distinct and specific, with natural anatomy and five fingers on each hand. There is no readable text, logo or signage. The image avoids tentacles, skulls, pentagrams, hexagrams, glowing runes, steampunk gadgets and excessive glow. Each figure appears once. The images follow the striking, living-character direction in `recurring-character-bible.md`.

## Names, signs and landmarks (ART-ORIG-015)

None of these briefs may show real business names, logos, vehicle badges or identifiable landmark buildings. Where a scene needs a newspaper, hotel, theatre or skyline, use the fictional equivalents in `in-world-names.md`: *The Lakefront Clarion*, *The Ashgrove*, *The Aurelian*, the Clarion Tower and the others. Describe them in words; for example, "a stepped limestone newspaper tower with a bronze lantern crown". Any lettering is added afterwards by hand.

## Corrections after the first run (2026-12-04)

The first run of these briefs (intake batch 2026-12-04; see `reconciliation/batch-2026-12-04-review.md`) drifted in the same ways across images. When rerunning a brief, add the relevant lines below to the end of the prompt.

- Run each brief in its own new conversation. An earlier image in the same conversation acts as a visual input (ART-ORIG-004).
- No text of any kind: no name plates, captions, labels, age or biography panels, posters or signs.
- Eleanor Voss: dark chestnut chin-length wavy bob, not ringlets or copper curls.
- Isaiah Brooks: clean-shaven, no moustache or goatee.
- Professor Hale: full white beard; half-moon reading glasses indoors, not round glasses.
- Dr. Lillian Chen: hair in a low bun.
- Isabel Reyes: small gold drop earrings, not hoops.
- R-09: the crystal itself does not glow and throws no beam; only the lamp gives light.
- Skylines: low 1927 masonry buildings only; no setback skyscrapers, spire clusters, Willis-style towers or theatre signs.
- No masks, idols, crystal balls, mystic posters or glowing symbols as props (ART-ORIG-016).

## Character reference sheets

Each sheet shows the same person three times on a plain warm-grey studio background: a head-and-shoulders portrait, a three-quarter full-length view in their everyday clothes, and one small "living moment" vignette. Every face description below is fixed. Clothing may vary between the three views.

### R-01 — Eleanor Voss (RC-01; queue AEV-ART-CHR-0001)
> Character reference sheet, editorial painterly realism, Chicago 1927, plain warm-grey studio background, three views of the same woman: head-and-shoulders portrait, three-quarter full-length standing view, and a small vignette. Eleanor Voss, 26, electrical engineer, 5 ft 6 in, medium build; angular oval face, straight nose, defined cheekbones, gray-green eyes, light freckles, slightly asymmetric eyebrows; dark chestnut chin-length side-parted wavy bob with warm auburn highlights. Signature: a burgundy felt cloche. Charcoal wool jacket, ivory blouse, petrol-blue skirt, brown lace-up shoes; a leather satchel with an electrical meter and insulated pliers. Vignette: at a kitchen table at night she wears radio headphones, writes in a cloth-bound logbook and taps a pencil in a rhythm, absorbed and amused. Expression: quick, dry intelligence, not glamour. Palette midnight ink, deep petrol, ivory, burgundy accent. Natural anatomy, five fingers per hand, no text, no logos.

Acceptance: the hair is a bob, not ringlets. The face is not glamorised. The meter and tools are plausible for the 1920s. All three views show the same face.

### R-02 — Jack Mercer (RC-02; queue AEV-ART-CHR-0006)
> Character reference sheet, editorial painterly realism, Chicago 1927, plain warm-grey studio background, three views of the same young man: head-and-shoulders portrait, three-quarter full-length standing view, and a small vignette. Jack Mercer, 24, private investigator and former newspaper researcher; lean, medium height; youthful long angular face, heavy straight brows, hazel eyes, clean-shaven; short dark brown wavy hair. Signature: a brown felt fedora worn tipped back on his head. Charcoal herringbone three-piece suit, loosened tie, camel-tan overcoat over one arm, a pocket notebook and pencil in hand. Vignette: on a diner stool he fans out a handful of matchbooks on the counter, telling a story to an unseen listener, grinning. Expression: restless, curious, friendly. Palette midnight ink, deep petrol, ivory, camel-tan accent. He carries no weapon. Natural anatomy, five fingers per hand, no readable text on the matchbooks.

Acceptance: he looks 24, not 35. The hat is tipped back. He is unarmed. All three views show the same face.

### R-03 — Isaiah Brooks (RC-03; queue AEV-ART-CHR-0011)
> Character reference sheet, editorial painterly realism, Chicago 1927, plain warm-grey studio background, three views of the same man: head-and-shoulders portrait, three-quarter full-length standing view, and a small vignette. Isaiah Brooks, 38, Black American pianist and bandleader; medium-tall, composed; close-cropped dark hair, square jaw, clean-shaven, a few lines at the eyes from smiling. Signature: round wire-rimmed spectacles. An immaculate bottle-green three-piece suit, a patterned silk tie, a watch chain and a felt hat in hand. Vignette: at an upright piano with one hand on the keys, he turns to listen to someone across the room, about to laugh. Expression: warm, perceptive, unhurried. Palette midnight ink, deep petrol, ivory, bottle-green accent. Dignified, specific, never caricature or servant framing. Natural anatomy, five fingers per hand, no text.

Acceptance: he is about 38. The spectacles are present in every view. He has no moustache (one fixed look). He is dignified and specific, not a generic type.

### R-04 — Isabel Reyes (RC-04; queue AEV-ART-FU-0007)
> Character reference sheet, editorial painterly realism, Chicago 1927, plain warm-grey studio background, three views of the same woman: head-and-shoulders portrait, three-quarter full-length standing view, and a small vignette. Isabel Reyes, 26, Mexican American architectural draftswoman; medium height; warm medium complexion with freckles, brown eyes, defined brows; dark brown curly hair pinned up, a pencil tucked behind one ear. Signature: gold drop earrings and rolled architectural drawings under one arm. Olive wool jacket, cream embroidered blouse, brown skirt, sturdy shoes, leather satchel with a ruler. Vignette: astride a bicycle at a kerb, she sketches a doorway in a small sketchbook propped on the handlebars. Expression: precise, outspoken, about to laugh. Palette midnight ink, deep petrol, ivory, olive accent. Natural anatomy, five fingers per hand, no text.

Acceptance: she is clearly distinct from Eleanor. She is not exoticised. The drawings carry no readable text.

### R-05 — Dr. Lillian Chen (RC-05; queue AEV-ART-FU-0008)
> Character reference sheet, editorial painterly realism, Chicago 1927, plain warm-grey studio background, three views of the same woman: head-and-shoulders portrait, three-quarter full-length standing view, and a small vignette. Dr. Lillian Chen, 31, Chinese American physician and researcher; medium build; dark eyes, light freckles, dark hair in a neat low bun. Signature: slim round gold-rimmed spectacles and a leather physician's bag. Ivory clinical coat over a cream blouse and a dark teal skirt, stethoscope, fountain pen clipped to the pocket. Vignette: on a fire escape she tends a row of potted herbs in shirtsleeves, with a tennis racket leaning against the railing. Expression: wry, calm, alert. Palette midnight ink, deep petrol, ivory, dark teal accent. Not exoticised, and her ancestry is not framed as mystical. Natural anatomy, five fingers per hand, no text.

Acceptance: the spectacles are present in every view. She is not exoticised. The props are plausible for the 1920s.

### R-06 — Professor Edmund Hale (RC-06; queue AEV-ART-FU-0009)
> Character reference sheet, editorial painterly realism, Chicago 1927, plain warm-grey studio background, three views of the same man: head-and-shoulders portrait, three-quarter full-length standing view, and a small vignette. Professor Edmund Hale, a 62-year-old retired professor of comparative history; tall, slightly stooped; kind lined face, full neatly kept white beard, swept-back grey hair. Signature: half-moon reading glasses indoors; a flat cap, field coat and walking stick outdoors. Heather-brown tweed three-piece suit with watch chain. Vignette: on a rooftop with beehives, wearing a veil pushed back, he peers at the sky through battered field glasses, delighted. Expression: gentle, curious, stubborn. Palette midnight ink, deep petrol, ivory, heather tweed. Not a wizard or occult sage. Natural anatomy, five fingers per hand, no text.

Acceptance: he reads as a scholar, not a wizard. The full-length view shows the outdoor look and the portrait shows the indoor look.

### R-07 — Rory Fenwick (RC-11; queue AEV-ART-FU-0010)
> Character reference sheet, editorial painterly realism, Chicago 1927, plain warm-grey studio background, three views of the same man: head-and-shoulders portrait, three-quarter full-length standing view, and a small vignette. Rory Fenwick, a 37-year-old former vaudeville illusionist who now exposes fake mediums; medium build; lined, expressive face, light stubble, sandy tight curly hair. Signature: shirtsleeves rolled over a mustard waistcoat, a coin balanced across his knuckles. Brown pinstripe trousers, braces, an open collar. Vignette: at a séance table he lifts the cloth to reveal a hidden wire, eyebrows raised, half triumphant and half sorry for the people who were fooled. Expression: showman's grin with a soft heart. Palette midnight ink, deep petrol, ivory, mustard accent. Natural anatomy, five fingers per hand, no text.

Acceptance: he appears once in each view. The coin trick is anatomically plausible. He reads as a performer, not a criminal.

## Ensemble

### R-08 — Character ensemble, a living moment (queue AEV-ART-BRAND-0007)
> Editorial painterly realism, Chicago 1927, a cluttered rented workroom above a jazz club at night, warm lamplight, rain on the window, wide landscape composition. Seven investigators in one unposed moment, each once:
> - Eleanor, 26, chestnut bob with auburn highlights and a burgundy cloche on the coat hook, adjusts a radio receiver with headphones half on.
> - Jack, 24, lean, brown fedora tipped back, reads aloud from a notebook, perched on a desk.
> - Isaiah, 38, Black, round wire spectacles, bottle-green suit, picks out a phrase on an upright piano while listening.
> - Isabel, 26, curly pinned hair, gold earrings, pencil behind her ear, has a building plan unrolled across the table and is pointing at a staircase.
> - Dr. Lillian Chen, 31, round gold spectacles, bun, checks the pulse of Professor Hale.
> - Professor Hale, 62, white beard, half-moon glasses pushed onto his forehead, protests he is fine.
> - Rory, 37, sandy curls, sleeves rolled, makes a coin vanish for nobody in particular.
>
> One subtle impossibility: the rain on the window runs upward. Everyone else has not noticed yet, except Eleanor, who has just turned toward it. Palette midnight ink, deep petrol, ivory, aged brass and oxblood accents. No readable text, no logos, no tentacles, no glowing effects. Natural anatomy, five fingers per hand, distinct faces, no duplicated people.

Acceptance: all seven are distinct and appear once. The faces match R-01 to R-07 as described in words. The upward rain is the only anomaly and reads as deliberate.

## Spatial Dissonance shortlist (OR-08)

These scenes are rebuilt in writing from the strongest intake studies. Each brief keeps the idea and removes the recorded defects.

### R-09 — Controlled experiment observation (queue AEV-ART-MAG-0015; studies AEV-ART-INC-0100, AEV-ART-INC-0021)
> Editorial painterly realism, a 1927 university physics laboratory at night, oak benches, brass and glass instruments of the period, a slate board covered in chalk diagrams without legible words. A clear quartz crystal on a brass stand is lit by a single lamp. On the white screen behind it, the crystal casts the shadow of a standing human figure instead of its own shape. Dr. Lillian Chen, 31, round gold spectacles, ivory coat, records the measurement with a fountain pen, calm and intent. Eleanor Voss, 26, chestnut bob, holds an electrical meter lead and has just looked up at the screen. Restrained, credible, quiet awe. Palette midnight ink, deep petrol, ivory, aged brass accents. No readable text, no glow beyond the lamp, natural anatomy, five fingers per hand.

Acceptance: the shadow anomaly is the only impossibility. The board carries no pseudo-text. The instruments date from 1927 or earlier.

### R-10 — Spatial impossibility interior (queue AEV-ART-COS-0001; study AEV-ART-INC-0041)
> Editorial painterly realism, the lobby of The Ashgrove, a fictional grand 1927 Chicago lakefront hotel of original design, marble floor polished to a mirror, potted palms, brass lamps, a few guests in evening clothes. The floor's reflection shows not the lobby but an inverted gothic city under a full moon, stretching downward. Isabel Reyes, 26, pinned curly hair, gold earrings, olive jacket, kneels with a folding ruler at the reflection's edge, measuring. Jack Mercer, 24, fedora tipped back, stands behind her looking down, uneasy. The guests have not noticed. Palette midnight ink, deep petrol, ivory, aged brass and oxblood accents. No readable signage, no recognisable real hotel, natural anatomy, five fingers per hand, eye lines toward the reflection.

Acceptance: the hotel is fictional and of original design, with no lettering. Eye lines are correct. The reflection reads as impossible, not as a rendering error.

### R-11 — The Missing Piece (queue AEV-ART-CARD-0003; study AEV-ART-INC-0054)
> Editorial painterly realism, portrait orientation for a playing card, a 1927 workroom table where three investigators fit the last fragment into a reassembled bronze artifact: Isabel Reyes holds a calliper, Rory Fenwick steadies the base with rolled sleeves, and Professor Hale watches over his half-moon glasses. Through the window behind them the street outside curls upward like a page turning. No sparks and no glow at the join; the moment is quiet and exact. Palette midnight ink, deep petrol, ivory, aged brass. No readable text, natural anatomy, five fingers per hand.

Acceptance: there is no magic-glow cliché. Hands are correct. The image is legible at card size.

### R-12 — The wrong shadow (queue AEV-ART-CARD-0001 "They Have Noticed"; study AEV-ART-INC-0068)
> Editorial painterly realism, a 1927 physician's examination room, frosted window with a low brick Chicago skyline of the period, original buildings only, no recognizable landmarks or skyscrapers, anatomical charts without legible text. Dr. Lillian Chen holds up a patient's hand to the lamp; on the wall, the hand's shadow has six fingers while the hand has five. Isaiah Brooks, the patient, round wire spectacles, sleeve rolled, watches the shadow with professional calm and a raised eyebrow. Palette midnight ink, deep petrol, ivory, aged brass. No skeleton or skull, no readable text, natural anatomy, five fingers on every real hand.

Acceptance: the skyline has no Empire State Building or other post-1927 tower. There is no skeleton. Every real hand has five fingers, and only the shadow is wrong.

## Not covered here

The R3 briefs already written in `qa-register.json` (`remediationBrief.regenerationBrief`) stay valid. Run them through the same process. The logo (direction D, OR-08a) and the card backs are original vector works under ART-ORIG-013 and do not need regeneration. Briefs whose study images show real cultures' sacred objects follow ART-ORIG-016: use the invented artifacts in `in-world-names.md`.
