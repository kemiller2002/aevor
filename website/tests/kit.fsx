#load "../start.fsx"
open System
open Start
let sample = Text.Encoding.UTF8.GetBytes "synthetic player fixture"
let approval = ApprovedPlayerEdition ("trial", Convert.ToHexString(Security.Cryptography.SHA256.HashData sample))
for state,version,bytes,expected in
    [ Preview,"trial",sample,false
      approval,"trial",sample,true
      approval,"old",sample,false
      approval,"trial",[|0uy|],false
      Withdrawn,"trial",sample,false ] do
    let html = kitMarkup state version bytes
    if html.Contains("download") <> expected || html.Contains("starter/player.pdf") <> expected
       || html.Contains("start/scene/") = expected then failwith "Wrong player kit state"
printfn "PASS five synthetic player kit states"
