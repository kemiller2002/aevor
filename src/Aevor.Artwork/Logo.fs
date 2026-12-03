/// Vector logo reconstruction for direction D (owner choice, 2026-12-03) from a written geometric
/// specification (ART-ORIG-012 (c)). Nothing is traced: every coordinate is computed from the numbers
/// in this file. The raster concept AEV-ART-INC-0089 informed the written specification only.
///
/// The mark is a letter "A" made of three strips (left leg, right leg, crossbar) woven in an impossible
/// cycle: the left leg passes over the right at the apex, the crossbar over the left leg, and the right
/// leg over the crossbar. Behind it stands a stepped tower with four setbacks and a lantern crown.
module Aevor.Artwork.Logo

open Aevor.Artwork.CardBacks

let size = 512.0
let centre = size / 2.0
let paper = "#F2E8D8"
let bronze = "#3A3226"
let glow = "#E8C878"

type Palette =
    { field: string
      strip: string
      inline': string option
      towerFill: string option
      tower: string
      lantern: string
      window: string }

type LogoVariant =
    { id: string
      title: string
      description: string
      palette: Palette
      showTower: bool
      cornerRadius: float
      gap: float
      transform: Point -> Point }

// ---- the woven A (canvas units, before any variant transform) ----

let baseY, topY = 430.0, 128.0
let legWidth = 56.0

/// The leg centrelines meet on the canvas axis at this height, then run on past each other to the top cut,
/// so the apex is an open crossing rather than a shared point.
let crossY = 164.0

/// Left leg: a parallelogram with horizontal cuts whose centreline runs from the base through (centre, crossY).
let leftLeg: Point list =
    let baseCentre = 112.0 + legWidth / 2.0
    let topCentre = centre + (centre - baseCentre) * (crossY - topY) / (baseY - crossY)
    [ 112.0, baseY; 112.0 + legWidth, baseY; topCentre + legWidth / 2.0, topY; topCentre - legWidth / 2.0, topY ]

let mirror ((x, y): Point) : Point = size - x, y

let rightLeg: Point list = leftLeg |> List.map mirror |> List.rev

/// x of the line through a and b at height y.
let private xAt ((ax, ay): Point) ((bx, by): Point) y = ax + (bx - ax) * (y - ay) / (by - ay)

/// Crossbar: a band whose ends run parallel to the outer edge of each leg, projecting past it.
let crossbar: Point list =
    let y0, y1, overhang = 316.0, 348.0, 18.0
    let outer = leftLeg[0], leftLeg[3]
    let lx y = xAt (fst outer) (snd outer) y - overhang
    [ lx y0, y0; size - lx y0, y0; size - lx y1, y1; lx y1, y1 ]

/// Strips in weave order: each strip passes over the next one, cyclically.
let strips = [ leftLeg; crossbar; rightLeg ]

/// (over, under) pairs of the impossible weave.
let weave = [ leftLeg, rightLeg; crossbar, leftLeg; rightLeg, crossbar ]

let private mid ((x1, y1): Point) ((x2, y2): Point) : Point = (x1 + x2) / 2.0, (y1 + y2) / 2.0

/// A thin inline groove along a strip's centreline, from the middle of its first end to the middle of its far end.
let groove (strip: Point list) width : Point list =
    let (ax, ay), (bx, by) =
        if strip = crossbar then mid strip[0] strip[3], mid strip[1] strip[2] else mid strip[0] strip[1], mid strip[2] strip[3]
    let len = sqrt ((bx - ax) ** 2.0 + (by - ay) ** 2.0)
    let nx, ny = -(by - ay) / len * width / 2.0, (bx - ax) / len * width / 2.0
    [ ax + nx, ay + ny; bx + nx, by + ny; bx - nx, by - ny; ax - nx, ay - ny ]

// ---- tower and lantern ----

/// Stepped silhouette with four setbacks: (half-width, top) from the base tier to the spire.
let tiers = [ 168.0, 350.0; 126.0, 262.0; 88.0, 186.0; 22.0, 100.0 ]

