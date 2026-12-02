# Aevor painterly editorial style and character production method
Status: **proposed**, 2026-12-02. Owner approval required. Implements WEB-ID-010–018, AB-002–004 and AB-012–013 under the original artwork policy, which takes precedence wherever the two conflict.

## Style statement
Painterly editorial realism set in 1927: sincere, competent people in historically plausible clothes, painted with visible but disciplined brushwork on a warm ivory ground. The mood is discovery and quiet wonder, not dread. Faces are readable and individual. Silhouettes are clear at thumbnail size. Supernatural content, when it appears in later scenes, is restrained and has a visible logic (AB-006, WEB-VIS-020–023). Character sheets contain no supernatural content.

Visual rules for continuity sheets:
- **Ground:** Ivory Parchment family (#efe5d1) with low-contrast mottling and fine grain. Rules, guides and labels in Midnight Ink and warm grays. Oxblood is reserved for status marks.
- **Light:** a single studio key from the upper left, the same for every view and every character, so sheets can be compared side by side.
- **Paint:** flat local colour, then form shadow, core shadow and a restrained highlight, then directional brush strokes that follow the form, then a soft hand-drawn contour. No outlines on interior forms; tailoring seams are drawn as thin dark lines.
- **Palette:** natural material colours. Brand colours (AB-002) appear where they are plausible as cloth or leather (petrol wool, oxblood ribbon, brass fittings), never as glows.
- **Layout:** title block top left; asset ID and status top right; four turnaround views (front, three-quarter at 35°, profile, back) at a common scale against a height guide; expression studies, equipment, and authored colour swatches on the right; continuity notes below. Every sheet states its status on the image.
- **Avoid:** sepia washes over everything, Victorian costume, steampunk gear, glyphs, generated pseudo-text, stereotypes, and any third-party composition, mark or style.

## Creation method available in this environment
No generative image model is available in the cloud session, and none is required. Artwork is **hand-authored procedural painting**. Geometry, colour and brushwork are written as numbers in reviewed source code, so lineage is text-only by construction, every output is reproducible byte for byte, and the editable source is the code plus the SVG.

- `scripts/art/figure3d.py`: shared renderer. A figure is a stack of cross-sections (head, hair, neck, garments, limbs, shoes). Any turn angle is projected from the one model, which is what keeps the turnaround views consistent. Surface features (eyes, lapels, seams, laces) are curves on the model's surface. Randomness is a pure hash of integer seeds.
- `scripts/art/<asset-id>.py`: one file per character sheet version, holding the character's measurements, costume, face, props and layout.
- `scripts/art/render_svg.js`: rasterises with the preinstalled Chromium.
- `scripts/art/validate_manifest.py`: release gate (ART-ORIG-009). It rejects missing or mismatched files, unknown statuses, unapproved or prohibited inputs, unearned approval or publishability, and unlisted media.

Known limit: this method yields a stylised painted-maquette look that falls short of a skilled human painter. If the owner wants higher fidelity, a decision is needed on the next method, for example commissioning a human illustrator to paint over or from the approved sheets under a written work-for-hire agreement. That decision is not assumed here.

## One character at a time
1. Write or confirm the brief in the production record before creating anything. Assign the asset ID `AEV-ART-CHR-nnnn-Vnnn`.
2. Create the candidate. Save the original bytes immediately under `assets/art/characters/<ID>/Vnnn/`, then hash, record and add the files to `assets/art/manifest.json`.
3. Self-review against the checklist below and record defects honestly. Fix them in a new version with a new record, never by overwriting a recorded file.
4. Owner creative review, then independent originality review, historical review and rights review. Only when the owner approves does the status become `approved`, with name and date recorded.
5. Only an approved sheet may serve as a continuity input for later scenes, and only by its asset ID (ART-ORIG-004). The next character starts after the current one is approved, or after the owner explicitly says to proceed.
6. Larger scenes start only after every character appearing in them has an approved sheet.

## Review checklist (AB-013, ART-ORIG-007/008)
Anatomy and proportion; hands; faces across views; expression readability; costume date accuracy (1927, not later); props and material culture; continuity between views; text accuracy (authored labels only); palette and contrast; crop and thumbnail legibility; unintended associations or stereotypes; resemblance to any recognizable person, character, franchise or artist style; lineage and file integrity (validator green).

No artwork is approved by this document.
