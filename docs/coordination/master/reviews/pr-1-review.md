# PR #1 review: "Establish Aevor design and publication governance"

Lane F review, 2026-12-19. Read-only. This is a recommendation to the owner; nothing was merged, closed or edited.

Evidence labels used below: **measured** (read directly from a ref or the GitHub API today), **inference** (my reading of what the measured facts imply).

## 1. What the PR is (measured)

Source: `gh api repos/kemiller2002/aevor/pulls/1`, `.../pulls/1/files`, `.../pulls/1/commits`, `.../compare/main...design/publication-foundations`, retrieved 2026-12-19. The branch is not in the local clone, so file contents were read with `gh api "repos/kemiller2002/aevor/contents/<path>?ref=design/publication-foundations"`.

| Fact | Value |
|---|---|
| Head | `design/publication-foundations` @ `a40b61c1` |
| State | open, not draft; no reviews, no comments |
| Commits | 9, dated 2026-11-29 12:13Z to 2026-11-30 17:02Z |
| Size | 9 files added, 192 lines, 0 deletions, 0 modifications |
| Position against main | 9 ahead, **701 behind** (`status: diverged`) |
| Mergeability | `mergeable: true`, `mergeable_state: clean` (all nine paths are new) |

Files added:

| Path | Lines | What it establishes |
|---|---|---|
| `governance/DESIGN-CONSTITUTION.md` | 35 | v0.1 "governance baseline authorized; individual proposals remain provisional". Creative principles, gameplay direction, provisional timing targets, canon tiers, status labels (APPROVED / PROPOSED / RESEARCH / OPEN / SUPERSEDED / REJECTED), proposed publication safeguards |
| `governance/MASTER-DEVELOPMENT-REGISTER.md` | 60 | 26 workstreams AV-01 to AV-26, six roadmap gates, candidate product portfolio, open commercial decisions |
| `governance/COMMERCIAL-DIRECTION.md` | 6 | Records an owner endorsement dated 2026-11-30 of "boutique, low-overhead, digital-first publishing", crowdfunding only after demand and fulfilment readiness. States it is "strategic, not approval of specific prices, budgets, licenses, vendors or expenditures" |
| `governance/PRODUCT-LED-DISTRIBUTION.md` | 3 | Records an owner endorsement dated 2026-11-30: viability "must not depend on conventions" |
| `governance/DISTRIBUTION-EXPERIMENTS.md` | 2 | "Owner-approved strategy; experiments proposed". No spend or outreach authorized |
| `research/publishing/INITIAL-ASSESSMENT.md` | 27 | IP and publishing research; queue PUB-01 to PUB-08 |
| `research/publishing/ECONOMICS-AND-STRATEGY.md` | 24 | Illustrative unit economics, price hypotheses, budget stages |
| `research/publishing/MARKETING-AND-DISTRIBUTION.md` | 25 | Experiments MKT-01 to MKT-10 |
| `research/publishing/market-baseline-2026-11-30.md` | 10 | Kickstarter baseline; protocol ECO-01 to ECO-18 |

## 2. Does main already contain equivalent or newer decisions?

**No file on main duplicates these nine.** `git ls-tree -r --name-only origin/main | grep -E '^(governance|research/publishing)'` returns nothing (measured, main @ `51a14ea`). The identifiers AV-nn and PUB-0n appear nowhere on main, in PR #3 or in PR #55 (`git grep`, measured). So the PR is not superseded as a set of files. It is superseded, in part, in substance:

| PR #1 content | Newer material | Relationship |
|---|---|---|
| Master Development Register (AV-01..26), every row "Open / reconcile existing work" | `docs/coordination/MASTER-AGENT.md` on main (2026-12-19) defines lanes A–F and a master ledger on `coordination/aevor-master` (`docs/coordination/master/STATUS.md`, `work.json`) | **Superseded as the live register** (inference). Two parallel registers with different IDs would compete. The status column is three weeks stale: e.g. AV-05 "Core mechanics — open" although `design/mechanics/resolve-and-d20.md` is an approved direction dated 2026-11-29 |
| "Open commercial decisions: artwork sourcing and disclosure" | `docs/ai-transparency-and-public-positioning.md` (approved 2026-12-03); `docs/website/original-artwork-policy.md` ART-ORIG-001..019 (2026-12-02 to 2026-12-12) | **Decided since.** PR #1 lists as open what main now governs |
| Research sections on economics, fees, channels, crowdfunding baseline | PR #3 `research/market/06-economics.md`, `06b-fees-and-costs-sources.md`, `model/` (2026-12-03) | **Superseded in depth** (but PR #3 is itself an unmerged draft; see section 4) |
| Publication safeguards: "Track rights and provenance for every external asset" | `docs/art/asset-manifest.json`, `approval-register.json`, ART-ORIG-006 | Implemented more fully on main |
| Status labels and "decision ID, rationale, provenance" rule | Main uses per-area owner-decision queues (`docs/website/development/owner-decision-queue.md` OD-WEB-nnn; `research/history/equipment-1927/owner-decisions.md` OD-EQ-nn; `design/magic/cosmology-decision-register.md`) | Compatible in spirit; PR #1's central "decision register" (an "Immediate action") was never created and practice went another way |
| Three recorded owner endorsements of 2026-11-30 (digital-first, product-led, convention-independent) | **Not recorded anywhere on main** (`git grep` for "product-led", "digital-first" style direction in `docs/`, `design/` finds no equivalent decision record) | **Unique to PR #1.** This is the part that would be lost by closing without salvage |
| Design Constitution's creative principles | Spread across `design/setting/tone-and-human-agency.md`, `design/foundational-design-principle.md`, `design/cosmology/*` on main | Overlapping; no single constitution exists on main |

## 3. Conflicts with later owner decisions

| Later decision (main) | PR #1 text | Finding |
|---|---|---|
| **Campaign-first, OD-EQ-19** (`design/campaign-first-play.md`: "designed for long-running campaigns, not occasional one-shot play") | Register gate 3: "complete introductory ritual adventure"; AV-17 "Ritual scenario and complete vertical slice"; "Prefer validating a small complete starter experience" | **No direct contradiction, but silent on it.** AV-15 "Campaign" is listed as just one of 26 streams. The first-adventure choice is stale: the current first candidate is *The Warehouse That Remembered* (`MASTER-AGENT.md` line 9), not the ritual scenario |
| **d20 over the frozen 2d6** (`design/mechanics/resolve-and-d20.md`, approved direction 2026-11-29; `design/playtest/aevor-0.1.md` frozen 2d6) | Constitution names no die. "One primary roll for ordinary actions"; "finite spendable Resolve ... potentially after outcomes. Exact timing and economy require testing" | **Compatible.** Nothing to change |
| **Two-deck architecture** (`design/mechanics/cards/two-deck-architecture.md`, approved 2026-11-30) | "Shared encounter card per exchange"; "Personal agency cards"; AV-08 "Encounter and agency decks" | **Compatible**, names differ (World/Agency are the current provisional names) |
| **Artwork policy** (ART-ORIG-001..019) and **AI transparency** (approved 2026-12-03) | "No assumption that AI-generated expression is protectable or accepted by marketplaces; assess policies before choosing distribution"; "artwork sourcing and disclosure" open | **Compatible but out of date.** PR #1 would re-open, on paper, a question the owner has since answered |
| **Setting** | Constitution: "The Black Accord remains a working setting title" | Stale risk. On main the phrase survives only in `README.md` (brainstorming section). Current public copy (`owner-decision-queue.md` OD-WEB-015) does not use it. Owner should confirm before it is written into a "constitution" |
| Convention stance | "Commercial viability must not depend on conventions" | **Consistent** with PR #3 (conventions "discovery only") and PR #55 |

Other issues found while reading (measured):

1. `governance/PRODUCT-LED-DISTRIBUTION.md` links to `https://github.com/kemiller2002/aevor/blob/design/publication-foundations/research/publishing/MARKETING-AND-DISTRIBUTION.md`. That URL breaks when the branch is deleted after merge.
2. `governance/COMMERCIAL-DIRECTION.md` links to a second repository (`kemiller2002/echelon-organization-administration`). Not verified reachable from here; if that repository is private, a public repo would carry a dead link.
3. Numbers that disagree with PR #3 (both are unmerged; neither is authoritative):
   - Digital contribution: PR #1 "$25 x 70% = $17.50"; PR #3 base $20 x 65% non-exclusive = $13.00 (`model/assumptions.json`).
   - Break-even: PR #1 "$5000 cash break-even 286 sales"; PR #3 base 866 sales on $12,420.
   - Kickstarter processing: PR #1 "3% and $0.30 per pledge" stated as fact from `kickstarter.com/help/fees`; PR #3 `06b` marks the exact US figure as third-party only because that page returned 403 (it still does today, 2026-12-19).
   - Price hypotheses: PR #1 core PDF $25–35; PR #3 tests $15/20/25.
