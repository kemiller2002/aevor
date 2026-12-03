module Aevor.Artwork.Tests.InventoryTests

open System.IO
open Xunit
open ImageMagick
open Aevor.Artwork
open Aevor.Artwork.Tests.Fixtures

[<Fact>]
let ``inventory reads content not extensions and records all identifiers`` () =
    let root = tempRepo ()
    write root "artwork/incoming/a.webp" (synthetic 40 30 1 MagickFormat.Jpeg)
    write root "artwork/incoming/b.png" (synthetic 40 30 2 MagickFormat.Png)
    writeText root "docs/readme.md" "not an image"
    let entries = Inventory.scan root
    Assert.Equal(2, entries.Length)
    let a = entries |> List.find (fun e -> e.path = "artwork/incoming/a.webp")
    Assert.Equal(Formats.Jpeg, a.format)
    Assert.True(a.extensionMismatch)
    match a.decoded with
    | Some(Ok d) ->
        Assert.Equal((40, 30), (d.width, d.height))
        Assert.Equal(16, d.perceptual.dct.Length)
        Assert.NotEqual<string>(a.sha256, d.decodedPixelSha256)
    | other -> failwithf "expected decode, got %A" other

[<Fact>]
let ``corrupt image is reported, not dropped`` () =
    let root = tempRepo ()
    let bytes = synthetic 64 64 3 MagickFormat.Png
    write root "artwork/broken.png" bytes[.. 40]
    let entry = Inventory.scan root |> List.exactlyOne
    match entry.decoded with
    | Some(Error _) -> ()
    | other -> failwithf "expected decode failure, got %A" other
    Assert.Contains("decode-failed", Inventory.toJson entry |> Json.serialize)

[<Fact>]
let ``inventory output is byte-identical across runs (idempotent)`` () =
    let root = tempRepo ()
    write root "artwork/x.webp" (synthetic 32 32 4 MagickFormat.WebP)
    write root "artwork/y.png" (synthetic 20 10 5 MagickFormat.Png)
    let first = Inventory.scan root |> Inventory.document |> Json.serialize
    let path = Path.Combine(root, "docs", "art", "artwork-inventory.json")
    Assert.True(Json.writeIfChanged path first)
    let second = Inventory.scan root |> Inventory.document |> Json.serialize
    Assert.Equal(first, second)
    let stamp = File.GetLastWriteTimeUtc path
    Assert.False(Json.writeIfChanged path second)
    Assert.Equal(stamp, File.GetLastWriteTimeUtc path)

[<Fact>]
let ``flat background is not reported as truncation but a bottom band is`` () =
    let solid: Imaging.Raster = { width = 8; height = 80; rgba = Array.init (8 * 80 * 4) (fun i -> if i % 4 = 3 then 255uy else 10uy) }
    Assert.Empty(Imaging.truncationWarnings solid)
    let truncated =
        { solid with rgba = Array.init (8 * 80 * 4) (fun i -> let y = i / 32 in if i % 4 = 3 then 255uy elif y >= 76 then 128uy else byte ((i * 31) % 251)) }
    Assert.NotEmpty(Imaging.truncationWarnings truncated)
