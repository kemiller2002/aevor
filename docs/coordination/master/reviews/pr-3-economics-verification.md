# PR #3 economics verification

Lane F review, 2026-12-19. Read-only. Ref checked: `origin/claude/aevor-sales-marketing-research-c4uifn` @ `1c59f673` (PR #3, open draft). Nothing here is a pricing decision or a forecast.

Labels: **measured** = reproduced or read by me today; **self-reported** = stated by PR #3 and not independently checked; **estimate** = an input PR #3 itself labels EST; **inference** = my reading.

## 1. Reproduction

Commands (run in a scratch directory; the model's two inputs were copied out of the PR ref with `git show`, nothing in the repository was touched):

```bash
W=/tmp/claude-0/s/847921103658/scratchpad/laneF-work/model
R=origin/claude/aevor-sales-marketing-research-c4uifn
for f in aevor_model.py assumptions.json model-output.md model-output.csv check_workbook.py build_workbook.py; do
  git -C /home/user/aevor show $R:research/market/model/$f > $W/$f.orig; done
cp $W/aevor_model.py.orig $W/aevor_model.py; cp $W/assumptions.json.orig $W/assumptions.json
cd $W && python3 --version && python3 aevor_model.py > run-stdout.txt; echo exit=$?
diff model-output.md model-output.md.orig && echo MD_IDENTICAL
diff model-output.csv model-output.csv.orig && echo CSV_IDENTICAL
sha256sum model-output.md model-output.md.orig model-output.csv model-output.csv.orig
```

Output:

```
Python 3.13.18
exit=0
MD_IDENTICAL
CSV_IDENTICAL
ba05212f9d22e85bf14dff179b3f1c5ebb37c31f5a28235baf4df7fccf41bfb6  model-output.md
ba05212f9d22e85bf14dff179b3f1c5ebb37c31f5a28235baf4df7fccf41bfb6  model-output.md.orig
4292aea675ca840d2d399c7b6ac0cc38a598f116f5dfe89ce105ca47f8684bdb  model-output.csv
4292aea675ca840d2d399c7b6ac0cc38a598f116f5dfe89ce105ca47f8684bdb  model-output.csv.orig
```

Workbook cross-check (the committed `aevor-economics.xlsx`, recalculated by LibreOffice):

```bash
git -C /home/user/aevor show $R:research/market/model/aevor-economics.xlsx > $W/aevor-economics.xlsx
cd $W && cp check_workbook.py.orig check_workbook.py && python3 check_workbook.py
```
```
99 of 99 workbook values match the Python model.
exit=0
```

**Result (measured): the model reproduces byte-for-byte**, and the workbook agrees with it on all 99 compared values, matching the claim in `research/market/06-economics.md`. `build_workbook.py` was not re-run (the committed workbook was checked instead).

## 2. Arithmetic behind the headline figures (measured, recomputed by hand from `assumptions.json`)

| Headline | Recomputation | Verdict |
|---|---|---|
| DriveThruRPG PDF $13.00 | 20 × (1 − 0.35) | matches |
| itch.io PDF $17.12 | 20 × 0.90 − 20 × 0.029 − 0.30 | matches |
| Direct PDF $18.12 | 20 × 0.95 − 0.58 − 0.30 | matches |
| Blended digital $14.34 | 0.7 × 13.00 + 0.2 × 17.12 + 0.1 × 18.12 = 14.336 | matches |
| Fixed cash $12,420 | editing 3,000 + sensitivity 720 + illustration 4,300 + cartography 500 + layout 2,400 + playtest 150 + rights 750 + site 100 = 11,920; + marketing tests 500 | matches |
| **"about 866 sales" break-even** | 12,420 ÷ 14.336 = 866.35 | matches |
| Landed unit cost $17.73 | book 12.36 × 0.88 (12% bulk discount at 500+) = 10.877; + MakePlayingCards 72-card band at 500 = 4.85 → 15.73; + packaging 0.50 + freight 1.00 + duties/warehousing 0.50 | matches |
| **"$1.27 per unit" retail at 60% discount** | 50 × 0.40 − 17.73 − 1.00 | matches |
| **"$13k base cash before funds"** (crowdfunding) | creative 11,920 + campaign costs 950 + proofs 150 = 13,020 | matches |
| **Chapter 2 "base ~$5k"** | zine creative 750 + 300 + 1,400 + 250 + 720 + 150 + 750 + 100 = 4,420; + marketing 500 + POD proofs 50 = 4,970 | matches |
| Staged zine $5.79 / 859 sales | 0.6 × 5.20 + 0.2 × 6.668 + 0.05 × 7.068 + 0.15 × (15 − 4.93) × 0.65 = 5.789; 4,970 ÷ 5.789 = 858.6 | matches |
| Retention table | expected paid chapters = r + r² + r³ + r⁴: 0.43 / 0.94 / 1.77; tables to start = 858.6 ÷ r: 2,862 / 1,717 / 1,227 | matches |
| "loses $4,830 at its goal even if creative costs are already paid" | −16,750 + 11,920 | matches |
| Unit-cost break tables (all 15 cells, three cases) | book cost less posted bulk discount + posted deck price at each break | all 15 match their stated construction |
| Editing $3,000 base | 60,000 × (3.5¢ + 1.5¢) | matches |

**No arithmetic error found in any headline figure.**

## 3. Modelling discrepancies found (inference from the code; none changes the recommendation)

1. **"Backers to hit the goal: 172" counts post-campaign shipping toward the Kickstarter goal.** `crowdfunding_path` divides the $8,000 goal by gross *including* shipping ($46.40 per backer), while the code comment and the fee logic say shipping is collected later in a pledge manager. On pledges alone the average is 0.6 × 50 + 0.4 × 20 = $38.00, so the goal needs about **211 backers**, and the cash result at that point is **−$15,615**, not −$16,750 (my run, `pr-3-sensitivity-check.py`). The memo's "funded but short" conclusion holds; the specific 172 / −$16,750 pair is internally inconsistent. Smallest fix: compute `backers_at_goal` on pledges only, or relabel the line "gross including shipping reaches $8,000".
2. **Platform fees are charged on failed pledges.** Fees are 8% of all pledges and failed payments are then deducted separately. Kickstarter's page says the fee is on "funds collected". Overstates fees by about $17 at the goal. Negligible.
3. **The prospect table's conversion base is not a measured quantity.** `prospects_required` divides break-even sales by 0.5–5%. PR #3 labels these "assumed for testing". Correctly labelled; listed here because the 173,270 / 17,327 prospect figures are the most quotable numbers in the document and are pure assumption.
4. **Upside case mixes two book formats.** `pod.book_print_cost.upside` is the 6×9 book ($8.35); the upside manufacturing break table still uses the large-format book ($12.36 × 0.88). Stated in the label, so not an error, but the upside landed cost is not the "smaller book" case a reader might assume.
5. **Retention applies from the free arc to chapter 2 as well.** "Expected paid chapters per started table" treats the step from the free starter arc to the first paid chapter with the same rate as chapter-to-chapter retention. A free-to-paid step usually behaves differently from paid-to-paid (inference); the model has one rate for both.

## 4. Fee and cost inputs checked against live pages

Retrieved 2026-12-19 with a web fetch tool (a small model summarises the page, so figures below are what the page text returned; I asked for verbatim quotes).

| # | Input (PR #3 `06b-fees-and-costs-sources.md`) | PR #3 value | Live page, 2026-12-19 | Status |
|---|---|---|---|---|
| 1 | itch.io revenue share and processing — https://itch.io/docs/creators/payments | default 10%, adjustable 0–100%; about 2.9% + $0.30 | "the default rate, 10%"; "from 0% to 100%"; PayPal and Stripe "$0.30 + 2.9%" | **Matches** |
| 2 | Kickstarter platform fee and processing — https://help.kickstarter.com/en-us/articles/16236674-what-are-the-fees | 5%; "roughly 3–5%" | "Kickstarter collects a 5% fee from the funds collected"; processing "(roughly 3-5%)". Page shows 18 November 2026 | **Matches** |
| 3 | Kickstarter exact US processing (3% + $0.30 per pledge) — https://www.kickstarter.com/help/fees | third-party only; page was 403 | **HTTP 403** again | **Unreachable.** Still unverified from a primary source; the model's `processing_fixed_per_pledge` 0.30 rests on a third party |
| 4 | Payhip — https://payhip.com/pricing | Free 5%, Plus $29 / 2%, Pro $99 / 0%; remits EU/UK VAT and US/Canada sales tax | Free Forever 5%; Plus $29, 2%; Pro $99, no fee; "automatically collects, reports and remits digital EU/UK VAT as well as US/Canadian sales tax" | **Matches** |
| 5 | Stripe US — https://stripe.com/pricing | 2.9% + 30¢ domestic; +1.5% international; +1% conversion | "2.9% + $0.30 per successful transaction for domestic cards". International and conversion surcharges not on the fetched page text | **Domestic matches; surcharges not confirmed** (not used by the model) |
| 6 | DriveThruRPG POD print cost — https://tools.drivethrurpg.com/pub_pod_cost.php | Standard colour softcover: Small 1.66 + 0.0418/pp; Large 1.74 + 0.0664/pp; bulk 3% / 7% / 12%; no discount on complimentary-copy orders | Small "1.66 + 0.0418 per page"; Large "1.74 + 0.0664 per page"; 100–249 3%, 250–499 7%, 500+ 12%; "don't apply to Complimentary Copy tool orders or Premium Color titles" | **Matches** (page still undated) |
| 7 | DriveThruRPG royalty 65% non-exclusive / 70% exclusive — https://help.drivethrupartners.com/hc/en-us/articles/12780816206871-Exclusive-vs-Non-Exclusive-Partner-Accounts | 65% / 70% (PR #3: "search excerpt; page 403") | **HTTP 403**. Web search the same day returns only secondary sources repeating 70% / 65% (payrequest.io, heartofdaggers.com, a creator Substack) | **Unreachable at the primary source.** Consistent with secondary reports; nothing dated 2026 |
| 8 | DriveThruRPG POD royalty formula — https://help.drivethrupartners.com/hc/en-us/articles/12780818127639-Earnings-on-Printed-Book-Sales | 65% / 70% of (retail − print cost) | **HTTP 403** | **Unreachable** |
| 9 | DriveThruCards card price — https://tools.drivethrucards.com/pub_podcard_cost.php | $0.13/card premium US poker; tuckbox +$2.90 | Page reachable but the price appears only after calculator interaction; no figure in the static text. Web search found no current confirmation | **Not verifiable by fetch.** The $10.70 deck cost and the $4.75 POD-deck contribution rest on PR #3's calculator session of 2026-12-03 (self-reported) |
| 10 | MakePlayingCards — https://www.makeplayingcards.com/design/custom-blank-card.html | "up to 72 cards": $20.50 / 15.80 / 11.95 / 10.55 / 8.35 / 6.75 / 4.85 / 3.60; "up to 55": $16.95 … $2.95; "up to 36": $13.85 … $2.40 | All three price series appear verbatim in the page's price rows today. The static HTML does not label which column belongs to which deck size (columns are not in deck-size order in the text) | **Values present; column mapping not confirmable by fetch.** PR #3's mapping is plausible (monotonic by deck size) |
| 11 | PrintNinja 54-card deck — https://printninja.com/card-calculator/ | $2.69 at 500, $1.94 at 1,000; "as of November 2, 2026" | $2.69 / $1,343 and $1.94 / $1,943; "Prices as of November 2, 2026" | **Matches** |
| 12 | BackerKit pledge manager — https://help.backerkit.com/article/649-frequently-asked-questions | 3.5% transaction fee on PM funds (Kickstarter-launched); 5% if BackerKit-launched; updated 2026-05-15 | "A 3.5% transaction fee is applied to all funds raised in Pledge Manager"; 5% for BackerKit-launched; last updated May 15, 2026 | **Matches** |
| 13 | BackerKit processing — https://help.backerkit.com/article/852-payment-processing-fees | 2.9% + $0.30 domestic, 4.4% international; updated 2024-09-20 | 2.90% / 4.40% / $0.30 flat; last updated September 20, 2024 | **Matches** |
| 14 | EFA rates — https://www.the-efa.org/rates/ | copyedit nonfiction 3.0–4.0¢, fiction 2.0–2.7¢; developmental 4.0–5.0¢ / 3.0–3.5¢; proofread 2.0–3.0¢ / 1.2–2.0¢; sensitivity 1.2–1.5¢ | Same ranges on the 2026 chart | **Source matches, but see note** |

Note on row 14 (**a labelling discrepancy in `assumptions.json`**, not in `06b`):
- The base editing line is "copyedit 3.5c + proofread 1.5c". 3.5¢ is inside the *nonfiction* copyediting range, but 1.5¢ is inside the *fiction* proofreading range (nonfiction is 2.0–3.0¢). If rules text is treated as nonfiction throughout, as `06b` itself suggests ("closest fit for rules text"), base editing is 60,000 × (3.5¢ + 2.5¢) = **$3,600**, not $3,000, and digital break-even moves from 866 to about 908 sales (inference).
- The sensitivity-reading label says "1.2-1.8c/word"; the live page and `06b` give 1.2–1.5¢ for sensitivity reading, with 1.5–1.8¢ only for the combined sensitivity-plus-authenticity service. The downside value ($1,080 = 1.8¢) is therefore the combined service.

Summary: **9 of 14 checks match the live page; 3 are unreachable (HTTP 403, as PR #3 reported); 2 are reachable but not confirmable without calculator interaction.** No live figure contradicts PR #3. Not re-checked: USPS Notice 123 rates, Gumroad, Shopify, PayPal, Gamefound, The Game Crafter, KDP.

One timing flag (inference): the base and downside postage inputs use the USPS **temporary peak** schedule, which `06b` says ends 2027-01-17. Any sale modelled after that date should use the base schedule; the model has no date on this input.

## 5. Which assumptions drive the result (measured from my own one-at-a-time runs of the PR's model; script: `pr-3-sensitivity-check.py`)

Digital-first, base case, break-even sales (base 866):

| Input (all labelled EST or 3P in `assumptions.json`) | Range in the file | Break-even range | Swing |
|---|---|---|---|
| Core PDF price (EST) | $15 – $25 | 1,158 – 692 | 466 |
| **Illustration** (3P rates × an estimated piece count) | $1,700 – $11,000 | 685 – 1,334 | **649** |
| Layout (3P per-page × 160 pp) | $800 – $4,800 | 755 – 1,034 | 279 |
| Channel mix (EST: 70 / 20 / 10) | all DriveThruRPG – all direct | 955 – 685 | 270 |
| Editing (POSTED rate × 60k words) | $1,800 – $5,100 | 783 – 1,013 | 230 |
| Rights and trademark review (EST "allowance only — no quote obtained") | $0 – $1,500 | 814 – 919 | 105 |
| DriveThruRPG exclusive 70% vs non-exclusive 65% | — | 826 vs 866 | 40 |

Staged zine (Chapter 2), base 859: illustration 617 – 1,221; rights review 729 – 988; layout 734 – 983; PDF price $6 – $12 gives 1,088 – 604.

Retail: the "$1.27" figure is highly sensitive to the distributor discount, which is a single third-party figure (McCoy 2024): 55% off gives $3.77, 50% off gives $6.27.

Reading (inference):
- **The result is driven by estimates, not by posted fees.** Platform fees are well sourced and move break-even by tens of sales. Illustration count and rate, price point, page count (160 pp drives layout and editing) and channel mix are assumptions and move it by hundreds.
- **Page count and word count are the hidden master inputs.** "About 160 pages and 60,000 words" has no manuscript behind it (see `publishing-readiness-audit.md`, rulebook outline). Editing, layout and print cost all scale with it.
- **The 70% DriveThruRPG weight is an estimate that makes the result worse** than any other mix; no evidence for the split is cited.
- **The rights-review allowance is the one line a professional quote could replace quickly.**

## 6. What is stale against the W1 packet and the campaign-first decision

W1 packet facts (measured): `design/playtest/candidate/` on `playtest/g1-warehouse-8e32c87` @ `57b9958`: `README.md`, `guide.txt`, `cards.json` (60 entries), `print.py`.

| PR #3 statement or input | Current state | Effect |
|---|---|---|
| Model scope: "one shared 60-card table set (24 World + 36 Agency)" | W1: 24 World + 36 Agency = 60 (`cards.json`; `print.py` asserts W×24, A×36) | **Still current** |
| **Card costs assume poker size** (DriveThruCards "US poker", MakePlayingCards 63×88 mm, PrintNinja poker) | W1 cards are drawn 180 × 306 pt = **2.5 × 4.25 in** (`print.py` line 51), six to a Letter sheet on ten sheets. Not poker size; PR #55 `SOURCES.md` line 69 notes standard sleeves do not fit | **Stale / unverified.** Every card price in the model ($10.70 POD deck, $4.85 manufactured, $2.69 offset) is for a size the current packet does not use. Either the cards are re-laid out to poker size (a design and legibility question) or new prices are needed. No price for a 2.5 × 4.25 in card was found |
| `06-economics.md` §5: free print-and-play costs "about 7 sheets at 9 cards a sheet" | W1 prints 10 sheets at 6 cards a sheet | Stale detail; the claim "$0 to the publisher" is unaffected |
| 90-day plan E0: "hand of 3", "5 pregenerated characters", rules "built from `integrated-01.md`" | W1: two Agency cards each, three Resolve, six role sheets (pages 7–12), d20 trial roll on page 1 | **Stale** (PR #55 `SOURCES.md` §4 already records this) |
| Week-1 gate "session 1 finishes in 150 minutes or less" | W1 guide: "Allow 90–120 minutes" | Gate is looser than the packet's own budget. Both are untested |
| Memo: "No ... public rules snapshot (the 0.1 baseline still uses 2d6)" | W1 pages 1–2 are a d20 trial snapshot (internal, "No human test or publication clearance") | Partly overtaken; still not public |
| Memo: "all 37 inventoried pieces are unapproved AI-generated candidates"; D1 "Use no AI imagery publicly" | Main: 221 manifest entries, 55 `publication_approved` for the noindex website only (`docs/art/asset-manifest.json`, `approval-register.json`); AI transparency principle approved 2026-12-03; owner attestation ART-ORIG-019 on 2026-12-12 | **Stale and now in tension with later owner decisions.** D1 as written would reverse what the owner has since done on the preview site. The commercial-release question (ART-ORIG-010) is still open. PR #3 does not cite the transparency document (`git grep`, measured) |
| Illustration line "Replaces the AI candidates" ($4,300 base human art) | Owner direction since: AI-assisted art with disclosure, each asset approved by hash | **The largest cost line assumes a path the owner has not chosen.** If AI art is used commercially, cash falls toward the "upside" case ($0–$1,700) but the channel penalties PR #3 documents apply instead (DriveThruRPG tag and promotion exclusion, ENNIE ineligibility, the reported Kickstarter disclosure effect). The model has no switch for this trade; it should have two labelled art scenarios |
| Lead offer: "free three-session starter arc" | Implementation queue row 8 (`docs/website/development/implementation-queue.md` on `coordination/aevor-master`): "Compare a four-part arc with the three-session proposal in PR #3 before selecting length"; PR #55 `DECISION.md` postpones the choice | **Undecided.** `campaign.paid_chapters_in_horizon = 4` and "Chapter 2 is the first paid product" depend on an arc shape not yet chosen |
| Campaign-first (OD-EQ-19) | PR #3 was revised for it on 2026-12-03 (memo header; `campaign` block in `assumptions.json`) | **Current.** But the core-book scope (160 pp) predates any campaign-book outline, and later-chapter costs are modelled as equal to chapter 2 (the document says so) |
| "Aevor Virtual ... starter package has placeholder cards"; "a live website" not available | A noindex preview is deployed (OD-WEB-002, OD-WEB-011); Virtual state is Lane E's | Partly stale; outside this lane |

## 7. Contradictions between PR #3, PR #55 and PR #1 (internal consistency only)

| Topic | PR #3 | PR #55 | PR #1 | Note |
|---|---|---|---|---|
| First ask of a group | Three-session arc | One evening, second evening offered at the table; arc length postponed (`DECISION.md` lines 72–77) | "Free independently runnable quickstart" | **Real disagreement between #3 and #55**, acknowledged in #55. Owner decision needed |
| Paid acquisition and purchase-intent tests (E3, E4) | In the 90-day plan | Postponed until the kit can be run cold | MKT-07 only after organic baseline | #55 and #1 agree; #3 is earlier |
| Retention definition | Session 2 with at least half of session-1 players | Reuses #3's definition, 28-day window | "at least 5 repeat sessions across groups" | Compatible |
| Gates and sample sizes | E1/E2 percentage thresholds; 15–20 GMs | 6 GMs per arm, counts not percentages | 10 blind groups, 100 opt-ins | Three different proposals; none approved |
| Conventions | Discovery only | Not researched | Viability must not depend on them | Consistent |
| Cards | "Printable 60-card set" taken as given | 60 hand-cut cards identified as the largest preparation load | "accessible printable cards" | #55 refines #3 |
| Contribution per digital sale | $13.00 (65%, $20) | not assumed | $17.50 (70%, $25) | #1 is superseded |

## 8. Not verified

- Kickstarter's exact US processing fee and DriveThruRPG's royalty and POD-royalty pages (HTTP 403 today).
- DriveThruCards per-card and tuckbox prices (calculator only).
- MakePlayingCards column-to-deck-size mapping.
- Any third-party (3P) input: distributor discount, freight per unit, pick-and-pack, illustration and layout rates.
- The market evidence in `01`–`05` (out of scope here; PR #55 audited parts of it).
- `build_workbook.py` regeneration (only the committed workbook was checked).
