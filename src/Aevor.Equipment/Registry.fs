/// Integrity rules for the equipment registry. Pure over loaded workstream documents.
module Aevor.Equipment.Registry

open System
open System.Text.Json.Nodes
open Aevor.Equipment.Json

type Level =
    | Error
    | Warning

type Issue =
    { level: Level
      code: string
      subject: string
      message: string }

let private issue level code subject message =
    { level = level; code = code; subject = subject; message = message }

let format (i: Issue) =
    sprintf "%s %s %s: %s" (match i.level with Error -> "error" | Warning -> "warning") i.code i.subject i.message

/// Workstream name to identifier prefix. Mirrors equipment-taxonomy.md.
let prefixes =
    Map.ofList
        [ "clothing", "CLO"
          "firearms", "ARM"
          "edged-weapons", "EDG"
          "protective-equipment", "PRO"
          "survival-and-expedition", "EXP"
          "occupational-equipment", "OCC"
          "communications", "COM"
          "medical-and-scientific", "MED"
          "transportation", "TRN"
          "personal-possessions", "PER"
          "security-and-investigation", "SEC"
          "occult-and-ceremonial", "CER"
          "domestic-and-institutional", "DOM"
          "historical-economics", "ECO"
          "character-profiles", "CHP" ]

/// A workstream records file after parsing.
type Workstream =
    { file: string
      document: JsonNode }

let private readableAccess = set [ "full-text-read"; "pages-read"; "excerpt-read" ]
let private strongConfidence = set [ "directly-documented"; "independently-corroborated" ]
let private unsupportedConfidence = set [ "speculative"; "unverified" ]

let private idOf node = tryString "id" node |> Option.defaultValue "<missing id>"

let private collection key (ws: Workstream list) =
    ws |> List.collect (fun w -> items key w.document |> List.map (fun n -> w, n))

let private yearOf (date: string option) =
    date |> Option.bind (fun d -> if d.Length >= 4 then Some(int (d.Substring(0, 4))) else None)

/// Schema violations for every workstream file.
let schemaIssues (schema: JsonNode) (ws: Workstream list) =
    ws
    |> List.collect (fun w ->
        Schema.validate schema schema "" w.document
        |> List.map (fun v -> issue Error "E001" w.file (sprintf "%s %s" (if v.path = "" then "/" else v.path) v.message)))

/// The file name, workstream and prefix must agree with the taxonomy.
let workstreamIssues (ws: Workstream list) =
    let perFile =
        ws
        |> List.collect (fun w ->
            let name = tryString "workstream" w.document |> Option.defaultValue ""
            let prefix = tryString "prefix" w.document |> Option.defaultValue ""
            [ if w.file <> name + ".json" then
                  issue Error "E002" w.file (sprintf "file name must be %s.json" name)
              match prefixes.TryFind name with
              | Some expected when expected <> prefix -> issue Error "E002" w.file (sprintf "prefix must be %s for %s" expected name)
              | _ -> () ])
    let repeated =
        ws
        |> List.choose (fun w -> tryString "workstream" w.document)
        |> List.countBy id
        |> List.filter (snd >> (<) 1)
        |> List.map (fun (name, _) -> issue Error "E002" name "workstream defined by more than one file")
    perFile @ repeated

/// Identifiers defined in a file must carry that file's prefix and be unique across the registry.
let identifierIssues (ws: Workstream list) =
    let kinds = [ "sources"; "equipment"; "priceObservations"; "availabilityObservations"; "relationships" ]
    let defined =
        kinds |> List.collect (fun key -> collection key ws |> List.map (fun (w, n) -> w, idOf n))
    let prefixIssues =
        defined
        |> List.choose (fun (w, id) ->
            let prefix = tryString "prefix" w.document |> Option.defaultValue ""
            let parts = id.Split '-'
            if parts.Length >= 2 && parts[1] <> prefix then
                Some(issue Error "E003" id (sprintf "defined in %s but does not use prefix %s" w.file prefix))
            else
                None)
    let all = defined |> List.map snd
    let profiles = collection "characterProfiles" ws |> List.map (snd >> idOf)
    let duplicates =
        (all @ profiles)
        |> List.countBy id
        |> List.filter (snd >> (<) 1)
        |> List.map (fun (id, n) -> issue Error "E004" id (sprintf "defined %d times" n))
    prefixIssues @ duplicates

