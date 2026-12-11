// VP02 S2 art slots (OD-WEB-010, 2026-12-11: direction approved for art
// integration). A slot renders an image only when the owner has assigned a
// manifest asset to it AND that asset is publication_approved (OD-WEB-006,
// ART-ORIG-009), its bytes are in the repository and it fits the slot budget.
// Anything else renders the labelled development fixture. Pure resolution;
// the only effect (copying approved bytes) is in `publish`.
// Layout, crop and focal point stay in CSS ([data-aevor-slot]); no styles here.
open System
open System.IO
open System.Text.Json

type SlotSpec =
    { Id: string
      FixtureLabel: string
      Asset: string option
      BudgetKiB: int
      Eager: bool }

type ApprovedAsset =
    { AssetId: string
      SourcePath: string   // relative to the repository root
      Width: int
      Height: int
      Bytes: int64 }

type Resolution =
    | Art of SlotSpec * ApprovedAsset
    | Fixture of SlotSpec * reason: string

// What an unfilled slot renders. The development specimen shows a labelled
// fixture; the visitable preview shows an original CSS-drawn scene
// (brand/scenes.css): a fixed set of empty decorative layers, no image file,
// no text and no label, so no placeholder or empty box reaches a visitor.
// Approved art always wins over both.
type Unfilled =
    | Labelled
    | Scene

// Decorative layers every scene receives; scenes.css draws each subject from
// them by slot id. Fixed and content-free, so markup never varies by subject.
let sceneLayers = [ "sky"; "far"; "near"; "detail"; "ground"; "light" ]

let private int (e: JsonElement) (name: string) =
    match e.TryGetProperty name with
    | true, v when v.ValueKind = JsonValueKind.Number -> Some(v.GetInt32())
    | _ -> None

let private str (e: JsonElement) (name: string) =
    match e.TryGetProperty name with
    | true, v when v.ValueKind = JsonValueKind.String -> Some(v.GetString())
    | _ -> None

let readSlots (path: string) =
    JsonDocument.Parse(File.ReadAllText path).RootElement.GetProperty("slots").EnumerateArray()
    |> Seq.map (fun s ->
        { Id = s.GetProperty("id").GetString()
          FixtureLabel = s.GetProperty("fixtureLabel").GetString()
          Asset = str s "asset"
          BudgetKiB = s.GetProperty("budgetKiB").GetInt32()
          Eager = str s "priority" = Some "high" })
    |> List.ofSeq

// Manifest entries keyed by id, as (status, repositoryPath, width, height);
// dimensions are optional in the manifest.
let readManifest (path: string) =
    JsonDocument.Parse(File.ReadAllText path).RootElement.GetProperty("assets").EnumerateArray()
    |> Seq.map (fun a ->
        a.GetProperty("id").GetString(),
        (str a "status", str a "repositoryPath", int a "width", int a "height"))
    |> Map.ofSeq

let resolve (repoRoot: string) manifest (slot: SlotSpec) =
    match slot.Asset with
    | None -> Fixture(slot, "no asset assigned")
    | Some id ->
        match Map.tryFind id manifest with
        | None -> Fixture(slot, $"{id} is not in the asset manifest")
        | Some(status, _, _, _) when status <> Some "publication_approved" ->
            Fixture(slot, $"""{id} is {defaultArg status "unknown"}, not publication_approved""")
        | Some(_, None, _, _) -> Fixture(slot, $"{id} has no repository bytes")
        | Some(_, Some _, None, _) | Some(_, Some _, _, None) ->
            Fixture(slot, $"{id} has no recorded dimensions (needed to reserve space)")
        | Some(_, Some rel, Some w, Some h) ->
            let full = Path.Combine(repoRoot, rel)
            match File.Exists full with
            | false -> Fixture(slot, $"{id} bytes missing at {rel}")
            | true ->
                let bytes = FileInfo(full).Length
                if bytes > int64 slot.BudgetKiB * 1024L then
                    Fixture(slot, $"{id} is {bytes / 1024L}KiB, over the {slot.BudgetKiB}KiB budget; register a reviewed derivative")
                else
                    Art(slot, { AssetId = id; SourcePath = rel; Width = w; Height = h; Bytes = bytes })

let publishedName (a: ApprovedAsset) = Path.GetFileName a.SourcePath

// Markup for a slot. Slot containers are decorative (aria-hidden), so images
// carry empty alternative text; informative art needs a visible text equivalent.
let markup unfilled (root: string) = function
    | Art(slot, a) ->
        let loading = if slot.Eager then "eager\" fetchpriority=\"high" else "lazy"
        $"""<img class="aevor-slot-image" data-aevor-slot="{slot.Id}" data-aevor-asset="{a.AssetId}" src="{root}assets/art/{publishedName a}" width="{a.Width}" height="{a.Height}" alt="" loading="{loading}" decoding="async">"""
    | Fixture(slot, _) ->
        match unfilled with
        | Labelled -> $"""<span class="aevor-fixture" data-aevor-fixture="{slot.Id}">{slot.FixtureLabel}</span>"""
        | Scene ->
            let layers = sceneLayers |> List.map (fun l -> $"""<span class="aevor-scene__{l}"></span>""") |> String.concat ""
            $"""<span class="aevor-scene" data-aevor-scene="{slot.Id}">{layers}</span>"""

let token (slot: SlotSpec) = "{{slot:" + slot.Id + "}}"

let fill unfilled root resolutions (content: string) =
    resolutions |> List.fold (fun (acc: string) r ->
        let slot = match r with Art(s, _) | Fixture(s, _) -> s
        acc.Replace(token slot, markup unfilled root r)) content

// Effect: copy approved bytes into the build.
let publish (repoRoot: string) (distDir: string) resolutions =
    resolutions |> List.iter (function
        | Art(_, a) ->
            let target = Path.Combine(distDir, "assets", "art", publishedName a)
            Directory.CreateDirectory(Path.GetDirectoryName target) |> ignore
            File.Copy(Path.Combine(repoRoot, a.SourcePath), target, true)
        | Fixture _ -> ())

let describe = function
    | Art(s, a) -> $"{s.Id}: {a.AssetId} ({a.Bytes / 1024L}KiB)"
    | Fixture(s, reason) -> $"{s.Id}: fixture ({reason})"
