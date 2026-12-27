// The Aevor character sheet for Playtest Edition 1 (WEB-DESC-005,
// WEB-CS-001..018; design/playtest/edition-1/characters/create-a-character.md).
// This is the editable source of the sheet. The field model below is data;
// `sheetSpecimen` renders it as semantic HTML that the stylesheet lays out as
// a one-page field dossier on wide screens and on paper, and as a single
// readable column on a phone. It has a place for each thing the creation
// steps ask for and nothing the edition doesn't use. Row counts are layout
// capacities, not limits in the rules.
open System

let sheetVersion = "S2, Playtest Edition 1"
let sheetDate = "2026-12-27"

// What a region is for, said in the sheet's own margin.
type Region =
    { Id: string
      Title: string
      Purpose: string          // the accessible description and the annotation
      Columns: string list     // column heads of a ruled table; [] for plain lines
      Rows: int                // writable rows drawn (a layout capacity)
      Fields: string list }    // labelled single-line fields

type Sheet =
    { Identity: string list
      Resolve: Region
      Main: Region list        // the working area, in reading order
      Record: Region list      // the lower record
      Footer: string list }

let sheet : Sheet =
    { Identity = [ "Name"; "Player"; "I’m a"; "Who"; "What I want" ]
      Resolve =
        { Id = "resolve"
          Title = "Resolve"
          Purpose = "Start with 3. Spend it in trouble, or keep it to improve. It doesn’t come back after a fight."
          Columns = []
          Rows = 0
          Fields = [] }
      Main =
        [ { Id = "capabilities"
            Title = "Skills"
            Purpose = "One at +5 and four at +2. A working you have practiced goes here too. Everything else an ordinary adult might try is +0."
            Columns = [ "Skill"; "Rating"; "Notes" ]
            Rows = 13
            Fields = [] }
          { Id = "conditions"
            Title = "Harm"
            Purpose = "Write what you can’t do. Serious makes it one step harder. Grievous makes it impossible."
            Columns = [ "What it stops me doing"; "Level, treated?" ]
            Rows = 4
            Fields = [] }
          { Id = "traits"
            Title = "Hard to walk away from"
            Purpose = "One thing you would find it hard to leave alone."
            Columns = []
            Rows = 2
            Fields = [] }
          { Id = "knowledge"
            Title = "What I’ve found out"
            Purpose = "What you did, what happened and what you think it means."
            Columns = []
            Rows = 5
            Fields = [] } ]
      Record =
        [ { Id = "possessions"
            Title = "What I carry"
            Purpose = "One thing that matters to you. The ordinary tools of your trade are assumed."
            Columns = []
            Rows = 3
            Fields = [] }
          { Id = "access"
            Title = "What I can get into"
            Purpose = "One place or thing that other people can’t."
            Columns = []
            Rows = 3
            Fields = [] }
          { Id = "connections"
            Title = "People"
            Purpose = "Someone who’d help you, someone you owe and another player’s character you trust."
            Columns = []
            Rows = 0
            Fields = [ "Would help me"; "I owe"; "I trust" ] } ]
      Footer = [ "Improvements bought"; "Sections played"; "Rules" ] }

let private enc (text: string) = Net.WebUtility.HtmlEncode text

// A sheet with some lines written in (WEB-IMAG-015). The same regions and
// fields as the blank sheet; only the handwriting differs.
type Entries =
    { Prefix: string                        // keeps ids unique beside the blank sheet
      Heading: string
      ResolveNow: string option             // the number in the box
      Fields: Map<string, string>           // field label -> what is written
      Rows: Map<string, string list list> } // region id -> written rows, cell by cell

let blank : Entries =
    { Prefix = "sheet"; Heading = "Character sheet"; ResolveNow = None
      Fields = Map [ "Rules", "Playtest Edition 1" ]; Rows = Map.empty }

let harborPilot : Entries =
    { Prefix = "pilot"
      Heading = "A harbor pilot"
      ResolveNow = Some "2"
      Fields =
        Map [ "Name", "Dorothea Pike"
              "I’m a", "harbor pilot"
              "Who", "knows every wreck in the outer harbor"
              "What I want", "To buy back my father’s launch before the yard sells it"
              "Would help me", "The harbor master’s clerk"
              "I owe", "A tug captain, one night’s work, no questions"
              "I trust", "Walt. He can’t swim and he came anyway."
              "Rules", "Playtest Edition 1" ]
      Rows =
        Map [ "capabilities", [ [ "Driving (boats)"; "+5"; "Rivers and harbors" ]
                                [ "Wilds"; "+2"; "This lake, its weather" ]
                                [ "Machinery"; "+2"; "Marine engines" ]
                                [ "Athletics"; "+2"; "" ]
                                [ "Streetwise"; "+2"; "The docks" ] ]
              "conditions", [ [ "Left wrist sprained, can’t trust it on a rope"; "Serious. Bound." ] ]
              "traits", [ [ "A light where there shouldn’t be a boat" ] ]
              "knowledge", [ [ "Rang the old bell buoy twice. Heard it answer from inland." ]
                             [ "I think: an echo. Nora thinks not." ] ]
              "possessions", [ [ "My father’s sounding line, marked in his hand" ] ]
              "access", [ [ "The harbor master’s office and its day book" ] ] ] }

