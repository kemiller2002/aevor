// The Aevor character record: design specimen S1 (WEB-DESC-005, WEB-CS-001..018).
// This is the editable source of the sheet. The field model below is data;
// `sheetSpecimen` renders it as semantic HTML that the stylesheet lays out as
// a one-page field dossier on wide screens and on paper, and as a single
// readable column on a phone. Nothing here is a rule: the model names where
// information is written, never a rating, a starting value or a limit.
// Row counts are layout capacities under test, not mechanical caps.
open System

let sheetVersion = "S1 design specimen"
let sheetDate = "2026-12-13"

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
    { Identity = [ "Name"; "Occupation or role"; "Campaign"; "Background or current objective" ]
      Resolve =
        { Id = "resolve"
          Title = "Resolve"
          Purpose = "One large writable value, kept where you can see it. The same number is spent in the moment and invested in permanent development, so there is no separate experience track."
          Columns = []
          Rows = 0
          Fields = [] }
      Main =
        [ { Id = "capabilities"
            Title = "Capabilities"
            Purpose = "What the character can do, written once as a ready-to-use rating with a short note on scope. Nothing is recalculated during play."
            Columns = [ "Capability"; "Rating"; "Scope" ]
            Rows = 15
            Fields = [] }
          { Id = "conditions"
            Title = "Conditions and injuries"
            Purpose = "A condition is a sentence, not a counter: what happened, what it limits and what would clear it."
            Columns = [ "State and what it limits"; "Recovery" ]
            Rows = 4
            Fields = [] }
          { Id = "traits"
            Title = "Traits and techniques"
            Purpose = "Distinctive qualities and practiced methods, each with its actual effect in a few words."
            Columns = []
            Rows = 4
            Fields = [] }
          { Id = "knowledge"
            Title = "Knowledge and practice"
            Purpose = "What the character knows and where it came from. Knowing of something, understanding it and being practiced at it are written differently."
            Columns = []
            Rows = 4
            Fields = [] } ]
      Record =
        [ { Id = "possessions"
            Title = "Signature possessions"
            Purpose = "The few things that matter to this person. Routine professional kit is ordinarily assumed."
            Columns = []
            Rows = 3
            Fields = [ "Means" ] }
          { Id = "access"
            Title = "Access and credentials"
            Purpose = "Licenses, memberships, keys and standing: what the character may use or enter without owning it."
            Columns = []
            Rows = 2
            Fields = [] }
          { Id = "connections"
            Title = "Connections and obligations"
            Purpose = "The people who would answer a letter, and what is owed in either direction."
            Columns = []
            Rows = 3
            Fields = [] } ]
      Footer = [ "Character revision"; "Sheet version"; "Rules snapshot" ] }

let private enc (text: string) = Net.WebUtility.HtmlEncode text

// Empty writing lines are drawn, not announced: a screen reader hears the
// region's heading and purpose, not a dozen blank cells.
let private blankRows (columns: int) (rows: int) =
    let cells = String.replicate columns "<span></span>"
    List.replicate rows $"""<div class="aevor-sheet__row" data-columns="{columns}">{cells}</div>"""
    |> String.concat ""

let private field (label: string) =
    $"""<div class="aevor-sheet__field"><span class="aevor-sheet__label">{enc label}</span><span class="aevor-sheet__line" aria-hidden="true"></span></div>"""

let private region (r: Region) =
    let heads =
        match r.Columns with
        | [] -> ""
        | columns ->
            columns
            |> List.map (fun c -> $"<span>{enc c}</span>")
            |> String.concat ""
            |> fun cells -> $"""<div class="aevor-sheet__heads" data-columns="{columns.Length}">{cells}</div>"""
    let columns = max 1 r.Columns.Length
    let fields = r.Fields |> List.map field |> String.concat ""
    $"""<section class="aevor-sheet__region" data-aevor-region="{r.Id}" aria-labelledby="sheet-{r.Id}">
<h3 class="aevor-sheet__title" id="sheet-{r.Id}">{enc r.Title}</h3>
<div class="aevor-sheet__purpose">{enc r.Purpose}</div>
{heads}<div class="aevor-sheet__rows" aria-hidden="true">{blankRows columns r.Rows}</div>{fields}
</section>"""

let sheetSpecimen =
    let identity = sheet.Identity |> List.map field |> String.concat "\n"
    let main = sheet.Main |> List.map region |> String.concat "\n"
    let record = sheet.Record |> List.map region |> String.concat "\n"
    let footer = sheet.Footer |> List.map field |> String.concat ""
    $"""<article class="aevor-sheet" aria-labelledby="sheet-title">
<header class="aevor-sheet__head">
<div class="aevor-sheet__wordmark" aria-hidden="true">Aevor</div>
<h2 class="aevor-sheet__name" id="sheet-title">Character record</h2>
</header>
<div class="aevor-sheet__identity">
{identity}
</div>
<section class="aevor-sheet__resolve" data-aevor-region="resolve" aria-labelledby="sheet-resolve">
<h3 class="aevor-sheet__title" id="sheet-resolve">{enc sheet.Resolve.Title}</h3>
<div class="aevor-sheet__box" aria-hidden="true"></div>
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
<div class="aevor-sheet__status">{enc sheetVersion} · {sheetDate} · not a playable sheet</div>
</footer>
</article>"""

let fillSheet (content: string) = content.Replace("{{sheet}}", sheetSpecimen)
