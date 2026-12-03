module Aevor.Artwork.Tests.FormatTests

open System.Text
open Xunit
open ImageMagick
open Aevor.Artwork
open Aevor.Artwork.Tests.Fixtures

[<Fact>]
let ``detects formats from content`` () =
    Assert.Equal(Some Formats.Png, Formats.detect (synthetic 16 16 1 MagickFormat.Png))
    Assert.Equal(Some Formats.Jpeg, Formats.detect (synthetic 16 16 1 MagickFormat.Jpeg))
    Assert.Equal(Some Formats.WebP, Formats.detect (synthetic 16 16 1 MagickFormat.WebP))
    Assert.Equal(Some Formats.Tiff, Formats.detect (synthetic 16 16 1 MagickFormat.Tiff))
    Assert.Equal(Some Formats.Svg, Formats.detect (Encoding.UTF8.GetBytes "<?xml version=\"1.0\"?><svg xmlns=\"x\"/>"))
    Assert.Equal(None, Formats.detect (Encoding.UTF8.GetBytes "# just markdown"))

[<Fact>]
let ``detects AVIF brand without decoding`` () =
    let header = Array.concat [ [| 0uy; 0uy; 0uy; 0x1Cuy |]; Encoding.ASCII.GetBytes "ftypavif"; Array.zeroCreate 16 ]
    Assert.Equal(Some Formats.Avif, Formats.detect header)

[<Fact>]
let ``flags extension that disagrees with content`` () =
    Assert.True(Formats.extensionMismatch "copy (1).webp" Formats.Jpeg)
    Assert.False(Formats.extensionMismatch "photo.JPG" Formats.Jpeg)

[<Fact>]
let ``reads webp lossless versus lossy from container`` () =
    Assert.Contains("lossless", Formats.webpEncoding (synthetic 32 32 1 MagickFormat.WebP))
    use image = new MagickImage(synthetic 32 32 1 MagickFormat.Png)
    image.Format <- MagickFormat.WebP
    image.Quality <- 60u
    Assert.Contains("lossy", Formats.webpEncoding (image.ToByteArray()))
