/// Byte-level and perceptual hashing. Byte hashes (SHA-256, Git blob IDs), decoded-pixel
/// hashes and perceptual hashes answer different questions and are never interchangeable.
module Aevor.Artwork.Hashing

open System
open System.Numerics
open System.Security.Cryptography
open System.Text

let private hex (bytes: byte[]) = Convert.ToHexString(bytes).ToLowerInvariant()

/// SHA-256 of the exact file bytes.
let sha256 (bytes: byte[]) = SHA256.HashData bytes |> hex

/// Git blob object ID (SHA-1 of "blob <length>\0" followed by the bytes), as `git hash-object` reports it.
let gitBlobId (bytes: byte[]) =
    let header = Encoding.ASCII.GetBytes(sprintf "blob %d\000" bytes.Length)
    SHA1.HashData(Array.append header bytes) |> hex

/// Formats 64 bits as 16 lower-case hex characters.
let bitsToHex (bits: bool[]) =
    bits
    |> Array.fold (fun (acc: uint64) b -> (acc <<< 1) ||| (if b then 1UL else 0UL)) 0UL
    |> sprintf "%016x"

/// Hamming distance between two equal-length hex hashes.
let hamming (a: string) (b: string) =
    if a.Length <> b.Length then invalidArg "b" "Hash lengths differ"
    Seq.zip a b
    |> Seq.sumBy (fun (x, y) ->
        BitOperations.PopCount(uint32 (Convert.ToInt32(string x, 16) ^^^ Convert.ToInt32(string y, 16))))

let private median (values: float[]) =
    let sorted = Array.sort values
    let n = sorted.Length
    if n % 2 = 1 then sorted[n / 2] else (sorted[n / 2 - 1] + sorted[n / 2]) / 2.0

/// Average hash over an 8x8 grayscale matrix (row-major, 64 values).
let averageHash (gray8: float[]) =
    if gray8.Length <> 64 then invalidArg "gray8" "Expected 64 values"
    let mean = Array.average gray8
    gray8 |> Array.map (fun v -> v > mean) |> bitsToHex

/// Difference hash over a 9x8 grayscale matrix (row-major, 72 values).
let differenceHash (gray9x8: float[]) =
    if gray9x8.Length <> 72 then invalidArg "gray9x8" "Expected 72 values"
    Array.init 64 (fun i ->
        let row, col = i / 8, i % 8
        gray9x8[row * 9 + col] < gray9x8[row * 9 + col + 1])
    |> bitsToHex

let private dctCoefficients (n: int) =
    Array2D.init n n (fun u x ->
        let scale = if u = 0 then sqrt (1.0 / float n) else sqrt (2.0 / float n)
        scale * cos (Math.PI * float u * (2.0 * float x + 1.0) / (2.0 * float n)))

let private dct32 = lazy (dctCoefficients 32)

/// 2D DCT-II of a 32x32 matrix, returning only the top-left 8x8 low-frequency block.
let lowFrequencyDct (gray32: float[]) =
    if gray32.Length <> 1024 then invalidArg "gray32" "Expected 1024 values"
    let c = dct32.Value
    let rowPass = Array.init (8 * 32) (fun i ->
        let u, y = i / 32, i % 32
        Seq.sum (seq { for x in 0..31 -> c[u, x] * gray32[y * 32 + x] }))
    Array.init 64 (fun i ->
        let v, u = i / 8, i % 8
        Seq.sum (seq { for y in 0..31 -> c[v, y] * rowPass[u * 32 + y] }))

/// DCT perceptual hash over a 32x32 grayscale matrix. The DC term is excluded from the median.
let perceptualHash (gray32: float[]) =
    let block = lowFrequencyDct gray32
    let threshold = median block[1..]
    block |> Array.map (fun v -> v > threshold) |> bitsToHex
