# Visitor to play • December 20, 2026 • GM preparation

Website lead review. Continued e9ddc2d91fc471d0fc44a49ff578ffed20131578 from baseline 98ee2073ff2b7a8f281b94369e89a26d36401873. Current main b3e4a4b7417215c753fcfe6adfec739036b3a57a already includes that candidate through PR #62. Nothing merged or published in this pass. Verified the five still-open PRs against the [recorded integration](checkpoint-55638a5.md). #39 4766b6a and #46 013259b cover editorial and inspiration requirements. #42 ea1622d touches specimens, #48 0d1e032 appearance, #54 6070b22 fiction and worked examples. No superseding changes in their heads. Retain the integrated versions. The documented old host returned HTTP 404 on December 20. The workflow still references it and neither CNAME path was present. No confirmed replacement or live Pages settings. Keep relative links.

## Candidate f52ff914beb60bb2eb99a8bbfa8554fe26513382

- WEB-ENG-01–08 and 11–16 retain the [outcome matrix](route-outcome-matrix.md). The homepage goes directly to Isabel or Play. No new scene, route, script or asset. Midnight, noindex, publication hashes and the unavailable kit stay in force.
- 09–10. From start/play/ follow the preparation link to start/run/#asks-title. Open “How much would I need to print and cut?” with Enter. Expect four players plus GM, 24 sheets with roles chosen ahead, 26 with all six available, including ten opaque sheets for 60 cards. Session length excludes prep. Space closes it with focus retained. Follow the unchanged player link and return. The estimate stays outside the invitation. Source is the public-safe setup on page one of W1.2c at 1c84eea. Recheck quantities if the kit changes.
- 17–20. Prior [review protocol](visitor-review.md) and outcome matrix still apply. [320px keyboard view](evidence-f52ff91/preparation.png) from the local nested run. No human observations or conversion claims.

## Evidence

Reconstructed pinned GitHub sources locally. First assembly split wrapped base64 in the middle of groups. The artwork gate correctly failed. Decoded cleanly, verified hashes and rebuilt. Discarded tests run over a changing output directory. Used independent copies thereafter. .NET SDK 10.0.404, pinned Forma 1.6.0, npm ci in website/tests. Chromium 158.0.8127.0 (local headless alternative after the pinned Chrome download failed), Firefox 155.0 and WebKit 26.6. No project dependency changes.

| Test | Expected and observed |
|---|---|
| bash website/build.sh, bash website/tests/negative-controls.sh | Verified 43 pages including 404, ten card checks and five synthetic kit cases. Detected broken link, stale card, forbidden material, download and missing return. Final clean dist matched the CSS-corrected test copy byte for byte. |
| node journeys.mjs, all three engines before the scoped CSS correction | 42 routes × seven widths (320/375/390/768/1024/1440/1920), 12 pitches with different first decisions, three mechanics choices, both Archives orders and the five-stop world circuit passed. Captured six temporary Chromium views. |
| node visitor-to-play.mjs, final build, no script | 210/210 per engine. All ten paths, outcomes and exits, player and GM handoffs, invitation integrity, keyboard and touch checks passed. |
| layout-typography.mjs source order and alignment functions | All 30 assertions per engine passed after correction across Archives, Play, World, Villefranche and the GM page. |
| AEVOR_SITE_BASE=/aevor/preview/ AEVOR_COMPOSITION=site dotnet fsi generate.fsx pages nested, dotnet fsi verify.fsx nested | 43 verified pages. Local 320px no-script reduced-motion walkthrough in all three engines passed preparation deep link, reload, Enter, containment, Space, player introduction and Back twice. |

Initial failures: Chromium and WebKit measured collapsed text beyond the following heading. Scoped display:none to the closed preparation body. Chromium and WebKit also stalled on the post-collapse link click. Scroll the target into view before the same real click and navigation check. The keyboard test only expected anchors and treated the new tab stop as null. It now identifies the native summary by parent ID and checks every tab stop through the last link. No acceptance threshold changed.

ROUTES=start/run/ node browser-acceptance.mjs in Chromium initially passed 361/362. After the correction it passed 362/362. The Firefox and WebKit targeted acceptance jobs started on pre-fix copies, so only the separate final checks above count for them. No full legacy acceptance or specimen claim.

## Adoption and next action

[Decision memo and sibling ledger, tests and plan](https://github.com/kemiller2002/aevor/blob/c8836192e090617401e8cd9b7167e54c20b5b389/research/market/adoption-to-table/DECISION.md). Check selective printing before deciding which Warehouse format costs less work. A four-player comparison with all roles can use 24 sheets or 28 with redundant lists, against 26 standard. Retain a complete first evening and prepare a runnable follow-up before measuring actual return. No Warehouse edits or participant work.

Next run: check current heads first. On fresh builds run the unrestricted browser-acceptance.mjs sequence in each engine, including the older pages, and check the specimen. Physical printing, real phone copy, assistive technology, comprehension, scheduling and repeat play remain unverified. Keep expansion 2–8 in order pending review. No deployment, domain changes, kit release or outreach.
