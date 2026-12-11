# Aevor website (development preview)

Static, indexable HTML styled by Forma, with no JavaScript on public pages. It is deployed to GitHub Pages (custom domain `aevor.kevinmmiller.us`) from `main` through GitHub Actions, as authorised by the owner on 2026-12-07 (OD-WEB-002). The deployed site is still a development preview: pages carry `noindex` and say so. Building with `AEVOR_RELEASE=true` for an indexable public launch needs separate owner approval (WEB-LAUNCH-022).

## Build

Requires Bash, curl, sha256sum and the .NET SDK pinned in `global.json` (10.0.404).

```sh
bash website/build.sh          # downloads Forma 1.6.0, verifies hashes, compiles the brand, generates and verifies dist/
```

- `pages/**/content.html`: page bodies (Forma markup; `{{root}}` is replaced by the relative site root).
- `generate.fsx`: wraps the bodies in Forma's canonical shell from one route table and writes `dist/build-info.json`. `AEVOR_SITE_BASE` (default `/`) only affects the 404 page; `AEVOR_RELEASE=true` removes `noindex` and is reserved for an approved release.
- `brand/aevor.brand.json`: Aevor's Forma brand manifest (Midnight = dark, Archive = light). Forma's BrandCompiler enforces contrast.
- `fonts/`: self-hosted candidate brand fonts with OFL licences and provenance.
- `verify.fsx`: links, landmarks, metadata, no-script structure, and the artwork gate (only `publication_approved` assets may appear in output).

To view: serve `website/dist` with any static server, for example `python3 -m http.server -d website/dist`.

## Cinematic design preview (`/preview/cinematic/`)

`build.sh` also builds the proposed cinematic composition (VP02/VP03) into `dist/preview/cinematic/`, deployed beside the unchanged editorial site at <https://aevor.kevinmmiller.us/preview/cinematic/>. Same generator and routes, `AEVOR_COMPOSITION=preview`:

- content from `pages/cinematic/` where present (the home page), otherwise the shared fragments, plus the Adventures pages;
- `brand/cinematic.css` (composition) and `brand/scenes.css` (original CSS-drawn scenes);
- unfilled art slots render a CSS scene, never a labelled fixture; an asset assigned in `art-slots.json` renders only when it is `publication_approved` (`artslots.fsx`);
- every page is `noindex`, opens with a "Design preview" notice and a link back to the current site, and has no 404 of its own;
- `verify.fsx dist/preview/cinematic` fails on any fixture or placeholder, a missing notice, or a release build.

Noindex is not access control: only publication-eligible content and art may enter the preview. The development specimen (`build-specimen.sh`, `dist-vp02/`, labelled fixtures) is unchanged and never deployed. Replacing the home page with the preview composition needs the owner's visual approval.

## Browser tests and screenshots

```sh
cd website/tests && npm ci
node browser-acceptance.mjs                 # BROWSER=chromium|firefox|webkit
node screenshots.mjs <label>                # every route × 7 widths × both themes
```

CI (`.github/workflows/website-preview.yml`) runs the build, then acceptance and screenshots in Chromium, Firefox and WebKit, and uploads `aevor-website-preview` plus `aevor-website-evidence-<browser>` artifacts. On `main` (push or manual dispatch), a `deploy` job publishes the tested `aevor-website-preview` artifact to GitHub Pages, only after every browser job passes. Pull requests never deploy. The repository's Pages source must be set to GitHub Actions.

## Records

`docs/website/development/`: checkpoint history with screenshots, Echelon capability register, owner decision queue, known defects.
