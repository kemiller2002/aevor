module Aevor.Artwork.Tests.CardBackTests

open System.Xml.Linq
open Xunit
open Aevor.Artwork
open Aevor.Artwork.CardBacks

[<Fact>]
let ``every layer of every card back is invariant under 180-degree rotation`` () =
    designs
    |> List.iter (fun d -> d.layers |> List.iteri (fun i layer -> Assert.True(isRotationSymmetric layer, sprintf "%s layer %d" d.id i)))

[<Fact>]
let ``the symmetry check detects an orientation-revealing mark`` () =
    let marker = { shape = Polygon [ cx, 50.0; cx + 5.0, 60.0; cx - 5.0, 60.0 ]; paint = Fill brass }
    Assert.False(isRotationSymmetric [ marker ])
    Assert.True(isRotationSymmetric (withRotation [ marker ]))

[<Fact>]
let ``backs use their deck colour and stay distinct`` () =
    Assert.Contains(deckColour "World", toSvg world)
    Assert.Contains(deckColour "Agency", toSvg agency)
    Assert.DoesNotContain(deckColour "Agency", toSvg world)
    Assert.DoesNotContain(deckColour "World", toSvg agency)

[<Fact>]
let ``SVG output is well-formed, accessible and deterministic`` () =
    designs
    |> List.iter (fun d ->
        let svg = toSvg d
        let doc = XDocument.Parse svg
        Assert.Equal("img", doc.Root.Attribute(XName.Get "role").Value)
        Assert.Contains("<title", svg)
        Assert.Equal(svg, toSvg d))

[<Fact>]
let ``artwork stays inside the safe zone except the bleed background`` () =
    let inside (x, y) = x >= safe - 1e-9 && y >= safe - 1e-9 && x <= trimW - safe + 1e-9 && y <= trimH - safe + 1e-9
    designs
    |> List.iter (fun d ->
        d.layers |> List.tail |> List.concat
        |> List.iter (fun e ->
            match e.shape with
            | Polygon ps | Polyline ps -> Assert.True(List.forall inside ps, sprintf "%s %A" d.id e)
            | Circle((x, y), r) -> Assert.True(inside (x - r, y - r) && inside (x + r, y + r), sprintf "%s %A" d.id e)))

[<Fact>]
let ``weave patches lie on their bars`` () =
    let bars = [ for k in 0 .. barCount - 1 -> pinwheelBar 30.0 13.0 30.0 k ]
    bars |> List.iteri (fun k b -> Assert.NotEmpty(clipConvex b bars[(k + 1) % barCount]))
