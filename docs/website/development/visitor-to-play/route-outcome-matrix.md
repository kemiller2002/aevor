# Visitor to play: route and outcome matrix (WEB-ENG-18)

## December 19 integration

Tested website source `55638a532ec763b7edf86e56a331c82e56a799d0`. See [checkpoint](checkpoint-55638a5.md) for commands and scope. The lead ran the generated pages with scripts off. [Independent AI review](visitor-review.md) distinguishes the endings. Human interpretation remains open. The old control table at the end records the initial Wave A experiments only.

## Additional route and outcome checks

The lead compared each opening decision in the source. The browser walk starts from Characters, follows each motive and reloads each fragment. It requires three lines, two questions, selectable text, twelve distinct pitches and twelve distinct decisions. The browser checks structure and uniqueness. The following semantic comparisons come from reading those outcomes.

| concepts/ fragment stem | -a observed | -b observed |
|---|---|---|
| investigation | Choose between two versions of the client | Phone the sister or reach her flat |
| medicine | Call a doctor or follow the pulse | Disclose a missed entry or demonstrate the pulse |
| bootlegging | Sell another case or risk the guarantee | Unload in public or risk the springs |
| archaeology | Show the book or wait for another shadow | Confront the curator or retrieve the book |
| magic | Ask the trunk or let the audience choose | Search backstage or open it in public |
| railway | Halt the train or observe from shore | Compare opposite banks or retrace the rails alone |

| Route and action | Expected and observed |
|---|---|
| play/#spend | 16 rises to 26, two Resolve remain, partner boards |
| play/#save | Train leaves, telephone available, all three retained |
| play/#clarity | Discard a card earlier, travel on an unconfirmed inference |
| archives/#times then #equipment and reverse | Both reach Compare. Hint and reading closed until activated. Freight 35 at 8:12 fits the repair interval. 7:41 and 7:42 do not coincide. See [dependency map](archive-map.md). |
| world/#reach | City → field → workshop → crossing → audience → city. Each stop links to its own adventure premise. |
| starter/player.pdf | Unavailable path gets branded 404. Menu returns to Play without a download. |
| play/combat/, world/hidden-knowledge/, characters/isaiah-brooks/, stories/the-door-to-villefranche/ | Static examples and cross-links passed the Chromium example checks. |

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
| C2 | Tear the receipt | same | Leave both behind | `start/scene/tear/leave-both/` | Trust kept, evidence left behind | "her bag and neither scrap" | Reached; unique; pass |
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

## Historical Wave A negative controls (each applied to the built output, run, then reverted)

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

The integration reran five faults in isolated output with tests/negative-controls.sh, including a stale card. tests/kit.fsx covers preview, synthetic approval, wrong version, changed bytes and withdrawal.
