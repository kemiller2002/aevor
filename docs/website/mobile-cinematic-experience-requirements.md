# Aevor mobile-first cinematic experience and responsive acceptance contract

Recorded 2026-12-11 in response to the owner's requirement that the new visual direction work on mobile. Mandatory companion to cinematic-visual-production-requirements.md, visual-conformance-and-product-differentiation-contract.md, WEB-PX, WEB-FC and WEB-COPY. Mobile is a peer design target, not a desktop fallback. This specification adds proposed measurable targets and acceptance evidence; it does not approve imagery, new rules, final branding or release.

## 1. Mobile visual direction

- WEB-MOB-001 Preserve Aevor's cinematic and editorial character on phones. The mobile site must remain recognizably Aevor without relying on a wide desktop panorama, a specific image crop, a large centered wordmark or horizontal reading. Avoid a generic stack of app cards.
- WEB-MOB-002 Design mobile portrait alongside desktop from the first HTML/CSS prototype, not after completing desktop. Review mobile and desktop at each visual increment. Tablet and landscape layouts interpolate through appropriate CSS-driven reflow.
- WEB-MOB-003 Present content in this semantic sequence: compact brand/navigation; tabletop RPG identity and setting; headline and brief promise; real primary and secondary actions; scene or illustrative continuation as appropriate; eligible gateway links; further world/editorial material; footer. Use the same semantic markup on all widths. Decorative layers may change position or be omitted.
- WEB-MOB-004 The opening mobile composition shall communicate the same player promise as desktop. Use a deliberately composed mobile scene crop or separate approved portrait-oriented artwork where necessary. Do not simply center-crop a panorama until its intended focal subject disappears.
- WEB-MOB-005 Midnight and Archive must both be intentionally designed at mobile widths. Preserve subject expressions (editorial/atlas/occult), approved typography and meaningful contrast. Theme selection remains independent of page family.

## 2. Concrete mobile composition

These are starting values at a 390 x 844 CSS-pixel portrait viewport, default font size, browser content area. Adjust based on actual rendering. No fixed viewport height, pixel-positioned text, clipped content or suppression of accessibility settings to hit measurements.

| Region | Mobile target | Responsive behavior |
|---|---|---|
| Masthead | approximately 56–72 CSS px in collapsed/resting state, when content fits | tracked AEVOR text identity on left; labeled navigation disclosure or real compact wrapping links; utility only if functional; respect device safe areas |
| Opening copy | 16–24px horizontal safe gutter; copy precedes or shares the visual field | flexible width; avoid artwork under dense text unless contrast verified |
| Headline | approximately 2.25–2.75rem at 390px, with natural line breaks | clamp through public type roles; enlarge/reflow at user settings; no line-clamping |
| Primary action | target reachable in first viewport at 390x844, natural height >=44px preferred | full or near-full width on narrow phones; secondary action visibly distinct and wraps below if needed |
| Hero imagery | default copy-first composition with distinct mobile focal region beneath or behind copy; candidate 4:5 or 3:4 portrait source, or shorter 4:3 scene region when more effective | optional overlay/scrim, no fixed blank placeholder; exact ratio chosen by visual review |
| Transition | compact fine rule or small approved ornament | decoration may simplify or disappear; no obstruction |
| Gateways | single-column image-led editorial links at phone widths; image/text composition integrated | use 3:2 or 16:10 as starting ratio; no horizontal mandatory carousel; two columns only when legibility and targets fit |
| World/editorial continuation | one reading column, concise heading and lead | related image or marginal note appears next to relevant content in logical reading order |
| Footer | compact colophon and real links | wrap naturally; avoid unnecessary repeated tall branding |

- WEB-MOB-006 In the default 390x844 portrait viewport, target visibility of the headline, game identity, introductory promise and real primary action before the first scroll. At 320x568 and enlarged text, prioritize reflow, readable text and access to actions over arbitrary viewport targets. Report measured locations and justified deviations.
- WEB-MOB-007 The header should not occupy the first quarter of an ordinary phone viewport in its collapsed/resting state. Reconcile the earlier 25% reduction target in WEB-PX-LAY-003. At narrow widths, omit supplementary dateline/motto only if product context remains in actual page content. Use real native links or a verified Forma disclosure pattern.
- WEB-MOB-008 Avoid giant full-screen splash, mandatory intro, scroll-jacking, scroll-hijacking animations and decorative backgrounds that delay access to content. Keep the opening compact enough that the visitor can discover the next section quickly.
- WEB-MOB-009 No blanket equal-height mobile cards, detached tiny thumbnails, generic icon tiles or redundant buttons. Each gateway has meaningful image treatment, a clear title and concise description with a single real link. If fewer eligible destinations exist, recompose rather than reserve empty slots.
- WEB-MOB-010 Allow the mobile composition to differ from desktop visually through CSS, responsive media and approved variants, not duplicate mobile HTML, viewport-dependent F# rendering or JavaScript layout measurements. Maintain reading and focus order. Use released Forma contracts; extend only verified reusable gaps.

