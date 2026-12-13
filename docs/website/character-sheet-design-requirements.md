# Aevor character sheet: design and tabletop requirements

2026-12-13. Proposed initial sheet design for experienced players. One-page standard character sheet is already a provisional target in design/character-development-and-mechanical-simplicity.md. This specification turns that goal into a layout, field model and validation plan. No canonical builds, finalized field counts, ratings, resource totals, advancement cost or completed printable artifact is claimed.

## 1. Design intent

The standard sheet is a working record of a person, not a dashboard of every possible statistic. Prioritize the information a player uses repeatedly during an encounter: capabilities, available Resolve, active conditions, relevant knowledge, traits and possessions. Identity, history and connections matter without consuming the action area. Longer records belong in an optional continuation or campaign ledger. No requirement to use electronics.

Visual language: 1920s-inspired field dossier, not faux government paperwork, generic fantasy parchment or an admin form. Approved Cormorant Garamond for title and section labels where legible; Source Sans 3 for writing labels, data and numbers. Use ivory/white paper, ink, restrained brass rules in color edition, thin monochrome rules for home printing; no full-page background, heavy ornament, mandatory portrait or costly dark fill. Use the same Aevor identity as the website with original approved assets only. Final logo remains separate.

## 2. Sources and mechanics boundaries

Read design/character-development-and-mechanical-simplicity.md, design/playtest/declarative-character-creation-draft.md, design/mechanics/resolve-and-d20.md, design/mechanics/cards/two-deck-architecture.md, design/mechanics/playtests/integrated-01.md, design/equipment-and-possessions.md, design/campaign-first-play.md, design/declarative-roleplaying.md and current decisions. The newer d20 direction differs from the frozen 2d6 0.1 playtest. A sheet version and rules version are distinct. Do not mix incompatible rules. Exact attributes, skills, classes/specializations, ratings, injury details, card hand limit, starting Resolve and advancement remain provisional. Do not assign ratings to the six central characters merely to fill a design. Use an explicitly fictional design fixture or reviewed compatible test profile when evaluating a filled sheet; old frozen profiles are not current d20 builds.

## 3. Standard one-page architecture (proposed S1)

Portrait US Letter, 8.5 x 11 in; independently reflowed A4 210 x 297 mm. Initial 0.4–0.5 in (10–13 mm) safe margins; no bleed. Header approximately 12% of usable area, main working area approximately 58%, bottom reference/possessions approximately 25%, footer approximately 5%. Use natural layout and adjust based on writable space tests. Blank and prefilled versions have the same field semantics and stable locations. Do not scale a dense Letter layout to A4 or vice versa.

| Region | Information | Reason |
|---|---|---|
| Identity band | Name; occupation/role; campaign; brief background or current objective; optional specialization | Person and situation before numbers; occupation is not exclusive class gate |
| Upper-right Resolve | One large writable current value; compact optional carried-in/earned/spent/invested references on continuation | Most important mutable resource; easy to erase; no printed fixed cap |
| Left main column (~55–60%) | Capabilities: name, ready-to-use action rating, optional brief scope/qualification. Group labels only if useful; compact attributes block when the applicable rules require it | Frequent lookup; stable totals, not repeated attribute arithmetic |
| Right main column (~40–45%) | Active conditions/injuries: state, affected capability/constraint, recovery/clear condition; traits/techniques with short actual effect; relevant knowledge/practical competence | Consequences and special possibilities visible near Resolve |
| Lower record | Signature possessions; credentials and access; means/standard of living; specific obligations; key personal connections | Equipment is contextual; distinguish ownership from access and responsibility |
| Compact Agency reference | Applicable deck/hand reference or eligibility notes only if needed by version; physical cards separate | No copying card text or shared World state onto every sheet |
| Footer | Character identifier/revision, sheet version, rules snapshot, page number, optional player-facing reference | Prevent incompatible materials |

Initial capability table candidate 12–16 writable rows with overflow continuation; condition area 3–5 rows; traits and knowledge area 3–5 lines each; lower area sufficient for 3 signature possessions and 2–3 significant contacts/obligations. These are layout experiment capacities, not mechanical caps. Provide an alternate dense-skill specimen if a validated skill catalog requires more rows. Never omit relevant capability just to meet a page target. Avoid fixed 6/9 attribute labels until selected; if a specific playtest uses precomputed action ratings alone, omit the attribute block rather than include meaningless blanks. No implicit unlisted-skill rule without compatible source. Optional portrait only on dossier or a separately tested nonessential edition.

Wireframe (not to scale):

```text
AEVOR                                  CHARACTER RECORD
Name _____________________        Resolve   [          ]
Occupation / role __________      Campaign ______________
Background / objective __________________________________
---------------------------------------------------------
CAPABILITIES                     CONDITIONS & INJURIES
Capability     Rating  Scope     State / actual limitation
________________  ____  ______   ________________________
________________  ____  ______   ________________________
________________  ____  ______   Recovery / removal _____
________________  ____  ______
...                              TRAITS & TECHNIQUES
                                 ________________________
Attributes (only when required)  KNOWLEDGE & PRACTICE
______________________________   ________________________
---------------------------------------------------------
SIGNATURE POSSESSIONS             ACCESS & CONNECTIONS
______________________________   Credentials ____________
______________________________   Contacts _______________
Means / obligations __________   Agency reference (if used)
---------------------------------------------------------
Character rev ____    Sheet v____    Rules snapshot ______
```

