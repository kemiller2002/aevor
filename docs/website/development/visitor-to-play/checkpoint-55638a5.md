# Visitor to play · Integration 2 · December 19, 2026

Candidate `website/visitor-to-play` advanced from 27def141d59b8f91ff396c0a7a23d93829a5add8, which already contained the Wave A child above baseline 98ee2073ff2b7a8f281b94369e89a26d36401873. No reset. Integration afd7fb023b97f5cea51ed2b494b4e2ecf035b299, tested site source 55638a532ec763b7edf86e56a331c82e56a799d0. Both verified by remote head and file readback. Main c3c4c16459d024a8e6fc81fc7a34944f0cad34f0. The December 18 expansion instructions match a4cc82d0.

## Reconciliation

All five PRs open when inspected. Compared patches and candidate files. No changes to PR branches.

| PR and head | Integration decision |
|---|---|
| 39 · 4766b6ac4a4ad19af36321ce1c6b43a7df380214 | Requirements only. Remove unsupported timing and learning claims. |
| 42 · ea1622d710c4e9ca13e36c30022c53b3d3e3f95a | Overview pair and tests already present. Kept the current canonical renderer and checks. The newer mark reads Aevor. Prototype context belongs in surrounding text. |
| 46 · 013259b17bfabb24c668eb718d307e07f33b7197 | Requirements only. Connect the existing character prompts and adventure premises to new decisions. |
| 48 · 0d1e0324494d03807d03ff0e522fd3fa6873a2b6 | Adapted Midnight shell, CSS, builds, verifier and browser checks. Dropped the Wave A assumption of one script. OS preference coverage stays. |
| 54 · 6070b22cbc1286ad50d7f9fe09695af810b3f8dc | Reused the candidate story, combat, character, procedure and editorial changes and example checks. Preserved current Play content, linked examples and named the older prototype separately. No fiction source edits outside website. |

## Requirements and ownership

- 01–04 and 15–16. Web lead integrated generator, navigation, hero and encounter. The wordmark serves Home and About remains in the footer. All compositions now share destinations because the former editorial build had broken campaign and adventure links. Fixed continuity B1/B2/C1/C2/D2 after [independent AI review](visitor-review.md). The 320 × 568 opening originally put the first choice at y=855. Shorter prose and spacing put it at 473–526 in Chromium. Hero headline, lead, art and body remain. Buttons precede supporting copy.
- 05–06. Concepts writer supplied six trades and twelve linkable motives plus a blank prompt. Recurring characters and trial roles are separate. No forms, storage or import.
- 07–08. Mechanics editor used W1.2a efb6ed10f0bf19383af908cdc50058d426f3e9ef for the train. World and Agency specimens use the-missing-piece and a-moment-of-clarity. Spending, keeping and using a card earlier are separate comparisons. The platform example uses its own five-Resolve prototype. Procedures, observation limits and the continuing rescue have different outcomes.
- 09–10. Matched player and GM wording. Disclose printing, cutting, possible die sharing, unmeasured preparation and the trial target. Selectable invitation includes availability and duration. A separate relative player link avoids a guessed host. Only preview renders. Synthetic approval tests do not authorize distribution. The build still rejects downloads and the old synthetic path leads to the branded 404 and Play.
- 11–14. Archives editor prepared [FINCH-17](archive-map.md). Both files are public within one page and rely on no secrecy. World links five scales to distinct adventure premises.
- 17–20. Lead ran the [matrix](route-outcome-matrix.md). Independent AI review and a proposed fresh visitor protocol are recorded separately. No participant sessions, behavioral claims or deployment.

## Evidence

Local generated output, .NET 10.0.404, Forma 1.6.0 verified by build hashes, Playwright 1.63.0. The default Chromium download failed. Used Chromium 158.0.8127.0 from a local npm browser binary, Firefox 155.0 and WebKit 26.6 with local runtime libraries. No added site dependencies. 

- `bash website/build.sh` and `cd website/tests && npm ci`. Verified 43 pages including the 404, 10 canonical card checks and five synthetic kit checks. Retained the per-hash art gate. An incomplete local source copy initially missed the campaigns fragment. Restored it from branch head. Fixed F# route indentation and removed a duplicate card test introduced during patch reconciliation.
- `bash website/tests/negative-controls.sh` on isolated output failed as expected for a broken route, stale card, synthetic private marker, unavailable download and missing Play return. Clean output passed. A marker scan cannot certify all possible prose safe.
- `BROWSER=<engine> node visitor-to-play.mjs` and `BROWSER=<engine> node journeys.mjs` from website/tests with scripts off. Root and nested /aevor/preview/ builds. Widths 320, 375, 390, 768, 1024, 1440 and 1920 on all 42 content routes. Branch walks at phone size. The three browser versions are desktop engines with emulated viewports.
- Targeted local Chromium calls into browser-acceptance.mjs covered axe WCAG tags and 200% text overflow on home, Play, concepts, Archives, World, combat, story, hidden knowledge, Isaiah and GM. PR 54 examples at 320 and overview pair at 320/390/1440 passed. Earlier editorial composition generated and verified 43 pages.
- Chromium 390 × 844 evidence under [evidence-55638a5](evidence-55638a5/). [Entry](evidence-55638a5/entry.png), [choice](evidence-55638a5/choice.png), [consequence](evidence-55638a5/consequence.png), [character](evidence-55638a5/character.png), [invitation](evidence-55638a5/invitation.png), [paired clues](evidence-55638a5/paired.png). An early capture preceded hero decoding. Rechecked the image after load.

All three engines passed 203/203 Isabel and Play checks on each base. Both builds passed the expanded journeys in all three engines. The final test-only edit uses a bounded network-idle wait because Firefox stalled awaiting the font promise with scripts disabled. Reran root journeys on all engines and nested on Firefox after that edit. Chromium and WebKit had passed nested before the wait change. No site output changed.

## Handoff

Priority 1 at research/adoption-to-table 8b0cb2c33baa4ff6eb3d98e7b75a3fe50a60079d, research/market/adoption-to-table/. The one-evening invitation protects an existing campaign and gives a timing target. The Warehouse lead should retain the start sheet and closing question, compare physical handling before choosing a reduced print layout, and prepare a runnable follow-up before testing repeat play. No Warehouse, artwork, history or Virtual files changed. Priorities 2–8 stay in queue order pending review.

December 19 curl check of https://aevor.kevinmmiller.us/ returned HTTP 404. Website README and Pages workflow refer to this host. Neither root nor website CNAME was found on main. Current Pages settings and replacement domain are unconfirmed. No DNS or publication action.

Next run should inspect this checkpoint and the latest branch, run the entire browser-acceptance.mjs suite on an isolated generated build per engine, then check specimen and typography regressions. Full CI, physical phone selection, assistive technology, human comprehension, conversion and repeat play remain unverified. No participant contact authorized.
