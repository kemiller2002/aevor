/// Registry, queue and QA register validation. Pure over loaded JSON documents.
module Aevor.Artwork.Registry

open System
open System.IO
open System.Text.Json.Nodes
open System.Text.RegularExpressions
open Aevor.Artwork.Json

type Level =
    | Error
    | Warning

type Issue =
    { level: Level
      code: string
      subject: string
      message: string }

let issue level code subject message =
    { level = level; code = code; subject = subject; message = message }

/// Production states from docs/art/production-workflow.md.
let workflowStates =
    set [ "planned"; "claimed"; "brief_ready"; "candidate"; "in_revision"; "awaiting_review"; "continuity_approved"; "publication_approved"; "blocked"; "rejected" ]

let severities = set [ "Critical"; "Major"; "Moderate"; "Minor"; "Observation" ]
let remediations = set [ "R0"; "R1"; "R2"; "R3"; "R4"; "R5"; "R6" ]
let confidences = set [ "Verified"; "High"; "Medium"; "Low"; "Unassigned" ]

let private shaPattern = Regex("^[0-9a-f]{64}$")

type Documents =
    { root: string
      inventory: JsonNode
      manifest: JsonNode
      queue: JsonNode
      approvals: JsonNode option
      qa: JsonNode option
      config: JsonNode option }

let private duplicates (keys: string list) =
    keys |> List.countBy id |> List.filter (fun (_, n) -> n > 1) |> List.map fst

let private idOf node = tryString node "id" |> Option.defaultValue "<missing id>"

let private inventoryBySha (docs: Documents) =
    items docs.inventory "assets"
    |> List.groupBy (fun a -> (tryString a "sha256").Value)
    |> Map.ofList

let private inventoryByPath (docs: Documents) =
    items docs.inventory "assets" |> List.map (fun a -> (tryString a "path").Value, a) |> Map.ofList

let manifestIssues (docs: Documents) =
    let assets = items docs.manifest "assets"
    let byPath = inventoryByPath docs
    let bySha = inventoryBySha docs
    let dupes = duplicates (assets |> List.map idOf) |> List.map (fun id -> issue Error "M001" id "Duplicate manifest ID")
    let perAsset =
        assets
        |> List.collect (fun a ->
            let id = idOf a
            let sha = tryString a "sha256"
            let status = tryString a "status"
            let shaIssues =
                match sha with
                | Some s when shaPattern.IsMatch s -> []
                | _ -> [ issue Error "M002" id "Missing or malformed sha256" ]
            let recordIssues =
                match tryString a "record" with
                | Some r when not (File.Exists(Path.Combine(docs.root, "docs", "art", r))) ->
                    [ issue Error "M003" id (sprintf "Production record %s does not exist" r) ]
                | _ -> []
            let statusIssues =
                match status with
                | Some s when workflowStates.Contains s -> []
                | other -> [ issue Error "M004" id (sprintf "Status %A is not a workflow state" other) ]
            let pathIssues =
                match tryString a "repositoryPath" with
                | None ->
                    match sha |> Option.bind bySha.TryFind with
                    | Some found ->
                        [ issue Warning "M008" id (sprintf "Bytes exist at %s but repositoryPath is not recorded" (tryString found.Head "path").Value) ]
                    | None -> []
                | Some p ->
                    match byPath.TryFind p with
                    | None -> [ issue Error "M005" id (sprintf "repositoryPath %s is missing from the repository" p) ]
                    | Some inv ->
                        let shaMismatch =
                            if tryString inv "sha256" <> sha then [ issue Error "M006" id (sprintf "SHA-256 of %s differs from manifest" p) ] else []
                        let dimMismatch =
                            match tryInt a "width", tryInt a "height", tryInt inv "width", tryInt inv "height" with
                            | Some w, Some h, Some iw, Some ih when (w, h) <> (iw, ih) ->
                                [ issue Warning "M007" id (sprintf "Manifest dimensions %dx%d differ from decoded %dx%d" w h iw ih) ]
                            | _ -> []
                        shaMismatch @ dimMismatch
            shaIssues @ recordIssues @ statusIssues @ pathIssues)
    dupes @ perAsset

