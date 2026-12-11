# Player-facing copy and page-by-page implementation specification

2026-12-10. Companion to player-experience-and-editorial-refinement-requirements.md and forma-layout-css-and-icon-contract.md. Owner requested actual copy when needed. This is a substantive draft copy bank and layout brief; proposed editorial wording is not new canon, final brand, game rules, artwork or launch approval. Copy is available for reviewed incremental implementation. Existing approved homepage hero remains in place until its separate milestone. Verify current canonical source and publication eligibility before exposing any content.

## 1. Editorial rules

- WEB-COPY-001 Write visitor-facing copy before implementing a new page. No lorem ipsum, empty metadata, fabricated claims, artificial testimonials, unfinished headings or unexplained placeholders in the deployed preview. If material is not yet eligible, omit its region/link and record a source dependency.
- WEB-COPY-002 Speak to a prospective player, not an engineer: human stakes, concrete action, curiosity, discovery and consequences. Use clear American English, restrained literary cadence, no em dashes, no generic hype or comparisons disparaging other RPGs. Prefer useful words over decorative jargon. Distinguish the actual game from in-world narration.
- WEB-COPY-003 Use one clear H1 per route; short lead; meaningful headings; descriptive links; one primary next action where appropriate. Optional supporting copy must have an editorial purpose. Explain specialized terms on first use. Preserve approved copy unless change is justified and reviewed.
- WEB-COPY-004 The copy ledger records stable content ID, route, section/role, exact text, source IDs/version, status (draft/eligible/published/withheld), factual or illustrative classification, owner/reviewer, links and asset dependencies. Version copy with code; avoid duplicated canonical content.
- WEB-COPY-005 New copy below is based on existing site, declarative roleplaying, character bible and draft playtest sources. Reconcile canonical conflicts and omit unsupported details; do not treat recovered proposed profiles as final biographies. No GM secrets, private records, or full unreleased rulebooks in public output.
- WEB-COPY-006 No copy may imply a demo, download, card mechanic, playable build, published adventure or commercial product exists before verified. Conditional CTAs below are emitted only if destination meets eligibility. Where no action yet exists, end with a meaningful related article, not an inactive control.
- WEB-COPY-007 All pages include title/description, visitor context, stable route, meaningful next step, body/heading hierarchy, approved subject expression and responsive page family. Add accessible names/alt only for actual controls/assets. Keep draft instructions and source annotations out of visitor-facing page body.
- WEB-COPY-008 Implement eligible content in small vertical slices. A page with one compelling reviewed dossier or article is preferable to a directory of promised future content. Test links, copy, images, phone and desktop layouts, both themes and no-script.

## 2. Shared shell and site terminology

Keep the approved AEVOR typographic wordmark, dateline and motto:
- Dateline left: A tabletop roleplaying game
- Dateline right: The opening setting: Chicago, 1927
- Motto: Explore the familiar. Discover the extraordinary.
- Primary labels: Home, The World, The Game, Characters, Adventures, Library, Start Playing; About remains accessible as currently deployed. Only expose functional destinations; keep Home accessible by wordmark. Final navigation arrangement must preserve active routes and be tested at full planned destination count.
- Footer identity: Aevor
- Footer description: An original tabletop roleplaying game of investigation, danger and discovery.
- Footer link label: Explore Aevor
- Preview note: Development preview. Rules and setting are not yet published.
- Theme label (once released): Appearance. Options Midnight, Archive, System. Accessible wording: Choose website appearance.
- Error heading: This page could not be found.
- Error body: The address may have changed, or the material may no longer be available. Return to Aevor or explore the world from the beginning.
- Error links: Return home; Explore the world.

## 3. Route and composition plan