## 3. Navigation, controls and touch

- WEB-MOB-011 All primary destinations remain discoverable without hover. If the released navigation disclosure is used, it must communicate its expanded state, support touch and keyboard, preserve meaningful accessible labeling and focus behavior, and provide a usable no-script path. Never introduce an inactive hamburger or search control.
- WEB-MOB-012 Prefer 44x44 CSS px touch targets for primary navigation and action controls; comply with applicable WCAG 2.2 AA minimum target size and spacing. Prevent closely packed small icon controls, accidental activation and overlapping hit regions. Icons support labels rather than replace unclear actions.
- WEB-MOB-013 Do not depend on hover to expose text, card effects, menus, context or actions. Provide accessible touch/focus equivalents. Support native scrolling; avoid custom swipe-only or drag-only navigation.
- WEB-MOB-014 Avoid persistent bottom bars or tall sticky headers unless an actual need and obstruction tests justify them. Focused elements, anchor targets, expanded menus and game controls remain visible in short landscape viewports and when browser chrome or an on-screen keyboard reduces the available space.
- WEB-MOB-015 Theme preference controls, when available through released Forma, must be usable with touch, keyboard and assistive technology. Midnight, Archive and System labels are visible or properly named; preserve preference across routes and correctly handle first paint and storage failure.
- WEB-MOB-016 Provide usable link, button, focus, selected, disabled, error and loading states at mobile widths; distinguish state without color alone. No functionality implied by decorative ornamental elements.
- WEB-MOB-017 Support direct links, browser back/forward, scroll position and refresh. Do not force orientation, prevent pinch zoom, disable browser text resizing or intercept platform gestures.

## 4. Interior page requirements

| Family | Mobile composition |
|---|---|
| Atlas / World | concise opening; compact topic index; single-column map or image plate with accessible explanation; actual related links |
| Article / occult | readable title and lead early; contextual outline near start if useful; marginal notes moved into logical reading flow; diagrams readable through alternate detail/text |
| Characters / dossier | name, role, hook; approved portrait if available; narrative and representative actions; no empty image region; real sheet link only if ready |
| Adventures | immediate human hook; image where approved; concise logistics and available actions; no GM secrets |
| Game / cards | readable lesson, scene and full-size card specimen; avoid rendering physical card faces as tiny unreadable images; explanatory text and real actions |
| Library / equipment | compact category links, readable reference entries, responsive facts; tables reflow where meaningful or use labeled scroll region only when two-dimensional data requires it |
| Playable encounter | scene, legal choices, resolution, consequence, replay/exit in natural flow; action controls reachable and feedback announced |
| Starter | clear sequence of actual downloads and setup instructions; usable files on phone; no mandatory desktop handoff |

- WEB-MOB-018 Each page family receives an intentional mobile design and representative actual rendered evidence before being considered complete. Do not apply the cinematic hero to every interior route.
- WEB-MOB-019 Contextual navigation and outlines remain accessible without displacing the entire initial viewport. Where a disclosure is justified, use real accessible released components; move optional marginal notes into reading flow without duplicating content.
- WEB-MOB-020 Diagrams, maps, cards and tables remain legible. Provide accessible text/structured alternatives, zoom/detail views only if functional, and no mandatory horizontal scrolling for ordinary prose or controls. A bounded labeled horizontal region is acceptable only for genuinely two-dimensional content.
- WEB-MOB-021 Playable encounters require no desktop, mouse, hover or external app. Implement actual legal actions in F# domain code, Limen browser boundary and Forma controls; test touch selection, state feedback, replay/reset, interrupted loading and orientation changes. Retain static worked fallback.
- WEB-MOB-022 Printable resources and starter downloads must be reachable and identifiable on phones with compatible file formats and actual availability. Folio print output and mobile HTML serve distinct purposes; do not substitute PDF for all mobile reading.

## 5. Artwork, media, performance and motion

