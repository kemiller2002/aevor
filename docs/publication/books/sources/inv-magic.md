# Inventory: magic, cosmology, supernatural ecology and "ancients" material

Scope read: every file under `design/magic/` (89 files: 84 `.md`, 5 `.cjs`), every file under `design/cosmology/` (46 `.md`), plus `design/magic-operational-model-expanded.md` and `design/magic-operational-requirements.md`. Worktree `/home/user/aevor-wt/books` at commit `c3c4c16`. Nothing in the repo was modified.

How files were read: all 46 cosmology files and the two operational files in full; all magic design notes, both chapters, both catalogues, the toolkit, access note and decision register in full or near-full; long experiment files by header/status, question/design, and interpretation/findings sections (not the raw result tables or traces).

Three facts that shape everything below:

1. **There are almost no decision IDs.** The only ID'd decisions in scope are `OD-EQ-01`, `OD-EQ-02`, `OD-EQ-03` (in `design/cosmology/supernatural-equipment-direction.md`). Everything else that is approved is marked in prose as "Accepted owner decision", "Owner-approved direction" or "owner-established", and is identified here by file. `design/magic/cosmology-decision-register.md` is a consolidation and index, not a numbered register; its eight "current governing direction" items are cited below as "Register §1–§8".
2. **Nothing in scope is final rules text.** The most mature player-facing prose is "playtest draft 0.1". No human playtest has been run on any of it (every file says so).
3. **One live contradiction the books must not inherit.** The 2026-11-28 cosmology notes say history is *permanently* preserved (`historical-persistence.md`, `destruction-and-historical-recovery.md`, `cumulative-historical-identity.md`, `historical-engineering.md`). The later owner revision says "nothing is eternal, even information" (`design/magic/finite-information-and-epoch-transition.md`, Register §3). The register says the later one governs, but the cosmology files were never amended and `temporal-design-conversation-register.md` (same date) still lists permanent persistence as "verified existing canon".

Legend for the table:
- **Audience**: P = player-safe; GM = GM-only secret; Both = contains separable player and GM layers; Int = internal design/evidence, neither book.
- **Use**: A = prose reusable nearly as-is; B = source to rewrite; C = internal evidence only.

---

## A. File table

### A1. `design/` root (2)

| Path | What it actually contains | Status as stated | Audience | Use | Feeds |
|---|---|---|---|---|---|
| design/magic-operational-requirements.md | Clarifies that magic always needs means and conditions but never a mandatory cost or backlash; splits requirement / source / cost / consequence. | "Approved clarification (2026-11-29)"; distinctions "proposed" | Both | B | Player: how a procedure is paid for. GM: adjudicating cost |
| design/magic-operational-model-expanded.md | Nine functional component roles (focus, reagent, catalyst, geometry, artifact, environment, body, consciousness, another entity), six ways to "use oneself", the consequence taxonomy, and a compact Tissue Restoration entry. | "Approved for preservation 2026-11-29"; mechanisms illustrative | Both | B | Player: components sidebar. GM: consequence model |

### A2. `design/cosmology/` (46)

