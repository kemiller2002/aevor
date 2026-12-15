# Website implementation queue

## Current owner priority: player imagination and adventure inspiration (2026-12-15)

Apply [player-imagination-and-adventure-inspiration-requirements.md](../player-imagination-and-adventure-inspiration-requirements.md), WEB-IMAG-001–043, IM01–05. Move beyond describing Aevor toward inspiring visitors to invent characters, pursue ambitions, explore places and devise their own adventures. Review actual current pages and preserve good content and approved hero. Reconcile direct card examples, correct class and immutable-law wording, bring original-character possibilities forward, connect historical and magical details to play, strengthen adventure/GM springboards and campaign ambitions. No new mechanics, final rules, VTT or publishing dependencies. Acceptance is the specification's controlling section 11 page-level matrix and evidence checklist, with separate functional/editorial and independent human-response evidence. IM01 requires the actual card pair directly on /play/#decks (P0); reconcile conflicting PR #42 and overlapping DQ work without overwriting current main. No human-response claim from agent review and no human-feedback gate for eligible noindex improvements.


## Current owner priority: descriptive website for experienced gamers (2026-12-13)

**Controlling immediate scope:** [experienced-gamer-descriptive-website-baseline.md](../experienced-gamer-descriptive-website-baseline.md), WEB-DESC-001–012, DS1–DS3. Deliver the actual descriptive Game overview and related character, adventure, world/magic and GM descriptions; show a character-sheet design and eligible card/system examples. Preserve the approved cinematic homepage, noindex, source/version and artwork gates. The earlier ED/TU/GCD/CCP sequences are reference/backlog for now, not dependencies to finish before the descriptive website. Full playable rules, final decks, starter package, digital tools, campaign software, rulebook publishing and comprehensive library are separate deferred workstreams. Do not teach ordinary RPG basics or create additional requirements merely to delay implementation.


### Descriptive website delivery (DS1–DS3), 2026-12-14

| Increment | Routes | Status |
|---|---|---|
| 1 The Game | `/play/` rewritten as a system overview (WEB-DESC-001/003) | Implemented, verified locally; PR #37 |
| 2 Characters | `/characters/` essays (one profession two people; a career chronicle); six dossiers gain motivation, company and development | Implemented, verified locally; PR #37 |
| 2 Character record | `/play/character-sheet/`: design specimen S1 from `website/sheet.fsx` (WEB-DESC-005) | Implemented; blank specimen only |
| 3 Systems | `/play/resolve-and-cards/`: Resolve fork, section span, decks, two prototype cards from `assets/cards/definitions/prototypes.json` via `website/cards.fsx` (WEB-DESC-006) | Implemented |
| 4 World and Magic | `/world/`, `/world/chicago/`, `/world/hidden-knowledge/` (now titled Magic and discovery; path kept) | Implemented |
| 5 Adventures, campaigns, GM | `/adventures/` (eight premises), `/adventures/campaigns/`, `/play/running-aevor/`, `/about/` | Implemented |
| 6 Coherence and polish | Whole-site review | Next |

Source and status of substantive claims (WEB-DESC-009): `design/declarative-roleplaying.md`, `design/meaningful-uncertainty-and-dramatic-resolution.md`, `design/mechanics/resolve-and-d20.md`, `design/mechanics/cards/two-deck-architecture.md`, `design/mechanics/cards/section-boundary-trading.md`, `design/injury-recovery-simplicity.md`, `design/development-opportunities.md`, `design/victory-and-diversity-of-challenge.md`, `design/campaign-first-play.md`, `design/magic/magic-player-chapter-0.1.md`, `design/historical-worldbuilding-methodology.md`, `docs/art/recurring-character-bible.md` and the Chicago research dossiers. Numbers are omitted throughout. The frozen 2d6 draft is mentioned once as not described.

Known limits and decisions left open:
- The sheet is blank. A filled example needs a compatible rules snapshot (CS02). Folio print output is not started; the page prints through its own print stylesheet.
- Card specimens show The Missing Piece (World) and A Moment of Clarity (Agency) with their prototype text, including the provisional "+3". Deck colours follow the generator (World oxblood, Agency petrol); WEB-DEPTH-011 names the reverse as a candidate. Owner to confirm.
- "The Missing Piece" is also the name of a different Agency card in `integrated-01.md`; the site shows only the World card.
- Adventure premises marked illustrative were written for the page and are not canon. Two entries use the player handouts of the experimental magic playtests.
- Character dossier additions use only the character bible. No ages, ancestry, employers or shared history were added.
- No interior artwork. Needs recorded as AEV-ART-FU-0033..0035 in `docs/art/production-queue.json`; portraits remain CHR entries awaiting publication approval.
- Evidence so far is automated and visual. No independent experienced-player review has been run (WEB-DESC-011).

