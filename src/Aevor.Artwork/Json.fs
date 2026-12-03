/// Deterministic JSON helpers. Output never contains timestamps so unchanged inputs give identical bytes.
module Aevor.Artwork.Json

open System.IO
open System.Text
open System.Text.Encodings.Web
open System.Text.Json
open System.Text.Json.Nodes

let options =
    JsonSerializerOptions(WriteIndented = true, Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping)

let str (s: string) : JsonNode = JsonValue.Create s
let num (n: int) : JsonNode = JsonValue.Create n
let long (n: int64) : JsonNode = JsonValue.Create n
let bool (b: bool) : JsonNode = JsonValue.Create b
let nil : JsonNode = null
let opt f = function Some v -> f v | None -> nil

let obj (fields: (string * JsonNode) list) : JsonNode =
    let o = JsonObject()
    fields |> List.iter (fun (k, v) -> o[k] <- v)
    o

let arr (items: JsonNode seq) : JsonNode =
    let a = JsonArray()
    items |> Seq.iter (fun i -> a.Add i)
    a

let serialize (node: JsonNode) = node.ToJsonString(options) + "\n"

/// Writes text only when it differs from the existing file. Returns true when the file changed.
let writeIfChanged (path: string) (text: string) =
    let current = if File.Exists path then Some(File.ReadAllText path) else None
    if current = Some text then
        false
    else
        Directory.CreateDirectory(Path.GetDirectoryName(path: string)) |> ignore
        File.WriteAllText(path, text, UTF8Encoding(false))
        true

let load (path: string) = JsonNode.Parse(File.ReadAllText path)

let tryString (node: JsonNode) (key: string) =
    match node with
    | :? JsonObject as o when o.ContainsKey key && not (isNull o[key]) ->
        match o[key].GetValueKind() with
        | JsonValueKind.String -> Some(o[key].GetValue<string>())
        | _ -> None
    | _ -> None

let tryInt (node: JsonNode) (key: string) =
    match node with
    | :? JsonObject as o when o.ContainsKey key && not (isNull o[key]) && o[key].GetValueKind() = JsonValueKind.Number ->
        Some(o[key].GetValue<int>())
    | _ -> None

let tryBool (node: JsonNode) (key: string) =
    match node with
    | :? JsonObject as o when o.ContainsKey key && not (isNull o[key]) ->
        match o[key].GetValueKind() with
        | JsonValueKind.True -> Some true
        | JsonValueKind.False -> Some false
        | _ -> None
    | _ -> None

let items (node: JsonNode) (key: string) : JsonNode list =
    match node with
    | :? JsonObject as o when o.ContainsKey key && (o[key] :? JsonArray) -> o[key].AsArray() |> Seq.toList
    | _ -> []

let strings (node: JsonNode) (key: string) =
    items node key
    |> List.choose (fun n -> if isNull n || n.GetValueKind() <> JsonValueKind.String then None else Some(n.GetValue<string>()))
