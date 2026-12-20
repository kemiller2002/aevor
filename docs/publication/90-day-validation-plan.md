# 90-day validation plan

Status: **proposed for owner approval**, 2026-12-03. It is the operating plan behind the [decision memo](decision-memo-2026-12.md). Evidence: [`research/market/`](../../research/market/README.md). Every threshold below is a **proposed management decision**, not an empirical benchmark; no published benchmark exists for Aevor's funnel. Nothing in this plan has been started. No one has been contacted, no ad bought, and nothing published.

**Revised 2026-12-03:** Aevor is designed for long-running campaigns. The unit of evidence is therefore a table that **keeps playing**, not a single completed session. The free offer is a three-session starter arc, and the main measures are return rates for sessions 2 and 3 and requests to continue.

## 0. Rules that apply throughout

- **Consent.** Research participation (timings, debriefs, flags) is adults (18+) only and follows `aevor-virtual/docs/research/recruitment.md` and `docs/privacy/participant-statement.md`. Consent is recorded per person and per purpose, and play never depends on it.
- **Marketing opt-in is a separate choice.** It covers "tell me when Chapter 2 is out" and uses a different form and list from research consent. Never combine them, pre-tick them, or require either to play.
- **Minors.** Collect no data from anyone under 18, informal family feedback included (WEB-HOME-015). Any session with minors is a demonstration only.
- **Public material.** Use no AI-generated imagery in any public asset until the owner decides the art question (§6, decision D1). Use typographic layouts, the card generator's line icons, or verified public-domain 1920s material.
- **No fabricated social proof.** No invented player counts or testimonials (WEB-HOME-012), no fake release dates, and no implied relationship with any venue.
- **Rules label.** Every rules text carries the "preview rules" label (WEB-LAUNCH-014).
- **Honest scope.** Every invitation says plainly that the arc is three sessions and that Aevor is a campaign game. Nobody should feel they signed up for one evening and were then asked for three.

## 1. The funnel being measured

| Stage | Unit | Definition | Recorded where |
|---|---|---|---|
| Discovery | person | Clicked a tagged link or joined from a post | Link-tag counts (itch.io page analytics or a link shortener) |
| Sample | person | Downloaded the kit or signed up for a hosted arc | itch.io downloads; sign-up list |
| GM commitment | GM | Said "I will run this" and gave a target week for session 1 | Commitment log (pseudonymous ID) |
| Session 1 played | table | Session 1 reached its ending | GM debrief or founder log |
| **Session 2 played** | table | The same group, with at least half of session 1's players, played session 2 | GM check-in or founder log |
| **Session 3 played** | table | The same group finished the arc at the section boundary, including Resolve advancement | GM check-in or founder log |
| **Continue request** | table | The group asked for, or scheduled, a session 4 or the next chapter | Debrief; check-in |
| Purchase intent | customer | Opted in to the Chapter 2 announcement, or answered the intent question "yes" (weak evidence) | Marketing list (separate); debrief |
| Referral | GM | Shared the kit with another GM, or another GM joined because of them | Debrief; sign-up source |

**Counting rules.**
- One GM with four players is **1 commitment, 1 table, and up to 5 people**.
- A download proves only a sample, not play.
- A founder-run arc is a **table** but not a **stranger-run** table: report the two separately.
- **Retention** is measured per table: session 2 ÷ session 1, session 3 ÷ session 1, continue requests ÷ session 3.
- Also record **player retention** (players present at session 3 ÷ players at session 1), because a table can survive by replacing people.

## 2. Experiments

### E0. Dry run with available assets (week 1, return in week 2)

| Field | Plan |
|---|---|
| Hypothesis | *The Warehouse That Remembered* can be played to an ending in about 2 hours from a one-page rules snapshot, players will name a card or Resolve moment unprompted, and they will want to come back |
| Asset | A one-page "Preview rules 0.2" built from `design/mechanics/playtests/integrated-01.md` (d20 + capability, natural 15+ extension, Resolve max(10, d20), one World card per exchange, hand of 3). The 24 World and 36 Agency card texts printed on plain card stock. 5 pregenerated characters that players name and keep. The founder as GM |
| Audience | 3–5 adults the founder already knows. This is a rehearsal, **not acquisition evidence** |
| Channel | Personal invitation |
| Cash / labor | $0–20 printing / ~10 hours (snapshot 4, prep 2, play 2.5, notes 1.5) |
| Primary measure | Minutes per scene; completed (yes/no); count of rule lookups; unprompted mentions of a card or Resolve when each player is asked to "describe the game in one sentence"; how many say "yes" to "Would you come back next week to find out what happens?" |
| Threshold | Completed in ≤ 150 minutes **and** ≥ 3 players mention a card or Resolve moment **and** ≥ 3 players say they would come back |
| Strong | Weeks 2–5: write sessions 2 and 3, play session 2 with the same group as soon as it is ready, make the kit stranger-runnable, and open E1 sign-ups |
| Weak (stalls, overruns, no one mentions the mechanics, or few want to return) | Week 2: ask what would bring them back, fix the stalled scene or the snapshot, and rerun E0. Do not recruit strangers yet |
| Inconclusive (fewer than 3 players turned up) | Rerun within 7 days |

