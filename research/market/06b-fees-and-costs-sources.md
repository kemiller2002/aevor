<!-- Supporting research for model/assumptions.json. Compiled 2026-12-03 by a delegated web-research pass; no quotes were requested. -->
# Aevor unit-economics inputs: sourced cost and fee research

**Compiled:** 2026-12-03. Every row was accessed 2026-12-03 unless noted. No vendor was contacted, nothing was quoted, signed up for or bought.

**Evidence types used in the tables:**
- **POSTED**: a price, fee or rate published by the vendor itself (page, calculator, rate card, help center).
- **POSTED-CALC**: the number came from the vendor's own public calculator or formula. For a formula, the arithmetic is mine and is shown.
- **3P**: a third-party report (blog, news, forum, competitor). Not verified against the vendor.
- **EST**: my own estimate or inference, labelled as such.
- **N/A**: not public, or the page was inaccessible. Do not invent a value for these.

**Access problems:** Most DriveThruRPG and DriveThru Partners pages (www.drivethrurpg.com, help.drivethrupartners.com, help.drivethrurpg.com) returned **HTTP 403** to automated fetches. Kickstarter's full fee page (kickstarter.com/help/fees) and BackerKit's pricing pages (backerkit.com/project_fees, /pricing/pledge_manager) also returned 403. Where a figure for these sites appears below, it came from the publicly accessible `tools.drivethrurpg.com` and `tools.drivethrucards.com` calculator pages, from search-engine excerpts of the vendor's own help center (marked "search excerpt"), or from third parties.

---

## 1. Sales platform fees