4. PR #1's validation thresholds ("10 blind groups, at least 5 repeat sessions, 100 qualified email opt-ins") differ from PR #3's E1/E2 gates and PR #55's Test 1–3 group sizes. Three unmerged documents each propose different gates.
5. Experiment IDs `MKT-01..10` sit next to main's unrelated `GAP-MKT-10` (`owner-decision-queue.md` OD-WEB-010). Namespace near-collision, not a conflict.
6. `INITIAL-ASSESSMENT.md` notes "A root LICENSE fetch on main returned 404". Still true: `gh api repos/kemiller2002/aevor --jq .license` returns `null`, visibility `public` (measured 2026-12-19).

## 4. Recommended disposition

**Recommendation: close PR #1 as superseded, after salvaging two things into a small fresh PR based on current main.** Do not merge it as it stands; do not spend effort rebasing all nine files.

Why not merge as-is:
- It would add a second, stale master register (AV-01..26, all "open") beside the live master ledger, and a "constitution" that calls open a question (art sourcing and disclosure) the owner has since decided.
- It would put superseded illustrative economics on main ahead of PR #3's sourced model, with numbers that disagree.
- It carries one link that breaks on branch deletion and one cross-repository link of unknown visibility.

Why not simply close:
- It is the **only written record of three owner endorsements dated 2026-11-30** (digital-first boutique publishing; product-led, convention-independent distribution; evidence-gated spend). PR #3 and PR #55 both act consistently with those endorsements but neither records them. Losing the record would leave Lane F recommendations without a cited owner direction.
- The Design Constitution's creative principles are the most compact statement of tone and gameplay direction in the project, and nothing on main replaces it in one place.

What to salvage (drafts for the owner, not decisions):

| Keep | Form | Needed change |
|---|---|---|
| The three 2026-11-30 endorsements (`COMMERCIAL-DIRECTION.md`, `PRODUCT-LED-DISTRIBUTION.md`, `DISTRIBUTION-EXPERIMENTS.md`) | One short decision record under `docs/publication/` | Owner re-confirms the wording and date; remove the branch-pinned link; decide whether to keep the cross-repository link |
| `DESIGN-CONSTITUTION.md` | Either adopt as a dated v0.2 with a "decided since" appendix, or leave closed and rely on the per-topic design documents | Owner choice. If adopted: cite OD-EQ-19, the d20 direction, the two-deck decision, ART-ORIG and the AI transparency principle; settle the "Black Accord" sentence |
| PUB-01..08 research queue | Fold the still-open items into the Lane F gap list (`open-decisions.md`, `publishing-readiness-audit.md`) | PUB-01 (name search), PUB-03 (contributor/AI provenance terms) and PUB-07 (licensing package) are still open and are not tracked anywhere on main |

Drop: `MASTER-DEVELOPMENT-REGISTER.md` (replaced by the master ledger), `ECONOMICS-AND-STRATEGY.md`, `MARKETING-AND-DISTRIBUTION.md` and `market-baseline-2026-11-30.md` (replaced by PR #3; the Kickstarter 2024 tabletop figures are already in PR #3 `06b` section 2).

If the owner prefers the least work: merging is technically safe (purely additive, clean). In that case the minimum follow-up is a header on each of the nine files saying "historical baseline of 2026-11-30; see `docs/coordination/MASTER-AGENT.md` and the later owner decisions", plus the two link fixes.

## 5. Not verified

- Whether the three endorsements were given in the words recorded. PR #1 is the only source; it has no quoted owner statement, unlike later records (e.g. `approval-register.json` quotes the owner). Only the owner can confirm.
- Whether `kemiller2002/echelon-organization-administration` is public.
- The local clone is shallow, so the "701 behind" figure comes from the GitHub compare API, not from local history.
