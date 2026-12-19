# Aevor rules and playtest inventory for the Player's Book and GM's Book

Read-only inventory made 2026-12-19 from worktree `/home/user/aevor-wt/books` (branch `publication/book-outlines`, HEAD c3c4c16). Nothing in the repository was changed.

## Read this first

- **The playtest candidate is not on this branch.** `design/playtest/candidate/` (README.md, guide.txt, cards.json, characters.html, decks.html, handoff/) exists only on local branch `playtest/g1-warehouse-adoption-fixes` (worktree `/home/user/aevor-wt/warehouse`, HEAD 68e9c82). I read it there. Rows for it are marked **[warehouse branch]**; links to those paths will 404 from the books branch until that branch is merged.
- **How thoroughly each file was read.** Read in full: all 22 `design/*.md`, `design/mechanics/resolve-and-d20.md`, the four `design/mechanics/cards/*.md`, `knowledge-reputation-networks.md`, `integrated-01.md`, the three `design/campaigns/*.md`, `aevor-0.1.md`, `the-bell-beneath-the-city.md`, both character-creation drafts, and the candidate `README.md`, `guide.txt`, `handoff/START.md`. Read in part (opening status paragraph, all headings, selected sections): KICKOFF, the readiness register, the agent program, the 8 coordination files, the 19 requirements files, the 7 `design/cards` catalogs, the 10 experiment files, all research READMEs and RESULTS files, candidate `adoption-cross-reference.md`, `blind-review.md`, `characters.html`, `cards.json`. Not opened: `.mjs`/`.py` source, JSON result dumps, `decks.html`, the two PDFs, `handoff/runs/*`, `queue.tsv`, `work.json`.
- **Adjacent material outside the requested scope that the books will need** (seen in directory listings and cross-references, not read): `design/magic/` (including `magic-player-chapter-0.1.md`, `magic-chapter-gm-companion-0.1.md`, `starting-magical-access-0.1.md`, `playable-procedure-catalogue-player-0.1.md`, `playable-procedure-catalogue-gm-0.1.md`), `design/cosmology/` (46 files), `design/setting/` (`tone-and-human-agency.md`, `an-open-door.md`, `chicago-1927/institutional-ecosystem-001.md`), `design/fiction/living-newspaper/`, `research/history/` (equipment-1927, medicine-1927, chicago-1927, great-lakes-1927). The magic, setting and bestiary chapters depend on these; someone must inventory them separately.
- Root `README.md` is outside the scope list but is included as one row because later documents contradict it.

Column key. **Audience**: who the content is ultimately for. **Use**: A = prose reusable nearly as is; B = source material to rewrite; C = internal evidence only, never in a book.

## 1. Top-level design files (`design/*.md`)

| Path | What it contains | Status as the file states it | Audience | Use | Book topic |
|---|---|---|---|---|---|
| `design/campaign-first-play.md` | States that Aevor is built for long campaigns: characters, possessions, debts and records carry between sessions, without heavy bookkeeping. | "Owner-approved"; decision OD-EQ-19 (stated 2026-12-03, recorded 2026-12-05) | both | A | Introduction; campaign structure; what carries over |
| `design/character-development-and-mechanical-simplicity.md` | Rules of character design (anyone can learn any skill, classes are specialisation not permission, traits independent of class) plus candidate lists: 9 or 6 attributes, 15 classes, 8 traits, ~30 skills. | "Decision record, 2026-11-29. Approved direction; implementation details below remain provisional"; lists "not final", "neither selected" | both | B | Character creation; attributes, classes, traits |
| `design/competency-catalog-and-development-depth.md` | Direction for a skill catalog: 15 competency families, 60–100 general competencies as a hypothesis, characters converge on competence not sameness. | "Owner-approved direction"; catalog itself not built ("research hypothesis, not a quota") | both | B | Skills chapter; advancement |
| `design/declarative-roleplaying.md` | The player/GM contract: say what you want, the character supplies competent technique; GM states known risks before commitment. | "Approved foundational direction"; "Exact numerical rules remain provisional" | both | A | How to play; core resolution; GM adjudication |
| `design/development-opportunities.md` | Defines a "development opportunity" (a real chance to learn) as the basis of advancement instead of XP or elapsed time; three starting modes to investigate. | "Approved design direction, 2026-11-29"; "No numerical thresholds or final advancement economy approved" | both | B | Advancement; character creation |
| `design/equipment-and-possessions.md` | Equipment chapter direction: circumstance before item, what goes on the sheet vs campaign ledger vs GM, money as means plus obligations, assumed occupational kit, 1927 Chicago law, content defaults, naming rules. | "Owner-approved direction, 2026-12-05"; OD-GDI-01 to -09, OD-EQ-04, -10 to -15, -17; "adds no numbers" | both | A | Equipment; money; setting law; content and tone policy |
| `design/foundational-design-principle.md` | One-paragraph design creed: simple to learn, quick to adjudicate, difficult to predict, complexity without bookkeeping. | "Owner-approved, 2026-11-30" | both | A | Introduction (both books); GM philosophy |
| `design/historical-worldbuilding-methodology.md` | How real history is layered with the supernatural (five historical layers, human achievement preserved, review questions for any supernatural addition). | "Approved design direction, 2026-11-30"; examples "illustrative" | GM | B | Setting; GM worldbuilding; writing adventures |
| `design/human-history.md` | Tone statement: there are monsters and that is why humanity is strong; genuine victories; Grimm fairy tale over grimdark. | "Approved design direction, 2026-11-28"; examples not canon | both | A | Introduction; setting tone |
| `design/human-knowledge-and-modernity.md` | Why the public half-understands the supernatural (obscurity, fragmentation, normalisation, controversy), no secrecy conspiracy; industrial 1927 as an age of discovery. | "Approved design direction, 2026-11-30"; examples not canon | both | A/B | Setting; what characters know |
| `design/injury-recovery-simplicity.md` | Injury model: minor/serious/grievous, critical and incapacitated as separate conditions, one-line records, untreated/recovering/recovered, one treatment roll, no HP. | "Approved direction"; "Exact severity mapping, recovery timing, Resolve costs and endurance remain open" | both | B | Injury and recovery; combat |
| `design/institutions-and-supernatural-knowledge.md` | How institutions (police, insurers, hospitals, unions, newspapers) respond to phenomena; 0–6 knowledge scale; institution profile template; Chicago research backlog. | "Approved design direction, 2026-11-30. Knowledge scale is provisional; fictional examples are not canon" | GM | B | Setting; factions; GM tools |
| `design/integrated-character-and-adventure-development.md` | Four linked priorities (competency catalog, creation, advancement, adventure design) and the rule that adventures are never scaled to the party. | "Owner-approved direction"; "not final mechanics or completed testing" | GM | B | Adventure design; advancement philosophy |
| `design/magic-operational-model-expanded.md` | Vocabulary for magic: requirement/source/cost/consequence; nine functional components; six ways to use oneself; a compact technique example (Tissue Restoration). | "Approved for preservation 2026-11-29"; "not established universal laws or finalized game rules" | both | B | Magic |
| `design/magic-operational-requirements.md` | Short clarification that magic always needs means and conditions but not always a price or side effect; no universal mana. | "Approved clarification (2026-11-29)"; distinctions "Proposed" | both | B | Magic |
| `design/meaningful-uncertainty-and-dramatic-resolution.md` | Why and when to roll: stakes known before commitment, competence improves odds without guaranteeing, dice vs cards vs Resolve; one worked example. | "Draft, owner requested preservation"; names the **2d6** prototype as a candidate (now superseded by d20) | both | A/B | Core resolution; when to roll; GM adjudication |
| `design/medicine-recovery-and-magical-consequences.md` | Combat is dangerous, death rare but possible; magic sometimes has consequences but is not inherently corrupting; treat disease separately from tissue damage. | "Approved direction (2026-11-29)" for the first part; elaboration "Proposed ... not finalized mechanics" | both | B | Injury; medicine; magic consequences |
| `design/nonhuman-civilizations-and-contact.md` | Framework for nonhuman civilisations, contact, trade, diplomacy and coexistence, with seven illustrative scenarios and six candidate cards. | "Proposed design framework, 2026-11-30 ... not canon" | GM | B | Setting; adversaries and other beings; adventure seeds |
| `design/replayability-and-adventure-design.md` | One paragraph: a world to explore, not a ladder to climb; adventures state truths and motives, not solutions; no level scaling. | "Owner-approved direction" | GM | A/B | Adventure design; running the game |
| `design/reusable-engine-and-life-history.md` | Proposal for life-history character creation and for keeping the engine separable from the 1927 setting. | "User direction 2026-11-29: explore"; "proposed, not mandated"; procedure "remain[s] open" | internal / both | B | Character creation (direction only) |
| `design/skill-competence-and-attribute-requirements.md` | Skill decides success; attributes decide whether you can apply the skill under the conditions; examples for firearms, surgery, negotiation, ritual. | "Approved direction 2026-11-29"; "No numerical thresholds, costs, attribute scale, fixed pairings or final ninth attribute approved" | both | B | Skills and attributes; core resolution |
| `design/victory-and-diversity-of-challenge.md` | One paragraph: beating a great enemy does not make you powerful; reward real learning; diversify challenges instead of inflating numbers. | "Owner-approved direction"; "not a finalized numerical advancement rule" | both | A/B | Advancement; campaign structure; GM philosophy |

