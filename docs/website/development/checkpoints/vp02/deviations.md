# VP02: deviations from VP-REF-001 and the cinematic requirements

Each entry is a measured difference between the specimen and the reference or requirement, with its cause and who must decide it. Material creative deviations need owner acceptance (OD-WEB-010); none is accepted by the agent.

| ID | Region | Requirement / reference | Specimen (Chromium, measured) | Cause | Decision needed |
|---|---|---|---|---|---|
| D1 | Mobile masthead | 56–72px at 390×844 | **Resolved in VP03:** 69px at 390×844 and 320×568 (one row: wordmark, theme, Menu). Was 113px. | Forma 1.6.0 opt-in nav disclosure (forma#229, #230) consumed by the cinematic header. Tablet 768 is two rows (113px) because Forma's disclosure threshold is a 48rem header. | None. The masthead test limit returns to 72px. |
| D2 | Hero art | Integrated original panoramic scene (VP-A01) | Labelled neutral development fixture | No publication-approved art exists (manifest: 198 entries, 0 approved). ENV-0004 (river) is awaiting review; ENV-0003 (skyline) is in revision. | Owner art approval and slot assignment in `website/art-slots.json`. The S2 slot contract is ready; slots render art only once an assigned asset is publication approved. |
| D3 | Gateways art | Image-led panels (VP-A03..A05) | Labelled fixtures | As D2. BRAND-0007 (ensemble) is brief-ready; BRAND-0015 (gameplay) has been added as planned. | As D2. |
| D4 | Adventures gateway | Real destination when deployed | **VP03:** `/adventures/` landing and a player-safe introduction to *The Warehouse That Remembered* (WEB-COPY §7), both marked "in development", noindex. Placeholder removed. | — | None. |
| D5 | Gateway row position | y = 547..807 at 1536×1024 | y ≈ 581..834 | The divider plus its margins add about 34px. The hero is 471px against the reference's 441, within the 410–500 band. | None. Within the stated bands; recorded for review. |
| D6 | Ornament | Reference shows an eye divider and a compass emblem | Hairline and lozenge | The mission excludes occult symbolism, unapproved emblems and the reference's search and menu icons. VP-A07 (BRAND-0017) is planned. | Owner review of VP-A07 when produced. |
| D7 | Masthead identity | Reference has an emblem beside the wordmark | Wordmark plus "Chicago, 1927" setting label | No approved logo or emblem (BRAND-0001..0003 not approved). | None now. |
| D8 | Reference CTA copy | Reference: "Start Playing" / "Play a Scene" | "See how the game plays" / "Discover the world" | The mission copy is used; the reference wording claims playability that does not exist. | None. |
| D9 | Desktop masthead resemblance | Differentiate from other Echelon sites | Header geometry (69px, identity start, nav end) matches limen, forma and echelonfoundry (69–72px) | The compact header is both the requirement and Forma's default. Differentiation comes from the scene, gateways, ornament, wordmark tracking and the display-face nav. | Owner visual review of the differentiation, using the baseline captures. |
