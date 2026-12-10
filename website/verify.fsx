// Structural and governance checks on the generated site in dist/.
// Usage: dotnet fsi verify.fsx   (run from website/)
// Fails the build on: broken or non-relative links, missing landmarks, scripts
// in static pages, unresolved template tokens, duplicate titles/descriptions,
// missing noindex in a non-release build, and any image or media file that is
// not a publication-approved Aevor asset (ART-ORIG-009).
open System
open System.IO
open System.Security.Cryptography
open System.Text.Json
open System.Text.RegularExpressions

let root = Path.GetFullPath "dist"
let manifestPath = Path.GetFullPath "../docs/art/asset-manifest.json"
let sep = string Path.DirectorySeparatorChar

let buildInfo = JsonDocument.Parse(File.ReadAllText(Path.Combine(root, "build-info.json"))).RootElement
let siteBase = buildInfo.GetProperty("siteBase").GetString()
let isRelease = buildInfo.GetProperty("release").GetBoolean()

let pages =
    buildInfo.GetProperty("routes").EnumerateArray()
    |> Seq.map (fun r -> r.GetProperty("output").GetString())
    |> List.ofSeq

let count (pattern: string) html = Regex.Matches(html, pattern).Count
let firstGroup (pattern: string) html = Regex.Match(html, pattern).Groups[1].Value

let linkFailures relative (html: string) =
    let file = Path.Combine(root, relative)
    let isNotFoundPage = relative = "404.html"
    Regex.Matches(html, "(?:href|src)=\"([^\"]+)\"")
    |> Seq.map (fun m -> m.Groups[1].Value)
    |> Seq.filter (fun link -> not (link.StartsWith "#"))
    |> Seq.choose (fun link ->
        let local =
            if isNotFoundPage && link.StartsWith siteBase then Some(Path.Combine(root, link.Substring siteBase.Length))
            elif link.Contains "://" || link.StartsWith "/" || link.StartsWith "mailto:" then None
            else Some(Path.Combine(Path.GetDirectoryName file, link))
        match local with
        | None -> Some $"{relative}: non-relative link {link}"
        | Some path ->
            let target = Path.GetFullPath path
            let actual = if Directory.Exists target then Path.Combine(target, "index.html") else target
            if not (target.StartsWith(root + sep) || target = root) then Some $"{relative}: link escapes output {link}"
            elif not (File.Exists actual) then Some $"{relative}: missing target {link}"
            else None)
    |> List.ofSeq

let pageFailures relative =
    let html = File.ReadAllText(Path.Combine(root, relative))
    let route = buildInfo.GetProperty("routes").EnumerateArray() |> Seq.find (fun r -> r.GetProperty("output").GetString() = relative)
    let hasSection = route.GetProperty("section").ValueKind = JsonValueKind.String
    let hasFooter = route.GetProperty("footerLabel").ValueKind = JsonValueKind.String
    let primaryNav = firstGroup "(?s)<nav class=\"forma-site-nav\"[^>]*>(.*?)</nav>" html
    let footerNav = firstGroup "(?s)<nav class=\"forma-site-footer__nav\"[^>]*>(.*?)</nav>" html
    let expectedCurrent = if hasSection then 1 else 0
    let expectedFooter = if hasFooter then 1 else 0
    [ if count "<h1[ >]" html <> 1 then $"{relative}: expected one h1"
      if String.IsNullOrWhiteSpace primaryNav || String.IsNullOrWhiteSpace footerNav then $"{relative}: missing primary or footer navigation"
      if count "aria-current=\"(page|true)\"" primaryNav <> expectedCurrent then $"{relative}: expected {expectedCurrent} current primary navigation link(s)"
      if count "aria-current=\"page\"" footerNav <> expectedFooter then $"{relative}: expected {expectedFooter} current footer navigation link(s)"
      if not (html.Contains "href=\"#main-content\"" && html.Contains "id=\"main-content\"") then $"{relative}: missing skip link target"
      if not (html.Contains "<html lang=\"en\"") then $"{relative}: missing document language"
      if html.Contains "<script" then $"{relative}: static pages must not require script"
      if html.Contains "{{" then $"{relative}: unresolved template token"
      if not isRelease && not (html.Contains "name=\"robots\" content=\"noindex\"") then $"{relative}: preview build must be noindex"
      for m in Regex.Matches(html, "href=\\\"#([^\\\"#]+)\\\"") do
          let target = m.Groups[1].Value
          if not (Regex.IsMatch(html, "id=\\\"" + Regex.Escape(target) + "\\\"")) then
              yield $"{relative}: missing fragment target #{target}"
      yield! linkFailures relative html ]

let duplicateFailures label pattern =
    pages
    |> List.map (fun p -> p, File.ReadAllText(Path.Combine(root, p)) |> firstGroup pattern)
    |> List.groupBy snd
    |> List.filter (fun (_, group) -> group.Length > 1)
    |> List.map (fun (value, group) ->
        let where = group |> List.map fst |> String.concat ", "
        $"duplicate {label} '{value}' on {where}")

// ART-ORIG-009: rendered output may carry only publication_approved assets.
let mediaExtensions = set [ ".png"; ".jpg"; ".jpeg"; ".webp"; ".avif"; ".gif"; ".svg"; ".ico"; ".mp4"; ".webm"; ".glb"; ".gltf" ]

let approvedHashes =
    JsonDocument.Parse(File.ReadAllText manifestPath).RootElement.GetProperty("assets").EnumerateArray()
    |> Seq.filter (fun a -> match a.TryGetProperty "status" with | true, s -> s.GetString() = "publication_approved" | _ -> false)
    |> Seq.choose (fun a -> match a.TryGetProperty "sha256" with | true, h -> Some(h.GetString().ToLowerInvariant()) | _ -> None)
    |> Set.ofSeq

let sha256 (path: string) =
    use stream = File.OpenRead path
    SHA256.HashData(stream) |> Convert.ToHexString |> fun h -> h.ToLowerInvariant()

let artworkFailures =
    Directory.EnumerateFiles(root, "*", SearchOption.AllDirectories)
    |> Seq.filter (fun f -> mediaExtensions.Contains(Path.GetExtension(f).ToLowerInvariant()))
    |> Seq.filter (sha256 >> approvedHashes.Contains >> not)
    |> Seq.map (fun f -> $"unapproved visual asset in output: {Path.GetRelativePath(root, f)}")
    |> List.ofSeq

let referenceFailures =
    pages
    |> List.filter (fun p -> Regex.IsMatch(File.ReadAllText(Path.Combine(root, p)), "REF-0\\d\\d"))
    |> List.map (fun p -> $"{p}: mentions a prohibited reference image ID (ART-ORIG-003)")

let failures =
    [ yield! pages |> List.collect pageFailures
      if not (List.contains "404.html" pages) then "missing branded 404.html"
      yield! duplicateFailures "title" "<title>([^<]*)</title>"
      yield! duplicateFailures "description" "name=\"description\" content=\"([^\"]*)\""
      yield! artworkFailures
      yield! referenceFailures ]

match failures with
| [] ->
    printfn "Verified %d pages: links, landmarks, metadata, no-script structure and artwork gate (%d approved assets in manifest)." pages.Length approvedHashes.Count
| _ ->
    failures |> List.iter (eprintfn "FAIL %s")
    exit 1