| Path | What it actually contains | Status as stated | Audience | Use | Feeds |
|---|---|---|---|---|---|
| design/cosmology/foundations.md | "Magic is science humanity does not yet understand", has always existed, humanity is getting better at it; eight candidate ancient-power categories (First, Architects, Sovereigns, Exiles, Concordant, Unbound, Remnants, Ascendant); ten open questions. | Accepted owner decisions + proposals; one open question since superseded by immutable-laws.md | Both | B | Player: opening premise. GM: cosmology overview |
| design/cosmology/immutable-laws.md | Fundamental laws never change; conditions do; reality is multilayered. | Accepted owner decisions | Both | B | GM cosmology; one line in player chapter |
| design/cosmology/mathematical-reproducibility.md | Same procedure under same relevant conditions reproduces the effect; E = F(x1..xn; S) as conceptual notation; dice stand for unresolved uncertainty. | Accepted owner decisions + proposed model | Both | B | Player: "magic is repeatable". GM: why no spell-failure roll |
| design/cosmology/conditional-substrates.md | Different phenomena need different substrates; no universal requirement for a conscious or living practitioner. | Accepted owner decision | GM | B | GM: machines, devices, natural phenomena |
| design/cosmology/plane-topology.md | Distinct multidimensional planes that intersect, overlap and move relative to each other. | Accepted owner decisions | GM | B | GM: planes chapter |
| design/cosmology/conditional-time.md | Time across realities can run faster, slower, backwards or by events. | Accepted owner decision | GM | B | GM: time |
| design/cosmology/no-universal-clock.md | No universal present or privileged timeline. | Accepted owner decision | GM | B | GM: time |
| design/cosmology/conditional-causality.md | "Model D": whether history can be altered depends on conditions; causal weight and causal hardening. | Accepted owner decisions | GM | B | GM: history alteration |
| design/cosmology/historical-persistence.md | Past states remain permanently and can be retrieved; the create-object / alter-history / retrieve-copy exploit. | Accepted owner decisions (2026-11-28); "permanently" superseded by finite-information note | GM | B (reconcile first) | GM: history and retrieval |
| design/cosmology/destruction-and-historical-recovery.md | Nothing can be absolutely erased; destroyed things can come back "in some form". | Accepted owner decision; absolute form superseded | GM | B (reconcile first) | GM: death and return |
| design/cosmology/cumulative-historical-identity.md | A thing is all its history up to its present state. | Accepted owner decision; its "permanent persistence" premise flagged superseded in disconnected-ancient-origins experiment | GM | B | GM: identity; creature design |
| design/cosmology/historical-engineering.md | Historical properties can be deliberately manipulated and transferred. | Accepted owner decision | GM | B | GM: artifacts, provenance |
| design/cosmology/cost-and-resistance.md | Every manipulation of reality has a price; repetition makes an operation progressively harder. | Accepted owner decisions; "price" later reconciled in manifestation-cost note | GM (resistance fact is player-safe) | B | GM: resistance. Player: "reality changes with use" |
| design/cosmology/distributed-resistance.md | "Model E": resistance accumulates per property; swapping one heavily used property of four can make the operation easier. | Accepted owner decisions | Both | B | Player: substitution. GM: resistance tracking |
| design/cosmology/component-saturation.md | Societies can deliberately exhaust a component so no one can use it; squid ink as the illustrative saturated component. | Accepted owner decisions | Both (purpose of ancient saturation is GM) | B | GM: defensive saturation. Sidebar |
| design/cosmology/resistance-recovery-and-entity-denial.md | "Time heals reality"; ancient entities may be locked out because their access mechanisms were saturated, and return when they find a new one. | Accepted owner decisions | GM | B | GM: ancients; campaign threat logic |
| design/cosmology/conditional-resistance-recovery.md | Recovery differs by property and follows no universal clock. | Accepted owner decision | GM | B | GM: resistance |
| design/cosmology/conditional-opposition.md | "Model E": no universal dominance rule between competing mechanisms; everything has strengths and weaknesses. | Accepted owner decisions | GM | B | GM: countermeasures, no power ranking |
| design/cosmology/local-conditions-and-overrides.md | Anything in a plane obeys local rules unless it has an override mechanism. | Accepted owner decisions | GM | B | GM: planes, expeditions |
| design/cosmology/transplanar-capabilities-and-navigation.md | Transplanar abilities are independent, not a ladder; journeys may need intermediate planes. | Accepted owner decisions | GM | B | GM: travel |
| design/cosmology/reality-engineering.md | With sufficient power any reality can be manipulated; laws cannot. | Accepted owner decision | GM | B | GM: ancients' scale |
| design/cosmology/extent-of-reality.md | Greater reality has "no size"; no inventory of planes. | Accepted owner decision | GM | B | GM: cosmology (one paragraph) |
| design/cosmology/identity-and-transcendence.md | Identity is multidimensional; a soul or consciousness can move between planes; ghosts and transcended former humans exist. | Accepted owner decisions | GM | B | GM: ghosts, ancients |
| design/cosmology/nature-of-life.md | Humanity does not fundamentally understand life; deliberately unresolved. | Accepted owner decision | GM | B | GM: ecology principles |
| design/cosmology/mystery-and-origins-of-life.md | Preserve real mystery about where life can form, even at author level. | Accepted owner decision | GM | B | GM: ecology principles |
| design/cosmology/cognitive-limits-and-translation.md | Humans can be fundamentally unable to understand aspects of other planes ("a colour that does not exist"). | Accepted owner decisions | Both | B | GM: planes. Player: tone sidebar |
| design/cosmology/fundamental-epistemic-limits.md | Everyone thinks they understand the laws; no one, including transcendent beings, perceives them all. | Accepted owner decision | Both | B | Chapter-opening theme, both books |
| design/cosmology/knowledge-and-internalization.md | Reading a dangerous proof is harmless; working through and internalising it can be the hazard. | Accepted owner decision (emphasis later corrected: danger = practice draws attention) | GM | B | GM: dangerous knowledge |
| design/cosmology/obsolescence-and-fallibility.md | Techniques go obsolete as conditions change; "even the mightiest entities can be undone". | Accepted owner decisions | Both | B | GM: ancients. Player: tone |
| design/cosmology/morality-and-mechanisms.md | Objective morality unresolved; a cruel mechanism can serve a good end; better mechanisms may exist unknown. | Accepted owner decisions | GM | B | GM: moral framing, no alignment |
| design/cosmology/magic-and-professional-identity.md | Magic is not a class, profession or guild; ordinary professions acquire supernatural expertise; candidate disciplines and rival in-world theories. | "Owner-approved direction, 2026-11-30" | P | B | Player: who practises magic; character concepts |
| design/cosmology/public-belief-and-law.md | Most people have no idea magic is real; treated as quackery or stage show; lawful because nobody outlawed it; no masquerade. | Owner direction + draft implications | P | B | Player: the world's attitude to magic |
| design/cosmology/supernatural-equipment-direction.md | Instruments are adapted 1927 instruments; anomalies are a common first sign; saturation attaches to a mass-sold preparation. | Owner-approved, 2026-12-05, IDs OD-EQ-01/02/03 | P (rule 3's reason is GM) | B | Player: instruments. GM: why no mass market |
| design/cosmology/learning-magic.md | Books, trial and error, apprenticeship as learning routes; the machinist example. | "Draft 2026-11-30"; mechanics not approved | P | B | Player: learning a procedure |
| design/cosmology/magical-principles-techniques-procedures.md | Principle / technique / procedure / application layering; procedure-record fields; ten technique families (locate, couple, separate, stabilise, redirect, translate, filter, preserve, retrieve, transform). | "Draft, 2026-11-30. Not approved mechanics" | Both | B | Player: reading a procedure entry. GM: authoring |
| design/cosmology/magical-procedure-catalog.md | 100 named procedures in 10 groups of 10 (Spatial, Temporal, Biological, Material, Consciousness, Energetic, Historical, Planar, Protective, Informational), each one-line effect + limitation. | "Draft 2026-11-30"; all provisional, unvalidated | Both (names/effects player-safe) | B | Player: procedure list appendix. GM: seed list |
| design/cosmology/magical-instruments-and-manufacturing.md | 30 devices I-001 to I-030 in five tables, device lifecycle, commercial maturity stages, five integrated systems. | "Draft 2026-11-30"; catalog explicitly "stays a draft" | Both | B | Player: equipment. GM: device profiles |
| design/cosmology/obsolete-magic-and-technological-competition.md | 20 supernatural technologies O01–O20 each beaten by a conventional competitor, with a surviving 1927 niche; adventure hooks. | "Draft 2026-11-30" | P | B | Player/GM setting colour; adventure seeds |
| design/cosmology/magic-adoption-and-commercialization.md | Thesis "magic is easier to demonstrate than industrialise"; adoption barriers; the historical-impact gate; seven 1927 ventures. | "Proposed draft, 2026-11-30" | Both | B | GM: why 1927 still looks like 1927. Player: occult economy |
| design/cosmology/extraplanar-exploration-and-commerce.md | Twelve candidate environments (Cold Shore … Abandoned Works), expedition lifecycle, trade problems, ten adventure seeds. | "Draft 2026-11-30"; not approved facts | GM | B | GM: planes gazetteer; expeditions |
| design/cosmology/supernatural-ecology.md | The bestiary baseline: 12 overlapping classifications, the eight Primordials, creature record fields, four knowledge layers, 185-entry publication target. | "Owner approved preservation of this design baseline" 2026-11-29; specifics provisional | Both (layers 1–2 player, 3–4 GM) | B | GM: bestiary intro. Player: folklore layer |
| design/cosmology/supernatural-ecology-rules.md | Fourteen operating principles (emergence, identity, sustenance, power, reproduction, adaptation, relationships, habitat, death and return, scarcity, evidence, authoring, tests, open decisions). | "Proposed draft, 2026-11-30" | GM | B | GM: how creatures work; creature authoring |
| design/cosmology/humanity.md | 20 ordinary human profiles, 9 supernatural human characteristics (sensitive, practitioner, bound, altered, inheritor, displaced, returned, distributed, sustained), encounter interface. | "Draft, 2026-11-30" | Both | B | GM: human NPCs. Player: character concepts (needs owner call) |
| design/cosmology/remaining-creature-families.md | Named candidates for seven families with one-line hooks and test lists. | "Provisional, 2026-11-30"; not canon | GM | B | GM: bestiary entries |
| design/cosmology/primordial-epoch-transition-candidates.md | The eight Primordials re-read as responders to the planar shift, plus portrayal constraints and three information layers. | "Owner-requested preservation of ideas" 2026-12-04; hypotheses | GM | B | GM: ancients chapter |
| design/cosmology/temporal-design-conversation-register.md | Digest of the 28 Nov–4 Dec owner conversations on time, causality and the planar shift, with commit anchors. | Retrospective register; "not a replacement for governing decisions" | Int | C | Provenance only |

### A3. `design/magic/` — design direction and chapter-grade documents (40)

| Path | What it actually contains | Status as stated | Audience | Use | Feeds |
|---|---|---|---|---|---|
| design/magic/foundational-decisions.md | The core: magic is a property of reality resting on knowledge, components, location; no mana, slots, quotas, schools or level gates; feasibility / execution / outcome. | "Approved design direction" 2026-12-04; numbers open | Both | B | Both books: the first page of the magic chapter |
| design/magic/natural-laws-and-magical-phenomena.md | Consolidated eleven-section statement: natural and accidental magic, planes, time, resistance, cost reconciliation, 1927 society, owner quotes on resistance. | "Consolidated design direction" 2026-12-04 with 12-05 owner additions | Both | B | GM: cosmology overview. Player: premise |
| design/magic/relationships-and-complexity.md | Relationship types beyond distance (origin, history, identity, resonance, causal) and the three-layer architecture: world laws / discovered knowledge / playable procedures. | Owner-supported direction; architecture "proposed" | GM | B | GM: how the book is layered; relationships |
| design/magic/epistemic-uncertainty-and-discovery.md | Owner requirement that magic stay deep, mysterious and unsolvable from a rules chapter; silver-component example. | "Owner-directed design requirements"; implementation unapproved | Both | B | Book architecture rule; GM fairness guidance |
| design/magic/practical-competence-and-transmission.md | Fire-with-tinder and engineering-book analogies; awareness / procedure / competence / theory are separate, not a ladder. | "Owner-approved direction"; mechanics experimental | P | B | Player: what your character knows |
| design/magic/dangerous-knowledge-and-capability.md | Eight candidate dangers of knowledge, then the governing owner correction: practising magic draws attention from humans and planar creatures. | Owner reaffirmation + "governing clarification" 2026-12-05 | Both | B | Player: "the danger of knowledge". GM: observers |
| design/magic/collective-resistance-and-defensive-saturation.md | Resistance is collective across all users of a property; some ancient sacrifices were done to deny a capability, not to use it. | "Owner-established direction" 2026-12-05 | Both (defensive-purpose detail in a given scenario is GM) | B | Player §5. GM: ancient works |
| design/magic/historical-development-and-public-awareness.md | No conspiracy explains 1927; magic is under-understood, not hidden; the open problem of simple reliable magic. | "Owner-approved preservation of recovered design direction" | Both | B | Setting chapter; GM history of magic |
| design/magic/nonhuman-expression-and-execution-compatibility.md | Magic is not built around human bodies; "He pulled out his teeth so he could speak the words clearly." | "Owner-approved governing direction"; examples experimental | Both | B | GM: nonhuman procedures. Sidebar/opening line |
| design/magic/finite-information-and-epoch-transition.md | Owner revision: nothing is eternal, even information; humanity is at the start of a very long epoch while the old ones watch reality disappear. | "Explicit owner-proposed revision"; mechanism experimental | GM | B | GM: the big secret |
| design/magic/finite-surplus-and-planar-capacity.md | Each reality sustains itself; bridges and alterations need a finite surplus left by collapsed realities; "too many realities" hypothesis. | Owner-established premises + owner hypothesis | GM | B | GM: cosmology, cost of bridges |
| design/magic/manifestation-cost-and-historical-repurposing.md | "Nothing is free": continuing something from a stopped history draws support from things not currently needed, such as history. | "Owner-established direction" | GM | B | GM: cosmology; why the old ones notice |
| design/magic/planar-reindexing-and-relational-interdependence.md | The planar shift is "like updating the index in a database"; old ones don't crush realities because it's "like touching a spiderweb". | "Owner-established analogy and constraint" | GM | B | GM: planar shift; ancients' restraint |
| design/magic/reality-is-ephemeral-information-is-eternal.md | The earlier axiom "Reality is ephemeral. Information is eternal." | Owner-stated; **superseded** by finite-information note | Int | C | Design history only |
| design/magic/immutable-information-and-reconstructed-histories.md | Owner proposal that beings tap immutable information to reconstruct timelines, avoiding infinite parallel universes. | Owner-proposed; absolute form **superseded** | Int | C | Design history |
| design/magic/eternal-existence-data-and-superseded-histories.md | "The data of where things existed when is eternal. Things are not."; 1890/1905 Chicago building example. | Owner-established; "eternal" **superseded** (access survives only while information exists) | Int (GM idea survives) | C | Design history; idea of superseded histories feeds GM |
| design/magic/ancient-cognition-and-temporal-perspective.md | Portrayal constraint: don't write old ones as long-lived humans; nine things to establish per entity. | "Owner-established portrayal constraint" | GM | B | GM: running ancients |
| design/magic/ancient-experimentation-and-patient-optionality.md | "I'll try 1000 different things and see which one works. I can wait." | "Owner-endorsed characterization direction" | GM | B | GM: ancients |
| design/magic/ancient-foreknowledge-and-epoch-preparation.md | Some old ones anticipated the transition and prepared; 1927 oddities may be old contingencies. | "Owner-favored campaign direction" | GM | B | GM: ancients, campaign frame |
| design/magic/ancient-adaptive-preparedness.md | "They aren't foolish. They plan for failure and adapt."; authoring fields and examples where a loss stays a loss. | "Owner-established characterization direction" 2026-12-17 | GM | B | GM: ancients |
| design/magic/unending-staircase-of-ancient-transformation.md | No single ascension ritual: "a long staircase … it doesn't end, as long as you don't accidentally fall off". | "Owner design direction", exploratory implications | GM | B | GM: ancients; how beings become what they are |
| design/magic/the-keeper-individual-profile.md | A full provisional Great Old One: identity, interests, experienced history (the Severance), perception, capabilities, blind spots. | "Exploratory individual … not approved canon" | GM | B | GM: worked example ancient |
| design/magic/the-shelves-refuge-civilization.md | A nonhuman civilisation of about 80,000 on terraced formations: environment, senses, seven-stage history, institutions (Passage Office, Houses of Measure, Record Houses). | "Provisional worldbuilding … not final canon" | GM | B | GM: worked example plane and people |
| design/magic/last-familiar-thought-campaign-concept.md | A 3–5 session arc: the Keeper's coming transformation may strand a refuge; seven outcome families A–G. | "Exploratory story treatment … not established canon" | GM | B | GM: sample campaign arc |
| design/magic/starting-magical-access-0.1.md | Instruction / practical capability / access as three record facts; four sample backgrounds mapped to P01–P10. | "Playtest option 0.1" 2026-12-15 | P (table references are playtest IDs) | B | Player: character creation — magic |
| design/magic/magic-player-chapter-0.1.md | A complete nine-section player magic chapter (~3,100 words) with fiction opener, table examples, ANS-1 entry and six-step quick reference. | "Player rules chapter — playtest draft 0.1" 2026-12-07 | P | **A** | Player: the magic chapter itself |
| design/magic/magic-chapter-gm-companion-0.1.md | GM side of that chapter: routine / uncertain / blocked routes, sparse record, world vs character vs observer, release gates. | "Provisional" 2026-12-07 | GM | **A/B** | GM: running magic |
| design/magic/magic-chapter-editorial-audit-0.1.md | Sixteen adjudication cases R01–R16 with expected routes, and 11 consistency checks. | Audit; no human playtest | Int (R01–R16 table reusable for GM) | C (table B) | GM: worked rulings table |
| design/magic/playable-procedure-catalogue-player-0.1.md | Ten procedure entries P01–P10 in a fixed seven-field format. | "Provisional playtest fixtures" 2026-12-15 | P (only entries a character has) | **A** | Player: procedure entries |
| design/magic/playable-procedure-catalogue-gm-0.1.md | Sealed dependency matrix for P01–P10 and four encounter vignettes. | "Candidate fixture implementations, not canon"; "Do not give this file to players" | GM | **A/B** | GM: procedure truths; sample encounters |
| design/magic/gm-evidence-and-hypothesis-toolkit-0.1.md | How to prepare a mystery, the evidence record, at-table protocol, clue prompts, six-question quick reference. | "Experimental; not approved core rules" | GM | **A/B** | GM: running investigations |
| design/magic/research-and-experimentation-prototype-0.1.md | Seven research activities, the play loop, minimal evidence ledger. | "Experimental tabletop design" | Both | B | Player: research. GM: adjudicating it |
| design/magic/adjudication-engine-prototype-0.1.md | Five-step adjudication loop over phenomenon / procedure / conditions / state / evidence, with walkthroughs. | "Theoretical prototype, not approved rules" | GM | B | GM: adjudication procedure |
| design/magic/phenomenon-generation-prototype-0.1.md | Protocol for inventing an unestablished fact fairly: 2–4 candidate mechanisms, commit before resolving, d20 neutral draw. | "Experimental tabletop framework" | GM | B | GM: ruling on novel magic |
| design/magic/campaign-reality-ledger-prototype-0.1.md | Sparse record types for persistent supernatural facts (entity, relationship, condition, procedure, knowledge, event, evidence). | "Proposed design, not approved core mechanics" | GM | B | GM: campaign bookkeeping |
| design/magic/magical-procedure-representations-prototype-0.1.md | Four views of one procedure: player notebook, recovered manuscript, practitioner handbook, GM reference. | "Provisional usability design" | Both | B | Both: how procedures are presented |
| design/magic/magical-procedure-representations-player-packet-0.1.md | The ANS-1 player packet: Ashmere fragment 4B manuscript with translation notes, plus practitioner handbook. | "Spoiler-free experimental handout" | P | **A** | Player: sample handout; manuscript prose |
| design/magic/magical-procedure-representations-gm-reference-0.1.md | ANS-1 sealed truth: which manuscript instructions are causal, which are incidental. | "Experimental, noncanonical fixture truth"; do not give to players | GM | **A/B** | GM: worked sealed reference |
| design/magic/experimental-phenomenon-library-0.1.md | Forty phenomena M01–M40, each with GM fixture, known method, visible evidence, discriminating experiment. | "Noncanonical test fixtures, not approved spells" | GM (visible-evidence line is player-safe) | B | GM: phenomenon bank; source of future procedures |
| design/magic/phenomenon-library-stress-tests-0.1.md | Combination tests C01+ of library entries with expected outcomes and design gaps. | "Experimental authored walkthroughs" | GM | C/B | GM: combination rulings |

### A4. `design/magic/` — playtest packets and usability materials (8)

| Path | What it actually contains | Status as stated | Audience | Use | Feeds |
|---|---|---|---|---|---|
| design/magic/playtest-the-room-that-never-burned-0.1.md | A 2–3 hour hotel-mirror mystery with three secret truth cards (alternate reality / recording / persistent consciousness). | "Experimental, noncanonical"; unplayed | Both (handout P; truth cards GM) | B | GM: sample adventure; player handout |
| design/magic/playtest-the-unsuccessful-experiment-0.1.md | The Ashmere Research Bureau adventure: fixed GM truth, clue table, scene flow, plus 50 scripted trajectories. | "Experimental noncanonical"; unplayed | GM | B (first ~40 lines); C (traces) | GM: sample adventure |
| design/magic/playtest-the-unsuccessful-experiment-player-handout.md | One-page commission, cast, starting evidence and objective. | Player handout; fictional | P | **A** | Player/GM: sample handout |
| design/magic/magical-procedure-usability-player-integrated-0.1.md | ANS-1 handout as one continuous reference (test arm B). | Experimental handout | P | C | Layout test |
| design/magic/magical-procedure-usability-player-separated-0.1.md | Same content as three separate sheets (test arm A). | Experimental handout | P | C | Layout test |
| design/magic/magical-procedure-usability-playtest-protocol-0.1.md | Ready-to-run comparative protocol; no data collected. | "Ready-to-run provisional protocol" | Int | C | Playtest plan |
| design/magic/magical-procedure-usability-score-sheet-0.1.md | Blank facilitator scoring sheet. | Blank form | Int | C | Playtest plan |
| design/magic/cosmology-decision-register.md | Eight-point governing direction, supersession list, index of 39 documents, and dated updates through 2026-12-15. | "Consolidation … not a new blanket approval" | Int (source of truth for GM secrets) | C (§1–§8 are B) | Editorial control for both books |

### A5. `design/magic/` — experiments (36 `.md` + 5 `.cjs`)

All are internal evidence. Each says it is noncanonical and that no human playtest occurred. The "B-grade" column notes the few with a reusable idea.

| Path | What it actually contains | Status as stated | Audience | Use | Feeds |
|---|---|---|---|---|---|
| design/magic/ancient-preparedness-experiment-0.1.md | Synthetic comparison of preparation strategies (probes, robust, targeted, adaptive, archive) across 20 dependency domains. | Executed synthetic experiment | Int | C | Evidence for ancients portrayal |
| design/magic/campaign-reality-ledger-computational-experiment-0.1.md | Four deterministic ledger runs (192 decisions, 260 events). | Executed analytical harness | Int | C | Evidence for ledger |
| design/magic/collective-resistance-experiment-0.1.md | Sensitivity study showing defensive saturation can lapse, and failed effects can still deposit resistance. | Executed deterministic experiment | Int | C | Evidence for resistance |
| design/magic/competence-transmission-experiment-0.1.md | Authored walkthroughs of learning by text, observation, coaching and apparatus. | Theoretical walkthrough | Int | C | Evidence for learning rules |
| design/magic/complex-ritual-anatomy-experiment-0.1.md | Dissects one complex ritual and lists twelve findings S01–S12. | Authored walkthroughs | Int (S01–S12 reusable for GM) | C/B | GM: ritual rulings |
| design/magic/continuity-and-manifestation-energy-experiment-0.1.md | 12-unit reservoir models for the owner's "is energy finite" question. | Experiment; built on superseded axiom | Int | C | — |
| design/magic/cosmological-equilibrium-experiment-0.1.md | 1,400 simulated histories; zero major shifts. | Executed seeded ensemble | Int | C | Shows the phase-transition idea is unproven |
| design/magic/cosmological-phase-transition-experiment-0.1.md | Second candidate model of the transition using local feedback across 48/96 realities. | Executed seeded candidate | Int | C | — |
| design/magic/cost-of-becoming-experiment-0.1.md | Compares replacement, mediation, augmentation, reversible and unchanged transformation strategies. | Executed synthetic experiment | Int | C | Background for the Keeper arc |
| design/magic/disconnected-ancient-origins-and-knowledge-economics-experiment-0.1.md | Owner quotes that old ones may not share a plane or know each other and have forgotten names; plus a synthetic model. | "Owner design direction plus executed exploratory model" | GM (owner clarifications) / Int | B (first two sections); C (rest) | GM: ancients |
| design/magic/distributed-resistance-complex-procedures-experiment-0.1.md | Substitution study across multi-property procedures. | Executed deterministic study | Int | C | Evidence for substitution |
| design/magic/equivalent-magical-procedures-and-manufacturing-experiment-0.1.md | Tests when a recording or machine is truly equivalent to a performed ritual. | Executed fixtures | Int | C | Evidence for devices |
| design/magic/extreme-exploitation-entropy-experiment-0.1.md | Stress tests of immortality and entropy at owner request. | Conceptual stress tests | Int | C | — |
| design/magic/four-faction-discovery-experiment-0.1.md | Six-month walkthrough of four fictional Chicago organisations (Halden Institute, Ashwell Syndicate, Meridian Industrial Works, an Independent Company) given the same six procedures. | Authored walkthrough | Int (factions reusable) | C/B | GM: sample factions |
| design/magic/historical-diffusion-experiment-0.1.md | Counterfactual on how magical techniques would spread through history. | Experimental counterfactual | Int | C | Evidence for setting plausibility |
| design/magic/historical-information-repurposing-experiment-0.1.md | Source-vs-donor bookkeeping fixture with 13 abstract units. | Executed deterministic fixture | Int | C | — |
| design/magic/historical-weight-and-causal-resistance-experiment-0.1.md | Six Boolean dependency networks illustrating causal weight. | Executed finite tests; built on superseded axiom | Int | C | — |
| design/magic/interacting-ancient-intelligences-experiment-0.1.md | Synthetic model plus a proposal for a loose ancient "scientific civilisation" of exchanges. | Executed exploratory experiment | Int (proposal GM) | C/B | GM: ancients interacting |
| design/magic/magical-discovery-hidden-mechanisms-experiment-0.1.md | Seven research policies trying to find which of seven conditions are necessary. | Executed seeded comparison | Int | C | Evidence for research rules |
| design/magic/magical-observability-practice-and-attention-experiment-0.1.md | Policy experiment on who notices practice, ending in a tabletop proposal for tracking named observers. | Executed seeded experiment | Int (final section GM) | C/B | GM: attention and observers |
| design/magic/magical-operations-and-composition-experiment-0.1.md | Tags all 40 phenomena with ten operation labels (Perception, Transfer, Transformation, Connection, Separation, Reconstruction, Stabilisation, Displacement, Amplification, Suppression). | Experimental author vocabulary | Int | C | Possible GM index |
| design/magic/magical-principles-state-model-experiment-0.1.md | Seven-question state model (state, relationship, information, resources, conditions, change, persistence) tested on 32 scenarios. | Candidate author representation | Int | C | GM authoring checklist |
| design/magic/magical-procedure-representations-experiment-0.1.md | Deterministic test of the four-representation idea; findings list. | Executed authored fixture | Int | C | — |
| design/magic/magical-resources-and-persistence-experiment-0.1.md | Lifecycle fixtures separating initial input, committed support, throughput and residue. | Executed deterministic fixture | Int | C | Evidence for persistence rulings |
| design/magic/magical-systems-engineering-experiment-0.1.md | The Halden Experimental Station: seven coupled systems and fault traces. | Deterministic stress fixture | Int (station reusable) | C/B | GM: sample site |
| design/magic/magical-technological-diffusion-experiment-0.1.md | 12,900 simulated histories of four organisations competing over six designs under shared resistance. | Executed seeded counterfactual | Int | C | Adventure generators (final section) |
| design/magic/nonhuman-procedure-reproduction-experiment-0.1.md | Eight fixtures N01+ of humans reproducing nonhuman procedures (e.g. "Two Voices"). | Authored fixtures | Int | C/B | GM: nonhuman procedure examples |
| design/magic/opposing-temporal-arrows-experiment-0.1.md | Toy interface models for planes with opposed time direction. | Experimental candidate models | Int | C | — |
| design/magic/opposing-temporal-observers-experiment-0.1.md | Seeded experiment on what a backward-time observer can actually learn. | Executed seeded experiment | Int | C | — |
| design/magic/planar-web-computational-experiment-0.1.md | Ten network cases separating loss of access from loss of support. | Executed deterministic model | Int | C | Evidence for spiderweb |
| design/magic/playable-procedure-catalogue-experiment-0.1.md | 115 passing assertions over the P01–P10 fixtures. | Executed fixture checks | Int | C | — |
| design/magic/playable-procedure-composition-experiment-0.1.md | Combines P10 and P02 into a controlled cold apparatus; 936 trajectories. | Executed sensitivity study | Int | C | — |
| design/magic/strategic-patience-and-rapid-execution-experiment-0.1.md | Synthetic test of "wait, plan, test, then act fast". | Executed synthetic experiment | Int | C | Evidence for ancients portrayal |
| design/magic/superseded-history-retrieval-experiment-0.1.md | 14-record bookkeeping model of retrieving from a changed timeline. | Executed finite model; superseded axiom | Int | C | — |
| design/magic/three-preparations-campaign-experiment-0.1.md | Three ancients (Architect, Custodian, Naturalist) see the same future through different channels and prepare incompatibly around Chicago. | "Owner-favored campaign concept, exploratory fixture" | GM | B | GM: campaign frame |
| design/magic/unending-staircase-experiment-0.1.md | Synthetic survivorship model of long transformation paths. | Executed synthetic exploration | Int | C | Evidence for staircase note |
| design/magic/magical-procedure-representations-experiment-0.1.cjs | Node harness for the representations fixture. | Analytical code | Int | C | — |
| design/magic/magical-technological-diffusion-experiment-0.1.cjs | Node harness for the diffusion experiment. | Analytical code | Int | C | — |
| design/magic/magical-technological-stewardship-experiment-0.1.cjs | Node harness for the stewardship follow-up. | Analytical code | Int | C | — |
| design/magic/playable-procedure-composition-experiment-0.1.cjs | Node harness for the composition experiment. | Analytical code | Int | C | — |
| design/magic/playable-procedure-composition-interlock-experiment-0.1.cjs | Node harness for the interlock follow-up. | Analytical code | Int | C | — |

Row count: 2 + 46 + 40 + 8 + 41 = 137 files (checked against the directory listing; every file has exactly one row).

---

## B. What a player may know vs what only the GM knows

Rule used: I followed the documents' own disclosure statements. The clearest are the "knowledge layers" in `design/cosmology/supernatural-ecology.md` (folklore / practitioner / GM / internal cosmology), the three information layers in `design/cosmology/primordial-epoch-transition-candidates.md` (author truth / each ancient's beliefs / human-discoverable evidence), the three-layer architecture in `design/magic/relationships-and-complexity.md`, the "do not give this file to players" headers on the sealed references, and the GM companion's statement that the player chapter "does not explain the ancient cosmology in full".

