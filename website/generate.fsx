// Generates the static Aevor website from page content fragments.
// Forma owns the shell anatomy (forma-site, forma-site-header, forma-site-nav,
// forma-site-footer); this script only fills Forma's canonical markup contract
// with Aevor routes and content. It introduces no components or styles.
//
// Usage: dotnet fsi generate.fsx <pagesDir> <distDir>
// Env:   AEVOR_SITE_BASE  absolute base path the site is served from (default "/").
//        AEVOR_RELEASE    "true" only for an owner-approved public release.
#load "characters.fsx"
#load "artslots.fsx"
open System
open System.IO
open System.Text.Json
open Characters
open Artslots

// OD-WEB-008: one brand, three expressions chosen by subject.
// Editorial (A) is the default; Atlas (B) serves discovery, places, history and
// reference; Occult (C) serves magic, cosmology, the supernatural and mysteries.
type Expression =
    | Editorial
    | Atlas
    | Occult

let expressionName = function
    | Editorial -> None
    | Atlas -> Some "atlas"
    | Occult -> Some "occult"

// PX01 (WEB-PX-LAY-002, WEB-FC-018): the full masthead belongs to the home
// page; interior pages use the compact expression of the same identity.
type MastheadDensity =
    | Full
    | Compact

let densityName = function
    | Full -> "full"
    | Compact -> "compact"

// A page body is either a hand-written fragment in pagesDir or markup
// rendered from single-sourced data (the character roster, PX02).
type Source =
    | Fragment of string      // fragment file relative to pagesDir
    | Markup of string

type Route =
    { Path: string            // "" for home, otherwise "segment/"
      Source: Source
      Output: string          // output file relative to distDir
      Title: string
      Description: string
      Section: string option  // primary navigation item that is current
      NavLabel: string option // present only for an implemented primary destination
      FooterLabel: string option // present only for an implemented footer destination
      LocalLabel: string option // visible only in the corresponding editorial section
      Expression: Expression
      Masthead: MastheadDensity
      Indexable: bool }

type NavItem = { Label: string; Path: string }

let formaVersion = "1.6.0"

// The theme bootstrap's subresource integrity comes from the manifest inside
// the digest-pinned Forma package (forma#223), never from a hand-copied value.
let themeBootstrapIntegrity =
    Path.Combine(".build", "package", "dist", "theme-bootstrap.json")
    |> File.ReadAllText
    |> JsonDocument.Parse
    |> fun doc -> doc.RootElement.GetProperty("integrity").GetString()

// Brand-owned labels for Forma's light / dark / system values (WEB-LAY-THM-001).
let themeChoices = [ "system", "System"; "light", "Archive"; "dark", "Midnight" ]

// Hidden until the bootstrap enables it, so no inert control shows without script.
let themeControl =
    let options =
        themeChoices
        |> List.map (fun (value, label) -> $"""<option value="{value}">{label}</option>""")
        |> String.concat ""
    $"""<div class="forma-site-header__utility forma-theme-choice aevor-theme-choice" data-forma-theme-choice hidden><label class="forma-theme-choice__label" for="site-theme">Theme</label><select class="forma-theme-choice__input" id="site-theme">{options}</select></div>"""

let isRelease = Environment.GetEnvironmentVariable "AEVOR_RELEASE" = "true"

// VP02 (red-team baseline §3): the cinematic composition is a development
// specimen until the owner reviews it. It is selected for a whole build, never
// per viewport, and only `build-specimen.sh` selects it; the deployed build is
// always Editorial. The specimen uses the same routes, content and semantics.
[<RequireQualifiedAccess>]
type Composition =
    | Editorial
    | Cinematic

let composition =
    match Environment.GetEnvironmentVariable "AEVOR_COMPOSITION" with
    | "cinematic" -> Composition.Cinematic
    | null | "" | "editorial" -> Composition.Editorial
    | other -> failwithf "Unknown AEVOR_COMPOSITION: %s" other

if composition = Composition.Cinematic && isRelease then failwith "The cinematic specimen cannot be a release build."

let page path title description section navLabel footerLabel localLabel =
    { Path = path
      Source = Fragment(Path.Combine(path, "content.html"))
      Output = Path.Combine(path, "index.html")
      Title = title
      Description = description
      Section = section
      NavLabel = navLabel
      FooterLabel = footerLabel
      LocalLabel = localLabel
      Expression = Editorial
      Masthead = if path = "" then Full else Compact
      Indexable = true }

let expressed expression route = { route with Expression = expression }

