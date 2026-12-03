module Aevor.Artwork.Tests.RetouchTests

open Xunit
open Aevor.Artwork
open Aevor.Artwork.Imaging

let private flat w h (v: byte) = { width = w; height = h; rgba = Array.init (w * h * 4) (fun i -> if i % 4 = 3 then 255uy else v) }

let private withPixel (r: Raster) x y (v: byte) =
    { r with rgba = r.rgba |> Array.mapi (fun i b -> if i / 4 = y * r.width + x && i % 4 < 3 then v else b) }

[<Fact>]
let ``isolated bright specks are replaced by the local median`` () =
    let noisy = withPixel (withPixel (flat 20 20 60uy) 5 5 250uy) 14 9 230uy
    let result = Retouch.despeckle Retouch.defaultDespeckle noisy
    Assert.Equal(2, result.replacedPixels)
    Assert.Equal<byte[]>((flat 20 20 60uy).rgba, result.raster.rgba)

[<Fact>]
let ``dark detail, edges and clean images are left untouched`` () =
    let dark = withPixel (flat 20 20 120uy) 7 7 10uy
    let edge = { width = 20; height = 20; rgba = Array.init 1600 (fun i -> if i % 4 = 3 then 255uy elif (i / 4) % 20 < 10 then 20uy else 220uy) }
    [ dark; edge; Fixtures.smooth 64 48 |> decodeRaster |> Result.toOption |> Option.get ]
    |> List.iter (fun r -> Assert.Equal(0, (Retouch.despeckle Retouch.defaultDespeckle r).replacedPixels))

[<Fact>]
let ``despeckle never mutates its input and is deterministic`` () =
    let noisy = withPixel (flat 12 12 80uy) 3 3 255uy
    let copy = Array.copy noisy.rgba
    let a = Retouch.despeckle Retouch.defaultDespeckle noisy
    let b = Retouch.despeckle Retouch.defaultDespeckle noisy
    Assert.Equal<byte[]>(copy, noisy.rgba)
    Assert.Equal<byte[]>(Retouch.encodePng a.raster, Retouch.encodePng b.raster)

[<Fact>]
let ``PNG encoding is lossless`` () =
    let r = Fixtures.smooth 40 30 |> decodeRaster |> Result.toOption |> Option.get
    let decoded = Retouch.encodePng r |> decodeRaster |> Result.toOption |> Option.get
    Assert.Equal<byte[]>(r.rgba, decoded.rgba)
