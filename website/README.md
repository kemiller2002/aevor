# Aevor website (development preview)

Static, indexable HTML styled by Forma, with no JavaScript on public pages. It is deployed to GitHub Pages (custom domain `aevor.kevinmmiller.us`) from `main` through GitHub Actions, as authorised by the owner on 2026-12-07 (OD-WEB-002). The deployed site is still a development preview: pages carry `noindex` and say so. Building with `AEVOR_RELEASE=true` for an indexable public launch needs separate owner approval (WEB-LAUNCH-022).

## Build

Requires Bash, curl, sha256sum and the .NET SDK pinned in `global.json` (10.0.404).

```sh
bash website/build.sh          # downloads Forma 1.6.0, verifies hashes, compiles the brand, generates and verifies dist/
```

- `pages/**/content.html`: page bodies (Forma markup; `{{root}}` is replaced by the relative site root).
- `generate.fsx`: wraps the bodies in Forma's canonical shell from one route table and writes `dist/build-info.json`. `AEVOR_SITE_BASE` (default `/`) only affects the 404 page; `AEVOR_RELEASE=true` removes `noindex` and is reserved for an approved release.
- `cards.fsx`: card specimens rendered from `assets/cards/definitions/prototypes.json` (`{{card:<id>}}` in a fragment).
- `pe1.fsx`: everything the rules pages repeat from Playtest Edition 1 (`design/playtest/edition-1`): the number tables, five example characters, ready-made characters from `characters/pregens.json`, and cards in the edition's wording from `cards/cards.json`. Fragments use `{{pe1:targets}}` and similar, or `{{pe1-card:W06}}`. Line art still comes from the canonical prototypes. `pe1.test.fsx` fails the build if a table disagrees with the edition or a worked sum is wrong.
- `sheet.fsx`: the character sheet for Playtest Edition 1, a typed field model rendered as HTML (`{{sheet}}`).
- `brand/editorial.css`: interior editorial compositions (chapters, diagrams, specimens, chronicles).
- `brand/aevor.brand.json`: Aevor's Forma brand manifest (Midnight = dark; Archive is retained as historical palette data only). Forma's BrandCompiler enforces contrast.
- `fonts/`: self-hosted candidate brand fonts with OFL licences and provenance.
- `verify.fsx`: links, landmarks, metadata, no-script structure, and the artwork gate (only `publication_approved` assets may appear in output). It also fails on superseded rules, on a rules page that does not name Playtest Edition 1, and on anything the edition keeps from players (adventure secrets, the GM's two lines of each World card, why magic can stop working).

To view: serve `website/dist` with any static server, for example `python3 -m http.server -d website/dist`.

## Cinematic composition (deployed site)

The owner made the cinematic composition (VP02/VP03) the deployed site on 2026-12-12 (OD-WEB-011). `build.sh` builds it into `dist/` with `AEVOR_COMPOSITION=site` (the default):

- content from `pages/cinematic/` where present (the home page), otherwise the shared fragments, plus the Adventures pages;
- `brand/cinematic.css` (composition) and `brand/scenes.css` (original CSS-drawn scenes);
- unfilled art slots render a CSS scene, never a labelled fixture; an asset assigned in `art-slots.json` renders only when it is `publication_approved` (`artslots.fsx`);
- `verify.fsx` fails on any fixture, placeholder or design preview notice.

The former preview addresses under `/preview/cinematic/` forward to the same pages on the site. `AEVOR_COMPOSITION=editorial ./build.sh` rebuilds the previous editorial design locally; it is not deployed. Noindex is not access control: only publication-eligible content and art may be built. The development specimen (`build-specimen.sh`, `dist-vp02/`, labelled fixtures) is unchanged and never deployed.

## Browser tests and screenshots

```sh
cd website/tests && npm ci
node browser-acceptance.mjs                 # BROWSER=chromium|firefox|webkit
node screenshots.mjs <label>                # every route × 7 widths × both OS preferences (always Midnight)
```

CI (`.github/workflows/website-preview.yml`) runs the build, then acceptance and screenshots in Chromium, Firefox and WebKit, and uploads `aevor-website-preview` plus `aevor-website-evidence-<browser>` artifacts. On `main` (push or manual dispatch), a `deploy` job publishes the tested `aevor-website-preview` artifact to GitHub Pages, only after every browser job passes. Pull requests never deploy. The repository's Pages source must be set to GitHub Actions.

## Visitor to play (WEB-ENG, in development)

- `encounter.fsx`: the narrated sample scene, "The drawing on the table": one opening, five first actions, ten endings, as static pages under `start/scene/`.
- `start.fsx` and `pages/start/**`: Play Aevor (`start/`), the player and GM paths, what the first evening is planned to ask and the invitation text.
- `tests/visitor-to-play.mjs` with `tests/visitor-to-play.matrix.json`: walks every path without script and compares the endings. Part of `browser-acceptance.mjs`; `node visitor-to-play.mjs` runs it alone.
- Records: `docs/website/development/visitor-to-play/`.

## Records

`docs/website/development/`: checkpoint history with screenshots, Echelon capability register, owner decision queue, known defects.

## Fixed appearance (OD-WEB-014)

The website always uses Midnight (dark), including the first paint, all routes, mobile, and no-script use. The masthead has no theme control and loads no preference bootstrap. Previous Archive/System choices and OS preferences are ignored. The light palette stays in the shared Forma brand manifest for compiler compatibility and historical design reference, not as an accessible website appearance. Browser tests deliberately vary OS preferences and legacy storage to prove that the site does not switch. Paper-like character sheets, cards, documents and their print styles are unchanged.

## Journey regression checks

Run `bash website/tests/negative-controls.sh` after the build. It mutates only a temporary copy.
From website/tests run `npm ci`, then `BROWSER=chromium node journeys.mjs` and `BROWSER=chromium node visitor-to-play.mjs`. Repeat with firefox and webkit. The former walks the concepts, mechanics, Archives and world paths and captures Chromium screenshots in results/. The latter compares the Isabel endings and Play paths to the independent matrix. Rerun on a nested build with AEVOR_SITE_BASE set during generation. The historical editorial layout shares the routes to keep links valid. The kit renderer stays in Preview and the five synthetic checks run outside dist.