/// Every referenced source, equipment record and relationship target must exist.
let referenceIssues (ws: Workstream list) =
    let sources = collection "sources" ws |> List.map (fun (_, n) -> idOf n, n) |> Map.ofList
    let equipment = collection "equipment" ws |> List.map (snd >> idOf) |> Set.ofList
    let checkSource subject sourceId =
        if sources.ContainsKey sourceId then [] else [ issue Error "E005" subject (sprintf "unknown source %s" sourceId) ]
    let checkEquipment code subject equipmentId =
        if equipment.Contains equipmentId then [] else [ issue Error code subject (sprintf "unknown equipment %s" equipmentId) ]
    let citationIssues =
        collection "equipment" ws
        |> List.collect (fun (_, e) ->
            (items "citations" e |> List.collect (fun c -> tryString "sourceId" c |> Option.toList |> List.collect (checkSource (idOf e))))
            @ ([ "manufacturers"; "representativeExamples" ]
               |> List.collect (fun key -> items key e |> List.collect (strings "sourceIds") |> List.collect (checkSource (idOf e)))))
    let priceIssues =
        collection "priceObservations" ws
        |> List.collect (fun (_, p) ->
            (tryString "equipmentId" p |> Option.toList |> List.collect (checkEquipment "E006" (idOf p)))
            @ (tryString "sourceId" p |> Option.toList |> List.collect (checkSource (idOf p))))
    let availabilityIssues =
        collection "availabilityObservations" ws
        |> List.collect (fun (_, a) ->
            (tryString "equipmentId" a |> Option.toList |> List.collect (checkEquipment "E006" (idOf a)))
            @ (strings "sourceIds" a |> List.collect (checkSource (idOf a))))
    let relationshipIssues =
        collection "relationships" ws
        |> List.collect (fun (_, r) ->
            let target = tryString "to" r
            let text = tryString "toText" r |> Option.filter (String.IsNullOrWhiteSpace >> not)
            (tryString "from" r |> Option.toList |> List.collect (checkEquipment "E007" (idOf r)))
            @ (target |> Option.toList |> List.collect (checkEquipment "E007" (idOf r)))
            @ (if target.IsNone && text.IsNone then [ issue Error "E007" (idOf r) "needs a target: to or toText" ] else [])
            @ (if target.IsSome && target = tryString "from" r then [ issue Error "E007" (idOf r) "relates a record to itself" ] else [])
            @ (strings "sourceIds" r |> List.collect (checkSource (idOf r))))
    let profileIssues =
        collection "characterProfiles" ws
        |> List.collect (fun (_, p) ->
            let possessions = tryProp "possessions" p |> Option.map properties |> Option.defaultValue []
            (possessions
             |> List.collect (fun (_, list) ->
                 match list with
                 | :? JsonArray as a -> a |> Seq.toList |> List.choose (tryString "equipmentId")
                 | _ -> [])
             |> List.collect (checkEquipment "E008" (idOf p)))
            @ (strings "sourceIds" p |> List.collect (checkSource (idOf p))))
    citationIssues @ priceIssues @ availabilityIssues @ relationshipIssues @ profileIssues

/// Dates, temporal classes and availability classes must agree.
let chronologyIssues (ws: Workstream list) =
    collection "equipment" ws
    |> List.collect (fun (_, e) ->
        let id = idOf e
        let temporal = tryString "temporalClass" e
        let availability = tryProp "availability" e
        let classification = availability |> Option.bind (tryString "classification")
        let existed = availability |> Option.bind (tryString "existedIn1927")
        let introduced = tryProp "introduction" e |> Option.bind (tryString "date") |> yearOf
        let period = tryProp "productionPeriod" e
        let start = period |> Option.bind (tryString "start") |> yearOf
        let finish = period |> Option.bind (tryString "end") |> yearOf
        [ match temporal, introduced with
          | Some "comparative", Some year when year <= 1927 ->
              issue Error "E009" id (sprintf "comparative record introduced in %d, not after 1927" year)
          | Some t, Some year when t <> "comparative" && year > 1927 ->
              issue Error "E009" id (sprintf "introduced in %d but temporal class is %s" year t)
          | _ -> ()
          match temporal, classification with
          | Some "comparative", Some c when c <> "anachronistic" -> issue Error "E010" id "comparative records must be classified anachronistic"
          | Some t, Some "anachronistic" when t <> "comparative" -> issue Error "E010" id "anachronistic classification requires temporal class comparative"
          | _ -> ()
          match temporal, existed with
          | Some "comparative", Some "yes" -> issue Error "E010" id "comparative records did not exist in 1927"
          | Some t, Some "no" when t <> "comparative" -> issue Error "E010" id (sprintf "%s record cannot have existedIn1927 = no" t)
          | _ -> ()
          match start, finish with
          | Some s, Some f when s > f -> issue Error "E009" id "production period starts after it ends"
          | _ -> ()
          match introduced, start with
          | Some i, Some s when s < i -> issue Warning "W009" id "production starts before the recorded introduction date"
          | _ -> () ])

