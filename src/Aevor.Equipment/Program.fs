/// Command-line entry point: aevor-equipment <validate|build> [--root PATH] [--check]
module Aevor.Equipment.Program

open System
open System.IO
open Aevor.Equipment

let private registryDir root =
    Path.Combine(root, "research", "history", "equipment-1927", "registry")

let private loadText (path: string) = File.ReadAllText path

/// Loads the schema and every workstream file, or returns the parse failures.
let private load root =
    let dir = registryDir root
    let schema = Json.parse (loadText (Path.Combine(dir, "equipment.schema.json")))
    let recordsDir = Path.Combine(dir, "records")
    let files =
        if Directory.Exists recordsDir then
            Directory.GetFiles(recordsDir, "*.json") |> Array.sort |> Array.toList
        else
            []
    let parsed =
        files |> List.map (fun path -> Path.GetFileName path, Json.parse (loadText path))
    let failures =
        parsed
        |> List.choose (fun (name, r) ->
            match r with
            | Error e -> Some(sprintf "error E000 %s: invalid JSON: %s" name e)
            | Ok _ -> None)
    match schema with
    | Error e -> Error [ sprintf "error E000 equipment.schema.json: invalid JSON: %s" e ]
    | Ok _ when not failures.IsEmpty -> Error failures
    | Ok s ->
        Ok(s, parsed |> List.choose (fun (name, r) -> r |> Result.toOption |> Option.map (fun d -> { Registry.file = name; Registry.document = d })))

let private validate root =
    match load root with
    | Error messages ->
        messages |> List.iter (printfn "%s")
        false
    | Ok(schema, workstreams) ->
        let issues = Registry.validate schema workstreams
        issues |> List.iter (Registry.format >> printfn "%s")
        let errors = issues |> List.filter (fun i -> i.level = Registry.Error) |> List.length
        printfn "%d workstream files, %d errors, %d warnings" workstreams.Length errors (issues.Length - errors)
        errors = 0

let private emit check (path: string) (text: string) =
    if check then
        let current = if File.Exists path then File.ReadAllText path else ""
        if current = text then
            true
        else
            eprintfn "out of date: %s" path
            false
    else
        printfn "%s: %s" (if Json.writeIfChanged path text then "written" else "unchanged") path
        true

let private build root check =
    validate root
    && (match load root with
        | Error _ -> false
        | Ok(_, workstreams) ->
            Build.files workstreams
            |> List.map (fun (name, text) -> emit check (Path.Combine(registryDir root, name)) text)
            |> List.forall id)

let private option (name: string) (args: string list) =
    args |> List.pairwise |> List.tryFind (fst >> (=) name) |> Option.map snd

[<EntryPoint>]
let main argv =
    let args = List.ofArray argv
    let root = option "--root" args |> Option.defaultValue (Directory.GetCurrentDirectory())
    let check = args |> List.contains "--check"
    let ok =
        match args with
        | "validate" :: _ -> validate root
        | "build" :: _ -> build root check
        | _ ->
            eprintfn "usage: aevor-equipment <validate|build> [--root PATH] [--check]"
            false
    if ok then 0 else 1