| Route (existing or candidate) | H1 | Page family / expression | Primary real action |
|---|---|---|---|
| / | The world is stranger than you know. | discovery/editorial | See how the game plays; later Try an encounter |
| /world/ | Beyond the familiar | atlas/atlas | Explore Chicago, 1927 |
| /world/chicago/ | Chicago, 1927 | article/atlas | Explore hidden knowledge |
| /world/hidden-knowledge/ | Hidden knowledge | article/occult | See how choices become play |
| /play/ | What will you do next? | learning/editorial | Explore a worked example; later Try an encounter |
| /about/ | A world worth exploring. | article/editorial | Discover the world |
| /characters/ | Six different ways to see the world. | discovery/editorial | Read a character dossier |
| /characters/eleanor-voss/ etc. | Character name | dossier/editorial | Learn how choices become play / related eligible content |
| /play/cards/ | A hand of possibilities. | learning/editorial | Read the Agency and World examples |
| /adventures/ | The next discovery is yours. | discovery/editorial | Read an eligible scenario introduction |
| /adventures/the-warehouse-that-remembered/ | The Warehouse That Remembered | adventure/atlas | Learn the game; later starter materials |
| /play/first-encounter/ | A private library, after dark. | encounter/editorial | Begin encounter only when runnable |
| /library/ | The things we know. | reference index/atlas | Explore real collection |
| /library/magic/ (candidate) | The limits of understanding | reference/occult | Read hidden knowledge / actual eligible entry |
| /start/ | Bring Aevor to your table. | starter/editorial | Actual starter materials only once ready |

Paths are proposed where not already deployed; reconcile with existing WEB-LAY taxonomy and canonical content. Do not add duplicate aliases or dead destinations. Full body copy below supplies initial slices, not every eventual encyclopedia entry.

## 4. Home: future supporting editorial modules (hero unchanged now)

Existing hero title: The world is stranger than you know.
Existing lead: Discover its secrets. Defy its dangers. Decide what happens next.

Characters feature (publish when roster route exists):
**Different lives. Shared discoveries.**
An engineer notices a signal that should not exist. An investigator hears a story that does not quite fit. A physician sees something that medicine cannot yet explain. In Aevor, what your character knows can change what the whole group discovers.
Link: Meet the characters.

Game feature (when card examples or encounter exists):
**The next decision belongs to you.**
You tell the table what you want to accomplish. Your character brings the knowledge and skills to attempt it. When the outcome is uncertain, the dice, your decisions and the resources you choose to risk help determine what happens next.
Link: See how the game plays. Later: Try an encounter.

Adventure feature (when eligible scenario page exists):
**Every discovery opens another door.**
Aevor begins in Chicago in 1927, but its stories can lead well beyond familiar streets and familiar explanations. Bring your curiosity, your companions and a willingness to act when the ordinary world stops making sense.
Link: Discover the adventures.

Do not render all modules at equal weight. Feature one strong real entry, then curated editorial links. No hero art/animation until separate approval.

## 5. Characters landing and six dossier drafts

Sources: docs/art/recurring-character-bible.md (central ensemble owner direction 2026-12-05, confirmed living details 2026-12-03), canonical character and equipment decisions where applicable. The six recurring characters are not automatically validated pregenerated builds. Check each profile for publication eligibility and contradictory/proposed details. The following wording uses established identity and living-character details, avoids inventing numerical abilities or new secret history. Illustrative actions are examples, not canonical events.

### /characters/

Metadata: Meet the six central recurring adventurers of Aevor and discover how different kinds of knowledge can change a story.

Eyebrow: The characters
H1: Six different ways to see the world.
Lead: Not every discovery begins with a sword drawn or a spell spoken. Sometimes it begins with a question no one else thought to ask.

Body: Aevor is about capable people confronted with extraordinary circumstances. Their professions, interests, relationships and decisions shape what they notice and what they can do. These are six recurring faces of the world, each with a different way of approaching the unknown.

Roster introductions:
- Eleanor Voss | Electrical engineer | She wants to know why an instrument is giving a reading that should be impossible.
- Jack Mercer | Private investigator | He listens to the people others overlook and follows the details that do not fit.
- Isaiah Brooks | Pianist and bandleader | He hears patterns in music and conversation, and knows how much can depend on the right introduction.
- Isabel Reyes | Architectural draftswoman | She studies the spaces people take for granted and notices when the measurements stop making sense.
- Dr. Lillian Chen | Physician and researcher | She looks for evidence, protects her patients and refuses to mistake an unexplained symptom for an explanation.
- Professor Edmund Hale | Retired professor of comparative history | He brings a lifetime of scholarship and the willingness to change his mind when the evidence changes.