let private exemptions (docs: Documents) =
    docs.config
    |> Option.map (fun c -> items c "unregisteredExemptions" |> List.choose (fun e -> tryString e "pathPrefix"))
    |> Option.defaultValue []

let isExempt (docs: Documents) (path: string) =
    exemptions docs |> List.exists (fun prefix -> path.StartsWith(prefix, StringComparison.Ordinal))

let inventoryIssues (docs: Documents) =
    let registered =
        items docs.manifest "assets" |> List.choose (fun a -> tryString a "sha256") |> Set.ofList
    let assets = items docs.inventory "assets"
    let perFile =
        assets
        |> List.collect (fun a ->
            let path = (tryString a "path").Value
            let sha = (tryString a "sha256").Value
            [ if not (registered.Contains sha) && not (isExempt docs path) then
                  issue Warning "I001" path "Image is not registered in asset-manifest.json"
              if tryString a "integrity" = Some "decode-failed" then
                  issue Error "I002" path "Image failed to decode"
              if tryString a "integrity" = Some "decoded-with-warnings" then
                  issue Warning "I006" path "Decoded with integrity warnings"
              if tryBool a "extensionMismatch" = Some true then
                  issue Warning "I003" path (sprintf "Extension .%s does not match %s content" (tryString a "extension" |> Option.defaultValue "") (tryString a "format").Value) ])
    let dupes =
        inventoryBySha docs
        |> Map.toList
        |> List.filter (fun (_, xs) -> List.length xs > 1)
        |> List.map (fun (sha, xs) ->
            issue Warning "I004" sha (sprintf "Identical bytes at %s" (xs |> List.map (fun x -> (tryString x "path").Value) |> String.concat ", ")))
    perFile @ dupes

let queueIssues (docs: Documents) =
    let tasks = items docs.queue "assets"
    let taskIds = tasks |> List.map idOf |> Set.ofList
    let manifestIds = items docs.manifest "assets" |> List.map idOf |> Set.ofList
    let manifestShas = items docs.manifest "assets" |> List.choose (fun a -> tryString a "sha256") |> Set.ofList
    let dupes = duplicates (tasks |> List.map idOf) |> List.map (fun id -> issue Error "Q001" id "Duplicate queue ID")
    let perTask =
        tasks
        |> List.collect (fun t ->
            let id = idOf t
            [ match tryString t "status" with
              | Some s when workflowStates.Contains s -> ()
              | other -> issue Error "Q002" id (sprintf "Status %A is not a workflow state" other)
              for r in strings t "records" do
                  // Existing convention: a record is either a manifest ID or a path under docs/art.
                  if r.EndsWith(".md", StringComparison.Ordinal) then
                      if not (File.Exists(Path.Combine(docs.root, "docs", "art", r))) then
                          issue Error "Q006" id (sprintf "Record file %s does not exist" r)
                  elif not (manifestIds.Contains r) then
                      issue Error "Q003" id (sprintf "Record %s is not in the manifest" r)
              match tryString t "sha256" with
              | Some s when not (manifestShas.Contains s) -> issue Warning "Q004" id "Queue sha256 is not in the manifest"
              | _ -> ()
              for d in strings t "dependencies" do
                  if not (taskIds.Contains d) then issue Warning "Q005" id (sprintf "Dependency %s is not a queue ID" d) ])
    dupes @ perTask

let approvalIssues (docs: Documents) =
    let taskIds = items docs.queue "assets" |> List.map idOf |> Set.ofList
    let manifestIds = items docs.manifest "assets" |> List.map idOf |> Set.ofList
    docs.approvals
    |> Option.map (fun ap ->
        items ap "decisions"
        |> List.collect (fun d ->
            [ match tryString d "asset" with
              | Some a when not (taskIds.Contains a) -> issue Error "A001" a "Approval refers to unknown queue asset"
              | _ -> ()
              match tryString d "record" with
              | Some r when not (manifestIds.Contains r) -> issue Error "A002" r "Approval refers to unknown manifest record"
              | _ -> () ]))
    |> Option.defaultValue []