### B1. What a player may know

| Claim | Source |
|---|---|
| Magic is part of reality, not a private reserve of power; it can be observed, investigated and exploited; nobody has a complete account. | design/magic/magic-player-chapter-0.1.md ("A world not fully understood") |
| In 1927 most people have never knowingly seen magic and dismiss it as tricks, superstition or fraud; it is generally lawful because nobody outlawed it. | design/magic/magic-player-chapter-0.1.md; design/cosmology/public-belief-and-law.md |
| Three things make a procedure possible: knowledge, components, location. | design/magic/magic-player-chapter-0.1.md §1; design/magic/foundational-decisions.md |
| There is no mana, spell slot, daily allowance, class, level gate or mandatory casting roll. | design/magic/magic-player-chapter-0.1.md §2, §4; design/magic/foundational-decisions.md |
| A practised procedure with its requirements met simply works; you roll only for real uncertainty, using the ordinary action rules; a good roll cannot supply a missing requirement. | design/magic/magic-player-chapter-0.1.md §2 |
| Knowing a phenomenon exists, knowing the instructions, understanding the principle and being practised at it are four different things. Reading is not competence. | design/magic/magic-player-chapter-0.1.md §3; design/magic/practical-competence-and-transmission.md |
| You do not need to be an occultist; a mechanic, historian or physician can learn, assist or discover. | design/magic/magic-player-chapter-0.1.md; design/cosmology/magic-and-professional-identity.md |
| Components can be reusable, consumed or changed; a practitioner can take part personally without that implying injury. | design/magic/magic-player-chapter-0.1.md §4; design/magic-operational-requirements.md |
| A substitute works only if it supplies the actual required property; looking the same is not enough; an untested idea is unresolved, not impossible. | design/magic/magic-player-chapter-0.1.md §4; design/magic/playable-procedure-catalogue-player-0.1.md (header) |
| Reality changes with use: repeated exploitation of a property makes it less effective, and that resistance is shared by everyone using that property. A fresh copy of the same component does not get round it. | design/magic/magic-player-chapter-0.1.md §5 |
| Some earlier civilisations deliberately wore out useful properties to stop anyone exploiting them (stated as a general fact, with no specific society). | design/magic/magic-player-chapter-0.1.md §5 |
| Practising magic draws attention, from other people and from creatures that perceive things we do not. Reading a book does not. There is no attention or corruption meter. | design/magic/magic-player-chapter-0.1.md §6; design/magic/dangerous-knowledge-and-capability.md (owner correction) |
| A failed attempt can still be a real interaction; an inert attempt is not. | design/magic/magic-player-chapter-0.1.md §6 |
| Research is question, evidence, explanation, test; there is no research-point currency; a practical fix is worth having without the explanation. | design/magic/magic-player-chapter-0.1.md §7 |
| There is no universal dispel; to oppose magic, find what it depends on. Stopping a thing does not undo what it already did. | design/magic/magic-player-chapter-0.1.md §8 |
| The seven public fields of each procedure a character actually holds: effect, setup, practical scope, operation and cue, limits and alternatives, stop and exposure. | design/magic/playable-procedure-catalogue-player-0.1.md |
| Character record carries three separate facts: instruction (from whom), practical capability, current access. A character with no magic at all is valid. | design/magic/starting-magical-access-0.1.md |
| Supernatural instruments are adapted ordinary 1927 instruments and inherit their needs (power, calibration, a trained reader); an instrument anomaly is a common first sign and always has a plausible mundane explanation. | design/cosmology/supernatural-equipment-direction.md (OD-EQ-01, OD-EQ-02) |
| Custom, unusual or historical objects are favoured over mass-produced ones. | design/cosmology/supernatural-equipment-direction.md (OD-EQ-03) |
| Magic competes with ordinary technology and usually loses the ordinary market; it survives in niches. | design/cosmology/obsolete-magic-and-technological-competition.md; design/cosmology/magic-adoption-and-commercialization.md |
| Folklore about creatures (layer 1) and documented practitioner experience (layer 2). Folklore may be wrong. | design/cosmology/supernatural-ecology.md ("Knowledge layers") |
| A manuscript's claims are claims: the author may not have understood the mechanism, and not every depicted step is causal. | design/magic/magical-procedure-representations-prototype-0.1.md; design/magic/magical-procedure-representations-player-packet-0.1.md |

