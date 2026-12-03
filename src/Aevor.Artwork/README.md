# Aevor artwork reconciliation tool

F# command-line tool for inventorying, de-duplicating and validating Aevor artwork. It never modifies, moves, re-encodes or deletes image files; it only writes the generated JSON and Markdown listed below.

Requires the .NET 8 SDK. Image decoding uses Magick.NET-Q8-AnyCPU (Apache-2.0), which handles PNG, JPEG, WebP, GIF, TIFF and AVIF. SVG is detected and its declared size recorded, but it is not rasterized.

## Commands

Run from the repository root:

```sh
dotnet run --project src/Aevor.Artwork -- inventory   # writes docs/art/artwork-inventory.json
dotnet run --project src/Aevor.Artwork -- variants    # writes docs/art/artwork-variants.json
dotnet run --project src/Aevor.Artwork -- report      # renders docs/art/reconciliation/{remediation-queue,quality-assurance-register}.md from docs/art/qa-register.json
dotnet run --project src/Aevor.Artwork -- validate    # checks manifest, queue, approvals, QA register and coverage; exits 1 on errors
dotnet run --project src/Aevor.Artwork -- all         # all of the above
dotnet run --project src/Aevor.Artwork -- all --check # verify generated files are current without writing
dotnet test tests/Aevor.Artwork.Tests
```

## What each identifier means

| Field | Meaning |
|---|---|
| `sha256` | SHA-256 of the exact file bytes. The identity used by the manifest. |
| `gitBlob` | Git object ID (`git hash-object`). Changes if bytes change; not interchangeable with SHA-256. |
| `decodedPixelSha256` | SHA-256 of decoded RGBA pixels. Equal values mean the same picture in different containers. |
| `perceptualHashes` | aHash/dHash/pHash for similarity **screening only**. Never proof of equivalence. |
| generation ID | Image-generator identifier recorded in production records. Only provenance can supply it. |

Formats are detected from file contents. `extensionMismatch` marks files such as JPEGs saved with a `.webp` name.

## Variant detection

Exact duplicates come from matching bytes, and lossless conversions from matching decoded pixels. Other pairs are only proposed when their pHash Hamming distance is 10 or less. A proposed pair is then checked with a 64×64 luminance mean absolute difference and classified as `recompressed_copy`, `resized_copy`, `near_identical_variant_or_edit` or `perceptual_match_unconfirmed`. The "suggested higher-quality source" is a heuristic that prefers lossless files, correct extensions and larger files; it never establishes which file is the original. Independently generated illustrations of the same subject are found by visual review and recorded in `qa-register.json`.

## Validation codes

`M` manifest, `I` inventory, `Q` production queue, `A` approval register, `R` QA register. Errors fail the build. Warnings include unregistered images (`I001`), extension mismatches (`I003`) and registered bytes without a recorded repository path (`M008`). Paths listed in `docs/art/reconciliation-config.json` are exempt from registration checks.

## Idempotency

The tool writes no timestamps and sorts all output by path. A file is rewritten only when its content changes, so a second run against unchanged inputs changes nothing. `--check` exits non-zero if any generated file is stale.

## Processing a new batch of artwork

1. Add the files under `artwork/incoming/`. Do not rename or re-encode them.
2. Run `inventory` and `variants`, then `validate`. New images appear as `I001` warnings.
3. Visually inspect every new unique image, at full resolution and with crops. Add a `qa-register.json` entry and an `asset-manifest.json` record (status `candidate`, with an intake ID and provisional assignment) for each one.
4. Run `report`, then `validate`. Missing QA coverage (`R006`) must be zero.
5. Approvals are recorded only in `approval-register.json` and only from documented owner decisions.
