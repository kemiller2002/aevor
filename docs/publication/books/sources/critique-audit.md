# Adversarial audit of the Aevor book outlines

Audited 2026-12-19. Read-only; nothing under `/home/user/aevor-wt/books` was changed.

Files audited (read in full): `docs/publication/books/player-book-outline.md`, `gm-book-outline.md`, `what-we-need.md`, `README.md`.

Ground truth used: the `books` worktree (branch `publication/book-outlines`, from main at c3c4c16), the `warehouse` worktree (`playtest/g1-warehouse-adoption-fixes` at 68e9c82, W1.1), the `website` worktree (`website/visitor-to-play-wave-a` at 0e953a2), and the GitHub remote read through `gh api` (no fetch).

Paths below are relative to the `books` worktree unless they start with `warehouse/` or `website/`.

Severity: **MUST FIX** = wrong, or will mislead the owner. **SHOULD FIX** = incomplete or overstated. **CONSIDER** = judgement call.

---

## 0. The ten findings that matter most

| # | Finding | Severity | Section |
|---|---|---|---|
| 1 | The rules the outlines call "W1.1 PROPOSED" are no longer what the linked branch holds. The remote branch `playtest/g1-warehouse-8e32c87` is now at efb6ed1, "W1.2a TRIAL", with rule changes | MUST FIX | A1 |
| 2 | Player ch. 20.2 prints ten procedure entries as HAVE. They name "a different reality" and "planar disturbance", and P07 is the mechanism of a GM-book case. The catalogue itself says to give players only the entries their characters obtain | MUST FIX | C4 |
| 3 | Size is unsupported. Part estimates overrun both books' totals, word density contradicts the page comparables, and 510 pages matches no owner decision. It is 3.2 times the page count the economics model assumes | MUST FIX | G |
| 4 | Four gaps are not gaps: a blank character sheet exists (`website/sheet.fsx`), 20 uncanny adversary profiles exist, the real-versus-invented naming rule is an owner decision, and "magic in a hurry" has existing text | MUST FIX | F1 |
| 5 | No audience is stated. The repository has three conflicting ones: experienced RPG players (owner, 2026-12-13), newcomers including teenagers, and 18-or-older for test play | MUST FIX | F4 |
| 6 | The pregenerated characters a player reads in Part Two are not the ones used in the opening case. The Warehouse role sheets, which are player-facing, sit only in the GM's Book | MUST FIX | E1 |
| 7 | The owner-requested player-facing exploration chapter (WEB-CCP-008 to 016) and planar travel (PT-043) have no home, and they collide with D-07 | MUST FIX | D |
| 8 | `docs/website/campaign-continuity-exploration-and-publishing-requirements.md` already specifies much of what is marked "none": case worksheet, session recap, ledger fields, group worksheet, death and succession, page families, toolchain. It is cited once | SHOULD FIX | B |
| 9 | "HAVE" is overstated. Many HAVE rows rest on 120 to 500 word design notes written for designers, and one (Player 1.2) contains "planar" and "ancient being" | SHOULD FIX | A2 |
| 10 | "No rule repeated" is not true of the outlines: at least 20 topics appear in both books, and GM ch. 6 uses a worked example that contradicts its own first two sections | SHOULD FIX | E3, A3 |

---

## A. Claim verification

### A1. Version and link findings

**A1.1 MUST FIX. The linked rules have moved past "W1.1 PROPOSED".**
- `README.md` line 34: "The current rules are the Warehouse packet, marked W1.1 PROPOSED". Line 39: W1 and W1.1 links "point to the `playtest/g1-warehouse-8e32c87` branch".
- The local remote-tracking ref for that branch is stale (57b9958, plain W1, no start sheet).
- `gh api` shows the remote head is efb6ed1 (2026-12-19 14:11 UTC), after PR #57 merged the adoption fixes. Its `design/playtest/candidate/README.md` opens "# The Warehouse That Remembered • W1.2a TRIAL".
- W1.2a rule text differs from the W1.1 worktree I was given. Differences that touch outline rows:
  - Player page gains "Working together" (one lead; only one reduction applies; "Countering costs only Resolve, even after acting"). Affects Player 2.7 and 7.3.
  - GM page gains "Running the table": "No retry until something changes"; "A miss gives no partial success unless the player agreed to a specific cost beforehand"; split groups resolved in exchange order. Affects R-04, GM 3.5, and split-party play.
  - "Whistling costs one action" settles the question W1.1 left open as X22.
  - A World reward now applies "even [to] a certain one".
- Every status that says "W1.1 PROPOSED", every "proposed ruling awaits review", and R-03, R-04, R-09 and R-11 in `what-we-need.md` need rechecking against W1.2a.

**A1.2 CONSIDER. `README.md` line 10 lists `challenge-and-revision.md`.** The file does not exist in the directory. It may be pending.

**A1.3 OK.** Every repository-root link in all four files resolves (checked by script). The six GitHub links resolve on the remote, including `handoff/adoption-cross-reference.md` (it exists there now; it does not exist at the local stale ref).

### A2. Status inflation: what "HAVE" rests on

`README.md` defines HAVE as "Prose exists that can be used nearly as it is". Measured word counts of the sources behind HAVE rows:

| Row | Source and size | Verdict |
|---|---|---|
| Player 1.2 "HAVE (best prose in the repository)" | `design/human-history.md` 496 words; `design/setting/tone-and-human-agency.md` 125 words | **SHOULD FIX.** Good prose, but it says "learn to coexist with a feared creature or discover something an ancient being did not know", "planar conditions", "metaphysical persistence of history". It cannot be used nearly as is under device 8. Half the tone note is headed "Exploratory design guidance (not canon)" |
| Player 1.4 HAVE | `design/declarative-roleplaying.md` 339 words | **SHOULD FIX.** A bullet contract for designers ("Accept intent alone, intent with constraints, or an explicit method"). REWRITE |
| Player 1.5 HAVE | `design/campaign-first-play.md` 195 words; campaigns page 949 | Page prose is usable; the note is not. Fair as "HAVE (adapt)" |
| Player 1.6 "HAVE (adapt)" | `design/foundational-design-principle.md` 118 words | Partial. That file says nothing about levels, hit points or slots. The character-sheet page does ("No hit point track", "No levels, and nothing gated", "No equipment inventory") |
| Player 8.5 HAVE | `design/mechanics/cards/section-boundary-trading.md` 141 words | Decision is real. The one-for-one detail is "Prototype recommendation, not approved detail" |
| GM 6.1 "HAVE (adapt; experimental)" | `gm-evidence-and-hypothesis-toolkit-0.1.md` 521 words; `epistemic-uncertainty-and-discovery.md` 581 | **SHOULD FIX.** Telegraphic notes. REWRITE |
| GM 14.3 "HAVE (provisional)" | `magic-chapter-gm-companion-0.1.md` 773 words | **SHOULD FIX.** Telegraphic ("Procedure \| demonstrated scope \| actual dependencies \| ..."). REWRITE |
| GM 14.4 "HAVE (10 entries)" | `playable-procedure-catalogue-gm-0.1.md` 880 words | **SHOULD FIX.** Not ten entries. It is a "Fixture dependency matrix" plus four encounter fixtures. REWRITE |
| GM 25 "The case: HAVE" | `warehouse/.../guide.txt`, four GM pages, 2,842 words in the whole guide | **SHOULD FIX.** Packet shorthand. The row promises "the truth, the people, the four areas, what each role is placed to notice, the cards that matter". REWRITE, and now from W1.2a |
| GM 27 Bell "REWRITE" | `design/playtest/the-bell-beneath-the-city.md` 650 words, 2d6 | **SHOULD FIX.** A 650-word structure cannot be rewritten into a case. WRITE |
| GM 27 Unsuccessful Experiment "REWRITE" | 7,006 words, but about 1,490 before the embedded test harness and JSON begin | Prose is about a fifth of the file |
| GM 22.1 "HAVE (close to final)" | `executive-summary.md` section 3, "Twelve findings that matter most" | Fair |
| Player 19 HAVE | `magic-player-chapter-0.1.md` 3,130 words | Fair. It is the only chapter-shaped draft |
| Player 11.1 "HAVE (close to final)" | `design/equipment-and-possessions.md` section 1 | Fair |

