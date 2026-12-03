module Aevor.Artwork.Tests.VariantTests

open Xunit
open ImageMagick
open Aevor.Artwork
open Aevor.Artwork.Tests.Fixtures

let private pairsFor (files: (string * byte[]) list) =
    let root = tempRepo ()
    files |> List.iter (fun (p, b) -> write root p b)
    let inventory = Inventory.scan root |> Inventory.document
    let thumbs = files |> List.map (fun (p, b) -> p, (Imaging.decodeRaster b |> Result.toOption |> Option.map Imaging.similarityThumbnail)) |> Map.ofList
    Variants.candidatesOf inventory |> Variants.findPairs (fun p -> thumbs[p])

[<Fact>]
let ``exact duplicates are found by bytes`` () =
    let bytes = synthetic 64 48 1 MagickFormat.Png
    let pairs = pairsFor [ "a/one.png", bytes; "b/two.png", bytes ]
    Assert.Equal(Variants.ExactDuplicate, (List.exactlyOne pairs).relationship)

[<Fact>]
let ``lossless format conversion has identical decoded pixels`` () =
    let png = synthetic 64 48 2 MagickFormat.Png
    use image = new MagickImage(png)
    image.Format <- MagickFormat.Tiff
    let pairs = pairsFor [ "a.png", png; "a.tif", image.ToByteArray() ]
    Assert.Equal(Variants.IdenticalPixels, (List.exactlyOne pairs).relationship)

[<Fact>]
let ``lossy re-encode is a recompressed copy and the lossless file is preferred`` () =
    let png = synthetic 128 96 3 MagickFormat.Png
    use image = new MagickImage(png)
    image.Format <- MagickFormat.Jpeg
    image.Quality <- 92u
    let pair = pairsFor [ "art/master.png", png; "art/master (1).webp", image.ToByteArray() ] |> List.exactlyOne
    Assert.Equal(Variants.Recompressed, pair.relationship)
    Assert.Equal(Some "art/master.png", Variants.preferredSource pair |> Option.map (fun c -> c.path))

[<Fact>]
let ``downscaled copy is a resized copy`` () =
    let png = smooth 256 192
    let pair = pairsFor [ "big.png", png; "small.png", resized png 128 96 MagickFormat.Png ] |> List.exactlyOne
    Assert.True((pair.relationship = Variants.Resized), sprintf "%A pHash %A mad %A" pair.relationship pair.pHashDistance pair.meanAbsoluteDifference)
    Assert.Equal(Some "big.png", Variants.preferredSource pair |> Option.map (fun c -> c.path))

[<Fact>]
let ``unrelated images are not paired`` () =
    let horizontal = Array.init (64 * 64 * 3) (fun i -> byte ((i / 3 % 64) * 4))
    let vertical = Array.init (64 * 64 * 3) (fun i -> byte ((i / 3 / 64) * 4))
    let encode (px: byte[]) =
        use im = new MagickImage(px, PixelReadSettings(64u, 64u, StorageType.Char, PixelMapping.RGB))
        im.Format <- MagickFormat.Png
        im.ToByteArray()
    Assert.Empty(pairsFor [ "h.png", encode horizontal; "v.png", encode vertical ])
