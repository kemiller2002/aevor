// WEB-ENG-09/10: what the first evening is planned to ask, and the invitation
// a GM can copy. Single-sourced so the Play Aevor pages and the Warehouse
// page cannot disagree. Page fragments place them with {{warehouse-asks}} and
// {{invitation}}.
//
// Every figure is the Warehouse trial TARGET (rechecked 2026-12-27 against
// Playtest Edition 1: three to six players, 90-120 minutes, six premade
// characters made for it, one d20 per player, separate World and Agency
// decks). No group has been observed,
// so nothing here is stated as a result. The six trial roles are not named:
// WEB-ENG-05 keeps trial roles distinct and naming them is an open owner
// question. No date, download or link to internal material appears.
open System

type Ask = { Term: string; Detail: string }

let asks =
    [ { Term = "Players"; Detail = "Three to six, and one person to run the game." }
      { Term = "Time at the table"; Detail = "One evening. The target is 90 to 120 minutes. No group has been timed yet." }
      { Term = "Characters"; Detail = "Six premade roles to choose from. Anyone who would sooner make their own needs about fifteen minutes." }
      { Term = "On the table"; Detail = "One twenty-sided die for each player (the GM can share with a player), pencils, sketch paper and two decks of cards." }
      { Term = "To learn beforehand"; Detail = "Players would learn at the table with a short rules sheet. That plan still needs a trial." }
      { Term = "Preparation for the GM"; Detail = "Not yet measured. Allow time to read the scenario, print the materials and cut out the cards." }
      { Term = "The kit"; Detail = "Not available yet, and no date has been set." } ]

let private enc (text: string) = Net.WebUtility.HtmlEncode text

let asksMarkup =
    asks
    |> List.map (fun a -> $"<div><dt>{enc a.Term}</dt><dd>{enc a.Detail}</dd></div>")
    |> String.concat "\n"
    |> sprintf "<dl class=\"aevor-asks\">\n%s\n</dl>\n<p class=\"aevor-dossier__caveat\">These are targets for a trial that has not been run with a group. They will change when it has.</p>"

// The premise is the draft in the requirements (WEB-ENG-10); the second
// paragraph is the bounded ask from the adoption review.
let invitation =
    [ "Who’s up for a mystery in Chicago, 1927? A warehouse worker hasn’t come home. His sister heard him calling through a warehouse door. When they opened it, nobody was there. Who would you bring to look for him?"
      "Would you try one evening alongside our regular game when the kit is ready? We’d need three to six players and a GM. The target is 90 to 120 minutes." ]

let playerPagePath = "adventures/the-warehouse-that-remembered/"

let invitationMarkup =
    let lines = invitation |> List.map (fun l -> $"<p>{enc l}</p>") |> String.concat "\n"
    $"""<div class="aevor-invitation" role="group" aria-label="Invitation text to copy">
{lines}
</div>"""


// No release switch in the environment. A future approval must identify the
// player edition and its exact bytes. The deployment verifier still forbids downloads.
type KitState = Preview | Withdrawn | ApprovedPlayerEdition of version:string * digest:string

let kitMarkup state version (bytes: byte[]) =
    match state with
    | ApprovedPlayerEdition (approved, digest)
        when bytes.Length > 0 && approved = version && not (String.IsNullOrWhiteSpace version)
             && Convert.ToHexString(Security.Cryptography.SHA256.HashData bytes) = digest ->
        """<a download href="{{root}}starter/player.pdf">Player starter</a>"""
    | _ -> """<p>The kit is unavailable. <a href="{{root}}start/scene/">Try the solo scene</a> while you explore Aevor.</p>"""

let fillStart (content: string) =
    content.Replace("{{warehouse-asks}}", asksMarkup).Replace("{{invitation}}", invitationMarkup)
        .Replace("{{player-kit}}", kitMarkup Preview "" [||])