// Empty writing lines are drawn, not announced: a screen reader hears the
// region's heading and purpose, not a dozen blank cells. Written lines are
// real text and are announced.
let private blankRows (columns: int) (rows: int) =
    let cells = String.replicate columns "<span></span>"
    List.replicate (max 0 rows) $"""<div class="aevor-sheet__row" data-columns="{columns}">{cells}</div>"""
    |> String.concat ""

let private writtenRows (columns: int) (rows: string list list) =
    rows
    |> List.map (fun cells ->
        cells
        |> List.map (fun cell -> $"<span>{enc cell}</span>")
        |> String.concat ""
        |> fun spans -> $"""<div class="aevor-sheet__row aevor-sheet__row--written" data-columns="{columns}">{spans}</div>""")
    |> String.concat ""

let private field (entries: Entries) (label: string) =
    match Map.tryFind label entries.Fields with
    | Some written ->
        $"""<div class="aevor-sheet__field"><span class="aevor-sheet__label">{enc label}</span><span class="aevor-sheet__line aevor-sheet__line--written">{enc written}</span></div>"""
    | None ->
        $"""<div class="aevor-sheet__field"><span class="aevor-sheet__label">{enc label}</span><span class="aevor-sheet__line" aria-hidden="true"></span></div>"""

let private region (entries: Entries) (r: Region) =
    let heads =
        match r.Columns with
        | [] -> ""
        | columns ->
            columns
            |> List.map (fun c -> $"<span>{enc c}</span>")
            |> String.concat ""
            |> fun cells -> $"""<div class="aevor-sheet__heads" data-columns="{columns.Length}">{cells}</div>"""
    let columns = max 1 r.Columns.Length
    let written = Map.tryFind r.Id entries.Rows |> Option.defaultValue []
    let writtenBlock =
        match written with
        | [] -> ""
        | rows -> $"""<div class="aevor-sheet__rows">{writtenRows columns rows}</div>"""
    let fields = r.Fields |> List.map (field entries) |> String.concat ""
    $"""<section class="aevor-sheet__region" data-aevor-region="{r.Id}" aria-labelledby="{entries.Prefix}-{r.Id}">
<h3 class="aevor-sheet__title" id="{entries.Prefix}-{r.Id}">{enc r.Title}</h3>
<div class="aevor-sheet__purpose">{enc r.Purpose}</div>
{heads}{writtenBlock}<div class="aevor-sheet__rows" aria-hidden="true">{blankRows columns (r.Rows - written.Length)}</div>{fields}
</section>"""

let private resolveBox (entries: Entries) =
    match entries.ResolveNow with
    | Some value -> $"""<div class="aevor-sheet__box aevor-sheet__box--written">{enc value}</div>"""
    | None -> """<div class="aevor-sheet__box" aria-hidden="true"></div>"""

let renderSheet (entries: Entries) =
    let identity = sheet.Identity |> List.map (field entries) |> String.concat "\n"
    let main = sheet.Main |> List.map (region entries) |> String.concat "\n"
    let record = sheet.Record |> List.map (region entries) |> String.concat "\n"
    let footer = sheet.Footer |> List.map (field entries) |> String.concat ""
    $"""<article class="aevor-sheet" aria-labelledby="{entries.Prefix}-title">
<header class="aevor-sheet__head">
<div class="aevor-sheet__wordmark" aria-hidden="true">Aevor</div>
<h2 class="aevor-sheet__name" id="{entries.Prefix}-title">{enc entries.Heading}</h2>
</header>
<div class="aevor-sheet__identity">
{identity}
</div>
<section class="aevor-sheet__resolve" data-aevor-region="resolve" aria-labelledby="{entries.Prefix}-resolve">
<h3 class="aevor-sheet__title" id="{entries.Prefix}-resolve">{enc sheet.Resolve.Title}</h3>
{resolveBox entries}
<div class="aevor-sheet__purpose">{enc sheet.Resolve.Purpose}</div>
</section>
<div class="aevor-sheet__main">
{main}
</div>
<div class="aevor-sheet__record">
{record}
</div>
<footer class="aevor-sheet__foot">
{footer}
</footer>
</article>"""

let sheetSpecimen = renderSheet blank

let fillSheet (content: string) =
    content.Replace("{{sheet}}", sheetSpecimen).Replace("{{sheet:harbor-pilot}}", renderSheet harborPilot)