let private validBox (node: JsonNode) =
    match node with
    | :? JsonArray as a when a.Count = 4 ->
        let v = a |> Seq.map (fun n -> n.GetValue<float>()) |> Seq.toArray
        v |> Array.forall (fun x -> x >= 0.0 && x <= 1.0) && v[0] < v[2] && v[1] < v[3]
    | null -> true
    | _ -> false

let qaIssues (docs: Documents) =
    match docs.qa with
    | None -> [ issue Warning "R000" "qa-register.json" "QA register not found" ]
    | Some qa ->
        let entries = items qa "entries"
        let bySha = inventoryBySha docs
        let manifestIds = items docs.manifest "assets" |> List.map idOf |> Set.ofList
        let taskIds = items docs.queue "assets" |> List.map idOf |> Set.ofList
        let defectIds = entries |> List.collect (fun e -> items e "defects" |> List.choose (fun d -> tryString d "id"))
        let covered = entries |> List.choose (fun e -> tryString e "sha256") |> Set.ofList
        let perEntry =
            entries
            |> List.collect (fun e ->
                let id = tryString e "assetId" |> Option.defaultValue "<missing assetId>"
                [ match tryString e "sha256" with
                  | Some s when bySha.ContainsKey s -> ()
                  | _ -> issue Error "R001" id "QA entry SHA-256 is not in the inventory"
                  if not (manifestIds.Contains id) then issue Error "R002" id "QA entry assetId is not in the manifest"
                  match e["assignment"] |> Option.ofObj |> Option.bind (fun a -> tryString a "confidence") with
                  | Some c when not (confidences.Contains c) -> issue Error "R007" id (sprintf "Invalid confidence %s" c)
                  | _ -> ()
                  for t in (e["assignment"] |> Option.ofObj |> Option.map (fun a -> strings a "candidateTasks") |> Option.defaultValue []) do
                      if not (taskIds.Contains t) then issue Error "R008" id (sprintf "Candidate task %s is not in the queue" t)
                  for d in items e "defects" do
                      let did = tryString d "id" |> Option.defaultValue "<missing defect id>"
                      if not (severities.Contains(tryString d "severity" |> Option.defaultValue "")) then
                          issue Error "R004" did "Invalid severity"
                      if not (remediations.Contains(tryString d "remediation" |> Option.defaultValue "")) then
                          issue Error "R004" did "Invalid remediation class"
                      if not (validBox d["bbox"]) then issue Error "R005" did "Bounding box must be [x0,y0,x1,y1] within 0–1" ])
        let dupeDefects = duplicates defectIds |> List.map (fun d -> issue Error "R003" d "Duplicate defect ID")
        let uncovered =
            items docs.inventory "assets"
            |> List.filter (fun a -> not (isExempt docs (tryString a "path").Value))
            |> List.filter (fun a -> not (covered.Contains (tryString a "sha256").Value))
            |> List.map (fun a -> issue Error "R006" (tryString a "path").Value "Inventoried image has no QA entry (inspected or explicitly blocked)")
        perEntry @ dupeDefects @ uncovered

let validate (docs: Documents) =
    manifestIssues docs @ inventoryIssues docs @ queueIssues docs @ approvalIssues docs @ qaIssues docs

let format (i: Issue) =
    sprintf "%s %s %s: %s" (match i.level with Error -> "ERROR  " | Warning -> "WARNING") i.code i.subject i.message

/// Loads all governed documents from a repository root.
let load (root: string) =
    let art = Path.Combine(root, "docs", "art")
    let optional name =
        let p = Path.Combine(art, name)
        if File.Exists p then Some(Json.load p) else None
    { root = root
      inventory = Json.load (Path.Combine(art, "artwork-inventory.json"))
      manifest = Json.load (Path.Combine(art, "asset-manifest.json"))
      queue = Json.load (Path.Combine(art, "production-queue.json"))
      approvals = optional "approval-register.json"
      qa = optional "qa-register.json"
      config = optional "reconciliation-config.json" }
