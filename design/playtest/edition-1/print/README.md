# Building the printed materials

This folder turns the edition's data and Markdown into printable HTML and PDF.

```bash
./build.sh          # build everything into out/
./build.sh test     # build fresh Letter and A4 sets in a temporary folder and check them
./build.sh --paper a4 --out /some/folder    # an A4 set
```

You need Node, a `playwright` package with Chromium that Node can find, `pdftotext` and `pdfinfo` (Poppler), and `git`. Each command takes a few seconds. **Run the build and commit `out/` whenever a source changes.** The test fails if a page in `out/` is older than its source.

## Where things come from

| Printed | Source |
|---|---|
| Ready-made characters | [characters/pregens.json](../characters/pregens.json) |
| World and Agency cards | [cards/cards.json](../cards/cards.json) |
| Blank sheets, reference, GM summary | `src/sheets.mjs` |
| Rules, adventure and every other document | The Markdown files listed in `manifest.json` |

**To print another Markdown file**, add a line to `manifest.json` and build. `source` is the path from `edition-1`, and `out` is the name of the printed file. Add `"audience": "gm"` to mark each page for the GM. Add `"layout": "dense"` for a compact page to use at the table, or `"layout": "cut"` for handouts, where each part between rules is kept in one piece. If a listed file doesn't exist, the build stops and says which one. Links to other listed files become links to their printed pages. Links to unlisted local files keep their words and lose the link.

## How it works

`src/render.mjs` takes data and returns strings. Files are read in `src/inputs.mjs`, and `build.mjs` writes the results. The Markdown renderer (`src/markdown.mjs`) is our own and covers what these files use. It escapes any HTML it meets. The pages contain no JavaScript.

## Folio

Pages are built from [Folio](https://github.com/kemiller2002/folio), Echelon Foundry's print components: `ef-print-bounded-sheet` for each sheet of paper, `ef-print-document` for the documents, and `ef-print-table`, `ef-print-callout`, `ef-print-footer`, `ef-print-section`, `ef-print-keep` and `ef-print-code` inside them. `build.sh` fetches it at commit `f3502edd917780518f2da2f8f3be7c4a1f5ef7f4` into a temporary folder, or uses `FOLIO_DIR` if you set it. Its source is not kept in this repository. Its stylesheet does travel inside the built pages in `out/`, because they can't be displayed without it.

Folio is © 2026 Kevin Miller, under the [PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0). The required notice is in the built stylesheet. Commercial use of these pages needs a separate license for Folio. Folio has no landscape bounded sheet, so `src/aevor-print.css` adds one for the GM summary.

## Why Forma isn't used

[Forma](https://github.com/kemiller2002/forma) supplies the website's screen components and its dark theme. These pages are black on white, have no interactive components beyond plain form fields, and take their measurements from paper. Folio and one small Aevor stylesheet cover all of that, so adding Forma would mean a second download with nothing used from it. The fonts are the same as the website's (Cormorant Garamond and Source Sans 3, SIL Open Font License, texts in `out/assets`).

## What the test checks

Page counts and sizes. No text or field outside its box or page, on Letter and on A4. No text under 8.5 points. Title, language, heading order, source order, labels on every field, tagged PDFs. Every card text in the PDF. Every character page against the JSON. The starter sheet filled in through its labels and printed on one page. No sideways scrolling or overlaps on a phone for the main sheets, the cards and the rules. The Markdown renderer.

It doesn't check a real printer, a screen reader or a browser other than Chromium.
