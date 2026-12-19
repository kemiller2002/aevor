// Structural and governance checks on the generated site in dist/.
// Usage: dotnet fsi verify.fsx [buildDir]   (run from website/; default dist)
// Fails the build on: broken or non-relative links, missing landmarks, any
// script other than the pinned Forma theme bootstrap, a theme control not
// shipped hidden, unresolved template tokens, duplicate titles/descriptions,
// missing noindex in a non-release build, and any image or media file that is
// not a publication-approved Aevor asset (ART-ORIG-009), and any download or
// internal trial material (WEB-ENG-09).
open System
open System.IO
open System.Security.Cryptography
open System.Text.Json
open System.Text.RegularExpressions

let root =
    match fsi.CommandLineArgs with
    | [| _; dir |] -> Path.GetFullPath dir
    | _ -> Path.GetFullPath "dist"
// The only script a page may load, pinned by the integrity value published in
// the digest-pinned Forma package (forma#223).
let themeBootstrapIntegrity =
    Path.Combine(".build", "package", "dist", "theme-bootstrap.json")
    |> File.ReadAllText
    |> JsonDocument.Parse
    |> fun doc -> doc.RootElement.GetProperty("integrity").GetString()

let manifestPath = Path.GetFullPath "../docs/art/asset-manifest.json"
let sep = string Path.DirectorySeparatorChar

let buildInfo = JsonDocument.Parse(File.ReadAllText(Path.Combine(root, "build-info.json"))).RootElement
let siteBase = buildInfo.GetProperty("siteBase").GetString()
let isRelease = buildInfo.GetProperty("release").GetBoolean()

// site (deployed cinematic composition, OD-WEB-011), editorial (previous
// deployed composition), cinematic (development specimen, never deployed) or
// preview (visitable noindex preview nested at preview/cinematic/).
let composition =
    match buildInfo.TryGetProperty "composition" with
    | true, value -> value.GetString()
    | _ -> "editorial"