Website pages total about 10,200 words (`website/pages/**/content.html`, measured). Those plus the magic chapter and "An Open Door" are the reader-ready prose in the repository: roughly 14,000 words against a stated 165,000 to 190,000.

**SHOULD FIX.** `what-we-need.md` says "About a third of both books can be drafted now". That is a count of chapters marked "yes" (10 of 22 and 11 of 27), not of words or pages. Say so, or the owner will read it as a third of the manuscript.

### A3. Rows where the cited document does not say what the row says

| Row | Claim | What the file shows | Severity |
|---|---|---|---|
| GM 6.2 "Three ways to every conclusion. Redundant evidence" from `evidence-map.md`, "a complete worked example" | Redundancy | The map has two routes and needs both: "Route A alone ... Route B alone ... Both routes" (section 7), and WEB-ENG-12 says "Require both evidence paths for the intended deduction". The newspaper is "a third, optional entry point ... It cannot produce the intended deduction alone" (section 11). It models the opposite of redundancy | MUST FIX |
| GM 6.1 "Fix the truth before play" with Thane Street as the chapter's filled form | Truth fixed | `evidence-map.md` line 5: "No cause is authored." The example has no GM truth | MUST FIX |
| GM 6 form "Evidence map, blank and filled (Thane Street)"; opener "the operator's ledger entry that the newspaper never saw" | Usable as a published example | The living-newspaper `README.md` marks the map "**Editors only. Not for publication**". It is the solution to the unbuilt website Archives case (WEB-ENG-11 to 13). Printing it spends that case | SHOULD FIX |
| GM front matter: follow-up-01 as the document where "the players' certainty ends" | A GM-side document | It is a public newspaper item and the Archives case's optional hint. Nothing in it is sealed | SHOULD FIX |
| GM 18 "About 20 people and 14 animals" from "35 profiles" | 34 ordinary profiles | `adversary-example-library.md` by section: 8 ordinary humans and institutions, 7 animals and enhanced creatures, 8 altered humans, extraplanar beings and aberrations, 6 undead, ghosts and echoes, 6 artifacts and constructs. Fifteen are ordinary; twenty are uncanny | MUST FIX |
| GM 19 "No entry has a profile (G-11)" | None | The same library holds 20 provisional uncanny profiles (CR-016 Bound protector, CR-024 Funeral laborers, and so on). Chapter 19 does not cite it | MUST FIX |
| GM 13.1 "Four layers: what people say; what practitioners have documented; what is true; what nobody knows" | From `supernatural-ecology.md` | Layer 3 there is "GM knowledge: actual behavior, operating conditions and mechanics needed for play". Layer 4 is "Internal cosmology: author-facing consistency rules, established explanations and deliberately unresolved mysteries". The repository keeps layer 4 from GMs. GM chapters 15 and 16 print it. That needs an owner decision the register does not list | SHOULD FIX |
| Player 19 "Magic in a hurry ... none" and R-19 "Nothing" | No source | `magic-chapter-gm-companion-0.1.md`, "Timing, conflict and interruption": "State whether the declared method requires sustained support or setup and what an opponent can actually interrupt ... Do not give an extra automatic action to magic". Player chapter section 8, "Time, consequences and opposing magic" | MUST FIX |
| Player 19.1 to 19.9 "the existing nine-section chapter" | Nine topics listed | The chapter is an unnumbered opening plus sections 1 to 9. Section 9 is "A procedure entry you can use" (Narrow Signal, ANS-1), which the row omits | CONSIDER |
| Player 6.1 "Blank sheet does not exist (P-04)"; back matter "Blank character sheet: none" | No sheet | `website/sheet.fsx` (192 lines), "design specimen S1", renders a blank record and a filled harbour pilot on the character-sheet page. `docs/website/character-sheet-design-requirements.md` gives Letter and A4 geometry. It is a specimen, not a playable sheet (WEB-CS-026), but it is not "none" | MUST FIX |
| GM 2.2 "HAVE (adapt)" citing `test-1/messages.md` | A GM's invitation to players | That file is "Messages for the recruiter": a research invitation to game masters, with "This is for people 18 or older". The player invitation is in `website/website/start.fsx` line 36 | SHOULD FIX |
| GM 1.2 principle "A loss stays a loss" (also 16.2) | Sourced to four design files | Not found in any of them. `human-history.md` says "Failure is consequential, but it need not be final" and "Victories are real". The sourced principle is that victories stay | SHOULD FIX |
| Player 15.3 "owner-approved names" | General | `docs/art/in-world-names.md` is titled "In-world names for artwork". Approval is for art lettering | CONSIDER |
| GM 17.2 "The six-field profile" | One format | Two exist. Six fields are in `supernatural-ecology-rules.md` section 12. `adversary-construction.md` has a ten-bullet "Compact GM profile template". R-26 should name both | CONSIDER |
| E-02 Isaiah Brooks 38 against 25 | Open conflict | `recurring-character-bible.md` line 53: "Decided 2026-12-03 ... 38 ... He supersedes the age 25 in the website sample concepts for art purposes." Decided for art; open only for biography | SHOULD FIX |
| E-03 dockworker against warehouse worker, "website `visitor-to-play` branch" | Website only | The packet is also split: `characters.html` role 1 says "A dockworker has vanished"; the guide says "the worker, Tomas" | CONSIDER |
| Player 5.3 and R-07 "Build the list from the 28 occupational profiles" | Sound base | `executive-summary.md` section 9.3: "25 of 28 are `weakly-inferred`"; risk "profiles read as canon or as character sheets (they are neither)" | SHOULD FIX |