| Platform / item | Value | Unit / conditions | Type | Source | Page date |
|---|---|---|---|---|---|
| DriveThruRPG digital royalty, exclusive partner | 70% | of the sale price (net of sales tax/VAT/freight per the partner agreement) | POSTED (search excerpt; page 403) | https://help.drivethrupartners.com/hc/en-us/articles/12780816206871-Exclusive-vs-Non-Exclusive-Partner-Accounts ; agreement: https://help.drivethrupartners.com/hc/en-us/articles/12780744625303-Publishing-Partner-Agreement-Exclusive-2022-09-13 | Agreement dated 2022-09-13 |
| DriveThruRPG digital royalty, non-exclusive | 65% | of the sale price | POSTED (search excerpt; page 403) | same (Non-Exclusive agreement: .../12780760981271) | 2022-09-13 |
| Exclusivity scope | Exclusive applies to the **digital** format only; exclusive partners may still sell digital copies from their own website; print is always non-exclusive. Third-party reports mention a 6-month notice period to change status. | — | POSTED (search excerpt) + 3P | same + https://payrequest.io/blog/drivethrurpg-vs-itch-io | — |
| DriveThruRPG POD royalty model | Publisher gets 70% (excl.) / 65% (non-excl.) of **(retail price minus print cost)**. Vendor's example: an $8.69 print margin earns $6.08 at 70%. | per printed copy | POSTED (search excerpt) | https://help.drivethrupartners.com/hc/en-us/articles/12780818127639-Earnings-on-Printed-Book-Sales | n/d |
| Worked POD example | $25 retail, 64-page 8.5x11 premium-colour softcover (print cost $10.28, see §3): (25 − 10.28) × 0.70 = **$10.30** per copy to an exclusive publisher | — | EST (my arithmetic on posted inputs) | — | — |
| DriveThruCards print royalty | Same 70%/65% of margin. Vendor's example: 70% of a $12.00 per-deck margin = $8.40. | per deck | POSTED (search excerpt) | https://help.drivethrupartners.com/hc/en-us/articles/12780818417687-Card-Printing-FAQ-Selling-on-DriveThru-Sales-and-Earnings | n/d |
| DriveThru seller of record | Roll20 LLC is the seller of record and charges sales tax/VAT where required. Royalty is computed on receipts excluding tax. | — | POSTED (search excerpt) | https://help.drivethrupartners.com/hc/en-us/articles/12780746155927-Sales-and-Value-Added-Taxes | n/d |
| DriveThruRPG PWYW / free | Publishers may price a title Free or PWYW ($0 and up, with an optional suggested price). Sales below **$0.20 do not count** toward metal badges. Community Content programs pay 50% (some 60%). | — | POSTED (search excerpt) | https://help.drivethrurpg.com/hc/en-us/articles/12723267225111-Payment-and-Pricing-Questions ; https://help.drivethrurpg.com/hc/en-us/articles/33369972615319-Bestseller-Metals-and-How-to-Earn-Badges | n/d |
| DriveThruRPG minimum list price | $0.50 | reported by a forum user | 3P (unverified) | https://www.enworld.org/goto/post?id=7881352 | old (c. 2019) |
| DriveThruRPG AI policy | **Required tag:** "Format > Creation Method > Contains AI-Generated Content" if AI generated, modified or altered any content. **Not accepted:** products that include AI-generated text (one page says "primarily written by" AI); standalone AI art products; AI VTT assets (tokens, maps). AI art inside larger PDFs is allowed with the tag. AI-tagged titles are ineligible for on-site promotion and DTRPG crowdfunding emails. Built-in tools (Grammarly, Adobe features) need no tag. Untagged titles can be removed. | — | POSTED (search excerpt) | https://help.drivethrupartners.com/hc/en-us/articles/12780748778135-Product-Standards-Guidelines ; https://help.drivethrupartners.com/hc/en-us/articles/21406114488599-On-Site-Promotion-Tools-FAQ | n/d; DTRPG says it can change at any time |
| itch.io revenue share | default **10%**, creator-adjustable from 0–100% | of each sale | POSTED | https://itch.io/docs/creators/payments | n/d |
| itch.io processing | PayPal and Stripe: about **2.9% + $0.30** per transaction | — | POSTED | same | n/d |
| itch.io payouts and tax | When "collected by itch.io" (payouts), itch.io is merchant of record and collects and remits **EU VAT**. Funds available 7 days after purchase (up to 30). $5 minimum payout. One-time $3 tax-identity check fee. 30% withholding for non-US sellers without a TIN. US sales tax is not addressed. | — | POSTED | same | n/d |
| Gumroad | **10% + $0.50** per direct sale; **30%** on Discover marketplace sales; no monthly fee | per transaction | POSTED | https://gumroad.com/pricing | n/d |
| Gumroad tax | Merchant of record. Since 2025-01-01 it "handles ALL your tax obligations". | — | POSTED | same | — |
| Payhip | Free plan: 5% transaction fee. Plus ($29/mo): 2%. Pro ($99/mo): 0%. **Plus** Stripe/PayPal processing. Payhip collects and remits EU/UK VAT and US/Canada sales tax. | — | POSTED | https://payhip.com/pricing | n/d |
| Shopify Basic (US) | $39/mo monthly, or $29/mo billed annually. Online card rate 2.9% + 30¢. 2% extra fee if a third-party payment provider is used. | — | POSTED | https://www.shopify.com/pricing | n/d |
| Shopify Grow | $105/mo ($79/mo annual). 2.7% + 30¢. 1% third-party fee. | — | POSTED | same | n/d |
| Shopify Starter | $5/mo + 5% transaction fee. **Not shown on Shopify's live US pricing page**; a third party reports it is closed to new stores. | — | 3P | https://getkanal.com/blog/shopify-starter-plan.md | read 2026-11-04 |
| Stripe (US) | **2.9% + 30¢** domestic card. +1.5% international card. +1% currency conversion. Dispute fee $15. Stripe Tax 0.5% per transaction (no-code). | — | POSTED | https://stripe.com/pricing | n/d |
| PayPal (US) | PayPal Checkout **3.49% + $0.49**. Standard card 2.99% + $0.49. +1.50% international. Currency conversion 3–4%. Chargeback $20. | — | POSTED | https://www.paypal.com/us/business/paypal-business-fees | updated 2026-11-04 |
| Roll20 marketplace | Revenue share **not public**. The partner page says listing is "at no cost". | — | N/A | https://pages.roll20.net/partners | — |
| Foundry VTT | No public marketplace commission. The Premium Content fee is disclosed only under a Premium Content Agreement. | — | N/A | https://foundryvtt.com/article/publisher-handbook/ | — |
| The Forge (Bazaar), for comparison | 25% platform fee on products of $3 or more (covers tax, processing and disputes) | — | 3P (forum FAQ) | https://forums.forge-vtt.com/t/bazaar-creator-faq/13711 | undated |

## 2. Crowdfunding

