# Visitor to play · December 20, 2026 · Who sets the date?

Website lead review of 35f547efa9a0532fa4cf864cea3c2660127dfdc1. Continued 33287fafde591fd0e66a1ce38662e5b7947b6bab without a reset. Baseline 98ee2073ff2b7a8f281b94369e89a26d36401873. Main b3e4a4b7417215c753fcfe6adfec739036b3a57a includes the earlier integration. Read the current requirements, queue, owner decisions, art policy, descriptive baseline and build notes. Compared the five open PR heads and changed paths to the [integration record](checkpoint-55638a5.md). No new overlap. Keep #39 4766b6a editorial guidance, #42 ea1622d canonical specimens, #46 013259b inspiration, #48 0d1e032 Midnight and #54 6070b22 worked examples and fiction as reconciled.

## Change and route matrix supplement

WEB-ENG-09/10. The GM page used to propose evenings before asking the reader to wait. Ask about interest today. Once the kit exists, agree on who runs it and give a player the option to coordinate. Leave the selectable invitation, player introduction and release gates intact. [Phone view](evidence-35f547e/invitation.png).

| Start and action | Expected and observed |
|---|---|
| start/run/#invitation → offer to organize | start/play/#group-title brings the player offer into view. Reload preserves the destination. |
| Back → follow the player introduction | Returns to the GM page. The separate player link reaches adventures/the-warehouse-that-remembered/. No download or scheduling form. |

WEB-ENG-01–08 and 11–16 retain the [route matrix](route-outcome-matrix.md). Read the ten observed Chromium endings in pairs. Each preserves a different consequence, including measured evidence versus a second witness, a written account versus immediate trust, keeping versus abandoning the torn piece, warning a neighbor versus silence and watching the latch versus holding it. The [fresh visitor protocol](visitor-review.md) remains unrun with people.

## WEB-ENG-17–20 · Local evidence

Reconstructed branch sources from GitHub. .NET 10.0.404, Forma 1.6.0 with pinned hashes. bash website/build.sh passed 43 pages, ten card checks and five synthetic kit states. bash website/build-specimen.sh passed 18 art slot cases and 43 pages. bash website/tests/negative-controls.sh caught all five mutations. AEVOR_SITE_BASE=/aevor/preview/ AEVOR_COMPOSITION=site dotnet fsi generate.fsx pages nested and dotnet fsi verify.fsx nested verified 43 pages in a separate output copy. The documented preview address still returned 404. The workflow mentions the old host, neither CNAME path was available and live Pages configuration remains unverified. No canonical URL assumed.

Ran npm ci in website/tests. The pinned Chrome download failed. Used local headless Chromium 158.0.8127.0, Firefox 155.0 and WebKit 26.6 with missing Linux libraries extracted locally. No package changes. First run targeted the heading instead of its parent section and timed out. Corrected the selector. WebKit initially measured the heading below the viewport on immediate reload. Wait for navigation to settle and check the heading before and after reload. No scripted scrolling to the destination. All three engines passed the final checkPlay function in isolation (18/18 each) and a separate 320px nested keyboard walk with reload, Back and player link. The nested WebKit walk passed after waiting for layout.

On the same generated site, node visitor-to-play.mjs passed 212/212 per engine after the selector correction, before adding the extra scroll-settling assertion tested separately above. node journeys.mjs passed 42 routes × 320, 375, 390, 768, 1024, 1440 and 1920px per engine, all 12 pitches, three mechanics choices, both Archives orders and the world circuit. Captured six temporary Chromium views. Retain the changed invitation here and the earlier unchanged evidence in the integration record.

Next step for regression review: obtain the final per-engine reports from unrestricted node browser-acceptance.mjs on this candidate. All three started, none reported a final result at checkpoint time. Do not infer legacy or full CI acceptance from the journey checks.

## Adoption handoff and next action

[Decision and sibling ledger, tests and status](https://github.com/kemiller2002/aevor/blob/a8e8adf9e2d4e7b30165f93e34923dc3dc15b761/research/market/adoption-to-table/DECISION.md). W1.2d retains the print example. Compare setup from a phone through physical play, including failed attempts, cutting and concealed draws before selecting a variant. A player organizer is an option, not evidence of higher adoption. Physical printing, real phone selection, assistive technology, scheduling and actual return remain untested. The follow-up session is unwritten. No Warehouse, art, history, Virtual or infrastructure changes, release, data collection or outreach. Keep priorities 2–8 in order pending review.
