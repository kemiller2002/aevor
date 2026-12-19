#!/usr/bin/env bash
# Builds the development-only VP02 cinematic specimen into dist-vp02/.
# It is never deployed: the workflow publishes website/dist only, the
# generator refuses a cinematic release build, and verify.fsx rejects
# specimen markup in any non-specimen build. Runs ./build.sh first when needed.
set -euo pipefail
cd "$(dirname "$0")"
# The generator also needs the verified Forma package that build.sh unpacks.
{ test -f dist/assets/brand/aevor.css && test -f .build/package/tools/BrandCompiler/BrandCompiler.fsproj; } || ./build.sh
dotnet fsi artslots.test.fsx
rm -rf dist-vp02
mkdir -p dist-vp02
cp -R dist/assets dist-vp02/
cp brand/cinematic.css dist-vp02/assets/brand/cinematic.css
cp brand/editorial.css dist-vp02/assets/brand/editorial.css
AEVOR_COMPOSITION=cinematic dotnet fsi generate.fsx pages dist-vp02
dotnet fsi verify.fsx dist-vp02

