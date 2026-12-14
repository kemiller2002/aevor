// Card specimens for the descriptive website (WEB-DESC-006).
// Single source: the canonical prototype definitions in
// assets/cards/definitions/prototypes.json, the same records the SVG
// prototypes in assets/cards/prototypes/ were drawn from. This module only
// reads and renders them: the title, deck, effect text, line art and rules
// version are shown exactly as defined. It invents no card and no effect.
// The specimen is real HTML text over an inline drawing, so it stays legible
// on a phone, follows the reader's text size and is read by a screen reader.
open System
open System.IO
open System.Text.Json

type Deck =
    | World
    | Agency

type CardLine = { Label: string; Text: string }

type Card =
    { Id: string
      Title: string
      Deck: Deck
      Lines: CardLine list
      Art: string          // SVG path markup from the canonical definition
      Status: string
      RulesVersion: string }

let private enc (text: string) = Net.WebUtility.HtmlEncode text

let private parseDeck = function
    | "World" -> World
    | "Agency" -> Agency
    | other -> failwithf "Unknown card deck: %s" other

let deckName = function
    | World -> "World"
    | Agency -> "Agency"

// "Encounter: … Reward: … Resonance: …" becomes labelled lines. A sentence
// without a label continues the line before it, so no text is ever dropped.
let parseLines (effects: string) =
    effects.Split([| ". " |], StringSplitOptions.RemoveEmptyEntries)
    |> Array.toList
    |> List.map (fun sentence -> sentence.Trim().TrimEnd('.'))
    |> List.fold (fun (lines: CardLine list) sentence ->
        match sentence.IndexOf ": ", lines with
        | i, _ when i > 0 && not (sentence.Substring(0, i).Contains " ") ->
            { Label = sentence.Substring(0, i); Text = sentence.Substring(i + 2) } :: lines
        | _, last :: rest -> { last with Text = $"{last.Text}. {sentence}" } :: rest
        | _, [] -> [ { Label = "Effect"; Text = sentence } ]) []
    |> List.rev

// The inverse of parseLines: the labelled lines written back as one string.
let reassemble (lines: CardLine list) =
    lines |> List.map (fun line -> $"{line.Label}: {line.Text}.") |> String.concat " "

let private normalize (text: string) =
    Text.RegularExpressions.Regex.Replace(text.Trim(), @"\s+", " ")

// Fidelity gate (E12): splitting a definition into labelled lines must lose
// and add nothing. A definition whose punctuation or labels the parser would
// change fails the build instead of being shown in altered words.
let faithfulLines (effects: string) : Result<CardLine list, string> =
    let lines = parseLines effects
    if normalize (reassemble lines) = normalize effects then Ok lines
    else Error $"card text would change when rendered: \"{effects}\" became \"{reassemble lines}\""

let readCards (path: string) : Card list =
    use doc = JsonDocument.Parse(File.ReadAllText path)
    doc.RootElement.EnumerateArray()
    |> Seq.map (fun c ->
        let text (name: string) = c.GetProperty(name).GetString()
        { Id = text "id"
          Title = text "title"
          Deck = text "deck" |> parseDeck
          Lines =
            match text "effects" |> faithfulLines with
            | Ok lines -> lines
            | Error e -> failwithf "%s: %s" (text "id") e
          Art = text "art"
          Status = text "status"
          RulesVersion = text "rulesVersion" })
    |> List.ofSeq

// The drawing is decorative: the card's meaning is entirely in its text.
let specimen (card: Card) =
    let deck = deckName card.Deck
    let lines =
        card.Lines
        |> List.map (fun line -> $"<div><dt>{enc line.Label}</dt><dd>{enc line.Text}.</dd></div>")
        |> String.concat "\n"
    $"""<article class="aevor-card" data-aevor-deck="{deck.ToLowerInvariant()}" aria-labelledby="card-{card.Id}">
<div class="aevor-card__deck">{deck}</div>
<div class="aevor-card__art" aria-hidden="true"><svg viewBox="0 0 190 160" focusable="false">{card.Art}</svg></div>
<div class="aevor-card__face">
<h3 class="aevor-card__title" id="card-{card.Id}">{enc card.Title}</h3>
<dl class="aevor-card__lines">
{lines}
</dl>
</div>
<div class="aevor-card__mark">Aevor · {enc card.Status} · {enc card.RulesVersion}</div>
</article>"""

// Replaces {{card:<id>}} tokens. An unknown id fails the build rather than
// rendering an empty frame.
let fillCards (cards: Card list) (content: string) =
    let byId = cards |> List.map (fun c -> c.Id, c) |> Map.ofList
    Text.RegularExpressions.Regex.Replace(content, @"\{\{card:([a-z0-9-]+)\}\}", fun m ->
        match byId.TryFind m.Groups[1].Value with
        | Some card -> specimen card
        | None -> failwithf "Unknown card specimen: %s" m.Groups[1].Value)
