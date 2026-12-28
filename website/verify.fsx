// Structural and governance checks on the generated site in dist/.
// Usage: dotnet fsi verify.fsx [buildDir]   (run from website/; default dist)
// Fails the build on: broken or non-relative links, missing landmarks, any
// script, a theme selector or a non-Midnight root, unresolved template tokens, duplicate titles/descriptions,
// missing noindex in a non-release build, and any image or media file that is
// not a publication-approved Aevor asset (ART-ORIG-009), and any download or
// internal trial material (WEB-ENG-09), any superseded rule, and anything the
// playtest edition keeps from players.
open System
open System.IO
open System.Security.Cryptography
open System.Text.Json
open System.Text.RegularExpressions

let root =
    match fsi.CommandLineArgs with
    | [| _; dir |] -> Path.GetFullPath dir
    | _ -> Path.GetFullPath "dist"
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
      // OD-WEB-014: fixed Midnight is declared in the document before first paint.
      if Regex.IsMatch(html, "<script[\\s>]", RegexOptions.IgnoreCase) then yield $"{relative}: public pages must not load scripts"
      if not (html.Contains "data-forma-theme=\"dark\"" && html.Contains "name=\"color-scheme\" content=\"dark\"") then yield $"{relative}: Midnight must be fixed in the document"
      if html.Contains "data-forma-theme-choice" || html.Contains "id=\"site-theme\"" || html.Contains "data-forma-theme-key" then yield $"{relative}: theme switching is not permitted"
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
        [ if p = "play/index.html" then
              for id, title in [ "the-missing-piece", "The Missing Piece"; "a-moment-of-clarity", "A Moment of Clarity" ] do
                  if not (html.Contains $"id=\"card-{id}\">{title}</h3>") then yield $"{p}: stale card specimen {id}"
          if p = "start/play/index.html" || p = "start/run/index.html" then
              let body = firstGroup "(?s)<main[^>]*>(.*?)</main>" html
              if not (body.Contains "href=\"../../start/\"") then yield $"{p}: missing Play return"
          for term in internalTerms do
              if html.Contains term then yield $"{p}: internal trial material in output ({term})"
          for m in Regex.Matches(html, "href=\"([^\"]*\\.(?:pdf|zip|docx?|epub))\"", RegexOptions.IgnoreCase) do
              yield $"{p}: download offered ({m.Groups[1].Value})"
          if Regex.IsMatch(html, "<a\\b[^>]*\\sdownload\\b") then yield $"{p}: download offered" ])

// Playtest Edition 1 (design/playtest/edition-1) is the only version of the
// rules the site may teach. Text is compared without markup, so a phrase split
// by a tag is still found.
let mainText (html: string) =
    Regex.Replace(firstGroup "(?s)<main[^>]*>(.*?)</main>" html, "<[^>]+>", " ")
    |> Net.WebUtility.HtmlDecode
    |> fun text -> Regex.Replace(text, @"\s+", " ")

// Pages that state rules, which must say which edition they teach.
let rulePages =
    [ "play/index.html"; "play/learn/index.html"; "play/create-a-character/index.html"; "play/combat/index.html"
      "play/resolve-and-cards/index.html"; "play/investigation-and-magic/index.html"; "play/character-sheet/index.html"
      "play/running-aevor/index.html"; "play/questions/index.html" ]

let supersededRules =
    [ "an older trial name", @"\bW1\.2|2d6|five[- ]Resolve prototype"
      "five starting Resolve", @"\b(?:five|5) (?:starting )?Resolve\b|starts? with (?:five|5) Resolve|from 5 to 4"
      "a minus-two injury penalty", @"[−–-]\s?2\b(?! ?\w*%)|impair\w* this action by"
      "stopping at the first success", @"stop (?:rolling )?(?:once|when|as soon as) (?:you|they) (?:have )?succeed|while the result (?:is|remains) short"
      "an extra for five over", @"Beat it by five|every (?:full )?(?:5|five) (?:points )?(?:above|over)"
      "a prototype card or rule", @"\bprototype\b"
      "old card labels", @"\bResonance\b|\bLegacy\b" ]

// What the adventure and the edition keep from players. Whole-site.
let playerSecrets =
    [ "the missing man’s name", @"\bTomas\b"
      "where the missing man is", @"\boverlap(?:s|ping|ped)?\b|second loading floor|second version of itself|\bis alive\b|\balive (?:in|inside|there)\b"
      "how he is brought back", @"signal twice|hand comes through|iron guide|worn groove"
      "who else is there", @"\bMr\. Lane\b|belt that drives"
      "why magic stops working", @"wears? (?:out|thin)|wearing (?:out|thin)|collective use|less effective|too many people|great many people"  ]

let gmCardLines =
    let cards = JsonDocument.Parse(File.ReadAllText "../design/playtest/edition-1/cards/cards.json").RootElement
    cards.GetProperty("world").EnumerateArray()
    |> Seq.collect (fun c -> [ "notice"; "later" ] |> List.map (fun line -> c.GetProperty("id").GetString(), c.GetProperty(line).GetString()))
    |> List.ofSeq

let editionFailures =
    let texts = pages |> List.map (fun p -> p, File.ReadAllText(Path.Combine(root, p)) |> mainText)
    let matches rules (page, text) =
        rules
        |> List.choose (fun (label, pattern) ->
            let m = Regex.Match(text, pattern, RegexOptions.IgnoreCase)
            if m.Success then Some(page, label, m.Value.Trim()) else None)
    [ for page in rulePages do
          match texts |> List.tryFind (fst >> (=) page) with
          | None -> yield $"{page}: missing rules page"
          | Some(_, text) when not (text.Contains "Playtest Edition 1") -> yield $"{page}: does not say which edition it teaches"
          | _ -> ()
      for page, label, found in texts |> List.filter (fun (p, _) -> p.StartsWith "play/" || p.StartsWith "start/" || p.StartsWith "adventures/") |> List.collect (matches supersededRules) do
          yield $"{page}: superseded rule, {label} (\"{found}\")"
      for page, label, found in texts |> List.collect (matches playerSecrets) do
          yield $"{page}: tells players {label} (\"{found}\")"
      for page, text in texts do
          for card, line in gmCardLines do
              if text.Contains(line, StringComparison.OrdinalIgnoreCase) then yield $"{page}: shows the GM’s line of card {card}" ]

let failures =
    [ yield! pages |> List.collect pageFailures
      yield! internalFailures
      yield! editionFailures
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
