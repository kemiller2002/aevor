# Visitor to play · Regression review · December 19, 2026

Continued website/visitor-to-play at 37823bda53a974f182c2666c72770c1766bd0718 without reset. Site source 4c34bf997236d2823c092801cba8e44f9c775e96, browser harness 6589197e55513dfcef22b215ddcc25101c52483c. Reviewed current main 884536e09493fdb6da759a04a954653fcc282ce3 and the December 18 queue. Baseline 98ee2073 and all five open PR heads and scopes match [the prior reconciliation](checkpoint-55638a5.md). #39 and #46 are documentation, #42 concerns overview cards, #48 Midnight, #54 combat and fiction. Kept the candidate integration. The old host https://aevor.kevinmmiller.us/ returned 404 again. The workflow and README still name it. No confirmed replacement, no absolute invitation URL.

## Changes and status

- WEB-ENG-01–08 and 11–16 retain the [outcome matrix](route-outcome-matrix.md), FINCH-17, fictional example boundaries and 42 content routes. Body type now carries the long quoted records and the opening line of the Villefranche story. The latter retains its larger size. The hero and artwork assignments are unchanged.
- 09–10. The player can now offer to organize one evening around the regular campaign, then take a GM straight to the work involved or use the group invitation. W1.2b specifies a die per player and allows the GM to share with one player. Both public setup lists use the same F# source. Kit remains unavailable.
- 17–20. Web lead regression pass. [Prior screenshots](evidence-55638a5/) predate this patch. The [visitor protocol](visitor-review.md) remains unrun with people. No enrollment, collection, deployment or release.

## Evidence and failures

Reconstructed pinned sources through GitHub, used .NET 10.0.404, hash-checked Forma 1.6.0 and npm ci in website/tests. bash website/build.sh passed 43 pages including 404, ten card checks and five synthetic kit states. Generated a separate /aevor/preview/ build with dotnet fsi generate.fsx and verified it. bash website/tests/negative-controls.sh detected all five intended faults. bash website/build-specimen.sh initially lacked the local SVG fixture. Restoring the repository fixture gave 18/18 and 43 verified pages. Also restored the oversized original to the local fixture set and repeated artslots.test.fsx, 18/18. No fixture added to site source.

The build preceded the typography fixes. Applied the final stylesheet to isolated copies as build.sh does. Invoked the actual acceptance functions through local runners. Chromium typographyChecks initially flagged the 18px phone quotes and the mixed story body face. Reran at 320 and 1440 plus blocked fonts, 798/798 across 42 routes. The previous footer check timed out after network idle fired before load on Magic and Discovery. Replaced the idle wait with a bounded check of visible images, retaining the keyboard and URL checks.


| Path or check | Expected | Observed |
|---|---|---|
| Root, node visitor-to-play.mjs | All ten different endings and exits, Play paths and five new checks | 208/208 per engine on the build before the CSS corrections |
| Nested /aevor/preview/ start/play/ | Selectable offer, relative preparation and invitation links, Back twice, consistent kit and die facts | 14/14 checkPlay per engine with corrected CSS |
| start/play/ footer, 320 and 1440 | Keyboard focus and Enter for all ten destinations, visible image readiness | 27/27 per width per engine after the fix |
| Root, node journeys.mjs | 42 routes at seven widths, 12 pitches, three mechanics, both clue orders, World | Passed per engine with scripts off before the CSS corrections |

Desktop Chromium 158.0.8127.0 (local npm binary after the standard download failed), Firefox 155.0 and WebKit 26.6. Added missing runtime libraries locally only. Used emulated widths. No script added to the site. After corrections, checksFor from browser-acceptance.mjs passed 636/636 in Chromium on start/play/, start/run/ and the player-facing Warehouse introduction. This included axe, text scaling, blocked fonts, header and footer navigation.

## Adoption handoff and next action

[Priority 1 decision](https://github.com/kemiller2002/aevor/blob/a4e8b028dc582c5443e0161525e41994d74c21fe/research/market/adoption-to-table/DECISION.md) and sibling SOURCES.md, TESTS.md and STATUS.md on research/adoption-to-table. PR #3 remains a proposal. A player offering to organize is a hypothesis. A scheduled date is distinct from returning to play within 28 days. Warehouse recommendation only: compare cutting effort and concealment with role choice held constant, keep a complete standalone ending and prepare a runnable follow-up before testing repeat play. No changes to the packet. Priorities 2–8 remain in queue order pending owner review.

Next run: start from this checkpoint. Run the full browser-acceptance.mjs sequence per engine on separate fresh builds, including the older pages. The targeted checks above do not establish a full CI pass. Physical phone copy, assistive technology, human comprehension, group adoption and return remain unverified. No participant work authorized.