## 2. `design/mechanics/**`

| Path | What it contains | Status as the file states it | Audience | Use | Book topic |
|---|---|---|---|---|---|
| `design/mechanics/resolve-and-d20.md` | The governing d20 decision: one d20, natural 15+ adds another roll, Resolve buys an extra die worth at least 10, Resolve doubles as experience, advancement only at section boundaries. | "approved design direction; numerical implementation is a prototype, not balanced or final. 2026-11-29" | both | B | Core resolution; Resolve; advancement |
| `design/mechanics/cards/two-deck-architecture.md` | Limits the game to two deck types (World, Agency); a World card carries Encounter, Reward, Resonance and Legacy lines; six prototype World cards; 12 Legacy effect names. | "Owner approved maximum two deck types for initial game, 2026-11-30"; "supersedes proposals for a separate physical Resonance deck"; names and layouts provisional | both | B | Cards; the two decks |
| `design/mechanics/cards/section-boundary-trading.md` | Agency cards may be traded only at narrative section boundaries; a session end is not automatically one. | "Owner decision, 2026-11-30"; exchange details "Prototype recommendation, not approved detail" | player | B | Cards; trading |
| `design/mechanics/cards/resonance-deck.md` | 49 named Resonance concepts (6 Attention, 15 Consequences, 18 Boons, 10 Ambiguous), trigger candidates, manifest/perceived/latent disclosure. | "Owner approved the concept on 2026-11-30"; rules provisional; the **separate deck is superseded** by two-deck-architecture | GM | B | Cards (World deck Resonance line); magic consequences; GM tools |
| `design/mechanics/cards/prototype-catalog-01.md` | 84 card concepts: 24 encounter, 36 universal agency, 24 class-specific (Investigator, Protector, Occultist, Operator). | "Draft, not approved or balanced" | both | B | Cards (source of the 36 Agency cards) |
| `design/mechanics/knowledge-reputation-networks.md` | Reputation as what specific observers believe; a compact belief record; 12 resonance, 5 agency and 12 relationship card candidates. | "Exploratory design following owner interest, 2026-11-30. Not final mechanics" | GM | B | Factions and reputation; GM campaign records |
| `design/mechanics/playtests/integrated-01.md` | The first d20 integrated draft: full 24 World and 36 Agency card lists, provisional action rules (targets 12/18/25, start 5 Resolve), and the source text of "The Warehouse That Remembered". | "Draft rules, not balanced"; superseded in detail by the candidate packet, which says approved decisions "govern over integrated-01" | both | B | Cards; core resolution; adventure |
| `design/mechanics/experiments/resolve-section-economy-01.md` | Simulation of hoard/selective/active Resolve spending across 8 sections with three award schemes. | "Experimental, not approved balance" | internal | C | (evidence) Resolve economy, advancement |
| `design/mechanics/experiments/resolve-party-economy-02.md` | Simulation of four roles with fixed vs shared awards and reserve policies. | Executed simulation; no rules approved | internal | C | (evidence) Resolve economy |
| `design/mechanics/experiments/resolve-competence-03.md` | Simulation comparing specialist and generalist parties with and without support. | "No rules finalized" | internal | C | (evidence) character balance |
| `design/mechanics/experiments/resolve-resilience-04.md` | Equal-budget comparison of general, hybrid and narrow parties when members are unavailable. | "No numerical rule approved" | internal | C | (evidence) party composition |
| `design/mechanics/experiments/resolve-cooperation-05.md` | Stress test of three simultaneous objectives (ritual, rescue, fire) under three spending policies. | "stress-test assumptions, not approved mechanics" | internal | C | (evidence) cooperation |
| `design/mechanics/experiments/resolve-adversary-06.md` | Stress test of mindless, adaptive, experienced and coordinated adversaries with and without cards. | "No numerical rules approved" | internal | C | (evidence) adversaries with Resolve |
| `design/mechanics/experiments/card-economy-07.md` | Simulation of hand caps 2/3/5 and reward rates on success and Resolve use. | Executed simulation; proxy model | internal | C | (evidence) hand size |
| `design/mechanics/experiments/resonance-campaign-09.md` | Simulation of how many latent Resonance records pile up over a campaign, with and without consolidation. | Executed; "not independently verified" per later docs | internal | C | (evidence) Resonance frequency |
| `design/mechanics/experiments/resonance-relationships-10.md` | Simulation contrasting "attention = danger" with "attention = relationship" models. | Executed; not independently verified | internal | C | (evidence) Resonance tone |
| `design/mechanics/experiments/hand-capacity-advancement-13.md` | Simulation of buying hand capacity (3/5/8) vs competence (6+2 per prior upgrade) over 12 sections. | Executed; experimental cap and costs | internal | C | (evidence) advancement prices |