### B2. What only the GM knows

| Claim | Source |
|---|---|
| **The planar shift.** Planes are shifting. It is a reorganisation of which realities, histories and resources are reachable ("like updating the index in a database"), not necessarily destruction. | design/magic/planar-reindexing-and-relational-interdependence.md; Register §5 |
| **Where humanity stands.** Humanity is living through the start of a very long epoch. The old ones, and beings who experience time backwards, see reality disappearing. It is not an immediate apocalypse. | design/magic/finite-information-and-epoch-transition.md; Register §6 |
| **The old ones are not doing it.** They react to the shift; they do not cause it. None has lived through one like it. No one knows what the result will be. | design/cosmology/temporal-design-conversation-register.md (2026-12-04); design/magic/ancient-foreknowledge-and-epoch-preparation.md |
| **Nothing is eternal, including information.** Completed history can be read while it lasts, but its information/energy gets repurposed and can be lost for good. | design/magic/finite-information-and-epoch-transition.md; Register §3 |
| **Nothing is free.** Each reality has enough to sustain itself. Bridges and alterations need more, drawn from a finite surplus left by stopped or collapsed realities. Pulling something out of a stopped history is paid for by things "not needed at the moment", such as history. That is why the old ones notice. | design/magic/finite-surplus-and-planar-capacity.md; design/magic/manifestation-cost-and-historical-repurposing.md; Register §4 |
| **Possible cause** (owner hypothesis, unproven): too many realities exist for current conditions to support, so something has to give. The simulations did not demonstrate it. | design/magic/finite-surplus-and-planar-capacity.md; design/magic/cosmological-equilibrium-experiment-0.1.md |
| **Why they don't crush worlds.** Existence is a spiderweb; disturbing one reality can travel back to the actor's own supports. | design/magic/planar-reindexing-and-relational-interdependence.md |
| **How old ones think.** They know they don't know everything, plan for failure and adapt; they try a thousand things and wait; they wait for the right moment then act fast; they are not long-lived humans. | design/magic/ancient-adaptive-preparedness.md; design/magic/ancient-experimentation-and-patient-optionality.md; design/magic/ancient-cognition-and-temporal-perspective.md |
| **What old ones are.** They may come from different planes and not know each other exist; their names are long forgotten; they have transformed countless times; becoming one is an unending staircase, not a ritual. Some were once human. | design/magic/disconnected-ancient-origins-and-knowledge-economics-experiment-0.1.md (owner clarifications); design/magic/unending-staircase-of-ancient-transformation.md; design/cosmology/identity-and-transcendence.md |
| **Some saw it coming.** Evidence from planes where time runs the other way may have let some prepare; 1927 oddities (an artifact, a site, a tradition) may be old contingencies — or genuinely failed, obsolete or unrelated. | design/magic/ancient-foreknowledge-and-epoch-preparation.md; design/magic/ancient-experimentation-and-patient-optionality.md |
| **Locked-out entities.** Earlier societies disabled or saturated the mechanisms some ancient entities used to reach a reality; "time heals reality", so those locks can lapse, or the entity can find a new mechanism. | design/cosmology/resistance-recovery-and-entity-denial.md |
| **The eight Primordials and their natures** (Unremembered King, Sleeper Beneath, Thousandfold, Last Witness, Gardener, Pilgrim, Hollow Sovereign, First Prisoner). | design/cosmology/supernatural-ecology.md; design/cosmology/primordial-epoch-transition-candidates.md |
| **The physics behind the player rules.** Fundamental laws never change, only conditions; planes have local laws; time is conditional with no universal clock; history can be altered at a cost that rises with causal weight; past states can be retrieved. | design/cosmology/immutable-laws.md; plane-topology.md; conditional-time.md; no-universal-clock.md; conditional-causality.md; historical-persistence.md |
| **Resistance internals.** It accumulates per property, can be individual / local / shared / possibly universal, recovers by condition rather than by clock, and a failed effect may still deposit it. | design/cosmology/distributed-resistance.md; conditional-resistance-recovery.md; design/magic/collective-resistance-experiment-0.1.md |
| **Why occult gear never goes mass-market**: a standardised mass-sold preparation saturates for its function. (Players see the preference for odd objects; the reason is discoverable.) | design/cosmology/supernatural-equipment-direction.md (OD-EQ-03) |
| **Every procedure's actual dependencies**, which listed steps are incidental, what partial interaction occurs, and current resistance state. | design/magic/playable-procedure-catalogue-gm-0.1.md; design/magic/magical-procedure-representations-gm-reference-0.1.md |
| **Observers**: who actually perceived a magical act, what they recognised, whether they can reach the practitioner, and what they want. | design/magic/magic-chapter-gm-companion-0.1.md ("Distinguish world, character and observer") |
| **Creature truth** (layer 3) and deliberately unresolved mysteries (layer 4): what life is, what happens to consciousness at death, whether a reconstructed being is the same being. | design/cosmology/supernatural-ecology.md; nature-of-life.md; supernatural-ecology-rules.md §14 |
| **Scenario truths**: which of three things the Marlowe Hotel mirror is; that the Ashmere procedure was deliberately saturated by a vanished society to prevent environmental incursion. | design/magic/playtest-the-room-that-never-burned-0.1.md; design/magic/playtest-the-unsuccessful-experiment-0.1.md |
| **The Keeper, the Shelves, and the Last Familiar Thought arc.** | design/magic/the-keeper-individual-profile.md; the-shelves-refuge-civilization.md; last-familiar-thought-campaign-concept.md |

