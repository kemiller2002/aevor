// PX02 (WEB-PX-CHR-001..011): the central recurring characters, single-sourced.
// The roster page, each dossier, the section navigation and the route list
// are all rendered from these records, so a character's name, role and hook
// cannot disagree between pages.
//
// Copy: docs/website/player-facing-copy-and-page-specification.md section 5.
// Identity, signature marks and margin notes: docs/art/recurring-character-bible.md
// (central ensemble, owner direction 2026-12-05; living details confirmed OR-13).
// These are recurring characters, not playable builds: no ages beyond the
// copy, no statistics, no portraits until a portrait is publication-approved.
open System

type Link = { Label: string; Path: string }

type Character =
    { Slug: string
      Name: string
      Role: string
      Hook: string            // one sentence on the roster
      Description: string     // meta description
      Lead: string
      PersonHeading: string
      Person: string
      Notices: string
      Moment: string
      Look: string            // the bible's signature mark, in plain words
      Note: string            // the specification's margin note
      Pronoun: string         // "she" / "he", for the "What … notices" heading
      Next: Link list }

let hiddenKnowledge = { Label = "Read Hidden knowledge"; Path = "world/hidden-knowledge/" }
let howItPlays = { Label = "See how the game plays"; Path = "play/" }
let chicago = { Label = "Explore Chicago, 1927"; Path = "world/chicago/" }
let theWorld = { Label = "Explore the world"; Path = "world/" }

