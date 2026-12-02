# Combat experience requirements
Source: design/mechanics/playtests/integrated-01.md, design/mechanics/cards/two-deck-architecture.md, design/mechanics/resolve-and-d20.md. Reconcile newer decisions. All numerical examples are prototype, not final balance.
- WEB-COMBAT-001: separate combat overview, worked encounter and optional detailed reference; first meaningful example within two mobile viewports.
- WEB-COMBAT-002: adapt The Warehouse That Remembered, a fictional Chicago 1927 site; show rescue, fire, anchor and courier objectives. Avoid publishing starter adventure spoilers without approval.
- WEB-COMBAT-003: illustrate exchange flow: declare World draw purpose, reveal, describe situation, intentions, fiction-dependent resolution, consequences, next exchange. One primary intention per participant is prototype.
- WEB-COMBAT-004: show optional rewarded actions, reciprocal eligible effects and ordinary competence independent of cards; no mandatory reward pursuit.
- WEB-COMBAT-005: display actual World and Agency card faces generated from canonical definitions, accessible equivalents and timing windows.
- WEB-COMBAT-006: demonstrate full d20 resolution, difficulty, capability, natural extensions while short, eligible Agency and paid Resolve, stop on success in integrated prototype. Declare stakes before roll; no separate damage roll.
- WEB-COMBAT-007: demonstrate serious injury prototype -2 to relevant action, incapacitating injury prevents relevant action, minor distraction; no invented HP or final injury rules.
- WEB-COMBAT-008: show adversary eligibility, static difficulty and declared stakes; intelligent courier may have Resolve, mindless echo has none; avoid symmetric administration.
- WEB-COMBAT-009: show at least three exchanges with changing objectives, card effects, consequences, meaningful noncombat actions and alternate outcomes.
- WEB-COMBAT-010: provide selectable step navigation, restart and static transcript; no forced scrolling or mandatory animation.
- WEB-COMBAT-011: interactive branch choices must change state causally; show feasibility, costs, rewards, remaining resources and unresolved threats. No fabricated random rolls or predetermined success represented as random.
- WEB-COMBAT-012: include failure that changes circumstances without ending scenario, withdrawal, negotiation and protection; no mandatory killing.
- WEB-COMBAT-013: show GM compact encounter reference, adjudication, player-tracked resources and workload; no untested speed claims.
- WEB-COMBAT-014: preserve scenario data, diagrams, art masters, card IDs, rules versions and test fixtures; use SVG for editable diagrams.
- WEB-COMBAT-015: test exact arithmetic, extension stop, card timing, reward eligibility, resource depletion, injury, branch/reset, keyboard, mobile and static fallback.
- WEB-COMBAT-016: independent review against current rules and actual rendered pages; trace defects, fixes and evidence. No implementation claimed from this document.

## Worked transcript fixture (proposed, deterministic)
Exchange 1: The Missing Piece (+3 investigating uncertainty; Discover/Exploit). Investigator examines anchor, difficulty 18, capability +5, natural 10 +5 +3 =18. Successful meaningful Discover may earn Agency draw under integrated prototype. Mechanic attempts fire containment difficulty 18, +5, roll 9 =14; Against the Odds +5 =19, success. No bonus from World for fire unless applicable. Protector evacuates bystanders, difficulty 12, +5, roll 7 =12.
Exchange 2: A Fragile Balance (+3 maintaining existing protection; Protect/Manipulate). Researcher stabilizes anchor, difficulty 25, +5, roll 16 =21, free extension 5 =26; no World bonus unless maintaining existing protection is established. Negotiator seeks cooperation, difficulty 18, +5, roll 6 =11; spends 1 Resolve, paid natural 4 contributes 10, total 21. Starting 5 Resolve becomes 4 in this fixture.
Exchange 3: A Better World (+3 protect others; Protect/Support). Protector attempts rescue, difficulty 18, +5, roll 10 +5 +3 =18. GM determines feasibility based on established access and stabilization. Courier may cooperate or resist according to fiction; no automatic surrender from successful negotiation. Alternative branches include retreat, containment failure and partial rescue; specify stakes and validate before implementation.
These are scripted example rolls, not a simulation or human playtest. Do not imply all actions or outcomes are mandatory. Exact card reward and injury handling remain provisional.
