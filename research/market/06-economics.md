# Launch economics: model guide, results and sensitive variables

Model files: [`model/assumptions.json`](model/assumptions.json) (every input, with labels), [`model/aevor_model.py`](model/aevor_model.py) (reference implementation, pure functions), [`model/aevor-economics.xlsx`](model/aevor-economics.xlsx) (editable workbook with live formulas), [`model/check_workbook.py`](model/check_workbook.py) (recalculates the workbook in LibreOffice and compares it with the Python model; **99 of 99 values matched on 2026-12-03**), and [`model/model-output.md`](model/model-output.md) (generated results). Fee and cost sources: [06b-fees-and-costs-sources.md](06b-fees-and-costs-sources.md). No vendor quotes were requested. Where only a quote would do, the input is a labelled estimate (EST). No other publisher's conversion rate is used as Aevor's.

```bash
cd research/market/model
python3 aevor_model.py          # regenerates model-output.md and model-output.csv
python3 build_workbook.py       # regenerates aevor-economics.xlsx from assumptions.json
python3 check_workbook.py       # recalculates the workbook with LibreOffice and checks it against the Python model
```

## 1. What is being modelled

All paths share one **commercial product scope** so they differ by format rather than content: the rules plus Chicago starter content, about 160 pages and 60,000 words, and one shared 60-card table set (24 World and 36 Agency), matching the current two-pile prototype. Every path assumes a free quickstart. The staged zine path replaces the product with a smaller paid adventure.

| Path | What is sold | Inventory | Cash at risk before revenue (base) |
|---|---|---|---|
| **Digital-first** | PDF on DriveThruRPG (70%), itch.io (20%), direct (10%); cards print-and-play | None | $12,420 |
| **POD hybrid** | Digital-first plus POD softcover (DriveThruRPG) and POD deck (DriveThruCards) | None | $12,500 |
| **Staged zine** (research-supported alternative) | A ~48-page paid adventure ($8 PDF / $15 POD) after the free quickstart; full product only after evidence | None | **$4,970** |
| **Crowdfunding with physical book and cards** | Kickstarter book + deck bundle, one print run, partner fulfilment | 500-unit minimum run | $13,020 before campaign funds arrive, plus manufacturing paid from the funds |

Cash is separated from **founder labor**, which is shown in hours. The "incl. founder labor" figures value an hour at `founder_hour_value` (an editable input; $25 by default), which is not a market rate.

## 2. Results (base case unless stated)

### Contribution per sale by channel

| Channel | Downside | Base | Upside | Why |
|---|---|---|---|---|
| DriveThruRPG PDF ($20) | $9.75 | **$13.00** | $16.25 | 65% non-exclusive royalty |
| itch.io PDF | $12.76 | $17.12 | $21.47 | 10% share + ~2.9% + $0.30 |
| Direct PDF (Payhip + Stripe) | $13.51 | $18.12 | $22.72 | 5% + 2.9% + $0.30 |
| POD softcover ($35, print $12.36) | $11.14 | $14.72 | $20.57 | 65% of (price − print cost) |
| POD 60-card deck ($18, print $10.70) | $2.80 | **$4.75** | $7.93 | Cards are a convenience product, not a profit line |
| Retail bundle via distributor ($50 MSRP) | −$5.21 | **$1.27** | $8.63 | 60% distributor discount against ~$17.73 landed cost |
| Direct physical bundle (own fulfilment) | $10.47 | $27.52 | $44.35 | Postage zone dominates the downside |

### Break-even by path

| Path | Case | Contribution / sale | Fixed cash | Founder hours | Break-even sales | Incl. founder labor |
|---|---|---|---|---|---|---|
| Digital-first | downside / base / upside | 10.73 / **14.34** / 17.94 | 25,780 / **12,420** / 4,800 | 740 / 535 / 420 | 2,403 / **866** / 268 | 4,127 / 1,799 / 853 |
| POD hybrid | downside / base / upside | 10.15 / 13.61 / 17.55 | 25,930 / 12,500 / 4,850 | 755 / 545 / 425 | 2,554 / 919 / 276 | 4,413 / 1,920 / 882 |
| Staged zine | downside / base / upside | 4.26 / 5.79 / 7.42 | 10,015 / **4,970** / 860 | 430 / 310 / 235 | 2,353 / 859 / 116 | 4,879 / 2,197 / 907 |

