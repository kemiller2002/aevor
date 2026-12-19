# Visitor to play: checkpoint, 2026-12-19 (Wave A and part of Wave B)

Lane C worker run. Automated and self-inspected only: **no person has reviewed the copy, the fiction, the layout or the endings.** "Tested" below means the named automated check passed in Chromium on this machine. Nothing here has been pushed, merged, deployed or released by this run.

## Version and path claims

| Item | Value |
|---|---|
| Branch | `website/visitor-to-play-wave-a` (child of `website/visitor-to-play`) |
| Base | `98ee2073ff2b7a8f281b94369e89a26d36401873` |
| Tested source commit | `38cbb50a68c9102570e1319ffa0e91a44ed2941d` (later commits on this branch add records only) |
| Toolchain | .NET SDK 10.0.405, Node 22, Playwright 1.63.0, Chromium 158.0.8127.88, Forma 1.6.0 (release assets downloaded and hash-verified by `build.sh`) |
| Files claimed by this branch | `website/encounter.fsx`, `website/start.fsx`, `website/pages/start/**`, `website/tests/visitor-to-play.mjs`, `website/tests/visitor-to-play.matrix.json`, `docs/website/development/visitor-to-play/**` |
| Shared files edited (the lead owns these; changes are small and listed below) | `website/generate.fsx`, `website/verify.fsx`, `website/brand/editorial.css`, `website/tests/browser-acceptance.mjs`, `website/pages/cinematic/content.html`, `website/pages/adventures/the-warehouse-that-remembered/content.html`, `website/README.md` |
| Open PRs #39, #42, #46, #48, #54 | **Not reconciled.** Their heads were not available as local refs and this run was told not to fetch. Likely overlaps: #48 (Midnight only, switcher removed) with the two-theme tests this suite still runs; #46 with the "Who would you bring?" target this scene links to (`characters/#others-could-title`); #54 with anything about Isaiah (not touched here). |

## What a visitor can do now

1. On the home page, choose "Try a scene" (primary) beside "How to play"; the line beneath says the scene is solo and needs no signup, dice or rules, and still offers the world.
2. Read the opening of "The drawing on the table" as Isabel, choose one of five actions, read what that shows or costs, choose one of two further actions, and reach one of ten endings. Each ending says what changed, what stays unknown and what another person might do, and offers: back to the second decision, start again, a link that shares only the opening, "Who would you bring?" and "Bring it to a table".
3. Reach "Play Aevor" from the navigation on every page, and choose "I want to play" or "I want to run a game".
4. As a GM, read what the first evening is planned to ask (stated as an unobserved target), copy a spoiler-safe invitation and follow the link to the page written for players.
5. On the Warehouse page, choose to play or run first, read "What it asks", then the overview.

## Requirement status

Implemented = in the build. Tested = an automated check exercises it and passed. Reviewed = a person other than the author has looked. Nothing is reviewed.