## 3. `design/playtest/**` on the books branch

| Path | What it contains | Status as the file states it | Audience | Use | Book topic |
|---|---|---|---|---|---|
| `design/playtest/aevor-0.1.md` | Complete minimal 2d6 ruleset: ratings +0 to +6, targets 7/9/11/13, advantage/disadvantage, exchange and combat, injury, 2 Resolve, six shared and six personal cards, five pregens, a warehouse reference encounter. | "frozen experimental baseline, not publication-ready or final mechanics" (frozen control; dice superseded by d20) | both | B (prose patterns) / C (numbers) | Combat exchange wording; conditions; injury; pregens |
| `design/playtest/the-bell-beneath-the-city.md` | Reference adventure for 0.1: missing freight, a bell under a warehouse holding a barrier, five locations with 2d6 targets, outcomes, plus a synthetic pilot table. | "reference adventure 0.1"; 2d6 targets; "historical details not independently verified" | GM | B | Adventure (needs d20 re-stat) |
| `design/playtest/declarative-character-creation-draft.md` | Three equivalent creation interfaces (biography, guided life experiences, direct selection), a seven-step pipeline, five illustrative profiles, 12 benchmark biography pairs. | "research draft. Not adopted mechanics" | both | B | Character creation |
| `design/playtest/starting-character-fairness.md` | Fairness requirement plus one worked budget (24 points, rating costs 0/1/3/6/10/21) on the 2d6 scale. | "research draft"; "No finalized costs, budget or caps" | internal / both | B/C | Character creation (budget idea only) |
| `design/playtest/KICKOFF.md` | Work order for building the first printable d20 candidate (G1): scope, read order, waves, required materials. | "execution instruction, not an adopted final ruleset" | internal | C | (source map) |
| `design/playtest/playtest-readiness-register.md` | 68 requirements PT-001–068 covering rules, characters, cards, combat, investigation, magic, equipment, adventure, verification. | "planning document, not approval of new mechanics"; every requirement "open" | internal | C (useful as a checklist of book chapters) | All chapters (gap checklist) |
| `design/playtest/autonomous-playtest-agent-program.md` | Operating contract for the lead agent: responsibilities, test matrix, release gates. | "does not schedule or launch any agents" | internal | C | none |
| `design/playtest/coordination/agent-coordination-protocol.md` | Rules CO-001–024 for assigning, reviewing and handing off agent work. | "proposed execution policy" | internal | C | none |
| `design/playtest/coordination/subagent-briefs.md` | Sixteen agent briefs SA-01–16 by domain. | "assignments ... not evidence that agents have started" | internal | C | none |
| `design/playtest/coordination/delegation-and-monitoring-register.md` | What the lead may decide alone, deferred workstreams, watch conditions. | "durable assignment" | internal | C | none |
| `design/playtest/coordination/aspiration-and-opportunity-experiment-assignment.md` | Assignment AEX-01 to test optional character aspirations. | "PLANNED, NOT RUN" | internal | C | none |
| `design/playtest/coordination/experience-economy-experiment-assignment.md` | Assignment EEX-01 to compare award and cost schemes. | "Planned, NOT RUN" | internal | C | none |
| `design/playtest/coordination/institutional-worldbuilding-assignment.md` | Assignment IWX-01 to review the Chicago institutional ecosystem. | "PLANNED" | internal | C | none |
| `design/playtest/coordination/nonlinear-development-experiment-assignment.md` | Assignment DPX-01 to test tree-like development for very advanced beings. | "PLANNED, NOT RUN" | internal | C | none |
| `design/playtest/requirements/core-mechanics.md` | Child requirements for PT-001–007 (action procedure, d20, degrees of success, timing, Resolve, cooperation) and a G0 interface contract. | "all open pending implementation and evidence" | internal | C | Core resolution (checklist) |
| `design/playtest/requirements/characters-cards-encounters.md` | Child requirements for PT-008–035: character record, pregens, creation, advancement, decks, combat, injury, pursuit, adversaries, hazards, investigation, social, stealth, factions. | "All open" | internal | C | Chapter checklist for both books |
| `design/playtest/requirements/magic-setting-equipment.md` | Child requirements for PT-036–049: player magic, starter procedures, GM adjudication, ecology, possessions, Chicago setting, money. | "All open" | internal | C | Magic, equipment, setting (checklist) |
| `design/playtest/requirements/magic-adventure-verification.md` | A second, shorter breakdown of PT-036–068; KICKOFF warns it overlaps the two files above. | "All open"; overlap/supersession flagged by KICKOFF | internal | C | none (duplicate) |
| `design/playtest/requirements/adventure-verification.md` | Child requirements for PT-050–068: reference adventure, GM toolkit, onboarding, quickstart, campaign continuity and records, release gates. | "test specifications, not completed tests" | internal | C | GM book structure checklist |
| `design/playtest/requirements/cross-system-integration.md` | 32 integration fixtures IX-001–032 (e.g. feasibility before spending). | "All NOT RUN" | internal | C | Rules examples (ideas only) |
| `design/playtest/requirements/adversary-construction.md` | A ten-step method for building any adversary and a compact GM profile template; no HP, no challenge rating. | "Proposed playtest extension, not approved attribute scale or new canon" | GM | B | Adversaries; bestiary stat format |
| `design/playtest/requirements/adversary-example-library.md` | 35 compact profiles CR-001–035 (dock watchman to Hungry House, Faithful Revolver, Clockwork Porter) and 18 encounter fixtures. | "provisional ... NOT mechanically validated ... not additions to approved lore" | GM | B | Bestiary; encounter seeds |
| `design/playtest/requirements/antagonist-intelligence.md` | Seven behaviour lenses BI-01–07 (pattern-driven to patient long-horizon) and the rule that intelligence is not omniscience. | "Proposed experimental extension" | GM | B | Running adversaries |
| `design/playtest/requirements/opposing-resolve.md` | Three options for one Resolve cancelling another (A none, B one per action, C each spend) with an exact probability table. | "not an approved rule"; B "recommended first candidate" | both | B/C | Resolve (cancellation) |
| `design/playtest/requirements/character-aspirations.md` | Optional aspirations: what a character wants, a compact record, how the GM turns them into opportunities, no points attached. | "Proposed design and test extension, not a new mandatory mechanic" | both | B | Character creation; campaign play |
| `design/playtest/requirements/experience-reward-economy.md` | Definitions separating experience, accomplishment, Resolve and development opportunity; what counts as meaningful experience; requirements EE-001–020. | "Proposed requirements" | both | B | Advancement and awards |
| `design/playtest/requirements/nonlinear-development-pathways.md` | Owner-raised idea of branching development with dead ends and trade-offs, mainly for very advanced beings. | "requested design direction for investigation ... provisional" | GM | B/C | Advanced development (late chapter or supplement) |
| `design/playtest/requirements/failure-resilience.md` | FR requirements plus a five-step GM response framework for unexpected actions, provisional rulings and a triage table. | "Proposed requirements"; framework "proposed guidance to incorporate into the eventual GM reference" | GM | B | Running a session; handling the unexpected |
| `design/playtest/requirements/failure-scenario-library.md` | 78 failure-injection cases FS-001–078 (refusal, exploits, table problems, continuity loss). | "all NOT RUN" | internal | C | GM troubleshooting (ideas only) |
| `design/playtest/requirements/player-experience-profiles.md` | Synthetic player motivation lenses PP-01… and experience requirements PX. | "Proposed ... All proposed tests NOT RUN" | internal | C | GM advice on player types (background) |
| `design/playtest/requirements/gm-experience-profiles.md` | Synthetic GM lenses GM-01… and product requirements GX-001… for what a GM packet must teach. | "Proposed ... All tests NOT RUN" | internal | C | GM book design brief |
| `design/playtest/requirements/experimental-methodology.md` | How experiments must be designed and reported (ADEMP, evidence ladder). | "Proposed operational requirements" | internal | C | none |
| `design/playtest/requirements/experiment-queue.md` | Twenty planned experiment families EXP-01–20. | "all PLANNED / NOT RUN" | internal | C | none |

