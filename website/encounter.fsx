// WEB-ENG-02..04: "The drawing on the table", a narrated sample scene with
// scripted branches. One opening, five first actions, two further decisions
// each (ten paths), ten endings. Static pages, no script, no dice.
//
// Draft fiction for editorial review. Source: design/setting/an-open-door.md
// and the suggested opening and branching plan in
// docs/website/visitor-to-play-requirements.md. Kept apart from Isaiah's
// oilskin passage and from The Warehouse That Remembered.
//
// Editorial constraints the copy observes:
//   - the friend stays unnamed; what is behind the door is never explained;
//   - nothing here states a rule about doors, drawings or thresholds: each
//     page reports what was seen once, in one apartment;
//   - no first action is a mistake: every path gains something and costs
//     something, and each ending says what another person might have done;
//   - titles, descriptions, paths and link text name the action taken and
//     never what came of it (tests/visitor-to-play.mjs enforces this against
//     tests/visitor-to-play.matrix.json).
open System

type Ending =
    { Slug: string
      Action: string          // the link text of the decision
      Heading: string
      Body: string list       // paragraphs
      Changed: string
      Unknown: string
      Otherwise: string }

type Step =
    { Slug: string
      Action: string
      Heading: string
      Body: string list
      Endings: Ending list }

type ScenePage = { Path: string; Title: string; Description: string; Markup: string }

let sceneName = "The drawing on the table"
let scenePath = "start/scene/"

let opening =
    [ "You are Isabel Reyes, an architectural draftswoman. It is an evening in Chicago, 1927, and you have climbed three flights to see a friend who sounded strange on the telephone. Her apartment door was standing open when you reached the landing."
      "“Leave it open, Isabel.”"
      "Your friend has packed a bag. She tells you she’s going somewhere without doors. When you ask what she means, she draws a door on the back of a receipt and puts it on the table."
      "The paper lies still. The little brass knob turns." ]

