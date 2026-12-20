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
      Why: string
      Draws: string           // why this person goes looking (PersonHeading's counterpart)
      Company: string         // how they tend to work with others; no invented shared history
      Horizon: string         // illustrative directions of development, never a fixed path
      Opening: string         // one concrete possibility elsewhere on the site, as trusted HTML (WEB-IMAG-014)
      Look: string            // the bible's signature mark, in plain words
      Note: string            // the specification's margin note
      Pronoun: string         // "she" / "he", for the "What … notices" heading
      Next: Link list }

let hiddenKnowledge = { Label = "Read Magic and discovery"; Path = "world/hidden-knowledge/" }
let howItPlays = { Label = "See how the game plays"; Path = "play/" }
let chicago = { Label = "Explore Chicago, 1927"; Path = "world/chicago/" }
let theWorld = { Label = "Explore the world"; Path = "world/" }

let roster : Character list =
    [ { Slug = "eleanor-voss"
        Why = "Play someone like Eleanor if you like taking a problem apart: measuring, testing and being the one who can say what a machine is actually doing."
        Name = "Eleanor Voss"
        Role = "Electrical engineer"
        Hook = "She wants to know why an instrument is giving a reading that should be impossible."
        Description = "Eleanor Voss, an electrical engineer whose curiosity leads her toward impossible signals."
        Lead = "An impossible reading is not an explanation. It is the beginning of an experiment."
        PersonHeading = "The person behind the instruments"
        Person = "Eleanor is an electrical engineer who finds satisfaction in understanding how things work. She keeps a cloth-bound log of unusual radio signals, talks to distant strangers late at night and repairs neighbors’ wireless sets for coffee. Her humor is dry, her questions precise and her patience with vague answers limited."
        Notices = "Electrical measurements, unusual transmissions and experimental circuits are familiar territory to her. When something refuses to behave as expected, she can compare observations, test a hypothesis and warn her companions about a risk that others might miss."
        Moment = "Imagine a radio receiver producing a signal no one can identify. You might declare, “I want to find out whether the signal is coming from the receiver itself or somewhere else.” You do not have to describe every electrical test. Eleanor’s competence informs a reasonable method, and the game resolves what remains uncertain."
        Draws = "An unexplained reading offends her professionally and delights her privately. Eleanor is a licensed amateur radio operator as well as an engineer, and the habit of logging what she hears has left her with a book full of entries she cannot account for. She is not looking for the uncanny. She is looking for the fault, and she will keep looking after it has stopped being an ordinary one."
        Company = "She is a generous teacher and will explain a circuit to anyone who asks. She trusts measurements over testimony. Her portable instruments are her own; the laboratory bench belongs to her employer."
        Horizon = "A campaign might take her deeper into her own field, toward instruments nobody has built yet. It might equally take her sideways: into the mathematics behind a phenomenon, into a correspondence with experimenters abroad, or into the practical business of keeping a small expedition's equipment alive far from a supply house."
        Opening = "The air over the city is filling with stations, and <a href=\"{{root}}world/chicago/#voices\">a neighborhood that wants one of its own</a> will need someone who can build it."
        Look = "A burgundy cloche over a chestnut bob."
        Note = "She taps rhythms in Morse when she is thinking."
        Pronoun = "she"
        Next = [ hiddenKnowledge; howItPlays ] }
      { Slug = "jack-mercer"
        Why = "Play someone like Jack if you like talking to everyone in the building and catching the detail that does not fit."
        Name = "Jack Mercer"
        Role = "Private investigator"
        Hook = "He listens to the people others overlook and follows the details that do not fit."
        Description = "Meet Jack Mercer, the young private investigator and former newspaper researcher."
        Lead = "Every story leaves something behind. Jack would like to know what."
        PersonHeading = "The person behind the notebook"
        Person = "At twenty-four, Jack is a former newspaper researcher working as a private investigator. He collects matchbooks from the places he visits and remembers the stories attached to them. He trains at a boxing gym for footwork, does the newspaper crossword in ink and is forever writing something down, even halfway through a conversation."
        Notices = "Witnesses, conflicting accounts, records and small details can matter as much as an obvious clue. Jack’s approach is to ask questions, listen and compare what people say with what the evidence permits."
        Moment = "Two witnesses give different accounts of the same event. You could ask Jack to find the point at which their stories diverge. His investigative experience helps determine how he proceeds; you decide whose account to pursue and what risks to take."
        Draws = "Newspaper research taught Jack where records are kept and how often they disagree with what people remember. He is the kind of investigator who takes a small matter seriously, because the detail that does not fit is as likely to be in a small case as a large one."
        Company = "His sources are doormen, cooks and newsboys, the people a building forgets it has. He boxes for the footwork, not the fights, and would sooner talk his way out of a room. He does the crossword in ink to annoy the scholar, and he writes down what everyone says, including his friends."
        Horizon = "Over time he could become the person who knows how a city actually works: who signs for what, which office keeps which ledger, who can be asked a favor. Or the cases could draw him out of the city altogether, and his real education would be learning to ask questions in places where he does not know the rules."
        Opening = "A man who does not come home from work is where a great many of Jack's weeks begin, and <a href=\"{{root}}adventures/the-warehouse-that-remembered/\">one such absence</a> is waiting for whoever takes it up."
        Look = "A brown fedora worn tipped back, and a notebook in hand."
        Note = "The notebook is rarely out of reach."
        Pronoun = "he"
        Next = [ chicago; howItPlays ] }
      { Slug = "isaiah-brooks"
        Why = "Play someone like Isaiah if you want to read a room, make the introduction nobody else could and change a situation without raising your voice."
        Name = "Isaiah Brooks"
        Role = "Pianist and bandleader"
        Hook = "He hears patterns in music and conversation, and knows how much can depend on the right introduction."
        Description = "Meet Isaiah Brooks, pianist, bandleader and perceptive social intermediary."
        Lead = "A pause in the music can tell you as much as the note that follows."
        PersonHeading = "The person behind the spectacles"
        Person = "Isaiah is a pianist and bandleader whose life extends well beyond the stage. He cooks Sunday dinners for friends in the band, collects phonograph records and plays chess by mail. He has a warm, wry sense of humor and is difficult to rush."
        Notices = "He pays attention to timing, tension, rhythm and relationships. A conversation may reveal an opening long before a confrontation becomes necessary. His knowledge of people can help the group find an introduction, recognize a change of mood or approach a problem from another direction."
        Moment = "A reluctant contact seems more willing to talk to one person than another. You might ask Isaiah to establish what the contact is worried about before deciding whether to seek their help. He works from what anyone could observe, and he observes more than most."
        Draws = "A bandleader hears a great deal. Isaiah knows who in the room is celebrating and who is hiding, and he is the person others ask for an introduction."
        Company = "He is the one the others rely on to open a door without forcing it. He is slow to anger and impossible to rush. When he starts polishing his spectacles he has usually decided already, and is waiting for the others to catch up."
        Horizon = "His path through a campaign need not be a quieter version of anyone else's. It could run through people: a widening circle of those who owe him a hearing. It could run through sound itself, toward phenomena that a trained ear catches first. It could make him the group's ambassador somewhere no one has an introduction."
        Opening = "Somewhere on the north side <a href=\"{{root}}play/running-aevor/#ballroom\">a ballroom is reopening without an orchestra</a>, and two leaders have each been promised the stand. In <a href=\"{{root}}stories/the-door-to-villefranche/\">The Door to Villefranche</a>, a provisional short story, a very different side of Isaiah emerges."
        Look = "Round wire spectacles and an immaculate three-piece suit."
        Note = "When he has reached a decision, he often polishes his spectacles while the others catch up."
        Pronoun = "he"
        Next = [ theWorld; howItPlays ] }
      { Slug = "isabel-reyes"
        Why = "Play someone like Isabel if you like plans, maps and places, and want to be the one who notices that the room is the wrong size."
        Name = "Isabel Reyes"
        Role = "Architectural draftswoman"
        Hook = "She studies the spaces people take for granted and notices when the measurements stop making sense."
        Description = "Meet Isabel Reyes, an architectural draftswoman who sees the relationships within a space."
        Lead = "A building should make sense from more than one point of view."
        PersonHeading = "The person behind the drawings"
        Person = "Isabel fills sketchbooks with doorways, stairs and rooflines. She prefers cycling across the city to waiting for a streetcar, enjoys dancing the Charleston and is quick to challenge an engineer’s assumptions. She often forgets the pencil behind her ear."
        Notices = "Plans, dimensions and physical relationships give her a way of understanding a place. She can study an unfamiliar building, compare its layout with what people expect and recognize when a measurement deserves a second look."
        Moment = "A corridor appears longer on a sketch than it does when walked. You might ask Isabel to determine whether the discrepancy comes from an inaccurate plan or something about the space itself. Her expertise informs the method; you decide whether to investigate further."
        Draws = "Isabel reads buildings the way other people read faces. Her sketchbooks are full of doorways, stairs and rooflines. A room that does not add up is, to her, an unanswered letter."
        Company = "She argues with engineers for sport and expects to be argued with in return. Her drawing instruments and survey notebook are her own, and so are her opinions. In a group she is usually the first to ask for a plan of the place and the first to notice that the plan is wrong."
        Horizon = "She might become a surveyor of places that resist surveying, developing methods for mapping what will not hold still. She might move toward construction, toward the history of a particular builder, or toward the authority that comes from being the only person who has drawn a place accurately."
        Opening = "Under the downtown streets <a href=\"{{root}}world/chicago/#works\">an old connecting bore may or may not be where the plans put it</a>, and someone will be paid to find out."
        Look = "Gold drop earrings, and rolled drawings under one arm."
        Note = "She owns her drawing instruments and survey notebook."
        Pronoun = "she"
        Next = [ chicago; hiddenKnowledge ] }
      { Slug = "lillian-chen"
        Why = "Play someone like Lillian if you want to keep people alive, reason from evidence and say the uncomfortable thing plainly."
        Name = "Dr. Lillian Chen"
        Role = "Physician and researcher"
        Hook = "She looks for evidence, protects her patients and refuses to mistake an unexplained symptom for an explanation."
        Description = "Meet Dr. Lillian Chen, a physician and researcher who approaches anomalies through observation and care."
        Lead = "Before deciding what has happened, find out who needs help."
        PersonHeading = "The person behind the physician’s bag"
        Person = "Lillian is a physician who is fiercely protective of her patients. She grows herbs in a fire-escape garden, plays tennis with unusual determination and reads detective novels to check their medicine. She collects fountain pens and does not lend them."
        Notices = "Clinical observation, physiology and medical research help her distinguish immediate concerns from unresolved questions. She can examine an unusual symptom, assess what someone needs and recognize when more evidence is necessary."
        Moment = "A companion becomes pale after an unfamiliar event. You might ask Lillian to assess their condition and determine what immediate assistance they need. The character knows the appropriate technique; you decide whether the group remains, seeks help or changes its plans."
        Draws = "Lillian wants to know what is wrong with the patient in front of her, and she does not accept “unexplained” as a diagnosis. She reads the research, keeps her own notes and will follow a cluster of odd symptoms well past the point where a more comfortable physician would refer it elsewhere."
        Company = "She is fiercely protective of the people in her care, and that includes her companions whether they like it or not. She will stop an investigation to treat someone. She will also tell the group, plainly, when a plan is going to get somebody hurt."
        Horizon = "A long campaign could make her a clinician of the unfamiliar: someone who has seen enough strange injuries to recognize a pattern. It could lead her into laboratory research, into public health, or into the difficult position of being the one physician a number of unusual people trust."
        Opening = "Medicine in 1927 can do a great deal and cannot yet do everything. <a href=\"{{root}}world/chicago/#medicine\">What a physician has to work with</a> decides how far a rescue can go."
        Look = "Slim, round gold-rimmed spectacles and a physician’s bag."
        Note = "Her concern for the person comes before the mystery."
        Pronoun = "she"
        Next = [ hiddenKnowledge; howItPlays ] }
      { Slug = "edmund-hale"
        Why = "Play someone like Edmund if you enjoy knowing where an idea came from and connecting two things nobody thought to compare."
        Name = "Professor Edmund Hale"
        Role = "Retired professor of comparative history"
        Hook = "He brings a lifetime of scholarship and the willingness to change his mind when the evidence changes."
        Description = "Meet Professor Edmund Hale, retired professor of comparative history and mentor."
        Lead = "The value of a lifetime of learning is knowing when to reconsider what you believe."
        PersonHeading = "The person behind the books"
        Person = "Edmund is a retired professor of comparative history. He keeps bees, watches birds through battered field glasses, makes terrible puns on purpose and still answers letters from former students. He is gentle, curious and stubborn, but willing to change his mind when the evidence does."
        Notices = "Historical accounts can preserve similarities, disagreements and forgotten questions. Edmund can compare records, identify the limits of an explanation and help the group distinguish an old assertion from reliable evidence."
        Moment = "A newly discovered account resembles something described in a much older text. You might ask Edmund to determine whether the similarity is meaningful. His scholarship helps him examine the evidence; you decide how much trust to place in the resulting hypothesis."
        Draws = "Edmund is retired, and he has kept the habit of comparing how different peoples recorded the same things. Accounts that agree when they should not are exactly what he notices, and he would like to know why."
        Company = "He is the group's memory and, when they allow it, their mentor. He still answers letters from former students, and he changes his mind openly when the evidence does."
        Horizon = "He is unlikely to learn to pick a lock. A campaign could instead widen what he can reach: collections that open to him, colleagues abroad who take his letters seriously, languages he has reason to learn. What he gains is range, and the group gains it with him."
        Opening = "A collector has died with an itinerary half planned, and <a href=\"{{root}}world/chicago/#institutions\">the bequest needs sorting</a> by someone who can read what he was looking for."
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

// What follows the roster: how two people in one profession differ, and how
// a character changes over a campaign. Both are illustrations, labelled so.
let private rosterEssays =
    $"""<div class="aevor-chapter aevor-chapter--after">
<section class="aevor-chapter__section" aria-labelledby="lives-title">
<h2 id="lives-title">One profession, two people</h2>
<div class="forma-prose">
<p>An occupation in Aevor describes a person. It does not issue a standard kit of abilities. A character is the sum of where they have been, and two people with the same title can share a vocabulary and very little else.</p>
</div>
<div class="aevor-pair">
<div class="aevor-pair__life">
<p class="forma-eyebrow">A physician</p>
<h3>Twelve years on a county receiving ward</h3>
<dl>
<div><dt>Knows</dt><dd>Trauma, poisoning, what a body looks like after a night shift at the yards.</dd></div>
<div><dt>Does without thinking</dt><dd>Works fast with poor light, few supplies and someone shouting.</dd></div>
<div><dt>Can call on</dt><dd>Ambulance crews, a coroner's clerk, half the police surgeons in the county.</dd></div>
<div><dt>Carries</dt><dd>A bag repacked so often she could find anything in it blind.</dd></div>
</dl>
</div>
<div class="aevor-pair__life">
<p class="forma-eyebrow">A physician</p>
<h3>A decade at a research bench</h3>
<dl>
<div><dt>Knows</dt><dd>Physiology, the current literature, how to design a trial that proves something.</dd></div>
<div><dt>Does without thinking</dt><dd>Notices the result that does not fit and writes it down before explaining it away.</dd></div>
<div><dt>Can call on</dt><dd>A university library, a laboratory after hours, correspondents on two continents.</dd></div>
<div><dt>Carries</dt><dd>A notebook, and the standing to request a specimen and be sent one.</dd></div>
</dl>
</div>
</div>
<div class="forma-prose">
<p>Put either of them beside an unfamiliar injury and the GM will tell them different things. Both are competent. Only one of them has seen something like it at three in the morning, and only the other knows which journal to write to.</p>
<p class="aevor-dossier__caveat">An illustration.</p>
</div>
</section>
<section class="aevor-chapter__section" aria-labelledby="chronicle-title">
<h2 id="chronicle-title">A career, as it might be written</h2>
<div class="forma-prose">
<p>Characters in Aevor do not climb a ladder. They accumulate a history, and the history is what makes them capable. Here is how one might read after a long campaign.</p>
</div>
<div class="aevor-chronicle" role="list">
<div role="listitem"><span class="aevor-chronicle__when">The first section</span><span class="aevor-chronicle__what">An engineer is asked to explain why a substation meter runs backward for eleven minutes every night.</span><span class="aevor-chronicle__gain">A question, and a page of readings.</span></div>
<div role="listitem"><span class="aevor-chronicle__when">Some sessions on</span><span class="aevor-chronicle__what">She rules out the meter, the wiring and the weather. The cause is real and she can now predict it.</span><span class="aevor-chronicle__gain">Knowledge: a phenomenon she can describe, though not explain.</span></div>
<div role="listitem"><span class="aevor-chronicle__when">Later</span><span class="aevor-chronicle__what">A university physicist takes her figures seriously. A utility foreman decides she can be trusted with the keys.</span><span class="aevor-chronicle__gain">A connection. Access.</span></div>
<div role="listitem"><span class="aevor-chronicle__when">Later still</span><span class="aevor-chronicle__what">She builds an instrument to measure the thing directly, and learns to use it through a season of failures.</span><span class="aevor-chronicle__gain">A signature possession. Practiced competence, paid for with Resolve.</span></div>
<div role="listitem"><span class="aevor-chronicle__when">A year into the campaign</span><span class="aevor-chronicle__what">When an expedition needs someone who can take those measurements a long way from Chicago, there is one obvious person to ask.</span><span class="aevor-chronicle__gain">A place on the boat.</span></div>
</div>
<div class="forma-prose">
<p>Nothing on that list is a bigger number for its own sake. She is not harder to hurt than she was. She knows more, can do more, is owed more and is welcome in more places, and each of those came from something that happened at the table.</p>
<p class="aevor-dossier__caveat">An illustrative history. It is not an event in Aevor's story and not a required path.</p>
<div class="forma-actions">{linkTo { Label = "See the character record"; Path = "play/character-sheet/" } true}{linkTo { Label = "How development works"; Path = "play/#development" } false}</div>
</div>
</section>
</div>"""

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
<p>Here are six people who live in Aevor's Chicago. Borrow from them, then <a href="#others-could-title">bring someone of your own</a>: what a character does for a living, who they know and what they want decide what they notice and what they can attempt. None of the six is a template, and each would tell you something different about the same room.</p>
</header>
<div class="aevor-plate aevor-plate--wide" aria-hidden="true">{{{{slot:IN-ROSTER}}}}</div>
<nav class="aevor-roster" aria-labelledby="roster-title">
<p class="forma-eyebrow" id="roster-title">The recurring characters</p>
<ol>
{entries}
</ol>
</nav>
<div class="forma-prose aevor-roster__note">
<p>These are recurring Aevor characters. Read them for ideas, then bring your own.</p>
{actions [ howItPlays; theWorld ]}
</div>
</section>
<div class="aevor-chapter aevor-chapter--after">
<section class="aevor-chapter__section aevor-sparks" aria-labelledby="others-could-title">
<h2 id="others-could-title">Who would you bring?</h2>
<div class="forma-actions"><a class="forma-button" href="{rootToken}concepts/">Who would you be?</a></div>
<div class="forma-prose">
<p>The six above are examples to borrow from, not a list to pick from. A character can begin as one line: a person, something they care about and something they want. No specialization gates what a character may learn, and there are no required party roles.</p>
<ul class="aevor-cases">
<li><strong>A streetcar conductor</strong> who sings in his parish choir and has promised his sister's children that the family's story will be written down while their grandmother can still tell it. Some of it happened in a country he has never seen.</li>
<li><strong>A hotel proprietor</strong> who knows every alderman by first name and has never needed to raise her voice. She wants a second house on the lakefront open by summer, and has not decided whose money she is willing to take.</li>
<li><strong>A surveyor for a railway</strong> that has not been built yet, who likes being the first person to draw a place. <a href="{rootToken}adventures/">There are places nobody has drawn</a>.</li>
<li><strong>A night telephone operator</strong> who keeps a list of the calls that connect to numbers the exchange does not have. <a href="{rootToken}world/chicago/">The city runs on wires like hers</a>.</li>
<li><strong>A self-taught student of languages</strong> working nights in a bindery, who reads what comes through and has begun writing to one of the authors.</li>
</ul>
<p class="aevor-dossier__caveat">Invented for this page. They are not Aevor characters.</p>
</div>
</section>
</div>
{rosterEssays}"""

// The other characters, as related reading after the dossier's context.
let private others (current: Character) =
    let item path label isCurrent =
        let mark = if isCurrent then " aria-current=\"page\"" else ""
        $"""<li><a href="{rootToken}{path}"{mark}>{enc label}</a></li>"""
    let entries =
        roster |> List.map (fun c -> item (characterPath c) c.Name (c.Slug = current.Slug))
    item "characters/" "All characters" false :: entries |> String.concat "\n"

let private objectOf (c: Character) = if c.Pronoun = "she" then "her" else "him"

// A dossier: an opening, three editorial sections, then a context rail and
// the other characters. Two regions, in reading order at every width: on
// narrow screens the rail and the list follow the dossier, so the name and
// lead open the page (WEB-PX-LAY-003/005). A decorative portrait slot follows
// the opening (owner approval 2026-12-14); the rail still gives the
// recognisable identity in words, so the portrait carries no information alone.
let dossierPage (c: Character) =
    $"""<div class="aevor-dossier">
<article class="aevor-dossier__body forma-prose">
<header class="aevor-opening aevor-opening--hanging">
<p class="forma-eyebrow">Character dossier / {enc c.Role}</p>
<h1>{enc c.Name}</h1>
<p class="forma-lead">{enc c.Lead}</p>
</header>
<div class="aevor-plate aevor-plate--portrait" aria-hidden="true">{{{{slot:CH-{c.Slug}}}}}</div>
<p class="aevor-dossier__why">{enc c.Why}</p>
<h2 id="person">{enc c.PersonHeading}</h2>
<p>{enc c.Person}</p>
<h2 id="notices">What {c.Pronoun} notices</h2>
<p>{enc c.Notices}</p>
<h2 id="draws">What draws {objectOf c} in</h2>
<p>{enc c.Draws}</p>
<h2 id="company">In company</h2>
<p>{enc c.Company}</p>
<section class="aevor-scene" aria-labelledby="moment">
<p class="forma-eyebrow">An example of play, not an event in the story</p>
<h2 id="moment">A moment at the table</h2>
<p>{enc c.Moment}</p>
</section>
<h2 id="horizon">Where a campaign could take {objectOf c}</h2>
<p>{enc c.Horizon}</p>
<p class="aevor-dossier__opening">{c.Opening}</p>
<p class="aevor-dossier__caveat">These are possibilities, not a planned path. How a character develops is decided at the table.</p>
{actions c.Next}
</article>
<aside class="aevor-dossier__rail" aria-labelledby="glance-title">
<p class="forma-eyebrow" id="glance-title">At a glance</p>
<dl>
<dt>Calling</dt><dd>{enc c.Role}</dd>
<dt>Usual look</dt><dd>{enc c.Look}</dd>
<dt>Margin note</dt><dd>{enc c.Note}</dd>
<dt>At the table</dt><dd>A recurring character.</dd>
</dl>
</aside>
<nav class="aevor-dossier__others" aria-labelledby="others-title">
<p class="forma-eyebrow" id="others-title">The characters</p>
<ul>
{others c}
</ul>
</nav>
</div>"""
