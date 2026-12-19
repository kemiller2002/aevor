# Visitor to play: route and outcome matrix (WEB-ENG-18)

Covers what exists on `website/visitor-to-play-wave-a`: the narrated sample scene (ten paths) and both Play paths. The twelve character outcomes, the mechanics choices and the two archive orders are not built and have no rows.

- Expectations: `website/tests/visitor-to-play.matrix.json`, written apart from the generator's scene data (`website/encounter.fsx`).
- Exercise: `website/tests/visitor-to-play.mjs` walks each row in a browser without script, starting from the home page.
- Tested commit: `38cbb50a68c9102570e1319ffa0e91a44ed2941d` (source); fixture: the local `bash website/build.sh` output, at site base `/` and at `/aevor/preview/`.
- Browser: Chromium 158.0.8127.88 (Playwright 1.63.0), 2026-12-19. Firefox and WebKit: not run here.
- Evidence: `website/tests/results/visitor-to-play-chromium.json` (not committed; regenerate with the command in the checkpoint).
- Reviewer: none. Every "observed" cell is an automated observation. **No person has compared the endings.** The reviewer column of WEB-ENG-18 is empty for every row.

## Facts fixed before the branches

| Fact | Where it is established |
|---|---|
| The apartment door stands open and the friend asks that it stay so | Opening |
| The friend has packed a bag and means to go "somewhere without doors" | Opening |
| The receipt lies still while the drawn knob turns | Opening |
| What is behind the door, and why an open door matters, is never stated | Every page; her account is her account |

## Scene paths

Each path starts at `/` → "Try a scene" → `start/scene/` (one activation to the first decision).

| ID | First action | Fact or cost carried | Second decision | Route | Expected kind of ending | Consequence unique to this path (expected and observed in "What changed") | Observed |
|---|---|---|---|---|---|---|---|
| A1 | Examine the drawing | The hinge line bends while the receipt stays flat | Mark the hinge | `start/scene/examine/mark/` | Evidence kept, friend leaves alone | "measurement that repeated three times" | Reached; unique; pass |
| A2 | Examine the drawing | same | Watch the real doorway | `start/scene/examine/watch/` | Shared observation, leave together | "no longer the only witness" | Reached; unique; pass |
| B1 | Ask what happened | She says the knocking stopped when she opened the apartment door | Ask about the first knock | `start/scene/ask/first-knock/` | Evidence kept, friend leaves alone | "dated account in her own hand" | Reached; unique; pass |
| B2 | Ask what happened | same | Help her leave | `start/scene/ask/help/` | Trust kept, evidence left behind | "believed her without asking for proof" | Reached; unique; pass |
| C1 | Tear the receipt | The intact drawing is lost; one scrap knocks | Keep that scrap | `start/scene/tear/keep/` | Something carried away, trust strained | "half a drawing that knocks" | Reached; unique; pass |
| C2 | Tear the receipt | same | Leave both behind | `start/scene/tear/leave-both/` | Trust kept, evidence left behind | "nothing in your hands" | Reached; unique; pass |
| D1 | Leave with her | The evidence stays upstairs | Warn a neighbor | `start/scene/leave/warn/` | A third person involved | "promised to leave the door open" | Reached; unique; pass |
| D2 | Leave with her | same | Get her into the street | `start/scene/leave/street/` | Trust kept, evidence left behind | "outdoors for the first time in three days" | Reached; unique; pass |
| E1 | Close the door | The real latch lifts while the drawn knob is still | Reopen it | `start/scene/close/reopen/` | First-hand observation, trust strained | "watched you shut her in with it" | Reached; unique; pass |
| E2 | Close the door | same | Hold it while she takes the fire escape | `start/scene/close/hold/` | First-hand contact, friend out another way | "felt the thing push" | Reached; unique; pass |

Seven kinds of ending across ten paths (the requirement is three). For every row the suite also observed: three stated outcomes (what changed, what stays unknown, what another person might do); the narrated-sample label and no roll; back to the second decision (link and browser back); start again; share the start; continue to a character (`characters/#others-could-title`) and to a session (`start/`).

Automated comparison of the endings: all ten narratives and all thirty outcome statements differ; no pair shares more than 60% of its vocabulary; no path's unique consequence appears on any other page of the site, or in any title, description, path or link text.

## Play paths

| ID | From | Activation | Route | Expected | Observed |
|---|---|---|---|---|---|
| P1 | `start/` | "I want to play" | `start/play/` | Solo scene, a character prompt, the player's introduction to the Warehouse, a way to pass the GM page on | Reached; pass |
| P2 | `start/` | "I want to run a game" | `start/run/` | The trial target stated as unobserved; preparation "not yet measured"; kit "not available yet"; invitation text; relative link to the player page | Reached; pass |
| P2a | `start/run/` | "The Warehouse That Remembered, for players" | `adventures/the-warehouse-that-remembered/` | Play or run is the first action; "What it asks" precedes the overview; no trial role named | Reached; pass |

## Negative controls (each applied to the built output, run, then reverted)

| Control | `visitor-to-play.mjs` | `verify.fsx` |
|---|---|---|
| Outcome written into an ending's title | Fails `v2p-no-leaked-outcome` | Not detected (by design: it has no outcome list) |
| A choice pointing at a route that does not exist | Fails `v2p-path-reaches-ending`, `v2p-no-broken-route` | Fails (missing target) |
| "Back to your first decision" removed from a step | Fails `v2p-return-route`, `v2p-path-reaches-ending` | Not detected |
| A download link added to the GM page | Fails `v2p-no-download`, `v2p-no-internal-material` | Fails (download offered) |
| GM text inserted into the Warehouse page | Fails `v2p-no-internal-material` | Fails (internal trial material) |
| One ending copied over another | Fails `v2p-endings-distinct-text` and two uniqueness checks | Not detected |
| `noindex` removed from a new route | Fails `v2p-noindex` | Fails |
| A script added to a new route | Fails `v2p-no-added-script` | Fails |

Not run as controls: stale specimen (no specimen is involved in these routes); preview, approved and withdrawn starter-package states (no package exists to switch).