### A4. Rows sampled and found accurate

Checked against the file and correct as stated (48 rows):

- **Player front matter and Part One.** Headline "Dead Bell 'Plays a Tune' at Thane St. Depot" (`issue-01.md` line 53) and its "not canon" status. Tunnel line (`website/pages/adventures/content.html` line 66). 2.1 "wording predates d20" (line 23 names 2d6). 2.2, 2.3, 2.5, 2.6, 2.7 against the W1.1 guide. "The pump house, in four decisions" and "The switch room" headings. "Packet README has a dice log, not dialogue".
- **Player Parts Two and Three.** Eleanor Voss's line (`characters.fsx` line 48). Six unnamed roles in `characters.html` (Investigator, Mechanic, Protector, Occult researcher, Negotiator, River rescue hand). 5.1 "Not adopted mechanics". 5.4 proposed. 5.6 "no final cost". 5.8 2d6. 6.2. 6.3 (section 2, OD-GDI-03). 7.3 "not an approved rule". 8.6 (36 Agency, 24 World in `cards.json`). 9.3 approved direction. 11.1 four questions.
- **Player Parts Four to Six.** 12.4 (H-01 in `history-vs-fiction.md`). 14.3 seven findings P1 to P7. 14.4 thin (370 words). 15.4 (219 `periodTerminology` fields). 17.4 (20 rows, O01 "Paired message tablets"). 18 (owner accepted 2026-12-17). Quick reference has six steps. Needle and Ashmere quotations. 21.4 (50 candidates). 21.5 surveyor. Chapter 22 closing line.
- **GM.** "People built this." 1.5 "targeted review". 2.1 "none has been observed". 2.6 synthetic walkthroughs. 3.6 (R01 to R16; `cases-100.json` exists). 4.1 and 4.3. 5.2 seven lenses BI-01 to BI-07. 6.3 seven explanations M1 to M7. 6.4. 6.5 five steps. 7.3 approved direction and template. 9.1 two models. 9.3 eight premises. 12.1 eight record kinds. 14.8 forty. 14.9 one hundred. 16 opener. 16.1 nine items. 16.5 "owner-favored". 16.6 eight. 16.7 exploratory. 17.1 ten steps. 20.1 thirty instruments. 21.2 twelve institutions, "name-collision ... review outstanding". 22.2 (116 and 200). 22.5 section 14. 24 plan only. 26.2 accepted premise. Room That Never Burned has three hidden truths.
- **`what-we-need.md`.** R-01 scales. R-04 five-step ladder (PT-004). R-08 (15 classes, 8 traits). H-05 (1,163 price observations). E-06 (`README.md` still says "The Black Accord" and a 30-card prototype).

---

## B. Existing material the outlines did not use

### B1. `docs/website/campaign-continuity-exploration-and-publishing-requirements.md` (3,715 words, 64 requirements, owner-requested 2026-12-13)

Cited once, for GM 12.3. It bears on at least twelve rows marked "none" or WRITE. **SHOULD FIX.**

| Outline row or gap | What the document already specifies |
|---|---|
| Player 9.5, P-05 ("none beyond a requirement") | WEB-CCP-001 to 007: injury and mortality stakes, retirement, succession, what transfers and what does not, an optional closure record, a handoff test |
| No home (see D) | WEB-CCP-008 to 016: a **player-facing exploration chapter** on unfamiliar planes and environments, an expedition field record, three expedition pitches |
| Player 5.4, 5.5; no group section | WEB-CCP-017 to 023: motivations, personal and shared objectives, relationship notes, a **group concept worksheet** with "campaign expectations and optional boundaries", spotlight |
| GM 12.5 ("none") | WEB-CCP-024: campaign setup example |
| R-24 | WEB-CCP-025: distinguish campaign, adventure, narrative section, session, encounter or exchange |
| G-05 ("no template exists") | WEB-CCP-026: adventure-prep worksheet fields |
| No form in the outline | WEB-CCP-027: session recap and section debrief fields |
| G-07 | WEB-CCP-028 and 029: ledger fields and its relation to sheet, table state and GM truth |
| GM 9.2 | WEB-CCP-030: preparing for differently experienced parties without rescaling |
| No home | WEB-CCP-031: handing a campaign to another GM |
| "How this book is built to be read" | WEB-CCP-032 to 040: publication design system; eleven page families (including "in-world document" and "GM-only section"); a semantic vocabulary for rule, example, optional rule, historical note, fictional artifact and GM material; "No fixed page count promised"; glossary, index, bookmarks; F# source with Forma and Folio |
| Device 3 (documents as chapter openers) | WEB-CCP-053: "Avoid forged-looking official material presented as genuine historical evidence". The openers include a prescription form, a hospital admission card and a coroner's note |
| P-01, P-02 | WEB-CCP-055 to 063: one integrated worked example on one rules snapshot, a coverage matrix, a second replay, an example manifest |

### B2. Other requirement documents

| Path | What it adds | For |
|---|---|---|
| `docs/website/experienced-player-system-depth-and-materials-requirements.md` WEB-DEPTH-002, 003 | Three contrasting physicians as creation examples; biography-to-sheet mapping | Player 5.7 ("none") |
| same, WEB-DEPTH-007, 008 | Spend-or-keep comparison; a Resolve ledger with a conservation check | Player 7.4 |
| same, WEB-DEPTH-019 | A magical procedure and research record form | Player 10.2, 20.1. No such form is in the outline |
| same, WEB-DEPTH-031; `gm-experience-requirements.md` WEB-GM-012 | GM quick reference, encounter worksheet, NPC profile, evidence worksheet, section debrief | GM forms. The outline has none of the first three or the last |
| `docs/website/combat-experience-requirements.md` | A three-exchange Warehouse transcript with numbers (scripted, prototype, 5 Resolve) | P-02, Player 9. Uses the Warehouse, so it conflicts with P-01 |
| `docs/website/investigation-experience-requirements.md` WEB-INV-002, 003, 007, 013 | Clues without mandatory rolls; observation, testimony, inference, hypothesis, fact; GM evidence graph | R-14. Cited in Player 10.1, not in GM 6 |
| `docs/website/advancement-experience-requirements.md` | A Resolve budget fixture (start 5, award 3, investment 4, all hypothetical); an Eleanor Voss history that begins "warehouse investigation yields planar observations" | Player 21. The Voss history ties her to the Warehouse and leaks, so it bears on D-01 |
| `docs/website/starter-adventure-requirements.md` WEB-START-004, 012 | "content notes, safety options"; GM-only solution, evidence graph | P-06, GM 25. Also says "five complete pregenerated role sheets" against the packet's six |
| `docs/website/how-to-play-requirements.md` | Audience line; WEB-PLAY-013 optional "coming from D&D" guide | Audience (F4); Player 1.6 |
| `docs/website/visitor-to-play-requirements.md` WEB-ENG-05, 06 | Six concepts (investigation, medicine, bootlegging, archaeology, stage magic, railway engineering), 12 or more first-person pitches. "Keep recurring protagonists, example concepts and Warehouse trial roles distinct" | Player 4, 5.7, D-01 |
| same, WEB-ENG-02 to 04; `website/website/start.fsx` | The Isabel open-door scene as a branching narrated sample with ten paths | Player 3, 18. The README mentions the sample scene; neither outline uses it |
| same, WEB-ENG-14 | "How far will you go?": five scales "from Chicago to international expeditions, extraordinary discoveries, other realities and ancient intelligences" | GM 12.4 (WRITE, G-08). A public page requirement that contradicts D-07 |
| `docs/website/game-chapter-design-and-campaign-possibilities-requirements.md` sections 3 to 6 | Equipment and access, social encounters and reputation, cooperation and specialisation, campaign possibilities | Player 10.3, 11, R-15. Not cited |
| `docs/website/character-sheet-design-requirements.md`; `website/sheet.fsx` | Sheet geometry and a rendered blank | P-04 |

