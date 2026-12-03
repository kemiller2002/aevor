/// Vector card-back reconstructions from a written geometric specification (ART-ORIG-012 (c)).
/// Nothing is traced: every coordinate below is computed from the numbers in this file. The raster
/// concepts AEV-ART-INC-0045 and AEV-ART-INC-0120 informed the written specification only.
/// Each design is a list of layers; every layer is closed under 180-degree rotation about the card centre,
/// so the back does not reveal the card's orientation in play.
module Aevor.Artwork.CardBacks

open System
open System.Globalization

type Point = float * float

type Shape =
    | Polygon of Point list
    | Polyline of Point list
    | Circle of Point * float

type Paint =
    | Fill of string
    | Stroke of string * float
    | FillStroke of string * string * float

type Element = { shape: Shape; paint: Paint }

type Layer = Element list

type Design =
    { id: string
      parent: string
      deck: string
      title: string
      description: string
      layers: Layer list }

// Card geometry: 63 x 88 mm trim at 5 units/mm, 3 mm bleed, 3 mm safe zone (matches assets/cards/templates).
let trimW, trimH = 315.0, 440.0
let bleed = 15.0
let safe = 15.0
let cx, cy = trimW / 2.0, trimH / 2.0

// Palette from docs/website/visual-identity-requirements.md; deck colours from scripts/generate-cards.fsx.
let brass = "#B89A60"
let ink = "#171C22"
let deckColour =
    function
    | "World" -> "#783B40"
    | "Agency" -> "#23494D"
    | d -> invalidArg "deck" d

// ---- pure geometry ----

let rotate180 ((x, y): Point) : Point = trimW - x, trimH - y
let mirrorX ((x, y): Point) : Point = trimW - x, y
let mirrorY ((x, y): Point) : Point = x, trimH - y

let private mapShape f =
    function
    | Polygon ps -> Polygon(List.map f ps)
    | Polyline ps -> Polyline(List.map f ps)
    | Circle(c, r) -> Circle(f c, r)

let mapElement f (e: Element) = { e with shape = mapShape f e.shape }

let polar (r: float) (degrees: float) : Point =
    let a = degrees * Math.PI / 180.0
    cx + r * Math.Sin a, cy - r * Math.Cos a

let private pointsOf =
    function
    | Polygon ps
    | Polyline ps -> ps
    | Circle(c, _) -> [ c ]

let private near ((ax, ay): Point) ((bx, by): Point) = abs (ax - bx) < 1e-6 && abs (ay - by) < 1e-6

/// Two elements are the same mark when kind, paint, radius and vertex sets agree (vertex order is free).
let sameElement (a: Element) (b: Element) =
    let kindAndRadius =
        function
        | Polygon ps -> 0, ps.Length, 0.0
        | Polyline ps -> 1, ps.Length, 0.0
        | Circle(_, r) -> 2, 1, r
    let pa, pb = pointsOf a.shape, pointsOf b.shape
    a.paint = b.paint
    && kindAndRadius a.shape = kindAndRadius b.shape
    && pa |> List.forall (fun p -> pb |> List.exists (near p))
    && pb |> List.forall (fun p -> pa |> List.exists (near p))

let private distinct (es: Element list) =
    es |> List.fold (fun acc e -> if acc |> List.exists (sameElement e) then acc else acc @ [ e ]) []

/// Adds the 180-degree rotation of every element (dropping marks that are already self-symmetric).
let withRotation (es: Element list) = es @ List.map (mapElement rotate180) es |> distinct

/// Four-way mirror symmetry (implies 180-degree rotation): used for frames and corner ornaments.
let withMirrors (es: Element list) =
    es @ List.map (mapElement mirrorX) es @ List.map (mapElement mirrorY) es @ List.map (mapElement rotate180) es
    |> distinct

/// A layer is orientation-neutral when every element's rotation is also in the layer.
let isRotationSymmetric (layer: Layer) =
    layer |> List.forall (fun e -> layer |> List.exists (sameElement (mapElement rotate180 e)))

let arc (centre: Point) r fromDeg toDeg steps : Point list =
    let (ox, oy) = centre
    [ for i in 0..steps ->
          let a = (fromDeg + (toDeg - fromDeg) * float i / float steps) * Math.PI / 180.0
          ox + r * Math.Sin a, oy - r * Math.Cos a ]

