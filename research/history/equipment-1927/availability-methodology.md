# Availability methodology

Status: program standard, 2026-12-04.

An object could exist in 1927 and still be out of reach for an ordinary Chicago resident. The registry therefore separates three questions:

1. **Did it exist in 1927?** (`existedIn1927`: yes, no, unknown.)
2. **Could someone in Chicago get it?** (`chicagoAvailability`: documented, inferred, unknown, not-available.)
3. **How available was it, and to whom?** (`classification`, with regional and social detail in `availabilityObservations`.)

## Classifications

The classification on an equipment record describes an ordinary adult resident of Chicago in 1927 with the means of a regularly employed worker, unless `geographicNotes` says otherwise. Availability observations record other regions and populations.

| Classification | Meaning | Typical evidence |
|---|---|---|
| `ubiquitous` | Nearly everyone owned or used it daily. | Household surveys, census, government cost-of-living studies. |
| `common` | Widely owned or seen. Most people could get one easily. | Many retailers, cheap mail-order listings, frequent mentions in household budgets. |
| `commercially-available` | Ordinary shops or mail order sold it to the public, but most people did not own one. | Retail advertisements, catalog listings. |
| `specialist` | Sold through trade, professional or sporting channels to people with a particular occupation or interest. | Trade catalogs, professional suppliers. |
| `uncommon` | Sold, but expensive or scarce enough that few owned one. | High prices, few dealers, luxury advertising. |
| `rare` | Very few existed or circulated. | Small production runs, collector records. |
| `institutional` | Held by institutions (police, hospitals, universities, railways, the military) rather than individuals. | Procurement records, institutional histories. |
| `restricted` | Law or regulation limited ownership, sale or carrying. Record the law in `legalConsiderations`. | Statutes, ordinances, court records. |
| `experimental` | Prototype or trial stage. Not on general sale. | Patents, trade press, laboratory reports. |
| `obsolete-but-surviving` | No longer standard, but still in use or circulating. | Older catalogs, surplus sales, later recollections. |
| `antique-or-collectible` | Circulated mainly as an antique, heirloom or collector's object. | Dealer advertisements, museum records. |
| `anachronistic` | Did not exist in 1927 or was not available until later. Only for `comparative` records. | Introduction dates. |
| `unverified` | Not enough evidence to classify. | — |

## Rules

- A classification above `unverified` needs a `basis` that names the evidence. If that basis is only inference, the record's `confidence` must say so.
- `restricted` describes the legal position. A restricted item can still be common. Record both: classify by legal position and use an availability observation for actual prevalence, or the reverse, and explain the choice in `basis`.
- An advertisement in Chicago supports `chicagoAvailability: documented`. A national mail-order catalog supports `inferred`, because mail order delivered to Chicago, unless the catalog limits shipping.
- Price is evidence of accessibility, not of ownership. Compare prices with the wage baselines in `historical-economics.md` before calling something affordable.
- Record occupation, class, gender, race and community where the evidence shows that access differed. Chicago in 1927 had legal and informal barriers, for example in housing, employment and services. Record them with sources and do not invent them.
- An object can be `institutional` in Chicago and `common` elsewhere, or the reverse. Use availability observations for the differences.