### E1. Play-led: founder-hosted three-session arcs for strangers (weeks 4–11)

| Field | Plan |
|---|---|
| Hypothesis | Strangers who sign up for a free three-session 1927 occult arc keep coming back, ask to continue after session 3, and the GMs among them want to run it for their own groups |
| Asset | E0 kit plus sessions 2 and 3; an online table (Discord voice plus shared card images, or Aevor Virtual run locally by the founder after its placeholder cards are replaced) |
| Audience | Adults looking for a new campaign or a short campaign trial; segments 1, 3, 4 and 6a in [01-audience-segments.md](../../research/market/01-audience-segments.md) |
| Channel | r/lfg (message the moderators first, per the third-party rule summary) and a free StartPlaying listing (check its current listing rules first); copy in §4. Campaign listings are the norm on StartPlaying (70–80% of its bookings) |
| Format | **Two cohorts of one table each**, playing weekly. Cohort A starts in week 4, cohort B in week 6. Each cohort is 3 sessions. A third cohort is optional if the first two fill quickly |
| Cash / labor | $0–50 / ~6 hours per session × 6–9 sessions |
| Primary measure | **Session 3 played ÷ session 1 played** (player retention and table retention) and **continue requests** after session 3 |
| Secondary | Sign-up → show-up rate; play-again rating (1–5) after each session; whether each player can repeat one of the three promised fixes in their own words (§3); what players say about Resolve advancement at the section boundary; GM pull (participating GMs who ask for the kit); which message drew each sign-up |
| Threshold (proposed) | Both cohorts reach session 3 **and** ≥ 60% of session-1 players attend session 3 **and** at least one cohort asks to continue **and** ≥ 30% of participating GMs ask for the kit |
| Strong | Offer the continuing cohort a session 4 (the founder writes it only now), and proceed to E2 with the GMs who asked |
| Weak | Interview the players who dropped out (with consent) about why; revise the session where they left; run one more cohort before E2 |
| Inconclusive (a cohort could not be filled) | Recruitment is the problem, not the game: try a second channel (Chicago groups if local, or a design Discord) before judging |

### E2. Play-led: GM cold start (weeks 6–13)

| Field | Plan |
|---|---|
| Hypothesis | A GM who has never met the founder can read the kit, run session 1 within 30 days, and keep the group playing through session 3 |
| Asset | **Stranger-runnable kit** for the three-session arc: read-aloud text, GM guidance, clue map per session, five pregens that players keep, printable 60-card set, preview rules, a 10-minute "how to run this" page, a one-page "advancement at the section boundary" sheet, a debrief form. *Writing sessions 2–3 and this kit is the main production work of the quarter* |
| Audience | 15–20 adult GMs who are looking for their next campaign or a trial run: E1 GMs who asked, plus a playtest call in communities that allow it ([03-routes-to-market.md](../../research/market/03-routes-to-market.md) rank 2) |
| Cash / labor | $0–150 (optional printed kits) / ~3 hours per GM recruited and debriefed |
| Primary measure | **Commitment → session 1 within 30 days**, then **session 1 → session 3** by day 90 |
| Secondary | Prep time per session reported by the GM; where play stalled; card and Resolve use; how the advancement step went; continue requests; the GM's one-sentence description of the game |
| Learning why GMs never scheduled, or stopped | **Non-scheduling:** at day 14 and day 28 after commitment, one optional message with three questions: (1) "Have you scheduled session 1?" (2) If not, "What got in the way?", choosing among: couldn't find players / not enough time to prepare / rules unclear / group preferred our usual game / we're mid-campaign in something else / cards were a hassle / lost interest / other (free text). (3) "Would anything make it easier?" No reminder after day 28. **Drop-off:** if a table played session 1 but not session 2 within 21 days, one optional message: "What stopped session 2?" with the same choices plus "players didn't want to continue" and "preparing the next session took too long". Answers go in the research log **only with research consent**; otherwise only the yes/no stage is kept |
| Threshold (proposed) | ≥ 40% of committed GMs play session 1 within 30 days **and** ≥ 50% of those tables play session 3 by day 90 **and** ≥ 50% of tables that finish ask to continue |
| Strong | Commission Chapter 2 (decision D4) |
| Weak, with "rules unclear" or "prep" as the top reason | Fix the kit; repeat with 10 new GMs |
| Weak, with "players didn't want to continue" or "group prefers our usual game" | A product or market problem, not a kit problem. Revisit positioning and the arc's hook before writing more content |
| Inconclusive (fewer than 10 commitments, or fewer than 5 tables past session 1 by day 90) | Extend by 4–6 weeks; campaign evidence takes longer than one-shot evidence. Do not change the kit yet |