let roundedRect inset radius : Point list =
    let l, t, r, b = inset, inset, trimW - inset, trimH - inset
    arc (l + radius, t + radius) radius 270.0 360.0 6
    @ arc (r - radius, t + radius) radius 0.0 90.0 6
    @ arc (r - radius, b - radius) radius 90.0 180.0 6
    @ arc (l + radius, b - radius) radius 180.0 270.0 6

let line (a: Point) (b: Point) paint = { shape = Polyline [ a; b ]; paint = paint }

/// Convex polygon clipping (Sutherland-Hodgman), used for the woven crossings of the World figure.
let clipConvex (subject: Point list) (clip: Point list) : Point list =
    let cross ((ax, ay): Point) ((bx, by): Point) ((px, py): Point) = (bx - ax) * (py - ay) - (by - ay) * (px - ax)
    let orientation = if List.pairwise (clip @ [ clip.Head ]) |> List.sumBy (fun ((x1, y1), (x2, y2)) -> x1 * y2 - x2 * y1) > 0.0 then 1.0 else -1.0
    let intersect ((p1x, p1y): Point) ((p2x, p2y): Point) (a: Point) (b: Point) : Point =
        let c1, c2 = cross a b (p1x, p1y), cross a b (p2x, p2y)
        let t = c1 / (c1 - c2)
        p1x + t * (p2x - p1x), p1y + t * (p2y - p1y)
    List.pairwise (clip @ [ clip.Head ])
    |> List.fold
        (fun (input: Point list) (a, b) ->
            if input.IsEmpty then []
            else
                let inside p = orientation * cross a b p >= -1e-9
                List.pairwise (input @ [ input.Head ])
                |> List.collect (fun (p, q) ->
                    match inside p, inside q with
                    | true, true -> [ q ]
                    | true, false -> [ intersect p q a b ]
                    | false, true -> [ intersect p q a b; q ]
                    | false, false -> []))
        subject

// ---- shared Art Deco frame ----

let private fan (apex: Point) radius fromDeg toDeg rays width =
    let (ax, ay) = apex
    let edge = arc apex radius fromDeg toDeg (rays * 2)
    [ { shape = Polyline edge; paint = Stroke(brass, width) } ]
    @ [ for i in 0..rays ->
            let a = (fromDeg + (toDeg - fromDeg) * float i / float rays) * Math.PI / 180.0
            line apex (ax + radius * Math.Sin a, ay - radius * Math.Cos a) (Stroke(brass, width)) ]

let frame deck : Layer list =
    let field = deckColour deck
    let outer = safe + 2.0
    [ [ { shape = Polygon [ -bleed, -bleed; trimW + bleed, -bleed; trimW + bleed, trimH + bleed; -bleed, trimH + bleed ]; paint = Fill field } ]
      [ { shape = Polygon(roundedRect outer 8.0); paint = Stroke(brass, 2.2) }
        { shape = Polygon(roundedRect (outer + 5.0) 5.0); paint = Stroke(brass, 0.9) }
        { shape = Polygon(roundedRect (outer + 9.0) 3.0); paint = Stroke(brass, 0.6) } ]
      // corner fans and top/bottom finials
      withMirrors (fan (outer + 9.0, outer + 9.0) 30.0 90.0 180.0 6 0.8)
      withMirrors (fan (cx, outer + 9.0) 30.0 150.0 210.0 6 0.8)
      withMirrors
          [ { shape = Polygon [ cx, outer + 26.0; cx + 5.0, outer + 37.0; cx, outer + 48.0; cx - 5.0, outer + 37.0 ]; paint = FillStroke(field, brass, 1.2) }
            { shape = Polygon [ cx, outer + 32.0; cx + 2.0, outer + 37.0; cx, outer + 43.0; cx - 2.0, outer + 37.0 ]; paint = Fill brass } ]
      // side diamonds and side rails
      withMirrors
          [ { shape = Polygon [ outer + 2.0, cy; outer + 12.0, cy - 10.0; outer + 22.0, cy; outer + 12.0, cy + 10.0 ]; paint = FillStroke(field, brass, 1.2) }
            { shape = Polygon [ outer + 7.0, cy; outer + 12.0, cy - 5.0; outer + 17.0, cy; outer + 12.0, cy + 5.0 ]; paint = Fill brass }
            line (outer + 12.0, cy - 14.0) (outer + 12.0, cy - 70.0) (Stroke(brass, 1.0))
            line (outer + 16.0, cy - 14.0) (outer + 16.0, cy - 50.0) (Stroke(brass, 0.6)) ] ]

