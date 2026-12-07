# Research queue

Persistent queue for the equipment program. Any agent may resume from here. Status values: `queued`, `in-progress`, `done`, `blocked`. Review values: `none`, `pending`, `reviewed`, `findings-open`, `findings-resolved`. Commit references are filled in when work lands.

## Foundation

| ID | Topic | Pri | Depends | Agent | Status | Completion criteria | Evidence gaps | Review | Files | Commit |
|---|---|---|---|---|---|---|---|---|---|---|
| EQT-001 | Methodology, taxonomy, availability system | 1 | — | coordinator | done | Documents written and linked | — | none | `research-methodology.md`, `equipment-taxonomy.md`, `availability-methodology.md` | EQB-001 |
| EQT-002 | Registry schema and F# validator with tests | 1 | EQT-001 | coordinator | done | Schema; `validate`/`build`; tests pass | — | none | `registry/equipment.schema.json`, `src/Aevor.Equipment`, `tests/Aevor.Equipment.Tests` | EQB-001 |
| EQT-003 | Agent brief and queue | 1 | EQT-001 | coordinator | done | Brief usable by a fresh agent | — | none | `agent-brief.md`, this file | EQB-001 |

## Priority 1 research (EQB-002)

| ID | Topic | Pri | Depends | Agent | Status | Completion criteria | Evidence gaps | Review | Files | Commit |
|---|---|---|---|---|---|---|---|---|---|---|
| EQT-010 | Clothing and personal appearance | 1 | EQT-003 | clothing historian | done | Brief deliverables 1–5; validator clean | Chicago store ads; museum object records | pending | `clothing/`, `registry/records/clothing.json` | |
| EQT-011 | Firearms: types, makers, prices, law, myths | 1 | EQT-003 | arms historian | done | Brief deliverables 1–5; statutes cited | Chicago permit ordinance text | pending | `firearms/`, `registry/records/firearms.json` | |
| EQT-012 | Everyday personal possessions and money | 1 | EQT-003 | consumer goods historian | done | Brief deliverables 1–5 | Dime-store prices; currency change dates | pending | `personal-possessions/`, `registry/records/personal-possessions.json` | |
| EQT-013 | Protective equipment | 1 | EQT-003 | protective equipment historian | done | Brief deliverables 1–5 | Body armor adoption evidence | pending | `protective-equipment/`, `registry/records/protective-equipment.json` | |
| EQT-014 | Communications, photography, information | 1 | EQT-003 | communications historian | done | Brief deliverables 1–5 | Chicago dial conversion dates | pending | `communications/`, `registry/records/communications.json` | |
| EQT-015 | Occupational equipment and ownership | 1 | EQT-003 | occupational historian | done | Brief deliverables 1–5; owner/employer distinction per item | Employer-supply evidence | pending | `occupational-equipment/`, `registry/records/occupational-equipment.json` | |
| EQT-016 | Security, investigation, Prohibition material culture | 1 | EQT-003 | legal and regulatory historian | done | Brief deliverables 1–5; statutes cited | Chicago police equipment records | pending | `security-and-investigation/`, `registry/records/security-and-investigation.json` | |
| EQT-017 | Wages, cost of living, price method, acquisition | 1 | EQT-003 | economic historian | done | `historical-economics.md`, `historical-prices/`, `acquisition/` | Nonunion and women's wages | pending | as listed | |

## Priority 2 research (EQB-003)

| ID | Topic | Pri | Depends | Agent | Status | Completion criteria | Evidence gaps | Review | Files | Commit |
|---|---|---|---|---|---|---|---|---|---|---|
| EQT-020 | Edged weapons and melee equipment, incl. sword canes | 2 | EQT-011 | arms historian | done | Brief deliverables 1–5; law cited | — | none | `edged-weapons/` | |
| EQT-021 | Survival and expedition equipment | 2 | EQT-003 | expedition historian | done | Brief deliverables 1–5; logistics beyond equipment | — | none | `survival-and-expedition/` | |
| EQT-022 | Medical and scientific equipment | 2 | EQT-003 | medical and scientific historian | done | Brief deliverables 1–5; links to `../medicine-1927/` | — | none | `medical-and-scientific/` | |
| EQT-023 | Transportation and travel equipment | 2 | EQT-003 | transportation historian | done | Brief deliverables 1–5; builds on passes 08–12 | — | none | `transportation/` | |
| EQT-024 | Occult, religious and ceremonial objects | 2 | EQT-003 | international material culture historian | done | Brief deliverables 1–5; ART-ORIG-016 respected | — | none | `occult-and-ceremonial/` | |
| EQT-025 | Domestic, commercial and institutional equipment | 3 | EQT-003 | consumer goods historian | done | Brief deliverables 1–5 | — | none | `domestic-and-institutional/` | |

