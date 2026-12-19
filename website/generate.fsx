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
#load "cards.fsx"
#load "sheet.fsx"
#load "encounter.fsx"
#load "start.fsx"
open System
open System.IO
open System.Text.Json
open Characters
open Artslots
open Cards
open Sheet
open Encounter
open Start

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
// Preview (2026-12-11): the same cinematic content and stylesheet, built as a
// visitable noindex preview under /preview/cinematic/ beside the deployed
// editorial site. It differs from the specimen only in what an unfilled art
// slot renders: an original CSS-drawn scene (scenes.css) instead of a labelled
// fixture, so no development label or empty image box reaches a visitor. It
// carries a visible preview notice and never becomes a release build.
// Site (OD-WEB-011, 2026-12-12): the owner approved the cinematic composition
// as the deployed site. It renders like the preview (CSS scenes for unfilled
// slots, only publication-approved art) without the preview notice, and with
// the branded 404. Editorial remains buildable but is no longer deployed.
[<RequireQualifiedAccess>]
type Composition =
    | Editorial
    | Cinematic
    | Preview
    | Site

let composition =
    match Environment.GetEnvironmentVariable "AEVOR_COMPOSITION" with
    | "cinematic" -> Composition.Cinematic
    | "preview" -> Composition.Preview
    | "site" -> Composition.Site
    | null | "" | "editorial" -> Composition.Editorial
    | other -> failwithf "Unknown AEVOR_COMPOSITION: %s" other

let compositionName = function
    | Composition.Editorial -> "editorial"
    | Composition.Cinematic -> "cinematic"
    | Composition.Preview -> "preview"
    | Composition.Site -> "site"

let isCinematic = composition <> Composition.Editorial

