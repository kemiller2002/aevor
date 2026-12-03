module Aevor.Artwork.Tests.RegistryTests

open Xunit
open ImageMagick
open Aevor.Artwork
open Aevor.Artwork.Tests.Fixtures

let private codes (issues: Registry.Issue list) = issues |> List.map (fun i -> i.code) |> Set.ofList

/// Builds a temporary repository with one image and the given JSON documents.
let private repoWith (manifest: string) (queue: string) (qa: string option) =
    let root = tempRepo ()
    let bytes = synthetic 32 32 7 MagickFormat.Png
    write root "artwork/incoming/x.png" bytes
    let sha = Hashing.sha256 bytes
    let fill (s: string) = s.Replace("{sha}", sha)
    writeText root "docs/art/asset-manifest.json" (fill manifest)
    writeText root "docs/art/production-queue.json" (fill queue)
    qa |> Option.iter (fill >> writeText root "docs/art/qa-register.json")
    writeText root "docs/art/production/AEV-ART-ENV-0001-V001.md" "# record"
    Json.writeIfChanged (System.IO.Path.Combine(root, "docs/art/artwork-inventory.json")) (Inventory.scan root |> Inventory.document |> Json.serialize) |> ignore
    Registry.load root |> Registry.validate

let private goodQueue = """{"assets":[{"id":"AEV-ART-ENV-0001","status":"candidate","records":["AEV-ART-ENV-0001-V001","production/AEV-ART-ENV-0001-V001.md"],"dependencies":[]}]}"""
let private goodManifest = """{"assets":[{"id":"AEV-ART-ENV-0001-V001","record":"production/AEV-ART-ENV-0001-V001.md","sha256":"{sha}","status":"candidate","repositoryPath":"artwork/incoming/x.png","width":32,"height":32}]}"""
let private goodQa = """{"entries":[{"assetId":"AEV-ART-ENV-0001-V001","sha256":"{sha}","assignment":{"confidence":"High","candidateTasks":["AEV-ART-ENV-0001"]},"defects":[{"id":"QA-1","severity":"Minor","remediation":"R1","bbox":[0.1,0.1,0.2,0.2]}]}]}"""

[<Fact>]
let ``consistent registry has no errors`` () =
    let issues = repoWith goodManifest goodQueue (Some goodQa)
    Assert.Empty(issues |> List.filter (fun i -> i.level = Registry.Error))

[<Fact>]
let ``unregistered image is reported`` () =
    let issues = repoWith """{"assets":[]}""" """{"assets":[]}""" None
    Assert.Contains("I001", codes issues)

[<Fact>]
let ``missing file and broken references are errors`` () =
    let manifest =
        """{"assets":[{"id":"A-V001","record":"production/missing.md","sha256":"{sha}","status":"candidate","repositoryPath":"artwork/gone.png"},{"id":"A-V001","sha256":"nothex","status":"approved"}]}"""
    let queue = """{"assets":[{"id":"T1","status":"done","records":["NOPE","production/nope.md"],"dependencies":["T9"]},{"id":"T1","status":"planned"}]}"""
    let c = codes (repoWith manifest queue None)
    for code in [ "M001"; "M002"; "M003"; "M004"; "M005"; "Q001"; "Q002"; "Q003"; "Q005"; "Q006" ] do
        Assert.Contains(code, c)

[<Fact>]
let ``dimension and hash mismatches are detected`` () =
    let manifest = goodManifest.Replace("\"width\":32", "\"width\":64")
    Assert.Contains("M007", codes (repoWith manifest goodQueue None))
    let wrongSha = goodManifest.Replace("{sha}", String.replicate 64 "a")
    Assert.Contains("M006", codes (repoWith wrongSha goodQueue None))

[<Fact>]
let ``QA register enums, boxes, duplicates and coverage are validated`` () =
    let qa =
        """{"entries":[{"assetId":"UNKNOWN","sha256":"{sha}","assignment":{"confidence":"Certain","candidateTasks":["AEV-ART-XXX-9999"]},"defects":[{"id":"QA-1","severity":"Severe","remediation":"R9","bbox":[0.5,0.5,0.4,1.2]},{"id":"QA-1","severity":"Minor","remediation":"R1","bbox":null}]}]}"""
    let c = codes (repoWith goodManifest goodQueue (Some qa))
    for code in [ "R002"; "R003"; "R004"; "R005"; "R007"; "R008" ] do
        Assert.Contains(code, c)
    Assert.Contains("R006", codes (repoWith goodManifest goodQueue (Some """{"entries":[]}""")))

[<Fact>]
let ``remediation queue orders by priority category then severity`` () =
    let qa =
        Json.load (
            let root = tempRepo ()
            writeText root "q.json" """{"entries":[
              {"assetId":"B","priorityCategory":9,"recommendedRemediation":"R1","remediationBrief":{"title":"b"},"defects":[{"id":"D2","severity":"Critical"}]},
              {"assetId":"A","priorityCategory":1,"recommendedRemediation":"R2","remediationBrief":{"title":"a"},"defects":[{"id":"D1","severity":"Minor"}]},
              {"assetId":"C","priorityCategory":1,"recommendedRemediation":"R3","remediationBrief":{"title":"c"},"defects":[{"id":"D3","severity":"Major"}]},
              {"assetId":"D","priorityCategory":1,"recommendedRemediation":"R0","remediationBrief":null,"defects":[]}]}"""
            System.IO.Path.Combine(root, "q.json"))
    let order = Reports.remediationEntries qa |> List.map (fun e -> (Json.tryString e "assetId").Value)
    Assert.Equal<string list>([ "C"; "A"; "B" ], order)
    let md = Reports.remediationQueue qa
    Assert.Equal(md, Reports.remediationQueue qa)