## Synthesis (EQB-004)

| ID | Topic | Pri | Depends | Agent | Status | Completion criteria | Evidence gaps | Review | Files | Commit |
|---|---|---|---|---|---|---|---|---|---|---|
| EQT-030 | Twenty character possession profiles | 2 | EQT-010–017 | coordinator | done | CP-001–020 validated; links to RC profiles without canon change | — | none | `character-profiles/`, `registry/records/character-profiles.json` | 9777545 |
| EQT-031 | Relationship registry and dependency guide | 2 | EQT-010–025 | coordinator | done | Cross-workstream relationships; guide | — | none | `equipment-relationships/` | |
| EQT-032 | Shared registers: anachronisms, misconceptions, unresolved | 1 | each workstream | coordinator | done | Candidates merged and deduplicated | — | none | registers | d611def |
| EQT-033 | Game design implications report | 2 | EQT-010–025 | game systems analyst | done (proposals; owner decisions OD-GDI-01–10 decided 2026-12-05) | Synthesis of workstream proposals against design principles | — | none | `game-design-implications/README.md` | bdab843 |
| EQT-034 | Supernatural equipment proposals | 3 | EQT-033 | game systems analyst | done (draft; owner decisions OD-EQ-01–03 decided 2026-12-05: Proposals 1, 2 and 5 adopted) | Proposals consistent with `design/cosmology/`; separate from registry | — | none | `supernatural-proposals/` | 37df034 |
| EQT-035 | Visual reference brief index | 2 | each workstream | artwork continuity analyst | done (owner decisions OD-EQ-06, OD-EQ-11 decided 2026-12-05) | Index; production queue linkage proposals | — | none | `visual-reference-briefs/README.md` | bdab843 |
| EQT-036 | Executive summary and product opportunities | 2 | all | coordinator | done (product opportunities evaluated, not committed) | Summary; supplements evaluated, not committed | — | none | `executive-summary.md` | |

## Review (EQB-005)

| ID | Topic | Pri | Depends | Agent | Status | Completion criteria | Evidence gaps | Review | Files | Commit |
|---|---|---|---|---|---|---|---|---|---|---|
| EQT-040 | Independent review of EQB-002 | 1 | EQT-010–017 | independent reviewer | done (findings resolved; R1-21 decided as OD-EQ-09, 2026-12-05) | Spot-check sources; findings recorded and resolved | — | — | `reviews/` | 8be4ae5, 578b3e1 |
| EQT-041 | Independent review of EQB-003 | 1 | EQT-020–025 | independent reviewer | done (findings resolved) | as above | — | — | `reviews/` | 65ed013, f766053 |

## Gap research (EQB-006)

Opened 2026-12-04 from the executive summary, section 8. Research agents write only in their own directory and list registry changes as proposals. EQT-055 applies them, so that no two agents edit one registry file.

