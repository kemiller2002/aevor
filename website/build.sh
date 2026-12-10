#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
version=1.3.1
archive="echelon-foundry-design-system-$version.tgz"
url="https://github.com/kemiller2002/forma/releases/download/v$version"
grep -qx "forma $version" forma.lock
mkdir -p .build
curl -fsSL --retry 3 "$url/$archive" -o ".build/$archive"
printf '%s  %s\n' '18ca14fbb08d9fe09c233adbf2e712ecf05ea11a6a06418cd6ea37fb4ea27c04' ".build/$archive" | sha256sum -c -
rm -rf .build/package dist
tar -xzf ".build/$archive" -C .build
mkdir -p dist/assets/forma dist/assets/brand
curl -fsSL --retry 3 "$url/forma-marketing.css" -o dist/assets/forma/forma-marketing.css
hash="$(awk '/^asset forma-marketing.css sha256:/{sub("sha256:","",$3); print $3}' forma.lock)"
printf '%s  %s\n' "$hash" dist/assets/forma/forma-marketing.css | sha256sum -c -
dotnet run --project .build/package/tools/BrandCompiler/BrandCompiler.fsproj -- brand dist/assets/brand
test -s dist/assets/brand/aevor.css
cp brand/identity.css dist/assets/brand/identity.css

mkdir -p dist/assets/fonts
cp fonts/*.woff2 fonts/fonts.css fonts/OFL-*.txt dist/assets/fonts/
dotnet fsi generate.fsx pages dist
touch dist/.nojekyll
dotnet fsi verify.fsx
