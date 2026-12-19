# Adoption-to-table · Sources

Run adoption-p1-20261219-a. All web pages were retrieved on 2026-12-19 unless a row says otherwise. Nobody was contacted, no account was created, nothing was added to a cart, bought or published. No person has play-tested anything for this review.

## How to read the evidence classes

| Class | Meaning |
|---|---|
| Measured | Data with a stated method. Limits are given in the row. |
| Observed design | What a publisher's page or file actually does. Says nothing about whether it works. |
| Testimony | A practitioner's or community member's account. Self-selected. |
| Hypothesis | This review's inference. Untested. |
| Repository | A fact read from a file in kemiller2002/aevor at the revision named in STATUS.md. |

Downloads, sales, funding and enthusiasm are never counted as play.

## 1. Starter comparison (GM reviewer pass)

Method: each publisher page was opened with a fetch tool, without JavaScript, login or checkout. Directly linked PDFs were downloaded and their page counts read from the file (the lead re-ran the page counts for Call of Cthulhu and Daggerheart). Nothing was timed. Phone rendering was not observed because no browser was used.

| Starter | Type | Gate to get it | Format | Premade characters | Complete adventure | Print and materials | Stated play time and players | Stated prep time | Invitation help | After session one |
|---|---|---|---|---|---|---|---|---|---|---|
| [Call of Cthulhu Quick-Start](https://www.chaosium.com/cthulhu-quickstart/) (Chaosium) | Investigative | None. Direct PDF on the publisher's site | PDF, 50 pages, about 32 MB | 4 | Yes ("The Haunting") | Sheets and 9 handouts. Polyhedral dice "or a dice-rolling app" | "Two to four hours"; "at least one other person" | Not stated | None | Text recommends the paid Starter Set |
| [Daggerheart Quickstart](https://www.daggerheart.com/downloads/) (Darrington Press) | Card-using | None. Direct PDF | PDF, 39 pages, about 17.5 MB | 5, each a four-page packet with that character's cards laid out on its pages | Yes | "A printed version of this Quickstart Adventure packet", scissors for standees, dice, tokens ("anything small you have lying around") | 3–6 people; time not stated | Not stated. GM told to read every page before players arrive | Read-aloud premise and one-line character pitches for the GM to read out | Epilogue ends on a new job; a free follow-on location PDF is on the same page |
| [Mausritter](https://losing-games.itch.io/mausritter) (Losing Games) | Small independent, uses item cards | itch.io, pay what you want. Whether $0 needs an account: unknown | PDFs, rulebook about 14 MB, item cards 416 kB | None seen | An adventure site | Item card sheet to cut | Not stated | Not stated | None | Tools to make more sites; community library |
| [Lasers & Feelings](https://johnharper.itch.io/lasers-feelings) (John Harper) | Small independent, one page | itch.io, pay what you want. $0 path: unknown | 1-page PDF, 58 kB | None | Not verified (file host returned 503) | 1 page | 3–6 players, "2-4 hours" | Not stated | None seen | Not verified |
| [Shadowdark Quickstart](https://www.thearcanelibrary.com/products/shadowdark-rpg-quickstart-set-pdf) (The Arcane Library) | Independent | $0 cart checkout. Unknown past "Add to Cart" | Two 68-page digest PDFs | 8 | Yes | Optional | Not stated | Not stated | None seen | Covers levels 1–3, then the paid core book |
| [Mothership](https://www.tuesdayknightgames.com/pages/mothership-rpg) (Tuesday Knight Games) | Independent | $0 cart for the player guide; character sheet is a direct PDF | PDF plus a free companion app (iOS, Android, browser) | Not seen | Not seen on the pages opened | 1-page sheet | Not stated | Not stated | None seen | Buy the core set |
| [D&D free rules](https://www.dndbeyond.com/sources/dnd/free-rules) (D&D Beyond) | Incumbent | Rules open on the web. Free adventures and premade characters need an account. Unknown past the account wall | Web | With account | With account | None stated | Not stated | Not stated | "Group Finder" (finds strangers) | Buy the Starter Set |
| [Alice Is Missing](https://www.huntersentertainment.com/alice-is-missing) (Hunters Entertainment) | Card-based | Paid. Free files are a 1-page guide and 13 card images, not a playable deck | Cards, Roll20, web edition | n/a | n/a | n/a | "90-minute play session" | n/a | n/a | n/a |

Also opened, less fully: Pathfinder ([get started](https://paizo.com/pathfinder/getstarted), free web rules at [Archives of Nethys](https://2e.aonprd.com/PlayersGuide.aspx); the Beginner Box is paid) and Quest ([adventure.game](https://www.adventure.game/), free digital edition; email requirement not verified).

Not reviewed: Trail of Cthulhu, Vaesen, Brindlewood Bay, Blades in the Dark, Fabula Ultima Press Start, His Majesty the Worm, Honey Heist.

### What recurs (observed design, not proof it works)

- The two lowest-gate starters are one direct PDF link on the publisher's own domain, with no cart.
- Rules summary, premade characters and one complete adventure travel in one file. Character creation is left out.
- A "what you need" list sits near the front, with household substitutes for components.
- Only three of the eight state a play time. None states a preparation time.
- None includes a ready-made invitation or a player-facing link.
- "After session one" is usually "buy the next product". Daggerheart alone pairs an in-fiction hook with free follow-on content.
- No reviewed free starter asks a first-time GM to print and cut anything near 60 cards. Daggerheart, the closest comparison, prints each character's few cards on that character's own pages, so nothing is shuffled or cut for the deck.

## 2. Aevor as it stands (Aevor reviewer pass, facts re-checked by the lead)

| Fact | Class | Where |
|---|---|---|
| No person has play-tested the Warehouse. The blind review is three scripted walkthroughs and says it does not satisfy an independent human trial | Repository | playtest branch, `design/playtest/candidate/README.md`, `handoff/blind-review.md`, `handoff/runs/2026-12-18-preflight.md` |
| The packet is 22 Letter pages. The guide is 2,152 words | Repository (lead ran `pdfinfo` and `wc -w`) | `Warehouse.pdf`, `guide.txt` |
| 60 cards (24 World, 36 Agency), six to a sheet on ten sheets of opaque stock, cut by hand. Card size is 2.5 × 4.25 in, not poker size, so standard sleeves do not fit | Repository | `cards.json` (60 entries), `README.md` "Set up", `decks.html`, `print.py` |
| Print list for a four-player table is roughly 23–26 single-sided sheets (reviewer's arithmetic from the README: pages 1–2 per player, 3–6 once, four character sheets, 13–22 once) | Repository plus arithmetic | `README.md` |
| The README says print pages 1–2 per player. The guide says "Give everyone page 1 and share page 2" | Repository | `README.md`, `guide.txt` line 31 |
| Play time is stated as "Allow 90–120 minutes", 3–6 players plus a GM. The website brief calls this an untested target. Preparation time is not stated anywhere | Repository | `guide.txt` line 31 |
| No phone or no-print path exists. The README says browser print is unverified | Repository | `README.md` |
| The debrief ends "Write the next lead below" with a blank line. There is no invitation to schedule another session and no follow-on content. Banked Resolve has nothing to be spent on ("Purchases are deferred") | Repository | `guide.txt` lines 78–80 |
| The blind review lists three high-priority rule ambiguities (A1, B1, C1) that a GM would have to adjudicate unaided | Repository | `handoff/blind-review.md` |
| Six unnamed Warehouse roles (Investigator, Mechanic, Protector, Occult researcher, Negotiator, River rescue hand) are a different set from the six recurring website characters | Repository | `characters.html`; website branch `website/characters.fsx` |
| The website source has no scene route, no invitation, no download, no signup, and no statement of players, time or materials on the Warehouse page. WEB-ENG-01–20 are requirements only; the checkpoint folder they call for does not exist yet | Repository | website branch `website/pages/`, `docs/website/visitor-to-play-requirements.md` |
| The Warehouse page's first actions are "See how the game plays" (a roughly 2,400-word overview) and "Meet the characters" | Repository | website branch `website/pages/adventures/` |
| The three-session arc is a proposal in PR #3 with sessions 2 and 3 unwritten. The four-part arc is an outline assignment (queue row 8). Neither has behavioural evidence | Repository | PR #3 `docs/publication/90-day-validation-plan.md`; main `implementation-queue.md` |

Sections 3 to 5 (claim ledger for adoption evidence, gaps in prior research, verification log) follow in the next commit.
