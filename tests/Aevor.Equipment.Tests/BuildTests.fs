module Aevor.Equipment.Tests.BuildTests

open Xunit
open Aevor.Equipment
open Aevor.Equipment.Tests.Fixtures

[<Fact>]
let ``build is deterministic`` () =
    let first = Build.files [ valid () ]
    let second = Build.files [ valid () ]
    Assert.Equal<(string * string) list>(first, second)

[<Fact>]
let ``build writes every consolidated file`` () =
    let names = Build.files [ valid () ] |> List.map fst |> Set.ofList
    [ "equipment.json"; "sources.json"; "price-observations.json"; "availability-observations.json"; "relationships.json"; "character-equipment-profiles.json"; "registry-summary.md" ]
    |> List.iter (fun n -> Assert.Contains(n, names))

[<Fact>]
let ``consolidated records carry their workstream and leave inputs unchanged`` () =
    let input = valid ()
    let before = input.document.ToJsonString()
    let equipment = Build.files [ input ] |> List.find (fst >> (=) "equipment.json") |> snd
    Assert.Contains("\"workstream\": \"clothing\"", equipment)
    Assert.Equal(before, input.document.ToJsonString())
