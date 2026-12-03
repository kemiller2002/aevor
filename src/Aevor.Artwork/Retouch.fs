/// Non-generative retouching of a candidate's own pixels (ART-ORIG-012 (a)).
/// The filters are pure functions over an immutable Raster; only PNG encoding touches Magick.NET.
/// No pixel from any other image is ever introduced.
module Aevor.Artwork.Retouch

open ImageMagick
open Aevor.Artwork.Imaging

type DespeckleSettings =
    { window: int
      threshold: float }

let defaultDespeckle = { window = 5; threshold = 18.0 }

type DespeckleResult =
    { raster: Raster
      replacedPixels: int
      totalPixels: int }

let private luma (r: byte) (g: byte) (b: byte) =
    0.299 * float r + 0.587 * float g + 0.114 * float b

let private median (values: byte[]) =
    let sorted = Array.sort values
    sorted[sorted.Length / 2]

/// Per-channel median of the clamped window centred on (x, y).
let private windowMedian (src: Raster) radius x y =
    let sample channel =
        [| for dy in -radius .. radius do
               for dx in -radius .. radius do
                   let sx = min (src.width - 1) (max 0 (x + dx))
                   let sy = min (src.height - 1) (max 0 (y + dy))
                   src.rgba[(sy * src.width + sx) * 4 + channel] |]
        |> median
    sample 0, sample 1, sample 2

/// Impulse ("speckle") removal: a pixel is replaced by its window median only when it is brighter than
/// that median by more than the threshold in luma. Darker detail, edges and flat areas are untouched.
/// Small deliberate highlights (beading, glints) can also be removed, so every output needs re-review.
let despeckle (settings: DespeckleSettings) (src: Raster) =
    if settings.window < 3 || settings.window % 2 = 0 then
        invalidArg "settings" "window must be an odd number >= 3"
    let radius = settings.window / 2
    let pixel i =
        let x, y = i % src.width, i / src.width
        let o = i * 4
        let r, g, b, a = src.rgba[o], src.rgba[o + 1], src.rgba[o + 2], src.rgba[o + 3]
        let mr, mg, mb = windowMedian src radius x y
        if luma r g b - luma mr mg mb > settings.threshold then [| mr; mg; mb; a |], 1 else [| r; g; b; a |], 0
    let results = Array.Parallel.init (src.width * src.height) pixel
    { raster = { src with rgba = results |> Array.collect fst }
      replacedPixels = results |> Array.sumBy snd
      totalPixels = results.Length }

/// Lossless, deterministic PNG encoding (no timestamps or other volatile chunks).
let encodePng (r: Raster) =
    let settings = MagickReadSettings(Width = uint r.width, Height = uint r.height, Format = MagickFormat.Rgba)
    settings.SetDefine(MagickFormat.Rgba, "depth", "8")
    use image = new MagickImage(r.rgba, settings)
    image.Strip()
    image.Settings.SetDefine(MagickFormat.Png, "exclude-chunks", "date,time,tEXt,zTXt,iTXt")
    image.Format <- MagickFormat.Png
    image.ToByteArray()
