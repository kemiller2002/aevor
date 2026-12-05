# Equipment research plan

Status: owner-directed program, 2026-12-04 ("AEVOR Autonomous Deep Research Agent: Historical Equipment, Material Culture and Personal Possessions"). This plan records how the program is organized. It is not a list of findings.

## Mission

Build a permanent, extensively sourced knowledge base of the equipment, clothing, weapons, protective gear, tools, possessions and material culture of 1927, with Chicago and the Great Lakes at the centre. Serve rulebook development, character creation and advancement, equipment acquisition, combat and encounter design, exploration and survival, adventures, original artwork, economic modelling, NPCs, Aevor Virtual and future supplements.

## Scope

- **Reference year:** 1927.
- **Temporal classes:** primary (available in 1927), supporting (earlier but still circulating: inherited, surplus, antique, obsolete), comparative (post-1927, researched only to prevent anachronisms).
- **Geographic priority:** Chicago; Illinois; Great Lakes region; United States; Canada; Western Europe; international maritime and expeditionary settings. Expand where travel, imports, exploration and future settings need it.
- **Principle:** the existence of an object does not establish its availability in Chicago.

## Roles

The program runs as coordinated agents. Each workstream agent owns one registry file and one directory, so independent work never collides. The coordinator merges register candidates and resolves duplicates and classification conflicts.

| # | Role | Workstreams |
|---|---|---|
| 1 | Research coordinator | Queue, status, log, shared registers, merges, commits |
| 2 | Clothing and textiles historian | `clothing` |
| 3 | Historical arms historian | `firearms`, `edged-weapons` |
| 4 | Protective equipment historian | `protective-equipment` |
| 5 | Expedition and survival historian | `survival-and-expedition` |
| 6 | Industrial and occupational equipment historian | `occupational-equipment` |
| 7 | Transportation and communications historian | `transportation`, `communications` |
| 8 | Medical and scientific equipment historian | `medical-and-scientific` |
| 9 | Consumer goods and domestic life historian | `personal-possessions`, `domestic-and-institutional` |
| 10 | Economic and commercial historian | `historical-economics`, prices, acquisition |
| 11 | Legal and regulatory historian | `security-and-investigation`; legal review of firearms and edged weapons |
| 12 | International material culture historian | international variation across workstreams; `occult-and-ceremonial` (with care for living traditions) |
| 13 | Game systems analyst | `game-design-implications/`, `supernatural-proposals/` |
| 14 | Artwork continuity analyst | `visual-reference-briefs/` |
| 15 | Independent evidence and quality reviewer | `reviews/` |

One schema (`registry/equipment.schema.json`) and one validator (`src/Aevor.Equipment`) bind all agents, so schemas cannot diverge.

## Priorities

1. **Core setting:** Chicago clothing, personal possessions, common occupational equipment, firearms, police and investigator equipment, protective equipment, communications, historical prices.
2. **Adventure support:** survival and expedition, medical, scientific instruments, transportation, edged weapons, occult and ceremonial objects, character profiles, relationships.
3. **World expansion:** international equipment, regional variation, rare objects, institutional equipment, experimental technology, specialized occupations, supernatural proposals.

Lower priorities are not deferred indefinitely: independent agents work them in parallel.

## Batches

| Batch | Content |
|---|---|
| EQB-001 | Program foundation: methodology, taxonomy, availability system, schema, validator, queue. |
| EQB-002 | Priority 1 research wave: clothing, firearms, personal possessions, protective, communications, occupational, security and investigation, economics. |
| EQB-003 | Priority 2 research wave: edged weapons, survival and expedition, medical and scientific, transportation, occult and ceremonial, domestic and institutional. |
| EQB-004 | Synthesis: character profiles, relationship registry, shared registers, game design report, supernatural proposals, executive summary. |
| EQB-005+ | Independent review rounds and follow-up research from the queue. |

## Deliverables

| # | Deliverable | Location |
|---|---|---|
| 1 | 1927 equipment encyclopedia | workstream dossiers (`*/README.md`) |
| 2 | Structured equipment registry | `registry/` |
| 3 | Equipment taxonomy | `equipment-taxonomy.md` |
| 4 | Period clothing and fashion guide | `clothing/` |
| 5 | Arms and protective equipment reference | `firearms/`, `edged-weapons/`, `protective-equipment/` |
| 6 | Survival and expedition reference | `survival-and-expedition/` |
| 7 | Occupational equipment encyclopedia | `occupational-equipment/` |
| 8 | Everyday material culture reference | `personal-possessions/`, `domestic-and-institutional/` |
| 9 | Purchasing and price guide | `historical-economics.md`, `historical-prices/`, `acquisition/` |
| 10 | Character possession profiles | `character-profiles/` |
| 11 | Dependency and relationship registry | `equipment-relationships/`, `registry/relationships.json` |
| 12 | Anachronism register | `anachronism-register.md` |
| 13 | Artwork reference briefs | `visual-reference-briefs/` |
| 14 | Game design implications report | `game-design-implications/` |
| 15 | Supernatural equipment proposals | `supernatural-proposals/` |
| 16 | Evidence and source registers | `source-register.md`, `evidence-register.md`, `registry/sources.json` |
| 17 | Unresolved question register | `unresolved-questions.md` |
| 18 | Executive research summary | `executive-summary.md` |
| 19 | Future supplement recommendations | `executive-summary.md` (product opportunities) |
| 20 | Validated machine-readable data | `registry/*.json`, checked by `src/Aevor.Equipment` |

## Completion criteria for a workstream

Scope documented; major categories represented; significant variations identified; important claims sourced; availability distinctions documented; prices captured where evidence permits; occupational associations documented; anachronisms identified; records validate; independent review done; uncertainties registered; work committed. Item counts are not the measure.

## Escalation

Routine research decisions are made within the program. Decisions that would alter Aevor canon, game mechanics, governance or commercial commitments go to the owner, listed in `research-status.md`. The owner's rulings are recorded in [owner-decisions.md](owner-decisions.md); all escalated questions were decided on 2026-12-05.
