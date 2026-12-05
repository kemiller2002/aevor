module Aevor.Equipment.Tests.SchemaTests

open Xunit
open Aevor.Equipment
open Aevor.Equipment.Tests.Fixtures

let private violations (ws: Registry.Workstream) = Schema.validate schema schema "" ws.document

[<Fact>]
let ``the fixture satisfies the schema`` () = Assert.Empty(violations (valid ()))

[<Fact>]
let ``fictional registry classes are rejected`` () =
    let ws = valid () |> withText "equipment/0/registryClass" "proposed-supernatural"
    Assert.Contains(violations ws, fun v -> v.path = "/equipment/0/registryClass")

[<Fact>]
let ``unknown properties are rejected`` () =
    let ws = valid () |> withText "equipment/0/damage" "2d6"
    Assert.Contains(violations ws, fun v -> v.message.Contains "unexpected property \"damage\"")

[<Fact>]
let ``confidence must use the program scale`` () =
    let ws = valid () |> withText "equipment/0/confidence" "high"
    Assert.Contains(violations ws, fun v -> v.path = "/equipment/0/confidence")

[<Fact>]
let ``identifiers must follow the pattern`` () =
    let ws = valid () |> withText "equipment/0/id" "EQ-CLO-1"
    Assert.Contains(violations ws, fun v -> v.path = "/equipment/0/id")

[<Fact>]
let ``missing required properties are reported`` () =
    let ws = valid () |> without "equipment/0/citations"
    Assert.Contains(violations ws, fun v -> v.message.Contains "\"citations\"")

[<Fact>]
let ``dates accept year month and day precision only`` () =
    let ws = valid () |> withText "priceObservations/0/date" "Sept 1927"
    Assert.Contains(violations ws, fun v -> v.path = "/priceObservations/0/date")