// ---- World back (concept AEV-ART-INC-0045): woven impossible square over a celestial graticule ----
// The concept's three-fold figure cannot be orientation-neutral, and a six-bar weave reads as a hexagram
// (conventional occult iconography, excluded by sophisticated-occult-direction.md); four bars avoid both.

let private ticks rInner rOuter count longEvery longExtra width =
    [ for i in 0 .. count - 1 ->
          let a = 360.0 * float i / float count
          let extra = if i % longEvery = 0 then longExtra else 0.0
          line (polar rInner a) (polar (rOuter + extra) a) (Stroke(brass, width)) ]

/// A crescent drawn as a brass disc partly covered by a field-coloured disc inside a framed medallion.
let private crescent field (centre: Point) r =
    let (ox, oy) = centre
    [ { shape = Circle(centre, r + 5.0); paint = FillStroke(field, brass, 0.8) }
      { shape = Circle(centre, r); paint = Fill brass }
      { shape = Circle((ox + r * 0.45, oy - r * 0.15), r * 0.85); paint = Fill field } ]

let barCount = 4

/// Bar k of the pinwheel: a band along a side of a regular polygon at distance s, running past one vertex.
let pinwheelBar s width extension k : Point list =
    let a = (360.0 / float barCount * float k + 45.0) * Math.PI / 180.0
    let dx, dy = Math.Cos a, Math.Sin a
    let nx, ny = -dy, dx
    let half = s * Math.Tan(Math.PI / float barCount)
    let t0, t1 = -half - extension, half + extension
    let at t off = cx + nx * off + dx * t, cy + ny * off + dy * t
    [ at t0 (s - width / 2.0); at t1 (s - width / 2.0); at t1 (s + width / 2.0); at t0 (s + width / 2.0) ]

let private onEdgeOf (poly: Point list) ((px, py): Point) =
    List.pairwise (poly @ [ poly.Head ])
    |> List.exists (fun ((ax, ay), (bx, by)) ->
        let len = sqrt ((bx - ax) ** 2.0 + (by - ay) ** 2.0)
        abs ((bx - ax) * (py - ay) - (by - ay) * (px - ax)) / len < 1e-6)

let pinwheel s width extension : Layer list =
    let bars = [ for k in 0 .. barCount - 1 -> pinwheelBar s width extension k ]
    let bar ps = { shape = Polygon ps; paint = FillStroke(brass, ink, 1.0) }
    let mid (x1, y1) (x2, y2) = (x1 + x2) / 2.0, (y1 + y2) / 2.0
    let groovePolygon k =
        let ps = bars[k]
        let (ax, ay), (bx, by) = mid ps[0] ps[3], mid ps[1] ps[2]
        let len = sqrt ((bx - ax) ** 2.0 + (by - ay) ** 2.0)
        let nx, ny = -(by - ay) / len * 0.3, (bx - ax) / len * 0.3
        [ ax + nx, ay + ny; bx + nx, by + ny; bx - nx, by - ny; ax - nx, ay - ny ]
    let groove k = { shape = Polygon(groovePolygon k); paint = Fill ink }
    // Each bar passes over the next one, cyclically: an impossible weave.
    let over k =
        let patch = clipConvex bars[k] bars[(k + 1) % barCount]
        let edges =
            List.pairwise (patch @ [ patch.Head ])
            |> List.filter (fun (p, q) -> onEdgeOf bars[k] (mid p q))
            |> List.map (fun (p, q) -> line p q (Stroke(ink, 1.0)))
        [ { shape = Polygon patch; paint = Fill brass }
          { shape = Polygon(clipConvex (groovePolygon k) patch); paint = Fill ink } ]
        @ edges
    [ List.map bar bars
      [ for k in 0 .. barCount - 1 -> groove k ]
      [ for k in 0 .. barCount - 1 do yield! over k ] ]

