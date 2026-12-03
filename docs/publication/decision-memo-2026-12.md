# Decision memo: how Aevor should reach players and sell

2026-12-03 · **Proposed for owner decision**. Changes no approved design decision. Evidence is in [`research/market/`](../../research/market/README.md); the operating plan is the [90-day validation plan](90-day-validation-plan.md).

**Revised 2026-12-03** after the owner confirmed that **Aevor is designed for long-running campaigns, not occasional play**. The first version targeted GMs who run occasional one-shots. This version targets groups choosing their next campaign and measures whether tables *keep playing*. A one-shot is now only the doorway into a campaign.

## The question

What is the most credible way for a prospective player to discover Aevor, get a group to start playing it, and create a sale? And what can we test cheaply before committing substantial money or production time?

## Answer in one paragraph

**Get groups to start a Chicago campaign and find out whether they come back, before selling anything.** The GM chooses, buys, learns and schedules the game, so put in front of GMs a free, bounded opening for a campaign rather than a full book: a **three-session starter arc**. It opens with *The Warehouse That Remembered* and ends at a section boundary, where Resolve turns into advancement and the campaign's larger mystery opens. Run it yourself for strangers online first. Then hand it to GMs who have never met you. The number that matters is **how many tables play session 3 and ask for what comes next**. Sell the next chapter of the campaign (~$8, digital first) only when that evidence exists. Treat a core book and crowdfunding as later steps that convert an audience of campaign tables you have built.

## Why "campaign" changes the plan

- **It is a harder sale, and a more valuable one.** A one-shot asks a group for an evening. A campaign asks it to replace its main game for months. The top reasons groups refuse new systems are "limited time to learn new rules" (51.3%), "resistance to change" (38.8%) and "large investment in time/money" (25.0%) (informal EN World poll, 2025, n≈80). A campaign raises all three.
- **The research already pointed this way, and the first version underweighted it.**
  - On StartPlaying, **70–80% of daily bookings are campaigns**; one-shots are 20–30% (StartPlaying, 2023).
  - Sly Flourish advises judging a game over **at least about two sessions** and agreeing a **fixed 6–8 session run**, because "players are often more willing to try something when they know it isn't the new thing forever".
  - An EN World poster calls one-shots "terrible for group buy-in to try out a system".
- **Aevor's most distinctive mechanics only show up over sessions.** In the design, Resolve is both the heroic push *and* the experience spent on permanent advancement at section boundaries, and unspent Resolve carries forward (`design/mechanics/resolve-and-d20.md`). Characters are built from life histories, and knowledge and reputation networks grow (`design/reusable-engine-and-life-history.md`, `design/mechanics/knowledge-reputation-networks.md`). A one-shot shows none of this.
- **The competitive gap is clearer in campaign terms.** Call of Cthulhu expects attrition: over a campaign, investigators die or go mad and are replaced (Pulp Cthulhu softens this). Aevor's approved tone of human agency means investigators who *last and grow*. That is a nameable reason to switch for a campaign. It is not a reason to switch for one evening.

## The decision

