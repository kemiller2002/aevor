/// Command-line entry point: aevor-artwork <command> [--root PATH] [--check]
module Aevor.Artwork.Program

open System
open System.IO
open Aevor.Artwork

let private artPath root (name: string) = Path.Combine(root, "docs", "art", name)

/// Writes generated output, or in --check mode reports whether it would change.
let private emit check (path: string) (text: string) =
    if check then
        let current = if File.Exists path then File.ReadAllText path else ""
        if current = text then
            printfn "up to date: %s" path
            true
        else
            eprintfn "out of date: %s" path
            false
    else
        printfn "%s: %s" (if Json.writeIfChanged path text then "written" else "unchanged") path
        true

let inventory root check =
    let entries = Inventory.scan root
    printfn "inventoried %d image files" entries.Length
    Inventory.document entries |> Json.serialize |> emit check (artPath root "artwork-inventory.json")

let variants root check =
    let inv = Json.load (artPath root "artwork-inventory.json")
    let thumbnail path =
        Imaging.decodeRaster (File.ReadAllBytes(Path.Combine(root, path)))
        |> Result.toOption
        |> Option.map Imaging.similarityThumbnail
    let pairs = Variants.candidatesOf inv |> Variants.findPairs thumbnail
    printfn "found %d related pairs" pairs.Length
    Variants.document pairs |> Json.serialize |> emit check (artPath root "artwork-variants.json")

let validate root =
    let issues = Registry.load root |> Registry.validate
    issues |> List.iter (Registry.format >> printfn "%s")
    let errors = issues |> List.filter (fun i -> i.level = Registry.Error) |> List.length
    printfn "%d errors, %d warnings" errors (issues.Length - errors)
    errors = 0

let report root check =
    let qaPath = artPath root "qa-register.json"
    if not (File.Exists qaPath) then
        eprintfn "missing %s" qaPath
        false
    else
        let qa = Json.load qaPath
        [ emit check (artPath root "reconciliation/remediation-queue.md") (Reports.remediationQueue qa)
          emit check (artPath root "reconciliation/quality-assurance-register.md") (Reports.qaRegister qa) ]
        |> List.forall id

let usage () =
    eprintfn "usage: aevor-artwork (inventory|variants|validate|report|all) [--root PATH] [--check]"
    eprintfn "  inventory  scan the repository and write docs/art/artwork-inventory.json"
    eprintfn "  variants   detect duplicates/derivatives and write docs/art/artwork-variants.json"
    eprintfn "  validate   validate manifest, queue, approvals, QA register and inventory coverage"
    eprintfn "  report     render reconciliation markdown from docs/art/qa-register.json"
    eprintfn "  all        inventory, variants, report, then validate"
    eprintfn "  --check    do not write; exit non-zero when generated files are out of date"
    2

let private rootOf (args: string list) =
    let rec find =
        function
        | "--root" :: p :: _ -> Path.GetFullPath p
        | _ :: rest -> find rest
        | [] ->
            let rec up (d: DirectoryInfo) =
                if isNull d then Directory.GetCurrentDirectory()
                elif Directory.Exists(Path.Combine(d.FullName, "docs", "art")) then d.FullName
                else up d.Parent
            up (DirectoryInfo(Directory.GetCurrentDirectory()))
    find args

[<EntryPoint>]
let main argv =
    let args = List.ofArray argv
    let root = rootOf args
    let check = List.contains "--check" args
    let ok =
        match args with
        | "inventory" :: _ -> Some(inventory root check)
        | "variants" :: _ -> Some(variants root check)
        | "validate" :: _ -> Some(validate root)
        | "report" :: _ -> Some(report root check)
        | "all" :: _ ->
            [ (fun () -> inventory root check); (fun () -> variants root check); (fun () -> report root check); (fun () -> validate root) ]
            |> List.map (fun step -> step ())
            |> List.forall id
            |> Some
        | _ -> None
    match ok with
    | Some true -> 0
    | Some false -> 1
    | None -> usage ()
