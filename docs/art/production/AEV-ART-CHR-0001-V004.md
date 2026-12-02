# AEV-ART-CHR-0001-V004 — Eleanor Voss
Created 2026-12-02. **Status: candidate, awaiting owner review. Not approved, not a continuity input, not publishable.** The binary is committed to the working branch `claude/aevor-artwork-production-cjurqe` of this public repository, so it is publicly visible there. It has not been transferred to private storage and it is not on `main`.

## Files (verified from actual bytes)
| Role | Path | Bytes | Size | SHA-256 |
|---|---|---|---|---|
| Editable source (SVG) | assets/art/characters/AEV-ART-CHR-0001/V004/AEV-ART-CHR-0001-V004.svg | 7,334,830 | 3400 × 2200 | 0ebe91fa42745196cff710988372c9206dedbacd08408bfd12837c540b1e4e35 |
| Master raster (PNG) | assets/art/characters/AEV-ART-CHR-0001/V004/AEV-ART-CHR-0001-V004.png | 10,747,944 | 3400 × 2200 | d2b838c188cb928c6d53a171d8fb7588c8d8decf7cc691d0932cf04e175b74a6 |

The PNG is the Chromium rasterisation of the SVG, with no post-processing. No derivatives exist.

## Brief (written; this is the actual input)
Eleanor Voss, 26, electrical engineer (proposed sample concept, character-experience-requirements.md). Written traits carried forward from the V001 record: 5 ft 6, medium build, angular oval face, defined cheekbones, straight nose, gray-green eyes, fair freckled skin, asymmetric eyebrows, dark chestnut chin-length side-parted wavy bob. Owner direction recorded in V002/V003 (retain face and painterly style, refine 1927 clothing) and the V003 next step (unbelted hip-length jacket, straight skirt) were applied as written. The costume is a hip-length unbelted charcoal wool jacket with notched lapels, a single low button and flapped patch pockets; an ivory cotton blouse with a soft pointed collar and a narrow oxblood tie; a straight deep-petrol wool skirt with a front inverted pleat and the hem just below the knee; seamed tan stockings; and low-heeled brown oxfords. Props: leather instrument case, portable test meter with leads, clothbound notebook, fountain pen, felt cloche for outdoor wear. The sheet carries four turnaround views, three expression studies, props and authored colour swatches. Painterly editorial treatment on an ivory ground, with no overt magic or horror shorthand.

## Method and lineage
- **Creation method:** hand-authored procedural painting. Claude (AI assistant, Claude Code session) wrote the figure geometry, colours, features and brushwork as numbers in source code (`scripts/art/figure3d.py`, `scripts/art/aev_art_chr_0001_v004.py`). The code builds one cross-section model of the figure, projects the four views and the head studies from it, paints form shading from a fixed upper-left studio light, adds seeded brush strokes and contour, and rasterises with Chromium (`scripts/art/render_svg.js`). **No generative image model was used**, so there is no generation ID.
- **Image inputs: none.** No third-party, historical or archival image was retrieved, viewed or supplied. Earlier Aevor artwork, including V001–V003, ART-01–04 and REF-001–051, was never available to this session and was not viewed. The props, meter dial, case and cloche are generic designs written as shapes, not copies of any maker's product.
- **Facial continuity with V001–V003 is therefore not established.** V004 has its own face built from the written traits. The owner should decide whether V004's face becomes the continuity face or whether the V001 face direction is kept (which would require resolving its unknown lineage first).
- **Text consulted:** original-artwork-policy.md, commercial-identity-and-art-direction.md, sophisticated-occult-direction.md, art-bible-and-recovered-asset-disposition.md, visual-identity-requirements.md, asset-preservation-remediation.md, asset-recovery-register.md, character-experience-requirements.md, tone-and-human-agency.md, research-pass-13-clothing-retail.md, and the V001–V003 records.
- **Historical basis:** the clothing choices rest on the assistant's general knowledge of 1920s dress, not on repository primary sources (the repository's clothing research covers prices and retail, not silhouettes). Claims that need verification: a hem just below the knee as plausible for a working woman in 1927; hip-length unbelted women's suit jackets; cloche hats; seamed stockings; low-heeled oxfords; a narrow tie worn with a blouse; the portable voltmeter form.
- **Reproducibility:** the generator is deterministic. Two independent runs produced byte-identical SVG and PNG (hashes above). Toolchain: Python 3.13.18, Playwright 1.63.0, Chromium 158.0.8127.36. Generator file hashes at creation are listed in `assets/art/manifest.json`. The exact versions are preserved by the commit that introduced this record.
- **Fonts in rendered labels:** Bitstream Charter, Inter and JetBrains Mono (system-installed). Font licences have not been reviewed and are pending rights review. The labels are authored text and are accurate to the brief. The swatch hex values are the exact colours used in the render.
- **Human contribution:** the owner set the program, policy and costume direction. No human edits were made to the files.

## Assistant self-review (not an independent review)
Strengths: the four views agree in proportion, costume and hair because all of them are projected from one model; the 1927 silhouette is straighter (no belt, no waist emphasis, hip-length jacket); the palette is restrained and matches AB-002; the expressions read as attentive, concentrating (knit brows, lowered lids) and wry (asymmetric smile); there is no occult or horror shorthand.

Defects and limits (open):
1. Rendering fidelity. The result reads as a stylised, painted-over 3D maquette more than true painterly editorial realism. Faces are somewhat mannequin-like and skin and fabric lack the variation of a human painter. This is the main gap against WEB-ID-010/AB-003.
2. Hands are simplified mitten forms without separated fingers. The pose is a rigid turnaround stance.
3. Hair reads as a solid mass with surface strands. The waves are present but shallow and the crown is smooth.
4. In profile, the oxford is wedge-like and shows no heel lift. Shoe construction detail is minimal.
5. The props are drawn in a flatter 2D style than the figures, which is a stylistic inconsistency.
6. The sleeve caps are slightly full for 1927 and the fabric has no drape or folds at elbows or skirt.
7. Layout leaves an empty area at bottom right. Meter scale markings are generic and not historically validated.
8. Originality: built without references, but ART-ORIG-007 requires independent review and screening. No similarity search has been run. No claim of uniqueness or legal clearance is made (ART-ORIG-010).

## Pending before any approval
Owner creative review; independent originality review; historical plausibility review against sources; font and rights review; owner decision on facial continuity versus V001; correction of defects 1–7 or acceptance as known limits. Until then, V004 must not be used as a visual continuity input or published.

## Alt text
Painted character continuity sheet for Eleanor Voss, a young 1927 electrical engineer with a chestnut side-parted bob, shown front, three-quarter, profile and back in a charcoal hip-length jacket, ivory blouse with oxblood tie, deep teal straight skirt, seamed stockings and brown oxfords, with three expression studies, a leather instrument case, test meter, notebook and pen, felt cloche and colour swatches.