| ID | Topic | Pri | Depends | Agent | Status | Completion criteria | Evidence gaps | Review | Files | Commit |
|---|---|---|---|---|---|---|---|---|---|---|
| EQT-050 | 1922 Chicago Municipal Code: weapons, licensing, fortune-telling, detectives, dress, vehicles | 1 | UQ-001–003 | legal historian | done | Sections read and quoted with locators; answers to the open questions; proposed registry changes | — | pending | `municipal-code-1922/` | 386d674 |
| EQT-051 | Chicago Police Department annual reports and 1927 police equipment | 1 | EQT-015 | police historian | done | Reports located and read; equipment, strength and procedure facts with locators; proposed changes | — | pending | `police-records/` | b032dc2 |
| EQT-052 | Race and access to goods, services and equipment in 1927 Chicago | 1 | UQ-023 | social historian | done | Documented evidence on retail, credit, insurance, licensing, transport and policing access; proposed changes | — | pending | `race-and-access/` | 0be2c6e |
| EQT-053 | Missing wage sources (professors, journalists, Great Lakes seamen, hotel staff, private detectives, guides, musicians) | 1 | historical-economics | economic historian | done | Sourced wage records; gaps stated | — | pending | `historical-economics.md`, `registry/records/historical-economics.json` | 0af4ab1 |
| EQT-054 | Further character profiles: musician (RC-03 context), engineer, drafter, domestic servant | 2 | EQT-030 | coordinator | done | CP-021 onward, validated; linked to RC profiles without canon change | — | pending | `character-profiles/`, `registry/records/character-profiles.json` | de5c05c |
| EQT-055 | Integrate proposed registry changes from EQT-050–052 | 1 | EQT-050–052 | coordinator | done | Changes applied; validate clean; registers updated | — | pending | workstream registry files | c331cf8 |
| EQT-056 | Independent review of EQB-004 synthesis and EQB-006 | 1 | EQT-030–036, EQT-050–055 | independent reviewer | done (findings resolved) | Spot-checks; findings recorded and resolved | — | — | `reviews/` | 8bf7c8e, c22a4c9 |

## Owner decisions (2026-12-05)

| ID | Topic | Pri | Depends | Agent | Status | Completion criteria | Evidence gaps | Review | Files | Commit |
|---|---|---|---|---|---|---|---|---|---|---|
| EQT-057 | Propagate owner decisions | 1 | owner decisions (6366542), ART-ORIG-018 (3c6d962) | coordinator | done | Every file in the program that presented OD-EQ- and OD-GDI- questions as pending now gives the ruling and cites `owner-decisions.md`; no registry JSON or schema changed | UQ-148 (state fortune-telling law) stays a research question | — | `research-status.md`, `executive-summary.md`, `game-design-implications/`, `visual-reference-briefs/`, `supernatural-proposals/README.md`, `historical-economics.md`, `availability-methodology.md`, dossiers | — |

## Equipment expansion (EQB-007)

Opened 2026-12-05 at the owner's request ("Expand out on equipment if possible"). Each agent owns its workstreams' files. Possessions in the character profiles are linked afterwards from each agent's `profile-links.md`.