### B3. Disclosure calls the documents do not make (need an owner decision)

- Whether the Player's Book even uses the phrases "planar shift", "Great Old Ones" or "Primordials". The player chapter uses none of them; it says only "creatures that perceive aspects of reality unfamiliar to us" and "another reality".
- Whether the nine supernatural human characteristics in `design/cosmology/humanity.md` (sensitive, bound, returned …) are player character options. `supernatural-ecology.md` says artifacts are "potentially player characters"; nothing says yes or no for altered humans.
- Whether the 100-procedure list and 30-instrument list are shown to players as a browsable catalogue. The playable catalogue says "Give players only the references their characters obtain" and "The catalogue is not a purchase menu", which points to no.
- The player chapter §5 already tells players that ancient civilisations deliberately saturated properties. `design/magic/epistemic-uncertainty-and-discovery.md` wants mystery kept in play. These pull in different directions for how much §5 should say.

---

## C. The magic system as it currently stands

**Premise.** Magic is a natural property of reality that people learn to exploit. It rests on knowledge, components and location. A correctly performed procedure under its actual conditions produces its effect, every time (`design/magic/foundational-decisions.md`; `design/cosmology/mathematical-reproducibility.md`). There is no mana, spell slot, quota, class, school or level gate.

**Learning.** A character can hold four independent things about a procedure: awareness that it exists, the instructions, theoretical understanding, and practised competence. These are not a ladder (`design/magic/practical-competence-and-transmission.md`). Routes are books, trial and error, apprenticeship, formal education, family tradition and nonhuman instruction (`design/cosmology/learning-magic.md`). In play: record the source claim, establish working instructions, practise or verify, then update scope and access; a simple method can become routine quickly (`design/magic/starting-magical-access-0.1.md`). Permanent development uses the ordinary advancement rules; there is no magic XP. Prices and training times are not set.

