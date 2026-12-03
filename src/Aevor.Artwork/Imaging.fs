/// Image decoding (Magick.NET, Apache-2.0) and pure pixel-derived facts.
/// Decoding is the only impure step; everything else operates on an immutable RGBA raster.
module Aevor.Artwork.Imaging

open System
open System.Security.Cryptography
open ImageMagick

/// Decoded 8-bit RGBA pixels in row-major order.
type Raster =
    { width: int
      height: int
      rgba: byte[] }

type PerceptualHashes =
    { average: string
      difference: string
      dct: string }

type DecodedFacts =
    { width: int
      height: int
      hasAlphaChannel: bool
      usesTransparency: bool
      iccProfile: string option
      exif: bool
      xmp: bool
      compression: string
      decodedPixelSha256: string
      perceptual: PerceptualHashes
      renderWarnings: string list }

/// ITU-R BT.601 luma of each pixel.
let luminance (r: Raster) =
    Array.init (r.width * r.height) (fun i ->
        0.299 * float r.rgba[i * 4] + 0.587 * float r.rgba[i * 4 + 1] + 0.114 * float r.rgba[i * 4 + 2])

/// Area-average (box) downsample of a luminance plane to w x h. Deterministic and library independent.
let downsample (srcW: int) (srcH: int) (plane: float[]) (w: int) (h: int) =
    Array.init (w * h) (fun i ->
        let ox, oy = i % w, i / w
        let x0, x1 = ox * srcW / w, max (ox * srcW / w + 1) ((ox + 1) * srcW / w)
        let y0, y1 = oy * srcH / h, max (oy * srcH / h + 1) ((oy + 1) * srcH / h)
        seq { for y in y0 .. y1 - 1 do for x in x0 .. x1 - 1 -> plane[y * srcW + x] } |> Seq.average)

let grayMatrix (r: Raster) w h = downsample r.width r.height (luminance r) w h

/// 64x64 grayscale thumbnail used for decoded-pixel similarity comparisons.
let similarityThumbnail (r: Raster) = grayMatrix r 64 64

/// SHA-256 over dimensions and decoded RGBA pixels: equal values mean identical decoded images.
let decodedSha (r: Raster) =
    Array.concat [ BitConverter.GetBytes r.width; BitConverter.GetBytes r.height; r.rgba ]
    |> SHA256.HashData
    |> Convert.ToHexString
    |> fun s -> s.ToLowerInvariant()

let perceptualHashes (r: Raster) =
    let plane = luminance r
    let gray w h = downsample r.width r.height plane w h
    { average = gray 8 8 |> Hashing.averageHash
      difference = gray 9 8 |> Hashing.differenceHash
      dct = gray 32 32 |> Hashing.perceptualHash }

/// Flags a flat, uniform band at the bottom, a common symptom of a truncated or incomplete render.
/// A bottom band that matches an equally flat top, left or right edge band is a deliberate solid background.
let truncationWarnings (r: Raster) =
    let plane = luminance r
    let band = max 2 (r.height / 40)
    let flatStats (values: float[]) =
        let mean = Array.average values
        mean, sqrt (values |> Array.averageBy (fun v -> (v - mean) ** 2.0))
    let row y = plane[y * r.width .. (y + 1) * r.width - 1]
    let column x = Array.init r.height (fun y -> plane[y * r.width + x])
    let isFlat (lines: float[] list) =
        let stats = lines |> List.map flatStats
        let means = stats |> List.map fst
        (stats |> List.forall (fun (_, sd) -> sd < 1.0)) && (List.max means - List.min means) < 1.0, List.average means
    let bottomFlat, bottomMean = isFlat [ for y in r.height - band .. r.height - 1 -> row y ]
    let sideBand = max 2 (r.width / 40)
    let matchingEdge =
        [ [ for y in 0 .. band - 1 -> row y ]
          [ for x in 0 .. sideBand - 1 -> column x ]
          [ for x in r.width - sideBand .. r.width - 1 -> column x ] ]
        |> List.map isFlat
        |> List.exists (fun (flat, mean) -> flat && abs (mean - bottomMean) < 2.0)
    if bottomFlat && not matchingEdge then
        [ sprintf "bottom %d rows are a flat uniform band unlike the other edges (possible incomplete render)" band ]
    else
        []

let usesTransparency (r: Raster) =
    Seq.init (r.width * r.height) (fun i -> r.rgba[i * 4 + 3]) |> Seq.exists (fun a -> a < 255uy)

/// Compression description from container structure (WebP) or decoder estimates.
let private compressionOf (bytes: byte[]) (image: IMagickImage<byte>) =
    match Formats.detect bytes with
    | Some Formats.WebP -> Formats.webpEncoding bytes |> sprintf "webp-%s"
    | Some Formats.Jpeg -> sprintf "jpeg-estimated-quality-%d" image.Quality
    | Some Formats.Png -> sprintf "png-lossless-%s-%dbit" (string image.ColorType |> fun s -> s.ToLowerInvariant()) image.Depth
    | Some f -> Formats.formatName f
    | None -> "unknown"

let private rasterOf (image: IMagickImage<byte>) =
    use pixels = image.GetPixelsUnsafe()
    { width = int image.Width
      height = int image.Height
      rgba = pixels.ToByteArray(PixelMapping.RGBA) }

/// Decodes raster bytes into a Raster; Error carries the decoder message for corrupt or unsupported data.
let decodeRaster (bytes: byte[]) : Result<Raster, string> =
    try
        use image = new MagickImage(bytes)
        Ok(rasterOf image)
    with ex ->
        Error(sprintf "%s: %s" (ex.GetType().Name) ex.Message)

/// Decodes bytes and derives all pixel-level facts.
let decode (bytes: byte[]) : Result<DecodedFacts, string> =
    try
        use image = new MagickImage(bytes)
        let raster = rasterOf image
        let icc =
            match image.GetColorProfile() with
            | null -> None
            | p -> Some(sprintf "%O %s" p.ColorSpace (Option.ofObj p.Description |> Option.defaultValue "") |> fun s -> s.Trim())
        Ok
            { width = raster.width
              height = raster.height
              hasAlphaChannel = image.HasAlpha
              usesTransparency = image.HasAlpha && usesTransparency raster
              iccProfile = icc
              exif = not (isNull (image.GetExifProfile()))
              xmp = not (isNull (image.GetXmpProfile()))
              compression = compressionOf bytes image
              decodedPixelSha256 = decodedSha raster
              perceptual = perceptualHashes raster
              renderWarnings = truncationWarnings raster }
    with ex ->
        Error(sprintf "%s: %s" (ex.GetType().Name) ex.Message)

/// Mean absolute luminance difference (0–255) between two equally sized thumbnails.
let meanAbsoluteDifference (a: float[]) (b: float[]) =
    Array.map2 (fun x y -> abs (x - y)) a b |> Array.average
