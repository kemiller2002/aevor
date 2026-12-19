# Setting, history, equipment, people and fiction inventory for the Player's Book and GM's Book

Worktree: `/home/user/aevor-wt/books` (branch `publication/book-outlines`, HEAD `c3c4c16`). Read-only pass, 2026-12-19. All paths are repo-relative.

How files were read: every index, README, summary and design file in scope was opened; the 24 Great Lakes passes and 11 Chicago dossiers were read at their status line, first paragraph and heading list (not every line); registry JSON was inspected by script (schema, counts, one sample record, all 28 profiles); the per-workstream `register-candidates.md` / `profile-links.md` / `proposed-registry-changes.md` / `sources.md` files were listed, not opened. "Status stated" quotes or paraphrases the file's own status line.

Book-use key: **A** prose reusable nearly as-is; **B** source to rewrite; **C** internal only.

---

## A. Inventory table

### A1. Website fragments (already written for readers)

| Path | What it contains | Status stated | Audience | Use | Feeds |
|---|---|---|---|---|---|
| `website/pages/content.html` and `website/pages/cinematic/content.html` | Home page pitch: "The world is older, stranger and greater than you know", how a moment plays, Resolve, two decks, campaigns, four "what will you go after" hooks. | Deployed development preview (noindex); owner made cinematic composition the deployed site 2026-12-12 (`website/README.md`) | player | A | Book introduction, back-cover copy, "what is Aevor" |
| `website/pages/about/content.html` | Three-paragraph statement of what the game is and is not ("not only a game of dread"). | Deployed preview | both | A | Introduction / foreword |
| `website/pages/world/content.html` | "Beyond the familiar": the year 1927 as an age of discovery, how Aevor treats history ("People built this"), four further-out premises, other realities. | Deployed preview; premises labelled "Illustrations" | both | A | Setting chapter opener; history-and-fiction policy statement |
| `website/pages/world/chicago/content.html` | "Chicago, 1927" field note: laboratories, the works beneath (freight tunnels, river reversal), medicine, voices in the air, getting about, institutions that remember, what this gives a character; four "A possibility" hooks; an explicit on-the-record / fiction split. | Deployed preview | player | A | Chicago chapter spine (player-facing) |
| `website/pages/world/hidden-knowledge/content.html` | "Magic and discovery": four requirements (knowledge, practice, components, place), knowing vs doing, no reserve to spend, drift and wear, a laboratory-notebook illustration, attention, ownership of knowledge. | Deployed preview; examples labelled "not canon" | player | A | Magic/hidden-knowledge chapter (player view) |
| `website/pages/adventures/content.html` | Starter-adventure teaser plus eight campaign premises (The Missing Season, The Unsuccessful Experiment, The Subscription Dinner, Forty Days of Summer, Night Shift, The Interpreter, A Reliable Effect, The Room That Never Burned), each as aim / choices / what could follow. | Deployed preview; "premises, written to show range" | both | A | GM adventure seeds; player "what do we do" chapter |
| `website/pages/adventures/campaigns/content.html` | What a campaign keeps (8 record types), "Winning does not make you what you beat", a surveyor a year apart, one beginning/three campaigns, three sections of a campaign. | Deployed preview; "illustration, not a required path" | both | A | Campaign play chapter (both books) |
| `website/pages/adventures/the-warehouse-that-remembered/content.html` | Spoiler-free teaser for the starter adventure: an ordinary beginning, two approaches. | Deployed preview | player | A | Starter adventure player-facing blurb |
| `website/pages/play/content.html` | System overview "Depth without the bookkeeping", at-a-glance table, "The pump house, in four decisions" worked example, then each subsystem. | Deployed preview | player | A | Rules overview (outside this inventory's scope, noted because it carries setting framing) |
| `website/pages/play/running-aevor/content.html` | GM page: situations not scripts; two five-line situations ("The cold store on the river", "The ballroom without a band"); adjudicating competence; the World deck. | Deployed preview | GM | A | GM book: preparing situations; sample situations |
| `website/pages/play/character-sheet/content.html` | The one-page record, a filled-in harbor pilot, "What you will not find on it" (incl. no equipment inventory). | Deployed preview | player | A | Character chapter; possessions policy in player words |
| `website/pages/play/resolve-and-cards/content.html` | Resolve and the two decks, with "The switch room" example. | Deployed preview | player | A | Rules (out of scope; listed for completeness) |
| `website/pages/404.html` | Not-found page. | — | — | C | — |
| `website/characters.fsx` (outside `pages/`, but it is the source of the public character pages) | Reader-facing dossiers for the six central characters (Why, Hook, Lead, Person, Notices, Moment, Draws, Company, Horizon, Opening, Look, Note), plus four invented one-line "people you could play" (hotel proprietor, railway surveyor, night telephone operator, bindery linguist) and an engineer's five-step campaign chronicle. | Deployed preview; the four extras are labelled "Invented for this page. They are not Aevor characters." | player | A | Sample characters / pregenerated-character prose; "people of the city" sidebars |

### A2. Design: setting, tone, history, institutions, equipment direction

| Path | What it contains | Status stated | Audience | Use | Feeds |
|---|---|---|---|---|---|
| `design/setting/tone-and-human-agency.md` | Three accepted decisions: Grimm tone not cosmic nihilism, humans can win, mystery is not helplessness; plus exploratory guidance. | "Accepted owner decisions" + "Exploratory design guidance (not canon)" | both | B | Tone statement; GM principles |
| `design/setting/an-open-door.md` | Complete ~750-word short story (Isabel Reyes and a friend haunted by something that cannot pass an open door), followed by editorial notes. | Owner accepted the excerpt 2026-12-17; "candidate for rulebook placement"; final placement and edit open | player | A (story); C (notes) | Chapter-opening fiction; magic/hidden-knowledge interlude |
| `design/setting/chicago-1927/institutional-ecosystem-001.md` | Twelve invented Chicago organisations (CHI-I01–I12: Halden Institute, Ashwell Syndicate, Meridian Industrial Works, Lakeshore Mutual Fire Association, Kestrel Survey & Engineering, Wren & March Conservators, Canal Street Workers' Benefit Circle, Bridgewell Clinical Practice, The Lantern Review, Alder Exchange & Trust, The Oriole Reading Rooms, Riverside Neighborhood Relief Committee), each with interest, resources, limits, two named NPCs (24 in all), three author-facing phenomena (F01–F03), 15 relationships, 8 adventure seeds. | "Proposed fictional setting content, not approved canon"; name-collision and period review outstanding | GM | B | Factions/institutions chapter; NPC roster; adventure seeds |
| `design/setting/chicago-1927/institutional-network-001.json` | Machine-readable form of the same network (12 organisations, 3 phenomena, 15 relationships, 8 opportunities, `playerCompany`, 64 structural checks). | `0.1-proposed`; "fictional proposals; no canon approval" | internal | C | Source for relationship map / faction diagram |
| `design/human-history.md` | Human history and resilience: historical tone, humanity and monsters, genuine victories, morality, foundational principles. | **Approved design direction, 2026-11-28** | both | B | "The world" essay; GM tone chapter |
| `design/human-knowledge-and-modernity.md` | Uneven discovery of magic, knowledge without understanding, genuine progress by 1927, ordinary knowledge loss, industrialisation, public visibility. | **Approved design direction, 2026-11-30** | both (GM-leaning) | B | Hidden-knowledge chapter; "what people know in 1927" |
| `design/institutions-and-supernatural-knowledge.md` | How institutions respond to phenomena; institutional lenses; provisional knowledge scale; regulation; research and commerce; author-facing institution profile template; Chicago research backlog. | **Approved design direction, 2026-11-30**; knowledge scale provisional; Chicago expansion a proposal | GM | B | GM institutions chapter; institution profile template |
| `design/historical-worldbuilding-methodology.md` | Rules for building on real history: five historical layers, knowledge economy, religion and mythology, mystery diversity, 1927, review criteria. | **Approved design direction, 2026-11-30** | internal / GM | B (GM essay) / C | GM "writing your own Chicago" guidance; author style guide |
| `design/equipment-and-possessions.md` | Ten-section direction for the equipment chapter: circumstance before item, what goes on the sheet vs ledger, money as means, assumed kit, conditions not counters, clothing, period law (knives, pistols, non-citizens, blunt weapons, police, fortune-telling, drivers), content defaults, naming rules. | **Owner-approved direction, 2026-12-05** (three items revised 2026-12-06) | both | B (close to A for §1–7) | Equipment chapter skeleton; law and Prohibition; content/sensitivity defaults; naming policy |

### A3. Fiction

| Path | What it contains | Status stated | Audience | Use | Feeds |
|---|---|---|---|---|---|
| `design/fiction/living-newspaper/README.md` | Index and owner-decision list for the invented-newspaper draft. | DRAFT for owner review; working title; not approved, not canon | internal | C | — |
| `design/fiction/living-newspaper/issue-01.md` | A full invented front page, *The Chicago Morning Semaphore*, Thursday 23 June 1927: 12 items (street railway rides, radio reallocation, dead bell at Thane St., "mystery chimes", Reserve Bank, diphtheria, sash mill half day, Ford dealers, rails and river, market basket prices, neighbourhood notes, classifieds). | FICTION, DRAFT, not approved/canon/published | player | A once approved | In-world documents; handouts; chapter openers; period voice |
| `design/fiction/living-newspaper/follow-up-01.md` | Correction item of Saturday 25 June 1927 that overturns one inference from issue 01. | Same | player | A once approved | In-world documents; investigation handout |
| `design/fiction/living-newspaper/evidence-map.md` | Editors-only truth of the "Thane Street figure" case: invented places, time bases, timeline, four archive records, who knows what. | PROVISIONAL PROPOSAL; "Editors only. Not for publication" | GM | B | GM-book worked example of an evidence structure; scenario seed |
| `design/fiction/living-newspaper/history-vs-fiction.md` | Table separating every real 1927 fact (with source), every real name used, every unsourced claim and every invention in the newspaper. | Draft | internal | C (model for a book appendix) | Sources/"what is real" appendix |
| `design/fiction/living-newspaper/layout-descriptions.md` | Text description of the broadsheet layout. | Draft; no images exist | internal | C | Layout brief for in-world documents |
| `design/fiction/living-newspaper/reading-tests.md` | Editorial self-checks of the newspaper (not human reader tests). | Draft self-checks | internal | C | — |

### A4. Characters and names

| Path | What it contains | Status stated | Audience | Use | Feeds |
|---|---|---|---|---|---|
| `docs/art/recurring-character-bible.md` | Authoritative written profiles for RC-01 to RC-11: age, signature mark, accent colour, skills, props, "living character" paragraphs, tells; central-ensemble ruling; continuity rules. | "Recovered development profiles and proposed continuity baseline"; "not final biography, playable class definition"; many items individually owner-confirmed (OR-13, 2026-12-03; ensemble 2026-12-05) | internal (art) | B | Recurring NPCs / sample characters; pregenerated characters |
| `docs/art/in-world-names.md` | Invented replacements for real names in artwork (The Lakefront Clarion, The Evening Lantern, The Ashgrove, Calder University, The Aurelian, "The Midnight Canary", Clarion Tower), six invented artifacts, four invented gunmakers, lettering rules. | **Owner-approved names, 2026-12-03** ("Names look good"); not trademark-cleared | internal → both | B | In-world names glossary; in-world documents; naming policy |
| `docs/art/character-profiles/README.md` | Index of image-evidence notes; rule for extras vs ensemble vs earlier cast (OR-04). | Decisions dated 2026-12-03/04 | internal | C | — |
| `docs/art/character-profiles/rc-01-eleanor-voss.md` … `rc-06-older-scholar.md`, `rc-11-rory-fenwick.md` (7 files) | What candidate images show of each figure and where they drift from the bible. | "Nothing here is approved… add no lore" | internal | C | Art briefing only |
| `research/history/equipment-1927/registry/character-equipment-profiles.json` and `research/history/equipment-1927/character-profiles/README.md` | 28 historical occupational possession profiles (CP-001 socialite … CP-028 child), each with economic context and possessions; seven link to recurring characters as "historical context only". | Research with sources; assigns nothing as canon | internal | B | Professions chapter; starting kits by occupation; daily life |

### A5. Research: top level, Chicago, Great Lakes, material culture, medicine

| Path | What it contains | Status stated | Audience | Use | Feeds |
|---|---|---|---|---|---|
| `research/history/world-reference-research-plan.md` | Research scope list plus seven preliminary sourced Prohibition findings (Volstead Act, medicinal whiskey prescriptions, fees). | Owner-directed plan; Prohibition section "preliminary sourced findings" | internal | B (Prohibition section) / C | Law and Prohibition |
| `research/history/everyday-systems-research-plan.md` | Backlog of everyday-life domains (carry, money, security, weapons, etc.). | "Proposed research backlog, not verified" | internal | C | — |
| `research/history/location-library-plan.md` | Proposed catalogue of location types (residential, commercial, industrial, civic, rural) and dossier fields. | Plan, "not finalized publication or game rules" | internal | C | Outline for a GM location library |
| `research/history/visual-reference-register.md` | Registered visual references (VIS-001…) and photo collections. | Links verified by metadata only | internal | C | Art reference |
| `research/history/chicago-1927/initial-faction-register.md` | One-page list of real Chicago power groups (Thompson machine, Torrio-Capone and North Side rivals, ward gangs, De Priest, Teamsters/CFL, settlement houses and churches, Oriental Institute, Field Museum) with one source each and a next-pass list. | "Preliminary research, not exhaustive" | GM | B | Factions; politics; organised crime |
| `research/history/chicago-1927/communications-banking-insurance.md` | Bell System dated milestones, banking, insurance and mapping. | "Initial sourced dossier" | both | B | Communications; money and banks |
| `research/history/chicago-1927/hawthorne-works-industrial-research.md` | Western Electric Hawthorne Works, Cicero: scale, research chronology, workers. | Initial sourced dossier, 2026-11-30 | GM | B | Institutions; industry; workplaces |
| `research/history/chicago-1927/knowledge-infrastructure.md` | Libraries (CPL / Newberry / Crerar division), museum and media. | Initial sourced dossier | both | B | Institutions; research and libraries |
| `research/history/chicago-1927/medicine-consciousness-and-death.md` | Billings Hospital opening (3 Oct 1927), period capabilities and limits. | "Initial historical dossier" | both | B | Medicine |
| `research/history/chicago-1927/occult-institutions-and-publishing.md` | Occult Digest (1904 N Clark St), Theosophical headquarters, legal debate, publishing networks. | Research pass 2026-11-30 | GM | B | Occult Chicago; in-world documents |
| `research/history/chicago-1927/occult-marketplace.md` | Period occult advertisements, mail order, policy lottery. | "Initial research"; verify scans before publication | GM | B | Occult Chicago; prices |
| `research/history/chicago-1927/public-belief-and-occultism.md` | Spiritualism, scepticism and scientific inquiry around 1927. | "Initial research" | both | B | What people believe |
| `research/history/chicago-1927/religion-folklore-and-community.md` | Worldbuilding guardrails on religion and folklore plus historical baseline. | Initial sourced dossier; guardrails owner-supported, examples proposals | GM | B | Religion; sensitivity guidance |
| `research/history/chicago-1927/ryerson-physical-laboratory-research.md` | Ryerson Physical Laboratory: building, people, research. | Initial sourced research, 2026-11-30 | GM | B | Institutions; laboratories |
| `research/history/chicago-1927/testing-patents-and-infrastructure.md` | Underwriters Laboratories, patents, electricity, water and sanitation, freight infrastructure. | "Initial historical research" | GM | B | Infrastructure; institutions |
| `research/history/great-lakes-1927/regional-scope.md` | Regional boundary and verified anchors (Cicero, East Chicago, etc.). | Owner directive; "research scope, not campaign canon" | GM | B | Regional gazetteer |
| `research/history/great-lakes-1927/research-pass-01.md` | Interurbans and corporate networks, regional political factions, archives. | Research pass | GM | B | Transport; regional factions |
| `…/research-pass-02-indiana.md`, `-03-calumet.md`, `-04-south-bend.md` | Indiana politics and conservation, Calumet and South Shore, South Bend industry: faction dossiers, dated relationship registers, locality profiles. | Research passes with numbered sources, 2026-11-29/30 | GM | B | Regional gazetteer; factions; dated events |
| `…/research-pass-05-everyday-economics.md`, `-06-households.md` | Chicago 1927 retail food prices (BLS Bulletin 464), a wage register, household budgets of unskilled labourers. | Research with primary sources | both | B | Daily life and prices; wages |
| `…/research-pass-07-housing-interiors.md` | Housing types and layouts, an illustrative inventory, "GM layout templates (fictional schematic)". | Research; templates explicitly fictional | GM | B | Homes and interiors; location templates |
| `…/research-pass-08-transportation.md` | 1927 electric-railway fare register, excursion advertisement, traction institutions. | Research | both | B | Transport and fares |
| `…/research-pass-09-automobiles.md`, `-10-motoring.md`, `-11-luxury-automobiles.md` | Dated car prices and affordability, gasoline prices and price war, road maps, luxury marques. | Research; some prices via extracted text | both | B | Transport; vehicles; prices |
| `…/research-pass-12-luggage.md`, `-13-clothing-retail.md`, `-14-calumet-retail.md`, `material-culture-passes-12-14-index.md` | Luggage prices, dated clothing prices, credit, Calumet retail; the index synthesises the three. | Research; index is "navigation and synthesis aid" | both | B | Clothing; shopping; prices |
| `…/research-pass-15-industrial-chronology.md`, `-15-supplement.md` | Roxana refinery and South Bend chronology; supplement adds fictional experience-card proposals. | Research; proposals "not approved mechanics" | GM | B / C | Dated events; industry |
| `…/research-pass-16-agricultural-markets.md`, `-17-dairy-economy.md`, `-18-milkshed-infrastructure.md` | Livestock price register, dairy prices and institutions, milk transport and regulation. | Research | GM | B | Rural hinterland; economy |
| `…/research-pass-19-public-health.md`, `-20-21-vital-statistics.md`, `-22-health-officers.md`, `-23-calumet-civic-networks.md`, `-24-rural-education-and-wisconsin.md` | 1927 Chicago diphtheria surge (Bundesen), regional vital statistics, a table of named municipal health officers, Calumet medical societies, rural schools and parishes. | Research; text read as indexed extracts, not scans | GM | B | Medicine and public health; real officials; dated events |
| `research/history/material-culture/luggage-and-travel-equipment-plan.md` | Luggage typology and research fields. | "Research hypotheses, not verified" | internal | C | — |
| `research/history/medicine-1927/RESEARCH-PLAN.md` | Medicine research programme, initial verified cancer findings, direction on death and recovery. | "Approved direction 2026-11-29"; no mechanics | internal / GM | B | Medicine; injury and recovery tone |

### A6. Research: `research/history/equipment-1927/` (203 files)

Index, README and summary files, listed individually:

| Path | What it contains | Status stated | Audience | Use | Feeds |
|---|---|---|---|---|---|
| `research/history/equipment-1927/README.md` | Entry point: start-here table, 17 workstreams, ground rules. | "First full research cycle complete… not approved rules or canon" | internal | C | Navigation |
| `…/executive-summary.md` (84 KB) | Findings, evidence quality, "Twelve findings that matter most for 1927 Chicago" (§3), design implications, gaps, product evaluation (§9 incl. a "Period equipment sourcebook"). | Summary for owner; refreshed to EQT-097, 2026-12-06 | internal | B (§3 is close to A) | Daily life; law; police; communications; transport; "quick anachronism checks" |
| `…/historical-economics.md` (64 KB) | Chicago wages by occupation (union scales, municipal pay, professions), cost of living, rent, food, fuel, fares, the labor-time method with worked examples. | Research with sources | both | B | **Prices and wages chapter**; professions |
| `…/anachronism-register.md` (153 KB) | 116 common 1920s anachronisms with period alternatives (ANA-001…). | Research register | GM | B | GM "getting 1927 right" appendix |
| `…/misconceptions-register.md` (168 KB) | 200 popular misconceptions and what the evidence shows (MIS-…). | Research register | GM | B | GM appendix; sidebars |
| `…/unresolved-questions.md` (257 KB) | 286 open research questions (46 answered, 92 partly, 44 narrowed, 104 open). | Research register | internal | C | Known-gaps list |
| `…/owner-decisions.md` | Authoritative record of OD-EQ-01–19 and OD-GDI-01–10 rulings. | **Owner decisions, 2026-12-05; three revised 2026-12-06** | internal | C (governs B content) | Canon rulings on equipment, law, content |
| `…/research-status.md` | State of each workstream; running registry counts; one-line owner rulings. | Updated 2026-12-06 | internal | C | — |
| `…/research-plan.md`, `research-methodology.md`, `availability-methodology.md`, `equipment-taxonomy.md`, `agent-brief.md`, `research-queue.md`, `research-log.md`, `source-register.md`, `evidence-register.md` (9 files) | Programme governance: mission, evidence rules, availability classes, taxonomy, queue and log. | Programme documents | internal | C | Sources appendix method note |
| `…/registry/registry-summary.md` | Generated counts by workstream, confidence, availability and temporal class. | Generated; "do not edit" | internal | C | — |
| `…/acquisition/README.md` | How people acquired goods (retail, mail order, credit, pawn). | Research dossier | both | B | Shopping and acquisition |
| `…/equipment-relationships/README.md` | How equipment depends on other equipment and infrastructure. | Research dossier | internal | C | — |
| `…/supernatural-proposals/README.md` | Five proposals for supernatural equipment; kept out of the registry. | Proposals 1, 2, 5 decided 2026-12-05; 3 and 4 remain proposals | GM | B | Supernatural instruments |
| `…/game-design-implications/README.md` | Cross-workstream design report: institutional access, paper trails, delay, credit, social legibility, law, care boundaries. | Proposals; OD-GDI decisions recorded | internal / GM | B | GM equipment guidance |
| `…/visual-reference-briefs/README.md` | Index of text-only art briefs per workstream. | Art briefs | internal | C | Art |
| `…/open-questions-triage/README.md` | Triage of open questions and six answer packages A–F. | Done, integrated EQT-097 | internal | C | — |
| `…/reviews/integration-log.md` | Log of integration outcomes. | Review record | internal | C | — |
| `…/character-profiles/README.md` | Dossier for the 28 occupational possession profiles. | Research | internal | B | Professions; starting kits |
| `…/historical-prices/README.md` | Prices dossier. | Research | both | B | Prices |
| `…/municipal-code-1922/README.md` | Chicago Municipal Code 1922 to 1927: weapons, vehicles and drivers, taxis, fortune-tellers, private detectives. | Research with verification status per item | GM | B | **Law** |
| `…/police-records/README.md` | Chicago Police Department 1924–29: strength, vehicles, firearms, signals, identification bureau, women and Black officers. | Research; implications "adopted 2026-12-05" | GM | B | **Law enforcement** |
| `…/professional-fees/README.md` and `…/professional-fees/eqb008/README.md` | Fees for private investigators, lawyers, doctors and hospitals. | Research; integrated, no independent review | both | B | Prices; professions |
| `…/race-and-access/README.md` | Race, ethnicity, citizenship and access in 1927 Chicago: law vs practice, retail and credit, housing, transport, policing, documents, Mexican/Chinese/European immigrant Chicago, context for the recurring cast, content default. | Research; content default decided 2026-12-05 | GM (and a player-facing summary) | B | **Sensitivity and social reality**; daily life |
| `…/thin-areas-eqb008/README.md`, `…/verification-eqb008/README.md`, `…/luxury-goods/lifestyle/README.md`, `…/luxury-goods/personal/README.md`, `…/character-profiles/eqb008/README.md`, `…/open-questions-triage/answers/{A,B,C,D,E,F}/README.md` (11 files) | Batch EQB-008/009 gap studies, verification pass, luxury goods, added profiles, six answer packages. | Research; integrated | internal | B / C | Luxury and high society; gap answers |
| `…/{clothing,communications,domestic-and-institutional,edged-weapons,firearms,medical-and-scientific,occult-and-ceremonial,occupational-equipment,personal-possessions,protective-equipment,security-and-investigation,survival-and-expedition,transportation}/README.md` (13 files) | One sourced dossier per workstream. | "Done… Reviewed… findings resolved" (research-status.md) | both | B | Equipment chapter by category (see groups below) |

Grouped (not indexes):

| Group | Count | Representative paths | Contents | Use | Feeds |
|---|---:|---|---|---|---|
| Top-level programme files | 17 | (all listed above) | — | — | — |
| Workstream dossier folders (13) | 40 | `…/firearms/README.md`, `…/firearms/law-and-regulation.md`, `…/edged-weapons/law-and-regulation.md`, `…/survival-and-expedition/expedition-logistics.md`, `…/clothing/profile-links.md`, `…/clothing/register-candidates.md` | README dossier + `register-candidates.md` (+ `profile-links.md`; deeper studies in three) | B | Weapons; clothing; communications; medicine; transport; tools; expeditions; occult objects; homes |
| Gap studies (municipal-code-1922, police-records, race-and-access, historical-prices, professional-fees + eqb008, acquisition, equipment-relationships, supernatural-proposals) | 27 | `…/police-records/sources.md`, `…/professional-fees/proposed-registry-changes.md` | README + sources + candidates + proposed changes | B / C | Law; police; prices; access |
| EQB-008 batches (thin-areas, verification, luxury-goods ×2, character-profiles + eqb008) | 27 | `…/luxury-goods/personal/README.md`, `…/thin-areas-eqb008/README.md` | Second-pass studies | B / C | Luxury; professions |
| `open-questions-triage/` | 29 | `…/open-questions-triage/owner-decisions-needed.md`, `…/library-requests.md`, `…/r1-work-plan.md`, `…/answers/A/README.md` | Triage + six answer packages | C | — |
| `game-design-implications/` | 14 | `…/game-design-implications/firearms.md`, `…/transportation.md` | README + one proposal file per workstream (13) | B (GM) | GM guidance on equipment in play |
| `visual-reference-briefs/` | 14 | `…/visual-reference-briefs/clothing.md` | README + one text-only art brief per workstream (13) | C | Art |
| `reviews/` | 12 | `…/reviews/EQT-087-A-review.md`, `…/reviews/EQT-097-integration.md` | Review and integration reports | C | — |
| `registry/` (generated) | 8 | `…/registry/equipment.json`, `sources.json`, `price-observations.json`, `availability-observations.json`, `relationships.json`, `character-equipment-profiles.json`, `equipment.schema.json`, `registry-summary.md` | Consolidated machine-readable registry | C (data source for B) | Equipment lists; price tables |
| `registry/records/` | 15 | `…/registry/records/firearms.json`, `…/historical-economics.json` | Hand-maintained per-workstream source records | C | Same |

Sum: 17 + 40 + 27 + 27 + 29 + 14 + 14 + 12 + 8 + 15 = 203, matching the file count of the directory.

### A7. Code

| Path | What it contains | Status | Audience | Use | Feeds |
|---|---|---|---|---|---|
| `src/Aevor.Equipment/` (`README.md`, `Schema.fs`, `Registry.fs`, `Build.fs`, `Json.fs`, `Program.fs`, `Aevor.Equipment.fsproj`) | F# validator and compiler for the registry. **It holds no equipment data.** It reads `research/history/equipment-1927/registry/records/*.json`, enforces 15 error rules and 8 warnings (e.g. `registryClass` must be `historical`; confidence must be supported by citations) and writes the consolidated registry files. | Working tool | internal | C | Could be extended to emit a book-ready price or equipment table |

---

## B. What exists for a Chicago 1927 chapter

There is a strong reader-facing spine and a deep research base, with a gap between them.

**Reader-ready.** `website/pages/world/chicago/content.html` gives seven short sections (laboratories, freight tunnels and the reversed river, medicine, radio and telephone, getting about, libraries and museums, what the period gives a character), each paired with a non-supernatural "possibility". `website/pages/world/content.html` frames the year.

**Neighbourhoods.** No gazetteer. Places appear only as incidental references inside research: the Loop, Gold Coast and North Shore, the South Side / Black Metropolis (Bronzeville and "Black Belt" in about 20 equipment files), Cicero (Hawthorne Works, separate jurisdiction), Rogers Park, 1904 N Clark Street. Pilsen and the Levee are not mentioned anywhere in scope. The region beyond the city is better covered than the city's districts: Calumet, Hammond, Gary, East Chicago, Whiting, South Bend, Milwaukee, rural Illinois (`research/history/great-lakes-1927/`).

**Institutions.** Real: University of Chicago (Ryerson, Billings Hospital), Crerar / Newberry / Chicago Public Library, Field Museum, Oriental Institute, Underwriters Laboratories, Western Electric, settlement houses and churches. Invented: twelve organisations with 24 NPCs in `design/setting/chicago-1927/institutional-ecosystem-001.md` (proposal, not canon).

**Prices and wages.** The best-developed area: `research/history/equipment-1927/historical-economics.md` (union scales, municipal pay, professions, rent, food, fuel, fares, labor-time method), 1,163 price observations in the registry, passes 05, 06, 09–14, and `professional-fees/README.md`. The owner fixed the reference wage at $24.13 a week (OD-EQ-17).

**Transport.** Fares (7-cent streetcar, 10-cent L), downtown travel-mode survey, interurbans, car and gasoline prices, taxis, driver licensing; `…/transportation/README.md` and passes 08–11.

**Communications.** Operator telephony, telegrams, the 15 June 1927 radio reallocation, police teletype, no police radio until 1929; `…/communications/README.md` and `research/history/chicago-1927/communications-banking-insurance.md`.

**Law enforcement.** `…/police-records/README.md` (strength, cars, firearms, identification bureau, women and Black officers) and `…/municipal-code-1922/README.md`; forensics summarised in the executive summary §3.

**Organised crime.** Thin: one line on Torrio-Capone and North Side rivals in `research/history/chicago-1927/initial-faction-register.md`, plus gang-killing and concealed-carry prosecution counts in the firearms dossier. "Organized crime succession and territories" is listed as a next pass, not done. Prohibition has seven preliminary findings in `research/history/world-reference-research-plan.md`.

**Real people named.** William Hale Thompson, William Dever, Al Capone and John Torrio, Oscar De Priest, James Henry Breasted, Herman Bundesen, Franklin McLean, Dallas Phemister, Effa Danielson, and a table of municipal health officers (pass 22). **Rules:** `design/equipment-and-possessions.md` §9 (real names allowed in historical prose; plot-bearing businesses and lodges invented; real orders' rituals never supernatural); §8 (real victims not named in fiction); `initial-faction-register.md` ("Never attribute fictional occult crimes to historical people or communities"); `docs/art/in-world-names.md` (real people's names stay out of artwork; real businesses, papers and landmarks get invented names in art); the website's "No real person or institution is given a fictional secret."

**Dated events.** Scattered, not consolidated: mayoral election 5 April and inauguration 18 April; transatlantic telephone 7 January; television demonstration 7 April; radio reallocation 15 June; Billings opening 3 October; police Thompson authorisation 2 November; Model A in December; diphtheria surge.

---

## C. Equipment

- **How many.** 983 equipment records (964 active, 19 merged into survivors) across 13 item workstreams plus 2 in historical-economics: communications 100, transportation 87, personal possessions 85, survival and expedition 84, clothing 82, medical and scientific 81, domestic and institutional 78, occupational 74, security and investigation 71, firearms 62, protective 62, edged weapons 60, occult and ceremonial 55. By kind: 685 `type`, 165 `category`, 133 `item`. Also 772 sources, 1,163 price observations (68 are wages), 223 availability observations, 821 relationships, 28 occupational profiles. Source: `research/history/equipment-1927/registry/registry-summary.md`, `research-status.md`.
- **Fields per record** (`…/registry/equipment.schema.json`): id, recordKind, temporalClass, canonicalName, alternativeNames, **periodTerminology**, category, subcategory, description, introduction, productionPeriod, availability (classification, existedIn1927, chicagoAvailability, basis), manufacturers, representativeExamples, materials, construction, dimensions, weight, typicalOwners, occupationalAssociations, acquisitionChannels, socialAssociations, durability, maintenance, environmentalLimitations, infrastructureDependencies, **legalConsiderations**, culturalConsiderations, documentedUse, misconceptions, anachronismWarnings, narrativeRelevance, **gameDesignNotes**, artworkBrief, **confidence**, **citations**, unresolvedQuestions, reviewStatus, mergedInto.
- **Price?** Not on the record. Prices are separate observations linked by `equipmentId`: amount, amountHigh, currency, unit, priceType, date, place, seller, confidence, sourceId, locator.
- **Source?** Yes, enforced: every claim above `unverified` needs a citation (rule E011). Confidence: 470 directly documented, 221 independently corroborated, 215 strongly inferred, 57 weakly inferred, 20 unverified.
- **Game effect?** No. `gameDesignNotes` is present on 408 records but is free text that must be labelled a proposal (W004). No statistics, damage, weight-in-play or modifiers exist anywhere. By owner decision (OD-GDI-01, -03) the equipment chapter leads with circumstance, access and record, and "most everyday equipment is never written down."
- **Player-facing equipment list?** None. No price list, kit list or shopping table written for players exists. The nearest things are the 28 occupational profiles, the labor-time worked examples in `historical-economics.md` §4.2, and the market-basket item in `design/fiction/living-newspaper/issue-01.md`. The executive summary §9.1–9.3 evaluates a sourcebook, a prices-and-wages reference and possession kits as possible products, without recommending them.

---

## D. Named characters

Authoritative profiles: `docs/art/recurring-character-bible.md`. Public dossiers for the first six: `website/characters.fsx`.

| ID | Character | One line | Profile lives | Status |
|---|---|---|---|---|
| RC-01 | Eleanor Voss | 26, electrical engineer and licensed radio amateur who logs impossible signals; burgundy cloche. | Bible §RC-01; `website/characters.fsx`; image notes `docs/art/character-profiles/rc-01-eleanor-voss.md` | Central six (owner, 2026-12-05); details confirmed OR-13; unmarried, citizen, call sign never shown (OD-EQ-09) |
| RC-02 | Jack Mercer | 24, private investigator and former newspaper researcher; collects matchbooks; fedora tipped back. | Bible §RC-02; `characters.fsx`; `rc-02-jack-mercer.md` | Central six; confirmed; strap wristwatch (OD-EQ-08) |
| RC-03 | Isaiah Brooks | 38, pianist and bandleader, the group's social intermediary; round wire spectacles. | Bible §RC-03; `characters.fsx`; `rc-03-isaiah-brooks.md` | Central six; confirmed 2026-12-03. Age conflict: `docs/website/character-experience-requirements.md` still says 25 |
| RC-04 | Isabel Reyes | 26, Mexican American architectural draftswoman who notices impossible dimensions; gold drop earrings. | Bible §RC-04; `characters.fsx`; `rc-04-isabel-reyes.md`; protagonist of `design/setting/an-open-door.md` | Central six; living-character details confirmed; facial features pending owner review |
| RC-05 | Dr. Lillian Chen | 31, Chinese American physician and researcher; gold-rimmed spectacles, physician's bag. | Bible §RC-05; `characters.fsx`; `rc-05-lillian-chen.md` | Central six; confirmed; the bible body still says exact age unresolved while its table gives 31 |
| RC-06 | Professor Edmund Hale | 62, retired professor of comparative history, mentor; keeps bees, birdwatches. | Bible §RC-06; `characters.fsx`; `rc-06-older-scholar.md` | Central six; name confirmed by owner (OR-13) |
| RC-11 | Rory Fenwick | 37, former vaudeville illusionist who debunks fraudulent mediums. | Bible §RC-11; `rc-11-rory-fenwick.md` | Supporting cast; created and confirmed 2026-12-03; not on the website |
| RC-07 | Clara Whitmore | Aviator and explorer. | Bible "Earlier cast" | Supporting; hair, face, age, biography pending |
| RC-08 | Thomas Keane | Industrial mechanic. | Bible "Earlier cast" | Supporting; appearance, age, status pending |
| RC-09 | Dr. Miriam Adler | Occult researcher. | Bible "Earlier cast" | Supporting; biography, discipline, age pending |
| RC-10 | "Protector" | Physical specialist; no name, gender or face. | Bible "Earlier cast" | Identity pending |

The bible's own header says it is "not final biography, playable class definition." None of these has a game sheet in the scope searched.

Other named people:
- 24 invented NPCs, two per organisation, in `design/setting/chicago-1927/institutional-ecosystem-001.md` (e.g. Dr. Miriam Vale and Arthur Bellamy of the Halden Institute). Proposal; name-collision review outstanding.
- Invented newspaper figures in `design/fiction/living-newspaper/history-vs-fiction.md` §4 (E. R. Tolliver, C. L. Rusk, Ansel and Cora Whitlock, Joseph Havlik, and others). Draft.
- Four unnamed "people you could play" and the harbor pilot and surveyor examples on the website, all labelled invented and "not Aevor characters".

**Warehouse roles.** I could not confirm "six deliberately unnamed roles" from any file in this worktree. What I found: `design/playtest/KICKOFF.md` line 11 says the original Warehouse draft has **five** roles and asks for a sixth pregen to be added, reusing existing character profiles "where suitable"; `docs/website/starter-adventure-requirements.md` (WEB-START-003) also says five roles. `design/playtest/candidate/`, where pregens are meant to live, does not exist here. Treat the six-unnamed-roles statement as coming from outside this worktree, and check it against the playtest lane before the outline relies on it.

---

## E. Holes

Searched across `research/history`, `design`, `docs/art` and `website/pages`.

1. **No map of any kind.** No city map, district map, transit map, regional map or building plan. Only map *sources* are cited (1927 ICC railroad map, Sanborn maps, road maps in pass 10).
2. **No neighbourhood gazetteer.** No district-by-district account of Chicago. Pilsen, the Levee, Back of the Yards as places to visit: absent. The location library is a plan only (`research/history/location-library-plan.md`).
3. **No period-voice glossary or slang list.** `periodTerminology` exists per equipment record and slang is flagged as research scope, but nothing is compiled. The newspaper draft is the only sustained period voice.
4. **No consolidated 1927 timeline.** Dated events are spread over about 40 files.
5. **No organised-crime, Prohibition-in-practice or speakeasy chapter source.** One line on Capone; Prohibition is seven preliminary findings; enforcement, corruption, the courts and federal agents are listed as future passes.
6. **No politics and city government account** beyond the 1927 mayoral dates: wards, aldermen, courts, coroner, county vs city.
7. **No player-facing equipment or price list** (see C).
8. **No player-facing sensitivity or table-safety guidance.** The policy exists for authors (`design/equipment-and-possessions.md` §8; `…/race-and-access/README.md` §14; guardrails in `religion-folklore-and-community.md`), but there is nothing addressed to a table: no "playing 1927 honestly" essay, no lines-and-veils or safety-tools text ("safety tools": zero hits). Gender is covered only for dress norms; women's legal and working position, and sexuality, are not covered.
9. **Barriers facing the named cast are undocumented.** The profiles state that nothing was found on women engineers, a Chinese American woman physician, or Mexican American women in drafting rooms.
10. **No canonical factions list.** The twelve institutions are proposals; real factions are a one-page preliminary register.
11. **No entertainment and nightlife source**: jazz venues, theatres, film, sport, dance halls, restaurants and food beyond grocery prices. Notable given Isaiah Brooks.
12. **No everyday-city practicalities in one place**: daylight-saving vs railroad time is used in the newspaper but flagged there as having no repository source; weather and seasons, postal service, newspapers as institutions, hotels and lodging costs for travellers.
13. **No pregenerated character sheets** and no settled Warehouse role list in this worktree.
14. **No bestiary, entity list or "what is out there" source** within the scope given (cosmology lives outside it under `design/cosmology/`, not inventoried here).
15. **No in-world document set beyond one newspaper issue**: no letters, telegrams, police reports, advertisements or catalogue pages written as props.
16. **Naming inconsistencies to resolve before print.** The newspaper draft's *Chicago Morning Semaphore* is separate from the owner-approved *Lakefront Clarion* and *Evening Lantern*; "The Lantern Review" (CHI-I09) sits close to *The Evening Lantern*; "Calder University", "the Calder fragment" and "the Hale orrery" reuse a surname shared with Professor Edmund Hale; Dr. Miriam Vale (Halden) is close to Dr. Miriam Adler (RC-09). None of the invented names has had a trademark or collision search.
17. **Real-vs-invented policy is split by medium.** Prose may name the University of Chicago; art must say Calder University. A book has both on one page, and no document rules on that case.

---

## F. Best existing prose

1. `design/setting/an-open-door.md`, the whole story (*Chicago, 1927*). The strongest piece in the repo; owner-accepted. Closing line: "For the first time in her life, an open door seemed considerably safer than a closed one." Natural opener for a magic or hidden-knowledge chapter.
2. `website/pages/world/chicago/content.html`, heading "Chicago, 1927": "A city that measures everything, and has started to find readings it cannot explain." Chapter epigraph for the city.
3. `website/pages/world/chicago/content.html`, "Getting about": "News moves by wire in minutes; a letter costs two cents; a person can vanish simply by taking a train."
4. `website/pages/world/content.html`, "People built this." The clearest statement of how Aevor treats history; could open the GM book's setting section.
5. `website/pages/world/hidden-knowledge/content.html`, "From a laboratory notebook" (Trial 14) and the line "The universe does not owe anyone a full account."
6. `website/pages/adventures/content.html`, "Night Shift": "The tunnel on the company's plans is eleven yards shorter than the one they are standing in." All eight premises are quotable.
7. `website/pages/adventures/campaigns/content.html`, "Winning does not make you what you beat" and "Three sections of a campaign" ("an alliance that began as a borrowed key").
8. `website/pages/play/running-aevor/content.html`, "The cold store on the river" and "The ballroom without a band": five-line situations, ideal GM-book models.
9. `design/fiction/living-newspaper/issue-01.md`, "DEAD BELL 'PLAYS A TUNE' AT THANE ST. DEPOT" and the masthead block; with `follow-up-01.md`, "FREIGHT WAS STANDING STILL WHEN THANE ST. BELL SOUNDED". Draft, unapproved, but the best period voice available.
10. `website/characters.fsx`, Eleanor Voss, `Lead`: "An impossible reading is not an explanation. It is the beginning of an experiment." Also `docs/art/recurring-character-bible.md`, the "Living character" paragraphs (Isaiah "can tell you a building's room count from its echo and a liar from their timing").

Also worth mining: `design/human-history.md`, "Humanity and monsters" ("There are monsters, and that is why humanity becomes strong"), and `research/history/equipment-1927/executive-summary.md` §3, whose twelve findings read almost as finished sidebars.