| Requirement | Implemented | Tested (Chromium) | Reviewed | Notes |
|---|---|---|---|---|
| WEB-ENG-01 hero action | Yes | Yes (`v2p-hero-try-a-scene` at 320, 375, 390, 1440; `home-approved-promise`) | No | "Discover the world" moved from a button to a text link in the line under the actions. Persistent destination: "Play Aevor" in header and footer. |
| WEB-ENG-02 Isabel encounter | Yes, as draft fiction | Structure only | No | The suggested opening is used verbatim. No test can judge the prose, the absence of a lore explanation or the absence of an implied door rule; those need an editor. |
| WEB-ENG-03 five actions, ten paths | Yes | Yes (ten walks, `v2p-ten-paths`) | No | Uses the provisional branching table unchanged. The carried fact or cost is in the prose and in the matrix; a test confirms the path, not that the reader feels the cost. |
| WEB-ENG-04 endings, retry, back, share, continue, label, no leaks | Yes | Yes (distinct text, unique consequence, back, retry, share, continue, label, leak checks) | No | Seven kinds of ending. "A reviewer compares the actual endings" (WEB-ENG-18) has not happened. Sharing is a link to the opening; there is no copy button (no script). |
| WEB-ENG-05, 06 character concepts | Not started | – | – | Trial roles are deliberately not named anywhere on the site. |
| WEB-ENG-07, 08 mechanics examples | Not started | – | – | |
| WEB-ENG-09 Play destination | Partly | Yes (both paths, asks, no download, no internal terms, no date or signup wording) | No | Offers the solo scene, the existing character prompt, the player-safe Warehouse page and the existing GM overview (`play/running-aevor/`). "Concepts" (05) do not exist yet. No starter package states. |
| WEB-ENG-10 invitation | Partly | Yes (text, selectable, relative player link) | No | Draft text from the requirements plus the bounded-ask line. No canonical URL is known, so the link is relative. Preview, approved and withdrawn package states are not built or tested: there is no package. |
| Warehouse page "what it asks" (adoption review) | Yes | Yes | No | Single-sourced with the GM page (`start.fsx`). Role names omitted. |
| WEB-ENG-11–14 | Not started | – | – | |
| WEB-ENG-15 navigation | Partly | Generic header and footer checks pass with the new entry | No | Only "Play Aevor" → `start/` was added. Existing labels were not renamed to "Enter Aevor", "Your Character", "How to Play"; The Archives does not exist. That is the lead's shared-navigation decision. |
| WEB-ENG-16 onward and return | Yes for the 19 new routes | Yes (`v2p-return-route`, `v2p-onward-choice`, one activation, browser back, deep links at root and nested base, keyboard order, visible focus, 44px targets, no horizontal scroll at seven widths, reduced motion, 200% text, 200%/400% zoom via the existing per-route checks) | No | Refresh is not separately tested (static pages). On a 390×844 phone the first choice starts at about 700px; all five are not in the first screen. |
| WEB-ENG-17 verification | Partly | Chromium only | No | Firefox and WebKit not installed here. Screenshots taken and inspected, not committed. Negative controls: see the matrix. Not run: stale specimen, unavailable-package states. |
| WEB-ENG-18 matrix | Partly | Yes for the rows that exist | No | `route-outcome-matrix.md`. No reviewer. |
| WEB-ENG-19 fresh-visitor protocol | Not started | – | – | |
| WEB-ENG-20 checkpoint | This file | – | – | Remote commit not verified: this run does not push. |

## Changes

- `website/encounter.fsx` (new): scene data and page markup. Routes `start/scene/`, five `start/scene/<action>/`, ten `start/scene/<action>/<decision>/`. Titles, descriptions and paths name the action only.
- `website/start.fsx` (new), `website/pages/start/{,play/,run/}content.html` (new): Play Aevor, the two paths, the asks and the invitation (`{{warehouse-asks}}`, `{{invitation}}` tokens).
- `website/generate.fsx`: loads the two modules, adds 19 routes (cinematic compositions only, `Indexable = false`, section `start/`, "Play Aevor" in header and footer), fills the two tokens.
- `website/pages/cinematic/content.html`: hero actions and the line beneath them. Headline, lead and body unchanged.
- `website/pages/adventures/the-warehouse-that-remembered/content.html`: play or run actions in the opening, "What it asks", "Play Aevor" first under "Go further".
- `website/brand/editorial.css`: one appended block (choices, paths, outcome and asks lists, invitation, hero note).
- `website/verify.fsx`: fails the build on a download link or internal trial material in any page.
- `website/tests/visitor-to-play.mjs`, `visitor-to-play.matrix.json` (new); `browser-acceptance.mjs` runs them on a full run (not when `ROUTES` limits it).
- Editorial composition (`AEVOR_COMPOSITION=editorial`) is unchanged: 17 routes, none of the new ones.

## Test commands and results

All from the repository root unless stated, with `export PATH=/opt/dotnet:$PATH DOTNET_ROOT=/opt/dotnet DOTNET_CLI_TELEMETRY_OPTOUT=1`.