let world =
    let field = deckColour "World"
    let g = 104.0
    let graticule =
        [ { shape = Circle((cx, cy), g); paint = Stroke(brass, 1.0) } ]
        @ [ for f in [ 0.5; 0.8660254037844386 ] ->
                { shape = Polygon(arc (cx, cy) 1.0 0.0 360.0 72 |> List.map (fun (x, y) -> cx + (x - cx) * g * f, cy + (y - cy) * g)); paint = Stroke(brass, 0.5) } ]
        @ [ for y in [ -0.66 * g; -0.33 * g; 0.33 * g; 0.66 * g ] ->
                let half = sqrt (g * g - y * y)
                line (cx - half, cy + y) (cx + half, cy + y) (Stroke(brass, 0.5)) ]
        @ [ line (cx, cy - g) (cx, cy + g) (Stroke(brass, 0.5)); line (cx - g, cy) (cx + g, cy) (Stroke(brass, 0.5)) ]
    { id = "AEV-ART-INC-0045-VR01"
      parent = "AEV-ART-INC-0045"
      deck = "World"
      title = "World deck card back (vector reconstruction candidate)"
      description = "Art Deco card back: a woven impossible square over a celestial graticule and tick ring, crescent medallions above and below, brass on oxblood."
      layers =
        frame "World"
        @ [ withRotation graticule
            withRotation (
                [ { shape = Circle((cx, cy), 112.0); paint = Stroke(brass, 1.4) }
                  { shape = Circle((cx, cy), 117.0); paint = Stroke(brass, 0.6) } ]
                @ ticks 112.0 116.0 120 5 4.0 0.6
            )
            withRotation (
                crescent field (cx, cy - 146.0) 9.0
                @ [ line (cx, cy - 132.0) (cx, cy - 124.0) (Stroke(brass, 1.0)) ]
            )
            withRotation [ { shape = Circle((cx, cy), 80.0); paint = FillStroke(field, brass, 1.0) } ] ]
        @ pinwheel 30.0 13.0 30.0 }

// ---- Agency back (concept AEV-ART-INC-0120): four-point star, ray burst, lattice and laurels ----

let private star (long: float) (short: float) (inner: float) : Point list =
    [ polar long 0.0; polar inner 45.0; polar short 90.0; polar inner 135.0; polar long 180.0; polar inner 225.0; polar short 270.0; polar inner 315.0 ]

let private leaf (baseP: Point) (degrees: float) length breadth : Element =
    let (bx, by) = baseP
    let a = degrees * Math.PI / 180.0
    let dx, dy = Math.Sin a, -Math.Cos a
    let nx, ny = -dy, dx
    let side sign =
        [ for i in 0..8 ->
              let t = float i / 8.0
              let w = breadth * Math.Sin(Math.PI * t) * sign
              bx + dx * length * t + nx * w, by + dy * length * t + ny * w ]
    { shape = Polygon(side 1.0 @ (side -1.0 |> List.rev |> List.tail |> List.take 7)); paint = Fill brass }

/// One laurel sprig in the top-left quadrant; the other three are mirror images.
let private sprig =
    let (sx, sy), (ex, ey) = (60.0, 150.0), (50.0, 84.0)
    let stem = [ for i in 0..10 -> let t = float i / 10.0 in sx + (ex - sx) * t - 6.0 * Math.Sin(Math.PI * t), sy + (ey - sy) * t ]
    { shape = Polyline stem; paint = Stroke(brass, 1.0) }
    :: [ for i in 1..5 do
             let (px, py) = stem[i * 2 - 1]
             yield leaf (px, py) -45.0 14.0 3.2
             yield leaf (px, py) 30.0 13.0 3.0 ]
    @ [ leaf (ex, ey) -12.0 12.0 3.0 ]