| ID | Topic | Pri | Depends | Agent | Status | Completion criteria | Evidence gaps | Review | Files | Commit |
|---|---|---|---|---|---|---|---|---|---|---|
| EQT-060 | Expand clothing and personal possessions | 1 | EQB-006 | clothing and consumer goods historian | done | New sourced records; gap items; isolated records linked | — | EQT-067 | `clothing/`, `personal-possessions/` | |
| EQT-061 | Expand firearms, edged weapons and protective equipment | 1 | EQB-006 | arms and protective historian | done | as above | — | EQT-067 | `firearms/`, `edged-weapons/`, `protective-equipment/` | |
| EQT-062 | Expand occupational and security equipment | 1 | EQB-006 | occupational historian | done | as above | — | EQT-067 | `occupational-equipment/`, `security-and-investigation/` | |
| EQT-063 | Expand communications and transportation | 1 | EQB-006 | transport and communications historian | done | as above | — | EQT-067 | `communications/`, `transportation/` | |
| EQT-064 | Expand medical, scientific and expedition equipment | 1 | EQB-006 | medical and expedition historian | done | as above | — | EQT-067 | `medical-and-scientific/`, `survival-and-expedition/` | |
| EQT-065 | Expand domestic, institutional, occult and ceremonial | 1 | EQB-006 | consumer goods and material culture historian | done | as above | — | EQT-067 | `domestic-and-institutional/`, `occult-and-ceremonial/` | |
| EQT-066 | Link profile possessions, merge registers, rebuild | 1 | EQT-060–065 | coordinator | done | Profiles relinked; registers merged; build clean | FB 1550 not a registry source (UQ-208); lunch-kit price page to recheck | EQT-067 | registry, registers, `reviews/EQT-066-integration.md` | |
| EQT-067 | Independent review of EQB-007 | 1 | EQT-066 | independent reviewer | done | Spot checks; findings resolved | Axe/hatchet boundary (R4-14); about 80 V.L.&A. prices OCR-only (R4-15) | resolved (§6) | `reviews/EQT-067-review.md`, registry, registers | |
| EQT-068 | Wage price observations after the owner's `wage` price type | 1 | EQT-067 (R4-23) | coordinator's research agent | done | PR-COM-0071 retyped; 42 sourced wage observations on equipment records; validator 0 errors, no new warnings; build clean | Taxicab drivers', projectionists' (commercial), telephone-exchange operators', private chauffeurs' and private watchmen's pay not found; Pullman porters' 1927 rate unconfirmed | — | registry records, `historical-economics.md` §2.12 | |
| EQT-069 | Professional fees: private investigators, lawyers and doctors (Chicago, about 1927) | 2 | EQT-068 | research agent | done | Dossier, sources, proposed registry changes and register candidates in `professional-fees/`; no registry edits | 1927 Chicago doctors' fee bill and bar schedule; agency charges to private clients; operatives' pay; bondsmen's fees; public defender start date | checked in EQT-070 | `professional-fees/` | |
| EQT-070 | Check and integrate the professional-fees research | 1 | EQT-069 | integration agent | done | All 25 proposed prices traced to their sources; checked changes applied with real IDs; registers merged; summaries updated; validator 0 errors, one justified new W013; build clean | Five proposed sources not needed by any record left in the dossier; dossier-only "$25 a day" sources not rechecked | none (integration check, not an independent review) | registry records (SEC, MED, OCC), registers, `historical-economics.md` §2.11.6 and §2.13, summaries, `reviews/EQT-070-integration.md` | |

## Research batch (EQB-008)

Owner request, 2026-12-06: "Can you handle all of those? Also extend out to luxury items of the time too." Research agents write proposals in their own directories; one integration pass applies them.