let towerOutline: Point list =
    let right =
        tiers
        |> List.pairwise
        |> List.collect (fun ((w, top), (w', _)) -> [ centre + w, top; centre + w', top ])
    let (spireW, spireTop) = List.last tiers
    let rightSide = [ centre + fst tiers.Head, baseY ] @ right @ [ centre + spireW, spireTop ]
    rightSide @ (rightSide |> List.map mirror |> List.rev)

/// Two flutes per side in the two lowest tiers, where they stay outside the A's counter.
let flutes: (Point * Point) list =
    tiers
    |> List.pairwise
    |> List.take 2
    |> List.collect (fun ((w, top), (w', _)) ->
        [ for f in [ 0.35; 0.7 ] do
              let x = centre + w' + (w - w') * f
              yield (x, top + 10.0), (x, baseY - 6.0)
              yield (size - x, top + 10.0), (size - x, baseY - 6.0) ])

let plinth: Point list list =
    [ 74.0, 438.0, 8.0; 112.0, 452.0, 6.0; 150.0, 464.0, 4.0 ]
    |> List.map (fun (x, y, h) -> [ x, y; size - x, y; size - x, y + h; x, y + h ])

let lanternLedge: Point list = [ centre - 26.0, 96.0; centre + 26.0, 96.0; centre + 26.0, 101.0; centre - 26.0, 101.0 ]
let lanternBody: Point list = [ centre - 13.0, 72.0; centre + 13.0, 72.0; centre + 13.0, 96.0; centre - 13.0, 96.0 ]
let lanternWindow: Point list = [ centre - 5.0, 77.0; centre + 5.0, 77.0; centre + 5.0, 91.0; centre - 5.0, 91.0 ]
let lanternRoof: Point list = [ centre - 18.0, 72.0; centre, 56.0; centre + 18.0, 72.0 ]

// ---- composition ----

let private poly paint (ps: Point list) = { shape = Polygon ps; paint = paint }

/// Elements of one variant, back to front. Pure: geometry, then the variant's transform.
let elements (v: LogoVariant) : Element list =
    let p = v.palette
    let fill = Fill p.strip
    let grooveWidth = 2.0
    let tower =
        if not v.showTower then []
        else
            [ poly (match p.towerFill with
                    | Some f -> FillStroke(f, p.tower, 1.6)
                    | None -> Stroke(p.tower, 1.6)) towerOutline ]
            @ (flutes |> List.map (fun (a, b) -> line a b (Stroke(p.tower, 1.0))))
            @ (plinth |> List.map (poly (Fill p.tower)))
            @ [ poly (Fill p.lantern) lanternLedge
                poly (Fill p.lantern) lanternBody
                poly (Fill p.window) lanternWindow
                poly (Fill p.lantern) lanternRoof
                line (centre, 56.0) (centre, 46.0) (Stroke(p.lantern, 2.0))
                { shape = Circle((centre, 44.0), 3.0); paint = Fill p.lantern } ]
    let inlines strip =
        match p.inline' with
        | Some c -> [ poly (Fill c) (groove strip grooveWidth) ]
        | None -> []
    let baseStrips = strips |> List.collect (fun s -> poly fill s :: inlines s)
    let crossing (over, under) =
        let patch = clipConvex over under
        let edges =
            List.pairwise (patch @ [ patch.Head ])
            |> List.filter (fun (a, b) -> onEdgeOf over (mid a b) && not (onEdgeOf under (mid a b)))
            |> List.map (fun (a, b) -> line a b (Stroke(p.field, v.gap)))
        [ poly fill patch ]
        @ (match p.inline' with
           | Some c -> [ poly (Fill c) (clipConvex (groove over grooveWidth) patch) ]
           | None -> [])
        @ edges
    tower @ baseStrips @ List.collect crossing weave
    |> List.map (mapElement v.transform)

let private identity (pt: Point) = pt

/// The icon drops the tower and enlarges the A to fill the square.
let private iconTransform ((x, y): Point) : Point =
    let k = 1.12
    centre + (x - centre) * k, centre + (y - (topY + baseY) / 2.0) * k + 4.0

let full =
    { id = "AEV-ART-INC-0089-VR01"
      title = "Aevor logo, full colour (vector reconstruction candidate)"
      description = "Woven Art Deco letter A in brass, three strips in an impossible over-under cycle, before a stepped bronze tower with a lantern crown, on ink."
      palette = { field = ink; strip = brass; inline' = Some ink; towerFill = Some bronze; tower = brass; lantern = brass; window = glow }
      showTower = true
      cornerRadius = 0.0
      gap = 5.0
      transform = identity }

let twoColour =
    { full with
        id = "AEV-ART-INC-0089-VR02"
        title = "Aevor logo, two colour (vector reconstruction candidate)"
        description = "Woven Art Deco letter A with a stepped tower and lantern crown, brass line work on ink."
        palette = { full.palette with towerFill = None; window = ink } }

let oneColour =
    { full with
        id = "AEV-ART-INC-0089-VR03"
        title = "Aevor logo, one colour (vector reconstruction candidate)"
        description = "Woven Art Deco letter A with a stepped tower and lantern crown, ink on paper, for single-colour print and stamps."
        palette = { field = paper; strip = ink; inline' = Some paper; towerFill = None; tower = ink; lantern = ink; window = paper } }

let icon =
    { full with
        id = "AEV-ART-INC-0089-VR04"
        title = "Aevor app icon (vector reconstruction candidate)"
        description = "Woven Art Deco letter A in brass on an ink rounded square, without the tower, for app icons and favicons."
        palette = { full.palette with inline' = None }
        showTower = false
        cornerRadius = 96.0
        gap = 8.0
        transform = iconTransform }

let variants = [ full; twoColour; oneColour; icon ]

/// Colours a variant paints with, background included.
let colours (v: LogoVariant) =
    elements v
    |> List.collect (fun e ->
        match e.paint with
        | Fill c -> [ c ]
        | Stroke(c, _) -> [ c ]
        | FillStroke(f, s, _) -> [ f; s ])
    |> List.append [ v.palette.field ]
    |> List.distinct

/// Deterministic square SVG.
let toSvg (v: LogoVariant) =
    [ yield sprintf "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"512\" height=\"512\" viewBox=\"0 0 512 512\" role=\"img\" aria-labelledby=\"title desc\">"
      yield sprintf "<title id=\"title\">%s</title><desc id=\"desc\">%s</desc>" (escape v.title) (escape v.description)
      yield sprintf "<!-- %s: vector reconstruction candidate from written geometry (parent concept AEV-ART-INC-0089). Not approved. Generated by src/Aevor.Artwork (logo). -->" v.id
      yield sprintf "<rect width=\"512\" height=\"512\" rx=\"%s\" fill=\"%s\"/>" (num v.cornerRadius) v.palette.field
      yield "<g>"
      yield! elements v |> List.map elementSvg
      yield "</g>"
      yield "</svg>"
      yield "" ]
    |> String.concat "\n"