| Item | Value | Conditions | Type | Source | Page date |
|---|---|---|---|---|---|
| Kickstarter platform fee | **5%** of funds collected | successful projects only; no fees if unfunded | POSTED | https://help.kickstarter.com/en-us/articles/16236674-what-are-the-fees | "updated >2 weeks ago" |
| Kickstarter processing (Stripe) | "roughly **3–5%**" (official wording) | — | POSTED | same | — |
| Kickstarter processing, US, exact | **3% + $0.30** per pledge ≥ $10; **5% + $0.08** per pledge < $10 | attributed to kickstarter.com/help/fees "as of November 2026"; that page was 403 to me | 3P | https://www.tcf.team/blog/kickstarter-fees | updated 2026-11-13 |
| Kickstarter processing, older figures | 3% + $0.20 (≥ $10); 5% + $0.05 (< $10). Kickstarter's own 2024 guide gives 5% + $0.05 for micropledges. | likely superseded | POSTED (2024) / 3P | https://updates.kickstarter.com/kickstarter-fees-a-comprehensive-guide-for-creators | 2024-03-13 |
| Kickstarter Late Pledges | Same 5% + processing as the campaign. Weekly payouts. | — | POSTED (search excerpt) | https://help.kickstarter.com/hc/en-us/articles/24875599658779-Late-Pledges-Common-Questions ; https://features.kickstarter.com/late-pledges | — |
| Kickstarter Pledge Over Time | No extra creator fee found. The first payout holds only the first instalment; the rest arrives about 8 and 12 weeks after the end (for first payouts on or after 2026-01-15). Not available for Late Pledges. | cash-flow timing effect | POSTED (search excerpt) | https://help.kickstarter.com/en-us/articles/16236386-pledge-over-time-faq | — |
| Kickstarter Pledge Manager | 5% on all funds except taxes, plus Stripe 3–5% on the full amount including tax. Acts as **marketplace facilitator** for US/Canada sales tax and as deemed supplier for EU/UK VAT. | — | POSTED | https://help.kickstarter.com/en-us/articles/16236674-what-are-the-fees ; https://help.kickstarter.com/en-us/articles/16236576-tax-collection-in-the-united-states | — |
| Kickstarter AI policy | Two disclosures are required: does the campaign page contain gen-AI, and will the final product. Creators must state consent from owners of training/source works and identify original work. Projects that "rely too heavily" on gen-AI may be declined or suspended. | effective 2023-08-29 | POSTED | https://updates.kickstarter.com/introducing-our-new-ai-policy/ ; https://help.kickstarter.com/hc/en-us/articles/16848396410267 | 2023 |
| Kickstarter tabletop success rate | **80%** (5,314 of 6,646 tabletop projects funded in 2024). $220M pledged to successful tabletop projects. | calendar 2024; covers **all tabletop**, not RPG-only | POSTED | https://updates.kickstarter.com/kickstarter-biggest-platform-for-games/ | 2025-02-05 |
| Kickstarter live stats page | kickstarter.com/help/stats now **redirects** to the 2025 year-in-review, which has no category success rates. No 2025 games success rate was found. | — | N/A | https://updates.kickstarter.com/a-year-in-review-2025-kickstarter-highlights/ | 2025-12-23 |
| Historical tabletop success rates | 55% (2016), 62% (2017), 63% (2018) | — | 3P | https://www.gamedeveloper.com/business/kickstarter-and-tabletop-games-2018-mid-year-update | 2018 |
| BackerKit crowdfunding platform fee | **5%** of funds raised, only if funded | — | POSTED (search excerpt; page 403) | https://www.backerkit.com/plans ; https://www.backerkit.com/project_fees | n/d |
| BackerKit crowdfunding processing (USD) | **2.9% + $0.30** domestic; 4.4% + $0.30 international | — | POSTED | https://help.backerkit.com/article/852-payment-processing-fees | updated 2024-09-20 |
| BackerKit Pledge Manager, Kickstarter-launched campaign | Campaign fee "2% or less" (tiered; tiers sit behind a 403 calculator). **3.5% transaction fee** on all funds collected in the PM, plus Stripe processing. | — | POSTED | https://help.backerkit.com/article/649-frequently-asked-questions | updated 2026-05-15 |
| BackerKit Pledge Manager, BackerKit-launched campaign | No campaign fee; **5%** transaction fee on PM charges | — | POSTED | same | 2026-05-15 |
| BackerKit Launch / Marketing | $99 activation to email an imported list. Marketing service: 15% of tracked pledges plus ad spend. | — | POSTED | same | 2026-05-15 |
| Gamefound crowdfunding | **5%** platform fee + **3% + $0.20** per transaction (implied by the worked example: $10,000 raised over 100 transactions → $500 + $320 → $9,180 payout). Nothing is charged if the goal is not met. | — | POSTED | https://help.gamefound.com/article/284-fees-for-projects-funded-on-gamefound | updated 2026-08-10 |
| Gamefound pledge manager | No management fee. **5%** of each collected payment + **3% + $0.20** processing. | — | POSTED | same | 2026-08-10 |

## 3. Printing

### 3a. DriveThruRPG POD print-cost schedule (US-printed; official public page, undated)

Source: https://tools.drivethrurpg.com/pub_pod_cost.php (POSTED). The page has no date. Its premium-colour hardcover figure ($8.40 + $0.0945/page) matches the snapshot that search results associate with the newest schedule. A 2026-02-01 increase (US +4% standard colour, +5% premium colour and B&W) was reported by EN World and GeekNative, so treat these as **current to the best of my knowledge but undated**. Sizes: "Large" includes 8.5x11; "Small" includes 6x9 and A5 (premium colour Small = 5.5x8.5, 6x9, 6.14x9.21 only).

