# Historical prices: how to read and record a 1927 price

Status: research method, 2026-12-04. Workstream `historical-economics` (prefix ECO). Wage baselines and labor-time comparisons are in [../historical-economics.md](../historical-economics.md); distribution channels are in [../acquisition/README.md](../acquisition/README.md). Sources are `SRC-ECO-NNN` in [../registry/records/historical-economics.json](../registry/records/historical-economics.json).

Item prices belong to the workstream that owns the item. This guide tells those workstreams how to read the price they found and what to write in a price observation's `priceType`, `seller`, `place` and `notes`.

## 1. What kind of price is it?

| Price as found | What it is | `priceType` | Note to record |
|---|---|---|---|
| BLS retail price table | Average of 15 to 25 dealers in one city on the 15th of a month, or the year's average of those months (SRC-ECO-002, SRC-ECO-003) | `retail` | "BLS city average", month or annual |
| Newspaper or store advertisement | One seller's offer, often a sale | `retail` | sale or regular; date of the advertisement, not of purchase |
| Mail-order catalogue | National list price from one house, shipping extra unless stated | `mail-order` | catalogue number, season, house edition, "shipping extra" or "delivered" |
| "Cash price" and "easy payment price" in one listing | Two prices for one article; the difference is the cost of credit | `mail-order` or `retail` | record both as separate observations; say which |
| Trade or wholesale list | Price to dealers | `wholesale` | trade discount if stated |
| Union scale, salary schedule | Not a price. Goes in `historical-economics.md`, not in price observations | — | — |
| Fare, license, fee | Charge for a service or permission | `fee` or `license` | issuing authority |
| Pawnshop, auction, used-goods dealer | Secondhand | `secondhand` | condition if stated |
| Hire or rental | Rental | `rental` | period (day, week, month) |
| Army-navy store | Surplus | `military-surplus` | new or used, original issue if stated |

A price observation is one price, one seller, one date, one place (methodology section 6). Ranges use `amount` and `amountHigh`.

## 2. Cash, credit and "easy payments"

Documented 1920s practice:

- **Cash with order** was the mail-order default. Montgomery Ward's 1927 catalogue asked for remittance by personal check, money order or registered cash, with postage added by the buyer; prices were "strictly as quoted" with no discounts or agents (SRC-ECO-015, pp. 304-305).
- **Easy payments** were offered only on goods with a printed easy-payment price, ordered on a separate easy-payment blank (SRC-ECO-015). Examples from the 1927 Ward catalogue (OCR, digits not checked against page images): an electric portable sewing machine for $4 down and $4 a month; a typewriter for $5 down and $5 a month; a home ironer at a cash price of $104.95 or $5 down on easy payments; an enamel bed, spring and mattress outfit at **$22.65 cash or $26.65 on easy payments**, and another at $22.95 or $26.95. Pianos were shipped on 30 days' trial and then paid monthly "without interest", but the easy-payment price, where printed, was higher than the cash price.
- **Typical national terms**, from Seligman's 1927 study (SRC-ECO-012), which reproduces trade estimates for 1925 and tests them against its own informants:

| Goods | Share sold on time (Ayres estimate, 1925) | Typical down payment | Notes |
|---|---|---|---|
| New passenger cars | 76% | one-third recommended | 1924 finance-company convention: at least 33 1/3% down and 12 monthly instalments on new cars; 40% down on used cars; carrying charge about 10% in the table |
| Household furniture | 70% | 15% | better furniture houses: about 10% down, about 18 months' credit, lease or chattel mortgage with right to repossess |
| Pianos | 90% | 15% | |
| Phonographs | 80% | 25% | |
| Radio sets | 75% | 25% | Seligman's informants: 20-25% down, 4 to 12 months, average about 6 |
| Washing machines | 90% (Seligman's informants: 80%) | 10% | 1925 average retail price $140 |
| Vacuum cleaners | 85% | 15% | 1925 average price $50 |
| Sewing machines | 90% | 10% | nineteenth-century practice: $1 down and 50 cents a week on a $25 to $35 machine |
| Jewelry stores | 25% | 20% | |

These are national trade estimates for 1925, legible in the OCR of Seligman's Table XII; some cells were garbled and are omitted. They are not Chicago contracts.

- **Small loans** (SRC-ECO-004, MLR August 1927): uniform small-loan laws allowed 3 1/2% a month (42% a year) on loans of $300 or less; investigations of unregulated lenders found rates from 260% to 3,600% a year; only 7 to 15% of the population had bank credit. Illinois's own small-loan statute was not read in this pass.
- **Store charge accounts** existed (a Niles, Michigan, clothing store advertised a Christmas charge-account plan in December 1927, terms not stated: pass 13, SRC-ECO-024). Chicago department-store charge terms were not found.

How to record: a credit price is a separate observation with `notes` giving down payment, instalment, period and the matching cash price. Never record a down payment as the price of the item.

## 3. Mail-order prices: Sears and Ward

- Both houses were Chicago companies with very large national sales: in February 1927 Sears sold $20,966,268 and Ward $14,184,130 company-wide (SRC-ECO-017).
- **Shipping was extra.** Each Ward listing gave a shipping weight in pounds and ounces; the buyer added the weights, found his parcel-post zone on the zone map and added postage from the rate chart; if he sent too much, the house refunded the excess (SRC-ECO-015, pp. 304-305). Heavy goods went by freight or express, normally paid to the station agent on arrival. Ward printed "estimated total freight charges", for example $1.93 for 150 miles, $2.38 for 300 miles and $3.50 for 500 miles on a 336-pound ironer.
- **Regional editions.** The only 1927 Ward catalogue read is the **Baltimore** house edition (Catalogue No. 106, Spring and Summer 1927), whose zones are measured from Baltimore. A Chicago resident ordering from the Chicago house was in the nearest zones, so postage was a small addition; a farm family on the Plains paid more. The 1927 parcel-post rate figures themselves were not legible in the OCR and must be read from page images.
- Goods were sometimes "shipped from factory" (for example near Sheboygan, Wisconsin, or in Chicago), so delivery time and freight differed from goods shipped from the mail-order plant.
- Record: `priceType: mail-order`, `seller` with house and catalogue number, `place: "National mail order (<house> edition)"`, and in `notes` "shipping extra; shipping weight X". Mail order supports `chicagoAvailability: inferred`, not `documented` (availability methodology).

## 4. Regional variation

Documented 1927 annual averages (SRC-ECO-002): sirloin steak 46.2 cents a pound in Chicago, 39.5 in Milwaukee and 47.6 in New York; fresh milk 14.0, 11.0 and 15.3 cents a quart; coffee 48.2, 43.0 and 45.4 cents a pound. Chicago bituminous coal cost $9.85 a ton in January 1927 against a national average of $9.96; Chicago stove anthracite $17.00 against $15.66 nationally. Chicago transit was 7 cents (streetcar) or 10 cents (elevated), Gary and Hammond 8 cents, Milwaukee 7 cents (SRC-ECO-008).

Rules for using prices from elsewhere:

- A New York or Milwaukee price is evidence for that city. If used for Chicago, mark it `inferred` and say how far apart the series were for comparable goods.
- A national mail-order price is the same everywhere before shipping; the delivered cost rose with distance.
- Rural prices: no rural Illinois retail series was read. Pass 12 and pass 13 hold small-town Illinois and Michigan advertisements.

## 5. Seasonal variation

Inside 1927 in Chicago (SRC-ECO-002): fresh eggs ran from 35.8 cents a dozen in April to 61.2 cents in December; potatoes from 2.8 cents a pound in November to 6.4 cents in June; butter from 50.1 to 58.8 cents; stove anthracite from $16.25 a ton in April and May to $17.00 in winter. Coal dealers' spring prices were the lowest of the year. Clothing advertisements cluster around school opening (September) and Christmas (December), with sale prices (pass 13). Record the month whenever a price has one.

## 6. Secondhand, pawn, auction and rental

Evidence is thin and mostly descriptive:

- Maxwell Street (SRC-ECO-016, Wirth 1928): stands sold secondhand trousers, odd-size and out-of-style shoes, and broken spectacles, watches, jewelry, pocketknives and tools salvaged by junk peddlers. Prices were not fixed; sellers asked far above the eventual price and buyers bargained. Wirth's anecdotes (caps "fifty cents" that became seventy-five; a razor offered at $2.50 and refused at 25 cents) are illustrations, not price observations.
- Chicago's junk ordinance of May 19, 1926 (SRC-ECO-026) charged $200 a year for a retail or wholesale junk dealer's license, $15 for each junk wagon and $15 for a junk peddler; dealers had to hold goods two days before resale, could not buy between 7 p.m. and 6 a.m. or from minors without written parental consent, and could not take pledges or hold a pawnbroker's license. These are license fees (`license`), not goods prices. A 1923 council order on pawnbrokers' purchases and sales was placed on file in 1927 (SRC-ECO-026, index entry only). Pawnbrokers' legal interest rates in Illinois in 1927 were not read.
- No 1927 Chicago pawn-loan, auction or rental price was found. Record any that other workstreams find as `secondhand` or `rental`, with condition and period.

## 7. Military surplus

No 1927 army-navy store price list or advertisement was read in this pass. Surplus also reached ordinary buyers through mail order: the 1926-27 Ward catalogue sold "Genuine Army Mittens that we bought from the Government" (protective-equipment workstream, EQ-PRO-0027; price unreadable in OCR). Do not assume surplus goods were cheap or abundant in 1927 without a dated source; much First World War surplus had been sold off in the early 1920s, but that is a lead to check, not a finding. Record surplus prices as `military-surplus` with the original item and its condition.

## 8. Quick checklist for a price observation

1. One price, one seller, one date, one place.
2. Which kind (section 1)? Cash or credit? Sale or regular?
3. Shipping included or extra? Which house edition?
4. OCR or page image? If OCR, say "OCR digits not checked" in `notes`.
5. Chicago, elsewhere, or national? Set `confidence` accordingly.
6. Compare with wages only through `historical-economics.md`, and say which wage.