// Character dossiers are generated from the roster (characters.fsx).
let dossierRoutes =
    roster
    |> List.map (fun c ->
        { page (characterPath c) $"{c.Name} | Aevor" c.Description (Some "characters/") None None None
            with Source = Markup(dossierPage c) })

let routes =
    [ page "" "Aevor | The world is stranger than you know"
          "A tabletop roleplaying game of adventure, mystery and extraordinary realities." (Some "") (Some "Home") (Some "Home") None
      page "world/" "Discover the world | Aevor"
          "Explore the initial setting of Aevor and its extraordinary possibilities." (Some "world/") (Some "The World") (Some "The World") (Some "World atlas")
      |> expressed Atlas
      page "world/chicago/" "Chicago, 1927 | Aevor"
          "The opening setting of Aevor: a familiar city and the people who investigate its mysteries." (Some "world/") None None (Some "Chicago, 1927")
      |> expressed Atlas
      page "world/hidden-knowledge/" "Hidden knowledge | Aevor"
          "Discover why understanding and practicing the extraordinary are different in Aevor." (Some "world/") None None (Some "Hidden knowledge")
      |> expressed Occult
      page "play/" "Explore the game | Aevor"
          "Learn about the player experience in Aevor, an original tabletop RPG in development." (Some "play/") (Some "The Game") (Some "The Game") None
      { page "characters/" "Meet the characters | Aevor"
            "Meet the six central recurring adventurers of Aevor and discover how different kinds of knowledge can change a story." (Some "characters/") (Some "Characters") (Some "Characters") None
          with Source = Markup rosterPage } ]
    @ dossierRoutes
    // Placeholder destination for the cinematic Adventures gateway (OD-WEB-010,
    // 2026-12-11). Specimen only, outside navigation and never indexed, until
    // real adventures exist.
    @ (match composition with
       | Composition.Cinematic ->
           [ { page "adventures/" "Adventures | Aevor"
                   "Adventures for Aevor are in preparation. This placeholder will list them when they are published." None None None None
                 with Indexable = false } ]
       | Composition.Editorial -> [])
    @ [ page "about/" "About Aevor | Aevor"
          "Discover the purpose, setting and development of the Aevor tabletop roleplaying game." (Some "about/") (Some "About") (Some "About Aevor") None
        { Path = "404/"
          Source = Fragment "404.html"
          Output = "404.html"
          Title = "Page not found | Aevor"
          Description = "The page you asked for is not part of the Aevor website."
          Section = None
          NavLabel = None
          FooterLabel = None
          LocalLabel = None
          Expression = Editorial
          Masthead = Compact
          Indexable = false } ]

// Only real, generated routes can appear in the shared navigation.
// Future destinations remain in the layout requirements, not in the header.
let navigation : NavItem list =
    routes |> List.choose (fun route ->
        route.NavLabel |> Option.map (fun label -> { Label = label; Path = route.Path }))

let footerNavigation : NavItem list =
    routes |> List.choose (fun route ->
        route.FooterLabel |> Option.map (fun label -> { Label = label; Path = route.Path }))

let footerPaths = footerNavigation |> List.map (fun item -> item.Path) |> Set.ofList
if footerPaths.Count <> footerNavigation.Length then failwith "Duplicate footer navigation destination."

let navPaths = navigation |> List.map (fun item -> item.Path) |> Set.ofList
if navPaths.Count <> navigation.Length then failwith "Duplicate primary navigation destination."
for route in routes do
    match route.Section with
    | Some section when not (navPaths.Contains section) -> failwithf "Unknown primary section: %s" section
    | _ -> ()

let siteBase =
    Environment.GetEnvironmentVariable "AEVOR_SITE_BASE"
    |> Option.ofObj
    |> Option.filter (String.IsNullOrWhiteSpace >> not)
    |> Option.defaultValue "/"
    |> fun b -> (if b.StartsWith "/" then b else "/" + b) |> fun b -> if b.EndsWith "/" then b else b + "/"

let encode (text: string) = Net.WebUtility.HtmlEncode text

// The 404 page is served by the host for arbitrary missing paths, so it cannot
// use relative links; it resolves everything against the configured site base.
let rootFor route =
    if route.Output = "404.html" then siteBase
    else String.replicate (route.Path.Split('/', StringSplitOptions.RemoveEmptyEntries).Length) "../" |> function "" -> "./" | p -> p

let navLink root (route: Route) (item: NavItem) =
    let currentAttr =
        if route.Path = item.Path then " aria-current=\"page\""
        elif route.Section = Some item.Path then " aria-current=\"true\""
        else ""
    $"<li><a class=\"forma-site-nav__link\" href=\"{root}{item.Path}\"{currentAttr}>{encode item.Label}</a></li>"

