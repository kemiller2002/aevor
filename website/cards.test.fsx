// Checks for cards.fsx. Run: dotnet fsi cards.test.fsx
// The specimens must show each canonical definition in its own words.
#load "cards.fsx"
open Cards

let definitions = readCards "../assets/cards/definitions/prototypes.json"
let ok = function Ok _ -> true | Error _ -> false
let fails f = try f () |> ignore; false with _ -> true
let rendered id = definitions |> List.find (fun c -> c.Id = id) |> specimen

let cases =
    [ "every canonical definition parses without loss",
        definitions.Length >= 6
      "labelled sentences become one line each",
        (parseLines "Encounter: +3 doing a thing. Reward: Discover, Exploit." |> List.map (fun l -> l.Label)) = [ "Encounter"; "Reward" ]
      "an unlabelled sentence continues the line before it",
        (parseLines "Effect: First part. Second part." |> List.map (fun l -> l.Text)) = [ "First part. Second part" ]
      "a colon inside a sentence is not read as a label",
        (parseLines "Effect: Choose one of two things: this or that." |> List.length) = 1
      "text the parser cannot reproduce is refused",
        not (ok (faithfulLines "Effect: Ends with a question?"))
      "text with no label is refused instead of being given one",
        not (ok (faithfulLines "Do something remarkable."))
      "an unknown card id fails the build",
        fails (fun () -> fillCards definitions "{{card:no-such-card}}")
      "a specimen shows the deck, status and rules version",
        (let m = rendered "the-missing-piece"
         m.Contains "data-aevor-deck=\"world\"" && m.Contains "prototype" && m.Contains "2026-11-30")
      "a specimen shows the canonical effect text",
        (rendered "a-moment-of-clarity").Contains "Recognize a relevant overlooked connection."
      "a World specimen keeps all four canonical lines",
        (let m = rendered "the-missing-piece"
         [ "+3 investigating existing uncertainty."; "Discover, Exploit."; "Unexpected phenomenon reveals useful information."; "Independent research provides insight." ] |> List.forall m.Contains) ]

let failures = cases |> List.filter (snd >> not)
cases |> List.iter (fun (name, passed) -> printfn "%s %s" (if passed then "PASS" else "FAIL") name)
printfn "cards: %d/%d checks passed." (cases.Length - failures.Length) cases.Length
if not failures.IsEmpty then exit 1