### E3. Fiction-led versus play-led acquisition, same audience and offer (weeks 7–11)

| Field | Plan |
|---|---|
| Hypothesis | For GMs in indie-RPG channels, an invitation to *play* (a seat in a hosted three-session arc) produces more GM commitments per visitor than an invitation into the *fiction* (a short in-world case file) |
| Offer | Identical behind both links: the free three-session kit, plus an optional seat in a hosted arc |
| Assets | **Fiction-led**: a ~600-word in-world case file (dockworker's missing-person report, a ledger page, the witness's statement), ending "Open the case: a free three-session start to a 1927 Chicago campaign". **Play-led**: "Start a 1927 occult campaign free: three sessions, no prep, characters you keep. Grab a seat or the kit". Both text-only |
| Audience and channel | One paid text ad in **The Indie RPG Newsletter** (7,772 subscribers, self-reported) carrying **both** calls to action with separately tagged links. Readers in the same issue choose between them, so audience, week and offer are held constant. The same two messages alternate weekly in E1's community channels as a replication |
| Cash / labor | Ad cost unknown (not posted; cap at $150 or skip if higher) / ~8 hours writing and setup |
| Primary measure | **GM commitments (E2 stage) per 100 visits**, by link |
| Threshold (proposed) | A route "wins" if it yields ≥ 2× the other's commitments per 100 visits **and** ≥ 10 commitments in total across both |
| Strong | Lead the itch.io page and future ads with the winning frame |
| Weak (both under 1 commitment per 100 visits) | The channel isn't reaching GMs; drop paid newsletters for now |
| Inconclusive | Default to play-led, because it is directly measurable and supported by the Daggerheart pro-GM evidence |

### E4. Purchase signal without a product (weeks 10–13)

| Field | Plan |
|---|---|
| Hypothesis | Players and GMs who finished the arc will opt in to hear about the next chapter at a stated price |
| Asset | After session 3, a marketing opt-in on a **separate** form: "Chapter 2 of the Chicago campaign is planned at about $8 (PDF). Want one email when it's out?" plus an optional "would you buy it" question. Commerce stays deferred (WEB-EXP-023) |
| Primary measure | Opt-ins ÷ players who finished; opt-ins from GMs ÷ GMs who finished |
| Threshold (proposed) | ≥ 25% of players who finished and ≥ 40% of GMs who finished opt in |
| Caveat | Stated intent overstates purchases. Treat this as a necessary condition, not proof |

## 3. Positioning used in the tests

These come from [05-positioning.md](../../research/market/05-positioning.md). They are not approved brand copy.

- **P1 (lead), the Chicago campaign.** "A 1927 Chicago occult campaign where cases can't stall and your investigators grow instead of being used up. Start free with three sessions." Headline: *Chicago, 1927. Something in the warehouse remembers, and it is only the beginning.*
- **P2, horror with hope.** "An occult-adventure RPG where knowledge, preparation and nerve let ordinary people beat the supernatural, and keep doing it." Headline: *The impossible is not inevitable.*
- **The three fixes testers should repeat.** (1) The case can't stall: clues come from asking. (2) Your investigator lasts: what you go through becomes who you are, and Resolve you save becomes growth. (3) A shared card changes what each moment rewards, so scenes stay varied week after week.
- **Demonstration moments** (illustrative, prototype numbers).
  - *Session 1:* stabilising the anchor at difficulty 25 under *A Fragile Balance*: 11 + 5 + 3 = 19, then spend Resolve and roll 7, which counts as 10, for 29.
  - *Session 3:* at the section boundary, a player who held Resolve back invests it in permanent advancement. The player who spent it to save the worker did not, and the table sees the choice was real.

## 4. Pitch for the highest-priority opportunity

The opportunity is **founder-hosted online three-session arcs via r/lfg and a StartPlaying listing** (rank 1). Draft copy follows. **Do not post** until E0 passes, sessions 2 and 3 are written, the venue's current rules have been checked by hand, and the art rule in §0 is met.