Ordered work for the visual redesign brief. Status terms: Proposed, Implemented, Verified, Deployed, Visually reviewed, Owner approved. Owner decisions are in `owner-decision-queue.md`; deploy evidence is in `checkpoints.md`.

Last updated 2026-12-10, after the owner decided OD-WEB-008 and OD-WEB-003.

## Owner decisions applied

- **OD-WEB-008, approved with refinement.** A is primary; B serves discovery, navigation, history and reference; C serves magic, cosmology, the supernatural and mysteries (WEB-LAY-THM-007..010). Every queued stage below applies the matching expression and is reviewed for an excessively academic or generic Echelon look.
- **OD-WEB-003, resolve upstream.** No Aevor-specific selector. Forma#223 is implemented upstream (Limen where needed), released and integrated as stage V07. Independent stages continue in parallel.

## Queue

| Stage | Scope | Expression | Status |
|---|---|---|---|
| V01 | Baseline, comparison, compositions | — | Deployed; direction owner approved (OD-WEB-008) |
| — | Owner visual review of V02–V06 as deployed | — | Owner approved 2026-12-10 |
| V02/V03 | Editorial masthead, colophon, identity layer | A | Deployed (4e1d13c) |
| V04/V05 | World atlas contents, article openings | B (atlas), A (articles) | Deployed (b9e3222) |
| Forma masthead | Forma #224/#227 editorial masthead release; Aevor consumes it and drops interim rules | A | Forma v1.4.0 released; Aevor deployed on it (a4fe54e) |
| V05b | Expression model: subject-family hooks so B and C treatments apply by subject; C treatment for Hidden knowledge | B, C | Deployed (cd49f74) |
| V06 | Game learning layout refinement | A | Deployed (a4fe54e) |
| V07 | Themes: forma#223 contract (light/dark/system, persistence, first paint, accessible control), Limen coordination, release, Aevor integration with Midnight/Archive/System labels | — | Deployed (c7b19f4) |
| V08 | Character and adventure page families | A, B | Queued |
| V09 | Library / reference collections | B | Queued |
| V10 | Interactive experience shell (no dummy playable content) | A, C | Queued |
| V11 | Homepage hero refinement; hero preserved; imagery only when publication approved (OD-WEB-006) | A | Queued |

## Not approved by these decisions

- The final logo, wordmark and emblem (OD-WEB-006).
- Individual design decisions within each stage; these are presented for visual review at each checkpoint.
- Final typography (OD-WEB-004) and the metadata face (OD-WEB-007).

## Player experience queue (PR #24, merged 2026-12-11)

The PX01–PX11 sequence in `player-experience-and-editorial-refinement-requirements.md` §13 now drives the remaining work. Status is tracked in `px-requirements-register.md`.

| Increment | Status |
|---|---|
| PX01 Compact masthead and mobile local navigation | Deployed (9f64cc5) |
| PX08 Theme selection | Deployed (V07, `c7b19f4`) |
| PX02 Characters and first dossiers | Deployed `c2afc29` (2026-12-11, noindex; CI Chromium, Firefox, WebKit passed): roster and all six central dossiers, image-free (owner, 2026-12-11: everything in the repository may be shown in the preview). Not owner reviewed. |
| PX03–PX07, PX09–PX11 | Not started. They need card, scenario, rules or art material |

## VP02 cinematic composition (2026-12-11)

Governed by `red-team-review-and-vp02-execution-baseline.md` and the cinematic mission. Evidence: `checkpoints/vp02/`.

| Stage | Status |
|---|---|
| S0 Reference and baseline | Done: VP-REF-001 archived byte-exact (`976d612`); live, Limen, Forma and Echelon Foundry baselines captured; Forma capability assessment written |
| S1 Geometry prototype with neutral development media | Done; owner reviewed and approved the direction (OD-WEB-010). D1 accepted for now. |
| S2 Art-integrated candidate | In progress: art slot contract implemented (`art-slots.json`, `artslots.fsx`, checked by `artslots.test.fsx`); Adventures placeholder added. Art itself is blocked: 0 of 198 assets publication approved (OD-WEB-006), and no asset has been assigned to a slot. |
| S3 Noindex replacement | Blocked on S2 art and owner review of the art-integrated candidate |
| S4 Commercial release | Not authorized |

## Front page refinement (2026-12-12)

OD-WEB-011 makes the cinematic composition the homepage (site build default, noindex). Latest verified deploy run 48972234408 succeeded at 12:23 UTC. Prior VP03 screenshot evidence predates the root switch and contrast fix. See [front-page-art-direction-and-refinement-requirements.md](../front-page-art-direction-and-refinement-requirements.md) for 15 targeted WEB-FP requirements and execution order. Retain the successful geometry and Forma 1.6.0 nav; critical path is original hero and feature art, responsive image delivery, integrated scene/copy, gateway hierarchy and mobile editorial polish. First task: fresh root captures. Zero of 198 manifest assets publication-approved at review; all five slot assignments null. Individual approvals and commercial release remain separate. Do not restart VP02 or expand scope to motion.

