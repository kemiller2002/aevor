/// Content-based image format detection. File extensions are never trusted.
module Aevor.Artwork.Formats

open System
open System.Text

type ImageFormat =
    | Png
    | Jpeg
    | WebP
    | Gif
    | Tiff
    | Avif
    | Heic
    | Svg
    | Bmp

let formatName =
    function
    | Png -> "png"
    | Jpeg -> "jpeg"
    | WebP -> "webp"
    | Gif -> "gif"
    | Tiff -> "tiff"
    | Avif -> "avif"
    | Heic -> "heic"
    | Svg -> "svg"
    | Bmp -> "bmp"

/// Extensions conventionally used for each format (lower case, without dot).
let conventionalExtensions =
    function
    | Png -> [ "png" ]
    | Jpeg -> [ "jpg"; "jpeg"; "jpe" ]
    | WebP -> [ "webp" ]
    | Gif -> [ "gif" ]
    | Tiff -> [ "tif"; "tiff" ]
    | Avif -> [ "avif" ]
    | Heic -> [ "heic"; "heif" ]
    | Svg -> [ "svg" ]
    | Bmp -> [ "bmp" ]

/// Raster formats ImageSharp 3 can decode in this tool.
let isDecodable =
    function
    | Png | Jpeg | WebP | Gif | Tiff | Bmp -> true
    | Avif | Heic | Svg -> false

let private startsWith (prefix: byte[]) (bytes: ReadOnlySpan<byte>) =
    bytes.Length >= prefix.Length && bytes.Slice(0, prefix.Length).SequenceEqual(ReadOnlySpan prefix)

let private ascii (s: string) = Encoding.ASCII.GetBytes s

let private isoBrand (bytes: byte[]) =
    if bytes.Length >= 12 && Encoding.ASCII.GetString(bytes, 4, 4) = "ftyp" then
        Some(Encoding.ASCII.GetString(bytes, 8, 4))
    else
        None

let private looksLikeSvg (bytes: byte[]) =
    let head = Encoding.UTF8.GetString(bytes, 0, min bytes.Length 4096).TrimStart('﻿', ' ', '\t', '\r', '\n')
    head.StartsWith("<svg", StringComparison.OrdinalIgnoreCase)
    || ((head.StartsWith("<?xml", StringComparison.OrdinalIgnoreCase) || head.StartsWith("<!--"))
        && head.Contains("<svg", StringComparison.OrdinalIgnoreCase))

/// Detects an image format from leading file bytes (pass at least 4 KiB where available).
let detect (bytes: byte[]) : ImageFormat option =
    let span = ReadOnlySpan bytes
    if startsWith [| 0x89uy; 0x50uy; 0x4Euy; 0x47uy; 0x0Duy; 0x0Auy; 0x1Auy; 0x0Auy |] span then Some Png
    elif startsWith [| 0xFFuy; 0xD8uy; 0xFFuy |] span then Some Jpeg
    elif bytes.Length >= 12 && startsWith (ascii "RIFF") span && Encoding.ASCII.GetString(bytes, 8, 4) = "WEBP" then Some WebP
    elif startsWith (ascii "GIF87a") span || startsWith (ascii "GIF89a") span then Some Gif
    elif startsWith [| 0x49uy; 0x49uy; 0x2Auy; 0x00uy |] span || startsWith [| 0x4Duy; 0x4Duy; 0x00uy; 0x2Auy |] span then Some Tiff
    elif startsWith (ascii "BM") span && bytes.Length > 26 then Some Bmp
    else
        match isoBrand bytes with
        | Some("avif" | "avis") -> Some Avif
        | Some("heic" | "heix" | "mif1" | "msf1" | "heim" | "heis") -> Some Heic
        | _ -> if looksLikeSvg bytes then Some Svg else None

/// The extension of a path, lower case and without the dot.
let extensionOf (path: string) =
    IO.Path.GetExtension(path).TrimStart('.').ToLowerInvariant()

/// True when the file extension disagrees with the detected content format.
let extensionMismatch (path: string) (format: ImageFormat) =
    not (conventionalExtensions format |> List.contains (extensionOf path))

/// WebP bitstream encoding from the RIFF chunk structure: "lossy", "lossless" or "extended-lossy"/"extended-lossless".
let webpEncoding (bytes: byte[]) =
    let chunk offset = if bytes.Length >= offset + 4 then Encoding.ASCII.GetString(bytes, offset, 4) else ""
    let rec scan offset =
        if offset + 8 > bytes.Length then None
        else
            match chunk offset with
            | "VP8 " -> Some "lossy"
            | "VP8L" -> Some "lossless"
            | _ ->
                let size = BitConverter.ToInt32(bytes, offset + 4)
                scan (offset + 8 + size + (size &&& 1))
    match chunk 12 with
    | "VP8 " -> "lossy"
    | "VP8L" -> "lossless"
    | "VP8X" -> scan 12 |> Option.map (sprintf "extended-%s") |> Option.defaultValue "extended-unknown"
    | _ -> "unknown"