/// Claims must be backed by sources that were actually read.
let evidenceIssues (ws: Workstream list) =
    let sources = collection "sources" ws |> List.map (fun (_, n) -> idOf n, n) |> Map.ofList
    let access sourceId =
        sources.TryFind sourceId |> Option.bind (tryString "accessLevel") |> Option.defaultValue ""
    let equipmentIssues =
        collection "equipment" ws
        |> List.collect (fun (_, e) ->
            let id = idOf e
            let confidence = tryString "confidence" e |> Option.defaultValue ""
            let cited = items "citations" e |> List.choose (tryString "sourceId")
            let read = cited |> List.filter (access >> readableAccess.Contains) |> List.distinct
            let classification = tryProp "availability" e |> Option.bind (tryString "classification")
            [ if cited.IsEmpty && not (unsupportedConfidence.Contains confidence) then
                  issue Error "E011" id (sprintf "confidence %s needs at least one citation" confidence)
              if strongConfidence.Contains confidence && read.IsEmpty then
                  issue Error "E011" id (sprintf "confidence %s needs a citation to a source that was read, not only a catalog record or search result" confidence)
              if confidence = "independently-corroborated" && read.Length < 2 then
                  issue Error "E011" id "independently-corroborated needs at least two distinct sources that were read"
              if cited.IsEmpty && classification.IsSome && classification <> Some "unverified" then
                  issue Error "E012" id "availability classification has no supporting citation; use unverified"
              match tryString "gameDesignNotes" e with
              | Some note when not (note.Contains("proposal", StringComparison.OrdinalIgnoreCase)) ->
                  issue Warning "W004" id "gameDesignNotes should be labelled as a proposal"
              | _ -> () ])
    let priceIssues =
        collection "priceObservations" ws
        |> List.collect (fun (_, p) ->
            let id = idOf p
            let observation = tryString "observationType" p
            let confidence = tryString "confidence" p |> Option.defaultValue ""
            let notes = tryString "notes" p |> Option.filter (String.IsNullOrWhiteSpace >> not)
            let amount = tryNumber "amount" p
            let high = tryNumber "amountHigh" p
            let year = tryString "date" p |> yearOf
            [ if observation = Some "documented" && not (readableAccess.Contains(access (tryString "sourceId" p |> Option.defaultValue ""))) then
                  issue Error "E013" id "documented price must come from a source that was read"
              if observation = Some "documented" && unsupportedConfidence.Contains confidence then
                  issue Error "E013" id "documented price cannot be speculative or unverified"
              if observation = Some "inferred" && notes.IsNone then
                  issue Error "E013" id "inferred price must explain its derivation in notes"
              if observation = Some "inferred" && strongConfidence.Contains confidence then
                  issue Error "E013" id "inferred price cannot be directly documented or corroborated"
              if amount.IsNone && notes.IsNone then
                  issue Error "E013" id "a price without an amount must explain why in notes"
              match amount, high with
              | Some low, Some h when h < low -> issue Error "E013" id "amountHigh is below amount"
              | _ -> ()
              match year with
              | Some y when y < 1915 || y > 1935 -> issue Warning "W013" id (sprintf "price dated %d is far from 1927" y)
              | _ -> () ])
    let availabilityIssues =
        collection "availabilityObservations" ws
        |> List.collect (fun (_, a) ->
            let confidence = tryString "confidence" a |> Option.defaultValue ""
            let read = strings "sourceIds" a |> List.filter (access >> readableAccess.Contains)
            [ if strings "sourceIds" a |> List.isEmpty && not (unsupportedConfidence.Contains confidence) then
                  issue Error "E012" (idOf a) "availability observation needs a source unless unverified or speculative"
              if strongConfidence.Contains confidence && read.IsEmpty then
                  issue Error "E012" (idOf a) "strong availability confidence needs a source that was read" ])
    let sourceIssues =
        collection "sources" ws
        |> List.collect (fun (_, s) ->
            [ match tryString "url" s, tryString "archivalId" s with
              | None, None -> issue Warning "W005" (idOf s) "source has neither a URL nor an archival identifier"
              | _ -> () ])
    equipmentIssues @ priceIssues @ availabilityIssues @ sourceIssues

