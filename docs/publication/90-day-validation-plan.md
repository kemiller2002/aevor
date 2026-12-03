# 90-day validation plan

Status: **proposed for owner approval**, 2026-12-03. It is the operating plan behind the [decision memo](decision-memo-2026-12.md). Evidence: [`research/market/`](../../research/market/README.md). Every threshold below is a **proposed management decision**, not an empirical benchmark; no published benchmark exists for Aevor's funnel. Nothing in this plan has been started. No one has been contacted, no ad bought, and nothing published.

## 0. Rules that apply throughout

- **Consent.** Research participation (timings, debriefs, flags) is adults (18+) only and follows `aevor-virtual/docs/research/recruitment.md` and `docs/privacy/participant-statement.md`. Consent is recorded per person and per purpose, and play never depends on it.
- **Marketing opt-in is a separate choice.** It covers "tell me when the paid adventure is out" and uses a different form and list from research consent. Never combine them, pre-tick them, or require either to play.
- **Minors.** Collect no data from anyone under 18, informal family feedback included (WEB-HOME-015). Any session with minors is a demonstration only.
- **Public material.** Use no AI-generated imagery in any public asset until the owner decides the art question (§6, decision D1). Use typographic layouts, the card generator's line icons, or verified public-domain 1920s material.
- **No fabricated social proof.** No invented player counts or testimonials (WEB-HOME-012), no fake release dates, and no implied relationship with any venue.
- **Rules label.** Every rules text carries the "preview rules" label (WEB-LAUNCH-014).

## 1. The funnel being measured

| Stage | Unit | Definition | Recorded where |
|---|---|---|---|
| Discovery | person | Clicked a tagged link or joined from a post | Link-tag counts (itch.io page analytics or a link shortener) |
| Sample | person | Downloaded the kit or signed up for a hosted session | itch.io downloads; session sign-up list |
| GM commitment | GM | Said "I will run this" and gave a target week | Commitment log (pseudonymous ID) |
| Scheduled | table | A date is set with players | GM check-in |
| Completed | table | The session reached a scene-4 ending | GM debrief or founder log |
| Purchase intent | customer | Opted in to the paid-adventure announcement, or answered the intent question "yes" (weak evidence) | Marketing list (separate); debrief |
| Referral / second session | table | Asked for or ran another session, or shared the kit with another GM | Debrief; check-in at day 28 |

**Counting rules.** One GM with four players is **1 commitment, 1 table, and up to 5 people**. A download proves only a sample, not play. A founder-run session is a **table** but not a **stranger-run** table: report the two separately.

## 2. Experiments

### E0. Dry run with available assets (week 1)

| Field | Plan |
|---|---|
| Hypothesis | *The Warehouse That Remembered* can be played to an ending in about 2 hours from a one-page rules snapshot, and players will name a card or Resolve moment unprompted |
| Asset | A one-page "Preview rules 0.2" built from `design/mechanics/playtests/integrated-01.md` (d20 + capability, natural 15+ extension, Resolve max(10, d20), one World card per exchange, hand of 3). The 24 World and 36 Agency card texts printed on plain card stock. 5 pregenerated roles. The founder as GM |
| Audience | 3–5 adults the founder already knows. This is a rehearsal, **not acquisition evidence** |
| Channel | Personal invitation |
| Cash / labor | $0–20 printing / ~10 hours (snapshot 4, prep 2, play 2.5, notes 1.5) |
| Primary measure | Minutes per scene; completed (yes/no); count of rule lookups; unprompted mentions of a card or Resolve when each player is asked to "describe the game in one sentence" |
| Threshold | Completed in ≤ 150 minutes **and** ≥ 3 players mention a card or Resolve moment |
| Strong | Week 2: make the kit stranger-runnable and open E1 sign-ups |
| Weak (stalls, overruns, no one mentions the mechanics) | Week 2: fix the stalled scene or the snapshot and rerun E0. Do not recruit strangers yet |
| Inconclusive (fewer than 3 players turned up) | Rerun within 7 days |

### E1. Play-led: founder-hosted sessions for strangers (weeks 2–7)

| Field | Plan |
|---|---|
| Hypothesis | Strangers who sign up for a free 2-hour occult one-shot finish it, want more, and the GMs among them want to run it themselves |
| Asset | E0 kit; online table (Discord voice plus shared card images, or Aevor Virtual run locally by the founder after its placeholder cards are replaced) |
| Audience | Adults looking for one-shots; segments 1, 4 and 6a in [01-audience-segments.md](../../research/market/01-audience-segments.md) |
| Channel | r/lfg (message the moderators first per the third-party rule summary) and a free StartPlaying listing (check its current listing rules first); copy in §4 |
| Cash / labor | $0–50 / ~6 hours per session × 6–8 sessions |
| Primary measure | **Completed sessions ÷ scheduled sessions**; share of participating GMs who ask for the kit to run it themselves ("GM pull") |
| Secondary | Sign-up → show-up rate; play-again rating (1–5); whether each player can repeat one of the three promised fixes in their own words (§3); which P1/P2 message drew each sign-up |
| Threshold (proposed) | ≥ 6 sessions completed **and** ≥ 30% of participating GMs ask for the kit **and** median play-again ≥ 4/5 |
| Strong | Proceed to E2 with the GMs who asked |
| Weak | Interview 3 participants; revise the scenario's teaching path; rerun 2 sessions before E2 |
| Inconclusive (fewer than 4 sessions filled) | Recruitment is the problem, not the game: try a second channel (Chicago groups if local, or a design Discord) before judging |