### B3. Playtest requirement files

| Path | What it adds | For |
|---|---|---|
| `design/playtest/requirements/gm-experience-profiles.md` GX-013 | "Provide pause/skip, boundaries and accessibility guidance ...; avoid assigning sole responsibility for all group dynamics to GM" | P-06 |
| `failure-scenario-library.md` FS-060, FS-061 | "Pause and consult table agreement; do not force roll or fictional punishment for declining" | P-06, G-03 |
| same, FS-069 | "Player unavailable next session ... no unsupported transfer of knowledge, assets or agency" | G-04 ("none") |
| same, FS-009 | "Misinterpret accurate clue ... allow choices based on mistaken belief and later correction" | G-02 ("none") |
| `adventure-verification.md` PT-052.03 | "content boundaries, pause/skip options and participation expectations" | P-06 |
| `adversary-example-library.md` | 20 uncanny profiles | G-11, GM 19 |
| `core-mechanics.md` PT-007.06 | Split party and parallel action | No home |
| `design/playtest/playtest-readiness-register.md` | PT-001 to PT-068. Not cited by either outline or by `what-we-need.md` | Whole register |

`what-we-need.md` P-06 says "nothing exists in either repository" and Player 16.3 says "No safety guidance exists anywhere". No prose exists; six requirement lines do. **SHOULD FIX** the wording and cite them.

### B4. Design and research never cited

| Path | What it adds |
|---|---|
| `design/equipment-and-possessions.md` section 8 | Owner ruling 2026-12-06: "No Golden Dawn successor temple existed in 1927 Chicago. Real organised occultism there is AMORC, Theosophy, Spiritualist churches and mail-order dealers; any other order is invented." Answers much of G-13. GM 21.4 does not cite it |
| same, section 5 | "Concealed body armour ... has no armour value. The combat chapter settles details." "Weapon kind constrains effects only as 0.1 says." Bears on R-13. No protection section exists in Player 9 |
| same, sections 4 and 6 | Assumed kit and *Prepared Focus*; clothing as social access. Not in Player 11 |
| `research/history/equipment-1927/executive-summary.md` section 9 | An evaluation of five products: equipment sourcebook, prices and wages reference, possession kits, art packs, GM anachronism guide. It notes the last "may fit the free starter package's GM reference ... better than a paid product". Bears on D-15 and H-05 |
| `research/history/equipment-1927/historical-prices/README.md` | How to read a 1927 price: cash, credit, mail order, secondhand. For Player 13.2 and 11.4 |
| `research/history/equipment-1927/protective-equipment/`, `survival-and-expedition/`, `clothing/`, `personal-possessions/`, `occupational-equipment/`, `domestic-and-institutional/`, `luxury-goods/` | Seven dossiers with zero citations |
| `research/history/equipment-1927/supernatural-proposals/README.md` | Five proposals, with owner decisions of 2026-12-05. For Player 20.3 and GM 20 |
| `research/history/equipment-1927/domestic-and-institutional/README.md` line 86; `race-and-access/README.md` line 160; `historical-economics.md` lines 323 and 521 | Cabarets padlocked in October 1927 (Moulin Rouge, Friars Inn); the Black musicians' Local 208; theatre musicians' wage scales. H-08 says "Nothing". That is wrong for Isaiah Brooks's trade, which is the stated reason for the section |
| `research/history/great-lakes-1927/research-pass-09` to `-11`, `-12`, `-15` to `-24` | Automobiles, motoring, luggage, industrial chronology, dairy, public health, vital statistics, Calumet civic networks. GM 23 cites only passes 02 to 04 for "the dairy country". Pass 15 is a dated chronology, useful for H-04 |
| `research/mechanics/character-creation/` (10 files), `design/mechanics/experiments/` (10 files) | Simulation evidence for R-05, R-06, R-21. Mostly 2d6-era; cite as such |
| `design/playtest/aevor-0.1.md` | The frozen 2d6 ruleset, the only complete ruleset. Never cited, though R-13 leans on it |
| `design/cosmology/supernatural-ecology.md`, "Provisional publication targets" | "Total 185 ... Targets are not commitments." The outline's bestiary is about 60 entries and does not mention the target |
| `docs/coordination/master/reviews/open-decisions.md` F-1 to F-11 | The repository's own owner-decision list. D-09 is F-4, D-10 is F-3, D-11 is F-7 to F-9. `what-we-need.md` does not cross-reference it and omits F-5 (arc shape) and F-2 |
| `docs/coordination/master/reviews/publishing-readiness-audit.md` rows 2 to 6 | Term sheet, example register, style sheet v0, PDF accessibility checklist, print spec sheet. Only the term sheet reached the register |

---

## C. Spoiler audit of the Player's Book

The repository's disclosure statements used here:
- `playable-procedure-catalogue-player-0.1.md` line 2: "Give players only the references their characters obtain"; "not ... established public knowledge in 1927, or character creation entitlements".
- `magic-chapter-gm-companion-0.1.md`: "Do not reveal hidden state merely because a player rolls well"; "Use the ANS-1 sealed reference separately."
- WEB-DEPTH-018: "Do not expose hidden cosmological truths".
- `supernatural-ecology.md` knowledge layers.
- Warehouse guide page 4: "Only the GM knows that the loading door overlays a second version of the floor."
- `cosmology-decision-register.md` itself contains no player-against-GM disclosure rule. I searched it for "disclos" and found none. It is a governing-direction register; its items 2 to 7 are what must stay out.

