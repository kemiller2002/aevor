# Source register

The authoritative source register is machine-readable: each workstream's sources are in `registry/records/<workstream>.json` (`sources`), and `registry/sources.json` gathers them all, sorted by identifier and tagged with their workstream. This page explains how to read it and records program-level notes about source families.

## Fields

Every source records: identifier (`SRC-<PFX>-<NNN>`), author or institution, title, publication date, page or catalog locator, stable URL or archival identifier, geographic context, date accessed, source type, access level, an evidence summary, a reliability assessment, known limitations and conflicting evidence. See [research-methodology.md](research-methodology.md) sections 4 and 5.

## What a source type can establish

| Source type | Establishes | Does not establish |
|---|---|---|
| Advertisement, catalog | That a product was marketed at a price, at a date, by a seller. | That people bought it, or that the price applied elsewhere. |
| Museum record | That an object existed, with the museum's dating. | Commercial availability, prevalence or price. |
| Patent | That a concept was filed or granted. | That it was made or sold. |
| Newspaper report | That an event or claim was reported. | That the report is accurate. |
| Statute, ordinance | What the law said. | How it was enforced. |
| Government statistics | Measured or estimated aggregates for a defined population. | Any individual's experience. |
| Later secondary work | The author's synthesis. Weigh by scholarship and citations. | Primary detail it does not cite. |
| Repository research | What an earlier Aevor pass recorded, with its own qualifications. | Anything the earlier pass did not verify. |

## Recurring source families

These collections recur across workstreams. Prefer the same edition and identifier when citing them so that duplicates can be reconciled (validator warning W001).

- Sears, Roebuck and Co. and Montgomery Ward general catalogs, 1926–1928 editions. Both companies were headquartered in Chicago. Record edition (season and year) and page.
- U.S. Bureau of Labor Statistics bulletins and the *Monthly Labor Review*, via FRASER (Federal Reserve Bank of St. Louis).
- *Illinois Crime Survey* (Illinois Association for Criminal Justice, 1929), which looks back on Chicago in 1926–27.
- Chronicling America (Library of Congress) and local library newspaper digitizations.
- Museum collection databases: Smithsonian, The Henry Ford, Chicago History Museum, Springfield Armory, Wisconsin Historical Society.

Reconciliation notes from the coordinator are added in [research-log.md](research-log.md).