let steps =
    [ { Slug = "examine"
        Action = "Examine the drawing"
        Heading = "You examine the drawing"
        Body =
          [ "You bend until your eye is level with the tabletop. The receipt lies flat. You can see the weave of the tablecloth under its curled corner, and neither of them moves."
            "The pencil does. Along the hinge side the line bows toward you, the way a door bows when someone leans a shoulder against the far side, and then it eases back."
            "You have drawn ten thousand doors. None of them had a far side."
            "Behind you, your friend buckles the bag. The door to the landing stands open, as she asked." ]
        Endings =
          [ { Slug = "mark"
              Action = "Mark the hinge"
              Heading = "You mark the hinge"
              Body =
                [ "You take the pencil from behind your ear and put a small tick where the hinge line meets the frame, the way you would mark a datum before measuring a wall. You lay your pocket scale beside it and wait."
                  "The line bows again. Your tick stays where you put it. The line travels past it by the width of a pencil lead, holds while you count four, and returns. It does this three times, and the distance does not change."
                  "“Isabel.” Your friend is in the doorway with the bag on her shoulder. “I can’t stay while you do that.”"
                  "You write the figure in the margin of the receipt. When you look up, the landing is empty and the door is still open." ]
              Changed = "You hold a marked receipt and a measurement that repeated three times. Your friend has gone down the stairs without you."
              Unknown = "What leans on the far side of a pencil line, and whether it would lean on a door somebody else drew."
              Otherwise = "Someone else might have put the pencil down when she spoke, or asked her for five minutes and gone down with her afterward." }
            { Slug = "watch"
              Action = "Watch the real doorway"
              Heading = "You watch the real doorway"
              Body =
                [ "If the drawn hinge is moving, you want to know what the real one is doing. You straighten and watch the apartment door: four panels, standing open against the wall, with a hand’s width of landing light along its edge."
                  "On the table the pencil line bows. In the doorway nothing moves. The door does not stir on its hinges and the light on the landing does not change. You watch through three more, and each time the real door stays exactly where it is."
                  "Your friend has come to stand beside you. “It never does anything there,” she says. “Not while it’s open. I’ve watched it for two days.”"
                  "“I’ve watched it for five minutes,” you say, “and I’d sign my name to that.” She laughs, the first time tonight, and picks up the bag. You press the receipt flat in your sketchbook and carry it down behind her." ]
              Changed = "Two people have now watched the open door do nothing while the drawing moved. Your friend is no longer the only witness, and you leave together with the receipt."
              Unknown = "What that door would do shut. Neither of you tried it."
              Otherwise = "Someone else might have wanted the other half of the comparison, and reached for the knob." } ] }
      { Slug = "ask"
        Action = "Ask what happened"
        Heading = "You ask what happened"
        Body =
          [ "She does not sit down."
            "“Three nights ago somebody knocked. Late. I thought it was the man from downstairs about the pipes. I asked who it was and nobody answered, and it kept on. Not louder. Just the same.” She looks at the open doorway. “I couldn’t stand it. I opened the door to tell him so.”"
            "“And?”"
            "“Nobody. And it stopped. It stopped the moment the door was open, Isabel. It hasn’t started since, and I haven’t shut a door since either.”"
            "On the table the drawn knob turns a quarter and back." ]
        Endings =
          [ { Slug = "first-knock"
              Action = "Ask about the first knock"
              Heading = "You ask about the first knock"
              Body =
                [ "“Before you opened it. The very first knock. Where were you standing?”"
                  "She has to think. “In the kitchen. No. I was at the closet, putting my coat away. I’d just shut it.” She stops. “I heard it and I thought, that’s the front door. But I was facing the closet.”"
                  "You both look across the room. The closet door is wide open, with a chair set against it to keep it so."
                  "“I never asked myself which door,” she says."
                  "She does not unpack. But she takes the pencil and, under the drawing, writes down the three nights in order, with the hours as near as she can give them, and hands you the receipt." ]
              Changed = "There is now a dated account in her own hand, and a detail she had not noticed until you asked. You have the receipt. She still goes."
              Unknown = "Which door the first knock came from, and whether that matters at all."
              Otherwise = "Someone else might not have pressed a frightened woman for particulars, and had her at the station an hour sooner." }
            { Slug = "help"
              Action = "Help her leave"
              Heading = "You help her leave"
              Body =
                [ "You ask nothing else. You fold what is lying over the chair, find her other glove, and ask only where she has put the money for the ticket."
                  "“South,” she says, as if you had asked that instead. “Somewhere a person can live on a porch.”"
                  "You carry the bag. She goes out first and does not touch the door, and neither do you. The receipt is still on the table where she put it. Whatever it does after you reach the stairs, you are not there to hear."
                  "On the street she takes the bag from you and holds your hand a moment longer than she needs to." ]
              Changed = "She leaves an hour sooner than she would have alone, and she knows you believed her without asking for proof. The receipt stays on the table of an unlocked apartment."
              Unknown = "Nearly everything. You heard her account once and did not question it."
              Otherwise = "Someone else might have slipped the receipt into a pocket on the way out, and had to decide later whether to say so." } ] }
      { Slug = "tear"
        Action = "Tear the receipt"
        Heading = "You tear the receipt"
        Body =
          [ "You pick it up before she can stop you and tear it straight across, through the middle of the door. It tears like any paper. You have half a door in each hand: the knob on one piece, the hinges on the other. The drawing as she made it is gone."
            "For a breath there is nothing."
            "Then the knocking starts. It is small and even, like a knuckle on wood heard through a wall, and it comes from your left hand, from the piece with the hinges. The piece with the knob is only paper."
            "“That’s it,” your friend says quietly. “That’s the sound.”" ]
        Endings =
          [ { Slug = "keep"
              Action = "Keep that scrap"
              Heading = "You keep the scrap"
              Body =
                [ "You put the quiet half on the table. The other you fold once, hinges inward, and slide into the back of your sketchbook. The knocking goes on under the cover, muffled and patient."
                  "“You’re taking it with you,” your friend says."
                  "“Somebody ought to know where it is.”"
                  "She looks at you for a long moment and shoulders the bag. At the door she steps wide around you, and on the stairs she goes first, quickly, so that you are never behind her."
                  "On the landing you can feel it through the cover against your palm, like a pulse that is not yours." ]
              Changed = "You are carrying half a drawing that knocks. Your friend leaves keeping the width of the stairs between you, and nobody will see that door whole again."
              Unknown = "Whether it is knocking to come in, to get out, or for no reason a person would recognize. Whether it stops."
              Otherwise = "Someone else might have asked her before deciding, since she is the one it followed." }
            { Slug = "leave-both"
              Action = "Leave both behind"
              Heading = "You leave both pieces behind"
              Body =
                [ "You set the two pieces on the table a hand apart and step back. The knocking keeps on from the one, steady and unhurried."
                  "“Don’t take it,” she says. “Please. I don’t want it going anywhere with either of us.”"
                  "You pick up her bag instead. She takes her coat. Neither of you touches the door on the way out. The sound follows you as far as the first landing, getting smaller, and then there is only the building: a radio somewhere, a pan in a sink."
                  "On the street she says, “It’ll still be at it when the landlord lets himself in.” Neither of you has an answer to that." ]
              Changed = "The drawing is destroyed, and its halves lie in an unlocked apartment, one of them still sounding. You and your friend leave together with nothing in your hands."
              Unknown = "How long it goes on with nobody listening, and who finds it."
              Otherwise = "Someone else might have stopped on the way down to tell somebody in the building." } ] }
      { Slug = "leave"
        Action = "Leave with her"
        Heading = "You leave with her"
        Body =
          [ "“Then let’s go,” you say, and pick up the bag before she can. She looks at you as though she had a speech ready and has been excused from giving it."
            "She leaves the receipt where it lies. You go out past the open door without touching it and down to the turn of the stairs. The stairwell is open all the way to the ground floor. You can see the tiles of the hall, and the street door propped wide with a brick. Her doing, you realize."
            "The drawing is upstairs now, on the table, with whatever it could have told you."
            "On the second landing a kettle is starting to sing. Somebody is at home directly under your friend’s apartment." ]
        Endings =
          [ { Slug = "warn"
              Action = "Warn a neighbor"
              Heading = "You warn a neighbor"
              Body =
                [ "You rap on the frame, not the door. You notice yourself choosing. An old man in shirtsleeves looks out, and you tell him the tenant upstairs is going away, that her door is unlocked and standing open, and that she would take it kindly if nobody shut it. Said aloud, it sounds foolish."
                  "He considers the two of you and the bag. “She’s had it open three days,” he says. “I wondered. My wife said shut it for her, and I said leave a person’s door alone.” He nods to your friend. “I’ll see it’s left.”"
                  "Your friend has stood rigid the whole time, one hand on the rail. When he has gone back in she lets out a breath. “Now he’s in it. You’ve put him in it.”"
                  "“He was already underneath it,” you say. Neither of you is sure that is an answer." ]
              Changed = "A neighbor has promised to leave the door open, without knowing why. Your friend is on her way out, and not certain you should have spoken."
              Unknown = "Whether his promise protects him or involves him, and what he heard through his ceiling on those three nights. You did not ask."
              Otherwise = "Someone else might have told him a great deal more, or walked past the kettle and said nothing." }
            { Slug = "street"
              Action = "Get her into the street"
              Heading = "You get her into the street"
              Body =
                [ "You do not stop. One more flight, the hall, the brick, and then the pavement, with a streetcar grinding past and a boy shouting the evening edition."
                  "Your friend stands in the middle of the sidewalk with nothing over her head and nothing on either side of her, and breathes as though she had carried the bag down herself."
                  "“Three days,” she says. “That’s the first time I’ve been farther than the landing.”"
                  "You walk her to the car stop. She does not look up at her window. You do. It is lit, and from here you cannot see the table." ]
              Changed = "Your friend is outdoors for the first time in three days, and steadier for it. Everything that could be shown to anyone is upstairs, and nobody in the building has been told."
              Unknown = "The drawing itself. You looked at it for about as long as it takes a knob to turn."
              Otherwise = "Someone else might have seen her onto the streetcar and then gone back up alone." } ] }
      { Slug = "close"
        Action = "Close the door"
        Heading = "You close the door"
        Body =
          [ "You want to see what she is afraid of, and there is one way to see it. You cross the room and push the apartment door to. It catches with an ordinary click."
            "“Isabel—” Your friend has backed away as far as the window."
            "Nothing happens for as long as it takes you to let go of the knob. Then the latch begins to lift. The knob is not turning. The latch itself is sliding in its plate, slowly, as if it were being worked from the landing side, where a moment ago there was nobody."
            "On the table, the pencil knob has stopped." ]
        Endings =
          [ { Slug = "reopen"
              Action = "Reopen it"
              Heading = "You reopen the door"
              Body =
                [ "You take the knob and pull the door wide before the latch is clear. The landing is empty as far as the stairs. The bulb burns as it did before. There is no one there, and no sound of anyone going down. The latch sits in its plate the way a latch sits."
                  "Behind you, on the table, the pencil knob is turning again."
                  "Your friend does not come away from the window. “You wanted to see,” she says. It is not quite forgiveness."
                  "“I did see. It stopped there when it started here.” You say it the way you would read off a measurement. You do not say what it means, because you do not know." ]
              Changed = "You have seen it for yourself, once: the real latch moved while the door was shut, and the drawing was still while it did. Your friend watched you shut her in with it."
              Unknown = "What was lifting the latch, whether it would have finished, and whether any of this holds anywhere but this room."
              Otherwise = "Someone else might have taken her word for it and learned less, and kept more of her trust." }
            { Slug = "hold"
              Action = "Hold it while she takes the fire escape"
              Heading = "You hold the door"
              Body =
                [ "You put your shoulder to the door and both hands over the latch and press it down into its plate. It pushes back. Not hard, and not like a hand: evenly, the way a swollen sash pushes. “The window,” you say. “Go.”"
                  "She does not argue. The bag goes out first and she follows it, and you hear the iron take her weight, flight by flight, until it stops ringing."
                  "Then it is you and the latch. You count to sixty. The pressure does not grow and does not tire. When you step back at last and haul the door wide in one movement, the landing is empty, and the latch is only a latch."
                  "You go down by the stairs. She is waiting at the corner under a street lamp, out in the open." ]
              Changed = "Your friend is out, by a way with no door in it. You have felt the thing push, steadily, for a full minute, under your own hands."
              Unknown = "What would have happened if you had let go with the door still shut, and whether it knew you were there."
              Otherwise = "Someone else might have gone out the window after her and left the door shut behind them both." } ] } ]

