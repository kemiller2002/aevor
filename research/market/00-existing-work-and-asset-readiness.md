# Existing work and asset readiness for marketing

Research pass: 2026-12-03. Sources: `kemiller2002/aevor` main at `bec07eb` (2026-12-02) and `kemiller2002/aevor-virtual` main at `1959007` (2026-12-02), read directly. This document records what Aevor can show prospective players today, what the founder would still have to finish, and which earlier decisions the marketing work must respect. It changes no approved design decision.

## 1. What already exists on marketing and publication

The repository has no earlier publication, pricing, sales-channel or economics research for the real-world product. (`research/economics/` holds in-world 1927 economics, not business economics.) The nearest material is a set of website specifications written 2026-12-01 and 2026-12-02:

| Document | What it already settles or proposes | Status in the document |
|---|---|---|
| `docs/website/player-acquisition-and-homepage.md` | Newcomer-first homepage; primary call to action is a 3–5 minute playable introduction with no signup; no newsletter gate or payment before learning the game; no fabricated reviews or release dates; informal feedback kept separate from the adults-only research pilot | Requirements; headline copy explicitly "not final" |
| `docs/website/commercial-identity-and-art-direction.md` | Position as **supernatural adventure**, not exclusively horror or exclusively 1927 Chicago; emotional promise "discovery, danger, wonder, ingenuity, meaningful agency and lasting victories"; three headline candidates; three homepage concepts (adventure-, mystery-, character-led) to be compared | "Proposed for owner review"; no brand approved |
| `docs/website/first-impression-release-gate.md` | Launch scope: identity, homepage, short demo, guide, sample characters, usable starter, GM setup. Defer commerce, newsletter and virtual integration unless ready. Block release on misleading claims or incomplete starter | Proposed |
| `docs/website/starter-adventure-requirements.md` | **The Warehouse That Remembered** is the proposed first public starter. "The separate Chicago amulet campaign remains distinct." Free download, no account; 90–120 minutes is an *untested* target | Specification; "not a completed downloadable adventure" |
| `docs/website/remaining-experience-roadmap.md` | Priority order: first playable release → world depth and retention → commercial infrastructure. WEB-EXP-023: commerce deferred until product, pricing, fulfillment, rights, refunds and legal obligations are established; no fake checkout | Proposed |
| `docs/website/original-artwork-policy.md` | Owner directive (2026-12-02): all published art must be independently created for Aevor; no claim of copyright protection or legal clearance from AI generation; rights review before commercial release | **Owner directive (mandatory)** |
| `aevor-virtual/docs/research/recruitment.md`, `docs/privacy/participant-statement.md` | Research pilot is adults (18+) only; no age data collected; research consent is per seat and per purpose, optional, and never a condition of play | Owner decision DF-AEVOR-2026-0019 (2026-12-01) |

**Findings worth retaining.** (1) The playable demo comes before any signup or payment. (2) Supernatural adventure is the frame, with Chicago 1927 as the first setting. (3) No fabricated social proof. (4) Commerce is deliberately deferred. (5) Research consent is kept separate from marketing. This research keeps all five.

**Stale or unexamined assumptions.**
- The homepage specification's main audience is "newcomers including teenagers" (the owner's 17-year-old son). That is a reasonable informal test audience, but no evidence shows that teenagers new to RPGs choose or buy RPGs. Segment 1 of [01-audience-segments.md](01-audience-segments.md) finds that a GM usually chooses the game. The homepage should serve the GM first and give the newcomer path second place.
- The website specifications assume a large first release: identity, guide, sample characters, starter, demo, GM hub. The question of how a stranger *finds* the site is never addressed. The specifications contain no acquisition channel beyond search and sharing.
- The specifications treat cards as a homepage showcase item (WEB-HOME-006). They never ask what a buyer infers about cost and components. That question is open (see [01-audience-segments.md](01-audience-segments.md) §A "Cards").

**Unanswered questions this pass addresses.** Who chooses the game; which channel reaches them; what to sell, in what format and at what price; whether cards are physical; what to test first.

## 2. The five product claims in the brief, verified against the repositories

Status vocabulary: **Approved** (owner decision recorded), **Proposed** (written direction awaiting decision), **Implemented** (exists as a working artifact), **Public-ready** (could be shown to strangers today without misleading them).