let agency =
    let field = deckColour "Agency"
    let hexagon r rx = [ polar r 0.0; (cx + rx, cy - r * 0.42); (cx + rx, cy + r * 0.42); polar r 180.0; (cx - rx, cy + r * 0.42); (cx - rx, cy - r * 0.42) ]
    { id = "AEV-ART-INC-0120-VR01"
      parent = "AEV-ART-INC-0120"
      deck = "Agency"
      title = "Agency deck card back (vector reconstruction candidate)"
      description = "Art Deco card back: a centred four-point star in a ray burst, an elongated hexagonal lattice, a vertical spine and four laurel sprigs, brass on deep petrol."
      layers =
        frame "Agency"
        @ [ withRotation (
                [ { shape = Circle((cx, cy), 112.0); paint = Stroke(brass, 1.2) }
                  { shape = Circle((cx, cy), 106.0); paint = Stroke(brass, 0.5) } ]
                @ ticks 106.0 110.0 72 6 0.0 0.6
            )
            withMirrors sprig
            withMirrors
                [ line (cx - 6.0, 63.0) (cx - 6.0, cy - 60.0) (Stroke(brass, 1.4))
                  line (cx - 11.0, 70.0) (cx - 11.0, cy - 70.0) (Stroke(brass, 0.7)) ]
            withRotation
                [ { shape = Polygon(hexagon 150.0 82.0); paint = Stroke(brass, 1.6) }
                  { shape = Polygon(hexagon 138.0 72.0); paint = Stroke(brass, 0.7) } ]
            withRotation
                [ line (polar 128.0 40.0) (polar 128.0 220.0) (Stroke(brass, 1.4))
                  line (polar 128.0 -40.0) (polar 128.0 140.0) (Stroke(brass, 1.4)) ]
            withRotation [ for i in 0..23 -> line (polar 20.0 (7.5 + 15.0 * float i)) (polar (if i % 2 = 0 then 78.0 else 58.0) (7.5 + 15.0 * float i)) (Stroke(brass, 0.6)) ]
            withRotation [ { shape = Circle((cx, cy), 24.0); paint = FillStroke(field, brass, 1.0) } ]
            withRotation
                [ { shape = Polygon(star 64.0 44.0 11.0); paint = FillStroke(brass, ink, 0.8) }
                  { shape = Polygon(star 30.0 20.0 5.0); paint = FillStroke(field, brass, 0.6) } ] ] }

let designs = [ world; agency ]

// ---- SVG rendering ----

let private num (v: float) = v.ToString("0.##", CultureInfo.InvariantCulture)

let private paintAttrs =
    function
    | Fill c -> sprintf "fill=\"%s\"" c
    | Stroke(c, w) -> sprintf "fill=\"none\" stroke=\"%s\" stroke-width=\"%s\" stroke-linejoin=\"round\" stroke-linecap=\"round\"" c (num w)
    | FillStroke(f, s, w) -> sprintf "fill=\"%s\" stroke=\"%s\" stroke-width=\"%s\" stroke-linejoin=\"round\"" f s (num w)

let private points ps = ps |> List.map (fun (x, y) -> num x + "," + num y) |> String.concat " "

let private elementSvg (e: Element) =
    match e.shape with
    | Polygon ps -> sprintf "<polygon points=\"%s\" %s/>" (points ps) (paintAttrs e.paint)
    | Polyline ps -> sprintf "<polyline points=\"%s\" %s/>" (points ps) (paintAttrs e.paint)
    | Circle((x, y), r) -> sprintf "<circle cx=\"%s\" cy=\"%s\" r=\"%s\" %s/>" (num x) (num y) (num r) (paintAttrs e.paint)

let private escape (s: string) = s.Replace("&", "&amp;").Replace("<", "&lt;").Replace(">", "&gt;")

/// Deterministic SVG: 63 x 88 mm trim plus 3 mm bleed on every side.
let toSvg (d: Design) =
    [ yield
          sprintf
              "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"%smm\" height=\"%smm\" viewBox=\"%s %s %s %s\" role=\"img\" aria-labelledby=\"title desc\">"
              (num ((trimW + 2.0 * bleed) / 5.0)) (num ((trimH + 2.0 * bleed) / 5.0)) (num -bleed) (num -bleed) (num (trimW + 2.0 * bleed)) (num (trimH + 2.0 * bleed))
      yield sprintf "<title id=\"title\">%s</title><desc id=\"desc\">%s</desc>" (escape d.title) (escape d.description)
      yield sprintf "<!-- %s: vector reconstruction candidate from written geometry (parent concept %s). Not approved. Generated by src/Aevor.Artwork (cardbacks). -->" d.id d.parent
      for layer in d.layers do
          yield "<g>"
          for e in layer -> elementSvg e
          yield "</g>"
      yield "</svg>"
      yield "" ]
    |> String.concat "\n"
