#!/usr/bin/env bash
# Builds every printable into print/out, or runs the checks with: ./build.sh test
# Folio is fetched at a pinned commit into a temporary directory and is never copied into this repository
# as a dependency. Set FOLIO_DIR to use a checkout you already have.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
folio_repo=https://github.com/kemiller2002/folio
folio_commit=f3502edd917780518f2da2f8f3be7c4a1f5ef7f4
if [ -z "${FOLIO_DIR:-}" ]; then
  work="$(mktemp -d)"
  trap 'rm -rf "$work"' EXIT
  (cd / && GIT_LFS_SKIP_SMUDGE=1 git clone --quiet --filter=blob:none --no-checkout "$folio_repo" "$work/folio")
  GIT_LFS_SKIP_SMUDGE=1 git -C "$work/folio" checkout --quiet "$folio_commit"
  export FOLIO_DIR="$work/folio"
fi
if [ "${1:-}" = test ]; then shift; node "$here/test.mjs" "$@"; else node "$here/build.mjs" "$@"; fi
