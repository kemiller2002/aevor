# Adversary and creature construction framework

2026-12-16. Proposed playtest extension, not approved attribute scale or new canon. Existing sources: design/cosmology/supernatural-ecology.md, supernatural-ecology-rules.md, remaining-creature-families.md, humanity.md, conditional-opposition.md; design/skill-competence-and-attribute-requirements.md, injury-recovery-simplicity.md, victory-and-diversity-of-challenge.md; design/mechanics/resolve-and-d20.md and experiments/resolve-adversary-06.md. Preserve taxonomy, contextual victory and shared resolution. SA-08 owns ecology; SA-05 adversary mechanics; SA-03 common skill and attribute semantics; SA-02 Resolve/timing; SA-10 encounters; SA-12/13/14 test.

## Construction algorithm

1. Select nature/classification(s), form, individual or group identity, habitat, origin and history. Do not equate classification with power, moral alignment or hostile intent.
2. Choose purpose and motivations: survival, territory, protection, duty, curiosity, trade, ambition, obligation, predation, research, incompatible needs, or no conscious motive. Specify what it knows, its information channels, current objective and willingness to negotiate, retreat or adapt. For echoes and automation distinguish behavior pattern from intention.
3. Establish functional attributes and access, using the same attribute vocabulary as PC construction once locked. Author records may express strength, constitution, coordination, awareness, reasoning, will, presence, empathy and candidate composure only where applicable; reconcile actual approved schema, do not finalize a ninth attribute. Also describe locomotion, sensory modes, material form, cognition, environmental tolerance, persistence and reach; these are functional descriptors, not extra universal numerical attributes. Use absent/inapplicable vs unknown vs limited vs ordinary vs enhanced vs extraordinary contextual descriptions, with an observable or causal anchor. No numerical bonus merely for size, age or classification.
4. Assign action competencies independently of physical attributes. List three to five relevant actions for common adversaries, more only when warranted. Record applicable competence, default/untrained handling, scope, access, conditions and countermeasures. Skill or innate functional capability determines candidate action rating, subject to feasibility and relevant attributes; do not stack all attributes into every roll. NPC action ratings are precomputed from same locked PC scale. For initial synthetic examples only, use +0 incidental/untrained, +2 practiced, +5 expert, +8 exceptional within specified scope. This provisional shorthand is not a finalized scale or a universal ceiling. Unknown rating is not zero.
5. Add extraordinary capability modules only as needed. Each module: mechanism/source, required actual conditions, access and reach, feasible effect and magnitude, precision/control, recognizable signs, interruption/support, persistence, causal limits, known/unknown information and response to changed conditions. A limitation need not be an exploitable weakness; no mandatory special weakness, damage immunity or mana. A high rating cannot substitute for necessary condition.
6. Specify vulnerability and recovery by form and mechanism: relevant functional consequences, ordinary injury eligibility, critical risk, repair/treatment, loss of manifestation vs physical destruction vs consciousness loss. No universal HP, armor points, damage multipliers, resurrection or mandatory damage rolls. Different consequences may be feasible depending on circumstances.
7. Determine Resolve and Agency eligibility independently. Basic actors and nonagent echoes/automatons generally zero; experienced or independently purposive actors may have a finite candidate budget if justified by actual behavior and decision relevance. Not every conscious actor needs a tracked pool; not every powerful manifestation possesses agency. Use candidate budgets 0/1/2/3/5 as sensitivity inputs, not species-fixed awards or final balance. Groups may use one explicitly scoped shared pool when coordination warrants; no double spend from member and group for same commitment. Explicitly choose card eligibility and access to existing Agency mechanism; no third physical deck or automatic monster cards.
8. Define opposition in context: what it can affect, what can affect it, what changes the situation, what outcomes count as victory (escape, protect, negotiate, contain, disrupt access, destroy, expose, outlast, or other supported outcome). No universal challenge rating or mandatory level scaling. Record threat vector: force, reach, durability/persistence, knowledge, agency, coordination, mobility, environmental control and social/institutional leverage. Keep nonnumeric or contextual; encounter calibration depends on actual party, goals, environment, access and stakes.
9. Produce compact GM block, fuller author record and bounded player-facing evidence. Validate sources and 1927 claims, classify fiction clearly. Assign stable ID, candidate version and references; authoring defaults not automatically canon.
10. Test: ordinary and extraordinary actions; low and high capability; unavailable prerequisites; fair opposition; retreat; group vs individual; protection and injury; Resolve depletion and optional opposition; loss of access; local vs complete defeat; unexpected feasible solutions. Record actual results. Revise at source.

