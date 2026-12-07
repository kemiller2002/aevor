# Aevor website (development preview)

Static, indexable HTML styled by Forma, with no JavaScript on public pages. This is an internal development preview, not a public launch. Do not enable GitHub Pages deployment or publish the artifact until the owner approves (WEB-LAUNCH-022; see `docs/website/development/owner-decision-queue.md`).

## Build

Requires Bash, curl, sha256sum and the .NET SDK pinned in `global.json` (10.0.404).

```sh
bash website/build.sh          # downloads Forma 1.3.1, verifies hashes, compiles the brand, generates and verifies dist/
```

- `pages/**/content.html`: page bodies (Forma markup; `{{root}}` is replaced by the relative site root).
- `generate.fsx`: wraps the bodies in Forma's canonical shell from one route table and writes `dist/build-info.json`. `AEVOR_SITE_BASE` (default `/`) only affects the 404 page; `AEVOR_RELEASE=true` removes `noindex` and is reserved for an approved release.
- `brand/aevor.brand.json`: Aevor's Forma brand manifest (Midnight = dark, Archive = light). Forma's BrandCompiler enforces contrast.
- `fonts/`: self-hosted candidate brand fonts with OFL licences and provenance.
- `verify.fsx`: links, landmarks, metadata, no-script structure, and the artwork gate (only `publication_approved` assets may appear in output).

To view: serve `website/dist` with any static server, for example `python3 -m http.server -d website/dist`.

## Browser tests and screenshots

```sh
cd website/tests && npm ci
node browser-acceptance.mjs                 # BROWSER=chromium|firefox|webkit
node screenshots.mjs <label>                # every route × 7 widths × both themes
```

CI (`.github/workflows/website-preview.yml`) runs the build, then acceptance and screenshots in Chromium, Firefox and WebKit, and uploads `aevor-website-preview` plus `aevor-website-evidence-<browser>` artifacts.

## Records

`docs/website/development/`: checkpoint history with screenshots, Echelon capability register, owner decision queue, known defects.
