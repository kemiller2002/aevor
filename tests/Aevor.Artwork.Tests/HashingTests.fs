module Aevor.Artwork.Tests.HashingTests

open System.Text
open Xunit
open Aevor.Artwork

[<Fact>]
let ``git blob id matches git hash-object`` () =
    // `printf 'hello\n' | git hash-object --stdin`
    Assert.Equal("ce013625030ba8dba906f756967f9e9ca394464a", Hashing.gitBlobId (Encoding.ASCII.GetBytes "hello\n"))

[<Fact>]
let ``sha256 of known input`` () =
    Assert.Equal("2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824", Hashing.sha256 (Encoding.ASCII.GetBytes "hello"))

[<Fact>]
let ``git blob id and sha256 are distinct identifiers`` () =
    let bytes = Encoding.ASCII.GetBytes "same bytes"
    Assert.NotEqual<string>(Hashing.gitBlobId bytes, Hashing.sha256 bytes)

[<Fact>]
let ``hamming distance counts differing bits`` () =
    Assert.Equal(0, Hashing.hamming "00ff" "00ff")
    Assert.Equal(8, Hashing.hamming "00ff" "0000")
    Assert.Equal(1, Hashing.hamming "8000" "0000")

[<Fact>]
let ``perceptual hash is stable under uniform brightness change`` () =
    let plane = Array.init 1024 (fun i -> float ((i * 7919 + (i / 32) * 104729) % 251))
    let brighter = plane |> Array.map ((+) 20.0)
    Assert.Equal(Hashing.perceptualHash plane, Hashing.perceptualHash brighter)

[<Fact>]
let ``perceptual hash separates different structures`` () =
    let horizontal = Array.init 1024 (fun i -> float (i % 32))
    let vertical = Array.init 1024 (fun i -> float (i / 32))
    Assert.True(Hashing.hamming (Hashing.perceptualHash horizontal) (Hashing.perceptualHash vertical) > 10)

[<Fact>]
let ``box downsample averages areas`` () =
    let plane = [| 0.0; 2.0; 4.0; 6.0 |]
    Assert.Equal<float[]>([| 3.0 |], Imaging.downsample 2 2 plane 1 1)
