# L02 — Footer and secondary navigation

Date: 2026-12-08. Base: 75d4fdf34c1a09f397b5e12f2fae60e2864509aa (merged L01). Requirements: WEB-LAY-FTR-001..004, WEB-LAY-IA-006/007/009, WEB-LAY-DEL-001/002, WEB-LAY-QA-002/003/004.

Implemented candidate:
- Shared Forma footer with distinct identity and secondary-navigation regions in the existing wrapping main layout.
- Adaptive surface tone rather than inverse, to distinguish the footer without reversing Midnight/Archive.
- Typed FooterLabel metadata in the same F# route table as primary navigation. Generated build inventory includes footer destinations and per-route labels. No hardcoded independent list.
- Home, The World, The Game, and a substantive new About Aevor route. About is secondary-only and deliberately has no current primary item. Footer current-page semantics are scoped to its own navigation landmark; structural checks reflect both landmarks.
- Development status remains visible for preview builds; no fake resources, social links, shop, contact forms, or unapproved licensing statements.
- No hero changes, generic CSS, runtime, new dependency, or artwork. Forma 1.3.1 remains pinned.

Design decisions made for this candidate: About is a secondary destination, the copy is editorial and based on existing approved product direction, and the surface tone plus two wrapping regions is preferred to a single flat list. Final creative acceptance is pending. Journal, accessibility statement, licensing/contact, player and GM resources remain absent until genuine content is available.

Verification: existing build and browser matrix, extended footer checks on each generated route at 320 and 1440 px in both themes with scripting disabled, and branded 404 checks. Checks exercise landmarks, exact inventory links, current-page semantics, surface tone, reflow, 24 px link targets, status and focus/click navigation. Existing screenshots capture every normal route at the required seven widths. Footer target size uses the released Forma 1.5rem minimum; any larger reusable target or advanced layout requirement should be evaluated upstream. No authoring-environment build or visual comparison was executed; CI and human screenshot review remain pending.

Next: L03 desktop and mobile layout foundations, after L02 verification. Hero remains deferred.