| ID | Topic | Pri | Depends | Agent | Status | Completion criteria | Evidence gaps | Review | Files | Commit |
|---|---|---|---|---|---|---|---|---|---|---|
| EQT-080 | Fee and cost gaps: Chicago medical fee bill, later bar schedule, Legal Aid, detective-agency client charges, bail bond premiums, public defender start date | 1 | EQT-070 | research agent | done | Dossier, sources, proposals, register candidates and profile links in `professional-fees/eqb008/`; integrated in EQT-086 | No Chicago fee bill or dental fee; no 1927 bondsman's charge (1915-16 only); assigned-counsel fee clause undated; Chicago agency charge to a private client | checked in EQT-086 | `professional-fees/eqb008/` | |
| EQT-081 | Verify the OCR-only V.L.&A. prices against page images; answer or narrow the priority-1 questions | 1 | — | verification agent | done | 82 V.L.&A. prices checked from page images (9 corrected in EQT-086); priority-1 questions worked; UQ-002, UQ-088, UQ-148 answered or answered in substance | 1925 act's date in force (1 or 3 July); peace-officer exemption for blackjacks not read; the printed 1922 code still unseen | checked in EQT-086 | `verification-eqb008/` | |
| EQT-082 | Profile gaps (CP-003, -011, -014, -018) and four new profiles: clergy, shopkeeper, clerk, child | 2 | — | research agent | done | Three of the four unlinked possessions registered and linked; CP-025 to CP-028 added in EQT-086 | Priest's and druggist's incomes; Illinois pharmacist registration; school textbooks and children's admissions; CP-014's hired man stays unregistered (a person) | checked in EQT-086 | `character-profiles/eqb008/` | |
| EQT-083 | Thin areas: firefighting, automats and cafeterias, taxicabs, switchboards, mourning and funerals, armoured cars | 2 | — | research agent | done | Records, prices and register candidates for all six thin areas; integrated in EQT-086 | Any automat open in 1927; last horse-drawn fire run; taxi drivers' pay; Brink's charges and fleet; Checker rates | checked in EQT-086 | `thin-areas-eqb008/` | |
| EQT-084 | Luxury personal goods: jewellery, furs, couture, silver, china, perfume, luggage, smoking goods | 2 | — | research agent | done | Luxury personal goods priced with labour time; tax and tariff position; integrated in EQT-086 (25 *Tribune* identifiers corrected first) | Several *Tribune* prices OCR only; Chicago jewellers' and furriers' trade records | checked in EQT-086 | `luxury-goods/personal/` | |
| EQT-085 | Luxury lifestyle: luxury cars, boats, first-class travel, luxury homes and fittings, hotels, clubs, servants | 2 | — | research agent | done | Luxury lifestyle priced; 1927 Illinois income distribution; integrated in EQT-086 ($18,760 corrected to $18,700) | Duesenberg and Rolls-Royce Chicago prices; club dues; hotel rates by grade | checked in EQT-086 | `luxury-goods/lifestyle/` | |
| EQT-086 | Integrate EQB-008 proposals with real IDs; merge registers; link profiles; rebuild | 1 | EQT-080–085 | integration agent | done | Sources spot-checked; real IDs; one source merge; registers merged (ANA-110–114, MIS-177–189, UQ-262–286); CP-025–028 and profile links; 1933 detective date everywhere; validator 0 errors, no new warnings; build and build --check clean; owner flags recorded, owner documents unchanged | Owner flags listed in the review | none (integration check, not an independent review) | registry, registers, `reviews/EQT-086-integration.md` | |
| EQT-087 | Systematic record-level review, workstream by workstream; fixes | 2 | EQT-086 | independent reviewers | done | All 979 equipment records reviewed in three groups (A, B, C) with per-record status tables; 56 should-fix findings, 29 notes, no blockers | Page-image checks the reviewers could not make (R5-B-26); repository passes cited beside primary evidence (R5-B-29) | resolved in EQT-088 | `reviews/EQT-087-A-review.md`, `-B-review.md`, `-C-review.md` | |
| EQT-088 | Resolve the EQT-087 findings; carry the owner's 2026-12-06 rulings into records and registers; set `reviewStatus` | 1 | EQT-087 | integration agent | done | Every should-fix finding checked against its source and fixed, not applied with a reason, or left open; owner rulings applied (occult records, knife and blackjack records, UQ-001, UQ-148, MIS-178, executive summary §7); `reviewStatus` set on all 980 records (946 reviewed, 33 reviewed-with-findings, 1 unreviewed); validator 0 errors, 39 warnings (unchanged set); build and `build --check` clean | AV-CLO-0005 (December Berrien County Record issues unreachable); PR-TRN-0029 page; EQ-DOM-0073 and -0076 page images; R5-B-29 repository citations; R5-C-22 duplicate sources | Resolution sections in the three EQT-087 reports | registry, registers, `executive-summary.md`, `research-status.md`, `equipment-relationships/README.md`, `municipal-code-1922/README.md`, `game-design-implications/README.md` | |

## Open-questions batch (EQB-009)

Triage of the unresolved-questions register (EQT-090), six research packages that worked the 240 questions reachable from the container (EQT-091 to EQT-096), and one integration pass (EQT-097). These IDs collide with the five legacy rows under "Carried over from earlier plans" below, which already use EQT-090 to EQT-094 for other topics. The legacy rows are not renumbered here; the coordinator should give them new IDs. In this section the IDs mean the EQB-009 tasks.

