// Checks for pe1.fsx. Run: dotnet fsi pe1.test.fsx (from website/)
// The site repeats Playtest Edition 1's numbers in tables, cards and worked
// examples. Each must still agree with the edition's own files.
#load "pe1.fsx"
open System
open System.IO
open System.Text.RegularExpressions
open Cards
open Pe1

let plain (text: string) =
    Regex.Replace(text, @"\]\([^)]*\)|\[|\*\*|\*", "").Replace("'", "’").Replace("recognise", "recognize").Replace("practise", "practice")
let read name = File.ReadAllText $"{editionDir}/{name}" |> plain
let rules = read "rules/rules.md"
let creation = read "characters/create-a-character.md"

let definitions = readCards "../assets/cards/definitions/prototypes.json"
let cards = readEditionCards $"{editionDir}/cards/cards.json"
let verbs = readVerbs $"{editionDir}/cards/cards.json"
let ready = readReadyMade $"{editionDir}/characters/pregens.json"
let byCode code = cards |> List.find (fun c -> c.Code = code)
let fails f = try f () |> ignore; false with _ -> true

// Every term of a table and every sentence of its detail is in the source.
let agrees (source: string) (entries: Entry list) =
    entries
    |> List.collect (fun e -> e.Term :: (e.Detail.Split(". ") |> Array.toList |> List.map (fun p -> p.TrimEnd '.')))
    |> List.filter (fun part -> not (source.Contains(part, StringComparison.OrdinalIgnoreCase)))
let expectNone parts = parts |> List.iter (printfn "  not in the edition: %s"); List.isEmpty parts

// A legal starting character: one +5 and four different +2 choices, one of
// which may be a practiced working. Skills come from the edition's list.
let known (skill: string) = skills |> List.exists (fun s -> skill = s.Term || skill.StartsWith(s.Term + " ("))
let legal (c: Concept) =
    let choices = c.Capable @ Option.toList c.Working
    choices.Length = 4 && (c.Best :: choices |> List.distinct).Length = 5 && List.forall known (c.Best :: c.Capable)

// Worked sums on the pages: "9 + 2 + 10 = 21." must add up.
let sums =
    Directory.EnumerateFiles("pages", "content.html", SearchOption.AllDirectories)
    |> Seq.collect (fun file ->
        Regex.Matches(File.ReadAllText file, @"(\d+(?: \+ \d+)+) = (\d+)")
        |> Seq.map (fun m -> file, m.Value, m.Groups[1].Value.Split(" + ") |> Array.sumBy int, int m.Groups[2].Value))
    |> List.ofSeq

let cases =
    [ "targets agree with the rules", (fun () -> agrees rules targets |> expectNone)
      "ratings agree with the rules", (fun () -> agrees rules ratings |> expectNone)
      "weapons agree with the rules", (fun () -> agrees rules weapons |> expectNone)
      "harm agrees with the rules", (fun () -> agrees rules harms |> expectNone)
      "card timings agree with the rules", (fun () -> agrees rules timings |> expectNone)
      "every Agency card uses one of those timings", (fun () ->
        cards |> List.choose (fun c -> c.When) |> List.forall (fun w -> timings |> List.exists (fun t -> t.Term = w)))
      "improvement prices agree with the rules", (fun () -> agrees rules improvements |> expectNone)
      "the skill list agrees with character creation", (fun () -> skills.Length = 17 && (agrees creation skills |> expectNone))
      "the result kinds agree with the rules", (fun () -> 
        // The cards may say more than the rules do. They may not say something else.
        let stated (v: Entry) = Regex.Match(rules, $@"{v.Term}, ([^;.]+)[;.]").Groups[1].Value
        verbs.Length = 10 && verbs |> List.forall (fun v -> stated v <> "" && v.Detail.StartsWith(stated v)))
      "both decks are complete", (fun () ->
        (cards |> List.filter (fun c -> c.CardDeck = World)).Length = 24 && (cards |> List.filter (fun c -> c.CardDeck = Agency)).Length = 36)
      "example characters follow the creation steps", (fun () -> concepts |> List.forall legal)
      "ready-made characters have four +2 choices", (fun () -> ready |> List.forall (fun r -> r.AlsoCapable.Length = 4))
      "a World card shows its first two lines and never the GM’s", (fun () ->
        let c = byCode "W06"
        let html = editionSpecimen definitions c
        html.Contains "+3 to finding out something you don’t know." && html.Contains "Discover or Exploit." && not (c.GmOnly |> List.exists html.Contains))
      "an Agency card shows when to play it and its own text", (fun () ->
        let html = editionSpecimen definitions (byCode "A25")
        html.Contains "<dt>Any time</dt>" && html.Contains (byCode "A25").Everyone)
      "a card keeps its canonical drawing", (fun () -> (artFor definitions (byCode "W06")).IsSome)
      "a missing roster says so", (fun () -> (readyMadeMarkup []).Contains "still being written")
      "an unknown card code fails the build", (fun () -> fails (fun () -> fillEdition definitions cards verbs ready "{{pe1-card:W99}}"))
      "worked sums on the pages add up", (fun () ->
        sums |> List.filter (fun (_, _, actual, stated) -> actual <> stated) |> List.iter (printfn "  %A")
        sums.Length >= 12 && sums |> List.forall (fun (_, _, actual, stated) -> actual = stated)) ]

let results = cases |> List.map (fun (name, check) -> name, check ())
results |> List.iter (fun (name, passed) -> printfn "%s %s" (if passed then "PASS" else "FAIL") name)
let failures = results |> List.filter (snd >> not)
printfn "edition: %d/%d checks passed (%d worked sums)." (results.Length - failures.Length) results.Length sums.Length
if not failures.IsEmpty then exit 1