let roster : Character list =
    [ { Slug = "eleanor-voss"
        Name = "Eleanor Voss"
        Role = "Electrical engineer"
        Hook = "She wants to know why an instrument is giving a reading that should be impossible."
        Description = "Eleanor Voss, an electrical engineer whose curiosity leads her toward impossible signals."
        Lead = "An impossible reading is not an explanation. It is the beginning of an experiment."
        PersonHeading = "The person behind the instruments"
        Person = "Eleanor is an electrical engineer who finds satisfaction in understanding how things work. She keeps a cloth-bound log of unusual radio signals, talks to distant strangers late at night and repairs neighbors’ wireless sets for coffee. Her humor is dry, her questions precise and her patience with vague answers limited."
        Notices = "Electrical measurements, unusual transmissions and experimental circuits are familiar territory to her. When something refuses to behave as expected, she can compare observations, test a hypothesis and warn her companions about a risk that others might miss."
        Moment = "Imagine a radio receiver producing a signal no one can identify. You might declare, “I want to find out whether the signal is coming from the receiver itself or somewhere else.” You do not have to describe every electrical test. Eleanor’s competence informs a reasonable method, and the game resolves what remains uncertain."
        Look = "A burgundy cloche over a chestnut bob."
        Note = "She taps rhythms in Morse when she is thinking."
        Pronoun = "she"
        Next = [ hiddenKnowledge; howItPlays ] }
      { Slug = "jack-mercer"
        Name = "Jack Mercer"
        Role = "Private investigator"
        Hook = "He listens to the people others overlook and follows the details that do not fit."
        Description = "Meet Jack Mercer, the young private investigator and former newspaper researcher."
        Lead = "Every story leaves something behind. Jack would like to know what."
        PersonHeading = "The person behind the notebook"
        Person = "At twenty-four, Jack is a former newspaper researcher working as a private investigator. He collects matchbooks from the places he visits and remembers the stories attached to them. He trains at a boxing gym for footwork, does the newspaper crossword in ink and is forever writing something down, even halfway through a conversation."
        Notices = "Witnesses, conflicting accounts, records and small details can matter as much as an obvious clue. Jack’s approach is to ask questions, listen and compare what people say with what the evidence permits."
        Moment = "Two witnesses give different accounts of the same event. You could ask Jack to find the point at which their stories diverge. His investigative experience helps determine how he proceeds; you decide whose account to pursue and what risks to take."
        Look = "A brown fedora worn tipped back, and a notebook in hand."
        Note = "The notebook is rarely out of reach."
        Pronoun = "he"
        Next = [ chicago; howItPlays ] }
      { Slug = "isaiah-brooks"
        Name = "Isaiah Brooks"
        Role = "Pianist and bandleader"
        Hook = "He hears patterns in music and conversation, and knows how much can depend on the right introduction."
        Description = "Meet Isaiah Brooks, pianist, bandleader and perceptive social intermediary."
        Lead = "A pause in the music can tell you as much as the note that follows."
        PersonHeading = "The person behind the spectacles"
        Person = "Isaiah is a pianist and bandleader whose life extends well beyond the stage. He cooks Sunday dinners for friends in the band, collects phonograph records and plays chess by mail. He has a warm, wry sense of humor and is difficult to rush."
        Notices = "He pays attention to timing, tension, rhythm and relationships. A conversation may reveal an opening long before a confrontation becomes necessary. His knowledge of people can help the group find an introduction, recognize a change of mood or approach a problem from another direction."
        Moment = "A reluctant contact seems more willing to talk to one person than another. You might ask Isaiah to establish what the contact is worried about before deciding whether to seek their help. No mind reading is implied; he works with what can reasonably be observed."
        Look = "Round wire spectacles and an immaculate three-piece suit."
        Note = "When he has reached a decision, he often polishes his spectacles while the others catch up."
        Pronoun = "he"
        Next = [ theWorld; howItPlays ] }
      { Slug = "isabel-reyes"
        Name = "Isabel Reyes"
        Role = "Architectural draftswoman"
        Hook = "She studies the spaces people take for granted and notices when the measurements stop making sense."
        Description = "Meet Isabel Reyes, an architectural draftswoman who sees the relationships within a space."
        Lead = "A building should make sense from more than one point of view."
        PersonHeading = "The person behind the drawings"
        Person = "Isabel fills sketchbooks with doorways, stairs and rooflines. She prefers cycling across the city to waiting for a streetcar, enjoys dancing the Charleston and is quick to challenge an engineer’s assumptions. She often forgets the pencil behind her ear."
        Notices = "Plans, dimensions and physical relationships give her a way of understanding a place. She can study an unfamiliar building, compare its layout with what people expect and recognize when a measurement deserves a second look."
        Moment = "A corridor appears longer on a sketch than it does when walked. You might ask Isabel to determine whether the discrepancy comes from an inaccurate plan or something about the space itself. Her expertise informs the method; you decide whether to investigate further."
        Look = "Gold drop earrings, and rolled drawings under one arm."
        Note = "She owns her drawing instruments and survey notebook."
        Pronoun = "she"
        Next = [ chicago; hiddenKnowledge ] }
      { Slug = "lillian-chen"
        Name = "Dr. Lillian Chen"
        Role = "Physician and researcher"
        Hook = "She looks for evidence, protects her patients and refuses to mistake an unexplained symptom for an explanation."
        Description = "Meet Dr. Lillian Chen, a physician and researcher who approaches anomalies through observation and care."
        Lead = "Before deciding what has happened, find out who needs help."
        PersonHeading = "The person behind the physician’s bag"
        Person = "Lillian is a physician who is fiercely protective of her patients. She grows herbs in a fire-escape garden, plays tennis with unusual determination and reads detective novels to check their medicine. She collects fountain pens and does not lend them."
        Notices = "Clinical observation, physiology and medical research help her distinguish immediate concerns from unresolved questions. She can examine an unusual symptom, assess what someone needs and recognize when more evidence is necessary. No unverified supernatural ability is implied."
        Moment = "A companion becomes pale after an unfamiliar event. You might ask Lillian to assess their condition and determine what immediate assistance they need. The character knows the appropriate technique; you decide whether the group remains, seeks help or changes its plans."
        Look = "Slim, round gold-rimmed spectacles and a physician’s bag."
        Note = "Her concern for the person comes before the mystery."
        Pronoun = "she"
        Next = [ hiddenKnowledge; howItPlays ] }
      { Slug = "edmund-hale"
        Name = "Professor Edmund Hale"
        Role = "Retired professor of comparative history"
        Hook = "He brings a lifetime of scholarship and the willingness to change his mind when the evidence changes."
        Description = "Meet Professor Edmund Hale, retired professor of comparative history and mentor."
        Lead = "The value of a lifetime of learning is knowing when to reconsider what you believe."
        PersonHeading = "The person behind the books"
        Person = "Edmund is a retired professor of comparative history. He keeps bees, watches birds through battered field glasses, makes terrible puns on purpose and still answers letters from former students. He is gentle, curious and stubborn, but willing to change his mind when the evidence does."
        Notices = "Historical accounts can preserve similarities, disagreements and forgotten questions. Edmund can compare records, identify the limits of an explanation and help the group distinguish an old assertion from reliable evidence."
        Moment = "A newly discovered account resembles something described in a much older text. You might ask Edmund to determine whether the similarity is meaningful. His scholarship helps him examine the evidence; you decide how much trust to place in the resulting hypothesis."
        Look = "A full white beard; a flat cap outdoors, half-moon reading glasses indoors."
        Note = "He lifts his reading glasses to his forehead when he wants to look closely at something important."
        Pronoun = "he"
        Next = [ theWorld; hiddenKnowledge ] } ]