| ID | Topic | Pri | Depends | Agent | Status | Completion criteria | Evidence gaps | Review | Files | Commit |
|---|---|---|---|---|---|---|---|---|---|---|
| EQT-090 | Triage all 286 unresolved questions into research routes (R1 online, R2 owner-fetchable, R3 paper, R4a accept, R4b default) | 1 | EQT-088 | coordinator's research agent | done | Every non-answered question routed with a next step; R1 work plan in six packages; library requests; R4b defaults for the owner | www2.census.gov later found to reject the container (EQT-096), though the triage probe had returned 200 | owner defaults for UQ-151 and UQ-193 recorded 2026-12-06 | `open-questions-triage/README.md`, `r1-work-plan.md`, `library-requests.md`, `owner-decisions-needed.md` | 5229d66 |
| EQT-091 | Package A: Tribune 1927 advertisements (prices, services, retail) | 1 | EQT-090 | research agent | done | All 40 package questions worked with a verdict; proposals and register candidates in `answers/A/`; integrated in EQT-097 | Loop lunchroom and servant figures mostly OCR; spectacles, Hertz and GE answered | spot-checked in EQT-097 (4 checks, none failed) | `open-questions-triage/answers/A/` | 60df5fa |
| EQT-092 | Package B: Tribune and Defender news (police, race and access, vests) | 1 | EQT-090 | research agent | done | All 42 package questions worked; proposals and register candidates in `answers/B/`; integrated in EQT-097 | Revolver payer and model (UQ-004); police annual reports (REQ-CPD) | spot-checked in EQT-097 (4 checks, none failed) | `open-questions-triage/answers/B/` | 60df5fa |
| EQT-093 | Package C: law, case law and official statistics | 1 | EQT-090 | research agent | done | All 33 package questions worked; proposals and register candidates in `answers/C/`; integrated in EQT-097 | First Illinois machine-gun statute (1928-33); Cahill 1927 (REQ-HATHI-IL) | spot-checked in EQT-097 (4 checks, none failed) | `open-questions-triage/answers/C/` | 516679f |
| EQT-094 | Package D: trade and professional journals | 1 | EQT-090 | research agent | done | All 44 package questions worked; proposals and register candidates in `answers/D/`; integrated in EQT-097 | 29 questions still open; household electricity count (REQ-EDISON) | spot-checked in EQT-097 (3 checks, none failed) | `open-questions-triage/answers/D/` | 86ae6a5 |
| EQT-095 | Package E: catalogues, trade serials and occult dealers | 2 | EQT-090 | research agent | done | All 36 package questions worked; proposals and register candidates in `answers/E/`; integrated in EQT-097 | Many prices OCR-only (entered `weakly-inferred`); Loop Vitaphone houses | spot-checked in EQT-097 (3 checks, none failed) | `open-questions-triage/answers/E/` | 516679f |
| EQT-096 | Package F: statistics, surveys and almanacs | 1 | EQT-090 | research agent | done | All 45 package questions worked; proposals and register candidates in `answers/F/`; integrated in EQT-097 | 1930 occupation tables (REQ-CENSUS-1930-OCC); Black women's wages | spot-checked in EQT-097 (4 checks, none failed) | `open-questions-triage/answers/F/` | bfa0ee7 |
| EQT-097 | Integrate EQB-009: spot-check, real IDs, registry, registers, library requests, summaries | 1 | EQT-091–096 | integration agent | done | At least 3 spot checks per package (none failed); 3 records, 112 sources, 101 prices, 19 availability observations and 5 relationships added; 70 records and sources changed; 240 R1 statuses and update lines; 12 R4a lines; ANA-115–116, MIS-190–200; validator 0 errors, 40 warnings (one justified new W013); build clean | 29 OCR-only prices await page-image checks; 30 records `unreviewed` | checked against sources in integration; no independent review | `reviews/EQT-097-integration.md`, registry, registers, `open-questions-triage/library-requests.md` | |

## Carried over from earlier plans

| ID | Topic | Pri | Origin | Status |
|---|---|---|---|---|
| EQT-090 | Railway baggage allowances and excess fees | 2 | pass 12, luggage plan | queued (with EQT-023) |
| EQT-091 | Chicago 1927 city directories for retail addresses | 2 | passes 12–14 index | queued |
| EQT-092 | 1927 Sears catalog luggage and clothing pages (page images) | 1 | pass 12 | queued (with EQT-010, EQT-023) |
| EQT-093 | Hartmann, Belber and Schmit corporate verification | 3 | pass 12 | queued |
| EQT-094 | Jewelry, watches, cosmetics, pens, footwear, grooming | 1 | passes 12–14 index | in-progress (EQT-010, EQT-012) |