**Context for these unit counts.** DriveThruRPG's bestseller metals start at 51 sales (Copper), 251 (Electrum) and 501 (Gold). The last public catalogue distribution (2019, old) had 72% of products below 51 sales and about 3% at Gold or above ([06b](06b-fees-and-costs-sources.md) §9). Base-case digital break-even (866 sales) would put Aevor around the top 3% of that catalogue.

The staged zine does **not** lower the number of sales needed; smaller products earn less per sale. It cuts the **cash at risk while demand is unknown** by 60% (base $4,970 vs $12,420), and to $860 in the upside case where art is public-domain or typographic. That makes it the right format for a validation phase, not a growth plan.

### Crowdfunding: funded but short

Base case with an $8,000 goal, in the range of comparable 1920s-occult indies (Moonshine $10k, Fellowship of the White Star $8k):

| Line | Amount |
|---|---|
| Backers needed to hit the goal | 172 (103 physical) |
| Gross pledged incl. shipping | $8,000 |
| − Kickstarter 5% + processing 3% + $0.30 per pledge | −$576 |
| − Failed payments (3%, EST) | −$197 |
| − Pledge manager on shipping collected (3.5% + 2.9%) | −$93 |
| **Net funds received** | **$7,135** |
| Manufacturing: 500-unit minimum run at $17.73 landed + proofs | −$9,015 |
| Fulfilment and postage (103 orders at $3.20 + $15 blended) | −$1,883 |
| Creative costs (editing, art, layout, rights…) | −$11,920 |
| Campaign costs, replacements, support | −$1,067 |
| **Cash result** | **−$16,750** |
| Unsold stock left over | 397 units ($7,031 at landed cost, sellable only if demand appears) |

Even if the creative costs are treated as already paid, the campaign still loses **$4,830** at its goal, because a 500-unit print run is sized for demand that has not been demonstrated. The campaign "succeeds" on Kickstarter and leaves the founder with a cash shortfall and a garage of stock.

