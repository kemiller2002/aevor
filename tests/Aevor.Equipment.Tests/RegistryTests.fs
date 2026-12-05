module Aevor.Equipment.Tests.RegistryTests

open Xunit
open Aevor.Equipment
open Aevor.Equipment.Tests.Fixtures

let private run ws = Registry.validate schema ws

[<Fact>]
let ``the fixture has no errors`` () = Assert.Empty(errors (run [ valid () ]))

[<Fact>]
let ``file name must match workstream`` () =
    let ws = { valid () with file = "clothes.json" }
    Assert.Contains("E002", codes (run [ ws ]))

[<Fact>]
let ``prefix must match taxonomy`` () =
    let ws = valid () |> withText "prefix" "CLT"
    Assert.Contains("E002", codes (run [ ws ]))

[<Fact>]
let ``identifiers must use the file's prefix`` () =
    let ws =
        valid ()
        |> withText "equipment/1/id" "EQ-ARM-0001"
        |> withText "relationships/0/to" "EQ-ARM-0001"
    Assert.Contains("E003", codes (run [ ws ]))

[<Fact>]
let ``duplicate identifiers across files are errors`` () =
    let other =
        valid ()
        |> withText "workstream" "firearms"
        |> withText "prefix" "ARM"
    let issues = run [ valid (); { other with file = "firearms.json" } ]
    Assert.Contains("E004", codes issues)

[<Fact>]
let ``unknown citation sources are errors`` () =
    let ws = valid () |> withText "equipment/0/citations/0/sourceId" "SRC-CLO-099"
    Assert.Contains("E005", codes (run [ ws ]))

[<Fact>]
let ``prices must reference registered equipment`` () =
    let ws = valid () |> withText "priceObservations/0/equipmentId" "EQ-CLO-0099"
    Assert.Contains("E006", codes (run [ ws ]))

[<Fact>]
let ``relationships need a known target`` () =
    let ws = valid () |> withText "relationships/0/to" "EQ-CLO-0099"
    Assert.Contains("E007", codes (run [ ws ]))

[<Fact>]
let ``relationships without any target are errors`` () =
    let ws = valid () |> withValue "relationships/0/to" null
    Assert.Contains("E007", codes (run [ ws ]))

[<Fact>]
let ``primary records cannot be introduced after 1927`` () =
    let ws = valid () |> withText "equipment/1/introduction/date" "1931"
    Assert.Contains("E009", codes (run [ ws ]))

[<Fact>]
let ``comparative records must be anachronistic`` () =
    let ws =
        valid ()
        |> withText "equipment/1/temporalClass" "comparative"
        |> withText "equipment/1/introduction/date" "1938"
        |> withText "equipment/1/availability/existedIn1927" "no"
    Assert.Contains("E010", codes (run [ ws ]))

[<Fact>]
let ``strong confidence needs a source that was read`` () =
    let ws = valid () |> withText "equipment/0/citations/0/sourceId" "SRC-CLO-002"
    Assert.Contains("E011", codes (run [ ws ]))

[<Fact>]
let ``corroboration needs two sources that were read`` () =
    let ws = valid () |> withText "equipment/0/confidence" "independently-corroborated"
    Assert.Contains("E011", codes (run [ ws ]))

[<Fact>]
let ``classified availability needs citations`` () =
    let ws = valid () |> withText "equipment/1/availability/classification" "common"
    Assert.Contains("E012", codes (run [ ws ]))

[<Fact>]
let ``documented prices need a source that was read`` () =
    let ws = valid () |> withText "priceObservations/0/sourceId" "SRC-CLO-002"
    Assert.Contains("E013", codes (run [ ws ]))

[<Fact>]
let ``inferred prices must explain their derivation`` () =
    let ws =
        valid ()
        |> withText "priceObservations/0/observationType" "inferred"
        |> withText "priceObservations/0/confidence" "strongly-inferred"
    Assert.Contains("E013", codes (run [ ws ]))

[<Fact>]
let ``game design notes without a proposal label warn`` () =
    let ws = valid () |> withText "equipment/0/gameDesignNotes" "Gives +1 to stealth"
    Assert.Contains("W004", codes (run [ ws ]))

[<Fact>]
let ``merged records must point at a live record`` () =
    let ws = valid () |> withText "equipment/1/mergedInto" "EQ-CLO-0099"
    Assert.Contains("E014", codes (run [ ws ]))

[<Fact>]
let ``references to merged records warn`` () =
    let ws = valid () |> withText "equipment/1/mergedInto" "EQ-CLO-0001" |> withText "relationships/0/to" "EQ-CLO-0002" |> withText "relationships/0/from" "EQ-CLO-0001"
    Assert.Contains("W014", codes (run [ ws ]))

[<Fact>]
let ``repeated relationships warn`` () =
    let link id = sprintf """{ "id": "%s", "from": "EQ-CLO-0001", "to": "EQ-CLO-0002", "type": "commonly-carried-with", "basis": "inferred", "confidence": "weakly-inferred", "sourceIds": [], "note": null }""" id
    let ws = valid () |> withValue "relationships" (parse (sprintf "[%s, %s]" (link "REL-CLO-0001") (link "REL-CLO-0002")))
    Assert.Contains("W015", codes (run [ ws ]))
    Assert.DoesNotContain("W015", codes (run [ valid () ]))

[<Fact>]
let ``practical access accepts only the documented values`` () =
    let observation access =
        sprintf """[{ "id": "AV-CLO-0001", "equipmentId": "EQ-CLO-0001", "region": "Chicago", "date": "1927", "classification": "common",
                     "practicalAccess": "%s", "basis": "b", "confidence": "directly-documented", "sourceIds": ["SRC-CLO-001"] }]""" access
    let withAccess access = valid () |> withValue "availabilityObservations" (parse (observation access))
    Assert.Empty(errors (run [ withAccess "denied-in-practice" ]))
    Assert.Contains("E001", codes (run [ withAccess "refused" ]))

[<Fact>]
let ``wage is an accepted price type`` () =
    let withType kind = valid () |> withText "priceObservations/0/priceType" kind
    Assert.Empty(errors (run [ withType "wage" ]))
    Assert.Contains("E001", codes (run [ withType "salary-band" ]))
