module Aevor.Artwork.Tests.LogoTests

open System.Xml.Linq
open Xunit
open Aevor.Artwork.CardBacks
open Aevor.Artwork.Logo

[<Fact>]
let ``every strip crosses the one it passes over`` () =
    weave |> List.iter (fun (over, under) -> Assert.True((clipConvex over under).Length >= 3))

[<Fact>]
let ``the weave is a cycle, so each strip is over once and under once`` () =
    strips
    |> List.iter (fun s ->
        Assert.Equal(1, weave |> List.filter (fst >> (=) s) |> List.length)
        Assert.Equal(1, weave |> List.filter (snd >> (=) s) |> List.length))

[<Fact>]
let ``the letter is mirror-symmetric about the canvas axis`` () =
    let sameSet (a: Point list) (b: Point list) =
        a |> List.forall (fun (x, y) -> b |> List.exists (fun (u, v) -> abs (x - u) < 1e-9 && abs (y - v) < 1e-9))
    Assert.True(sameSet (List.map mirror leftLeg) rightLeg)
    Assert.True(sameSet (List.map mirror crossbar) crossbar)

[<Fact>]
let ``tower has four setbacks and a lantern on the axis`` () =
    Assert.Equal(4, tiers.Length)
    Assert.True(tiers |> List.pairwise |> List.forall (fun ((w, t), (w', t')) -> w' < w && t' < t))
    Assert.Equal(centre, lanternRoof |> List.map fst |> List.average, 9)

[<Fact>]
let ``colour counts match the variant names`` () =
    Assert.Equal(2, (colours twoColour).Length)
    Assert.Equal(2, (colours oneColour).Length)
    Assert.Contains(paper, colours oneColour)
    Assert.Equal(2, (colours icon).Length)

[<Fact>]
let ``every mark stays inside the canvas with a margin`` () =
    variants
    |> List.iter (fun v ->
        elements v
        |> List.iter (fun e ->
            let ps =
                match e.shape with
                | Polygon ps
                | Polyline ps -> ps
                | Circle((x, y), r) -> [ x - r, y - r; x + r, y + r ]
            ps |> List.iter (fun (x, y) -> Assert.True(x >= 32.0 && y >= 32.0 && x <= size - 32.0 && y <= size - 32.0, sprintf "%s %f,%f" v.id x y))))

[<Fact>]
let ``logo SVG is well-formed, accessible and deterministic`` () =
    variants
    |> List.iter (fun v ->
        let svg = toSvg v
        let doc = XDocument.Parse svg
        Assert.Equal("img", doc.Root.Attribute(XName.Get "role").Value)
        Assert.Contains("Not approved", svg)
        Assert.Equal(svg, toSvg v))