| Backers | Downside | Base | Upside |
|---|---|---|---|
| 100 | −35,948 | −18,907 | −8,437 |
| 200 | −34,061 | −15,929 | −4,485 |
| 335 (Moonshine's backer count) | −31,513 | −11,908 | +851 |
| 500 | −28,399 | −6,994 | +7,373 |
| 1,000 | −20,049 | +5,591 | +23,700 |
| **Break-even backers** | **3,530** | **735** | **314** |

## 3. Working backward from break-even to audience

The prospect counts use **conversion rates assumed for testing (0.5%, 1%, 2%, 5% of qualified prospects who see the paid offer)**. These are not forecasts, and no public figure exists for quickstart-to-purchase conversion ([06b](06b-fees-and-costs-sources.md) §8). A qualified prospect is someone in a target segment who saw the offer, usually a GM.

| Path (base) | Break-even sales | Prospects at 0.5% | at 1% | at 2% | at 5% |
|---|---|---|---|---|---|
| Digital-first | 866 | 173,270 | 86,635 | 43,318 | 17,327 |
| POD hybrid | 919 | 183,756 | 91,878 | 45,939 | 18,376 |
| Staged zine | 859 | 171,710 | 85,855 | 42,928 | 17,171 |

For crowdfunding the relevant conversion is **pre-launch follower to backer**. Third-party figures are 15–35% ([06b](06b-fees-and-costs-sources.md) §8; other creators' data, not Aevor's). Base break-even of 735 backers therefore implies roughly **2,100–4,900 followers before launch** (735 ÷ 0.35 and 735 ÷ 0.15). The comparable cold launches drew 30–335 backers in total.

**Tables, not just sales.** If each sale is one GM who runs the game for four players, break-even in the digital base case means about 866 activated tables, roughly 4,300 players. The 90-day plan measures how many of these tables a given number of prospects actually produces.

### Campaign retention (added 2026-12-03)

Aevor is designed for long-running campaigns, so a table that keeps playing can buy again, and a table that stops after one session never buys. The model's `campaign` view (Python only; inputs in `assumptions.json` under `campaign`) treats the free starter arc as chapter 1 and the first paid chapter as chapter 2, bought once per continuing table by the GM. **The retention rates are assumed for testing, not forecasts or other publishers' data.**

| Retention to the next paid chapter | Tables that must start the free arc for Chapter 2 to break even (downside / base / upside) | Expected paid chapters per started table (4-chapter horizon) | Contribution per started table (base) |
|---|---|---|---|
| 30% | 7,843 / **2,862** / 386 | 0.43 | $2.46 |
| 50% | 4,706 / **1,717** / 232 | 0.94 | $5.43 |
| 70% | 3,361 / **1,227** / 165 | 1.77 | $10.26 |

Formulas: tables to start = chapter break-even sales ÷ retention; expected paid chapters = r + r² + r³ + r⁴ (ARITH).

What this shows:
- **Retention is the largest lever after conversion.** Going from 30% to 70% cuts the tables needed by 57% and quadruples what each started table is worth. It is cheap to measure: count who comes back for sessions 2 and 3.
- **Loyalty does not lower a single chapter's break-even.** At base costs every $8 chapter still needs about 860 buyers. A serialised campaign works only if each chapter after the first is much cheaper to make, reusing characters, cards, layout and art. Model later chapters with a lower `creative_costs` override when that is decided.
- **Not modelled:** players buying their own copies, a core book sold to continuing tables, and retention that varies by chapter. Each would raise the value of a retained table; none has evidence yet.

## 4. The variables that most change the recommendation

| Variable | Range tested | Effect | How to test cheaply |
|---|---|---|---|
| **Prospect-to-purchase conversion** (unknown) | 0.5–5% | A 10× swing in the audience needed | Funnel measurement in the 90-day plan: discovery → sample → scheduled → completed → purchase intent |
| **Campaign retention** (unknown) | 30–70% to the next paid chapter | Tables needed for a chapter to break even: 2,862 → 1,227 (base) | Count returns for sessions 2 and 3 in the hosted arcs and GM cold starts |
| **Creative cash, especially illustration** | Art $1,700–$11,000; total $4,600–$24,780 | Removing the $4,300 base art budget cuts digital break-even from 866 to 566 sales; the downside art budget raises it to 1,333 | Founder decision on art (see §5). Test a typographic / public-domain cover in the fiction-led test |
| **PDF price** | $10–$30 | Break-even 1,744 → 576 sales | Offer the same paid adventure at two price points later; not in the first 90 days |
| **Print run size** (crowdfunding) | 250–2,000 units | At 300 backers, cash result goes from −$9,155 (250) to −$37,041 (2,000) | Avoid committing to a run until pre-orders exist; POD first |
| **Bundle pledge** | $40–$70 | Break-even backers 982 → 541 | Only after an audience exists |
| **Postage per physical backer** | $10–$22 | At 300 backers, −$12,033 → −$14,236; less sensitive than run size | Charge shipping in a pledge manager at actual zone rates |
| **Retail channel** | — | $1.27 base contribution per unit, negative in the downside | Not viable unless the landed cost falls well below a fifth of MSRP (the 5× rule of thumb) |

**Which assumption would flip the recommendation?** Measured conversion and retention. If the 90-day tests show strangers returning for sessions 2 and 3, asking to continue, and stating purchase intent, the audience needed falls and the full digital or POD product becomes worth funding. Crowdfunding becomes viable only with a pre-launch following in the low thousands. Nothing in the current evidence supports that within a year.

## 5. Cards: required, optional, printable or deferred

A commercial and gameplay trade-off that **requires an owner decision**. The two-deck architecture is approved, but per-player physical decks are explicitly undecided.

| Option | Buyer cost per table | Publisher economics | Gameplay / approval implication |
|---|---|---|---|
| **Required physical, one shared set per table** | +$10.70 POD (DriveThruCards 60 cards + tuck) or ~$4.85–$6.75 manufactured (MakePlayingCards 72-card band at 500/250) | Raises the bundle cost; retail unviable | Matches the prototype; adds a purchase step before first play |
| **Required physical, one personal Agency deck per player** | 5 × (36 cards $4.68 + tuck $2.90) = **$37.90** extra per 5-player table via POD | Multiplies component cost; Jiangshi- and Torg-style SKU friction | Not decided by design; would make the first session much costlier |
| **Optional physical, printable free (recommended for launch)** | $0 (about 7 sheets at 9 cards a sheet), or an optional $18 POD deck | $0 cost; the optional deck earns $4.75 base | Requires a free print-and-play file and a card-size spec (WEB-CARD-GEN-007) |
| **Deferred to digital (Aevor Virtual)** | $0 | Hosting cost (not priced) | Virtual is not deployed; its starter package still has placeholder cards |

The research ([01](01-audience-segments.md) §A) shows buyers ask "do I need a deck per player?" and "can I print them?". Daggerheart answered both with free printable cards and VTT support. The recommended first offer is **one shared set per table, free to print**, with the optional POD deck as a convenience.
