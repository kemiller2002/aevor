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

/// Writes bytes only when they differ, so repeated runs leave files untouched.
let private emitBytes check (path: string) (bytes: byte[]) =
    let same = File.Exists path && File.ReadAllBytes path = bytes
    if check then
        (if same then printfn "up to date: %s" path else eprintfn "out of date: %s" path)
        same
    else
        if not same then
            Directory.CreateDirectory(Path.GetDirectoryName path) |> ignore
            File.WriteAllBytes(path, bytes)
        printfn "%s: %s" (if same then "unchanged" else "written") path
        true

let cardBacks root check =
    CardBacks.designs
    |> List.map (fun d ->
        let path = Path.Combine(root, "artwork", "vector", d.id + ".svg")
        emit check path (CardBacks.toSvg d))
    |> List.forall id

let logos root check =
    Logo.variants
    |> List.map (fun v -> emit check (Path.Combine(root, "artwork", "vector", v.id + ".svg")) (Logo.toSvg v))
    |> List.forall id

let private option (name: string) (args: string list) =
    args |> List.pairwise |> List.tryFind (fst >> (=) name) |> Option.map snd

/// despeckle <input> <output>: non-generative impulse-noise removal into a NEW lossless file.
let despeckle root check (args: string list) =
    match args with
    | _ :: input :: output :: rest when not (input.StartsWith "--") && not (output.StartsWith "--") ->
        let full (p: string) = if Path.IsPathRooted p then p else Path.Combine(root, p)
        let inputPath, outputPath = full input, full output
        if Path.GetFullPath inputPath = Path.GetFullPath outputPath then
            eprintfn "refusing to overwrite the input image"
            false
        else
            let settings =
                { Retouch.defaultDespeckle with
                    window = option "--window" rest |> Option.map int |> Option.defaultValue Retouch.defaultDespeckle.window
                    threshold = option "--threshold" rest |> Option.map float |> Option.defaultValue Retouch.defaultDespeckle.threshold }
            match File.ReadAllBytes inputPath |> Imaging.decodeRaster with
            | Error e ->
                eprintfn "cannot decode %s: %s" input e
                false
            | Ok raster ->
                let result = Retouch.despeckle settings raster
                let png = Retouch.encodePng result.raster
                printfn "parent sha256 %s" (Hashing.sha256 (File.ReadAllBytes inputPath))
                printfn "replaced %d of %d pixels (window %d, threshold %g)" result.replacedPixels result.totalPixels settings.window settings.threshold
                let ok = emitBytes check outputPath png
                printfn "output sha256 %s" (Hashing.sha256 png)
                ok
    | _ ->
        eprintfn "usage: aevor-artwork despeckle <input> <output.png> [--window 5] [--threshold 18]"
        false

let usage () =
    eprintfn "usage: aevor-artwork (inventory|variants|validate|report|cardbacks|logo|despeckle|all) [--root PATH] [--check]"
    eprintfn "  inventory  scan the repository and write docs/art/artwork-inventory.json"
    eprintfn "  variants   detect duplicates/derivatives and write docs/art/artwork-variants.json"
    eprintfn "  validate   validate manifest, queue, approvals, QA register and inventory coverage"
    eprintfn "  report     render reconciliation markdown from docs/art/qa-register.json"
    eprintfn "  cardbacks  write vector card-back reconstructions to artwork/vector/"
    eprintfn "  logo       write vector logo reconstructions (direction D) to artwork/vector/"
    eprintfn "  despeckle  <input> <output.png> non-generative speckle removal into a new file"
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
        | "cardbacks" :: _ -> Some(cardBacks root check)
        | "logo" :: _ -> Some(logos root check)
        | "despeckle" :: _ -> Some(despeckle root check (args |> List.filter (fun a -> a <> "--check")))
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