if (composition = Composition.Cinematic || composition = Composition.Preview) && isRelease then
    failwith "The cinematic specimen and preview cannot be release builds."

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
    [ page "" "Aevor | The world is older, stranger and greater than you know"
          "A tabletop roleplaying game of discovery, ancient intelligences, adventure and extraordinary realities, beginning in 1927." (Some "") (Some "Home") (Some "Home") None
      page "world/" "Discover the world | Aevor"
          "A historically grounded 1927, treated as an age of discovery, and the places and realities that lie beyond it." (Some "world/") (Some "The World") (Some "The World") (Some "World atlas")
      |> expressed Atlas
      page "world/chicago/" "Chicago, 1927 | Aevor"
          "The opening setting of Aevor: the documented city of laboratories, tunnels, wireless and institutions, and what it gives a character." (Some "world/") None None (Some "Chicago, 1927")
      |> expressed Atlas
      page "world/hidden-knowledge/" "Magic and discovery | Aevor"
          "Magic in Aevor is part of reality: knowledge, practice, components and place, with no pool of power to spend." (Some "world/") None (Some "Magic and Discovery") (Some "Magic and discovery")
      |> expressed Occult
      page "play/" "The game | Aevor"
          "How Aevor plays: character competence, meaningful uncertainty, Resolve, two decks of cards, conditions and campaigns that remember." (Some "play/") (Some "The Game") (Some "The Game") None
      page "play/resolve-and-cards/" "Resolve and the two decks | Aevor"
          "How Resolve weighs the present against a character's future, and what the World and Agency decks add, with two cards." (Some "play/") None None None
      page "play/running-aevor/" "Running Aevor | Aevor"
          "The game master's side of Aevor: situation-first preparation, adjudicating competence, a deck that surprises everyone and compact records." (Some "play/") None (Some "Running Aevor") None
      page "play/character-sheet/" "The character record | Aevor"
          "The one-page Aevor character sheet: what the game asks you to track, and what it leaves out." (Some "play/") None None None
      { page "characters/" "Meet the characters | Aevor"
            "Meet the six central recurring adventurers of Aevor and discover how different kinds of knowledge can change a story." (Some "characters/") (Some "Characters") (Some "Characters") None
          with Source = Markup rosterPage } ]
    @ dossierRoutes
    // Adventures (WEB-COPY §7): the landing and the player-safe introduction
    // to the proposed starter replace the OD-WEB-010 placeholder. Cinematic
    // builds only (the deployed editorial home has no Adventures gateway yet);
    // never indexed while the scenario is in development.
    @ (if isCinematic then
           [ { page "adventures/" "Adventures | Aevor"
                   "Eight spoiler-safe premises showing the range of Aevor adventures, from historical mysteries to expeditions and first contact." (Some "adventures/") (Some "Adventures") (Some "Adventures") None
                 with Indexable = false }
             { page "adventures/campaigns/" "Campaigns | Aevor"
                   "How an Aevor campaign remembers: discoveries, debts, relationships and victories that keep mattering, without escalating numbers." (Some "adventures/") None None None
                 with Indexable = false }
             { page "adventures/the-warehouse-that-remembered/" "The Warehouse That Remembered | Aevor"
                   "A player-facing introduction to Aevor's introductory investigation." (Some "adventures/") None None None
                 with Indexable = false } ]
       else [])
    // Visitor to play (WEB-ENG-01..04, 09, 10, 15, 16): the Play Aevor
    // destination, its two paths and the narrated sample scene. Cinematic
    // builds only, like Adventures, and never indexed. Scene titles and
    // paths name the action taken, never what came of it.
    @ (if isCinematic then
           [ { page "start/" "Play Aevor | Aevor"
                   "Two ways to get Aevor to a table: as a player, or as the person who runs the game." (Some "start/") (Some "Play Aevor") (Some "Play Aevor") None
                 with Indexable = false }
             { page "start/play/" "I want to play | Aevor"
                   "What a player can do with Aevor today: try a scene alone, think of a character and read the first adventure's introduction." (Some "start/") None None None
                 with Indexable = false }
             { page "start/run/" "I want to run a game | Aevor"
                   "What a first evening of Aevor is planned to ask of a game master and a group, with an invitation to send to players." (Some "start/") None None None
                 with Indexable = false } ]
           @ (scenePages
              |> List.map (fun p ->
                  { page p.Path p.Title p.Description (Some "start/") None None None
                      with Source = Markup p.Markup; Indexable = false }))
       else [])
    @ [ page "about/" "About Aevor | Aevor"
          "What Aevor is: an original tabletop roleplaying game of human ingenuity, adventure and discovery." (Some "about/") (Some "About") (Some "About Aevor") None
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
let cinematicHeader root route =
    let links = navigation |> List.map (navLink root route) |> String.concat "\n"
    // Forma 1.6.0 opt-in collapsible navigation (forma#229): below a 48rem
    // header the destinations sit in a native disclosure, so the masthead is
    // one row (identity, theme utility, Menu); from 48rem the list is always
    // shown. Native details/summary: no script, expanded state from the
    // browser, links out of the tab order while collapsed.
    $"""<header class="forma-site-header" data-aevor-masthead="compact" data-forma-nav="disclosure">
<div class="forma-site-header__inner">
<div class="forma-site-header__identity"><a class="forma-site-header__brand" href="{root}" aria-label="Aevor home"><span class="forma-site-header__name"><span class="aevor-wordmark">Aevor</span></span></a><p class="aevor-setting">Chicago, 1927</p></div>
{themeControl}
<nav class="forma-site-nav" aria-label="Primary"><details class="forma-site-nav__disclosure"><summary class="forma-site-nav__toggle">Menu</summary><ul class="forma-site-nav__list">
{links}
</ul></details></nav>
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
        ""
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
    if isCinematic then cinematicHeader root route else editorialHeader root route

// The preview says what it is before anything else, and offers the way back
// to the deployed site (two levels up: the preview lives at preview/cinematic/).
let previewNotice root =
    match composition with
    | Composition.Preview ->
        $"""<aside class="aevor-preview-notice" aria-label="About this preview"><p><strong>Design preview.</strong> <span>A proposed new look for Aevor, in development and subject to change.</span> <a href="{root}../../">Return to the current site</a></p></aside>
"""
    | _ -> ""

// VP02 art slots: approved art, else a labelled fixture (specimen) or an
// original CSS-drawn scene (preview) (artslots.fsx).
let unfilled =
    match composition with
    | Composition.Preview | Composition.Site -> Scene
    | _ -> Labelled

// Card specimens come from the canonical prototype definitions (cards.fsx).
let cardDefinitions = readCards "../assets/cards/definitions/prototypes.json"

let slotResolutions =
    readSlots "art-slots.json" |> List.map (resolve ".." (readManifest "../docs/art/asset-manifest.json"))

let render route (content: string) =
    let root = rootFor route
    let body = (content |> fillStart |> fillCards cardDefinitions |> fillSheet |> fill unfilled root slotResolutions).Replace("{{root}}", root).Replace("{{local-nav}}", localNavigation root route).Trim()
    let expression =
        expressionName route.Expression
        |> Option.map (sprintf " data-aevor-expression=\"%s\"")
        |> Option.defaultValue ""
    let layout = if isDocumentation route then "documentation" else "marketing"
    let cinematicStyles, compositionAttr =
        match composition with
        | Composition.Cinematic -> "\n" + $"""<link rel="stylesheet" href="{root}assets/brand/cinematic.css">""" + "\n" + $"""<link rel="stylesheet" href="{root}assets/brand/editorial.css">""", " data-aevor-composition=\"cinematic\""
        | Composition.Preview ->
            "\n" + $"""<link rel="stylesheet" href="{root}assets/brand/cinematic.css">""" + "\n" + $"""<link rel="stylesheet" href="{root}assets/brand/scenes.css">""",
            " data-aevor-composition=\"cinematic\" data-aevor-preview"
        | Composition.Site ->
            "\n" + $"""<link rel="stylesheet" href="{root}assets/brand/cinematic.css">""" + "\n" + $"""<link rel="stylesheet" href="{root}assets/brand/scenes.css">""" + "\n" + $"""<link rel="stylesheet" href="{root}assets/brand/editorial.css">""",
            " data-aevor-composition=\"cinematic\" data-aevor-site"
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
{previewNotice root}{chooseHeader root route}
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
        | Composition.Cinematic | Composition.Preview | Composition.Site when File.Exists specimen -> File.ReadAllText specimen
        | _ -> File.ReadAllText(Path.Combine(pagesDir, file))
    | Markup markup -> markup
    |> render route |> fun html -> File.WriteAllText(target, html)
    route

let routeInventory (written: Route list) =
    {| generatedBy = "website/generate.fsx"
       forma = formaVersion
       siteBase = siteBase
       release = isRelease
       composition = compositionName composition
       navigation = navigation |> List.map (fun item -> {| label = item.Label; path = item.Path |})
       footerNavigation = footerNavigation |> List.map (fun item -> {| label = item.Label; path = item.Path |})
       routes =
        written
        |> List.map (fun r ->
            {| path = r.Path; output = r.Output.Replace('\\', '/'); title = r.Title; section = r.Section; navigationLabel = r.NavLabel; footerLabel = r.FooterLabel; localLabel = r.LocalLabel; indexable = r.Indexable && isRelease |}) |}

// The host serves the deployed site's 404 for every missing path, including
// under the preview, so the preview build has no 404 of its own.
let buildRoutes =
    match composition with
    | Composition.Preview -> routes |> List.filter (fun r -> r.Output <> "404.html")
    | _ -> routes

match fsi.CommandLineArgs |> Array.toList with
| [ _; pagesDir; distDir ] ->
    let written = buildRoutes |> List.map (writeRoute pagesDir distDir)
    publish ".." distDir slotResolutions
    slotResolutions |> List.iter (describe >> printfn "Art slot %s")
    let options = JsonSerializerOptions(WriteIndented = true)
    File.WriteAllText(Path.Combine(distDir, "build-info.json"), JsonSerializer.Serialize(routeInventory written, options))
    printfn "Generated %d routes (site base %s, release %b)." written.Length siteBase isRelease
| _ ->
    eprintfn "usage: dotnet fsi generate.fsx <pagesDir> <distDir>"
    exit 2