## Compact GM profile template

- ID/name; classification and representation (basic / coordinated group / individual / distributed / environmental).
- Objective and behavior; initial knowledge; conditions for changing intent, retreat or cooperation.
- Observable cues and meaningful player-recognizable danger.
- Action competencies: action/rating, feasible scope, conditions.
- Extraordinary capabilities: prerequisite, effect, limits, cue, support/termination.
- Relevant form/capability requirements; condition and persistence model.
- Resolve budget/eligibility and Agency card eligibility (explicit none if absent).
- Opposition/access and viable objective outcomes; when encounter ends.
- GM-only actual facts; player-visible information and unknowns.
- Source, candidate version, fixture IDs; history/continuity if consequential.

A basic profile may be two or three lines; avoid filling irrelevant fields. Detailed author schema and compact table-facing output must share same meaning. Candidate builder may be machine-readable and deterministic with human review; no mandatory app.

## Composition and generation

Use modular templates rather than random independent stat rolls. Base form/agency -> competency package -> optional enhancement modules -> actual dependencies -> motives/access -> contextual budget -> validation. Parameterized families: ordinary human occupations; animal base forms; enhanced animal; altered human; externally animated construct; independent ghost; historical echo; sustained/returned being; distributed intelligence; local manifestation; sentient instrument; autonomous mechanism. Combine only compatible modules and record why. E.g. dog + planar thermal overlap + territorial behavior, not automatic increased ratings in all actions. A mechanic may operate a device without understanding magic; a creature may detect without interpreting. Use curated choice or seeded generation for fixture production, then check actual coherence. Random tables must not create impossible combinations, unsupported canon or arbitrary scaling. Do not require a complete generator implementation before first curated playable packet.

## New requirements

| ID | Priority | Requirement |
|---|---|---|
| AD-001 | P0 | Shared PC/NPC competency and attribute semantics, conditional applicability and calibrated provisional ratings |
| AD-002 | P0 | Separate form, capability, learned competence, access, knowledge and current condition |
| AD-003 | P0 | Compact basic/group/individual/distributed/nonagent profiles with no mandatory extra rolls |
| AD-004 | P0 | Reusable extraordinary modules with causal dependencies, limits, cues and persistence |
| AD-005 | P0 | Explicit Resolve and Agency eligibility; test opposing Resolve as separate variant |
| AD-006 | P0 | Generate human and creature examples across existing taxonomy; no automatic hostility or universal power rank |
| AD-007 | P0 | Contextual encounter threat, objectives, alternatives, behavior and victory; no level scaling |
| AD-008 | P0 | Test ordinary humans as credible adversaries and partners, including institutional leverage |
| AD-009 | P0 | Test bodily injury, repair, manifestation loss and consciousness separately where applicable |
| AD-010 | P0 | Reproducible creature/encounter fixtures, source provenance and candidate version; validate invalid combinations |
| AD-011 | P1 | Reusable machine-readable construction schema, curated/seeded generator and printable GM profiles |
| AD-012 | P1 | Antagonist learning, independent activity, relationships, persistent injury/resource state and campaign development |
| AD-013 | P1 | Faction templates: motives, knowledge, resources/access, agents, constraints, relations, response to player actions |
| AD-014 | P1 | Calibrate encounter families across party sizes, goals, composition, profiles and resource policies |
| AD-015 | P2 | Expand toward existing bestiary publication target (185 provisional entries), using tested templates and historical review |

Acceptance: each ID links PT-008/009/023–030/035/042–049/050–056/058–060, candidate artifacts, actual test and review. Use provisional examples and fixture library; no assertion of implementation or approval.

## Antagonist behavior

Antagonist is a role in a conflict, not a species. Define desire, why now, resources/access, relationships, beliefs, plan, constraints, acceptable concessions, triggers for adaptation, retreat and surrender, and what happens if party does nothing. Distinguish opponent's actual knowledge from GM omniscience. A faction may act between sections without a universal faction turn or mandatory clock. Use motives and changed circumstances; do not arbitrarily escalate an adversary to cancel genuine player advancement. A recurring enemy can learn via evidence, recruit, acquire resources or change objectives; tracked Resolve does not reset automatically. Do not make every creature a combat encounter. Examples and opposing Resolve proposal are companion files.