let stepPath (s: Step) = $"{scenePath}{s.Slug}/"
let endingPath (s: Step) (e: Ending) = $"{stepPath s}{e.Slug}/"

let private root = "{{root}}"
let private enc (text: string) = Net.WebUtility.HtmlEncode text
let private paragraphs (lines: string list) = lines |> List.map (fun l -> $"<p>{enc l}</p>") |> String.concat "\n"

// Said on every page of the scene, so no page can be taken for a rules
// example or for a roll that happened (WEB-ENG-04).
let private label =
    """<p class="aevor-encounter__label">A narrated sample with scripted branches. At a table a GM would answer what you actually tried, and the other players would be in the room. No dice are rolled here.</p>"""

let private choices (items: (string * string) list) =
    items
    |> List.map (fun (path, text) -> $"""<li><a href="{root}{path}">{enc text}</a></li>""")
    |> String.concat "\n"
    |> sprintf "<ul class=\"aevor-choices\" role=\"list\">\n%s\n</ul>"

let private header eyebrow title lead =
    let leadMarkup = lead |> Option.map (fun l -> $"\n<p class=\"forma-lead\">{enc l}</p>") |> Option.defaultValue ""
    $"""<section class="aevor-discovery" aria-labelledby="scene-title">
<p class="forma-eyebrow"><a href="{root}start/">Play Aevor</a> · {enc eyebrow}</p>
<h1 class="aevor-discovery__title" id="scene-title">{enc title}</h1>{leadMarkup}
</section>"""