| # | Where | What leaks | Severity |
|---|---|---|---|
| C1 | Front matter: bell item as the opening document | The item is safe in itself: it "carries F10, F11 ... Does not carry anything about wireless, the log, the ticket" (`evidence-map.md` section 11). Two risks. First, its motif is a whistle and a repeated pattern, and the Warehouse's key clue is "A witness heard Tomas answer a whistle twice"; the newspaper README's first continuity question warns the two "may read as connected". Second, the GM's Book then prints the map (see A3), so anyone with both books has the Archives case solved | SHOULD FIX |
| C2 | 1.2, source used "nearly as it is" | `human-history.md`: "ancient being", "planar conditions", "close a dangerous passage" | SHOULD FIX |
| C3 | Chapter 4 dossiers | `characters.fsx` line 75: Jack Mercer's public dossier says "one such absence is waiting for whoever takes it up" and links to the Warehouse page. Reusing it ties a named character to the opening case, against the D-01 recommendation and WEB-ENG-05. It does not reveal the solution | SHOULD FIX |
| C4 | 20.2 "the entries a starting character may hold ... HAVE (10)" | P07 Impossible Reflection: "Shows light from a corresponding room in a different reality". P04: "a detectable surviving planar disturbance". P08 Adjacent Door: "traversable adjacency between two specifically paired locations". P07 is hidden truth variant of GM ch. 27 "The Room That Never Burned" (recovered glass, tone, "Ten uninterrupted minutes ... expands link to sound"). All three sit close to the Warehouse secret. The row contradicts D-06's own recommendation ("No list") | MUST FIX |
| C5 | Chapter 19 as it stands | Line 104: "Some earlier fictional civilizations deliberately made useful magical properties less effective" (flagged as D-08). Line 112: "creatures that perceive aspects of reality unfamiliar to us". Line 122: "establish a relationship with an unfamiliar intelligence". D-07 forbids only names; the text already confirms nonhuman observers as fact. Decide whether D-07 means names or existence | SHOULD FIX |
| C6 | Chapter 19 sidebar "why squid ink does not work any more" | States shared resistance as author-voice fact. GM 14.5 treats resistance as sealed. `component-saturation.md` also says "The specific original magical function of squid ink is not established", so the sidebar needs invention | SHOULD FIX |
| C7 | 17.4 "Twenty things magic lost to" | `obsolete-magic-and-technological-competition.md` is "Fictional technological histories". A sidebar in a part titled "What people believe" tells the reader in the book's own voice that paired message tablets worked. It contradicts 17.1 and repeats GM 20.4 | SHOULD FIX |
| C8 | Chapter 19 opener (the needle); chapter 20 opener and 20.1 (Ashmere fragment, ANS-1 packet); chapter 19 section 9 (Narrow Signal) | All are material from "The Unsuccessful Experiment", GM ch. 27. The packet is "Spoiler-free", but it "may be used with The Unsuccessful Experiment only if the GM selects the separate ANS-1 fixture". Players will have read that case's handout in advance | SHOULD FIX |
| C9 | 5.6, from `starting-magical-access-0.1.md` | Profiles name P-codes, "Bureau conductor" and a "P04 reflector". They are fixtures from GM-side cases | CONSIDER |
| C10 | 8.2 and "What this book leaves out: the World deck's Resonance and Legacy lines" | The physical card shows all four lines on one face. `cards.json`, W01 "They Have Noticed": "Resonance: intelligence notices; Legacy: renewed interest". Players who cut, shuffle or see a card read them. The book cannot keep what the component shows | SHOULD FIX |
| C11 | P-01, "Choose one of the eight premises on the adventures page" | Two of the eight ("The Unsuccessful Experiment", "The Room That Never Burned") are GM ch. 27 cases. "Night Shift" supplies chapter 1's opening line. The register should exclude those two | SHOULD FIX |
| C12 | Chapter 18 "An Open Door" | Clean. Nothing in the story text is GM truth. The file's editorial notes ("incompatible planar constraints") must not travel with it. The story fixes an event in the life of Isabel Reyes, who is offered as a ready character in chapter 4 | CONSIDER |
| C13 | Linking the six named characters to the Warehouse | The role sheets are player-safe. The leaks are indirect: C3; the Voss history in `advancement-experience-requirements.md` ("warehouse investigation yields planar observations"); and the Warehouse roles match the bible's *earlier* cast, not the six (RC-08 Thomas Keane "industrial mechanic", RC-09 Dr. Miriam Adler "occult researcher", RC-10 "Protector"). D-01 should offer that third option. The missing worker "Tomas" also sits beside "Thomas Keane" | SHOULD FIX |

The public website pages contain none of "planar", "planes", "old ones" or "primordial" (searched all `website/pages/**/content.html`). The one "ancient" is "an ancient procedure" on the adventures page. D-07's recommendation matches current public copy.

---

## D. Completeness against the repository's own requirements

### D1. Readiness-register topics with no home in either outline

| Requirement | Topic | State in the outlines | Severity |
|---|---|---|---|
| PT-043 (P1); WEB-CCP-008 to 016 | Planar travel: crossing, navigation, return, local time. A player-facing exploration chapter | GM 15 is lore only. No procedure in either book and no exploration chapter. `transplanar-capabilities-and-navigation.md` is cited only for one creature family | MUST FIX |
| PT-007.06, PT-027.02 | Split party and parallel action | None | SHOULD FIX |
| PT-015 | Temporary absence, retirement, entry into an existing campaign, transfer of possessions | Player 9.5 covers death and the next character. GM 8.5 covers a missing player. Retirement, a newcomer joining and inheritance have no row | SHOULD FIX |
| PT-024 | Cover, restraint, disarm, nonlethal intent, reach and range | Player 9.2 and 9.6 name some. No row for restraint, nonlethal intent or cover | SHOULD FIX |
| PT-025 | Critical danger and incapacity as separate from severity; multiple wounds | Player 9.3 lists three severities only. `injury-recovery-simplicity.md`: "Critical is a separate condition" | SHOULD FIX |
| PT-027 | Vehicles and chases | Player 10.5 "Stealth and pursuit"; vehicles appear only as setting in 12.2 | SHOULD FIX |
| PT-029 | Fire, falls, drowning, exposure, fatigue | GM 5.5 only. See E | SHOULD FIX |
| PT-030 | Three to six players; encounter calibration | No row on running for three against six | SHOULD FIX |
| PT-034 | Exploration and problem solving; engineering; unanticipated methods | No player chapter. "Finding out" is investigation only | CONSIDER |
| PT-046 | Starter equipment: protection, expedition and ritual supplies | No protection or expedition section. Dossiers exist (B4) | SHOULD FIX |
| PT-019 | Deck depletion and reshuffling | Not named in Player 8 | CONSIDER |
| PT-022, PT-062 | Physical decks and setup without an app | The books list cards as tables. Nothing says how a reader gets 60 cards (F4) | MUST FIX |
| PT-067; WEB-PLAY-014; WEB-GM-013 | Aevor Virtual and online play | Not mentioned in either book | CONSIDER |
| PT-054 | Three linked sections | GM 12.5 "first three evenings" is WRITE with no source. G-06 covers only a second evening | Covered as a gap |

