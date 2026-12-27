#!/usr/bin/env bash
# Run from a generated development site. Only edit an isolated copy.
set -euo pipefail
cd "$(dirname "$0")/.."
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cp -R dist/. "$work/"
dotnet fsi verify.fsx "$work"
sed -i 's@href="#times"@href="missing/"@' "$work/archives/index.html"
sed -i 's@The Missing Piece@Stale specimen@g' "$work/play/index.html"
sed -i 's@</main>@<p>GM ONLY</p><a download href="unavailable.pdf">Kit</a></main>@' "$work/start/index.html"
sed -i '/<main /,/<\/main>/s@href="../../start/"@href="../../play/"@g' "$work/start/play/index.html"
sed -i 's@</main>@<p>You begin with five Resolve. A bad shoulder costs −2. Stop rolling once you succeed.</p></main>@' "$work/play/combat/index.html"
sed -i 's@</main>@<p>Tomas is alive in the overlap. Something hears about it. Someone hears about it later.</p></main>@' "$work/adventures/the-warehouse-that-remembered/index.html"
sed -i 's@</main>@<p>Magic wears out.</p></main>@' "$work/world/hidden-knowledge/index.html"
sed -i 's@Playtest Edition 1@the current rules@g' "$work/play/learn/index.html"
if dotnet fsi verify.fsx "$work" >"$work/log" 2>&1; then exit 1; fi
for reason in "missing target missing/" "stale card specimen" "internal trial material" "download offered" "missing Play return" "five starting Resolve" "minus-two injury penalty" "stopping at the first success" "the missing man" "where the missing man is" "why magic stops working" "line of card W21" "does not say which edition"; do
  grep -F "$reason" "$work/log" || { cat "$work/log"; exit 1; }
done
