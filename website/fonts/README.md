# Aevor website fonts

Candidate brand typography for review. Final type selection needs owner approval (WEB-ID-009); these files are not a final decision.

| Role (brand manifest) | Family | File | Source | sha256 | Licence |
|---|---|---|---|---|---|
| display (headings, wordmark text) | Cormorant Garamond, variable 300–700 | `cormorant-garamond-latin-wght-normal.woff2`, `-italic.woff2` | npm `@fontsource-variable/cormorant-garamond@5.3.1` | `d80df8ff…40b235`, `6f2f5c3b…036e55` | SIL OFL 1.1 (`OFL-cormorant-garamond.txt`) |
| sans (body, navigation, controls) | Source Sans 3, variable 200–900 | `source-sans-3-latin-wght-normal.woff2` | npm `@fontsource-variable/source-sans-3@5.3.2` | `19143dca…60c7d5` | SIL OFL 1.1 (`OFL-source-sans-3.txt`) |

Why two families (WEB-TYP-002): Cormorant Garamond carries the historical editorial voice at display sizes only (it is too delicate below about 20 px); Source Sans 3 carries reading text, navigation and controls, with clear numerals for dice values (WEB-TYP-013). Libre Baskerville and Cinzel from the candidate list were not added: Forma's brand manifest has no separate long-form serif role, and a third display face would be redundant. Special Elite remains reserved for in-world documents, none of which exist yet.

The OFL permits commercial use, embedding and redistribution with the licence; the fonts may not be sold on their own (WEB-VIS-011, WEB-TYP-011). Only the Latin subset is shipped; add subsets if non-Latin text appears. Monospace uses system fonts.