Opening body and curated roster, not uniform dashboard cards. Use approved portraits only; each actual dossier link labeled with character name, role and short hook. No links to unavailable dossiers. Note: These are recurring Aevor characters. Playable character sheets will be provided only when their rules and builds are ready. The note may be removed/revised when sheets exist.

### /characters/eleanor-voss/

Metadata: Eleanor Voss, an electrical engineer whose curiosity leads her toward impossible signals.
Eyebrow: Character dossier / Electrical engineer
H1: Eleanor Voss
Lead: An impossible reading is not an explanation. It is the beginning of an experiment.

**The person behind the instruments**
Eleanor is an electrical engineer who finds satisfaction in understanding how things work. She keeps a cloth-bound log of unusual radio signals, talks to distant strangers late at night and repairs neighbors' wireless sets for coffee. Her humor is dry, her questions precise and her patience with vague answers limited.

**What she notices**
Electrical measurements, unusual transmissions and experimental circuits are familiar territory to her. When something refuses to behave as expected, she can compare observations, test a hypothesis and warn her companions about a risk that others might miss.

**A moment at the table**
Imagine a radio receiver producing a signal no one can identify. You might declare, “I want to find out whether the signal is coming from the receiver itself or somewhere else.” You do not have to describe every electrical test. Eleanor's competence informs a reasonable method, and the game resolves what remains uncertain.

Context note: She taps rhythms in Morse when she is thinking.
Next: Read Hidden knowledge; See how the game plays. Optional related equipment once approved.

### /characters/jack-mercer/

Metadata: Meet Jack Mercer, the young private investigator and former newspaper researcher.
Eyebrow: Character dossier / Private investigator
H1: Jack Mercer
Lead: Every story leaves something behind. Jack would like to know what.

**The person behind the notebook**
At twenty-four, Jack is a former newspaper researcher working as a private investigator. He collects matchbooks from the places he visits and remembers the stories attached to them. He trains at a boxing gym for footwork, does the newspaper crossword in ink and is forever writing something down, even halfway through a conversation.

**What he notices**
Witnesses, conflicting accounts, records and small details can matter as much as an obvious clue. Jack's approach is to ask questions, listen and compare what people say with what the evidence permits.

**A moment at the table**
Two witnesses give different accounts of the same event. You could ask Jack to find the point at which their stories diverge. His investigative experience helps determine how he proceeds; you decide whose account to pursue and what risks to take.

Context note: The notebook is rarely out of reach.
Next: Explore Chicago, 1927; See how the game plays.

### /characters/isaiah-brooks/

Metadata: Meet Isaiah Brooks, pianist, bandleader and perceptive social intermediary.
Eyebrow: Character dossier / Pianist and bandleader
H1: Isaiah Brooks
Lead: A pause in the music can tell you as much as the note that follows.

**The person behind the spectacles**
Isaiah is a pianist and bandleader whose life extends well beyond the stage. He cooks Sunday dinners for friends in the band, collects phonograph records and plays chess by mail. He has a warm, wry sense of humor and is difficult to rush.

**What he notices**
He pays attention to timing, tension, rhythm and relationships. A conversation may reveal an opening long before a confrontation becomes necessary. His knowledge of people can help the group find an introduction, recognize a change of mood or approach a problem from another direction.

**A moment at the table**
A reluctant contact seems more willing to talk to one person than another. You might ask Isaiah to establish what the contact is worried about before deciding whether to seek their help. No mind reading is implied; he works with what can reasonably be observed.

Context note: When he has reached a decision, he often polishes his spectacles while the others catch up.
Next: Explore the world; See how the game plays.
Do not expose private occult story or inferred powers without a separate player-safe canon decision.

### /characters/isabel-reyes/

Metadata: Meet Isabel Reyes, an architectural draftswoman who sees the relationships within a space.
Eyebrow: Character dossier / Architectural draftswoman
H1: Isabel Reyes
Lead: A building should make sense from more than one point of view.

**The person behind the drawings**
Isabel fills sketchbooks with doorways, stairs and rooflines. She prefers cycling across the city to waiting for a streetcar, enjoys dancing the Charleston and is quick to challenge an engineer's assumptions. She often forgets the pencil behind her ear.

**What she notices**
Plans, dimensions and physical relationships give her a way of understanding a place. She can study an unfamiliar building, compare its layout with what people expect and recognize when a measurement deserves a second look.