| Format (US print) | Formula (USD) | 48 pp | 64 pp | 160 pp | 200 pp |
|---|---|---|---|---|---|
| Softcover, B&W 70#, Large | 1.73 + 0.0402/pp | 3.66 | 4.30 | 8.16 | 9.77 |
| Softcover, Standard Colour, Small | 1.66 + 0.0418/pp | 3.67 | 4.34 | 8.35 | 10.02 |
| Softcover, Standard Colour, Large | 1.74 + 0.0664/pp | 4.93 | 5.99 | 12.36 | 15.02 |
| Softcover, Premium Colour, Small (6x9) | 2.89 + 0.0945/pp | 7.43 | 8.94 | 18.01 | 21.79 |
| Softcover, Premium Colour, Large (8.5x11) | 2.89 + 0.1155/pp | 8.43 | 10.28 | 21.37 | 25.99 |
| Hardcover, Standard Colour, Large | 7.48 + 0.0652/pp | 10.61 | 11.65 | 17.91 | 20.52 |
| Hardcover, Premium Colour, Small | 8.40 + 0.0945/pp | 12.94 | 14.45 | 23.52 | 27.30 |
| Hardcover, Premium Colour, Large (8.5x11) | 8.40 + 0.1155/pp | 13.94 | 15.79 | 26.88 | 31.50 |

The per-page-count values are my arithmetic on the posted formulas. Other notes from the same page:
- UK-printed costs are lower, e.g. premium-colour large softcover £1.51 + £0.0913/pp.
- Bulk discounts for B&W and standard colour: 3% (100–249 copies), 7% (250–499), 12% (500+). **Premium colour gets no bulk discount.**
- Complimentary-copy (backer) orders do not qualify for bulk discounts.
- Shipping is extra.

Earlier reference points (3P):
- US POD costs rose up to 50% on some formats in March–April 2025 (e.g. 300-page B&W hardcover $13.08 → $19.04): https://www.enworld.org/threads/drivethrurpg-print-on-demand-prices-increasing-again.717604/page-2
- A further rise took effect 2026-02-01: https://www.geeknative.com/222227/drivethrurpg-confirms-print-on-demand-price-increase-effective-february-1/

### 3b. Other POD book references

