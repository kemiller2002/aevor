// Playtest Edition 1 (PE1) on the website: one place for every rule value the
// player pages repeat. Source: design/playtest/edition-1/ (rules/rules.md,
// characters/create-a-character.md, cards/cards.json). The records below are
// data; everything else is a pure function from data to HTML. pe1.test.fsx
// compares the records with the edition's own text, so a changed number there
// fails the build here instead of leaving two versions of a rule online.
//
// Cards: the wording comes from cards.json. The line drawing, where one
// exists, still comes from the canonical prototype definitions (cards.fsx).
// A World card's Notice and Later lines are for the GM and are never rendered.
#load "cards.fsx"
open System
open System.IO
open System.Text.Json
open Cards

let editionName = "Playtest Edition 1"
let editionDir = "../design/playtest/edition-1"

type Entry = { Term: string; Detail: string }
let private entry (term, detail) = { Term = term; Detail = detail }

let private enc (text: string) = Net.WebUtility.HtmlEncode text

// Rule tables ----------------------------------------------------------------

let targets =
    [ "12", "A capable person under pressure"
      "18", "A demanding action. This is the usual target in danger."
      "25", "An exceptional feat"
      "32", "Beyond most experts" ] |> List.map entry

let ratings =
    [ "+0", "Anything an ordinary adult might try"
      "+2", "You are capable at this"
      "+5", "You are a specialist"
      "+8", "You are among the best alive. Nobody starts here." ] |> List.map entry

let weapons =
    [ "Fists, feet, a thrown bottle, a chair leg", "Minor harm, and never more than serious"
      "A club, knife, axe or other real weapon", "Minor harm. Quiet."
      "A gun, or something as dangerous as a gun", "Serious harm. Useful at a distance. Everyone nearby hears it. It holds enough for one fight, and reloading takes an action." ] |> List.map entry

let harms =
    [ "Minor", "Bruised, winded, scratched. No effect. A third minor harm in the same fight counts as serious instead, and then you start counting again. If you soften a minor harm, it doesn’t count."
      "Serious", "Something doesn’t work properly. Actions that depend on it are one step harder."
      "Grievous", "Something doesn’t work at all. You can’t do things that depend on it."
      "Dying", "You are out of action and will die without help." ] |> List.map entry

let improvements =
    [ "Something new at +2", "2 Resolve, or only 1 if it is the first improvement you have ever made"
      "+2 to +5", "4 Resolve"
      "+5 to +8", "8 Resolve" ] |> List.map entry

let timings =
    [ "Before", "Before the die is rolled."
      "First die", "As soon as you see your first die, before you roll any others."
      "After", "Once you know the total, before the GM says what happens."
      "Threat", "After a threat is announced and before the GM rolls for it."
      "Harm", "When you know somebody has been hurt and how badly."
      "Any time", "Whenever it makes sense." ] |> List.map entry

let skills =
    [ "Athletics", "climb, run, swim, force a door, carry someone"
      "Burglary", "locks, windows, pockets, safes"
      "Command", "give orders in a crisis, steady a crowd"
      "Deception", "lie, bluff, disguise yourself, forge"
      "Driving", "cars, trucks and boats, including chases"
      "Fighting", "fists, knives, clubs, holding on to someone"
      "Investigation", "search a place, find records, notice what doesn’t fit"
      "Machinery", "engines, electrical work, clocks, anything with moving parts"
      "Medicine", "treat injuries, recognize poison, examine a body"
      "Occult", "old books, symbols, workings, what people claim to have seen"
      "Performance", "play, sing, act, hold a room’s attention"
      "Persuasion", "bargain, reassure, charm, ask the right question"
      "Scholarship", "history, languages, law, science. Name your field."
      "Shooting", "pistols, rifles, shotguns"
      "Stealth", "hide, follow, move quietly"
      "Streetwise", "who runs what, where to buy it, who to avoid"
      "Wilds", "track, hunt, weather, animals" ] |> List.map entry

// Example characters -----------------------------------------------------------
// Written for the website to show the creation steps finished. They follow the
// PE1 budget (one +5, four different +2, one of which may be a practiced
// working) and are nobody from the recurring cast.

type Concept =
    { Id: string
      Name: string
      Sentence: string        // "I'm a ____ who ____."
      Best: string
      Capable: string list
      Working: string option  // takes one of the four +2 choices
      Carries: string
      GetsInto: string
      Helps: string
      Owes: string
      Trusts: string
      Wants: string
      CannotLeave: string }