### E2. Play-led: GM cold start (weeks 5–11)

| Field | Plan |
|---|---|
| Hypothesis | A GM who has never met the founder can read the kit, schedule a session within 30 days and run it to an ending |
| Asset | **Stranger-runnable kit**: read-aloud text, GM guidance, clue map, five pregens, printable 60-card set, preview rules, a 10-minute "how to run this" page, a debrief form. *This is the main production work of the quarter* |
| Audience | 15–20 adult GMs: E1 GMs who asked, plus a playtest call in communities that allow it ([03-routes-to-market.md](../../research/market/03-routes-to-market.md) rank 2) |
| Cash / labor | $0–150 (optional printed kits) / ~2.5 hours per GM recruited and debriefed |
| Primary measure | **Commitment → completed within 30 days** |
| Secondary | Prep time reported by the GM; points where play stalled; card and Resolve use; second-session interest; GM's one-sentence description of the game |
| Learning why GMs never scheduled | At day 14 and day 28 after commitment, one optional message with three questions: (1) "Have you scheduled it?" (2) If not, "What got in the way?", choosing among: couldn't find players / not enough time to prepare / rules unclear / group preferred our usual game / cards were a hassle / lost interest / other (free text). (3) "Would anything make it easier?" No reminder after day 28. Answers go in the research log **only with research consent**; otherwise only the scheduled yes/no is kept |
| Threshold (proposed) | ≥ 40% of committed GMs complete within 30 days **and** ≥ 50% of completed tables want a second session |
| Strong | Commission the staged zine (decision D4) |
| Weak, with "rules unclear" or "prep" as the top reason | Fix the kit; repeat with 10 new GMs |
| Weak, with "couldn't find players" or "group prefers our usual game" | A market problem, not a kit problem: lean on hosted sessions (E1) and conventions, and revisit positioning |
| Inconclusive (fewer than 10 commitments) | Extend recruitment 3 weeks; do not change the kit yet |

### E3. Fiction-led versus play-led acquisition, same audience and offer (weeks 6–10)

| Field | Plan |
|---|---|
| Hypothesis | For GMs in indie-RPG channels, an invitation to *play* (a hosted session this week) produces more GM commitments per visitor than an invitation into the *fiction* (a short in-world case file) |
| Offer | Identical behind both links: the free kit, plus an optional hosted session |
| Assets | **Fiction-led**: a ~600-word in-world case file (dockworker's missing-person report, a ledger page, the witness's statement), ending "Run the case: free". **Play-led**: "Play a complete 1927 occult case free this week, 2 hours, no prep: grab a seat or the kit". Both text-only |
| Audience and channel | One paid text ad in **The Indie RPG Newsletter** (7,772 subscribers, self-reported) carrying **both** calls to action with separately tagged links. Readers in the same issue choose between them, so audience, week and offer are held constant. The same two messages alternate weekly in E1's community channels as a replication |
| Cash / labor | Ad cost unknown (not posted; cap at $150 or skip if higher) / ~8 hours writing and setup |
| Primary measure | **GM commitments (E2 stage) per 100 visits**, by link |
| Threshold (proposed) | A route "wins" if it yields ≥ 2× the other's commitments per 100 visits **and** ≥ 10 commitments in total across both |
| Strong | Lead the itch.io page and future ads with the winning frame |
| Weak (both under 1 commitment per 100 visits) | The channel isn't reaching GMs; drop paid newsletters for now |
| Inconclusive | Default to play-led, because it is directly measurable and supported by the Daggerheart pro-GM and convention evidence |

### E4. Purchase signal without a product (weeks 9–12)

| Field | Plan |
|---|---|
| Hypothesis | Players who completed a session will opt in to hear about a paid adventure at a stated price |
| Asset | End-of-debrief marketing opt-in on a **separate** form: "A second Chicago case is planned at about $8 (PDF). Want one email when it's out?" plus an optional "would you buy it" question. Commerce stays deferred (WEB-EXP-023) |
| Primary measure | Opt-ins ÷ completed players; opt-ins from GMs ÷ completed GMs |
| Threshold (proposed) | ≥ 25% of completed players and ≥ 40% of completed GMs opt in |
| Caveat | Stated intent overstates purchases. Treat this as a necessary condition, not proof |

## 3. Positioning used in the tests

These come from [05-positioning.md](../../research/market/05-positioning.md). They are not approved brand copy.

