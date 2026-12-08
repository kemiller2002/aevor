// Generates the static Aevor website from page content fragments.
// Forma owns the shell anatomy (forma-site, forma-site-header, forma-site-nav,
// forma-site-footer); this script only fills Forma's canonical markup contract
// with Aevor routes and content. It introduces no components or styles.
//
// Usage: dotnet fsi generate.fsx <pagesDir> <distDir>
// Env:   AEVOR_SITE_BASE  absolute base path the site is served from (default "/").
//        AEVOR_RELEASE    "true" only for an owner-approved public release.
open System
open System.IO
open System.Text.Json

type Route =
    { Path: string            // "" for home, otherwise "segment/"
      Source: string          // fragment file relative to pagesDir
      Output: string          // output file relative to distDir
      Title: string
      Description: string
      Section: string option  // primary navigation item that is current
      NavLabel: string option // present only for an implemented primary destination
      FooterLabel: string option // present only for an implemented footer destination
      Indexable: bool }

type NavItem = { Label: string; Path: string }

let formaVersion = "1.3.1"

let page path title description section navLabel footerLabel =
    { Path = path
      Source = Path.Combine(path, "content.html")
      Output = Path.Combine(path, "index.html")
      Title = title
      Description = description
      Section = section
      NavLabel = navLabel
      FooterLabel = footerLabel
      Indexable = true }

let routes =
    [ page "" "Aevor | The world is stranger than you know"
          "A tabletop roleplaying game of adventure, mystery and extraordinary realities." (Some "") (Some "Home") (Some "Home")
      page "world/" "Discover the world | Aevor"
          "Explore the initial setting of Aevor and its extraordinary possibilities." (Some "world/") (Some "The World") (Some "The World")
      page "play/" "Explore the game | Aevor"
          "Learn about the player experience in Aevor, an original tabletop RPG in development." (Some "play/") (Some "The Game") (Some "The Game")
      page "about/" "About Aevor | Aevor"
          "Discover the purpose, setting and development of the Aevor tabletop roleplaying game." None None (Some "About Aevor")
      { Path = "404/"
        Source = "404.html"
        Output = "404.html"
        Title = "Page not found | Aevor"
        Description = "The page you asked for is not part of the Aevor website."
        Section = None
        NavLabel = None
        FooterLabel = None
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

let isRelease = Environment.GetEnvironmentVariable "AEVOR_RELEASE" = "true"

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

let header root route =
    let links = navigation |> List.map (navLink root route) |> String.concat "\n"
    $"""<header class="forma-site-header"><div class="forma-site-header__inner"><div class="forma-site-header__identity"><a class="forma-site-header__brand" href="{root}" aria-label="Aevor home"><span class="forma-site-header__name">Aevor</span></a><p class="forma-site-header__tagline">A tabletop roleplaying game</p></div>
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
<div class="forma-prose"><p class="forma-eyebrow">Aevor</p><p>An original tabletop roleplaying game of investigation, danger and discovery.</p><p>Explore the familiar. Discover the extraordinary.</p></div>
<nav class="forma-site-footer__nav" aria-labelledby="footer-nav-title"><p class="forma-eyebrow" id="footer-nav-title">Explore Aevor</p><ul>
{links}
</ul></nav>
</div>
{status}
</div></footer>"""

let robots route =
    if isRelease && route.Indexable then "" else "\n<meta name=\"robots\" content=\"noindex\">"

let render route (content: string) =
    let root = rootFor route
    let body = content.Replace("{{root}}", root).Trim()
    $"""<!doctype html>
<html lang="en" data-forma-brand="aevor">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="{encode route.Description}">
<meta name="color-scheme" content="dark light">{robots route}
<title>{encode route.Title}</title>
<link rel="preload" href="{root}assets/fonts/cormorant-garamond-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="{root}assets/fonts/source-sans-3-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{root}assets/fonts/fonts.css">
<link rel="stylesheet" href="{root}assets/forma/forma-marketing.css">
<link rel="stylesheet" href="{root}assets/brand/aevor.css">
</head>
<body class="forma-site" data-forma-layout="marketing">
<a class="forma-skip-link" href="#main-content">Skip to main content</a>
{header root route}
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
    File.ReadAllText(Path.Combine(pagesDir, route.Source)) |> render route |> fun html -> File.WriteAllText(target, html)
    route

let routeInventory (written: Route list) =
    {| generatedBy = "website/generate.fsx"
       forma = formaVersion
       siteBase = siteBase
       release = isRelease
       navigation = navigation |> List.map (fun item -> {| label = item.Label; path = item.Path |})
       footerNavigation = footerNavigation |> List.map (fun item -> {| label = item.Label; path = item.Path |})
       routes =
        written
        |> List.map (fun r ->
            {| path = r.Path; output = r.Output.Replace('\\', '/'); title = r.Title; section = r.Section; navigationLabel = r.NavLabel; footerLabel = r.FooterLabel; indexable = r.Indexable && isRelease |}) |}

match fsi.CommandLineArgs |> Array.toList with
| [ _; pagesDir; distDir ] ->
    let written = routes |> List.map (writeRoute pagesDir distDir)
    let options = JsonSerializerOptions(WriteIndented = true)
    File.WriteAllText(Path.Combine(distDir, "build-info.json"), JsonSerializer.Serialize(routeInventory written, options))
    printfn "Generated %d routes (site base %s, release %b)." written.Length siteBase isRelease
| _ ->
    eprintfn "usage: dotnet fsi generate.fsx <pagesDir> <distDir>"
    exit 2