## 4. `design/playtest/candidate/**` [warehouse branch only]

| Path | What it contains | Status as the file states it | Audience | Use | Book topic |
|---|---|---|---|---|---|
| `design/playtest/candidate/guide.txt` | The current candidate rules and adventure as a 7-page packet: GM start sheet, one-page player rules, one-page table timing, four GM pages for "The Warehouse That Remembered", researcher's handout, GM record and debrief. | "W1.1 PROPOSED" (per README); "No second session is written yet"; times "none has been observed in play" | both | A for the player and table pages; B for the scenario | Core resolution; Resolve; cards; timing; injury; adventure; running a session |
| `design/playtest/candidate/README.md` | Packet description, print instructions, the reasoning behind each trial rule, a scripted walkthrough with dice and cards, open work D01–D04. | "W1.1 PROPOSED ... None is accepted"; "No human test or publication clearance" | internal | B (walkthrough) / C | Example of play; designer notes |
| `design/playtest/candidate/cards.json` | Machine-readable list of all 60 cards (W01–W24 World, A01–A36 Agency) with their printed lines. | Part of W1.1 proposed packet; wording from integrated-01 | both | B | Card appendix |
| `design/playtest/candidate/characters.html` | Six pregenerated role sheets (Investigator, Mechanic, Protector, Occult researcher, Negotiator, River rescue hand), each +5 specialty and +2 other, with gear, needs, optional aspiration and record lines. | "Internal playtest · provisional role" | player | A/B | Pregens; character sheet layout |
| `design/playtest/candidate/decks.html` | Print layout for the 60 cards (not opened; described by README). | Part of W1.1 | both | C (layout) | Card appendix |
| `design/playtest/candidate/guide-nocut.txt`, `world-orders.json` | Comparison variant replacing cut World cards with printed draw-order lists. | "separately labeled comparison variant, not the packet" | internal | C | none |
| `design/playtest/candidate/handoff/adoption-cross-reference.md` | Table of nine proposed rulings and fixes X01–X09 (whistle timing, active defence, Buy Us Time, print counts). | "proposed, unreviewed" | internal | C | Rules clarifications to fold in |
| `design/playtest/candidate/handoff/blind-review.md` | Three scripted GM walkthroughs that found five ambiguities in the packet. | "synthetic ... do not satisfy an independent blind human trial" | internal | C | Rules clarifications |
| `design/playtest/candidate/handoff/START.md` | Work order for resuming candidate development. | "Internal work order" | internal | C | none |
| `design/playtest/candidate/sources.txt`, `queue.tsv`, `results.txt`, `handoff/work.json`, `handoff/card-cases.json`, `handoff/runs/*.md`, `*.mjs`, `*.py`, `Warehouse.pdf`, `Warehouse-nocut.pdf` | Source pins, requirement queue, verification output, scripts and built PDFs (not opened individually). | Working files | internal | C | none |

## 5. `design/campaigns/**`

| Path | What it contains | Status as the file states it | Audience | Use | Book topic |
|---|---|---|---|---|---|
| `design/campaigns/opening-ritual.md` | Owner premise for the opening adventure: players stop an apparently evil ritual, then discover that stopping it has consequences; working title "The Necessary Evil". | "Accepted owner premise"; design "Proposed ... (not canon)" | GM | B | Opening adventure; campaign start |
| `design/campaigns/opening-ritual-organization.md` | The ritual's organisation has members with different knowledge and competing motives; six candidate factions. | "Accepted owner decision" (option D); details "Exploratory proposals (not canon)" | GM | B | Opening adventure |
| `design/campaigns/opening-plane-intersection.md` | The ritual suppresses a natural intersection of incompatible planes that the organisation mistakes for a single threat. | "Accepted owner decision" (options F and B); details "Exploratory proposals (not canon)" | GM | B | Opening adventure |

## 6. `design/cards/**`

