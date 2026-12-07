open System
open System.IO
open System.Text.RegularExpressions
let root = Path.GetFullPath "dist"
let fail message = failwith message
let pages = [ "index.html"; "world/index.html"; "play/index.html" ]
for relative in pages do
    let file = Path.Combine(root, relative)
    let html = File.ReadAllText file
    if Regex.Matches(html, "<h1[ >]").Count <> 1 then fail (relative + ": expected one h1")
    if Regex.Matches(html, "aria-current=\"page\"").Count <> 1 then fail (relative + ": expected one current link")
    if not (html.Contains("href=\"#main-content\"") && html.Contains("id=\"main-content\"")) then fail (relative + ": missing skip target")
    if html.Contains("<script") then fail (relative + ": static baseline must not require script")
    for m in Regex.Matches(html, "(?:href|src)=\"([^\"]+)\"") do
        let link = m.Groups[1].Value
        if not (link.StartsWith("#")) then
            if link.Contains("://") || link.StartsWith("/") then fail (relative + ": unexpected nonrelative link " + link)
            let target = Path.GetFullPath(Path.Combine(Path.GetDirectoryName file, link))
            if not (target.StartsWith(root + string Path.DirectorySeparatorChar) || target = root) then fail "Link escapes output"
            let actual = if Directory.Exists target then Path.Combine(target,"index.html") else target
            if not (File.Exists actual) then fail (relative + ": missing " + link)
printfn "Verified local links, skip targets, navigation and static page structure for %d pages." pages.Length