The position of the Resolve box is deliberate: visible during play without creating a separate experience ledger. Conditions are equally prominent. The lower record is not an item inventory. Grouping and rows should be refined through actual print and encounter tests.

## 4. Field and rules requirements

- WEB-CS-001 Standard sheet is a one-page operational target. Optional continuation carries long-form life history, significant relationships, specialized procedures, campaign change history and advancement details. A complicated specialist may need a companion page, but every ordinary character must remain playable without one wherever reasonable.
- WEB-CS-002 Identity includes name, descriptive occupation or role, campaign/character identifier and concise background. Age/pronouns/appearance optional when relevant. Do not require real player information. Profession is not a permission gate. Separate recurring-character biography from playable build.
- WEB-CS-003 Provide a writable current Resolve field prominently. No fixed starting value, maximum, tick-track or automatic encounter reset unless applicable snapshot defines it. Do not add a separate XP pool, mana, universal sanity meter, HP, level, armor class or death-save track by convention. Spending and permanent investment share Resolve. Carryover and section-boundary investment recorded on optional ledger.
- WEB-CS-004 Record stable precomputed action/capability ratings once, with concise scope when relevant. Do not force repeated attribute addition or modifier stacks. Natural capabilities, learned skills, knowledge, techniques and conditional effects are distinguishable. Render finalized attribute or skill labels only when rules source defines them; no mandatory attribute grid for precomputed playtests.
- WEB-CS-005 Conditions and injuries have a factual state and practical restriction or consequence plus removal/recovery information. Show actual limits, not generic wound points. Exact severity/effects from versioned rules only. No repeated counters, timers or daily upkeep. Writable and erasable space for changing conditions; optional overflow with clear cross-reference.
- WEB-CS-006 Traits and specializations record actual effect or capability with short reference, independent of ordinary skill access. Distinguish innate, acquired and historical traits where useful. No invented class level or automatic bonus. Routine competence not card-dependent.
- WEB-CS-007 Knowledge records what the character knows, including source or scope where important; distinguish information from practiced execution and available access. Magic-specific procedure record optional for practitioners, never a required spell-slot section for ordinary characters.
- WEB-CS-008 Equipment section records signature possessions, credentials/legal standing and specific obligations per approved equipment direction. Means/standard of living concise; no routine coin/consumable/weight accounting. Assumed occupational kit need not be listed. Temporary access and personal ownership distinguished.
- WEB-CS-009 Record key personal relationships and contacts with nature of relationship/obligation when useful. Institutional contact records, persistent possession history and shared consequences belong in campaign ledger; sheet may reference them. Do not give generic numerical reputation scores absent rules.
- WEB-CS-010 Agency cards stay physically separate. Record hand or eligibility reference only when useful under compatible snapshot; no mandatory card slots, hand cap or individual draw pile assumption. World card is shared encounter state, not repeated on each character sheet. Provide clear relation to actual deck rules and card version.
- WEB-CS-011 Optional advancement ledger records section ID/date in campaign terms, opening Resolve, actual awarded/spent/invested values, closing Resolve and reviewed changed capabilities with evidence/prerequisites. Preserve experiences separately from spending. Ensure budget conservation and no negative balance; no per-use logs or automatic advancement after encounter.
- WEB-CS-012 Optional magic procedure page records identifier, known objective/effect, knowledge source, practiced competence, known components and location/conditions, known limitations/risks and observations. Distinguish hypothesis from observed fact, player-known from hidden GM truth. No mana pool, universal spell list or assumed success. Use reviewed player-facing procedure packet as source.
- WEB-CS-013 Optional campaign continuation records character history, meaningful discoveries, obligations, equipment with history, contacts and important changes. Use compact entries, not mandatory chronological accounting. Shared records not duplicated for every player.
- WEB-CS-014 Keep player-facing sheets free of GM secrets, research participant data and personal identifiers. Versioned public pregenerated sheets only after rule/canonical compatibility and actual review. Do not label recurring characters as playable simply because their portraits or biographies exist.

## 5. Print, screen and implementation

