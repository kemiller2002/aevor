# VP03 checkpoint: visitable cinematic design preview

Date: 2026-12-11. Merged in PR #30 as `17bd5c1` (merge commit, includes the PR #29 VP02 work). Deployed by the `main` workflow run 48876172603 (build, three browser jobs, three specimen jobs, deploy: all success).

## What can the owner visit and see now?

**https://aevor.kevinmmiller.us/preview/cinematic/**: the cinematic composition as a working site, with Home, The World, The Game, Characters, Adventures (and "The Warehouse That Remembered") and About. Open it on desktop and phone, and switch between Archive (light) and Midnight (dark) with the Theme control.

- A "Design preview" notice opens every page, with a link back to the current site.
- Every page is `noindex`. Noindex is not access control: the preview contains only repository content cleared under OD-WEB-009 and no unapproved artwork.
- **The homepage at https://aevor.kevinmmiller.us/ is unchanged** (editorial composition). Replacing it needs the owner's visual review (OD-WEB-011).

## Update 2026-12-12: the preview is the site

After reviewing the preview, the owner chose to make it the homepage (OD-WEB-011). The cinematic composition is now the deployed site at https://aevor.kevinmmiller.us/ (still `noindex`, no preview notice, branded 404). The `/preview/cinematic/` addresses forward to the same pages on the site. The rest of this record describes the preview as it was on 2026-12-11.

## Status

| Item | Status |
|---|---|
| Visitable preview | **Implemented, technically verified, deployed.** Verified live: HTTP 200 on all routes checked, `noindex`, preview notice, Forma 1.6.0, `composition: preview`, no `<img>` or raster art. |
| Mobile masthead | **69px at 390×844** (target 56–72), live, Chromium emulation; collapsible menu from Forma 1.6.0 (`data-forma-nav="disclosure"`). Tablet 768 remains two rows (113px). |
| Art | **0 of 198 assets approved.** Slots without approved art show original CSS-drawn scenes (`website/brand/scenes.css`), never fixtures or unapproved images. Approved art replaces a scene automatically through `art-slots.json` and `artslots.fsx`. |
| Artwork reconciliation | `artwork-reconciliation-and-briefs.md`: slot-to-task mapping, briefs with crops and text-safe regions, approval package for ACT-0005-V002 (**conditional**, OD-WEB-012). |
| Adventures | Substantive player-safe pages replace the VP02 placeholder (D4 resolved). |
| Owner visual review | **Not done.** Technical verification is not owner approval. |

## Tests (CI on the merged head, and local)

- CI, Chromium, Firefox and WebKit: editorial acceptance, design preview acceptance and preview captures (`browser` jobs), and specimen acceptance (`specimen` jobs). All passed on `abc3daa` and again on `17bd5c1` before deploy.
- Local: preview acceptance 2591/2591 in Chromium and in WebKit; specimen 2618/2618 in WebKit; art slot tests 13/13.
- **Browser emulation only. No physical-device testing.** No screen reader was tested.

Defects found and fixed during VP03:

- Gateway titles over light scene areas (see Differences, item 1).

- Class collisions with the identity layer (`aevor-scene`, `aevor-opening`) moved character headings off the shared edge. Renamed to `aevor-drawn` and `aevor-discovery`.
- On WebKit, Playwright treats everything inside a closed `<details>` as hidden even when CSS shows it, so the wide header's links could not be clicked. The navigation check now clicks at the link centre after a hit test; a hidden link still fails (negative-tested).
- The runner's unused Microsoft apt source returned 403 and stopped browser dependency installs; the browser jobs remove it.
- The Adventures feature plate now has its own dark base, so text contrast does not depend on the art layers painting.

## Live captures (`live/`)

Captured from the deployed site, Chromium 1536×1024 and 390×844: `home-desktop-midnight`, `home-desktop-archive`, `home-mobile-archive`, `home-mobile-midnight`, `menu-open-mobile-midnight`, `adventures-desktop-archive`, `adventures-mobile-midnight`.

## Differences from VP-REF-001 (open)

1. **Gateway title legibility: fixed after deploy.** On desktop the Characters and Adventures titles ran over the light paper of the drawn scenes. Measured worst-case title contrast against the painted background (text hidden, every second pixel under each title box, 1024–1920 wide, both appearances) was 1.14–1.80:1, and The Game reached 2.89:1 at 1280. A feathered ink shade now sits behind each gateway's text block, independent of the scene or future art; the worst case is now 11.76:1. The shade is feathered by a mask, not clipped, so enlarged text is never cut off. The `live/` captures predate this fix.
2. No real artwork; the CSS scenes are stylised placeholders, not the final look.
3. No emblem or final wordmark (OD-WEB-006).
4. CTA copy differs from the reference (D8).
5. Tablet masthead is two rows.

## Owner decisions

- **OD-WEB-011:** replace the homepage with this composition? Recommended: approve the layout, navigation and hierarchy, and switch once VP-A01 and VP-A04 have approved art.
- **OD-WEB-012:** ACT-0005-V002 for VP-A04, conditional on provenance, a localized correction of the book diagram, and a continuity decision.
- No candidates exist for VP-A01, VP-A03 or VP-A05; production briefs are ready.
