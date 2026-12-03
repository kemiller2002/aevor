/// Repository-wide artwork inventory, built from file contents rather than extensions.
module Aevor.Artwork.Inventory

open System
open System.IO
open System.Text.RegularExpressions
open Aevor.Artwork.Formats
open Aevor.Artwork.Json

type Entry =
    { path: string
      originalFilename: string
      sizeBytes: int64
      sha256: string
      gitBlob: string
      format: ImageFormat
      extension: string
      extensionMismatch: bool
      decoded: Result<Imaging.DecodedFacts, string> option
      svgDimensions: (string * string) option }

let private excludedSegments = set [ ".git"; "bin"; "obj"; "node_modules"; ".vs"; ".idea" ]

/// Repository-relative path with forward slashes.
let relativePath (root: string) (path: string) =
    Path.GetRelativePath(root, path).Replace('\\', '/')

let private isExcluded (root: string) (path: string) =
    (relativePath root path).Split('/') |> Array.exists excludedSegments.Contains

/// Enumerates candidate files under root in ordinal path order.
let candidateFiles (root: string) =
    Directory.EnumerateFiles(root, "*", SearchOption.AllDirectories)
    |> Seq.filter (isExcluded root >> not)
    |> Seq.sortWith (fun a b -> String.CompareOrdinal(relativePath root a, relativePath root b))
    |> Seq.toList

let private svgDimensions (bytes: byte[]) =
    let text = Text.Encoding.UTF8.GetString bytes
    let attr name =
        let m = Regex.Match(text, sprintf "<svg[^>]*\\s%s=\"([^\"]+)\"" name, RegexOptions.Singleline)
        if m.Success then Some m.Groups[1].Value else None
    match attr "width", attr "height", attr "viewBox" with
    | Some w, Some h, _ -> Some(w, h)
    | _, _, Some vb ->
        match vb.Split([| ' '; ',' |], StringSplitOptions.RemoveEmptyEntries) with
        | [| _; _; w; h |] -> Some(w, h)
        | _ -> None
    | _ -> None

/// Builds an inventory entry from bytes already read from disk; None when the bytes are not an image.
let entryOf (root: string) (path: string) (bytes: byte[]) : Entry option =
    detect bytes
    |> Option.map (fun format ->
        { path = relativePath root path
          originalFilename = Path.GetFileName path
          sizeBytes = int64 bytes.Length
          sha256 = Hashing.sha256 bytes
          gitBlob = Hashing.gitBlobId bytes
          format = format
          extension = extensionOf path
          extensionMismatch = extensionMismatch path format
          decoded = if isDecodable format then Some(Imaging.decode bytes) else None
          svgDimensions = if format = Svg then svgDimensions bytes else None })

let private headOf (path: string) =
    use stream = File.OpenRead path
    let buffer: byte[] = Array.zeroCreate 4096
    let read = stream.Read(buffer, 0, buffer.Length)
    buffer[.. read - 1]

/// Scans the repository. Only files whose leading bytes identify an image are fully read.
let scan (root: string) : Entry list =
    candidateFiles root
    |> List.filter (fun p -> headOf p |> detect |> Option.isSome)
    |> List.choose (fun p -> entryOf root p (File.ReadAllBytes p))

let rec private gcd a b = if b = 0 then a else gcd b (a % b)

/// Aspect ratio as a reduced integer ratio and a decimal.
let aspect (w: int) (h: int) =
    let g = gcd w h
    sprintf "%d:%d" (w / g) (h / g), Math.Round(float w / float h, 4)

let private decodedFields (entry: Entry) =
    match entry.decoded with
    | Some(Ok d) ->
        let ratio, decimalRatio = aspect d.width d.height
        [ "width", num d.width
          "height", num d.height
          "aspectRatio", str ratio
          "aspectDecimal", (System.Text.Json.Nodes.JsonValue.Create decimalRatio :> System.Text.Json.Nodes.JsonNode)
          "orientation", str (if d.width > d.height then "landscape" elif d.width < d.height then "portrait" else "square")
          "hasAlphaChannel", bool d.hasAlphaChannel
          "usesTransparency", bool d.usesTransparency
          "colorProfile", (d.iccProfile |> Option.defaultValue "none embedded (assume sRGB)" |> str)
          "exif", bool d.exif
          "xmp", bool d.xmp
          "compression", str d.compression
          "decodedPixelSha256", str d.decodedPixelSha256
          "perceptualHashes", obj [ "aHash", str d.perceptual.average; "dHash", str d.perceptual.difference; "pHash", str d.perceptual.dct ]
          "integrity", str (if List.isEmpty d.renderWarnings then "decoded" else "decoded-with-warnings")
          "integrityWarnings", arr (d.renderWarnings |> List.map str) ]
    | Some(Error e) -> [ "integrity", str "decode-failed"; "integrityWarnings", arr [ str e ] ]
    | None ->
        let dims =
            entry.svgDimensions
            |> Option.map (fun (w, h) -> [ "svgWidth", str w; "svgHeight", str h ])
            |> Option.defaultValue []
        dims @ [ "integrity", str (if entry.format = Svg then "vector-not-rasterized" else "decoder-unavailable") ]

let toJson (entry: Entry) =
    obj (
        [ "path", str entry.path
          "originalFilename", str entry.originalFilename
          "sizeBytes", Json.long entry.sizeBytes
          "sha256", str entry.sha256
          "gitBlob", str entry.gitBlob
          "format", str (formatName entry.format)
          "extension", str entry.extension
          "extensionMismatch", bool entry.extensionMismatch ]
        @ decodedFields entry
    )

let document (entries: Entry list) =
    obj
        [ "version", num 1
          "description", str "Generated by src/Aevor.Artwork (inventory). Do not edit by hand. sha256 = file bytes; gitBlob = Git object ID; decodedPixelSha256 = decoded RGBA pixels; perceptualHashes = similarity screening only."
          "count", num entries.Length
          "assets", arr (entries |> List.map toJson) ]