**A moment at the table**
A corridor appears longer on a sketch than it does when walked. You might ask Isabel to determine whether the discrepancy comes from an inaccurate plan or something about the space itself. Her expertise informs the method; you decide whether to investigate further.

Context note: She owns her drawing instruments and survey notebook.
Next: Explore Chicago, 1927; Read Hidden knowledge.

### /characters/lillian-chen/

Metadata: Meet Dr. Lillian Chen, a physician and researcher who approaches anomalies through observation and care.
Eyebrow: Character dossier / Physician
H1: Dr. Lillian Chen
Lead: Before deciding what has happened, find out who needs help.

**The person behind the physician's bag**
Lillian is a physician who is fiercely protective of her patients. She grows herbs in a fire-escape garden, plays tennis with unusual determination and reads detective novels to check their medicine. She collects fountain pens and does not lend them.

**What she notices**
Clinical observation, physiology and medical research help her distinguish immediate concerns from unresolved questions. She can examine an unusual symptom, assess what someone needs and recognize when more evidence is necessary. No unverified supernatural ability is implied.

**A moment at the table**
A companion becomes pale after an unfamiliar event. You might ask Lillian to assess their condition and determine what immediate assistance they need. The character knows the appropriate technique; you decide whether the group remains, seeks help or changes its plans.

Context note: Her concern for the person comes before the mystery.
Next: Read Hidden knowledge; See how the game plays.

### /characters/edmund-hale/

Metadata: Meet Professor Edmund Hale, retired professor of comparative history and mentor.
Eyebrow: Character dossier / Comparative history
H1: Professor Edmund Hale
Lead: The value of a lifetime of learning is knowing when to reconsider what you believe.

**The person behind the books**
Edmund is a retired professor of comparative history. He keeps bees, watches birds through battered field glasses, makes terrible puns on purpose and still answers letters from former students. He is gentle, curious and stubborn, but willing to change his mind when the evidence does.

**What he notices**
Historical accounts can preserve similarities, disagreements and forgotten questions. Edmund can compare records, identify the limits of an explanation and help the group distinguish an old assertion from reliable evidence.

**A moment at the table**
A newly discovered account resembles something described in a much older text. You might ask Edmund to determine whether the similarity is meaningful. His scholarship helps him examine the evidence; you decide how much trust to place in the resulting hypothesis.

Context note: He lifts his reading glasses to his forehead when he wants to look closely at something important.
Next: Explore the world; Read Hidden knowledge.

Dossier layout for all: opening with name, role, lead; approved portrait optional, never reserve empty slot; three editorial sections; short margin note when useful; meaningful related reading; printable sheet only if validated. Do not publish ages, biography, ancestry or proposed stats unless source status supports them. Distinct individual voice and props, no invented supernatural gifts.

## 6. Gameplay cards

Source: design/mechanics/cards/two-deck-architecture.md; design/mechanics/playtests/integrated-01.md (draft prototype, not balanced). These are exact named prototype examples, not final rules. Reconcile newer rules before actual face publication. Separate narrative explanation from mechanics.

Metadata: Understand the difference between personal Agency cards and the shared World deck through reviewed examples.
Eyebrow: The game / Cards
H1: A hand of possibilities.
Lead: Your character's ordinary competence is always theirs. Cards represent exceptional opportunities and the changing circumstances of the world.

**Your hand**
Agency cards give you particular ways to influence an uncertain situation. The value of a card depends on the moment, what your character can plausibly do and the rules governing its use.

**The world's hand**
A World card belongs to the encounter rather than one player. It can make certain opportunities more important for the whole group. The prototype also explores other uses of the shared deck; these remain subject to the current rules.

Candidate Agency specimen:
- Face label: Agency / Prototype
- Title: A Moment of Clarity
- Source effect: recognize overlooked connection.
- Editorial explanation: Imagine examining several pieces of evidence without seeing how they fit together. This card represents recognizing a connection that had been overlooked, if its use is eligible under the current rules. It is not a guarantee that every question can be answered.
- Publication gate: verify exact window/eligibility and effect against approved demo snapshot. Do not invent missing timing, cost or target. Static specimen may be shown as clearly provisional only when eligible.