- WEB-CS-015 Produce actual blank and prefilled specimens with the same layout and fields. Letter and A4 print variants, screen-readable responsive HTML and downloadable print artifact when real. Use Folio for suitable print layout, inspect current capabilities before adding extensions. Forma owns reusable typography/form layout and CSS; Aevor owns sheet identity, data and fields. No unneeded generic form-builder framework.
- WEB-CS-016 Print starting sizes: 10.5–12pt body/field text, 9–10pt labels where legible, 12–15pt section headings, 18–24pt title, 6–8mm handwritten rows; adjust from physical tests. Ensure generous pencil space, high contrast, no background dependency, consistent alignment, no clipped rows, no forced shrink-to-fit. Blank fields use clear labels and distinguish writable lines from ornament. Provide monochrome and optional understated color variants.
- WEB-CS-017 Digital sheet uses semantic responsive HTML with clear labels and logical reading/focus order; at phone widths place identity, Resolve, active conditions and capabilities early; collapse optional histories only where accessible. Provide large inputs, actual labels, keyboard/touch, zoom/reflow, print without hidden state. No scaled image of the paper sheet. Both web appearances readable; print always paper-appropriate.
- WEB-CS-018 Design first against typed F# data model separating identity, capability, knowledge, trait, current condition, Resolve, holdings/access, relationship and campaign history. Distinguish optional/not-applicable/unrecorded/zero. Rules snapshot defines legal fields and rating semantics; renderer must not infer mechanical values. Preserve stable IDs, schema version, provenance and character revision. Do not silently migrate a frozen 2d6 profile to d20.
- WEB-CS-019 If editable digital play is implemented, reuse compatible domain validation and storage in Aevor/aevor-virtual, not a second rules engine. Explicit save/export/import, local state and offline use where supported; validate incompatible imports and resource conservation. No sync or data retention claim until implemented. Static HTML and printable sheets can precede editing.
- WEB-CS-020 A printable link is available only for an existing verified file with visible format, rules version and revision. Character dossiers show sheet preview and download when eligible; keep sheet distinct from portrait/biography. Starter packet uses one compatible snapshot across characters, cards, GM and scenario.
- WEB-CS-021 No artwork or final logo on sheet without applicable approval; no portrait placeholder or decorative pseudo-magic writing. Original thin geometry and typography must not compete with pencil marks or imply fictional mechanics.

## 6. Validation and first deliverables

- WEB-CS-022 Render actual blank one-page designs and one explicitly marked filled illustrative fixture; compare compact two-column field-dossier and alternative single-column or alternate-priority layout. Choose based on lookup, writable space, readability and mechanical fit, not decorative sophistication alone. Keep screenshot/PDF evidence, dimensions and version. Owner reviews visual direction and unresolved field choices.
- WEB-CS-023 Test Letter/A4 at 100% scale, grayscale, common printer safe margins and handwritten additions/erasures; print physical samples if available, otherwise record outstanding. Test portrait/landscape mobile, keyboard, screen reader where available, 200/400% reflow and no-script display. Do not claim device or print verification without actual evidence.
- WEB-CS-024 Run paper-only use tests with representative compatible profiles (investigator, physician, engineer, practiced occultist and non-specialist, not necessarily central recurring characters): find action rating, track Resolve changes, record/recover a condition, use a signature possession/access, find applicable Agency card, finish section and record advancement. Provisional targets: locate a needed rating/resource within 5 seconds and record ordinary condition/Resolve change within 10 seconds; measure rather than promise. Record confusion and missing space. No lookup into character creation to resolve ordinary action.
- WEB-CS-025 Verify no extra bookkeeping: compare sheet with rules snapshot and actual encounter records, remove redundant fields, ensure specialized pages optional, preserve sheet/campaign distinction. Test that player knows which numbers are ready-to-use and what is factual versus conditional. Review experienced-player comprehension under existing adult research/consent rules.
- WEB-CS-026 Publish validated playable sheets only with compatible rules version and explicit status; earlier design previews must be marked design specimen, not playable. No implication that character creation or advancement costs finalized. Keep one-page target subordinate to actual legibility and usability.

## 7. Prototype sequence

CS01: field matrix and rule dependency audit; resolve which actual snapshot will be used to populate a test character. Design two Letter/A4 variants using blank fields first. Render a real editable layout and print preview; no invented ratings.
CS02: evaluate filled example from compatible reviewed data, then physical/paper-only session tests. Refine structure and field capacity.
CS03: actual printable blank and pregenerated sheet with Folio where appropriate, responsive read-only web example, approval and version checks. Link in experienced overview and eligible dossiers.
CS04: optional advancement, campaign and magic continuation; validate coexistence with cards and actual play.
CS05: optional digital editing and integration with Aevor Virtual after domain schema and mechanics stabilize. No duplicate rules implementation.

Open decisions: exact attributes and action rating scale; skill list and density; specialization effects; injury and recovery specifics; card eligibility and limits; starting Resolve/awards/prices; final logo; page design approval and chosen test snapshot. These do not block blank geometry or field-model design. They do block claiming final usable pregenerated character builds. This document proposes design requirements only; no PDF, actual visual specimen, printed sheet or rules change has been produced.

## Required expansion companion

Apply [experienced-player-system-depth-and-materials-requirements.md](experienced-player-system-depth-and-materials-requirements.md) for concrete life-history, Resolve, cards, magic, encounter, campaign, GM and integrated materials examples and acceptance. Use ED01–08 to coordinate implementation with this specification and existing domain requirements; preserve source/version and approval boundaries.