| Claim | Approved? | Implemented? | Public-ready today? | Evidence |
|---|---|---|---|---|
| 1927 setting with occult crime, adventure, discovery, danger | **Partly.** The owner wants a "recognizable historical 1927" (`design/cosmology/magic-adoption-and-commercialization.md`). Chicago 1927 is the working setting in every scenario, the art queue and roughly 30 historical research passes. However, `design/campaigns/opening-ritual.md` says "Chicago, 1927 is an illustrative location and date, not an approved setting decision," and the README says "No setting title or cosmological premise is finalized" (working title *The Black Accord*). | Extensive historical research; no player-facing setting text | **No.** There is no public setting page and no approved title. | README; `research/history/**` |
| Knowledge, preparation and ingenuity give ordinary people a meaningful chance | **Yes.** "Accepted owner decisions" in `design/setting/tone-and-human-agency.md`: humans can fight supernatural threats and win, with Grimm-fairy-tale tone rather than cosmic nihilism. This is reinforced by approved `human-history.md` and `victory-and-diversity-of-challenge.md`. | Reflected in scenario design (no forced combat, multiple victory routes) | **Yes as a message.** It needs a concrete play example to land. | as cited |
| Fast d20 encounters, shared encounter cards, customizable personal cards, spendable Resolve | **d20 + Resolve: approved direction**, numbers prototype (`design/mechanics/resolve-and-d20.md`, 2026-11-29). **Shared World deck + personal Agency cards: approved as "maximum two deck types"** (`two-deck-architecture.md`, 2026-11-30). **Customizable personal decks: a design goal, explicitly *not* a decision that each player has a separate physical draw pile.** **"Fast": a provisional target only** (player action < 30 s); never measured. | Written prototype rules (`integrated-01.md`); Monte Carlo simulations; 6 prototype card SVGs and a generator | **Only as a clearly labelled preview.** The frozen 0.1 baseline (`design/playtest/aevor-0.1.md`) still uses **2d6**. The Aevor Virtual starter package r5 uses 2d6 presets and **placeholder card text** ("Provisional card 1 … replace with Aevor card text"). There is no single public rules snapshot (required by WEB-LAUNCH-014). | as cited |
| Chicago introductory mystery: seven former adventurers, a stolen amulet, people who cannot leave the city | **Not found in either repository.** The only traces are the sentence "the separate Chicago amulet campaign remains distinct" and two unapproved artwork candidates titled *Broken Amulet in an Explorer's Study* and *The Amulet of Ancient Secrets* (`docs/art/review-reconciliation-2026-12-02.md`). | **No written scenario** | **No.** It exists only as a concept outside the repository. | grep of both repositories for "amulet", "seven former", "cannot leave" |
| Original painterly artwork, public website, virtual playtest tool | **Art:** creative direction approved for one character (Eleanor Voss V001–V003: face and painterly style; clothing outstanding). **Publication approval: none** (`docs/art/approval-register.json`). **Website:** requirements only. **Virtual tool:** owner-directed build. | **Art:** 37 manifest entries (24 candidate, 6 awaiting review, 6 in revision, 1 rejected); 150-item queue, 120 still planned; binaries are kept outside the repository. All entries checked were produced with OpenAI image generation. **Website:** the GitHub Pages custom domain configured for this repository returned GitHub's "Site not found" 404 on 2026-12-03. **Aevor Virtual:** 114 of 119 pilot requirements tested in CI. `docs/operations/deploy.md` states: "Nothing here has been run against a real host." | **No for all three.** No art is approved for publication. No site is live. The virtual tool has never been deployed and its starter package uses placeholder cards. | as cited |

### Additional readiness facts that bear on marketing

- **No human playtest is recorded anywhere.** Every playtest and experiment document ends with a variant of "Human playtest not performed" or "No claims of human enjoyment from synthetic runs." This is the largest gap: every acquisition route below assumes a table can enjoy the game in its first session, and nothing yet shows that.
- **The most complete playable scenario is *The Warehouse That Remembered*** (`design/mechanics/playtests/integrated-01.md`): four scenes, five pregenerated roles, 24 World and 36 Agency card texts, and difficulty numbers. It is an outline that a designer could run, not a document a stranger could run. *The Bell Beneath the City* is written for the superseded 2d6 baseline.
- **Card count in the current prototype:** 24 World + 36 Agency = 60 cards, drawn from **two shared piles** (`integrated-01.md`), not per-player decks. This matters commercially: one 60-card set per table is a very different product from one set per player (see the economics model).
- **AI-generated art is a commercial constraint, not only a style question.** The owner's policy already forbids claims of copyright protection from AI generation and requires rights review before commercial release. [01-audience-segments.md](01-audience-segments.md) §B "AI art" records how storefronts, crowdfunding platforms, awards and communities currently treat AI art.

## 3. What can demonstrate Aevor today versus what must be finished

| Can be shown privately to invited adults this week | Needs founder work before showing strangers |
|---|---|
| A designer-run session of *The Warehouse That Remembered* with printed prototype cards (the founder as GM) | A one-page rules snapshot reconciling d20/Resolve/cards (0.1 still says 2d6) |
| The six prototype card SVGs plus the 60 card texts in `integrated-01.md`, printable on paper | A stranger-runnable scenario: read-aloud text, GM guidance, pregenerated sheets, clue graph |
| Aevor Virtual run locally (`./dev run`) for a remote session the founder hosts, after the r5 placeholder cards are replaced with real card text | A deployed Virtual host (the owner's deployment steps are still outstanding) |
| The premise and the tone promise as text | Any artwork cleared for public use (none is cleared) |
| | The Chicago amulet mystery (not written) |
| | A public website (not live) |

**Consequence for this research.** Any recommendation that needs public art, a live site, a deployed Virtual host or the amulet scenario carries a production dependency, and each document marks it. The first-week action in the [90-day plan](../../docs/publication/90-day-validation-plan.md) uses only the left column.