Candidate World specimen:
- Face label: World / Prototype
- Title: The Missing Piece
- Source encounter effect: +3 investigating existing uncertainty.
- Source rewarded actions: Discover, Exploit.
- Source Resonance: unexpected phenomenon reveals useful information.
- Source Legacy: independent research provides insight.
- Editorial explanation: The group is investigating a problem with incomplete information. This prototype World card makes existing uncertainty a particularly relevant opportunity for investigation. It does not create a clue where none can plausibly exist.
- Publication gate: snapshot review including exact use of each section, disclosure, causal eligibility, current numerical values and terminology. Show only eligible player-facing fields; GM-only details remain separate.
- Visible note: Prototype card examples. Names, numerical effects and timing may change as the game is tested.

Layout: two deliberate full-readable specimens with deck labels and adjacent worked context, not two small decorative thumbnails. Use actual card-face layout contract and text equivalents. No clickable Play card button before legal interaction exists. Link back to learning guide and playable encounter only when available. Printable version gated by reviewed card dimensions/rules, Folio and artwork approval. Verify all card copy against canonical source.

## 7. Adventures

Sources: docs/website/starter-adventure-requirements.md; design/mechanics/playtests/integrated-01.md. The Warehouse That Remembered is the proposed starter; distinct from Chicago amulet campaign. Copy below is a player-safe proposed hook, not an assertion of published adventure or final plot. Review for spoilers and canonical fit.

### /adventures/
Metadata: Discover the kinds of investigations and adventures Aevor is designed to explore.
Eyebrow: Adventures
H1: The next discovery is yours.
Lead: An ordinary request for help can lead somewhere no one expected.

Body: Adventures in Aevor begin with people, places and questions. The group may investigate a strange occurrence, negotiate with someone who knows more than they will say, prepare for danger or look for an approach nobody has considered. Not every victory requires a fight, and not every mystery has only one route to its answer.

Feature: The Warehouse That Remembered
Description: A worker is missing, and an investigation into an apparently ordinary place begins to raise extraordinary questions.
Status: Proposed starter adventure in development.
Link: Read the introduction (only if page exists and cleared).

### /adventures/the-warehouse-that-remembered/
Metadata: A player-facing introduction to Aevor's proposed introductory investigation.
Eyebrow: Adventure / In development
H1: The Warehouse That Remembered
Lead: Someone has gone missing. Finding out what happened may be less straightforward than it first appears.

**An ordinary beginning**
A missing person is a human problem before it is a mystery. Your group must decide how to investigate, whom to approach and what evidence deserves attention.

**Different approaches**
Careful observation, conversation, knowledge and preparation can all matter. The characters bring different capabilities to the investigation, and their choices shape what they discover and how they respond when the situation changes.

**Preparing to play**
This scenario is being developed as an introduction to Aevor. Its rules, character sheets and game master materials must be tested together before a playable starter is offered.

Current action: See how the game plays. Later: Get the starter (only after actual downloadable package and cold-start evidence). Do not publish solution, concealed events, NPC motives, encounter structure or GM maps. Do not claim duration/group size until verified.

## 8. Private library interactive introduction: copy and state contract

Source: current /play/ static example; design/declarative-roleplaying.md; design/mechanics/resolve-and-d20.md (prototype values). This is proposed illustrative scene copy, not canonical campaign event or final branching mechanics. No interactive route or CTA until bounded demonstration rules and transitions approved and tested.

### Introduction
Eyebrow: A moment of play
H1: A private library, after dark.
Lead: A diagram contradicts your understanding of the night sky. Someone arrives unexpectedly. What do you do?

Body: You are investigating something you cannot yet explain. Your character brings their own knowledge and experience to the situation. Decide what you want to accomplish; you do not need to describe every technique.
Primary: Begin encounter
Secondary: Read how the game works

### Choice presentation (only legal choices rendered; candidate options)
- Examine the diagram. Intent: Learn what is unusual about it.
- Speak to the visitor. Intent: Find out why they have arrived.
- Protect a companion. Intent: Help them avoid the immediate risk, if one is established.
- Leave with what you already know. Intent: End the investigation for now if departure is feasible.

Do not assert there is immediate physical danger or an ally unless scenario state establishes it. Explain known material risks before commitment. The domain determines feasibility and which choices exist.