/// Merged records must point at a live record, and other records should not point at merged ones.
let mergeIssues (ws: Workstream list) =
    let equipment = collection "equipment" ws |> List.map snd
    let merged =
        equipment |> List.choose (fun e -> tryString "mergedInto" e |> Option.map (fun target -> idOf e, target)) |> Map.ofList
    let known = equipment |> List.map idOf |> Set.ofList
    let targetIssues =
        merged
        |> Map.toList
        |> List.collect (fun (id, target) ->
            [ if not (known.Contains target) then issue Error "E014" id (sprintf "merged into unknown record %s" target)
              elif target = id then issue Error "E014" id "merged into itself"
              elif merged.ContainsKey target then issue Error "E014" id (sprintf "merged into %s, which is itself merged" target) ])
    let referenceWarnings =
        let warnIf subject target =
            match merged.TryFind target with
            | Some survivor -> [ issue Warning "W014" subject (sprintf "refers to merged record %s; use %s" target survivor) ]
            | None -> []
        (collection "relationships" ws
         |> List.collect (fun (_, r) ->
             if merged.ContainsKey(tryString "from" r |> Option.defaultValue "") then []
             else tryString "to" r |> Option.toList |> List.collect (warnIf (idOf r))))
        @ (collection "characterProfiles" ws
           |> List.collect (fun (_, p) ->
               tryProp "possessions" p
               |> Option.map properties
               |> Option.defaultValue []
               |> List.collect (fun (_, list) -> match list with :? JsonArray as a -> a |> Seq.toList |> List.choose (tryString "equipmentId") | _ -> [])
               |> List.collect (warnIf (idOf p))))
    targetIssues @ referenceWarnings

/// Likely duplicates across workstreams. Warnings only: the coordinator decides.
let duplicateIssues (ws: Workstream list) =
    let normalise (s: string) = s.Trim().ToLowerInvariant()
    let shared code describe (keyed: (string * string) list) =
        keyed
        |> List.groupBy fst
        |> List.filter (snd >> List.length >> (<) 1)
        |> List.map (fun (key, ids) -> issue Warning code (ids |> List.map snd |> String.concat ", ") (describe key))
    let sameName =
        collection "equipment" ws
        |> List.choose (fun (_, e) -> tryString "canonicalName" e |> Option.map (fun n -> normalise n, idOf e))
        |> shared "W002" (sprintf "share the canonical name \"%s\"")
    let sameUrl =
        collection "sources" ws
        |> List.choose (fun (_, s) -> tryString "url" s |> Option.map (fun u -> normalise u, idOf s))
        |> shared "W001" (sprintf "share the URL %s")
    let sameLink =
        collection "relationships" ws
        |> List.choose (fun (_, r) ->
            match tryString "from" r, tryString "to" r, tryString "type" r with
            | Some f, Some t, Some k -> Some (sprintf "%s %s %s" f k t, idOf r)
            | _ -> None)
        |> shared "W015" (sprintf "record the same relationship (%s)")
    sameName @ sameUrl @ sameLink

let validate (schema: JsonNode) (ws: Workstream list) =
    let structural = schemaIssues schema ws @ workstreamIssues ws
    // Integrity rules assume well-formed documents; report structure first when it is broken.
    if structural |> List.exists (fun i -> i.level = Error) then
        structural
    else
        structural
        @ identifierIssues ws
        @ referenceIssues ws
        @ chronologyIssues ws
        @ evidenceIssues ws
        @ mergeIssues ws
        @ duplicateIssues ws