**Attempting.** The player states the goal and, if it matters, the method. The GM sorts it into one of three routes (`design/magic/magic-player-chapter-0.1.md` §2; `design/magic/magic-chapter-gm-companion-0.1.md`):
- *Routine* — practised, conditions met, no real uncertainty: it works, no roll.
- *Uncertain* — unfamiliar performance, pressure, improvised gear: one ordinary action roll on the core d20 rules.
- *Blocked* — a requirement is missing: no roll can supply it.
Cards and Resolve can improve an action but cannot create a missing requirement. Exact d20 modifiers are unresolved.

**Paying.** There is no universal cost. A procedure has requirements (must be present), sources, actual expenditures (sometimes consumed) and possible consequences; not every procedure has all four (`design/magic-operational-requirements.md`; `design/magic-operational-model-expanded.md`). The real prices are world-level:
- *Collective resistance*: repeated use of a shared property by anyone makes it less effective for everyone (`design/magic/collective-resistance-and-defensive-saturation.md`).
- *Attention*: practice is observable to humans and to planar creatures (`design/magic/dangerous-knowledge-and-capability.md`).
Neither is a meter on the character sheet.

**What is hidden.** The player entry states only what has been demonstrated. The GM holds the actual dependencies, which instructions are incidental, whether a failed attempt was inert or a real residual interaction, the shared resistance state, and who noticed (`design/magic/playable-procedure-catalogue-gm-0.1.md`). In the ANS-1 example the manuscript's bronze mounting and eastward orientation are incidental, and "first light" is a proxy for an alignment window (`design/magic/magical-procedure-representations-gm-reference-0.1.md`). When a player tries something genuinely new, the GM commits to a mechanism before resolving it (`design/magic/phenomenon-generation-prototype-0.1.md`).