### State text
- Choice prompt: What do you want to accomplish?
- Method explanation label: How your character approaches it
- Routine action: Your character can do this without a roll.
- Uncertain action: The outcome is uncertain. Your character's capability helps determine the result.
- Roll button: Roll the d20 (only if actual roll is legal)
- Result heading: What happened
- Additional choice prompt: What will you do next?
- Resolve decision (only if permitted): Spend Resolve to try to improve the result, or accept the outcome. Spending Resolve now means less is available to invest later.
- Agency decision (only if permitted): Use an eligible Agency card, or continue without one.
- Ending: Your decisions have changed what your character knows, what they can attempt next, or how the situation develops.
- Replay: Try another approach
- Exit: Return to the game guide
- Static fallback: This is a written example of play. The interactive experience is unavailable in this browser.
- Load: Preparing the encounter…
- Error: The encounter could not be loaded. Try again, or read the written example.
- No fabricated numerical totals, fixed success/failure descriptions, unavailable action or forced die roll. Author actual branch copy after domain state and approved scenario decisions; each result must reflect the real resolved state, preserve uncertainty and distinguish success, failure, partial outcome and consequence where supported. No placeholder success text deployed.

Layout: scene heading and short stakes, real labeled choices, accessible consequence region, action/resolution controls, reset/exit; use F# domain state, Limen runtime and Forma presentation. No fake card interactions. Static no-script guide remains available.

## 9. Library and group onboarding

### /library/
Metadata: Explore Aevor's curated reference material, from historical settings to equipment and hidden knowledge.
Eyebrow: The library
H1: The things we know.
Lead: Every discovery begins with something familiar, a place, an object, a record or a question.

Body: The library brings together the material that helps players understand the world and the possibilities within it. Historical references are distinguished from the fiction of Aevor, and uncertain or developing game concepts are identified as such.

Eligible collection introductions (publish only with real entries):
- Places and history: Discover the streets, institutions and daily life behind Aevor's opening setting.
- Equipment and possessions: Explore what characters could carry, use and rely upon in the period.
- Hidden knowledge: Read about the difference between encountering the extraordinary and understanding it.
- Cards and rules: Find reviewed game examples and references compatible with the current rules.
- Supernatural ecology: Explore what is known, suspected and still unresolved about extraordinary beings, where player-safe content is available.
Use atlas index; source notes and category filters only when useful. Each actual entry has title, short lead, body, source/fiction status, related reading, relevant reviewed mechanics or clearly marked absence. No empty headings.

### /start/
Metadata: Find the materials and information your group needs to begin playing Aevor.
Eyebrow: Start playing
H1: Bring Aevor to your table.
Lead: Gather your friends, bring your curiosity and decide what happens next.

Body: Aevor is designed for people who want to explore mysteries together. You do not have to be an expert in your character's profession, and the introductory materials should help your group learn by making meaningful decisions.

**Before your first session**
Read the available quick-start guide, choose compatible characters and gather the materials listed with the scenario. One player prepares to guide the world and the others decide what their characters do. Check the rules version on the materials before beginning.
Only when materials exist: Quick-start guide; Characters; Printable cards; Game master materials; Player handouts. Provide actual links, format, version, file size where known and licensing. No download section until real files.

**Invite your group**
Suggested share text: “Aevor is a tabletop roleplaying game of investigation, danger and discovery. It begins in 1927 Chicago and asks what capable people do when the ordinary world stops making sense.”
Provide native share/copy link only when implemented; plain shareable URL works without runtime. No account required for intro.

Until starter readiness: do not expose Start Playing as a false promise. An available short playable encounter can serve as first real start path, with accurate availability and links.

## 10. Implementation handoff and editorial review

For each route: validate copy source and release status; choose existing Forma page components and the typed composition described in companion CSS contract; render copy without raw style or placeholder; implement real links; check text at widths/themes, keyboard, no-script; review artwork eligibility; record exact version and evidence. Use concise copy above as baseline, adapt only for factual/canonical consistency or meaningful editorial improvements, log decisions. New rules, new story events and character biographies outside existing sources remain proposals until approved. The initial copy bank is not a complete final rulebook, final card deck, historical catalog, full scenario or playable branching script. Do not invent those to satisfy page count. Continue independent eligible work and record precise blockers.
