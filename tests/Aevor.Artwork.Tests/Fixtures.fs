/// Synthetic images and temporary repositories. No Aevor artwork is used as test input.
module Aevor.Artwork.Tests.Fixtures

open System
open System.IO
open ImageMagick

/// Deterministic synthetic gradient-and-shapes picture encoded in the given format.
let synthetic (width: int) (height: int) (seed: int) (format: MagickFormat) =
    let pixels =
        Array.init (width * height * 3) (fun i ->
            let p, c = i / 3, i % 3
            let x, y = p % width, p / width
            let block = ((x * 8 / width) + (y * 8 / height) + seed) % 3
            byte ((x * 255 / width * (c + 1) + y * 255 / height * (3 - c) + block * 90 + seed * 37) % 256))
    let settings = PixelReadSettings(uint32 width, uint32 height, StorageType.Char, PixelMapping.RGB)
    use image = new MagickImage(pixels, settings)
    image.Format <- format
    if format = MagickFormat.Jpeg then image.Quality <- 90u
    if format = MagickFormat.WebP then image.Settings.SetDefine(MagickFormat.WebP, "lossless", true)
    image.ToByteArray()

/// Smooth, painting-like synthetic image (low-frequency content) encoded as PNG.
let smooth (width: int) (height: int) =
    let pixels =
        Array.init (width * height * 3) (fun i ->
            let p, c = i / 3, i % 3
            let x, y = float (p % width) / float width, float (p / width) / float height
            let v = 128.0 + 60.0 * sin (6.0 * x + float c) + 50.0 * cos (5.0 * y - float c) + 20.0 * sin (9.0 * x * y)
            byte (max 0.0 (min 255.0 v)))
    use image = new MagickImage(pixels, PixelReadSettings(uint32 width, uint32 height, StorageType.Char, PixelMapping.RGB))
    image.Format <- MagickFormat.Png
    image.ToByteArray()

let resized (bytes: byte[]) (width: int) (height: int) (format: MagickFormat) =
    use image = new MagickImage(bytes)
    image.Resize(MagickGeometry(uint32 width, uint32 height, IgnoreAspectRatio = true))
    image.Format <- format
    image.ToByteArray()

/// Creates an empty temporary repository root with docs/art.
let tempRepo () =
    let root = Path.Combine(Path.GetTempPath(), "aevor-artwork-tests", Guid.NewGuid().ToString("N"))
    Directory.CreateDirectory(Path.Combine(root, "docs", "art")) |> ignore
    root

let write (root: string) (relative: string) (bytes: byte[]) =
    let path = Path.Combine(root, relative)
    Directory.CreateDirectory(Path.GetDirectoryName path) |> ignore
    File.WriteAllBytes(path, bytes)

let writeText (root: string) (relative: string) (text: string) =
    write root relative (Text.Encoding.UTF8.GetBytes text)