- WEB-MOB-023 Every hero/gateway/art brief records mobile focal subject, safe crop, text-safe region and expected aspect range. Review 320/390/430 and landscape crops; request separate mobile composition only when an existing approved source cannot serve. Preserve artwork provenance and approval for all derivatives. Never treat the study as approved image input.
- WEB-MOB-024 Prefer responsive picture/srcset/sizes or equivalent documented media selection, appropriate modern formats with fallback, intrinsic dimensions and lazy loading below the fold. Do not download full desktop layers or unused alternate-theme assets on mobile merely to hide them with CSS. Check actual network requests and theme switch behavior.
- WEB-MOB-025 Text, navigation and primary actions must be available while artwork loads or fails. No renderer, WASM startup or full-resolution asset download gates reading the homepage. Retain intentional no-image and no-script compositions.
- WEB-MOB-026 Measure representative mobile cold load under documented network/CPU conditions. Proposed initial hero derivative <=500 KiB where quality permits, total first viewport transfer <=1 MiB (excluding documented unavoidable browser/cache effects; record actual transferred bytes including CSS/fonts/scripts), LCP <=2.5s and CLS <=0.1 in representative lab runs; INP <=200ms is a field target where measured. These are proposed budgets, not established performance claims. Record device, browser, network, throttling, run count and exceptions. Do not degrade text/art quality merely to report a pass.
- WEB-MOB-027 Font loading must not leave a blank page or illegible fallback. Use approved self-hosted typefaces, appropriate subset/preload strategy where supported, verify fallback and layout shift, avoid loading unused fonts. Do not introduce third-party trackers or unnecessary runtime.
- WEB-MOB-028 Initial implementation is static. Future motion uses reduced-motion preference, pause where applicable, no autoplay audio, no mandatory motion or gesture, offscreen/background suspension and low-power fallback; verify device heat/frame pacing where practical. Keep the actual approved static experience when graphics fail.

## 6. Verification matrix and mandatory mobile gate

| Environment | Minimum evidence |
|---|---|
| 320x568 portrait | small phone, no clipping, usable actions and navigation |
| 375x667 and 390x844 portrait | ordinary phone, initial-view hierarchy, full page and interaction |
| 430x932 portrait | larger phone, focal crops, no unnecessary desktop switch |
| 568x320 and 844x390 landscape | short viewport, navigation/controls not obstructed |
| 768x1024 and 1024x768 | tablet portrait/landscape composition, touch and optional rails |
| Desktop existing 1440/1536/1920 | retain distinct cinematic identity and reflow |
| 200% and applicable 400% zoom, increased text/default font, text-spacing overrides | meaningful reading order, reflow, no clipping or lost functionality |
| Chromium, Firefox, WebKit mobile emulation | both themes, no-script, reduced motion, keyboard and touch paths, media failure |
| Actual iPhone Safari and Android Chrome, where available | real browser chrome, safe area, tap behavior, orientation and scrolling; identify actual device/OS/browser |
| Screen reader, where available | VoiceOver/TalkBack navigation, labels, focus and meaningful result announcements |

- WEB-MOB-029 Capture actual initial viewport and full-page screenshots of mobile homepage at minimum 320/390/430 widths in both themes, including menu states, and representative interior pages. Run tablet/landscape and desktop regression. Keep real measurements and comparison images together with VP02 evidence.
- WEB-MOB-030 Do not call Playwright WebKit or Chromium emulation actual iPhone or Android testing. Record physical device and assistive technology availability explicitly; when unavailable, mark manual coverage outstanding, not passed, and request owner/device review before claiming full mobile validation.
- WEB-MOB-031 Compare mobile Aevor to representative Echelon mobile captures under WEB-VC-QA, including neutralized composition diagnostic. The phone must not become a generic product template even if the desktop is distinctive.
- WEB-MOB-032 Test complete mobile journeys: arrive through shared URL, identify Aevor, discover world/character/adventure, use available card/scene examples, choose a real next action, reach starter resources when eligible, return to relevant page. Actual tests only for available features; missing features stay pending rather than simulated.
- WEB-MOB-033 Preserve all existing artwork and publication gates, noindex, licensing, rules eligibility and accessible semantic behavior. A mobile screenshot does not establish technical compliance or release permission.
- WEB-MOB-034 Add mobile as an independent blocking visual acceptance gate (G9) in the visual conformance contract. It requires intentional mobile design, actual mobile-width renders, functional navigation/controls, verified crop/readability, responsive performance evidence and disclosed manual coverage. A desktop pass cannot compensate for mobile failure. Owner reviews desktop and mobile together before replacing the homepage.

## 7. Immediate implementation directive

VP02 must produce paired desktop and mobile static composition specimens in the same implementation increment. Start with 1536x1024 and 390x844, then validate the full matrix. Prove compact masthead, actual text and actions, responsive image region, image-led gateways and world continuation in HTML/CSS, using released Forma APIs or explicitly scoped upstream candidates. Use neutral development-only media where artwork is not yet eligible. Do not ship those placeholders. Add actual screenshots and record CSS controls, crop strategy, measurements, tests and outstanding manual coverage. Continue eligible content and approved artwork independently; no animation work before static review. No new layout implementation, testing, icon release, art approval or deployment is asserted by this specification.

## 8. Red-team reconciliation

Apply [red-team-review-and-vp02-execution-baseline.md](red-team-review-and-vp02-execution-baseline.md): review an actual 390x844 portrait composition alongside desktop, not merely responsive geometry; current mobile concept remains a direction until owner sees the rendered candidate. Distinguish geometry-only fixture acceptance from approved-art visual acceptance. Include actual cold first-view transfer of all requested site resources and three repeat measured lab runs under documented conditions; report median and worst, with reviewed exceptions. Emulation is not physical-device validation. Do not call an outstanding manual test passed.
