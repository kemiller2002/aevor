# Visual remediation V01 — Aevor editorial identity and real interior pages

Owner direction: the website must not resemble the other Echelon sites. Layout first; no cinematic hero work. Baseline main 928a638cfb8264bfd6964067997389329f771f05 deployed in run 48571558280. L01/L02 improved infrastructure but did not satisfy the visual intent. PR #18 is a separate draft testing/specimen increment; preserve its work, reconcile overlapping tests before either is merged.

This branch changes the actual website, not only requirements or tests:
- Brand-owned provisional text wordmark using the current display font, brass accent and tracked uppercase; no logo or imagery claimed approved. Aevor-specific local identity CSS only; no generic component selector, shared CSS copy, runtime or token override.
- The World is now an editorial atlas: three regions (contextual navigation, curated feature content, field-note sidebar), using released Forma documentation, prose, surface and statement composition. New real /world/chicago/ and /world/hidden-knowledge/ article routes share generated local navigation, and include functional section outlines and links.
- The Game becomes a learning-guide composition with real anchor navigation, a worked scene and explanatory article. Existing homepage hero and copy remain unchanged; the wordmark is shared.
- Both themes, static rendering, noindex, original artwork gate, existing routes and footer preserved. No fake search, theme selector, playable demo, or empty sections.
- Copy expands existing website pages and approved declarative direction (design/declarative-roleplaying.md). New scene text is labeled illustrative; no new historical claims, finalized mechanics or canon introduced.
- The World and Game declare documentation layout for the actual three-region contract. Page-specific semantic choices belong in Aevor; shared geometry and responsiveness remain in Forma.

## Visual acceptance gate

Compare the baseline actual deployment with this candidate at 1440, 1920, 390 and 320px in Midnight and Archive. Evaluate masthead recognition, hierarchy, reading rhythm, contextual wayfinding, useful whitespace, distinctive publishing character and legibility. Screenshot evidence is necessary but automated pass does not itself establish visual quality. The existing CI matrix captures full pages; new tests exercise real local navigation and geometry at 320/1440px. No actual screenshots or browser checks have been run in the authoring environment. Require CI and owner visual review before merge. Reconcile PR #18's test-only changes rather than overwrite them.

## Unresolved work

Forma 1.3.1 has only the compact header. The opt-in two-tier editorial masthead is tracked in forma#224 and must be implemented, verified, released and pinned before Aevor consumes it. Do not copy generic header CSS into Aevor. Brand-specific wordmark is a candidate, not final trademark/identity approval. Theme selection depends on forma#223; no dead control. Artwork and final hero deferred. The current Aevor PR provides visible progress independent of those upstream changes. Keep this remediation open until the actual masthead, editorial layout and visual acceptance gate are satisfied. No launch approval or commercial license implied.