| Element | Recommendation | Why |
|---|---|---|
| **Primary audience** | **GMs choosing their next campaign**, reached online first. Three groups: (a) groups between campaigns or finishing a D&D campaign who want a different genre; (b) investigative-horror GMs who want a 1920s campaign where investigators survive and grow; (c) online and paid campaign GMs | The GM is the usual buyer and learner (EN World poll: the DM bought the books at 47.9% of tables, old and small). "Between campaigns" is the occasion when groups try new systems (Sly Flourish). Changing genre and system together raises willingness to learn rules (segment 3 in [01](../../research/market/01-audience-segments.md)) |
| **Who is no longer primary** | GMs who only want an occasional one-shot. Conventions and one-shot events are now **discovery** only, because they cannot show whether a group keeps playing | CoC is installed by 6.41% of Foundry users but is the most-played system for only 1.05%. Many keep it for occasional play, which is the opposite of what Aevor needs (inference) |
| **Lead offer** | A **free three-session starter arc**: *The Warehouse That Remembered* as session 1, two new sessions that continue it, characters players keep, one shared 60-card set to print, and preview rules. It ends at a section boundary with Resolve advancement and a hook into the campaign | A bounded commitment ("three sessions, then decide") answers the time objection without hiding that this is a campaign game. Only session 1 is drafted. **Writing sessions 2 and 3 is the main production work of the quarter** |
| **Positioning** | P1 **"The Chicago campaign: investigators who last"**: a 1920s occult campaign where cases can't stall and characters grow instead of being used up. P2's "horror with hope" is its tone | For a campaign, the switching reason is what the table gets *over months*. Aevor's candidates: persistent, growing characters; investigations that don't stall; a shared card that keeps scenes varied across many sessions |
| **Acquisition route** | **Play-led.** Founder-hosted online three-session arcs for strangers, then GM cold starts. A newsletter text ad and an itch.io page only feed the play step | Only these routes show whether tables *return*. No case study shows a cold launch working without years of free play first |
| **Sales format** | Staged and serialised: free starter arc → **~$8 paid Chapter 2** (PDF plus optional POD) → further chapters and a core book once retention is shown → crowdfunding only after gates. Cards: **one shared set per table, free to print**, with an optional POD deck | A campaign table can buy again, but only if it keeps playing. See the retention table below |
| **Investment** | **90 days: ≤ $1,000 cash (about $200–500 expected) and 10–14 founder hours a week** (higher than for a one-shot, because two sessions must be written). At day 90, if the gates pass: Chapter 2 at about **$5k** base (range $0.9k–$10k depending on art) | See [06-economics.md](../../research/market/06-economics.md) |
| **First experiment** | **Week 1:** write a one-page preview-rules snapshot, print the 60 card texts, and run *The Warehouse* with 3–5 adults you know, timing each scene. Before they leave, ask whether they will come back next week for session 2 | Every route assumes the game can be learned in one session and that people want a second. **No human playtest is recorded anywhere in the repository** |

## What the campaign economics say

Arithmetic from the model (`campaign` view in [`model/model-output.md`](../../research/market/model/model-output.md)). The retention rates are **assumed for testing**, not forecasts.

| Share of tables that go on to buy the next paid chapter | Tables that must start the free arc for Chapter 2 to break even (base) | Expected paid chapters per started table (4-chapter horizon) |
|---|---|---|
| 30% | about 2,860 | 0.43 |
| 50% | about 1,720 | 0.94 |
| 70% | about 1,230 | 1.77 |

Two conclusions:

- **Retention, not the first session, decides the business.** Moving retention from 30% to 70% cuts the tables needed by more than half and quadruples what each started table is worth. That is why the 90-day plan measures sessions 2 and 3, not just completion.
- **Every chapter must be cheap to make.** At base costs a single $8 chapter needs about 860 buyers to break even however loyal the tables are. Reusing the card set, characters, layout and art across chapters is what makes a serialised campaign viable.

## What the first week decides

- **Strong:** session 1 finishes in **150 minutes or less**, at least three players name a card or Resolve moment unprompted, and **at least three say they will come back** for session 2. In week 2, start writing sessions 2 and 3 and open sign-ups for hosted arcs (copy in plan §4).
- **Weak:** the session overruns, stalls, nobody mentions the mechanics, or nobody wants to come back. In week 2, fix that scene or the snapshot and rerun before recruiting strangers.
- **Misread:** if players call it "D&D with cards" or "Call of Cthulhu", rewrite the positioning copy before any ad.

These friends are a rehearsal. Their willingness to return is weak evidence, but their unwillingness would be a strong warning.

## Why the runner-up lost

**Runner-up: a small crowdfunding campaign for a physical core book and card deck**, the path many indie RPGs take. A campaign game makes a core book more natural, so this is closer than before, but it still loses.