| Command | Result |
|---|---|
| `bash website/build.sh` at the base commit, unchanged | Pass. 20 routes generated, cards 10/10, "Verified 20 pages". |
| `cd website/tests && npm ci && node browser-acceptance.mjs` on the base build | Pass. chromium: 3445/3445 checks across 19 routes (17m29s). |
| `bash website/build.sh` on the candidate | Pass. 39 routes generated, cards 10/10, "Verified 39 pages". |
| `node visitor-to-play.mjs` (site base `/`) | Pass. 203/203. |
| `AEVOR_SITE_BASE=/aevor/preview/ bash website/build.sh` then `node visitor-to-play.mjs` | Pass. 203/203 at the nested base. |
| Same nested build, `ROUTES=start/,start/play/,start/scene/,start/scene/close/,start/scene/close/hold/,start/run/,adventures/the-warehouse-that-remembered/,home node browser-acceptance.mjs` | Pass. chromium: 1535/1535 across 8 routes. |
| `bash website/build-specimen.sh` then `AEVOR_DIST=dist-vp02 node visitor-to-play.mjs` | Pass. 39 routes verified; 203/203. |
| `AEVOR_COMPOSITION=editorial dotnet fsi generate.fsx pages <tmp>` (from `website/`) | 17 routes; no link into `start/`. |
| Negative controls (eight mutations of the built output, each then reverted) | Each failed the check named in the matrix; the restored build returned to 203/203 and "Verified 39 pages". |
| `node browser-acceptance.mjs` on the candidate, all routes, site base `/` | Pass. chromium: 7146/7146 checks across 38 routes (32m22s), including the 203 visitor-to-play checks. |

## Failures met and fixed during the run

- The existing `type-reading-measure` check failed on four new routes at 1440px: choice rows, path cards and the invitation were wider than 72 characters. Narrowed (commit `38cbb50`).
- Screenshot inspection at 1440: section headings in the new pages rendered larger than the page title. Capped for these sections only.
- Screenshot inspection at 390: the sample label pushed the first choice below the first screen. The label now follows the choices on the opening page, and the eyebrow reads "A narrated sample scene".
- Screenshot inspection: the invitation text rendered in the muted colour and read as disabled. It now uses the primary text colour.
- The leak list first included "measurement", which is in an existing Characters link; replaced with a phrase specific to the ending.
- A choice pointing at a missing route crashed the walk instead of reporting a failure; the walk now reports it.
- Process error by this run: the first baseline acceptance run was invalidated when the candidate was built into the same `dist/` while it was running. It was stopped and repeated against a separate copy of the base build; the figure above is from the repeat.

## Not tested

- Firefox and WebKit (not installed in this environment; CI runs them). The `user-select: all` behaviour of the invitation and the nav disclosure are the likeliest places to differ.
- Any human review: editorial, a fresh player, accessibility with a screen reader, a GM reading the asks, a phone in a hand.
- The light (Archive) theme by eye. The automated suite runs both themes with axe; screenshots were inspected in the dark theme only.
- CI itself. The full suite now covers 38 routes in place of 19 for each of three browsers and two builds, so run time roughly doubles; the workflow's limits were not checked against that.
- The deployed address. The old preview address and the Pages configuration were not rechecked in this run.
- Whether anyone understands, enjoys or forwards any of it.

## Unresolved dependencies and owner questions

1. **Naming the six Warehouse trial roles.** The adoption review suggests listing them on the Warehouse page and in the invitation; WEB-ENG-05 keeps trial roles distinct. Left out; a test asserts they are absent.
2. **"Dockworker" or "warehouse worker".** The invitation uses the requirements' draft ("A dockworker hasn't come home"); the Warehouse page it links to says "a warehouse worker". One should change.
3. **"The little brass knob"** in the suggested opening describes a pencil drawing. Kept verbatim; an editor may want "the little drawn knob".
4. **The scene departs from `design/setting/an-open-door.md`** where the requirements' brief does (a receipt, not an envelope; no crossing-out). Confirm the brief governs.
5. **"Nothing to learn beforehand"** is stated as intent. The packet gives each player a page of rules; whether that counts as nothing is a Warehouse-lead call.
6. **Navigation renames** (WEB-ENG-15) and whether "Discover the world" should return to the hero as a third button.
7. **Route names.** `start/` and `start/scene/` are proposals; they become harder to change once shared.
8. PR reconciliation (#39, #42, #46, #48, #54), by whoever may fetch.

## Next executable step

Have the lead fetch, rebase this child onto the current `website/visitor-to-play`, and run CI for Firefox and WebKit. In parallel, give the fifteen scene pages to an editor and to one fresh reader with the matrix beside them, and record which ending each path's reader thinks is different and why. Then start WEB-ENG-05/06 as a `concepts.fsx` module on the same pattern, which gives "Who would you bring?" a real destination.