- **P1 (lead), the Chicago case.** "A complete 1927 Chicago occult case your group can learn, play and win in one evening: no dead ends, no prep beyond reading it once." Headline: *One night in 1927 Chicago. Something in the warehouse remembers.*
- **P2, horror with hope.** "An occult-adventure RPG where knowledge, preparation and nerve let ordinary people beat the supernatural." Headline: *The impossible is not inevitable.*
- **The three fixes testers should repeat.** (1) The case can't stall: clues come from asking. (2) A shared card changes what each moment rewards. (3) Resolve lets you pull off the impossible when it counts.
- **Demonstration moment** (illustrative, prototype numbers). Stabilising the anchor at difficulty 25 under *A Fragile Balance*: 11 + 5 + 3 = 19, then spend Resolve and roll 7, which counts as 10, for 29.

## 4. Pitch for the highest-priority opportunity

The opportunity is **founder-hosted online one-shots via r/lfg and a StartPlaying listing** (rank 1). Draft copy follows. **Do not post** until E0 passes, the venue's current rules have been checked by hand, and the art rule in §0 is met.

> **[Online][Free] Aevor: a 1927 Chicago occult case, one-shot, 2 hours (preview rules)**
> A dockworker vanished from a riverside warehouse. Lights burn there after closing. Someone scratched an impossible diagram into the loading door.
> Aevor is a new tabletop RPG in which ordinary people win against the supernatural through what they know and what they prepare. One d20 each, five ready-made characters, and a shared card that changes what each moment rewards. No experience needed; I'll teach in ten minutes.
> I'm the designer and I'm testing it with new players. It's free, adults 18+, and voice is optional but helpful. Afterwards there's an optional short feedback form, separate from any mailing list. Times: [two slots]. Reply or message me for a seat.

**Smallest asset.** The E0 kit and a voice room. Nothing else.
**Ask.** A seat, nothing more. **Offer.** A complete, free evening.
**Relationship.** None is implied. StartPlaying is a marketplace listing, and r/lfg is community participation.

## 5. Minimal measurement plan

| What | Tool | Owner | Retention |
|---|---|---|---|
| Link visits by message and channel | Tagged links (`utm_source`, `utm_content=p1|p2|fiction|play`) to the itch.io page | Founder | Aggregate counts only |
| Funnel log | One spreadsheet: pseudonymous ID, segment (GM or player, self-described), source tag, stage dates, completed (yes/no), play-again rating, the three-fix check | Founder | Delete identifiers after 12 months unless the participant consented to longer |
| Session observations | Aevor Virtual research tools (consent per seat) or a paper log: scene times, lookups, card plays, Resolve spends | Founder | As consented |
| Marketing opt-ins | A real email service, added only after the owner approves one (WEB-EXP-020) | Founder | Until unsubscribe |

**Weekly review, 30 minutes.** Look at the funnel counts by stage and the top non-scheduling reason. Make one decision for next week.

## 6. Owner decisions this plan needs

| # | Decision | Needed by | Recommendation |
|---|---|---|---|
| D1 | Art in public assets: AI candidates vs typographic / public domain vs commissioned human art | Before any public post (week 2) | No AI imagery in public assets. Text, typographic and public-domain material for the 90 days; commission human art only for the paid product ([01](../../research/market/01-audience-segments.md) §B) |
| D2 | First public scenario: *The Warehouse That Remembered* vs writing the Chicago amulet mystery | Week 1 | The Warehouse: it is drafted. The amulet mystery is not in the repository |
| D3 | Cards for the first offer: one shared, printable set per table | Week 2 | Approve; per-player physical decks stay undecided |
| D4 | Fund the staged zine at day 90 (base ~$5k cash, range ~$0.9k–$10k) | Day 90 | Only if E1 and E2 meet their thresholds |
| D5 | Hosting Aevor Virtual for sessions vs Discord plus card images | Week 2 | Discord for E1 unless the Virtual starter package gets real card text and a host in time |

## 7. Week-by-week outline

| Weeks | Work | Gate at the end |
|---|---|---|
| 1 | E0 snapshot, printed cards, dry run; decisions D1–D3 | E0 threshold |
| 2–3 | Make the kit stranger-runnable (draft); first 2 E1 sessions; itch.io page (text-only, free) | ≥ 2 sessions completed |
| 4–5 | E1 sessions 3–6; open the E2 GM call | E1 threshold (≥ 6 completed, GM pull) |
| 6–7 | E1 sessions 7–8; E3 newsletter ad; E2 commitments arriving | — |
| 8–10 | E2 check-ins at days 14 and 28; E3 replication posts | E3 read-out |
| 11–12 | E2 read-out; E4 opt-in read-out | Day-90 decision (D4) |
| 13 | Write up results; update [06-economics.md](../../research/market/06-economics.md) with measured rates | — |

**Founder time.** About 8–12 hours a week. **Cash.** About $200–$500 expected, with a $1,000 ceiling: printing, at most one newsletter ad, and optional printed kits.
