/// Deterministic JSON helpers. Output never contains timestamps, so unchanged inputs give identical bytes.
module Aevor.Equipment.Json

open System.IO
open System.Text
open System.Text.Encodings.Web
open System.Text.Json
open System.Text.Json.Nodes

let options =
    JsonSerializerOptions(WriteIndented = true, Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping)

let serialize (node: JsonNode) = node.ToJsonString(options) + "\n"

let parse (text: string) : Result<JsonNode, string> =
    try
        match JsonNode.Parse text with
        | null -> Error "document is null"
        | node -> Ok node
    with ex ->
        Error ex.Message

let kindOf (node: JsonNode) =
    if isNull node then JsonValueKind.Null else node.GetValueKind()

let tryProp (key: string) (node: JsonNode) : JsonNode option =
    match node with
    | :? JsonObject as o ->
        match o.TryGetPropertyValue key with
        | true, v -> Some v
        | _ -> None
    | _ -> None

let tryString key node =
    tryProp key node
    |> Option.filter (fun v -> kindOf v = JsonValueKind.String)
    |> Option.map (fun v -> v.GetValue<string>())

let tryNumber key node =
    tryProp key node
    |> Option.filter (fun v -> kindOf v = JsonValueKind.Number)
    |> Option.map (fun v -> v.GetValue<decimal>())

let items key node : JsonNode list =
    match tryProp key node with
    | Some(:? JsonArray as a) -> a |> Seq.toList
    | _ -> []

let strings key node =
    items key node
    |> List.choose (fun n -> if kindOf n = JsonValueKind.String then Some(n.GetValue<string>()) else None)

let properties (node: JsonNode) : (string * JsonNode) list =
    match node with
    | :? JsonObject as o -> o |> Seq.map (fun kv -> kv.Key, kv.Value) |> Seq.toList
    | _ -> []

let obj (fields: (string * JsonNode) list) : JsonNode =
    let o = JsonObject()
    fields |> List.iter (fun (k, v) -> o[k] <- v)
    o

let arr (values: JsonNode seq) : JsonNode =
    let a = JsonArray()
    values |> Seq.iter a.Add
    a

let str (s: string) : JsonNode = JsonValue.Create s
let num (n: int) : JsonNode = JsonValue.Create n

/// A detached copy with one extra leading property; the input node is not modified.
let withLeading (key: string) (value: JsonNode) (node: JsonNode) : JsonNode =
    obj ((key, value.DeepClone()) :: (properties node |> List.filter (fst >> (<>) key) |> List.map (fun (k, v) -> k, (if isNull v then null else v.DeepClone()))))

/// Writes text only when it differs from the existing file. Returns true when the file changed.
let writeIfChanged (path: string) (text: string) =
    let current = if File.Exists path then Some(File.ReadAllText path) else None
    if current = Some text then
        false
    else
        Directory.CreateDirectory(Path.GetDirectoryName(path: string)) |> ignore
        File.WriteAllText(path, text, UTF8Encoding(false))
        true