let characterPath (c: Character) = $"characters/{c.Slug}/"

// Placeholders the generator fills, as in hand-written page fragments.
let rootToken = "{{root}}"
let localNavToken = "{{local-nav}}"

let private enc (text: string) = Net.WebUtility.HtmlEncode text

let private linkTo (link: Link) primary =
    let variant = if primary then " data-forma-variant=\"primary\"" else ""
    $"""<a class="forma-button"{variant} href="{rootToken}{link.Path}">{enc link.Label}</a>"""

let private actions (links: Link list) =
    links
    |> List.mapi (fun i link -> linkTo link (i = 0))
    |> String.concat ""
    |> sprintf "<div class=\"forma-actions\">%s</div>"

// The roster: an opening, then a curated list of the people (not uniform
// cards), each a real link labelled with name, role and hook.
let rosterPage =
    let entries =
        roster
        |> List.map (fun c ->
            $"""<li><a href="{rootToken}{characterPath c}"><span class="aevor-roster__name">{enc c.Name}</span><span class="aevor-roster__role">{enc c.Role}</span><span class="aevor-roster__hook">{enc c.Hook}</span></a></li>""")
        |> String.concat "\n"
    $"""<section class="forma-section aevor-characters" aria-labelledby="characters-title">
<header class="forma-prose aevor-opening aevor-opening--hanging">
<p class="forma-eyebrow">The characters</p>
<h1 id="characters-title">Six different ways to see the world.</h1>
<p class="forma-lead">Not every discovery begins with a sword drawn or a spell spoken. Sometimes it begins with a question no one else thought to ask.</p>
<p>Aevor is about capable people confronted with extraordinary circumstances. Their professions, interests, relationships and decisions shape what they notice and what they can do. These are six recurring faces of the world, each with a different way of approaching the unknown.</p>
</header>
<nav class="aevor-roster" aria-labelledby="roster-title">
<p class="forma-eyebrow" id="roster-title">The recurring characters</p>
<ol>
{entries}
</ol>
</nav>
<div class="forma-prose aevor-roster__note">
<p>These are recurring Aevor characters. Playable character sheets will be provided only when their rules and builds are ready.</p>
{actions [ howItPlays; theWorld ]}
</div>
</section>"""

// The other characters, as related reading after the dossier's context.
let private others (current: Character) =
    let item path label isCurrent =
        let mark = if isCurrent then " aria-current=\"page\"" else ""
        $"""<li><a href="{rootToken}{path}"{mark}>{enc label}</a></li>"""
    let entries =
        roster |> List.map (fun c -> item (characterPath c) c.Name (c.Slug = current.Slug))
    item "characters/" "All characters" false :: entries |> String.concat "\n"

// A dossier: an opening, three editorial sections, then a context rail and
// the other characters. Two regions, in reading order at every width: on
// narrow screens the rail and the list follow the dossier, so the name and
// lead open the page (WEB-PX-LAY-003/005). No portrait slot is reserved
// (WEB-PX-CHR-005); the rail gives the recognisable identity in words.
let dossierPage (c: Character) =
    $"""<div class="aevor-dossier">
<article class="aevor-dossier__body forma-prose">
<header class="aevor-opening aevor-opening--hanging">
<p class="forma-eyebrow">Character dossier / {enc c.Role}</p>
<h1>{enc c.Name}</h1>
<p class="forma-lead">{enc c.Lead}</p>
</header>
<h2 id="person">{enc c.PersonHeading}</h2>
<p>{enc c.Person}</p>
<h2 id="notices">What {c.Pronoun} notices</h2>
<p>{enc c.Notices}</p>
<section class="aevor-scene" aria-labelledby="moment">
<p class="forma-eyebrow">An example of play, not an event in the story</p>
<h2 id="moment">A moment at the table</h2>
<p>{enc c.Moment}</p>
</section>
{actions c.Next}
</article>
<aside class="aevor-dossier__rail" aria-labelledby="glance-title">
<p class="forma-eyebrow" id="glance-title">At a glance</p>
<dl>
<dt>Calling</dt><dd>{enc c.Role}</dd>
<dt>Usual look</dt><dd>{enc c.Look}</dd>
<dt>Margin note</dt><dd>{enc c.Note}</dd>
<dt>At the table</dt><dd>A recurring character. A playable sheet will follow when the rules and builds are ready.</dd>
</dl>
</aside>
<nav class="aevor-dossier__others" aria-labelledby="others-title">
<p class="forma-eyebrow" id="others-title">The characters</p>
<ul>
{others c}
</ul>
</nav>
</div>"""