PT-044 (P2) defers "rare procedures, ancient beings and reality engineering". PT-057 (P2) says publication materials "do not block readable test packet". The outlines give ancient beings and cosmology about 45 pages and mark GM chapters 13 to 16 "can be drafted now: yes". That is a priority the register does not share. **CONSIDER.**

### D2. Promised by `gm-experience-requirements.md`, absent from the GM outline

- WEB-GM-003: compact encounter template with a completed Warehouse example and a conceptual map. No encounter form or map.
- WEB-GM-004 and 012: NPC sheet. GM 7.1 has "A person in five lines" but no form.
- WEB-GM-011: section debrief form. None.
- WEB-GM-012: printable quick reference. None; no GM screen or reference spread.
- WEB-GM-015: measured preparation, action and lookup times. Recorded as E-01.

### D3. Internal inconsistency on forms

GM device 5: "Every 'Building' chapter ends with a blank form and a filled one." Part Three is "Building". Chapter 9 (A situation) and chapter 11 (Sections, awards and growth) have no Form row. Chapter 17 is titled "Building anything that opposes them" and has none. **SHOULD FIX.**

### D4. Promised by `experienced-player-system-depth-and-materials-requirements.md`, no home

WEB-DEPTH-002 and 003 (life-history examples and mapping), 019 (procedure and research record), 028 (personal history and advancement record), 031 (GM material family), 033 ("a coordinated material family ... must use one compatible snapshot"). Details in B2.

---

## E. Split audit

### E1. What a player needs at the table that sits only in the GM's Book

| Item | Where | Severity |
|---|---|---|
| The six Warehouse role sheets | GM 25 "Six roles". Player Part One promises the reader "can play a pregenerated character tonight", but the pregenerated characters in Player 4 are six different people whose sheets do not exist (P-03) and who are not used in the opening case | MUST FIX |
| Hazards: fire, water, dark, falls | GM 5.5. Player 10.5 has stealth and pursuit only | SHOULD FIX |
| Time between sections: recovery, study, work, travel | GM 11.4. Player 21 has no downtime section. `structure-research.md` recommendation 1 names downtime as player-side | SHOULD FIX |
| The player handout for the opening case; a procedure and research record | GM 25; no form at all | SHOULD FIX |
| World card Resonance and Legacy lines | GM 4. Printed on the card face (C10) | SHOULD FIX |
| The closing questions ("what changed, what it cost and what they would do next") | GM 2.5. Player 7.5 gives only the award | CONSIDER |

The Player's Book list "What this book deliberately leaves out" includes "How to set a target". Player 2.3 gives the three targets, and the packet's own player page says "Use 12 for pressure, 18 for a demanding action and 25 for an exceptional one". Reword the exclusion. **CONSIDER.**

### E2. GM-side material that appears in the Player's Book

- 20.2 procedure catalogue (C4). MUST FIX.
- 17.4 and the chapter 19 sidebar (C6, C7). SHOULD FIX.
- 19 line 104 (D-08, already flagged).
- 16.2 "The content defaults". `equipment-and-possessions.md` section 8 is policy for writers and artists ("They never appear in art, props, cards or marketing"). Some lines are for players; several are for the publisher. CONSIDER.
- 5.8 "Is this fair?" is design commentary. CONSIDER.

### E3. Duplicated in both books

`README.md` says of GM rules: "None repeated". The outlines put these in both:

| Topic | Player | GM |
|---|---|---|
| Certain, uncertain, impossible / the three answers | 2.1 | 3.1, 14.3 |
| Naming the stakes | 2.2 | 3.4 |
| Exchanges | 9.1 | 5.1 |
| Opposing Resolve | 7.3 | 5.3 |
| Harm | 9.3 | 5.4 |
| Not fighting | 9.7 | 5.6 |
| Stealth and pursuit | 10.5 | 5.5 |
| Card timing "on one spread" | 8.4 | 4.5 |
| Who earns Resolve | 7.5 | 11.2 |
| Opportunities | 21.2 | 11.3 |
| What a section is | 21.1 | 11.1 |
| Investigation principles | 10.1, 10.2 | 6.1 to 6.4 |
| Reputation | 10.3 | 7.2 |
| The shared record / ledger | 6.3 | 12.2 |
| Tone (both cite `human-history.md` as HAVE) | 1.2 | 1.3 |
| Campaign-first | 1.5 | 1.4 |
| Table agreement and stopping | 16.3 | 2.3, 8.4 |
| Police | 14.2 | 22.3 |
| Medicine | 9.4 | 22.4 |
| Who runs the city (one 370-word source for both) | 14.4 | 21.1 |
| Period barriers | 16.1 | 22.5 |
| Obsolete magic | 17.4 | 20.4 |
| Instruments | 20.3 | 20.1 |
| Resistance | 19.6 and sidebar | 14.5 |
| Prices | 13.2 | back-matter table |
| Card reference, glossary, "what is real" | back matter | back matter |

Some of this is the right split (player rule, GM judgement). The outlines should say, row by row, which is the rule and which is the commentary. As written, two timing spreads and two Resolve-award sections are two statements of one rule. **SHOULD FIX.**

---

## F. The gap register

### F1. Gaps that are not gaps, or are smaller than stated

