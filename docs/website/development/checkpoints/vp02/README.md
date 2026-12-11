# VP02 checkpoint: cinematic composition, S0 and S1

Date: 2026-12-11. Branch `claude/aevor-website-dev-ix19g9`, PR #29.

## Status

| Item | Status |
|---|---|
| VP-REF-001 archive | **Implemented and technically verified.** Committed byte-exact in `976d612`; SHA-256 and git blob re-checked. Nonpublication design study. |
| S0 baselines and capability inventory | **Implemented.** See `baseline/` and `forma-assessment-and-css-matrix.md`. |
| S1 specimen, desktop and mobile, both themes, interior page | **Implemented and rendered.** **Technically verified in Chromium (local emulation)**, with Firefox and WebKit in the PR #29 `specimen` CI job, except deviation D1. **Not visually reviewed by the owner. Not deployed.** |
| Flexibility proof | **Technically verified**: identical served HTML (SHA-256 `8e5f1d2f…` in both runs), different composition. |
| Art | **Blocked**: 0 of 198 manifest assets approved (OD-WEB-006). Fixtures only. |
| Owner decision | **OD-WEB-010 open** |

## Reference

- Locator: `artwork/originals/VP-REF-001.png`, 1536×1024, 2,813,013 bytes.
- SHA-256: `e26d4f247690831029fef863db7180ab789d16d1f849b0512bd65daad4d59250`.
- Blob: `c324159637e145fba89089fe57f43d74192903ab`.
- Register: `docs/website/visual-design-study-archive.md`.
- Not regenerated, not used as a generation input, not referenced by any build.

## Baselines (`baseline/`)

Captured 2026-12-11 14:09 UTC, Chromium 158, at 1536×1024 and 390×844 in both color schemes, with `website/tests/vp02-baseline.mjs`:

| Site | Masthead at 1536 | Masthead at 390 |
|---|---|---|
| Aevor live (`aevor.kevinmmiller.us`, editorial composition, before the PX02 deploy finished) | 275 | 280 |
| Limen (`limen.echelonfoundry.com`) | 69 | 145 |
| Forma (`forma.echelonfoundry.com`) | 72 | 116 |
| Echelon Foundry (`echelonfoundry.com`) | 69 | 107 |

## Specimen geometry (`specimen/geometry.json`, Chromium)

| Region | VP-REF-001 / requirement | 1536×1024 | 1440×900 | 390×844 |
|---|---|---|---|---|
| Masthead | 74; 64–88 desktop, 56–72 mobile | 69 | 69 | **69** (was 113; D1 resolved by Forma 1.6.0) |
| Hero | 441 high; 410–500 band | 69–540 (471) | 69–503 (434) | copy first, then a 4:3 media band |
| Heading | 2–3 lines; 2.25–2.75rem on mobile | 2 lines | 2 lines | 2 lines |
| Primary action in first view | yes | bottom 497 | bottom 463 | bottom 516 |
| Gateways | y 547–807, 88–92% wide | 581–834, 90% | 544–797, 92% | stacked, 91.8% |
| World opening | y ≈ 839 | 874 | 837 | 1688 |
| Horizontal overflow | none | 0 | 0 | 0 |

The interior page (`world/`) uses the same compact masthead with no hero. Its h1 is at 159px on desktop and 317px on mobile, below the local navigation.

**Viewport matrix.** 320×568, 375×667, 390×844, 430×932, 568×320, 844×390, 768×1024, 1024×768, 1440×900, 1536×1024 and 1920×1080, for home, `world/` and one dossier, in both themes. That is 66 captures, all with 0px horizontal overflow (local, not committed; reproduce with `vp02-capture.mjs`).

## Tests

- **Specimen, Chromium (local):** 2153/2166 checks. The 13 failures are all `masthead-density` (D1: 113px against the 72px cinematic limit, one per route). The check count matches the editorial suite: the editorial-only centred-masthead checks are replaced by `layout-masthead-start` for the compact masthead, and that new check was negative-tested (reversed header order fails).
  - Coverage includes `axe-wcag22aa` (contrast among other rules), text spacing, 200% text, page zoom, source order, focus indicator, skip link, touch targets, no-script, reduced motion, theme control and horizontal overflow.
  - **Not covered:** forced colors. `cinematic.css` has forced-colors rules, but no automated check exercises them, so they are untested.
  - One earlier run crashed with a Playwright protocol error ("Not attached to an active page") in a navigation check. It did not recur in two later runs and is recorded as an unexplained flake.
- **Editorial (deployed composition), Chromium:** 2166/2166 after the shared test changes.
- **Firefox and WebKit:** the PR #29 CI `specimen` job. It is non-blocking, never deploys, and fails visibly on D1.
- **Run timing:** the final CSS change (the gameplay fixture label moved to the start side) came after the local acceptance run. CI on the pushed head covers it.
- `acceptance-chromium-specimen.json` holds the per-check results.

## Performance (`perf-specimen.json`, `perf-editorial.json`)

These are lab emulation figures, not physical devices: Chromium, 390×844 at DPR 3, cold cache, 150ms RTT, 1.6Mbps down, 4× CPU slowdown, three runs.

| Build | Route | Transfer (median / worst) | Images | LCP (median / worst) | CLS |
|---|---|---|---|---|---|
| Specimen | home | 278 / 278 KiB | 0 | 1628 / 1640 ms (Midnight); 1640 / 1656 ms (Archive) | 0 |
| Specimen | world/ | 276 / 276 KiB | 0 | 1608 / 1620 ms | 0 |
| Editorial | home | 261 / 261 KiB | 0 | 1528 / 1544 ms | 0 |

These meet the ≤1MiB first-view, ≤2.5s LCP and ≤0.1 CLS targets, but **only without art**. The hero ≤500KiB budget is untested because the specimen loads no image. Performance must be measured again at S2. The local server does not compress, so transfer equals uncompressed size.

## Flexibility proof (`flexibility/`)

`tests/specimens/vp02-contrast.css` is appended to the served `cinematic.css` through Playwright routing. The result: the scene becomes a framed plate on the start side, the gateways become a stacked ledger, and the continuation becomes a centered column. The served HTML hash is identical in both runs. This is a development-only contrast specimen, not a candidate.

## Diagnostic (`diagnostic/`)

Grayscale captures show the hierarchy holds without color: headline, then actions, then gateway titles.

## Limitations

- No art. Every visual judgment about the scene is provisional.
- No physical iOS or Android device, and no VoiceOver or TalkBack testing.
- Emulation only, and only Chromium locally.
- Not reviewed by the owner.

## Deviations and decisions

See `deviations.md` (D1–D9) and OD-WEB-010 in `owner-decision-queue.md`.
