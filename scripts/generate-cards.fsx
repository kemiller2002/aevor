open System
open System.IO
open System.Text.Json
open System.Text.RegularExpressions
open System.Security
open System.Xml.Linq

let root = Path.GetFullPath(Path.Combine(__SOURCE_DIRECTORY__, ".."))
let assets = Path.Combine(root, "assets", "cards")
let template = File.ReadAllText(Path.Combine(assets, "templates", "prototype.svg"))
use doc = JsonDocument.Parse(File.ReadAllText(Path.Combine(assets, "definitions", "prototypes.json")))
let args = fsi.CommandLineArgs |> Array.skip 1
let check = Array.contains "--check" args
let selected = args |> Array.filter ((<>) "--check")
let escape (s:string) = SecurityElement.Escape(s)
let wrap (s:string) =
    let lines = ResizeArray<string>()
    let mutable line = ""
    for word in s.Split(' ', StringSplitOptions.RemoveEmptyEntries) do
        if word.Length > 37 then failwith "Unbreakable card text"
        let next = if line = "" then word else line + " " + word
        if next.Length > 37 then
            lines.Add(line)
            line <- word
        else line <- next
    if line <> "" then lines.Add(line)
    lines
let ids = System.Collections.Generic.HashSet<string>()
let mutable count = 0
for card in doc.RootElement.EnumerateArray() do
    let get (key:string) = card.GetProperty(key).GetString()
    let id = get "id"
    if not (Regex.IsMatch(id, "^[a-z0-9-]+$")) || not (ids.Add(id)) then failwith ("Invalid or duplicate ID: " + id)
    let title = get "title"
    let deck = get "deck"
    let effects = get "effects"
    let art = get "art"
    if String.IsNullOrWhiteSpace(title) || String.IsNullOrWhiteSpace(effects) || String.IsNullOrWhiteSpace(get "rulesVersion") then failwith ("Missing data: " + id)
    if get "status" <> "prototype" then failwith "Prototype renderer only"
    let color = match deck with | "World" -> "#783B40" | "Agency" -> "#23494D" | _ -> failwith "Unknown deck"
    if selected.Length = 0 || Array.contains id selected then
        let mutable y = 270
        let body = System.Text.StringBuilder()
        for section in Regex.Split(effects, @" (?=(Reward|Resonance|Legacy):)") |> Array.filter (fun s -> s <> "Reward" && s <> "Resonance" && s <> "Legacy") do
            for line in wrap section do
                if y > 395 then failwith ("Text overflow: " + id)
                body.Append(sprintf "<text x=\"24\" y=\"%d\" font-size=\"10.5\">%s</text>" y (escape line)) |> ignore
                y <- y + 14
            y <- y + 6
        let replacements = ["TITLE", escape title; "DESCRIPTION", escape effects; "DECK_COLOR", color; "ART", art; "DECK", deck.ToUpperInvariant(); "TITLE_SIZE", (if title.Length > 20 then "16" else "19"); "BODY", body.ToString()]
        let svg = replacements |> List.fold (fun (s:string) (k,v) -> s.Replace("{{" + k + "}}",v)) template
        if svg.Contains("{{") then failwith "Unresolved template token"
        XDocument.Parse(svg) |> ignore
        let path = Path.Combine(assets, "generated", id + ".svg")
        if check then
            if not (File.Exists(path)) || File.ReadAllText(path) <> svg then failwith ("Stale output: " + id)
        else
            Directory.CreateDirectory(Path.GetDirectoryName(path)) |> ignore
            File.WriteAllText(path, svg)
        count <- count + 1
for id in selected do
    if not (ids.Contains(id)) then failwith ("Unknown card: " + id)
if count = 0 then failwith "No cards selected"
printfn "Processed %d prototype cards" count