| Code | Claim | What exists | Severity |
|---|---|---|---|
| P-04 | No blank sheet | `website/sheet.fsx`, specimen S1; `docs/website/character-sheet-design-requirements.md` | MUST FIX |
| G-11 | "63 hooks exist, none with a profile" | 20 provisional uncanny profiles in `adversary-example-library.md` | MUST FIX |
| D-04 | Real and invented names on one page is undecided | `design/equipment-and-possessions.md` section 9 (OD-GDI-08, OD-EQ-11, OD-EQ-14): "Real product, company, institution and person names may appear in historical prose in rulebooks and adventures, where accurate ... Plot-bearing businesses and lodges in adventures are invented." The outline cites this section as the "Naming rule" in Player 14.4. D-04's recommendation ("historical sidebars only") would narrow an owner decision without saying so | MUST FIX |
| R-19 | "Nothing" | GM companion "Timing, conflict and interruption"; player chapter section 8 | MUST FIX |
| G-13 | No settled organisations | Owner ruling of 2026-12-06 in section 8 names the real ones and says any other is invented | SHOULD FIX |
| H-08 | "Nothing" | Cabaret padlocking, musicians' locals and wages, in-world venue names (B4) | SHOULD FIX |
| P-06 | "nothing exists in either repository" | No prose; six requirement lines (B3) | SHOULD FIX |
| G-04 | None | FS-069, PT-015 | SHOULD FIX |
| G-02 | None | FS-009 | CONSIDER |
| G-05 | "no template exists" | WEB-CCP-026 field list; WEB-GM-003 | SHOULD FIX |
| G-07 | "merge the two existing sketches" | Four exist: the campaigns page's eight kinds; `equipment-and-possessions.md` section 2; `campaign-reality-ledger-prototype-0.1.md`; WEB-CCP-028. The W1 GM record is a fifth | CONSIDER |
| P-05 | One page | WEB-CCP-001 to 007 set seven requirements and an explicit "unresolved-dependency entry" for replacement-character fairness. It is a rules decision, not only writing | SHOULD FIX |
| E-02 | Conflict | Decided for art on 2026-12-03 (A3) | SHOULD FIX |
| D-13 | May a player character be a changed person? | `character-development-and-mechanical-simplicity.md` (approved direction) line 10: "A physician may be Sensitive and gain occult perceptual advantages." Line 32 lists "Sensitive" as a candidate trait. The recommendation "Not in the first book" cuts across approved direction; say so | SHOULD FIX |

### F2. Codes

- Referenced in the outlines but not defined: none (checked by script, including ranges).
- Defined but never referenced in either outline: **D-15, E-06, E-07, E-08.**
- "Blocks" columns that disagree with the outlines:
  - R-01 says it blocks "G17 to G19". The GM outline never cites R-01.
  - R-14 says it blocks "G6". GM chapter 6 cites no rules block and is marked "can be drafted now: yes", though no investigation procedure exists.
  - D-13 says it blocks "P5". The Player outline never cites D-13.
  - D-03, D-10 and D-11 affect the GM's Book (its opening document, every chapter) and are cited only in the Player outline.
- The D table is headed "Ordered by how much writing waits on each". D-15 ("scope of everything") is last, while "A workable order" puts it first.
- "A workable order" step 3 drafts GM 13 to 16 before D-12 is settled, and Player 20 before D-06. Step 1 does not include D-12 or D-06.
- The chapter tables disagree with the rows: Player 12 is "can be drafted now: yes" with four research blockers (H-01 to H-04); Player 20 is "yes" although D-06 decides whether its main section exists.
- E-05 misses a third bell: "The Room That Never Burned" has an NPC named Bell and a parlour bell (`playtest-the-room-that-never-burned-0.1.md` lines 8 and 9), and instrument I-019 "Threshold Bell" (noted in the newspaper README).
- E-08 misses: Arthur Bellamy (`institutional-ecosystem-001.md` line 17) against Ruth Bellamy, the translator in the ANS-1 packet; Tomas (Warehouse) against Thomas Keane (RC-08) and Thomas Reed (Room That Never Burned).

### F3. Decisions already listed elsewhere

`docs/coordination/master/reviews/open-decisions.md` holds F-1 to F-11. D-09 duplicates F-4, D-10 duplicates F-3, D-11 covers F-7, F-8 and F-9. Cross-reference them so the owner is asked once.

### F4. The five most important gaps the register misses

1. **Audience and age.** MUST FIX.
   - `experienced-gamer-descriptive-website-baseline.md` (owner, 2026-12-13): "Address experienced players and GMs ... Do not teach roleplaying, dice rolling or the GM/player relationship."
   - `how-to-play-requirements.md`: "experienced D&D 5e players, particularly teenagers". `player-acquisition-and-homepage.md`: "newcomers including teenagers".
   - `test-1/messages.md`: "for people 18 or older".
   - The GM outline promises "A person who has never run a game". The Player outline has a chapter on race, sex and class and a research gap on sexuality (H-10).
   - Who the books are for decides the voice of every chapter and the content line.