let private openingPage =
    { Path = scenePath
      Title = $"{sceneName} | Aevor"
      Description = "A short scene to try alone, with two decisions to make. No signup, no dice and no rules to learn."
      Markup =
        $"""{header "A narrated sample scene" sceneName (Some "For one reader, in a few minutes. Two decisions. No signup, no dice, no rules to learn.")}
<section class="forma-section aevor-encounter" aria-label="The scene">
<div class="forma-prose">
{paragraphs opening}
</div>
<h2 id="decide">What do you do?</h2>
{choices (steps |> List.map (fun s -> stepPath s, s.Action))}
<div class="forma-prose">
<p>At a table you could try something that is not on this list, and the GM would tell you what you see.</p>
<p><a href="{root}start/">Back to Play Aevor</a></p>
</div>
{label}
</section>""" }

let private stepPage (s: Step) =
    { Path = stepPath s
      Title = $"{s.Action} | {sceneName} | Aevor"
      Description = $"A narrated sample scene from Aevor. Your first decision: {s.Action.ToLowerInvariant()}."
      Markup =
        $"""{header $"{sceneName} · Your first decision" s.Heading None}
<section class="forma-section aevor-encounter" aria-label="The scene">
<div class="forma-prose">
{paragraphs s.Body}
</div>
<h2 id="decide">What do you do now?</h2>
{choices (s.Endings |> List.map (fun e -> endingPath s e, e.Action))}
<div class="forma-prose">
<p><a href="{root}{scenePath}#decide">Back to your first decision</a></p>
</div>
{label}
</section>""" }