> **[Online][Free][3 sessions, weekly] Aevor: start a 1927 Chicago occult campaign (preview rules)**
> A dockworker vanished from a riverside warehouse. Lights burn there after closing. Someone scratched an impossible diagram into the loading door. That is the first case. It is not the last.
> Aevor is a new campaign RPG in which ordinary people win against the supernatural through what they know and what they prepare, and their investigators grow instead of being used up. One d20 each and a shared card that changes what each moment rewards. No experience needed; I'll teach in ten minutes.
> I'm the designer and I'm testing it with new players: three weekly sessions of about 2½ hours, then you decide whether to keep going. Free, adults 18+, voice optional but helpful. There's an optional short feedback form after each session, separate from any mailing list. Day and time: [one weekly slot]. Reply or message me for a seat.

**Smallest asset.** The three-session kit and a voice room. Nothing else.
**Ask.** A seat for three weeks, nothing more. **Offer.** A complete opening arc, and the chance to keep going.
**Relationship.** None is implied. StartPlaying is a marketplace listing, and r/lfg is community participation.

## 5. Minimal measurement plan

| What | Tool | Owner | Retention of data |
|---|---|---|---|
| Link visits by message and channel | Tagged links (`utm_source`, `utm_content=p1|p2|fiction|play`) to the itch.io page | Founder | Aggregate counts only |
| Funnel log | One spreadsheet: pseudonymous ID, segment (GM or player, self-described), source tag, stage dates (sessions 1, 2, 3, continue), players present each session, play-again rating per session, the three-fix check | Founder | Delete identifiers after 12 months unless the participant consented to longer |
| Session observations | Aevor Virtual research tools (consent per seat) or a paper log: scene times, lookups, card plays, Resolve spends and savings, advancement choices | Founder | As consented |
| Marketing opt-ins | A real email service, added only after the owner approves one (WEB-EXP-020) | Founder | Until unsubscribe |

**Weekly review, 30 minutes.** Look at the funnel counts by stage, retention by cohort, and the top non-scheduling and drop-off reasons. Make one decision for next week.

## 6. Owner decisions this plan needs

| # | Decision | Needed by | Recommendation |
|---|---|---|---|
| D1 | Art in public assets: AI candidates vs typographic / public domain vs commissioned human art | Before any public post (week 3) | No AI imagery in public assets. Text, typographic and public-domain material for the 90 days; commission human art only for the paid product ([01](../../research/market/01-audience-segments.md) §B) |
| D2 | The campaign spine: what sessions 2–3 lead into (the amulet mystery or another arc) | Week 2 | Open with *The Warehouse That Remembered*. Write sessions 2–3 so they end at a section boundary with a clear hook; the spine can stay a sketch until Chapter 2 is funded |
| D3 | Cards for the first offer: one shared, printable set per table | Week 2 | Approve; per-player physical decks stay undecided |
| D4 | Fund Chapter 2 at day 90 (base ~$5k cash, range ~$0.9k–$10k) | Day 90 | Only if E1 and E2 meet their retention thresholds |
| D5 | Hosting Aevor Virtual for sessions vs Discord plus card images | Week 3 | Discord for E1 unless the Virtual starter package gets real card text and a host in time |
| D6 | Characters: pregenerated and kept, or life-history creation | Week 2 | Pregens that players name, adjust and keep. Test life-history creation separately once it is drafted |
| D7 | Prototype advancement costs for the section boundary | Week 4 | Pick one provisional cost table from `design/mechanics/resolve-and-d20.md` for the arc, labelled prototype |

## 7. Week-by-week outline

| Weeks | Work | Gate at the end |
|---|---|---|
| 1 | E0 snapshot, printed cards, dry run of session 1; decisions D1–D3 | E0 threshold |
| 2–3 | Write session 2; play it with the E0 group; decisions D2 and D6; itch.io page (text-only, free) | E0 group returns for session 2 |
| 4–5 | Write session 3 and the advancement sheet; E1 cohort A sessions 1–2; open the E2 GM call | Cohort A returns for session 2 |
| 6–7 | Cohort A session 3; cohort B sessions 1–2; stranger-runnable kit published to E2 GMs | Cohort A retention and continue request |
| 8–9 | Cohort B session 3; E3 newsletter ad; E2 sessions 1 arriving; day-14 check-ins | E1 threshold |
| 10–11 | Optional session 4 for a continuing cohort; E2 day-28 and drop-off check-ins; E3 replication posts | E3 read-out |
| 12–13 | E2 read-out (session 3 counts); E4 opt-in read-out; write up results and update [06-economics.md](../../research/market/06-economics.md) with measured retention | Day-90 decision (D4) |

**Founder time.** About 10–14 hours a week, the extra over a one-shot plan being the writing of sessions 2 and 3. **Cash.** About $200–$500 expected, with a $1,000 ceiling: printing, at most one newsletter ad, and optional printed kits.

**Timing caveat.** Campaign evidence is slower than one-shot evidence. Some E2 tables will not reach session 3 by day 90. Report them as "in progress", not as failures, and extend the read-out rather than lowering the gates.
