/// Shared test data: the real schema and a minimal valid workstream that tests modify immutably.
module Aevor.Equipment.Tests.Fixtures

open System.IO
open System.Text.Json.Nodes
open Aevor.Equipment
open Aevor.Equipment.Registry

let private repositoryRoot =
    let rec up (dir: DirectoryInfo) =
        if File.Exists(Path.Combine(dir.FullName, "README.md")) && Directory.Exists(Path.Combine(dir.FullName, "research")) then dir.FullName
        else up dir.Parent
    up (DirectoryInfo(System.AppContext.BaseDirectory))

let schema =
    Path.Combine(repositoryRoot, "research", "history", "equipment-1927", "registry", "equipment.schema.json")
    |> File.ReadAllText
    |> Json.parse
    |> function Result.Ok s -> s | Result.Error e -> failwith e

let validJson = """
{ "schemaVersion": 1, "workstream": "clothing", "prefix": "CLO", "updated": "2026-12-04",
  "sources": [
    { "id": "SRC-CLO-001", "authorOrInstitution": "Berrien County Record", "title": "Advertisement", "publicationDate": "1927-09-08",
      "locator": "PDF p4", "url": "https://example.org/a.pdf", "archivalId": null, "geography": "Buchanan, Michigan", "accessed": "2026-12-04",
      "sourceType": "primary-advertisement", "accessLevel": "excerpt-read", "summary": "s", "reliability": "r", "limitations": "l", "conflicts": null },
    { "id": "SRC-CLO-002", "authorOrInstitution": "Search", "title": "Lead", "publicationDate": null, "url": "https://example.org/b",
      "accessed": "2026-12-04", "sourceType": "secondary-popular", "accessLevel": "search-result-only", "summary": "s", "reliability": "r", "limitations": "l" } ],
  "equipment": [
    { "id": "EQ-CLO-0001", "recordKind": "type", "registryClass": "historical", "temporalClass": "primary", "canonicalName": "Bib overalls",
      "category": "clothing", "subcategory": "workwear", "description": "d", "introduction": { "date": null, "note": null },
      "availability": { "classification": "common", "existedIn1927": "yes", "chicagoAvailability": "inferred", "basis": "b" },
      "confidence": "directly-documented", "citations": [ { "sourceId": "SRC-CLO-001", "locator": "p4", "supports": "price" } ],
      "unresolvedQuestions": [] },
    { "id": "EQ-CLO-0002", "recordKind": "type", "registryClass": "historical", "temporalClass": "primary", "canonicalName": "Work shirt",
      "category": "clothing", "subcategory": "workwear", "description": "d", "introduction": { "date": "1900", "circa": true, "note": null },
      "availability": { "classification": "unverified", "existedIn1927": "yes", "chicagoAvailability": "unknown", "basis": "b" },
      "confidence": "unverified", "citations": [], "unresolvedQuestions": [ "q" ] } ],
  "priceObservations": [
    { "id": "PR-CLO-0001", "equipmentId": "EQ-CLO-0001", "itemAsListed": "heavy overalls", "amount": 1.19, "currency": "USD", "unit": "each",
      "priceType": "retail", "date": "1927-09", "place": "Buchanan, Michigan", "seller": null, "observationType": "documented",
      "confidence": "directly-documented", "sourceId": "SRC-CLO-001", "locator": "p4", "notes": null } ],
  "availabilityObservations": [],
  "relationships": [
    { "id": "REL-CLO-0001", "from": "EQ-CLO-0001", "to": "EQ-CLO-0002", "type": "commonly-carried-with", "basis": "inferred",
      "confidence": "weakly-inferred", "sourceIds": [], "note": null } ],
  "characterProfiles": [] }
"""

let parse (text: string) =
    match Json.parse text with
    | Result.Ok n -> n
    | Result.Error e -> failwith e

let workstream (file: string) (document: JsonNode) = { file = file; document = document }

let valid () = workstream "clothing.json" (parse validJson)

/// Returns a copy of the workstream with the value at a slash-separated path replaced (or removed when None).
/// The input document is never mutated.
let private update (path: string) (value: JsonNode option) (ws: Workstream) =
    let copy = ws.document.DeepClone()
    let segments = path.Split '/' |> Array.toList
    let step (node: JsonNode) (segment: string) =
        match System.Int32.TryParse segment with
        | true, i -> node.AsArray().[i]
        | _ -> node.AsObject().[segment]
    let parent = segments |> List.take (segments.Length - 1) |> List.fold step copy
    let last = List.last segments
    match value, System.Int32.TryParse last with
    | Some v, (true, i) -> parent.AsArray().[i] <- v
    | Some v, _ -> parent.AsObject().[last] <- v
    | None, _ -> parent.AsObject().Remove last |> ignore
    { ws with document = copy }

let withValue (path: string) (value: JsonNode) ws = update path (Some value) ws
let withText (path: string) (text: string) ws = withValue path (JsonValue.Create text) ws
let without (path: string) ws = update path None ws

let codes (issues: Issue list) = issues |> List.map (fun i -> i.code) |> List.distinct |> List.sort

let errors (issues: Issue list) = issues |> List.filter (fun i -> i.level = Error)