| Path | What it contains | Status as the file states it | Audience | Use | Book topic |
|---|---|---|---|---|---|
| `design/cards/architecture-research-001.md` | Proposal to separate a permanent character ledger (knowledge, burdens, relationships) from the shuffled decks; card lifecycle and acquisition. | "reversible proposal; frozen 0.1 unchanged" | internal / both | B | Cards; character record |
| `design/cards/encounter-agency-catalog-001.md` | 55 candidate shared and universal personal cards (E001…), written for the 2d6 advantage/disadvantage model. | "55 candidate definitions ... All new effects provisional" | both | B/C | Card library |
| `design/cards/profession-interdisciplinary-catalog-001.md` | 77 profession-keyed agency cards (P001…) across investigation, medicine, engineering, fixer, enforcer, protector, occult, academic, craft, exploration. | "candidates only" | both | B/C | Card library; profession flavour |
| `design/cards/discovery-catalog-001.md` | 50 permanent ledger entries (D001 Impossible Geometry …) for supernatural knowledge, mundane experience and persistent consequences. | "50 candidate concepts, not approved mechanics" | both | B | Discoveries; advancement rewards |
| `design/cards/artifact-collective-history-catalog-001.md` | 36 ledger records (H001 The Calibrated Lens …) for artifacts, institutional access, transformations, obligations. | "36 candidate ledger records, not approved mechanics" | GM | B | Artifacts; rewards; campaign ledger |
| `design/cards/catalog-review-001.md` | Desk review of the four catalogs: 218 entries, overlap clusters, cards that merely duplicate ordinary competence. | "Initial desk review (not independent)" | internal | C | none |
| `design/cards/disposition-register-001.md` | One-line disposition (ledger / routine / merge / rewrite / retain) for every catalog ID. | "Provisional desk triage, not independent review or approval" | internal | C | none |

## 7. `assets/cards/**`

| Path | What it contains | Status | Audience | Use | Book topic |
|---|---|---|---|---|---|
| `assets/cards/definitions/prototypes.json` | Six prototype card definitions (title, deck, effects text, inline SVG line art). | `"status": "prototype"`, `rulesVersion 2026-11-30-prototype` | internal | C | Card art direction |
| `assets/cards/templates/prototype.svg` | Blank card frame template. | prototype | internal | C | Card layout |
| `assets/cards/prototypes/they-have-noticed.svg` | Rendered World card, four-line layout. | prototype | internal | C | Card layout sample |
| `assets/cards/prototypes/fortune-smiles.svg` | Rendered World card. | prototype | internal | C | Card layout sample |
| `assets/cards/prototypes/the-missing-piece.svg` | Rendered World card. | prototype | internal | C | Card layout sample |
| `assets/cards/prototypes/against-the-odds.svg` | Rendered Agency card. | prototype | internal | C | Card layout sample |
| `assets/cards/prototypes/just-what-i-needed.svg` | Rendered Agency card. | prototype | internal | C | Card layout sample |
| `assets/cards/prototypes/a-moment-of-clarity.svg` | Rendered Agency card. | prototype | internal | C | Card layout sample |

## 8. `research/mechanics/**` (READMEs and summaries; scripts and dumps grouped)

| Path | What it contains | Status as the file states it | Audience | Use | Book topic |
|---|---|---|---|---|---|
| `research/mechanics/RESEARCH-PLAN.md` | Plan to compare 12 published systems and five dice prototypes across common scenarios. | "Approved research direction, 2026-11-29. No dice system selected" (predates the d20 decision of the same date) | internal | C | none |
| `research/mechanics/adjudication/PROTOCOL.md` | Protocol for three independent adjudicators to rule on 100 sparse cases using frozen 0.1. | Protocol; no executed results in the file | internal | C | none |
| `research/mechanics/adjudication/cases-100.json` | The 100 adjudication cases (not opened). | fixture data | internal | C | Possible ruling examples |
| `research/mechanics/adversary-generator/README.md` | Describes a JavaScript generator that builds reproducible adversary and encounter fixtures from the 35-profile library. | "Research-only executable prototype ... not ... finalized stat system ... or canon" | internal | C | Adversaries (tooling) |
| `research/mechanics/adversary-generator/catalog.json`, `generate.mjs`, `behavior-pilot.mjs`, `development-pilot.mjs`, `behavior-results.json`, `results-1927.json` | Catalog data, generator code and result dumps (not opened). | research harness | internal | C | none |
| `research/mechanics/cards/agency-economy-001.md` | Simulation of a 2d6 card economy over 12 exchanges with 25% vs 75% reward rates. | "Abstract proxy, not full encounter simulation" | internal | C | (evidence) card rewards |
| `research/mechanics/cards/exact-probability-001.md` | Exact 2d6 success tables for normal, advantage, disadvantage, reroll and +2 Resolve. | Executed enumeration; 2d6 only | internal | C | none (superseded dice) |
| `research/mechanics/encounter-runner/README.md` | Results of an executable d20 encounter pilot built on Warehouse scene 3. | "Executed bounded research prototype ... not G1 acceptance, not new approved mechanics" | internal | C | (evidence) core resolution |
| `research/mechanics/encounter-runner/PROTOCOL.md` | Protocol for that pilot, comparing cancellation variants A/B/C. | "exploratory diagnostic" | internal | C | none |
| `research/mechanics/encounter-runner/STRESS-PROTOCOL.md` | Protocol for a two-actor contested-ledger stress test of opposing Resolve. | "Exploratory follow-up" | internal | C | none |
| `research/mechanics/encounter-runner/CARD-PROTOCOL.md` | Scope of a typed, executable contract for all 60 cards. | "Experimental research extension ... not owner adoption" | internal | C | Card timing (reference) |
| `research/mechanics/encounter-runner/CARD-README.md` | Results: 809 assertion checks on the card contract. | "research sidecar, not ... adopted card mechanics" | internal | C | Card timing (reference) |
| `research/mechanics/encounter-runner/LINKED-PROTOCOL.md` | Protocol for three linked sections with no refresh; trial award of 1 Resolve per section objective and 3 Resolve for +1 rating. | "Exploratory version, not approved mechanics"; costs "provisional" | internal | C | (evidence) awards and costs |
| `research/mechanics/encounter-runner/LINKED-README.md` | Results of 1,800 linked trajectories; warns that success-based awards create a rich-get-richer loop. | "Research-only; provisional rules, no G1 acceptance" | internal | C | (evidence) advancement economy |
| `research/mechanics/encounter-runner/card-contract.json`, `cards.json`, `*.mjs`, `*-results*.json`, `*trace*.json` | Card contract data, runner code and result dumps (not opened). | research harness | internal | C | none |
| `research/mechanics/simulations/RESULTS-001.md` | Dice distribution comparison across five systems. | Executed; "No human playtest" | internal | C | none |
| `research/mechanics/simulations/RESULTS-002.md` | 2d6 combat baseline comparing HP, wound and hybrid models. | Executed simulation | internal | C | none |
| `research/mechanics/simulations/RESULTS-003.md` | 60 occupations × tasks under weighted attribute formulas. | Executed simulation | internal | C | (evidence) attributes |
| `research/mechanics/simulations/RESULTS-004.md` | Additive vs functional attribute models. | pilot | internal | C | (evidence) attributes |
| `research/mechanics/simulations/RESULTS-005.md` | Enumeration of 38,165 eight-attribute builds. | pilot | internal | C | (evidence) attributes |
| `research/mechanics/simulations/RESULTS-006.md` | Skill-first resolution with nine attributes. | pilot | internal | C | (evidence) skills |
| `research/mechanics/simulations/RESULTS-007.md` | Natural aptitude across intuitive, technical and specialised tasks. | pilot | internal | C | (evidence) untrained actions |
| `research/mechanics/simulations/RESULTS-009.md` | Life-history accumulation by age and career path. | pilot | internal | C | (evidence) character creation |
| `research/mechanics/simulations/RESULTS-010.md` | XP vs opportunity vs mentored development over 100 sessions. | pilot | internal | C | (evidence) advancement |
| `research/mechanics/simulations/RESULTS-011.md` | Bell Beneath the City pilot; names six prototype characters with ages (Eleanor Mercer 46, Vincent Moretti 32, Thomas Walsh 24, Arthur Whitcomb 61, Ruth Bennett 38, Clara Voss 29). | pilot | internal | C (names reusable) | Pregens; adventure |
| `research/mechanics/simulations/RESULTS-012.md` | Branching campaign pilot naming five adventure fixtures (Bell Beneath the City, Price of Silence, Hollow Ward, Unwritten Room, Last Crossing). | pilot | internal | C | Adventure titles (ideas) |
| `research/mechanics/simulations/RESULTS-015.md` | Five combat prototypes (HP, direct, endurance, protection, conditions). | pilot | internal | C | (evidence) injury model |
| `research/mechanics/simulations/RESULTS-017.md` | Intent-first accessibility pilot, novice vs experienced. | "simplified pilot" per declarative-roleplaying.md | internal | C | none |
| `research/mechanics/simulations/RESULTS-018.md` | Exact comparison of 2d6, 3d6, d20, d100 step sizes. | executed enumeration | internal | C | none |
| `research/mechanics/simulations/RESULTS-019-030.md` | Twelve small tests on exploding dice, advantage and margins. | executed | internal | C | none |
| `research/mechanics/simulations/RESULTS-032-042-pilot.md` | Combat proxy: independent attacks nearly always stall, cooperation wins. | "pilot, not full validation" | internal | C | (evidence) cooperation |
| `research/mechanics/simulations/01-dice-baseline.py`, `02-integer-resolution.py`, `03-combat.py`, `04-occupational.py`, `08-learning.py`, `13-injury.py` | Simulation scripts (not opened). | scripts | internal | C | none |
| `research/mechanics/character-creation/hybrid-enumeration-001.md` | Enumeration of 24-point builds at costs 0/1/3/6/10/21. | executed enumeration, 2d6 | internal | C | (evidence) creation budget |
| `research/mechanics/character-creation/fairness-002.md` | Specialist vs generalist party fairness. | executed, 2d6 | internal | C | (evidence) |
| `research/mechanics/character-creation/advantages-003.md` | Role advantage under campaign weighting. | executed, 2d6 | internal | C | (evidence) |
| `research/mechanics/character-creation/advantages-004.md` | Pricing of expertise, powers and wealth at four tokens. | executed; "not calibrated" | internal | C | (evidence) |
| `research/mechanics/character-creation/advantages-005.md` | Six options across campaign weights. | executed | internal | C | (evidence) |
| `research/mechanics/character-creation/advantages-006.md` | 16 eight-token packages. | executed | internal | C | (evidence) |
| `research/mechanics/character-creation/advantages-007.md` | Package pricing over 255 subsets. | executed | internal | C | (evidence) |
| `research/mechanics/character-creation/advancement-008.md` | Fixed vs escalating advancement costs over 50 adventures. | executed, proxy | internal | C | (evidence) advancement costs |
| `research/mechanics/character-creation/attribute-009.md` | Attribute vs skill purchases. | executed | internal | C | (evidence) |
| `research/mechanics/character-creation/attribute-010.md` | Marginal value of attribute coverage. | executed | internal | C | (evidence) |

