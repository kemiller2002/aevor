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
# OD-WEB-011 (2026-12-12): the cinematic composition is the deployed site.
# Unfilled art slots render original CSS scenes; only publication-approved art
# can appear (artslots.fsx, verify.fsx). AEVOR_COMPOSITION=editorial rebuilds
# the previous design locally.
cp brand/cinematic.css brand/scenes.css brand/editorial.css dist/assets/brand/
AEVOR_COMPOSITION="${AEVOR_COMPOSITION:-site}" dotnet fsi generate.fsx pages dist
touch dist/.nojekyll
dotnet fsi cards.test.fsx
dotnet fsi verify.fsx

# The design preview became the site. Every page it had forwards to the same
# page on the site, so links shared during the preview keep working.
redirect() { # $1: route path ("" for home), e.g. "world/chicago/"
  local dir="dist/preview/cinematic/$1" up="../../" part
  for part in ${1//\// }; do up="../$up"; done
  mkdir -p "$dir"
  cat > "$dir/index.html" <<HTML
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=$up$1">
<link rel="canonical" href="$up$1">
<title>Aevor</title>
</head>
<body>
<main><p>The design preview is now the Aevor website. <a href="$up$1">Continue to this page on the site</a>.</p></main>
</body>
</html>
HTML
}
grep -o '"path": "[^"]*"' dist/build-info.json | cut -d'"' -f4 | sort -u | grep -v '^404/$' \
  | while read -r route; do redirect "$route"; done