let private endingPage (s: Step) (e: Ending) =
    { Path = endingPath s e
      Title = $"{e.Action} | {sceneName} | Aevor"
      Description = $"A narrated sample scene from Aevor. {s.Action}, then: {e.Action.ToLowerInvariant()}."
      Markup =
        $"""{header $"{sceneName} · Your second decision" e.Heading None}
<section class="forma-section aevor-encounter" aria-label="The scene">
<div class="forma-prose">
{paragraphs e.Body}
</div>
<h2 id="outcome">Where that leaves things</h2>
<dl class="aevor-outcome">
<div><dt>What changed</dt><dd>{enc e.Changed}</dd></div>
<div><dt>What stays unknown</dt><dd>{enc e.Unknown}</dd></div>
<div><dt>What another person might do</dt><dd>{enc e.Otherwise}</dd></div>
</dl>
<div class="forma-prose">
<p>This is one of ten ways the scene can go. None of them is the right one.</p>
</div>
<h2 id="again">Go back</h2>
<ul class="aevor-choices" role="list">
<li><a href="{root}{stepPath s}#decide">Back to your second decision</a></li>
<li><a href="{root}{scenePath}">Start the scene again</a></li>
</ul>
<h2 id="next">Take it further</h2>
<div class="forma-actions"><a class="forma-button" data-forma-variant="primary" href="{root}characters/#others-could-title">Who would you bring?</a><a class="forma-button" href="{root}start/">Bring it to a table</a></div>
<div class="forma-prose aevor-encounter__share">
<p>To share the scene without giving away how yours went, send the opening: <a href="{root}{scenePath}">{enc sceneName}, from the start</a>.</p>
</div>
{label}
</section>""" }

let scenePages =
    openingPage :: (steps |> List.collect (fun s -> stepPage s :: (s.Endings |> List.map (endingPage s))))