let concepts =
    [ { Id = "nora"; Name = "Nora Feeney"
        Sentence = "I’m a night nurse who counts a pulse in the dark."
        Best = "Medicine"; Capable = [ "Investigation"; "Persuasion"; "Command"; "Stealth" ]; Working = None
        Carries = "Her mother’s watch, with a second hand that has never lost time."
        GetsInto = "The hospital wards after visiting hours."
        Helps = "The orderly who trades shifts with her, because she once took the blame for him."
        Owes = "The pharmacist. He wants a page of his ledger to stay lost."
        Trusts = "The boxer. She has stitched his eyebrow three times and he has never once lied about how it happened."
        Wants = "A day shift, so she is home when her boy gets out of school."
        CannotLeave = "Someone in pain, whoever they are." }
      { Id = "walt"; Name = "Walt Kowalczyk"
        Sentence = "I’m a boxer who sends every dollar home to my sister."
        Best = "Fighting"; Capable = [ "Athletics"; "Streetwise"; "Command"; "Medicine" ]; Working = None
        Carries = "The hand wraps he wore for his first win, washed until they are gray."
        GetsInto = "The gym on Ashland Avenue, at any hour, and the back room behind it."
        Helps = "His old trainer, who thinks he is owed a champion."
        Owes = "His landlady, who has carried his rent since March. She wants the back stairs mended before somebody breaks a leg."
        Trusts = "The driver. She waited for him with the engine running when anyone else would have left."
        Wants = "To retire with both his eyes working."
        CannotLeave = "A bigger man picking on a smaller one." }
      { Id = "frankie"; Name = "Frankie Dell"
        Sentence = "I’m a bootlegger’s driver who wants a truck with my own name on it."
        Best = "Driving"; Capable = [ "Machinery"; "Streetwise"; "Deception"; "Persuasion" ]; Working = None
        Carries = "A tire iron with her initials filed into the handle."
        GetsInto = "Any alley, loading dock or garage on the West Side that takes deliveries."
        Helps = "A cousin with a garage, who likes her better than his own brothers."
        Owes = "The man who owns the truck she drives. He wants it back without a scratch."
        Trusts = "The nurse. She asks what happened first and what it will cost second."
        Wants = "Four hundred dollars, which is what the truck costs."
        CannotLeave = "A locked garage door with an engine running behind it." }
      { Id = "augustin"; Name = "Augustin Bell"
        Sentence = "I’m a stage magician who heard my own trunk answer me."
        Best = "Deception"; Capable = [ "Burglary"; "Athletics"; "Persuasion"; "Occult" ]; Working = None
        Carries = "A deck of cards with one card too many. He has stopped trying to find out which."
        GetsInto = "The stage door of any theater on the circuit."
        Helps = "His assistant, who builds the tricks and lets him take the bow."
        Owes = "His assistant again, for six weeks of wages."
        Trusts = "The scholar, who was in the front row that night and did not laugh."
        Wants = "One week’s booking at a theater with a balcony."
        CannotLeave = "A trick he can’t explain." }
      { Id = "edith"; Name = "Edith Sorrel"
        Sentence = "I’m a bindery hand who reads everything that comes in to be repaired."
        Best = "Scholarship (old languages)"; Capable = [ "Occult"; "Investigation"; "Stealth" ]
        Working = Some "Silent Flame, the note that puts out a single candle. A theater electrician taught it to her."
        Carries = "A bone folder worn to the shape of her thumb."
        GetsInto = "The bindery at night, and whatever is waiting on its shelves."
        Helps = "A librarian who sends her the odd books first."
        Owes = "An author in Uppsala who answered her letters. He wants a page copied that she isn’t supposed to have read."
        Trusts = "The magician. He admitted he was frightened."
        Wants = "Her own name on the title page of something."
        CannotLeave = "A book someone is about to burn." } ]

// Ready-made characters: read from the edition when it has them.
type ReadyMade =
    { Who: string
      Says: string
      GoodFor: string
      BestAt: string
      AlsoCapable: string list
      ForWarehouse: bool }

let private curly (text: string) =
    Text.RegularExpressions.Regex.Replace(text, "(^|[\\s(])\"", "$1“").Replace("\"", "”").Replace("'", "’")

