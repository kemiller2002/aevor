# Sources, evidence labels and verification log

All web sources were accessed on 2026-12-03. Nobody was contacted, no quote was requested, no account was created, and nothing was bought or published.

Each file keeps its own full source list next to the claims it supports:

| File | Where its sources are |
|---|---|
| [01-audience-segments.md](01-audience-segments.md) | Inline links on every claim; buyer-language quotes give post dates |
| [02-comparison-set-and-launch-cases.md](02-comparison-set-and-launch-cases.md) | Part 4, "Full source list" |
| [04-opportunity-register.md](04-opportunity-register.md) | §6, "Sources" |
| [06b-fees-and-costs-sources.md](06b-fees-and-costs-sources.md) | A URL on every fee and cost row; inaccessible items listed at the end |
| [00-existing-work-and-asset-readiness.md](00-existing-work-and-asset-readiness.md) | Repository paths in `kemiller2002/aevor` and the website/virtual repository as audited on 2026-12-03 |

## Evidence labels

Labels vary slightly between files but mean the same things:

| Label | Meaning |
|---|---|
| **Public fact / DATA / POSTED / PF** | Published by the vendor or organisation itself, or a public record such as a Kickstarter total |
| **Self-report / 3PE** | A creator's or publisher's own statement about their results, relayed by them or by an interview |
| **3P** | A third-party report that was not checked against the original |
| **Estimate / EST** | An assumption chosen for this research; no quote or data behind it |
| **Inference** | A conclusion drawn from the evidence, not stated by any source |
| **ARITH** | Arithmetic on posted figures; the working is shown |

Crowdfunding totals are **gross pledges**, not profit or revenue.

## Sources opened and checked personally

The research files were compiled by delegated web-research passes. The claims below carry the most weight in the recommendation, so I opened them directly on 2026-12-03 and checked the wording or numbers.

| Claim used | Source | Result |
|---|---|---|
| Disclosed AI involvement associated with 39.8% lower funds raised and 23.9% fewer backers on Kickstarter | Wang & Liang, arXiv 2602.15698 (abstract), https://arxiv.org/abs/2602.15698 | Confirmed in abstract. Not specific to tabletop RPGs |
| ENNIE Awards: products containing generative AI are ineligible from the 2025–26 cycle | https://ennie-awards.com/?p=2899 | Confirmed |
| Call of Cthulhu installed by 6.41% of Foundry users but the most-played system for 1.05%; Savage Worlds 0.83% most-played | https://foundryvtt.com/article/year-in-review-2026/ | Confirmed. Foundry users only, not the whole market |
| "Limited time to learn new rules" the top reason groups refuse a new system (51.3%) | EN World poll thread cited in 01 | Confirmed. Informal, self-selected poll |
| DM buys the books at 47.9% of tables; "one player" 0% | EN World poll cited in 01 | Confirmed. Old (2013) and small (n = 48) |
| Games on Demand focuses on small-press and indie games run by volunteer GMs | https://gamesondemand.github.io (and gamesondemand.org) | Confirmed |
| ttrpg.in (Indie RPG Newsletter) ad wording | https://ttrpg.in/about/ | Confirmed. The ad copy is the vendor's own marketing |
| Rascal will never show AI-generated imagery | https://rascal.news/ethics/ | Confirmed ("AI-generated… imagery… will never appear on Rascal") |
| Daggerheart reached #2 on StartPlaying in its launch month | StartPlaying blog post cited in 01 | Confirmed. StartPlaying is a paid-GM platform, so this reflects paid and online GMs |

## Sources that could not be opened

These were blocked to automated access (HTTP 403, a bot checkpoint or a login wall). Figures from them came from search-engine excerpts or third parties and are labelled that way in the files.

- **Kickstarter** project pages and the full fee page.
- **Kicktraq.**
- **BackerKit** project and pricing pages.
- **Most DriveThruRPG and DriveThru Partners help pages.** The public `tools.drivethrurpg.com` and `tools.drivethrucards.com` calculators were used instead.
- **Reddit.**
- **YouTube** (channel subscriber counts are third-party, undated).
- **Free RPG Day publisher pages** (freerpgday.com, behind a Vercel checkpoint). The 2026-12-16 publisher sign-up deadline in [04](04-opportunity-register.md) is therefore **unverified** and must be checked before it is relied on.

## Not available publicly

These are needed for a fully confident model and are listed in detail in [06b](06b-fees-and-costs-sources.md) under "Not verified publicly":

- private sales figures for any comparable game;
- quickstart-to-purchase conversion rates;
- current DriveThruRPG sales distributions (the last public snapshot is from 2019);
- offset print, fulfilment and distributor quotes.

The model uses labelled estimates for these, and the 90-day plan is designed to measure Aevor's own conversion rather than borrow anyone else's.
