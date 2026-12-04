/// Interprets the subset of JSON Schema (draft 2020-12) used by registry/equipment.schema.json.
/// Supported keywords: $ref (local #/$defs only), type, enum, const, pattern, required, properties,
/// additionalProperties (false), items, oneOf, minLength, minimum. Unknown keywords are ignored.
module Aevor.Equipment.Schema

open System.Text.Json
open System.Text.Json.Nodes
open System.Text.RegularExpressions
open Aevor.Equipment.Json

type Violation = { path: string; message: string }

let private violation path message = { path = path; message = message }

let private typeName (node: JsonNode) =
    match kindOf node with
    | JsonValueKind.Null -> "null"
    | JsonValueKind.String -> "string"
    | JsonValueKind.Number ->
        let d = node.GetValue<decimal>()
        if d = System.Math.Truncate d then "integer" else "number"
    | JsonValueKind.True
    | JsonValueKind.False -> "boolean"
    | JsonValueKind.Array -> "array"
    | JsonValueKind.Object -> "object"
    | _ -> "undefined"

let private matchesType (expected: string) (node: JsonNode) =
    match expected, typeName node with
    | "number", "integer" -> true
    | e, actual -> e = actual

let private allowedTypes (schema: JsonNode) =
    match tryProp "type" schema with
    | Some t when kindOf t = JsonValueKind.String -> [ t.GetValue<string>() ]
    | Some(:? JsonArray as a) -> a |> Seq.map (fun n -> n.GetValue<string>()) |> Seq.toList
    | _ -> []

let private jsonEquals (a: JsonNode) (b: JsonNode) =
    match a, b with
    | null, null -> true
    | null, _
    | _, null -> false
    | _ -> JsonNode.DeepEquals(a, b)

let private resolve (root: JsonNode) (schema: JsonNode) =
    match tryString "$ref" schema with
    | Some reference when reference.StartsWith "#/$defs/" ->
        tryProp "$defs" root |> Option.bind (tryProp (reference.Substring 8)) |> Option.defaultValue schema
    | _ -> schema

/// Returns every violation of `schema` by `node`, with JSON-pointer-like paths.
let rec validate (root: JsonNode) (schema: JsonNode) (path: string) (node: JsonNode) : Violation list =
    let schema = resolve root schema
    let types = allowedTypes schema

    let typeViolations =
        if types.IsEmpty || types |> List.exists (fun t -> matchesType t node) then
            []
        else
            [ violation path (sprintf "expected %s, found %s" (String.concat " or " types) (typeName node)) ]

    if not typeViolations.IsEmpty then
        typeViolations
    else
        let enumViolations =
            match tryProp "enum" schema with
            | Some(:? JsonArray as options) when not (options |> Seq.exists (jsonEquals node)) ->
                let shown = options |> Seq.map (fun o -> if isNull o then "null" else o.ToJsonString()) |> String.concat ", "
                [ violation path (sprintf "value %s is not one of [%s]" (if isNull node then "null" else node.ToJsonString()) shown) ]
            | _ -> []

        let constViolations =
            match tryProp "const" schema with
            | Some expected when not (jsonEquals expected node) ->
                [ violation path (sprintf "must equal %s" (expected.ToJsonString())) ]
            | _ -> []

        let stringViolations =
            if kindOf node <> JsonValueKind.String then
                []
            else
                let value = node.GetValue<string>()
                let patternViolations =
                    match tryString "pattern" schema with
                    | Some pattern when not (Regex.IsMatch(value, pattern)) ->
                        [ violation path (sprintf "\"%s\" does not match %s" value pattern) ]
                    | _ -> []
                let lengthViolations =
                    match tryNumber "minLength" schema with
                    | Some n when decimal value.Length < n -> [ violation path (sprintf "shorter than %M characters" n) ]
                    | _ -> []
                patternViolations @ lengthViolations

        let numberViolations =
            match kindOf node, tryNumber "minimum" schema with
            | JsonValueKind.Number, Some minimum when node.GetValue<decimal>() < minimum ->
                [ violation path (sprintf "less than minimum %M" minimum) ]
            | _ -> []

        let objectViolations =
            if kindOf node <> JsonValueKind.Object then
                []
            else
                let declared = tryProp "properties" schema |> Option.map properties |> Option.defaultValue []
                let present = properties node |> List.map fst |> Set.ofList
                let missing =
                    strings "required" schema
                    |> List.filter (present.Contains >> not)
                    |> List.map (fun key -> violation path (sprintf "missing required property \"%s\"" key))
                let closed =
                    match tryProp "additionalProperties" schema with
                    | Some v when kindOf v = JsonValueKind.False -> true
                    | _ -> false
                let declaredNames = declared |> List.map fst |> Set.ofList
                let extra =
                    if closed then
                        present
                        |> Set.filter (declaredNames.Contains >> not)
                        |> Set.toList
                        |> List.map (fun key -> violation path (sprintf "unexpected property \"%s\"" key))
                    else
                        []
                let nested =
                    declared
                    |> List.collect (fun (key, subschema) ->
                        match tryProp key node with
                        | Some value -> validate root subschema (path + "/" + key) value
                        | None -> [])
                missing @ extra @ nested

        let arrayViolations =
            match node, tryProp "items" schema with
            | (:? JsonArray as values), Some itemSchema ->
                values |> Seq.toList |> List.mapi (fun i v -> validate root itemSchema (sprintf "%s/%d" path i) v) |> List.concat
            | _ -> []

        let oneOfViolations =
            match tryProp "oneOf" schema with
            | Some(:? JsonArray as alternatives) ->
                let matching =
                    alternatives |> Seq.filter (fun alternative -> validate root alternative path node |> List.isEmpty) |> Seq.length
                if matching = 1 then [] else [ violation path (sprintf "matches %d of the oneOf alternatives, expected exactly 1" matching) ]
            | _ -> []

        enumViolations
        @ constViolations
        @ stringViolations
        @ numberViolations
        @ objectViolations
        @ arrayViolations
        @ oneOfViolations