let readReadyMade (path: string) : ReadyMade list =
    if not (File.Exists path) then []
    else
        let text (e: JsonElement) (name: string) = e.GetProperty(name).GetString() |> curly
        (JsonDocument.Parse(File.ReadAllText path).RootElement).GetProperty("characters").EnumerateArray()
        |> Seq.map (fun c ->
            { Who = text c "name"
              Says = text c "sentence"
              GoodFor = text c "good_if_you_like"
              BestAt = text (c.GetProperty "best") "skill"
              AlsoCapable = c.GetProperty("capable").EnumerateArray() |> Seq.map (fun s -> text s "skill") |> List.ofSeq
              ForWarehouse = c.GetProperty("warehouse").GetBoolean() })
        |> List.ofSeq

// Rendering ------------------------------------------------------------------

let private rows (className: string) (entries: Entry list) =
    entries
    |> List.map (fun e -> $"<div><dt>{enc e.Term}</dt><dd>{enc e.Detail}</dd></div>")
    |> String.concat "\n"
    |> sprintf "<dl class=\"%s\">\n%s\n</dl>" className

let table = rows "aevor-asks"

// A roomier list for the glossary: each term can be linked to.
let private termId (term: string) =
    Text.RegularExpressions.Regex.Replace(term.ToLowerInvariant(), "[^a-z0-9]+", "-").Trim('-')

let private capital (text: string) = if text = "" then text else string (Char.ToUpper text[0]) + text.Substring 1

let private slot (label: string) (text: string) = $"<div><dt>{enc label}</dt><dd>{enc text}</dd></div>"

let conceptMarkup (c: Concept) =
    let capable = (c.Capable @ (c.Working |> Option.map (fun _ -> "one practiced working") |> Option.toList)) |> String.concat ", "
    let lines =
        [ slot "Best at (+5)" c.Best
          slot "Capable (+2)" $"{capable}."
          match c.Working with
          | Some w -> slot "Working" w
          | None -> ()
          slot "Carries" c.Carries
          slot "Can get into" c.GetsInto
          slot "Helped by" c.Helps
          slot "Owes" c.Owes
          slot "Trusts" c.Trusts
          slot "Wants" c.Wants
          slot "Can’t walk past" c.CannotLeave ]
        |> String.concat "\n"
    $"""<article class="aevor-pitch" aria-labelledby="concept-{c.Id}">
<h3 id="concept-{c.Id}">{enc c.Name}</h3>
<p class="aevor-pitch__scene">“{enc c.Sentence}”</p>
<dl>
{lines}
</dl>
</article>"""

let conceptsMarkup =
    concepts |> List.map conceptMarkup |> String.concat "\n" |> sprintf "<div class=\"aevor-pitches\">\n%s\n</div>"

let private readyMarkup (r: ReadyMade) =
    let id = termId r.Who
    let capable = r.AlsoCapable |> String.concat ", "
    $"""<article class="aevor-pitch" aria-labelledby="ready-{id}">
<h4 id="ready-{id}">{enc r.Who}</h4>
<p class="aevor-pitch__scene">“{enc r.Says}”</p>
<dl>
{slot "Best at (+5)" r.BestAt}
{slot "Capable (+2)" (capable + ".")}
{slot "Good if you like" (capital r.GoodFor + ".")}
</dl>
</article>"""

let readyMadeMarkup (all: ReadyMade list) =
    let group heading note members =
        match members with
        | [] -> ""
        | _ ->
            let cards = members |> List.map readyMarkup |> String.concat "\n"
            $"""<h3>{enc heading}</h3>
<div class="forma-prose"><p>{enc note}</p></div>
<div class="aevor-pitches">
{cards}
</div>"""
    match all with
    | [] -> """<div class="forma-prose"><p>The ready-made characters are still being written. They will appear here when they are finished. Until then, borrow one of the five above.</p></div>"""
    | _ ->
        let first, others = all |> List.partition (fun r -> r.ForWarehouse)
        [ """<div class="forma-prose"><p>These people are ready to play. Each has a full page with a story, a possession, a friend and a debt, which the GM will hand you at the table. Here is enough to choose one. Change anything you like.</p></div>"""
          group "Six for the first adventure" "Between them they can do everything the first adventure asks for. You can play any of them in another story too." first
          group "More people to choose from" "Take one of these if they appeal to you more." others ]
        |> String.concat "\n"

let status = $"""<p class="aevor-dossier__caveat">These are the rules of {editionName}, dated December 28, 2026. The edition is being tested, and some of its numbers will change.</p>"""

// Cards ------------------------------------------------------------------------

type EditionCard =
    { Code: string
      Name: string
      CardDeck: Deck
      When: string option   // Agency only
      Everyone: string      // World: the bonus. Agency: the effect.
      Draw: string list     // World only
      GmOnly: string list } // never rendered; the verifier searches for them

let private json (path: string) = JsonDocument.Parse(File.ReadAllText path).RootElement