// Each published editorial section owns its own table of contents, generated
// from implemented routes. This is not another independent navigation model.
let localNavigation root (route: Route) =
    let links =
        routes
        |> List.filter (fun item -> item.Section = route.Section)
        |> List.choose (fun item ->
            item.LocalLabel |> Option.map (fun label ->
                let current = if item.Path = route.Path then " aria-current=\"page\"" else ""
                $"<li><a href=\"{root}{item.Path}\"{current}>{encode label}</a></li>"))
        |> String.concat "\n"
    if String.IsNullOrWhiteSpace links then ""
    else $"""<nav class="forma-doc__nav" aria-label="World atlas"><p class="forma-eyebrow forma-doc__heading">World atlas</p><ul>
{links}
</ul></nav>"""

// Editorial masthead (V02): an identity band with a dateline, the text
// wordmark and the motto, then the primary navigation in its own ruled band.
// Forma's editorial masthead variant (forma#224) owns the anatomy; the Aevor
// identity layer (brand/identity.css) owns the lettering and rules.
// Cinematic (VP02): Forma's default compact header, identity left with the
// setting as a quiet label, navigation and the theme utility on the right.
// Below a 48rem header width the primary navigation collapses behind Forma's
// native disclosure (Forma 1.6.0, forma#229, GAP-MKT-10; OD-WEB-010 b): the
// masthead is one row (identity, theme utility, Menu toggle) and the browser
// owns the open state. From 48rem the list is always shown, as before.
let disclosureNav links =
    $"""<nav class="forma-site-nav" aria-label="Primary"><details class="forma-site-nav__disclosure"><summary class="forma-site-nav__toggle">Menu</summary><ul class="forma-site-nav__list">
{links}
</ul></details></nav>"""

let cinematicHeader root route =
    let links = navigation |> List.map (navLink root route) |> String.concat "\n"
    $"""<header class="forma-site-header" data-aevor-masthead="compact" data-forma-nav="disclosure">
<div class="forma-site-header__inner">
<div class="forma-site-header__identity"><a class="forma-site-header__brand" href="{root}" aria-label="Aevor home"><span class="forma-site-header__name"><span class="aevor-wordmark">Aevor</span></span></a><p class="aevor-setting">Chicago, 1927</p></div>
{themeControl}
{disclosureNav links}
</div></header>"""

let editorialHeader root route =
    let links = navigation |> List.map (navLink root route) |> String.concat "\n"
    $"""<header class="forma-site-header" data-forma-variant="editorial" data-forma-align="center" data-aevor-masthead="{densityName route.Masthead}">
<p class="aevor-dateline"><span>A tabletop roleplaying game</span><span>The opening setting: Chicago, 1927</span></p>
<div class="forma-site-header__inner">
<div class="forma-site-header__identity"><a class="forma-site-header__brand" href="{root}" aria-label="Aevor home"><span class="forma-site-header__name"><span class="aevor-wordmark">Aevor</span></span></a><p class="forma-site-header__tagline">Explore the familiar. Discover the extraordinary.</p></div>
{themeControl}
<nav class="forma-site-nav" aria-label="Primary"><ul class="forma-site-nav__list">
{links}
</ul></nav></div></header>"""

// Forma's surface tone provides separation while respecting the active theme.
// Do not use inverse: it produced a bright parchment band in Midnight.
let footer root (route: Route) =
    let links =
        footerNavigation
        |> List.map (fun item ->
            let current = if route.Path = item.Path then " aria-current=\"page\"" else ""
            $"<li><a href=\"{root}{item.Path}\"{current}>{encode item.Label}</a></li>")
        |> String.concat "\n"
    let status =
        if isRelease then ""
        else """<p class="forma-site-footer__note"><span>Development preview</span><span>Rules and setting are not yet published</span></p>"""
    $"""<footer class="forma-site-footer" data-forma-tone="surface">
<div class="forma-site-footer__inner">
<div class="forma-site-footer__main">
<div class="forma-prose aevor-colophon"><p class="aevor-wordmark">Aevor</p><p>An original tabletop roleplaying game of investigation, danger and discovery.</p></div>
<nav class="forma-site-footer__nav" aria-labelledby="footer-nav-title"><p class="forma-eyebrow" id="footer-nav-title">Explore Aevor</p><ul>
{links}
</ul></nav>
</div>
{status}
</div></footer>"""