VP04 increment 1 (2026-12-12, OD-WEB-013): fresh captures of the live `/` (WEB-FP-001/014); §4 copy adopted (WEB-FP-007); brass primary action (WEB-FP-008); one title plus one start-aligned sentence per gateway (WEB-FP-009); shorter phone scene band, with headline, lead, main action and the start of Characters in the first 390×844 screen and the main action in the first 320×568 screen (WEB-FP-010); optional approved narrow crop per slot rendered as one `<picture>` (WEB-FP-005). Evidence in `checkpoints/vp04/`. Still blocked: all art (WEB-FP-002–004), landscape phones (844×390 keeps the two-row header and the action below the fold).

VP04 increment 2 (2026-12-12): first approved artwork. The owner attested to provenance for every repository image (ART-ORIG-019) and approved five exact files for the homepage slots: INC-0049 (hero, with a phone crop), INC-0140, INC-0109, INC-0123 and INC-0018. They are published as hashed web derivatives. Midnight's hero shade was strengthened after measuring the text over real art. Evidence in `checkpoints/vp04/art/`.

## Experienced-player overview and character sheet (2026-12-13)

Owner direction: address people who have played RPGs before; do not teach basic rolling or actions. Apply [experienced-player-game-overview-requirements.md](../experienced-player-game-overview-requirements.md) (EG01–04) and [character-sheet-design-requirements.md](../character-sheet-design-requirements.md) (CS01–05) as proposed refinements to PX03/PX05/PX09 and the Game overview. Prioritize EG01 and CS01 together: real editorial overview and blank sheet composition, source/version audit, then compatible filled specimen and card examples. Preserve optional worked example, noindex and all rules/art/release gates. Keep frozen 2d6 baseline distinct from newer d20 direction; do not publish invented character ratings. The proposed field model and one-page design do not finalize mechanics.

## Experienced-player system depth and material family (2026-12-13)

Apply [experienced-player-system-depth-and-materials-requirements.md](../experienced-player-system-depth-and-materials-requirements.md) (38 WEB-DEPTH requirements; ED01–08). Start ED01 with experienced overview, contrasting life-history examples and blank sheet variants; ED02 delivers compatible filled example and actual World/Agency faces/backs using existing canonical card pipeline. Continue Resolve/advancement, magic, worked encounters, campaign history and GM materials; integrate only one compatible snapshot in playable starter. Do not block blank layout and explanatory work on final rules, or publish unreviewed numerical builds. Existing WEB-ADV, WEB-CARD-GEN, WEB-COMBAT, WEB-GM, WEB-START and publication gates remain.

## Experienced-player journeys and tabletop usability (2026-12-13)

Apply [experienced-player-journeys-and-tabletop-usability-contract.md](../experienced-player-journeys-and-tabletop-usability-contract.md) (44 WEB-TU requirements; TU01–06) alongside ED01–08. Prioritize actual overview, field dictionary and blank Letter/A4 layouts, canonical card anatomy and consistent examples. Preserve approved section-boundary-only Agency trading; reconcile old novice-first primary guide and provisional character concepts. Require compatibility manifest, physical usability evidence, experienced-player and GM cold-start review; do not invent mechanics or block independent eligible design work.

## Game chapter designs and contextual campaign play (2026-12-13)

Apply [game-chapter-design-and-campaign-possibilities-requirements.md](../game-chapter-design-and-campaign-possibilities-requirements.md) (42 WEB-GCD requirements; GCD01–05) alongside ED/TU. Design distinct chapter compositions, equipment/access exhibits, social and evidence cases, cooperation and specialization examples, and campaign possibility pitches. Reconcile routes and approved historical sources, use the shared example registry, keep reputation networks exploratory and exact attribute contribution unresolved. Start GCD01 alongside ED01/TU01–03; no new gameplay mechanics or release authorization.

## Campaign continuity, exploration and publishing (2026-12-13)

Apply [campaign-continuity-exploration-and-publishing-requirements.md](../campaign-continuity-exploration-and-publishing-requirements.md) (64 WEB-CCP requirements; CCP01–08). Adds mortality/retirement/succession and legacy, extraplanar expeditions, personal and party objectives, campaign preparation/handoff, rulebook/supplement design, curated Library, historical mechanics context and integrated worked examples. Maintain existing ED/TU/GCD priority for overview, sheets and cards; independent conceptual/blank/specimen work may proceed in parallel. Exact death/succession mechanics, final print specs and compatible playable snapshot remain decisions, not assumed rules. Preserve existing canonical generators, noindex, original artwork and release gates.
