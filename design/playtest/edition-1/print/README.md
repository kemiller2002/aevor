# Building the printed materials

This folder turns the edition's data and Markdown into printable HTML and PDF.

```bash
./build.sh          # build everything into out/
./build.sh test     # build fresh Letter and A4 sets in a temporary folder and check them
./build.sh --paper a4 --out /some/folder    # an A4 set
```

You need Node, a `playwright` package with Chromium that Node can find, `pdftotext` and `pdfinfo` (Poppler), and `git`. The build takes a few seconds and the test takes about 20. **Run the build and commit `out/` whenever a source changes.** The test fails if a page in `out/` is older than its source.

## Where things come from

| Printed | Source |
|---|---|
| Ready-made characters | [characters/pregens.json](../characters/pregens.json) |
| World and Agency cards | [cards/cards.json](../cards/cards.json) |
| Blank sheets, reference, GM summary | `src/sheets.mjs` |
| Player map and GM map | `src/maps.mjs`, drawn from [Handout E](../adventure/warehouse-handouts.md) and [the adventure](../adventure/warehouse-gm.md) |
| Card backs | `src/ornament.mjs` |
| What to print (`out/print-this.pdf`) | The `kits` in `manifest.json`, with page counts taken from the finished PDFs |
| Rules, adventure and every other document | The Markdown files listed in `manifest.json` |

**To print another Markdown file**, add a line to `manifest.json` and build. `source` is the path from `edition-1`, and `out` is the name of the printed file. Add `"audience": "gm"` to mark each page for the GM. Add `"layout": "dense"` for a compact page to use at the table, or `"layout": "cut"` for handouts, where each part between rules is kept in one piece. If a listed file doesn't exist, the build stops and says which one. Links to other listed files become links to their printed pages. Links to unlisted local files keep their words and lose the link.

The other settings in `manifest.json`:

- `"large": true` also prints `<out>-large` in 18 point type. `largeSheets` does the same for sheets. Both come from the same source as the ordinary page, so there is nothing to keep in step.
- `"drawing"` puts one of the maps in place of the diagram typed in letters. The Markdown keeps its typed diagram for people who read it on a screen. The test checks that the player map has the words of Handout E and no others.
- `"answers"` adds lines to write on after every numbered question. `more` gives extra lines to questions that begin with a certain phrase.
- `kits` says who needs which file. `only` and `part` limit an entry to some of its pages.

In any Markdown file, four or more underscores print as a line to write on, `☐` prints as a box to tick, and a table cell such as `1  2  3  4  5` prints as numbers to circle.

## Printing on both sides

`world-cards.pdf` and `agency-cards.pdf` have fronts only. The `-double-sided` files follow each sheet of fronts with its backs. **Flip on the long edge.** That swaps left and right and leaves top and bottom alone, so the backs are laid out from right to left and the grid sits in the middle of the paper. A cross in each side margin shows whether the two sides meet when you hold the sheet up to a light. The pictures stay a quarter of an inch from the cut, so a small shift doesn't show. A short-edge flip works too, because the grid is centered and the backs look the same upside down.

## Accessibility

- **Color.** There is none. Every mark is black, gray or white, so nothing changes for a color-blind reader or in grayscale. The decks differ by bar, picture and word.
- **Contrast.** Text is at least 7 to 1 and lines are at least 3 to 1. The test measures both.
- **Reading across a table.** On a World card the line for everyone is 14 point. An Agency card, which its owner holds, has text of 12.5 points. From 1 meter the World line’s small letters look about as big as 6 point type does at 40 centimeters. That is readable for many people and tiring for some, so there are large cards too, at 21 point. The GM reads the line aloud in any case.
- **Large print.** 18 point type in one column, with 14 point page footers. The large cards are the exception: they are the same cards made half as big again, so their smallest words are about 13 point.
- **Screen readers.** The PDFs have tags, a language, a title and real headings, and the pages have a label on every field. Chromium doesn't write field labels into a PDF, and a PDF from this build can't be filled in. Someone who uses a screen reader should use the web page of a sheet.

## How it works

`src/render.mjs` takes data and returns strings. Files are read in `src/inputs.mjs`, and `build.mjs` writes the results. The Markdown renderer (`src/markdown.mjs`) is our own and covers what these files use. It escapes any HTML it meets. The pages contain no JavaScript.

## Folio

Pages are built from [Folio](https://github.com/kemiller2002/folio), Echelon Foundry's print components: `ef-print-bounded-sheet` for each sheet of paper, `ef-print-document` for the documents, and `ef-print-table`, `ef-print-callout`, `ef-print-footer`, `ef-print-section`, `ef-print-keep` and `ef-print-code` inside them. `build.sh` fetches it at commit `f3502edd917780518f2da2f8f3be7c4a1f5ef7f4` into a temporary folder, or uses `FOLIO_DIR` if you set it. Its source is not kept in this repository. Its stylesheet does travel inside the built pages in `out/`, because they can't be displayed without it.

Folio is © 2026 Kevin Miller, under the [PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0). The required notice is in the built stylesheet. Commercial use of these pages needs a separate license for Folio. Folio has no landscape bounded sheet, so `src/aevor-print.css` adds one for the GM summary.

## Why Forma isn't used

[Forma](https://github.com/kemiller2002/forma) supplies the website's screen components and its dark theme. These pages are black on white, have no interactive components beyond plain form fields, and take their measurements from paper. Folio and one small Aevor stylesheet cover all of that, so adding Forma would mean a second download with nothing used from it. The fonts are the same as the website's (Cormorant Garamond and Source Sans 3, SIL Open Font License, texts in `out/assets`).

## What the test checks

Page counts and sizes. No text or field outside its box or page, on Letter and on A4. No text under 8.5 points, or 18 in large print. Contrast, and that nothing is in color. Title, language, heading order, source order, labels on every field, alt text on every drawing, tagged PDFs whose headings match the page. Every word of every page in its PDF, which catches anything cut off. Every card text in the PDF. Card backs against their fronts after a flip. The words on both maps. Lines after every question on the forms. The sums on the What to print page. Every character page against the JSON. The starter sheet filled in through its labels and printed on one page. No sideways scrolling or overlaps on a phone for the main pages. The Markdown renderer.

It doesn't check a real printer, a screen reader or a browser other than Chromium.