## 9. `research/player-experience/**`

| Path | What it contains | Status as the file states it | Audience | Use | Book topic |
|---|---|---|---|---|---|
| `research/player-experience/player-motivation-evidence-001.md` | Source register and seven findings on why people play tabletop RPGs (motives overlap, silence is ambiguous, optimisation is a valid pleasure, GM is a confound). | "initial targeted review ... not a systematic review" | internal (GM-relevant) | B/C | GM advice on players; book design brief |
| `research/player-experience/gm-experience-evidence-001.md` | Source register on what GMs need and how facilitation affects players. | "Targeted review ... No ... validated GM typology" | internal | C | GM book design brief |

## 10. Out of scope but contradicted by later documents

| Path | What it contains | Status | Use |
|---|---|---|---|
| `README.md` | Earliest brainstorm: working setting "The Black Accord", 30-card personal decks (10 universal, 10 class, 5 background, 5 earned), magic as "intent, medium and price", "Behind the Veil". | "Confirmed direction" for three bullets; the rest "Brainstorming (not approved rules)". The readiness register says "Older README proposals do not override later approvals" | C; do not quote |

---

# Section 1. Current rules as they stand

"Current" means the W1.1 candidate packet, which is **proposed and unreviewed**, layered on owner-approved directions. No number below has been played by humans.

**Resolution.** Say what you want; a certain action just happens; the GM names risk and target before you commit (`design/declarative-roleplaying.md`, candidate `guide.txt` p.2). Roll one d20, add +5 for your specialty or +2 for another action within reach, against 12 (pressure), 18 (demanding) or 25 (exceptional) (`guide.txt`; targets first appear in `design/mechanics/playtests/integrated-01.md`). While short, a raw 15+ adds a free extra roll, repeating; you stop when you meet the target (`guide.txt`; 15+ is the "initial prototype" in `design/mechanics/resolve-and-d20.md`). A margin of five either way intensifies the result, with the extra agreed before rolling (`guide.txt` pp.2, 6). Help or preparation lowers the target by 3, once (`guide.txt` p.3).

**Resolve.** Start with 3 (`guide.txt`). Spend one after the roll to add another d20 counting at least 10; at most two commitments per action. An eligible opponent may spend one Resolve to cancel a commitment before it is rolled, both points lost, one cancellation per action (`guide.txt`; variant B of `design/playtest/requirements/opposing-resolve.md`, which calls itself "not an approved rule"). Resolve never refills between encounters and unspent Resolve carries forward (`resolve-and-d20.md`, approved). It is also the currency for permanent advancement (`resolve-and-d20.md`, approved).

**Two decks.** At most two deck types, World and Agency (`design/mechanics/cards/two-deck-architecture.md`, owner-approved). The candidate uses 24 World and 36 Agency cards (`cards.json`). One World card is revealed per exchange; its Encounter line gives +3 to a matching roll, and its Reward line names action types that earn an Agency draw. The GM draws privately for Resonance on a significant exposed supernatural operation and optionally for Legacy at a section end; an incompatible draw is skipped without redraw (`guide.txt` pp.3, 6).

