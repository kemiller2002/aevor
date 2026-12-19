// WEB-ENG-09/10: what the first evening is planned to ask, and the invitation
// a GM can copy. Single-sourced so the Play Aevor pages and the Warehouse
// page cannot disagree. Page fragments place them with {{warehouse-asks}} and
// {{invitation}}.
//
// Every figure is the Warehouse trial TARGET (design/playtest candidate,
// rechecked 2026-12-19: three to six sheets of six, 90-120 minutes, one d20
// per player, separate World and Agency decks). No group has been observed,
// so nothing here is stated as a result. The six trial roles are not named:
// WEB-ENG-05 keeps trial roles distinct and naming them is an open owner
// question. No date, download or link to internal material appears.
open System

type Ask = { Term: string; Detail: string }

let asks =
    [ { Term = "Players"; Detail = "Three to six, and one person to run the game." }
      { Term = "Time at the table"; Detail = "One evening. The target is 90 to 120 minutes. No group has been timed yet." }
      { Term = "Characters"; Detail = "Six premade roles to choose from. Nobody builds a character first." }
      { Term = "On the table"; Detail = "One twenty-sided die for each player, and two decks of cards." }
      { Term = "To learn beforehand"; Detail = "Nothing, for players. That is the intent, and it has not been tried with a new group." }
      { Term = "Preparation for the GM"; Detail = "Not yet measured." }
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
    [ "Who’s up for a mystery in Chicago, 1927? A dockworker hasn’t come home. His sister heard him calling through a warehouse door. When they opened it, nobody was there. Who would you bring to look for him?"
      "One evening, nothing to learn first, and it doesn’t replace our game." ]

let playerPagePath = "adventures/the-warehouse-that-remembered/"

let invitationMarkup =
    let lines = invitation |> List.map (fun l -> $"<p>{enc l}</p>") |> String.concat "\n"
    $"""<div class="aevor-invitation" role="group" aria-label="Invitation text to copy">
{lines}
</div>"""

let fillStart (content: string) =
    content.Replace("{{warehouse-asks}}", asksMarkup).Replace("{{invitation}}", invitationMarkup)
