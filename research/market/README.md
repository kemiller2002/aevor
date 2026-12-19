# Aevor market research (2026-12)

Supporting research for the [decision memo](../../docs/publication/decision-memo-2026-12.md) and the [90-day validation plan](../../docs/publication/90-day-validation-plan.md). The research asks one question: what is the most credible way for a prospective player to discover Aevor, get a group to try it, and create a sale, and what can be tested cheaply before committing substantial money or production time?

**Status:** proposed research, compiled 2026-12-03 and **revised the same day** after the owner confirmed that Aevor is designed for long-running campaigns. The audience, offer, positioning and validation plan now target groups choosing their next campaign and measure retention; files that predate the correction carry a dated revision note. It changes no approved design decision. Nobody was contacted, no ad was bought, nothing was published, and no relationship with any person or organisation named here exists or is implied.

## Files

| File | Contents |
|---|---|
| [00-existing-work-and-asset-readiness.md](00-existing-work-and-asset-readiness.md) | What already exists: approved, proposed, implemented and public-ready status for the 1927 setting, human agency, d20 / cards / Resolve, the Chicago amulet mystery, art, website and Aevor Virtual |
| [01-audience-segments.md](01-audience-segments.md) | Behavioural audience segments; what buyers infer from cards; AI-art risk; why a GM switches systems for a 1920s game; second-session barriers; buyer-language quotes |
| [02-comparison-set-and-launch-cases.md](02-comparison-set-and-launch-cases.md) | 18 comparison releases (plus 10 supplementary), including disappointments; 6 deep cases (Mothership, Ironsworn, Jiangshi, Delta Green, Candela Obscura, Lancer) and a Moonshine mini-case |
| [03-routes-to-market.md](03-routes-to-market.md) | The discovery-to-referral chain, routes to market compared, and a ranked shortlist of 12 opportunities |
| [04-opportunity-register.md](04-opportunity-register.md) | 48 named venues, programs, newsletters, podcasts and conventions with dated sources and policy constraints |
| [05-positioning.md](05-positioning.md) | Three positioning hypotheses, the GM pitch, demo moments and the card questions a product page must answer |
| [06-economics.md](06-economics.md) | Guide to the economics model, results, the funded-but-short crowdfunding case, prospect counts and sensitivity |
| [06b-fees-and-costs-sources.md](06b-fees-and-costs-sources.md) | Every fee and cost input with its source, date and evidence type |
| [sources.md](sources.md) | Evidence labels, personally verified sources, and sources that could not be opened |
| [model/](model/) | The editable economics model: `assumptions.json`, `aevor_model.py`, `aevor-economics.xlsx`, `build_workbook.py`, `check_workbook.py`, and generated `model-output.md` / `.csv` |

## Methods

- **Repository audit.** The Aevor design, research and website repositories were read to establish what is approved, proposed, built and public-ready.
- **Web research.** Delegated research passes gathered public sources. The claims the recommendation depends on most were then opened and checked directly ([sources.md](sources.md)).
- **Economics model.** All inputs live in `assumptions.json` with downside, base and upside values. The Python model is written as pure functions over immutable inputs. The workbook is generated from the same inputs with live formulas, recalculated in LibreOffice, and checked against the Python model (99 of 99 values matched on 2026-12-03).
- **No borrowed conversion rates.** Other publishers' conversion figures appear only as context. The audience counts use conversion rates *assumed for testing*, and the 90-day plan measures Aevor's own.

## Evidence labels

Every claim is labelled as a public fact, a self-report, a third-party report, an estimate or an inference. Crowdfunding totals are gross pledges. See [sources.md](sources.md) for the full key.

## Rerunning the model

```bash
cd research/market/model
python3 aevor_model.py      # writes model-output.md and model-output.csv
python3 build_workbook.py   # regenerates aevor-economics.xlsx
python3 check_workbook.py   # needs LibreOffice; compares the workbook with the Python model
```

Edit `assumptions.json`, or the blue input cells in the workbook, to test other prices, costs or print runs.