**Hands.** Each player draws two Agency cards, keeps them private, and holds at most three (draw, then discard). One Agency card per actor per primary action (`guide.txt`).

**Trading.** Only at a narrative section boundary, never mid-section; a session break is not a boundary (`design/mechanics/cards/section-boundary-trading.md`, owner decision). The candidate allows voluntary one-for-one trades (`guide.txt` p.7).

**Exchange order.** No initiative roll: events under way, then those placed to intervene, then others; ties go clockwise from a rotating seat, GM last (`guide.txt` p.3).

**Injury.** Minor has no lasting effect; serious limits a capability; grievous removes one; critical danger and incapacity are tracked separately; one line on the sheet; no hit points or damage roll (`design/injury-recovery-simplicity.md`, approved). One treatment roll at 18 under pressure; states are untreated, recovering, recovered (`guide.txt` p.6).

**Awards and advancement.** At debrief, one Resolve to a character who learned something consequential through risk, sacrifice or discovery, including a costly failure; otherwise none. All Resolve is banked and "purchases are deferred" (`guide.txt` p.7). Permanent advancement happens only at section boundaries (`resolve-and-d20.md`). **There is no approved price list.**

**Character creation.** Pregenerated roles only: six sheets with one +5 specialty, +2 for everything else, gear, needs and an optional aspiration (candidate `characters.html`). The only creation procedure is `design/playtest/declarative-character-creation-draft.md`, "Not adopted mechanics".

## Disagreements and superseded rules

| Topic | Older or conflicting source | Current |
|---|---|---|
| Dice | 2d6 + rating in `design/playtest/aevor-0.1.md`, `the-bell-beneath-the-city.md`, `design/meaningful-uncertainty-and-dramatic-resolution.md`, and every file in `research/mechanics/simulations`, `character-creation`, `cards` | d20 (`resolve-and-d20.md`, approved 2026-11-29) |
| Targets | 7/9/11/13 (0.1) | 12/18/25 (integrated-01, candidate) |
| Ratings | +0/+1/+2/+3/+4/+6 (0.1, creation draft, fairness draft); +0/+2/+5/+8 (`adversary-example-library.md`); +3 courier, cap +7 (`LINKED-PROTOCOL.md`) | +5 / +2 on candidate sheets. No rating scale is approved |
| Situational modifier | Advantage/disadvantage on 3d6 (0.1 and `design/cards/encounter-agency-catalog-001.md`, `profession-interdisciplinary-catalog-001.md`) | Flat +3/+5/+7 on cards, −3 to target for help (integrated-01, candidate). The two card libraries in `design/cards` are written for the superseded model |
| Starting Resolve | 2 (0.1); 5 (integrated-01); "3/5/7 as experimental values" (`resolve-and-d20.md`) | 3 (candidate) |
| What Resolve buys | +2 or one step less injury, once per action (0.1) | Extra d20 worth at least 10 (`resolve-and-d20.md`) |
| Spend limit | "no fixed cap initially" (`resolve-and-d20.md`); "repeat spending if available" (integrated-01) | Two commitments per action (candidate) |
| Improving a success | "remains open" (`resolve-and-d20.md`) | Stop on success (candidate) |
| Injury penalty | "serious impairs relevant action by 2" (integrated-01) | Functional limits, no numeric penalty (approved injury doc; candidate README says approved decisions govern) |
| Critical condition | Constitution roll vs 9 (0.1, "explicitly experimental") | No roll; "track critical danger" and treat at 18 (candidate) |
| Initiative | d6 per side (0.1) | Fiction order, no roll (candidate) |
| Decks | 30-card personal decks with class cards (`README.md`); six shared + six personal cards (0.1); separate Resonance deck of up to 100 cards (`resonance-deck.md`); 24 class-specific concepts (`prototype-catalog-01.md`) | Two shared piles, 24 + 36; "No extra physical deck for classes, backgrounds, experience or supernatural capabilities" (`two-deck-architecture.md`). Whether class cards exist at all is unresolved: `character-development-and-mechanical-simplicity.md` still says classes give "access to specialized cards" |
| Starting hand | One card, draw only when awarded (0.1) | Two cards, cap three (integrated-01, candidate) |
| Advancement price | 6 + 2 per prior upgrade (`experiments/resolve-section-economy-01.md`, `hand-capacity-advancement-13.md`); hand capacity 3/5/8 (exp. 13); 3 Resolve per +1 (`LINKED-PROTOCOL.md`) | None. Candidate defers purchases |
| Award rule | Per-objective success award (`LINKED-PROTOCOL.md`), which `LINKED-README.md` warns is self-reinforcing | One Resolve for consequential learning, including failure (candidate) |
| Setting | "The Black Accord" (`README.md`); "Chicago, 1927 is an illustrative location and date, not an approved setting decision" (`design/campaigns/opening-ritual.md`) | "Chicago in 1927 is the initial playable setting" (`historical-worldbuilding-methodology.md`, approved) |
| Secrecy | "Behind the Veil", restrictions on magic (`README.md`) | "Deliberate secrecy is explicitly rejected" (`human-knowledge-and-modernity.md`, approved) |
| Price of magic | "intent, medium and price" (`README.md`) | No mandatory price or sacrifice (`magic-operational-requirements.md`, approved) |
| Attributes | Nine candidates vs six candidates, "Neither selected" (`character-development-and-mechanical-simplicity.md`); "eight vs nine" (`skill-competence-and-attribute-requirements.md`) | Candidate sheets have no attributes |
| Pregens | Vincent, Ruth, Clara, Eleanor, Thomas (0.1; surnames and Arthur Whitcomb in `RESULTS-011.md`) | Six unnamed roles (candidate). Two different cast lists exist |
| "The warehouse" | 0.1 reference encounter (guards, enhanced human, artifact shipment) | "The Warehouse That Remembered" (integrated-01, candidate). Different scenarios with the same setting |
| Duplicate requirements | `requirements/magic-adventure-verification.md` restates PT-036–068 | `magic-setting-equipment.md` and `adventure-verification.md` (KICKOFF flags the overlap) |

---

# Section 2. Holes

Each was searched for with grep across the scoped paths. "Direction only" means an approved principle exists but no usable rule or content.

**Player's Book**