**The catalogue.** Three tiers exist:
- **10 playable procedures**, P01–P10, with matching player and sealed GM entries: Silent Flame, Thermal Displacement, Material Recollection, Echo of Passage, Shared Perception, Relational Severance, Impossible Reflection, Adjacent Door, Accelerated Renewal, Persistent Resonance (`design/magic/playable-procedure-catalogue-player-0.1.md`). Plus one worked example, ANS-1 Narrow Signal.
- **40 experimental phenomena**, M01–M40, GM-facing (`design/magic/experimental-phenomenon-library-0.1.md`). The ten playable ones are drawn from these.
- **100 draft procedures**, 001–100, one line each, in ten groups of ten (`design/cosmology/magical-procedure-catalog.md`). Unvalidated and older than the playable format.

**Starting access.** No class and no fixed number of known procedures. Four sample backgrounds: ordinary adventurer (none), family-taught practitioner (P01), instrument technician (P02, with bureau equipment by permission), occult investigator (P04, P05 with a partner). P07–P09 come through story access (`design/magic/starting-magical-access-0.1.md`). No costs are set.

**Instruments.** 30 draft devices, I-001 to I-030, in five groups of six: measurement, practitioner tools, domestic and commercial, security and investigation, communication and medicine (`design/cosmology/magical-instruments-and-manufacturing.md`). Approved direction: they are adapted 1927 instruments, ordinary experts can use them, and mass-sold preparations saturate (`design/cosmology/supernatural-equipment-direction.md`). Also 20 obsolete supernatural technologies, O01–O20 (`design/cosmology/obsolete-magic-and-technological-competition.md`).

**Creature and ecology families.** Twelve overlapping human classifications (`design/cosmology/supernatural-ecology.md`). Named candidates in `design/cosmology/remaining-creature-families.md` and `design/cosmology/humanity.md`:

| Family | Named candidates now | Publication target |
|---|---|---|
| Primordials | 8 | 8 |
| Extraplanar life and aberrations | 12 (written as one family) | 15 + 20 |
| Humanity | 20 ordinary profiles; 9 supernatural characteristics | 25 |
| Animals | 14 ordinary profiles | 25 |
| Enhanced creatures | 8, plus 9 enhancement templates | 20 |
| Undead | 8, plus 8 mechanism types | 15 |
| Ghosts and echoes | 8 | 12 |
| Living and cursed artifacts | 11 | 25 |
| Constructs | 8 | 10 |
| Other forms (living locations, phenomena, information) | 0 named | 10 |
| **Total** | 63 named non-human entries | 185 |

No entry has a stat block. Each is a one-line hook.

---

## D. Decided vs open

### D1. Decided

**With IDs (3):**
- OD-EQ-01 — instruments are built on ordinary 1927 instruments.
- OD-EQ-02 — instrument anomalies are a common first sign, never mandatory, always with a mundane alternative.
- OD-EQ-03 — saturation attaches to a preparation used for a function; mass-sold preparations lose effect.
(All in `design/cosmology/supernatural-equipment-direction.md`.)

**Accepted owner decisions without IDs** (file is the identifier; all under `design/cosmology/` unless noted):

| Decision | File |
|---|---|
| Magic is not-yet-understood science; has always existed; humanity is improving at it | foundations.md |
| Fundamental laws are static; conditions change | immutable-laws.md |
| Effects are mathematical and reproducible | mathematical-reproducibility.md |
| No universal requirement for a conscious or living practitioner | conditional-substrates.md |
| Planes are distinct, intersect, overlap and move | plane-topology.md |
| Time is conditional; no universal clock | conditional-time.md; no-universal-clock.md |
| Conditional causality (model D); causal weight and hardening | conditional-causality.md |
| Past states persist and are retrievable | historical-persistence.md (permanence later revised) |
| Every manipulation has a price; repetition increases resistance | cost-and-resistance.md |
| Distributed resistance (model E) and substitution | distributed-resistance.md |
| Component saturation, including deliberate denial | component-saturation.md |
| Resistance recovers; entity denial and return | resistance-recovery-and-entity-denial.md; conditional-resistance-recovery.md |
| Conditional opposition (model E); no exemption from fundamental laws | conditional-opposition.md |
| Local rules bind unless overridden | local-conditions-and-overrides.md |
| Transplanar capabilities are independent, not a hierarchy | transplanar-capabilities-and-navigation.md |
| Any reality can be manipulated with sufficient power | reality-engineering.md |
| Greater reality has no size | extent-of-reality.md |
| Identity is multidimensional (model D); souls move between planes; ghosts and transcended humans exist | identity-and-transcendence.md |
| Identity is cumulative history | cumulative-historical-identity.md |
| Historical properties can be engineered | historical-engineering.md |
| Nothing is absolutely erased | destruction-and-historical-recovery.md (later revised) |
| Life is not fundamentally understood; preserve the mystery | nature-of-life.md; mystery-and-origins-of-life.md |
| Humans can be fundamentally unable to understand other planes | cognitive-limits-and-translation.md |
| No one perceives all the rules | fundamental-epistemic-limits.md |
| Exposure is not internalisation | knowledge-and-internalization.md |
| Techniques go obsolete; the mightiest can be undone | obsolescence-and-fallibility.md |
| Morality unresolved; mechanism does not determine purpose | morality-and-mechanisms.md |
| Magic is not a class or profession | magic-and-professional-identity.md |
| Public is unaware; magic lawful by omission; no masquerade | public-belief-and-law.md |
| Ecology baseline preserved (principles and classification, not individual creatures) | supernatural-ecology.md |
| Knowledge, components, location; no mana/slots/classes; feasibility-execution-outcome | design/magic/foundational-decisions.md |
| Not every operation has a consequence; nothing works without means | design/magic-operational-requirements.md |
| Magic must stay deep and unsolvable from a rules chapter | design/magic/epistemic-uncertainty-and-discovery.md |
| Reading is not competence; practice draws attention (governing clarification) | design/magic/dangerous-knowledge-and-capability.md; practical-competence-and-transmission.md |
| Resistance is collective; some ancient sacrifices were preventive | design/magic/collective-resistance-and-defensive-saturation.md |
| No conspiracy; magic is under-understood, not concealed | design/magic/historical-development-and-public-awareness.md |
| Magic is not anthropocentric | design/magic/nonhuman-expression-and-execution-compatibility.md |
| Nothing is eternal, including information; start of a long epoch | design/magic/finite-information-and-epoch-transition.md |
| Each reality sustains itself; finite surplus for bridges | design/magic/finite-surplus-and-planar-capacity.md |
| Nothing is free; history can be repurposed | design/magic/manifestation-cost-and-historical-repurposing.md |
| Planar shift as reindexing; spiderweb interdependence | design/magic/planar-reindexing-and-relational-interdependence.md |
| Ancient cognition is not human; patient optionality; adaptive preparedness; unending staircase; disconnected origins and forgotten names | design/magic/ancient-cognition-and-temporal-perspective.md; ancient-experimentation-and-patient-optionality.md; ancient-adaptive-preparedness.md; unending-staircase-of-ancient-transformation.md; disconnected-ancient-origins-and-knowledge-economics-experiment-0.1.md |

**Owner-favoured but explicitly not settled:** some old ones foresaw the transition (`ancient-foreknowledge-and-epoch-preparation.md`); capacity-driven phase transition as the cause (Register §6: "favored hypothesis, not yet demonstrated"); the Three Preparations concept.