let isPreview = composition = "preview"
// The preview's only way out is its notice's link back to the deployed site,
// which lives two levels up; nothing else may leave the preview directory.
let deployRoot = if isPreview then Path.GetFullPath(Path.Combine(root, "..", "..")) else root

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
        // A link may name a fragment on another page ("../play/#resolve"):
        // the page must exist and must carry that id.
        let fragment = match link.IndexOf '#' with | -1 -> None | i -> Some(link.Substring(i + 1))
        let local = local |> Option.map (fun (path: string) -> match path.IndexOf '#' with | -1 -> path | i -> path.Substring(0, i))
        match local with
        | None -> Some $"{relative}: non-relative link {link}"
        | Some path ->
            let target = Path.GetFullPath path
            let actual = if Directory.Exists target then Path.Combine(target, "index.html") else target
            let isExit = isPreview && target.TrimEnd(Path.DirectorySeparatorChar) = deployRoot
            if not (target.StartsWith(root + sep) || target = root || isExit) then Some $"{relative}: link escapes output {link}"
            elif not (File.Exists actual) then Some $"{relative}: missing target {link}"
            else
                match fragment with
                | Some id when not (File.ReadAllText(actual).Contains $"id=\"{id}\"") -> Some $"{relative}: missing fragment target {link}"
                | _ -> None)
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
    [ if count "<h1[ >]" html <> 1 then yield $"{relative}: expected one h1"
      if String.IsNullOrWhiteSpace primaryNav || String.IsNullOrWhiteSpace footerNav then yield $"{relative}: missing primary or footer navigation"
      if count "aria-current=\"(page|true)\"" primaryNav <> expectedCurrent then yield $"{relative}: expected {expectedCurrent} current primary navigation link(s)"
      if count "aria-current=\"page\"" footerNav <> expectedFooter then yield $"{relative}: expected {expectedFooter} current footer navigation link(s)"
      if not (html.Contains "href=\"#main-content\"" && html.Contains "id=\"main-content\"") then yield $"{relative}: missing skip link target"
      if not (html.Contains "<html lang=\"en\"") then yield $"{relative}: missing document language"
      // Only Forma's pinned theme bootstrap may load (OD-WEB-003); content and
      // navigation never depend on it, and every other script still fails.
      let scripts = Regex.Matches(html, "<script[^>]*>") |> Seq.map (fun m -> m.Value) |> List.ofSeq
      let isBootstrap (tag: string) =
          Regex.IsMatch(tag, "^<script src=\"[^\"]*assets/forma/forma-theme-bootstrap\\.js\" integrity=\"" + Regex.Escape themeBootstrapIntegrity + "\">$")
      if scripts.Length > 1 || (scripts |> List.exists (isBootstrap >> not)) then yield $"{relative}: only the pinned Forma theme bootstrap may load as script"
      if Regex.Matches(html, "</script>").Count <> scripts.Length then yield $"{relative}: unexpected inline script"
      if Regex.IsMatch(html, "<script[^>]*>[^<]") then yield $"{relative}: inline script content is not allowed"
      if html.Contains "data-forma-theme-choice" && not (html.Contains "data-forma-theme-choice hidden") then yield $"{relative}: theme control must ship hidden"
      if html.Contains "{{" then yield $"{relative}: unresolved template token"
      if html.Contains "\\n" then yield $"{relative}: literal escape sequence in output"
      if not isRelease && not (html.Contains "name=\"robots\" content=\"noindex\"") then yield $"{relative}: preview build must be noindex"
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

// VP02: development fixtures and the specimen stylesheet exist only in the
// cinematic specimen build, which is never deployed (WEB-VP-ART-007). The
// preview may use the cinematic stylesheet but never a fixture or placeholder,
// must say it is a preview on every page, and is never a release build.
let previewFailures =
    if not isPreview then []
    else
        [ if isRelease then yield "the preview cannot be a release build"
          for p in pages do
              let html = File.ReadAllText(Path.Combine(root, p))
              if html.Contains "data-aevor-fixture" || html.Contains "data-aevor-placeholder" then
                  yield $"{p}: development fixture or placeholder in the visitable preview"
              if not (html.Contains "class=\"aevor-preview-notice\"") then yield $"{p}: missing the design preview notice"
              if not (html.Contains "data-aevor-preview") then yield $"{p}: missing the preview marker" ]

// The deployed cinematic site (OD-WEB-011) uses the cinematic stylesheet, but
// like the preview it may never show a fixture or placeholder, and it is the
// current site, so it never carries the "proposed new look" preview notice.
let siteFailures =
    if composition <> "site" then []
    else
        [ for p in pages do
              let html = File.ReadAllText(Path.Combine(root, p))
              if html.Contains "data-aevor-fixture" || html.Contains "data-aevor-placeholder" then
                  yield $"{p}: development fixture or placeholder in the deployed site"
              if html.Contains "aevor-preview-notice" || html.Contains "data-aevor-preview" then
                  yield $"{p}: design preview notice in the deployed site"
              // cinematic.css keys the narrow scene hero to this marker.
              if not (html.Contains "data-aevor-site") then yield $"{p}: missing the site composition marker" ]

let fixtureFailures =
    if composition = "cinematic" || isPreview || composition = "site" then []
    else
        pages
        |> List.filter (fun p ->
            let html = File.ReadAllText(Path.Combine(root, p))
            html.Contains "data-aevor-fixture" || html.Contains "cinematic.css")
        |> List.map (fun p -> $"{p}: development specimen markup in a deployable build")

// WEB-ENG-09/17: no page may offer a download or carry internal trial
// material (the packet, GM pages, research, test logs). The player-facing
// pages describe a target and link only to other pages of the site.
let internalTerms = [ "GM ONLY"; "Warehouse.pdf"; "design/playtest"; "research/market"; "guide.txt"; "sealed pages" ]

let internalFailures =
    pages
    |> List.collect (fun p ->
        let html = File.ReadAllText(Path.Combine(root, p))
        [ for term in internalTerms do
              if html.Contains term then yield $"{p}: internal trial material in output ({term})"
          for m in Regex.Matches(html, "href=\"([^\"]*\\.(?:pdf|zip|docx?|epub))\"", RegexOptions.IgnoreCase) do
              yield $"{p}: download offered ({m.Groups[1].Value})"
          if Regex.IsMatch(html, "<a\\b[^>]*\\sdownload\\b") then yield $"{p}: download offered" ])

let failures =
    [ yield! pages |> List.collect pageFailures
      yield! internalFailures
      if not isPreview && not (List.contains "404.html" pages) then yield "missing branded 404.html"
      yield! duplicateFailures "title" "<title>([^<]*)</title>"
      yield! duplicateFailures "description" "name=\"description\" content=\"([^\"]*)\""
      yield! artworkFailures
      yield! referenceFailures
      yield! fixtureFailures
      yield! previewFailures
      yield! siteFailures ]

match failures with
| [] ->
    printfn "Verified %d pages: links, landmarks, metadata, no-script structure and artwork gate (%d approved assets in manifest)." pages.Length approvedHashes.Count
| _ ->
    failures |> List.iter (eprintfn "FAIL %s")
    exit 1
