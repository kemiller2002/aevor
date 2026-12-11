#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
version=1.6.0
archive="echelon-foundry-design-system-$version.tgz"
url="https://github.com/kemiller2002/forma/releases/download/v$version"
grep -qx "forma $version" forma.lock
mkdir -p .build
curl -fsSL --retry 3 "$url/$archive" -o ".build/$archive"
printf '%s  %s\n' '8f8954dea1d9a567095b74b76bf932fcc5306308d7d890d618e2925cc5499de1' ".build/$archive" | sha256sum -c -
rm -rf .build/package dist
tar -xzf ".build/$archive" -C .build
mkdir -p dist/assets/forma dist/assets/brand
curl -fsSL --retry 3 "$url/forma-marketing.css" -o dist/assets/forma/forma-marketing.css
hash="$(awk '/^asset forma-marketing.css sha256:/{sub("sha256:","",$3); print $3}' forma.lock)"
printf '%s  %s\n' "$hash" dist/assets/forma/forma-marketing.css | sha256sum -c -
# Theme choice (forma#223, OD-WEB-003): the opt-in bootstrap is a release asset
# beside the package. Verify it against forma.lock and against the integrity
# manifest inside the digest-pinned package, so both sources must agree.
curl -fsSL --retry 3 "$url/forma-theme-bootstrap.js" -o dist/assets/forma/forma-theme-bootstrap.js
bootstrap="$(awk '/^asset forma-theme-bootstrap.js sha256:/{sub("sha256:","",$3); print $3}' forma.lock)"
packaged="$(grep -o '"sha256": *"[0-9a-f]*"' .build/package/dist/theme-bootstrap.json | grep -o '[0-9a-f]\{64\}')"
test "$bootstrap" = "$packaged"
printf '%s  %s\n' "$bootstrap" dist/assets/forma/forma-theme-bootstrap.js | sha256sum -c -
dotnet run --project .build/package/tools/BrandCompiler/BrandCompiler.fsproj -- brand dist/assets/brand
test -s dist/assets/brand/aevor.css
cp brand/identity.css dist/assets/brand/identity.css

mkdir -p dist/assets/fonts
cp fonts/*.woff2 fonts/fonts.css fonts/OFL-*.txt dist/assets/fonts/
dotnet fsi generate.fsx pages dist
touch dist/.nojekyll
dotnet fsi verify.fsx

# Visitable cinematic design preview (noindex), deployed at preview/cinematic/
# beside the unchanged editorial site. Same content and stylesheet as the
# specimen; unfilled art slots render original CSS scenes, never fixtures, and
# only publication-approved art can appear (artslots.fsx, verify.fsx).
preview=dist/preview/cinematic
mkdir -p "$preview"
cp -R dist/assets "$preview/"
cp brand/cinematic.css brand/scenes.css "$preview/assets/brand/"
AEVOR_COMPOSITION=preview dotnet fsi generate.fsx pages "$preview"
dotnet fsi verify.fsx "$preview"