| Item | Value | Type | Source | Date |
|---|---|---|---|---|
| Amazon KDP paperback, premium colour, US | Regular trim: $1.00 + $0.065/pp (42–828 pp); Large trim (8.5x11): $1.00 + $0.08/pp. 64 pp large = $6.12; 200 pp large = $17.00. | POSTED (+ my arithmetic) | https://kdp.amazon.com/en_US/help/topic/G201834340 | n/d |
| Amazon KDP hardcover, premium colour, US | $5.65 + $0.065/pp regular; $5.65 + $0.080/pp large (75–550 pp) | POSTED | https://kdp.amazon.com/en_US/help/topic/GHT976ZKSKUXBB6H | n/d |
| Lulu | No static price list. The calculator (https://www.lulu.com/pricing) needs interactive use. A Lulu marketing page says 8.5x11 premium-colour paperback "starting at $8.26". **Not verified for 48–200 pp.** | POSTED (partial) / N/A | https://www.lulu.com/create/childrens-books | n/d |

### 3c. Card decks, print-on-demand (single units and small runs)

| Vendor | Config | Qty | Price per deck | Type | Source | Date |
|---|---|---|---|---|---|---|
| DriveThruCards | US poker, premium stock, **$0.13/card**, cellophane band | any qty 1–1000 | 24 cards $3.12; 36 cards $4.68; 54 cards $7.02; 60 cards $7.80 | POSTED-CALC | https://tools.drivethrucards.com/pub_podcard_cost.php (async calculator) | pricing reported effective 2025-12-08 (search excerpt of help article 12780747991575) |
| DriveThruCards + custom tuckbox | tuckbox adds **$2.90** per deck | 1–1000 | 24c $6.02; 36c $7.58; 54c $9.92; 60c $10.70 | POSTED-CALC | same | — |
| DriveThruCards volume | The calculator showed 0% discount at 100–1000 decks. The help article says volume tiers exist by line-item value and that more than 1,000 decks needs a quote. | — | POSTED / quote required | https://help.drivethrupartners.com/hc/en-us/articles/12780801997335-Card-Printing-FAQ-Printing-Print-Costs-Shipping-Costs (403) | — |
| MakePlayingCards | Custom game cards 63x88 mm, "up to 55 cards" band (page defaults; packaging extra) | 1–5 / 6–29 / 30–49 / 50–99 / 100–249 / 250–499 / 500–999 / 1000–2499 | $16.95 / 12.45 / 10.25 / 8.55 / 6.85 / 5.25 / 3.85 / 2.95 | POSTED | https://www.makeplayingcards.com/design/custom-blank-card.html | no date; no setup fee, no minimum |
| MakePlayingCards | "up to 72 cards" band (covers a 60-card deck) | same breaks | $20.50 / 15.80 / 11.95 / 10.55 / 8.35 / 6.75 / 4.85 / 3.60 | POSTED | same | — |
| MakePlayingCards | "up to 36 cards" band (covers a 24- or 36-card deck) | same breaks | $13.85 / 10.00 / 8.00 / 6.90 / 5.50 / 4.25 / 3.10 / 2.40 | POSTED | same | — |
| MakePlayingCards tuck box | Custom or plain tuck box options exist, but **no price appears on the static page** (shown only in the configurator). A third party cites +$0.30 for a clear plastic case. | — | N/A / 3P | same | — |
| The Game Crafter | Poker cards priced **per 18-card sheet**. API pricing examples: $2.99 (qty 1), $2.19 (10), $1.69 (100), $1.46 (500), $1.04 (1000). My inference: 54 cards = 3 sheets = $8.97 at qty 1; 60 cards = 4 sheets. TGC also charges a $0.89 handling fee per game. | POSTED (API) + EST (per-sheet interpretation) | https://www.thegamecrafter.com/api/tgc/products/PokerDeck ; https://www.thegamecrafter.com/make/pricing | n/d |
| The Game Crafter tuck box (54 or 72 cards) | $5.85 (1) / $4.75 (10) / $3.65 (100) / $2.50 (500) / $2.10 (1000) | POSTED (API) | https://www.thegamecrafter.com/api/tgc/products/PokerTuckBox54 | n/d |
| The Game Crafter hook box (54 cards) | $3.28 / 2.37 / 1.40 / 1.15 / 1.00 | POSTED (API) | .../products/PokerHookBox54 | n/d |
| Printful | Poker deck (52 + 2 jokers), about $13.69–$13.96 per deck, or $9.92 with a Growth subscription | 3P/POSTED (search excerpt) | https://www.printful.com/custom-playing-cards | n/d |

### 3d. Offset / volume card manufacturing

| Vendor | Config | 500 | 1000 | 2000 | Type | Source |
|---|---|---|---|---|---|---|
| PrintNinja | 54-card poker deck, printed tuck, 280 gsm blue core | $2.69/deck ($1,343) | $1.94/deck ($1,943) | not posted | POSTED (calculator examples); excludes shipping, tax and duties; MOQ 500 | https://printninja.com/card-calculator/ (prices "as of November 2, 2026") |
| PrintNinja | same, 310 gsm black-core linen | $3.68 ($1,839) | $3.13 ($3,130) | — | POSTED | same |
| MakePlayingCards (digital, not offset) | ≤55 cards, base | $3.85 | $2.95 (1000–2499) | $2.95 | POSTED | see 3c |
| Panda, LongPack, Ad Magic, Delano | — | **quote required**; no public price list found | | | N/A | — |
| 3P rule of thumb | Overseas freight about $1/unit for a game | | | | 3P | https://seanmccoy.substack.com/p/the-bottom-line (2024-02-16) |

## 4. Fulfillment and shipping

### 4a. USPS retail rates (Notice 123)

Two schedules matter:
- The **base** schedule took effect 2026-07-12: https://pe.usps.com/resources/PriceChange/July%202026%20Price%20Change%20-%20Notice123%20PDF%20-%207.10.26.pdf
- A **temporary peak** schedule runs 2026-10-04 to 2027-01-17 (per the USPS release of 2026-08-25): https://pe.usps.com/resources/PriceChange/Time-Limited%20OCT%202026%20Price%20Change%20-%20Notice123%20PDF%20-%20Final.pdf ; https://about.usps.com/newsroom/national-releases/2026/0825-usps-announces-temporary-price-change-for-2026-holiday-shipping-season.htm

All figures POSTED.

| Service | Weight | Zone 1 | Zone 4 | Zone 8 | Schedule |
|---|---|---|---|---|---|
| Ground Advantage, Retail | 1 lb | $9.55 | $10.60 | $12.90 | base (Jul 12, 2026) |
| Ground Advantage, Retail | 2 lb | $10.80 | $13.00 | $19.05 | base |
| Ground Advantage, Retail | 1 lb | $10.05 | $11.10 | $13.65 | peak (Oct 4, 2026–Jan 17, 2027; in effect today) |
| Ground Advantage, Retail | 2 lb | $11.30 | $13.50 | $19.80 | peak |
| Ground Advantage, **Commercial** (e.g. via Pirate Ship, Shopify, Stamps.com) | 1 lb | $8.01 | $8.55 | $11.22 | peak notice |
| Ground Advantage, Commercial | 2 lb | $8.39 | $8.91 | $13.42 | peak notice |
| Media Mail, Retail (books only; no zones) | 1 lb / 2 lb / 3 lb | $4.39 / $5.13 / $5.86 | — | — | same in both notices |

Note: **card decks and other non-book items do not qualify for Media Mail.** Per DMM 173 it is limited to books and similar media; a box that contains a card deck should be assumed ineligible.

### 4b. USPS international, First-Class Package International Service, Retail (peak notice, POSTED)

| Destination (price group) | up to 16 oz | 17–32 oz (≈1–2 lb) | 49–64 oz (≈4 lb) |
|---|---|---|---|
| Canada (1) | $26.00 | $29.05 | $47.60 |
| UK (20) | $31.95 | $35.70 | $64.25 |
| Germany (16) | $29.95 | $32.85 | $66.25 |
| Australia (12) | $41.25 | $46.05 | $79.10 |

Commercial (discounted) international rates are also in the notice. Third-party consolidators (e.g. Easyship) were not priced here because they need an account or quote.

### 4c. Fulfillment partners

| Provider | Posted per-order fee? | Notes | Type | Source |
|---|---|---|---|---|
| Quartermaster Logistics | **No**; quote only | Tabletop/crowdfunding specialist | N/A | https://www.fulfill.com/3pl/profile/quartermaster-logistics |
| Fulfillrite | **No public rate card found**; quote | — | N/A | https://fulfillrite.com/crowdfunding |
| ShipNaked | **No public rates found** | — | N/A | — |
| ShipMonk | Pricing page lists fee *types* only. Monthly minimum = monthly orders × first-pick fee × 0.8. Batches under 50 orders incur a batching fee. | — | POSTED (structure only) | https://www.shipmonk.com/pricing |
| Amazon MCF | About $10.60–$10.64 for 1 unit, 1–2 lb large standard, 3-day (2026 non-peak and peak). Fees rose about $0.30/unit from 2026-01-15, plus a 3.5% fuel/logistics surcharge from 2026-05-02. | 3P (not verified on Amazon's page) | https://amzprep.com/amazon-mcf-fees/ |
| Industry benchmark | Pick/pack about $2–3 per B2C order (survey average about $3.20). Extra items $0.30–0.75 each. Pallet storage $18–25/month. | 3P | https://fulfill.com/3pl-billing-the-ultimate-guide-to-ecommerce-fulfillment-pricing |
| Ocean freight | No public per-container price found that fits this use. Treat as quote required. 3P rule of thumb: about $1/unit. | N/A / 3P | see 3d |

## 5. Retail and distribution

| Item | Value | Type | Source | Date |
|---|---|---|---|---|
| Retailer discount | **50% off MSRP** is standard. Atlas Games: 50% off MSRP on direct-to-retail orders of 6+ items. | 3P / publisher-posted | https://seanmccoy.substack.com/p/the-bottom-line ; https://atlas-games.com/retailer | 2024-02-16 |
| Distributor discount | About **60% off MSRP** (Sean McCoy, Tuesday Knight Games). Book-trade distributors often 55%. Consolidators reported up to 65%. | 3P | same; https://stonemaiergames.com/?p=15159 | 2024 |
| Middle-man / sales agency | +5% on top | 3P | McCoy | 2024-02-16 |
| Consignment | Publisher should negotiate about 30% off MSRP (i.e. publisher keeps about 70%) | 3P | McCoy | 2024-02-16 |
| Aggregator payout | One report: publisher receives about 33% of MSRP | 3P | search excerpt (EN World thread) | — |
| Pricing rule of thumb | MSRP of 5x unit cost (minimum) to 10x (ideal) for distribution viability | 3P | McCoy; Stegmaier | — |
| Indie RPG routes | Indie Press Revolution, Studio 2 Publishing, Exalted Funeral (partners with ACD Distribution; also GTS and Alliance in North America), Asmodee UK, BNW Europe. **None publishes publisher terms.** | N/A | https://necroticgnome.com/blogs/news/necrotic-gnome-products-now-available-in-distribution ; https://tabletopgaming.co.uk/features/studio-profile-exalted-funeral | — |

## 6. Creative services

| Service | Value | Unit | Type | Source | Date |
|---|---|---|---|---|---|
| EFA copyediting, fiction | 2.0–2.7¢/word; $40–50/hr | median range | POSTED (survey) | https://www.the-efa.org/wp-content/uploads/2026/03/2026-Rate-Chart.pdf | 2026 chart (survey Nov 2025–Jan 2026, 1,100+ respondents) |
| EFA copyediting, nonfiction (closest fit for rules text) | 3.0–4.0¢/word; $45–60/hr | median | POSTED | same | 2026 |
| EFA developmental edit, fiction / nonfiction | 3.0–3.5¢ / 4.0–5.0¢ per word | median | POSTED | same | 2026 |
| EFA line editing, fiction / nonfiction | 2.7–3.5¢ / 3.5–5.0¢ per word | median | POSTED | same | 2026 |
| EFA proofreading, fiction / nonfiction | 1.2–2.0¢ / 2.0–3.0¢ per word | median | POSTED | same | 2026 |
| EFA sensitivity reading | 1.2–1.5¢/word ($50–60/hr; project median $300). Sensitivity plus authenticity: 1.5–1.8¢/word (project median $600). | median | POSTED | same | 2026 |
| EFA layout, books/print | $50–55/hr; $5.00–7.50 per 250-word page | median | POSTED | same | 2026 |
| EFA book-cover design | $50/hr; project median $350 (mean $431) | — | POSTED | same | 2026 |
| TTRPG writer per-word rate | Mean **9.5¢** and mode 10¢ (preliminary); range 0.14–35¢. A later write-up reports mean 8.5¢ (>1,000 respondents). | EN World 2023 survey | 3P (survey) | https://www.enworld.org/goto/post?id=9048857 ; https://www.enworld.org/goto/post?id=9107823 | June 2023 |
| TTRPG writer tiers | Indie 2–5¢; mid-tier (Kobold, MCDM, Chaosium) 6–10¢; MCDM reportedly 25¢ | 3P | https://www.enworld.org/threads/rpg-evolution-write-for-rpgs-professionally.720231/post-9968454 | undated |
| TTRPG layout | $2–5/page at the low end; experienced designers $15–35+/page; one posted rate $125 for the first 10 pages + $12.50/page after | 3P | https://www.enworld.org/threads/a-guide-to-rpg-freelance-rates-part-2-layout-illustration-and-cartography.666262 ; https://erfjordan.carrd.co/ | various |
| Full-page colour illustration | About **$200–500** typical quotes. Dean Spencer posted $380+ colour / $255+ B&W. Graphic Artists Guild suggests a **$500 minimum**. Half page about 50–60% and quarter page about 25–35% of full-page price. | 3P | EN World guide part 2 (above); https://paizo.com/threads/rzs2tk57 | undated |
| Cartography | Dyson Logos $250 full-page / $175 half-page. Thomas Rey $170 B&W, $280 parchment, $400 full-colour. | 3P | EN World guide part 2 | undated (likely older) |
| EN World 2023 artist/cartographer survey | Survey ran in June 2023; **results not found published** | N/A | https://www.enworld.org/goto/post?id=9050284 | 2023 |

## 7. Sales tax / VAT: who remits

| Channel | Who collects and remits | Type | Source |
|---|---|---|---|
| DriveThruRPG / DriveThruCards | Roll20 LLC is seller of record. It collects and remits sales tax/VAT where it has the obligation, and the royalty is computed ex-tax. | POSTED (search excerpt) | https://help.drivethrupartners.com/hc/en-us/articles/12780746155927-Sales-and-Value-Added-Taxes |
| itch.io (payouts mode) | itch.io is merchant of record for EU VAT. US sales tax handling is not documented. In direct-payment mode, the seller is responsible. | POSTED | https://itch.io/docs/creators/payments |
| Gumroad | Merchant of record for all tax since 2025-01-01 | POSTED | https://gumroad.com/pricing |
| Payhip | Collects and remits EU/UK VAT and US/Canada sales tax | POSTED | https://payhip.com/pricing |
| Shopify / own Stripe store | **Publisher is the seller.** You must register and remit where you have nexus or exceed EU/UK digital-VAT thresholds. Stripe Tax (0.5%) or Shopify Tax only calculate the tax. | POSTED (Stripe Tax price) | https://stripe.com/pricing |
| Kickstarter campaign phase | Creator responsible for taxes on rewards. **Pledge Manager** acts as US/Canada marketplace facilitator and EU/UK deemed supplier. | POSTED | https://help.kickstarter.com/en-us/articles/16236576-tax-collection-in-the-united-states ; https://help.kickstarter.com/en-us/articles/16236732-pledge-manager-tax-faq |
| General rule (US) | A marketplace facilitator that has reached economic nexus collects and remits for third-party sellers. Some states still require sellers to file (possibly zero) returns. | 3P (Stripe guide) | https://stripe.com/us/guides/guide-to-sales-tax-and-vat-for-marketplace-sellers |

## 8. Conversion data (other publishers' data or anecdotes, NOT predictions)

| Metric | Value | Context | Type | Source |
|---|---|---|---|---|
| Kickstarter pre-launch follower → backer | 25–35% | Kickstarter + TCF webinar roundup | 3P | https://www.tcf.team/blog/crowdfunding-day-one-strategy |
| Same, single figure | 31% average | secondhand quote from a Kickstarter outreach lead | 3P | via search excerpt (EN World / TCF) |
| Same, tabletop first 72 hours | 15–20% | PledgeBox, 2023 | 3P | https://www.pledgebox.com/post/what-you-need-to-know-to-go-from-follower-to-backer |
| Anecdotes | 520 followers → 178 backers (34%); 237 → 9 (3.8%) | individual creators | 3P | https://www.enworld.org/goto/post?id=8388786 ; https://www.indiehackers.com/post/launched-my-kickstarter-237-followers-but-only-9-backers-where-am-i-going-wrong-9dbaf1e4de |
| Email list signup → backer | 5–10% "more typical" | comment thread on Stonemaier blog; author not clearly attributed | 3P | https://stonemaiergames.com/?p=597 |
| BackerKit reservation → pledge | 80% | BackerKit 2025 recap; a different funnel (reservations, not followers) | 3P (vendor marketing) | https://www.backerkit.com/blog/2025-in-crowdfunding-backerkit-biggest-moments-that-shaped-the-year/ |
| DTRPG PWYW payment rate | One A/B anecdote: DriveThruRPG 70 downloads / 0 payments vs itch.io 15 downloads / 2 payments. Another creator: "typical PWYW payment is $0.00". | 3P anecdote | https://itch.io/post/7712579 ; https://www.enworld.org/goto/post?id=7881352 |
| Free quickstart → paid core purchase | **No public data found** | — | N/A | — |
| Kickstarter page visit → backer | **No credible public figure found.** Generic funnel claims of 3–10% are unsourced. | — | N/A | https://www.pledgebox.com/post/conversion-funnel-analysis |

## 9. Typical DriveThruRPG sales volumes

| Item | Value | Type | Source | Date |
|---|---|---|---|---|
| Metal thresholds (units sold, all DriveThru sites, sales ≥ $0.20, excluding pre-release sales) | Copper 51; Silver 101; Electrum 251; Gold 501; Platinum 1,001; Mithral 2,501; Adamantine 5,001. **Matches the list in the brief.** | POSTED (search excerpt; page 403) | https://help.drivethrurpg.com/hc/en-us/articles/33369972615319-Bestseller-Metals-and-How-to-Earn-Badges ; https://help.drivethrupartners.com/hc/en-us/articles/12780761951255-Bestseller-Metals-and-How-to-Earn-Badges | newer version about 511 days old |
| Catalogue distribution by metal tier | No metal **72%**; Copper 9%; Silver 10%; Electrum 5%; Gold 2%; Platinum 1%; Mithral 0.1%; Adamantine 0.02% | 3P (derived from the DTRPG metal.php counts then public) | https://troypress.com/most-rpg-products-sell-fewer-than-50-copies | **2019-09-14**, old |
| Current public distribution | metal.php was 403. GeekNative reports Roll20/DTRPG withdrew the sanitised bestseller data lists, so no current distribution is public. | N/A | https://www.geeknative.com/219694/the-unofficial-best-selling-2025-drivethrurpg-publisher-league-table | 2025/26 |
| 2025 releases reaching Mithral or Adamantine | 9 products added in 2025 | 3P | https://www.geeknative.com/219691/the-unofficial-best-selling-2025-releases-on-drivethrurpg | early 2026 |

---

## Not verified publicly (quote, login or calculator interaction needed, or no data)

- **Kickstarter exact US processing:** the official page was inaccessible (403). Third parties disagree: 3% + $0.30 (as of Nov 2026) vs 3% + $0.20 (older).
- **BackerKit Pledge Manager campaign-fee tiers:** "2% or less"; the calculator page was 403.
- **Lulu exact costs:** the calculator is interactive only.
- **MakePlayingCards tuck-box surcharge and card-stock default:** these appear only in the configurator.
- **DriveThruCards volume-discount tiers** and pricing above 1,000 decks.
- **Offset card prices from Panda, LongPack, Ad Magic and Delano:** quote required. PrintNinja is the only posted offset reference found.
- **Fulfillment pick/pack fees** at Quartermaster, Fulfillrite, ShipNaked and ShipMonk: all quote-only.
- **Easyship rates:** need an account.
- **Amazon MCF:** only via third parties.
- **Ocean freight per container.**
- **Distributor terms** at Indie Press Revolution, Studio 2 and Exalted Funeral.
- **Roll20 and Foundry marketplace revenue shares.**
- **Current DriveThruRPG sales distribution** (last public snapshot 2019), the DTRPG free-to-paid conversion rate, and quickstart-to-purchase conversion.
- **Kickstarter 2025 tabletop or RPG-specific success rate:** the stats page was retired.
- **Shopify Starter availability.**