1. **Character creation procedure for non-pregens.** Only `declarative-character-creation-draft.md` ("Not adopted") and a budget illustration on the superseded 2d6 scale. No steps a player can follow, no starting budget.
2. **Attribute list.** Two candidate lists, neither selected; the candidate sheets use none.
3. **Skill or competency list.** "Approximately 30 core skills" and "60–100 general competencies" are targets; no list exists (grep `skill list|core skills|skill catalog`: only the target statements).
4. **Rating scale on d20.** No approved ladder between untrained and master; three incompatible scales are in use.
5. **Classes and traits.** Fifteen candidate class names and eight trait names with no definitions or effects.
6. **Advancement costs and what can be bought.** No price list, no prerequisites table, no rule for raising hand capacity. Resolve is banked with nothing to spend it on.
7. **Degrees of success.** The candidate has only "margin of five intensifies". The clean/costly/partial/strong/exceptional ladder required by PT-004 is not written for d20.
8. **Blank character sheet.** Only six pre-filled role sheets (grep `character sheet`: requirements and directions only).
9. **Equipment and price lists.** `equipment-and-possessions.md` sets direction and "adds no numbers" (grep `price list|equipment list`: 0 files in scope). Data may exist in `research/history/equipment-1927/`, outside this scope.
10. **Means and standard of living.** Named as the money model; no tiers or examples defined.
11. **Player-facing magic rules in scope.** Only design vocabulary here. `design/magic/magic-player-chapter-0.1.md` exists outside this scope and was not read.
12. **Example of play.** No table dialogue anywhere (grep `example of play|play example|actual play`: only requirements mentioning the need). The candidate README walkthrough is a dice log, not prose.
13. **"What is a roleplaying game" introduction and glossary.** Grep for both: no content, only a requirement to "use one shared glossary".
14. **Conditions list.** 0.1 gives four examples (pinned, prone, restrained, disarmed); no d20-era list.
15. **Character death, retirement and replacement.** Requirement PT-015 only.

**Game Master's Book**

16. **How to set a target.** Three numbers and no guidance or examples for choosing between them, or for targets above 25.
17. **Adversary stat format, approved.** A proposed template and 35 "NOT mechanically validated" profiles on an unapproved +0/+2/+5/+8 scale. No bestiary.
18. **Combat procedure as a chapter.** The d20 candidate has half a page (p.6 "Resolve the stakes once"); weapon effects exist only in 2d6 0.1 wording.
19. **Investigation, social, stealth, pursuit and hazard procedures.** Requirements PT-027, PT-029, PT-031–034 only; clue handling appears only inside the two adventures.
20. **Section-boundary procedure.** How a GM recognises a section end, sizes awards across a campaign, and runs Legacy draws is one paragraph in the candidate debrief.
21. **Resonance triggers and administration.** "Trigger candidates (not finalized)"; the candidate hard-codes a single trigger for one scenario.
22. **Campaign frame beyond session one.** The candidate says "No second session is written yet." The opening-ritual campaign is three short premise notes. No campaign structure, arc or sandbox material.
23. **Campaign ledger and record sheets.** Named in `equipment-and-possessions.md` (grep `campaign ledger`: that file only); no format. A belief record is sketched in `knowledge-reputation-networks.md`.
24. **Adventure-writing template.** Principles exist in three approved notes; no template or worked method.
25. **Second adventure on d20.** `the-bell-beneath-the-city.md` is still 2d6.
26. **Safety and table tools.** Grep `session zero|safety tool|lines and veils|x-card`: no content (one false hit). Content defaults in `equipment-and-possessions.md` §8 cover publisher policy, not table practice.
27. **Session zero and campaign setup.** Not found.
28. **Downtime and recovery time.** Direction only ("serious injuries may take weeks" in 0.1; grep `downtime`: three mentions, all open items).
29. **Chicago gazetteer, NPC and name lists, random tables.** Nothing in scope (grep `random table|name list|NPC names`: one prohibition on bad random tables). Material may exist in `design/setting/` and `research/history/`.
30. **Faction rules.** Requirement PT-035 and a profile template; no playable faction write-ups in scope.
31. **Card timing reference agreed by review.** Page 3 of the candidate is the only one, and five ambiguities in it are open findings in `handoff/blind-review.md`.
32. **Any human playtest result.** Every document says none has occurred. Time-to-teach, session length and fun are unmeasured.

---

# Section 3. Best existing prose

1. `design/human-history.md` — "Humanity and monsters" and the closing lines: "There are monsters, and that is why humanity becomes strong" and "Humanity endures because generations have learned how to live within it. And sometimes, humanity does considerably more than endure. It flourishes." The best statement of tone in the repository.
2. `design/human-history.md` — "Foundational principles" (seven lines ending "Hope is justified by history, not guaranteed by destiny"). Ready for an epigraph page.
3. `design/foundational-design-principle.md` — the single quoted sentence: "simple to learn, quick to adjudicate, difficult to predict and capable of representing extraordinary complexity without requiring extraordinary bookkeeping."
4. Candidate `guide.txt` — PLAYER / 02, opening paragraph: "At the river warehouse a man has been missing since the whistle blew. His sister heard him calling through the loading door. She stood there when they opened it. There was nobody on the other side." **[warehouse branch]**
5. Candidate `guide.txt` — PLAYER / 02, "When the outcome matters" through "A witness at the gate". The whole core rule and a worked example in about 250 words. **[warehouse branch]**
6. Candidate `guide.txt` — CUT APART / 07, "Researcher's field note": "Don't correct the angle by eye. If a second outline appears, ask somebody else to watch the machinery. I could never watch both." A model for in-world handouts and for how magic reads at the table. **[warehouse branch]**
7. Candidate `characters.html` — role introductions, e.g. Mechanic: "You have spent enough nights repairing loading equipment to know which sounds mean everyone should step away." A model voice for pregens and profession write-ups. **[warehouse branch]**
8. `design/equipment-and-possessions.md` — "1. Circumstance before item": "A telephone was in a drugstore, an X-ray at a hospital, a fingerprint file at headquarters", followed by the four questions. Usable nearly verbatim to open the equipment chapter.
9. `design/historical-worldbuilding-methodology.md` — "Review criteria" and the line "Aevor should make our world feel larger, not make humanity's accomplishments feel smaller." Also `design/human-knowledge-and-modernity.md` — "Supernatural visibility and public understanding", the newspaper example: "The mystery is not necessarily that something happened, but what happened and why."
10. `design/meaningful-uncertainty-and-dramatic-resolution.md` — "Purpose" ("A good solution is not necessarily a successful execution") and the gateway example; with `design/replayability-and-adventure-design.md` ("a world to explore, not a ladder to climb") and `design/integrated-character-and-adventure-development.md` ("not an infinitely escalating game, but an indefinitely interesting world").

Honourable mention for the GM book: `design/playtest/requirements/failure-resilience.md` — "GM response framework" (five steps), and `design/playtest/requirements/adversary-example-library.md` profile names such as Hungry House, Second Telephone, Faithful Revolver and Clockwork Porter, which are evocative even though the stats are unvalidated.
