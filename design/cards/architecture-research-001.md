# Card architecture research 001
Status: reversible proposal; frozen 0.1 unchanged. Reviewed README, playtest/aevor-0.1, declarative-roleplaying, magic-operational-model-expanded, competency-catalog-and-development-depth, integrated-character-and-adventure-development. AGENTS.md not found; full repository inventory and independent review outstanding.
## Architecture
Separate permanent character ledger (knowledge, relationships, techniques, burdens, transformations) from active shuffled agency deck and shared encounter deck. A card is a representation, not necessarily a shuffled object. Permanent knowledge enables ordinary feasible attempts even when associated agency card unavailable. Burdens cannot be removed by deck editing; triggers follow actual circumstances. A discovery may unlock a family of optional agency cards, not automatic mastery. Artifacts require possession/access. Transfer knowledge through actual teaching and learning; relationships are not transferable by default.
## Reconciliation
0.1 uses advantage/disadvantage (nonstacking), not +3/-2 situational modifiers; preserve baseline and test numerical alternatives separately. Shared defaults first eligible either side; optional draw first eligible deck holder. Personal hand 3, starts 1, draw on award, one card per action; Resolve separate, one expenditure per action, +2 or injury downgrade, may combine with card in baseline. No card changes established facts. Rewrite the Law (README brainstorming) must not literally change fundamental laws; replace candidate with A Law Misunderstood. Magic requires valid means and conditions; distinguish requirement, source, expenditure and consequence. Mission's all manipulations have costs must not imply universal consumable expenditure or harmful side effect; approved operational model explicitly permits nonconsuming requirements. Clarify meaning of cost before finalizing.
## Lifecycle proposal
Reusable: discard then reshuffle; encounter-limited: reset at encounter boundary; exhaustible: explicit recovery trigger; consumable: remove instance on use; persistent: ledger entry remains until factual change; conditional: eligibility predicate; transformative: versioned transition; mandatory consequence: trigger outside optional deck; permanent unlock: capability ledger; evolving/obsolete: explicit factual transition, retain history. These dimensions can coexist; no per-card countdown by default.
## Acquisition
Record event, source, evidence, capability acquired, prerequisites and optional deck eligibility. Education, mentorship, research, experimentation, relationships, faction membership, artifacts, transformation and survival are possible sources; no automatic reward for repetition or victory magnitude. Failed experiments may teach when actual information gained. Collective discoveries distinguish shared access from individual comprehension.
## Definition contract
Stable ID/version, name, category/subcategory, description, mechanical effect, narrative permissions, eligibility, acquisition, activation, timing, target, cost, limitations, counterplay, duration, recovery, lifecycle, interactions, cosmological dependencies, GM workload, balance, valid/invalid examples, advancement implications, status. Player face: name, trigger, effect, limit; reference only when needed.
## Initial candidates (not approved)
- The Opening: shared, first established vulnerability exploitation advantage; no invented weakness.
- Tables Turn: shared, first meaningful repositioning under opposition advantage; incidental movement no draw.
- Against the Wall: shared, first feasible escape from immediate danger advantage.
- Unrelenting Pressure: shared, first precision-dependent action disadvantage; no effect on certain actions.
- A Moment of Calm: shared, first feasible recovery/preparation under uncertainty advantage.
- Seize the Moment: shared, first exploitation of newly established opportunity advantage.
- Second Chance: baseline reroll keep new, no repeat.
- Not Today: proposed injury mitigation; compare redundancy with Resolve before adoption.
- An Old Favor: plausible prior acquaintance only, no guaranteed cooperation or contradiction.
- Just What I Needed: alias of Prepared Focus, not additional copies by renaming.
- A Moment of Clarity: request actionable connection supported by available evidence; cannot invent truth or replace ordinary expertise.
- Impossible Geometry: permanent learned relationship; optional agency card may improve feasible application; no arbitrary portals or bypassed requirements.
- It Knows Your Name: persistent relationship, contact conditional on entity capabilities and circumstances; neither guaranteed hostility nor omniscience.
- The City's Hidden Arteries: permanent infrastructure knowledge; access still constrained by actual routes, security and conditions.
- Trusted by the Union: persistent relationship, not automatic obedience.
## Validation plan
Compare fixed vs customized decks, permanent ledger vs shuffled knowledge, draw frustration, overlap, dominant combos, draw farming, mundane/supernatural parity, NPC reciprocity, noncombat utility, 5/10/25/50 campaign progression. Exact probability first, then seeded simulations with explicit policies and raw outputs; independent adjudication and human tests separately. No claim of fun from simulation.
## Virtual requirements proposal
Versioned definitions and instances; authoritative event log for draw/shuffle/play/discard/exhaust/recover/acquire/transform; private hands and hidden decks, shared encounter visibility, GM permissions, deterministic replay with protected seed, idempotent commands, atomic validation of timing and costs, offline session persistence and reconnect, no duplicate draw on retry, ledger separate from deck, no automatic removal of burdens, manual adjudication with audit. Physical play remains viable.
## Open decisions
Deck size/copy limits, replenishment, timing windows, card/Resolve combination, reward triggers, persistent ledger presentation, discovery family unlocks, balance budget, NPC eligibility, world deck, cost terminology. Full catalog, comparative sources, independent reviews, simulations and virtual repository implementation remain outstanding.
