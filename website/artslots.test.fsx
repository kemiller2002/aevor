// Checks for artslots.fsx resolution. Run: dotnet fsi artslots.test.fsx
// Uses a synthetic manifest so no real asset's approval state is implied.
#load "artslots.fsx"
open System.IO
open Artslots

let repo = ".."
// Stand-in bytes: the resolver checks existence and size only.
let small = "artwork/vector/AEV-ART-INC-0089-VR04.svg"
let large = "artwork/originals/VP-REF-001.png"

let manifest =
    Map.ofList
        [ "APPROVED", (Some "publication_approved", Some small, Some 1536, Some 1024)
          "CANDIDATE", (Some "candidate", Some small, Some 1536, Some 1024)
          "HUGE", (Some "publication_approved", Some large, Some 1536, Some 1024)
          "NODIMS", (Some "publication_approved", Some small, None, None)
          "NOBYTES", (Some "publication_approved", None, Some 10, Some 10) ]

let slot asset eager =
    { Id = "VP-A01"; FixtureLabel = "Fixture label"; Asset = asset; BudgetKiB = 500; Eager = eager; NarrowAsset = None; NarrowBudgetKiB = 300 }
let withNarrow narrow s = { s with NarrowAsset = Some narrow }

let isFixture = function Fixture _ -> true | Art _ -> false
let cases =
    [ "unassigned is a fixture", isFixture (resolve repo manifest (slot None true))
      "unknown id is a fixture", isFixture (resolve repo manifest (slot (Some "MISSING") true))
      "unapproved is a fixture", isFixture (resolve repo manifest (slot (Some "CANDIDATE") true))
      "over budget is a fixture", isFixture (resolve repo manifest (slot (Some "HUGE") true))
      "no dimensions is a fixture", isFixture (resolve repo manifest (slot (Some "NODIMS") true))
      "no bytes is a fixture", isFixture (resolve repo manifest (slot (Some "NOBYTES") true))
      "approved within budget is art", not (isFixture (resolve repo manifest (slot (Some "APPROVED") true)))
      "fixture markup keeps the label",
        (markup Labelled "./" (resolve repo manifest (slot None true))).Contains "data-aevor-fixture=\"VP-A01\">Fixture label<"
      "art markup reserves space and is decorative",
        (let m = markup Labelled "./" (resolve repo manifest (slot (Some "APPROVED") true))
         m.Contains "width=\"1536\"" && m.Contains "height=\"1024\"" && m.Contains "alt=\"\"" && m.Contains "fetchpriority=\"high\"")
      "lazy slots are lazy",
        (markup Labelled "./" (resolve repo manifest (slot (Some "APPROVED") false))).Contains "loading=\"lazy\""
      "preview scene has no label, text or image",
        (let m = markup Scene "./" (resolve repo manifest (slot None true))
         m.StartsWith "<span class=\"aevor-drawn\" data-aevor-scene=\"VP-A01\">" && not (m.Contains "Fixture") && not (m.Contains "<img") && not (m.Contains "fixture"))
      "approved art wins over a preview scene",
        (let m = markup Scene "./" (resolve repo manifest (slot (Some "APPROVED") true))
         m.Contains "<img" && not (m.Contains "aevor-drawn"))
      "unapproved narrow crop keeps the whole slot unfilled",
        isFixture (resolve repo manifest (slot (Some "APPROVED") true |> withNarrow "CANDIDATE"))
      "over-budget narrow crop keeps the whole slot unfilled",
        isFixture (resolve repo manifest (slot (Some "APPROVED") true |> withNarrow "HUGE"))
      "narrow crop without wide art stays unfilled",
        isFixture (resolve repo manifest (slot None true |> withNarrow "APPROVED"))
      "approved narrow crop renders one picture with a phone source",
        (let m = markup Scene "./" (resolve repo manifest (slot (Some "APPROVED") true |> withNarrow "APPROVED"))
         m.StartsWith "<picture" && m.Contains $"<source media=\"{narrowMedia}\"" && m.Contains "<img" && m.EndsWith "</picture>")
      "no narrow crop renders a plain image",
        (markup Scene "./" (resolve repo manifest (slot (Some "APPROVED") true))).StartsWith "<img"
      "tokens are replaced",
        (fill Labelled "./" [ resolve repo manifest (slot None true) ] "a{{slot:VP-A01}}b") = "a<span class=\"aevor-fixture\" data-aevor-fixture=\"VP-A01\">Fixture label</span>b" ]

let failures = cases |> List.filter (snd >> not)
cases |> List.iter (fun (name, ok) -> printfn "%s %s" (if ok then "PASS" else "FAIL") name)
printfn "artslots: %d/%d checks passed." (cases.Length - failures.Length) cases.Length
if not failures.IsEmpty then exit 1