let readEditionCards (path: string) : EditionCard list =
    let root = json path
    let text (e: JsonElement) (name: string) = e.GetProperty(name).GetString()
    let world =
        root.GetProperty("world").EnumerateArray()
        |> Seq.map (fun c ->
            { Code = text c "id"; Name = text c "name"; CardDeck = World; When = None
              Everyone = text c "everyone"
              Draw = c.GetProperty("draw").EnumerateArray() |> Seq.map (fun d -> d.GetString()) |> List.ofSeq
              GmOnly = [ text c "notice"; text c "later" ] })
        |> List.ofSeq
    let agency =
        root.GetProperty("agency").EnumerateArray()
        |> Seq.map (fun c ->
            { Code = text c "id"; Name = text c "name"; CardDeck = Agency; When = Some(text c "when")
              Everyone = text c "text"; Draw = []; GmOnly = [] })
        |> List.ofSeq
    world @ agency

let readVerbs (path: string) : Entry list =
    (json path).GetProperty("verbs").EnumerateObject()
    |> Seq.map (fun p -> { Term = p.Name; Detail = $"{p.Value.GetString()}." })
    |> List.ofSeq

let private slug (name: string) = termId (name.Replace("’", ""))

// The same drawing the canonical prototype of that name carries, or none.
let artFor (definitions: Card list) (card: EditionCard) =
    definitions |> List.tryFind (fun d -> d.Title = card.Name && d.Deck = card.CardDeck) |> Option.map (fun d -> d.Art)

let private sentence (text: string) = if text.EndsWith "." then text else text + "."

let editionSpecimen (definitions: Card list) (card: EditionCard) =
    let deck = deckName card.CardDeck
    let id = slug card.Name
    let art =
        artFor definitions card
        |> Option.map (fun a -> $"""<div class="aevor-card__art" aria-hidden="true"><svg viewBox="0 0 190 160" focusable="false">{a}</svg></div>""" + "\n")
        |> Option.defaultValue ""
    let lines =
        match card.CardDeck, card.When with
        | World, _ -> [ ("Everyone", sentence card.Everyone); ("Draw", (String.concat " or " card.Draw) + ".") ]
        | Agency, Some moment -> [ (moment, card.Everyone) ]
        | Agency, None -> [ ("Effect", card.Everyone) ]
    let markup = lines |> List.map (fun (l, t) -> $"<div><dt>{enc l}</dt><dd>{enc t}</dd></div>") |> String.concat "\n"
    $"""<article class="aevor-card" data-aevor-deck="{deck.ToLowerInvariant()}" data-aevor-edition="pe1" aria-labelledby="card-{id}">
<div class="aevor-card__deck">{deck}</div>
{art}<div class="aevor-card__face">
<h3 class="aevor-card__title" id="card-{id}">{enc card.Name}</h3>
<dl class="aevor-card__lines">
{markup}
</dl>
</div>
<div class="aevor-card__mark">Aevor</div>
</article>"""

// Tokens -------------------------------------------------------------------------

let private sentenced (entries: Entry list) = entries |> List.map (fun e -> { e with Detail = capital e.Detail })

let private tokens (verbs: Entry list) (ready: ReadyMade list) =
    [ "{{pe1:status}}", status
      "{{pe1:targets}}", table targets
      "{{pe1:ratings}}", table ratings
      "{{pe1:weapons}}", table weapons
      "{{pe1:harms}}", table harms
      "{{pe1:improvements}}", table improvements
      "{{pe1:timings}}", table timings
      "{{pe1:skills}}", table (sentenced skills)
      "{{pe1:verbs}}", table (sentenced verbs)
      "{{pe1:concepts}}", conceptsMarkup
      "{{pe1:pregens}}", readyMadeMarkup ready ]

// {{pe1-card:W06}} renders one card; an unknown code fails the build.
let fillEdition (definitions: Card list) (cards: EditionCard list) (verbs: Entry list) (ready: ReadyMade list) (content: string) =
    let byCode = cards |> List.map (fun c -> c.Code, c) |> Map.ofList
    let withTables = tokens verbs ready |> List.fold (fun (text: string) (token, markup) -> text.Replace(token, markup)) content
    Text.RegularExpressions.Regex.Replace(withTables, @"\{\{pe1-card:([A-Z]\d\d)\}\}", fun m ->
        match byCode.TryFind m.Groups[1].Value with
        | Some card -> editionSpecimen definitions card
        | None -> failwithf "Unknown %s card: %s" editionName m.Groups[1].Value)