**Superseded:** "Information is eternal" (`reality-is-ephemeral-information-is-eternal.md`, `immutable-information-and-reconstructed-histories.md`, `eternal-existence-data-and-superseded-histories.md`); the foundations.md question on evolving laws; old ones deliberately collapsing realities as a normal strategy; individual component wear as a sufficient model of resistance; "capability outstripping understanding" as the main danger of knowledge; the frozen 2d6 baseline as the future core (d20 direction governs per the GM companion).

### D2. Open, as the registers list them

Cosmological (`design/cosmology/foundations.md`, `immutable-laws.md`, Register):
- Is Earth unusual or one civilisation among many?
- What happens to consciousness at death? Is a reconstructed or retrieved being the same individual?
- Can humans become godlike; what constrains powerful entities?
- Are any entities fundamentally evil? Is there an overarching threat?
- How much does the public know? (answered in direction by public-belief-and-law.md; jurisdictional law unresearched)
- Relationship to real history; which divergences are acceptable.
- Can planes form, merge, divide or cease?
- What actually causes the planar shift; when it began (a nineteenth-century onset was suggested, not approved); what configuration results.
- Is the surplus finite globally, conserved, recycled or exhausted? What is the information/energy relationship?
- Do pure hypothetical histories have information? Resurrection?
- Whether every manipulation has a nontrivial cost or merely entails some change.
- Exact resistance law: scope (local / cross-site / cross-planar), equivalence classes, rate, recovery, permanence, whether failed attempts count.
- Detection, attribution, concealment and motives of observers.
- The "simple reliable magic" problem: why an easy spoken procedure with common prerequisites has not spread (`historical-development-and-public-awareness.md`).

Mechanical (`design/magic/foundational-decisions.md`, GM companion "unresolved details"):
- d20 modifiers, margins and card/Resolve interaction for magical actions.
- Starting access packages and their cost; advancement prices; training time.
- Equipment and component pricing.
- How to author a scalable procedure catalogue.
- Combat pacing with magic.
- Player-facing examples of non-instrument magic.
- Procedure cards and physical deck integration.
- Any human usability data at all.

---

## E. Holes

Searched for and not found in scope:

**Player's Book magic chapter**
1. No procedure list sized for a book. Ten playable entries exist; the 100-line list is not in the playable format and has no GM truths.
2. No rule for how a character starts with magic: no cost, no limit, no guidance beyond four examples.
3. No advancement rule for learning a new procedure (time, teacher, price).
4. No numbers for the uncertain route: what skill or attribute is rolled, what modifies it.
5. No combat-speed guidance: which procedures fit one action, what interruption does in an exchange.
6. No player-facing example of purely spoken or gestural magic beyond P01; the worked examples are all instruments (the GM companion lists this as open).
7. No player-facing equipment list with availability or prices for components and instruments.
8. No glossary. "Procedure", "phenomenon", "technique", "property", "alignment", "interface", "fixture" are used loosely across files; "fixture" and "ANS-1 / M / P / I / O" IDs are test jargon.
9. No statement of what a starting character plausibly believes about the supernatural (folklore layer is promised but not written).
10. No safety or tone guidance for players on horror content.

**GM's Book magic / cosmology / creature sections**
11. No single GM-facing prose statement of the cosmology. The truth is spread over about 45 short notes and the register.
12. No reconciled text on historical persistence versus finite information (see header note 3).
13. No timeline: when the shift began, what has happened so far, what 1927 looks like inside it.
14. No named planes with settled facts. Twelve "candidate environments" and the Shelves are all provisional.
15. No creature stat blocks or even one finished compact GM profile in the agreed six-field format (wants / signs / can do / when / oppose / victory), despite the format being specified twice.
16. No rule for building or scaling an adversary from these families (the mechanics live outside scope, if anywhere).
17. No list of who in Chicago 1927 actually practises: no settled organisations. Halden Institute, Ashwell Syndicate, Meridian Industrial Works and the Ashmere Research Bureau are experiment fixtures.
18. Folklore research is listed as pending for every tradition; no creature is tied to a verified 1927 Chicago source in these files.
19. "Other forms" family (living locations, living information) has a target of 10 and zero entries.
20. No guidance on how much cosmology to reveal per campaign tier, although foundations.md proposes street / city / nation / world / cosmic scales.
21. No terminology decision between "Primordials" (cosmology files) and "Great Old Ones" (magic files). "Great Old Ones" also carries an obvious borrowed association that a published book may want to avoid.
22. No GM procedure for tracking shared resistance at the table beyond "track only what matters".
23. No finished sample adventure: both packets are unplayed and one offers three mutually exclusive truths.
24. Decision IDs: without them the outlines cannot cite approvals stably.

---

## F. Best existing prose and chapter ideas

### F1. Passages worth quoting or adapting (path + heading)

1. `design/magic/magic-player-chapter-0.1.md` — the unheaded epigraph before "A world not fully understood" (Finch, Harrow and the needle that "moved before either of them had touched the instrument").
2. `design/magic/magic-player-chapter-0.1.md` — closing lines of "Quick reference": "Knowledge, components and location make a procedure possible. Practice makes your character capable. Understanding helps them adapt. The universe does not owe them a complete explanation."
3. `design/magic/magical-procedure-representations-player-packet-0.1.md` — "Recovered manuscript: Ashmere fragment 4B": "If the [honored / remembered / distant] answer, do not mistake their regard for welcome."
4. `design/magic/nonhuman-expression-and-execution-compatibility.md` — "Governing principle": "He pulled out his teeth so he could speak the words clearly."
5. `design/magic/unending-staircase-of-ancient-transformation.md` — "Owner direction": "It's a long staircase that takes a lot of time and stamina. And it doesn't end, as long as you don't accidentally fall off."
6. `design/magic/ancient-experimentation-and-patient-optionality.md` — "Owner statement": "I'll try 1000 different things and see which one works. I can wait."
7. `design/magic/planar-reindexing-and-relational-interdependence.md` — "Owner statement": the database index and "it's like touching a spiderweb".
8. `design/cosmology/supernatural-ecology.md` — "Ghosts and echoes": "An echo may repeat a murder; a ghost may observe and seek intervention. They can look identical." Also the deceased librarian who still helps researchers.
9. `design/magic/the-keeper-individual-profile.md` — "Experienced history", the Severance and the resident who "corrected the Keeper's assumption that preserving a community meant preserving its prior arrangement".
10. `design/magic/playtest-the-unsuccessful-experiment-player-handout.md` — "Your commission": a three-year failure, then "one of their instruments registered a movement before an experiment began".

Runner-up: `design/cosmology/fundamental-epistemic-limits.md` — "Everyone thinks they understand the fundamental laws, but no one understands them completely because no one can perceive all the rules."

### F2. Ideas for a chapter opening or sidebar

1. **"The sacrifice that was a lock."** Open the GM magic chapter with an old rite everyone reads as a summoning that was actually done to make something unusable forever, and the lock is now wearing off. Sources: `design/magic/collective-resistance-and-defensive-saturation.md`; `design/cosmology/resistance-recovery-and-entity-denial.md`.
2. **"Why squid ink doesn't work any more."** A player-book sidebar teaching collective resistance through one ordinary component that the whole world used up. Source: `design/cosmology/component-saturation.md`.
3. **"Three people, one procedure."** A spread showing the same procedure as a damaged manuscript, a practitioner's handbook page and a player's notebook entry, with the GM book later showing the fourth, sealed version. Source: `design/magic/magical-procedure-representations-prototype-0.1.md`.
4. **"The morning of a very long day."** Open the GM cosmology chapter on the two views of the same event: humanity at the start of an epoch, something older watching reality go out. Source: `design/magic/finite-information-and-epoch-transition.md`.
5. **"Twenty things magic lost to."** A player-book sidebar from the obsolete-technology table: paired message tablets beaten by the telephone, cold cellars by refrigeration, and the retired message operator with nothing to do. Source: `design/cosmology/obsolete-magic-and-technological-competition.md`.