let robots route =
    if isRelease && route.Indexable then "" else "\n<meta name=\"robots\" content=\"noindex\">"

// Articles and dossiers use the documentation layout; section landings that
// are themselves an index (home, about, the roster) use the marketing layout.
let isDocumentation route =
    match route.Section with
    | Some "world/" | Some "play/" -> true
    | _ -> false

let chooseHeader root route =
    match composition with
    | Composition.Cinematic -> cinematicHeader root route
    | Composition.Editorial -> editorialHeader root route

// VP02 art slots: approved art or labelled fixtures (artslots.fsx).
let slotResolutions =
    readSlots "art-slots.json" |> List.map (resolve ".." (readManifest "../docs/art/asset-manifest.json"))

let render route (content: string) =
    let root = rootFor route
    let body = (fill root slotResolutions content).Replace("{{root}}", root).Replace("{{local-nav}}", localNavigation root route).Trim()
    let expression =
        expressionName route.Expression
        |> Option.map (sprintf " data-aevor-expression=\"%s\"")
        |> Option.defaultValue ""
    let layout = if isDocumentation route then "documentation" else "marketing"
    let cinematicStyles, compositionAttr =
        match composition with
        | Composition.Cinematic -> "\n" + $"""<link rel="stylesheet" href="{root}assets/brand/cinematic.css">""", " data-aevor-composition=\"cinematic\""
        | Composition.Editorial -> "", ""
    $"""<!doctype html>
<html lang="en" data-forma-brand="aevor" data-forma-theme-key="aevor-theme">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script src="{root}assets/forma/forma-theme-bootstrap.js" integrity="{themeBootstrapIntegrity}"></script>
<meta name="description" content="{encode route.Description}">
<meta name="color-scheme" content="dark light">{robots route}
<title>{encode route.Title}</title>
<link rel="preload" href="{root}assets/fonts/cormorant-garamond-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="{root}assets/fonts/source-sans-3-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{root}assets/fonts/fonts.css">
<link rel="stylesheet" href="{root}assets/forma/forma-marketing.css">
<link rel="stylesheet" href="{root}assets/brand/aevor.css">
<link rel="stylesheet" href="{root}assets/brand/identity.css">{cinematicStyles}
</head>
<body class="forma-site" data-forma-layout="{layout}"{expression}{compositionAttr}>
<a class="forma-skip-link" href="#main-content">Skip to main content</a>
{chooseHeader root route}
<main class="forma-site__main" id="main-content" tabindex="-1">
{body}
</main>
{footer root route}
</body>
</html>
"""

let writeRoute pagesDir distDir route =
    let target = Path.Combine(distDir, route.Output)
    Directory.CreateDirectory(Path.GetDirectoryName target) |> ignore
    match route.Source with
    | Fragment file ->
        let specimen = Path.Combine(pagesDir, "cinematic", file)
        match composition with
        | Composition.Cinematic when File.Exists specimen -> File.ReadAllText specimen
        | _ -> File.ReadAllText(Path.Combine(pagesDir, file))
    | Markup markup -> markup
    |> render route |> fun html -> File.WriteAllText(target, html)
    route

let routeInventory (written: Route list) =
    {| generatedBy = "website/generate.fsx"
       forma = formaVersion
       siteBase = siteBase
       release = isRelease
       composition = (match composition with Composition.Cinematic -> "cinematic" | Composition.Editorial -> "editorial")
       navigation = navigation |> List.map (fun item -> {| label = item.Label; path = item.Path |})
       footerNavigation = footerNavigation |> List.map (fun item -> {| label = item.Label; path = item.Path |})
       routes =
        written
        |> List.map (fun r ->
            {| path = r.Path; output = r.Output.Replace('\\', '/'); title = r.Title; section = r.Section; navigationLabel = r.NavLabel; footerLabel = r.FooterLabel; localLabel = r.LocalLabel; indexable = r.Indexable && isRelease |}) |}

match fsi.CommandLineArgs |> Array.toList with
| [ _; pagesDir; distDir ] ->
    let written = routes |> List.map (writeRoute pagesDir distDir)
    publish ".." distDir slotResolutions
    slotResolutions |> List.iter (describe >> printfn "Art slot %s")
    let options = JsonSerializerOptions(WriteIndented = true)
    File.WriteAllText(Path.Combine(distDir, "build-info.json"), JsonSerializer.Serialize(routeInventory written, options))
    printfn "Generated %d routes (site base %s, release %b)." written.Length siteBase isRelease
| _ ->
    eprintfn "usage: dotnet fsi generate.fsx <pagesDir> <distDir>"
    exit 2