2. **Product form, components and toolchain.** MUST FIX.
   - No trim size, so no page estimate means anything (G).
   - No plan for the 60 cards. Are they a deck, cut-out pages or a separate product? PR #3's model assumes "one shared 60-card table set".
   - No print-capable art: "0 of 215 dimensioned manifest entries reach Letter at 300 dpi; largest is 1672 × 941" (`publishing-readiness-audit.md` row 6). D-10 covers rights, not resolution.
   - No art list, though device 3 needs about 45 documents and Player 4 needs six portraits and two maps.
   - WEB-CCP-038 names the intended toolchain (F# source, Forma, Folio). The outlines assume none.
3. **One rules snapshot, an example register and a style sheet.** MUST FIX.
   - The outlines cite W1, W1.1, the 2d6 Bell, a hypothetical 5-Resolve fixture and website examples side by side.
   - WEB-ENG-08: "Never silently blend 2d6, descriptive examples and W1."
   - `publishing-readiness-audit.md` rows 3 and 4 name an example register and a style sheet v0 as the smallest next artefacts. Neither is in the register. A1.1 shows what happens without them.
4. **The world beyond Chicago.** MUST FIX.
   - WEB-ID-001: "Position as supernatural adventure, not exclusively horror or 1927 Chicago; support future settings."
   - `executive-summary.md` section 9: "A Chicago-only product sits uneasily with WEB-ID-001".
   - WEB-CCP-008 to 016 and WEB-ENG-14 require player-facing exploration and scale.
   - The Player's Book promise is to "know Chicago in 1927 as well as someone who lives there", and a third of it is Chicago. There is no decision asking whether this is the Chicago book or the Aevor book.
5. **Sensitivity and cultural review, and reading tests with people.** SHOULD FIX.
   - `publishing-readiness-audit.md` row 4: "no sensitivity-read plan although PR #3 budgets one and the setting is 1927 Chicago with race, religion and policing content".
   - `supernatural-ecology.md` lists "Indigenous Great Lakes (respect cultural distinctions and restricted knowledge)" under folklore research. H-12 treats it as a research backlog only.
   - The structure research's own first open question: "No participant-based usability study of RPG rulebooks was found". No gap proposes testing a drafted chapter on a reader.

Also missing, lower: arc shape (F-5: three sessions, four parts, or one evening plus one), which decides GM Part Seven; Aevor Virtual and online play; PDF accessibility (audit row 5); the layer-4 disclosure decision (A3); whether a GM must buy both books (G4).

---

## G. Numbers

### G1. The parts do not add up to the totals

- **Player's Book.** Part estimates: 30 + 40 + 55 + 50 + 30 + 15 = **220**. Stated total "about 224". That leaves 4 pages for front matter (clipping, read-this-first spread, how to use, credits) and back matter (five summary spreads repeated, glossary, sheet, 36-card list, "what is real", index). The outline's own comparable carries "an 8-page glossary and 5-page index". A fair total from its own parts is about 250 to 260.
- **GM's Book.** Part estimates: 25 + 60 + 45 + 45 + 50 + 30 + 35 = **290**. Stated total "about 288". The parts exceed the total before any front matter, forms, tables, 60-card reference, glossary, sources or index.
- **Device 7** ("One topic per spread ... for every adversary") against Part Five's 50 pages: chapter 19 alone promises "three examples with full profiles" for each of eight families. At a spread each that is 48 pages. Chapter 16.6 promises "Eight of them. One spread each" (16 pages) inside a 45-page Part Four that also holds chapters 13 to 15 and "Forty phenomena".
- **Part Seven**, 35 pages: the complete Warehouse, a second evening, a campaign frame, a longer arc and three more cases. The Unsuccessful Experiment source alone is 7,006 words.

MUST FIX: either restate the totals or cut content.

### G2. Pages and words contradict the comparables

- Stated: 224 pages and 70,000 to 80,000 words; 288 pages and 95,000 to 110,000. That is 313 to 357 and 330 to 382 words a page.
- `structure-research.md` part 4.2: "an A5 or digest book with art runs roughly 250 to 350 words a page, and a letter-size two-column book roughly 600 to 900", and the Delta Green Agent's Handbook (192 pages) is "on the order of 110,000 to 150,000" words.
- So the page counts are set against letter-size books and the word counts imply a digest density. At the comparables' density 224 pages is 134,000 to 200,000 words. At the outline's density the page comparison should be with A5 books (Mothership 44 and 60, Shadowdark about 330).
- The same section says "No published word counts were found ... Do not cite one." The outline does not cite one, but it presents its word range beside the page comparison as though they agreed.
- No trim size appears anywhere in the four files.

MUST FIX.

### G3. Against the economics on file

`docs/coordination/master/reviews/pr-3-economics-verification.md`:
- "**Page count and word count are the hidden master inputs.** 'About 160 pages and 60,000 words' has no manuscript behind it ... Editing, layout and print cost all scale with it."
- "the core-book scope (160 pp) predates any campaign-book outline".
- Editing base: "60,000 × (3.5¢ + 1.5¢)" = $3,000. Layout: "3P per-page × 160 pp". Book print cost $12.36 = 1.74 + 0.0664 × 160 (large format).
- The model is one core book plus "one shared 60-card table set", a free starter arc and paid chapter zines ("Chapter 2 is the first paid product").

Applying the same formulas to the outlines (my arithmetic; an inference, not a forecast):

| | Model | Outlines | Ratio |
|---|---|---|---|
| Pages | 160 | 512 | 3.2 |
| Words | 60,000 | 165,000 to 190,000 | 2.75 to 3.2 |
| Editing at 5¢ a word | $3,000 | $8,250 to $9,500 | |
| Layout, per page | $2,400 base | about $7,680 | |
| Print-on-demand, large format | $12.36 | $16.61 + $20.86 = $37.47 for the pair | |

The model's break-even of 866 sales does not survive a threefold rise in the cost lines that scale with length. D-15 says only that the totals differ. It should give these figures. Its wording "The economics review on file assumes one 160-page book" is also loose: the review verifies PR #3 (an open draft, not on main) and itself says nothing defines that book.

### G4. Is about 510 pages consistent with anything the owner has decided?

No. What the repository says about product scope:

- `publishing-readiness-audit.md`: "Aevor is at the **prototype-packet stage**, not the manuscript stage." "**There is no manuscript scope.**" Smallest next artefact: "A one-page **draft chapter map**: chapter, source documents, status ..., depends-on, rough word budget. Marked as a draft option, not a product commitment".
- `open-decisions.md` gap 1: "Draft a one-page chapter map with sources, status and word budgets". The outlines give sources and status but **no per-chapter word budget**, which is the thing asked for. SHOULD FIX.
- `pr-1-review.md` line 26: owner endorsement of 2026-11-30 of "boutique, low-overhead, digital-first publishing". Line 52 quotes PR #1: "Prefer validating a small complete starter experience". These endorsements are "Not recorded anywhere on main".
- `docs/website/first-impression-release-gate.md` WEB-LAUNCH-015: "Mandatory launch scope: ... usable starter package ... Defer exhaustive catalogs, full builder, commerce".
- `docs/website/experienced-gamer-descriptive-website-baseline.md` (owner, 2026-12-13): the site is "not an online rulebook, game engine, beginner course or complete tabletop publishing programme".
- `design/playtest/playtest-readiness-register.md` PT-053 (P0): a quickstart package. PT-057 (P2): "final illustration, extensive layouts, website and publication materials do not block readable test packet."
- WEB-CCP-035: "No fixed page count promised."
- `research/market/adoption-to-table/DECISION.md`: "The person who decides whether a group plays Aevor is the one who will run it." The Warehouse packet already "asks for more handwork before play than any free starter reviewed". "Choosing between the three-session arc and the four-part campaign" is postponed.
- `structure-research.md` 5.3: "Whether a GM should need both books ... there is no data on customer preference."

So the only sized product in the repository is a 160-page core book in an unmerged draft, and the owner's recorded direction points to a small starter first. Requiring the GM, who is the gate, to own two books totalling about 510 pages cuts against the adoption finding the GM outline itself cites. The outlines are a legitimate answer to "what would the full books contain". They are not a plan for a first product, and the README should say that in its first paragraph. MUST FIX (framing).

---

## What I did not check

- The four inventories under `sources/` were not audited line by line. I read `structure-research.md` parts 4 and 5 only.
- GM chapter 19's per-family counts (8, 8, 8, 12, 8, 11, 9) were not recounted. I confirmed only 8 primordials and 8 living artifacts in `supernatural-ecology.md`. The outline says 11 for "Living and cursed objects"; the difference may come from a second file.
- R-06 "nine candidates and six candidates" and R-07 "about 30" and "60 to 100": I found "eight vs nine attributes" in `skill-competence-and-attribute-requirements.md` and did not find the other figures. Not confirmed, not refuted.
- R-26 "63 creature hooks", H-03 "Pilsen and the Levee appear nowhere" (a search of `research`, `design` and `docs` found neither), H-13 and E-07: not opened in detail.
- GM chapters 15 and 16: I read the status headers of about half the cited cosmology notes and none of their bodies. E-04 was not verified.
- PR #1 and PR #3 themselves were not read, only the reviews of them on main.
- W1.2a was read through `gh api` (README head, full guide diff, commit list). Its cards, role sheets and handoff files were not compared with W1.1.
- The website branch was checked for the three `start` pages and `start.fsx` line 36 only.
- I did not open the art manifest, the approval register or the legal draft.
- No history claim was checked against outside sources.
