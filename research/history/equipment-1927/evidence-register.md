# Evidence register

Evidence is recorded at the level of the claim, inside the registry, so that every claim stays next to its support:

| Claim | Where its evidence lives |
|---|---|
| An equipment record as a whole | `citations` (source, locator, what it supports) and `confidence` |
| Manufacturer or example | `sourceIds` on the named entry |
| A price | the price observation's `sourceId`, `locator`, `observationType` and `confidence` |
| Availability in a region or population | the availability observation's `sourceIds`, `basis` and `confidence` |
| A dependency | the relationship's `basis`, `confidence` and `sourceIds` |
| A character possession profile | `sourceIds` and `confidence` |

The validator (`src/Aevor.Equipment`) enforces the link between confidence and evidence: strong confidence needs a source that was actually read, corroboration needs two, and a documented price needs a read source. See [src/Aevor.Equipment/README.md](../../../src/Aevor.Equipment/README.md) for the rules.

## Conflicting evidence

Where sources disagree, the record keeps both: the conflict goes in the source's `conflicts`, the claim's confidence becomes `contradicted` or is lowered, and the reasoning for the current conclusion goes in the dossier. Conflicts that matter beyond one record are listed in [unresolved-questions.md](unresolved-questions.md). Uncertainty is never resolved silently.

## Review

Independent review findings, and how each was resolved, are in [reviews/](reviews/).