- **The audience isn't there yet.** Cold 1920s-occult launches in the comparison set drew 30–335 backers. Southside Experience (1920s Chicago, cards) was cancelled at $2. Coven & Crucible's first campaign reached 22% of its goal. Every breakout in the set (Mothership, Ironsworn, Lancer, Delta Green) had one to twenty years of audience first.
- **Funded can still mean short.** At an $8,000 goal the base case loses **$16,750**: net funds of $7,135 against a 500-unit print run, fulfilment and creative costs. It also leaves 397 unsold units. Base break-even is **735 backers**, which at third-party follower-to-backer rates of 15–35% means **2,100–4,900 followers before launch**.
- **Physical cards add risk.** Jiangshi, the closest structural match, won an ENNIE and still saw its 2024 reprint campaign cancelled at 56% of goal.
- **AI art is penalised hardest exactly here.** A 2026 study of Kickstarter's mandatory disclosure found AI-involved projects raised **39.8% less** with **23.9% fewer backers**. Explicit disclosure softens the penalty but does not remove it.

**Evidence that would reverse this choice:**

1. About 2,000 or more engaged followers or list members.
2. At least 50 stranger-run tables, with a majority playing session 3 and asking for more.
3. A posted or quoted landed cost below about $10 for book plus deck.
4. Human-made art in hand.

With all four, a modest crowdfunding campaign for the core book becomes the right *conversion* step.

**Also considered and rejected:**

- *A one-shot-led launch* (this memo's first version). It is cheaper to produce, but it attracts groups looking for an evening, hides Resolve advancement, and cannot tell you whether anyone will keep playing.
- *Digital-first core book now.* Same break-even, two and a half times the cash at risk of a single chapter, and nothing yet shows strangers will play past session 1.
- *Conventions first.* Convention slots are one-shots, which makes them discovery rather than validation. The 2027 Midwinter and Gary Con GM deadlines have passed. Games on Demand at Gen Con 2027 remains the best convention target, with a sign-up for the online arc at the table.
- *Leading with cards (P3).* It addresses the smallest segment (Savage Worlds is 0.83% most-played on Foundry) and raises cost questions that need a product decision first.

## The most consequential uncertainty

**Whether strangers will come back for sessions 2 and 3 and want the campaign to continue.** No human session of any Aevor ruleset is recorded, and every route and every break-even figure depends on retention. The second-largest uncertainty is **what the campaign is**: only session 1 exists, and the Chicago amulet mystery that might be its spine is not written in either repository. The next near-term decision is **art**:
- all 37 inventoried pieces are unapproved AI-generated candidates;
- several of the most credible venues refuse AI content (EN World news, Rascal's imagery, many itch.io jams);
- AI content makes a product ineligible for the ENNIEs;
- DriveThruRPG labels it and lets buyers filter it out;
- under the US Copyright Office's 2025 position, purely AI-generated images cannot be copyrighted, so others could reuse them.

## Decisions requested from the owner

| # | Decision | Recommendation |
|---|---|---|
| D1 | Art in public assets | Use no AI imagery publicly. Text, typographic and public-domain material for the 90 days; human art for the paid product |
| D2 | The campaign spine and its opening | Open with *The Warehouse That Remembered* as session 1. Decide by week 2 whether sessions 2–3 lead into the amulet mystery or another arc, because they have to be written now |
| D3 | Cards in the first offer | One shared, printable 60-card set per table; leave per-player decks undecided |
| D4 | Funding Chapter 2 | Decide at day 90 against the plan's retention gates |
| D5 | Table platform for hosted sessions | Discord plus card images, unless Aevor Virtual gets real card text and a host in time |
| D6 | Characters in the starter arc | Pregenerated characters that players name, adjust and *keep*, until life-history creation is ready to test |

## What is already true and what is not

**Available today:**
- the approved tone of human agency;
- the approved d20 + Resolve direction, including Resolve as advancement at section boundaries (numbers prototype);
- the two-deck card architecture;
- the drafted *Warehouse* scenario and its 60 card texts;
- a card generator;
- Aevor Virtual, built and CI-tested.

**Not available:**
- sessions 2 and 3 of a starter arc;
- a written campaign spine (the amulet mystery is not in either repository);
- tested advancement costs (the Resolve document lists hoarding and uneven progression as untested);
- a stranger-runnable kit;
- a public rules snapshot (the 0.1 baseline still uses 2d6);
- any artwork approved for publication;
- a live website;
- a deployed Aevor Virtual (its starter package has placeholder cards);
- any human playtest data.

The full audit is in [00-existing-work-and-asset-readiness.md](../../research/market/00-existing-work-and-asset-readiness.md).
