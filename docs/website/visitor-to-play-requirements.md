# From first visit to first game

Owner direction, December 18, 2026 • WEB-ENG • internal implementation brief

Extend the [experienced gamer baseline](experienced-gamer-descriptive-website-baseline.md) and [implementation queue](development/implementation-queue.md). The visitor should leave with a decision they made, a character they want to bring, or a specific session they can propose. These requirements authorize development on a website branch. Example fiction, interface wording and trial mechanics remain drafts. Release, artwork approval, participant enrollment and publication of the internal packet remain separate decisions.

## Start here

Work in kemiller2002/aevor. Read the latest main, website/README.md, website/generate.fsx, website/verify.fsx, website/tests, the [owner decisions](development/owner-decision-queue.md), the [artwork policy](original-artwork-policy.md) and linked baseline. Inspect the actual route and content files. Record base SHA and relevant PR heads. Recheck the old preview address against the current Pages configuration and authoritative domain records available in the project. The old aevor.kevinmmiller.us address returned GitHub Pages 404 in a prior review. Report observed status, avoid guessed public URLs, and continue with local builds. No DNS, Pages or domain changes.

Reconcile these open PRs as observed on December 18. Check actual status and diff against current main before reuse. Some are requirements only. Preserve existing work, test compatible changes together on the candidate, record provenance, and never close, overwrite or merge their branches automatically.

| PR | Reuse or reconcile |
|---|---|
| [39](https://github.com/kemiller2002/aevor/pull/39) | Editorial accuracy and unsupported claims |
| [42](https://github.com/kemiller2002/aevor/pull/42) | One card per deck on The Game and canonical renderer |
| [46](https://github.com/kemiller2002/aevor/pull/46) | Character and campaign imagination prompts |
| [48](https://github.com/kemiller2002/aevor/pull/48) | Owner's Midnight-only direction, remove switcher, reconcile previous two-theme tests |
| [54](https://github.com/kemiller2002/aevor/pull/54) | Combat, magic and Isaiah's Villefranche story |

Keep the approved cinematic Chicago composition, hero, headline and lead. Use Forma, the existing F# static generator, typography, brand tokens and route table. Keep dark styling, readable contrast, deliberate lighting and varied editorial layouts. Use only publication-approved artwork by exact hash or permitted existing CSS scenes. Do not weaken build checks, add client scripting, trackers, accounts, external dependencies or a second application. Support links, fragments and native disclosures. Add noindex to every new generated route through the existing shell. Noindex offers no privacy.

## Delivery order and ownership

| Wave | Lead assignment | Independent review | Exit |
|---|---|---|---|
| A | Web lead owns shell, navigation and integration. Encounter writer owns the door scene. | Fresh player reviewer and accessibility reviewer | WEB-ENG-01–04 and 15–16 work end to end, with real code and automated route checks |
| B | Character writer, mechanics editor and GM editor work in separate fragments | Rules reviewer checks version and player safety | 05–10, playable example and shareable session invitation |
| C | Archive editor and world editor use a shared evidence map | Independent mystery solver tests alternative readings | 11–14, two partial discoveries and a joint inference |
| D | QA and integration lead | Fresh GM and phone review | 17–20 across all waves, evidence and exact blockers |

Start independent content work immediately. Run all possible waves in each pass. Leave a working small journey before broadening scope. Route names below are proposals. Preserve existing paths, deep links and browser history.

## A • Let someone act

**WEB-ENG-01.** Add one prominent “Try a scene” action to the first screen alongside a quieter “How to play”. Keep World accessible. Avoid crowding the hero on phones. State that the short, solo preview needs no signup, dice or rules. Link directly to the first decision. Include a persistent “Play Aevor” destination for visitors already looking for a session.

**WEB-ENG-02.** Build a complete, spoiler-safe encounter using Isabel and her friend's open door. Keep it separate from Isaiah's oilskin passage and the Warehouse solution. Preserve the friend's warning, packed bag and the movement of the drawing itself. No lore explanation, universal door rule or preordained bad choice. Suggested opening for editorial review follows.

> “Leave it open, Isabel.”
>
> Your friend has packed a bag. She tells you she’s going somewhere without doors. When you ask what she means, she draws a door on the back of a receipt and puts it on the table.
>
> The paper lies still. The little brass knob turns.
>
> What do you do?

**WEB-ENG-03.** Give all five choices individual consequences and one further decision each. Use this provisional branching plan or a documented equivalent. Establish observable facts in advance. On each path carry one fact or cost to the ending. Accept unexpected player ideas in the tabletop invitation.

| First action | Observation or cost | Second decision |
|---|---|---|
| Examine the drawing | The pencil line at the hinge bends while the receipt stays flat | Mark the hinge or watch the real doorway |
| Ask what happened | She says the knocking stopped when she opened the apartment door | Ask about the first knock or help her leave |
| Tear the receipt | You lose the intact drawing. The knocking continues from one scrap | Keep that scrap or leave both behind |
| Leave with her | You reach the open stairs together. The evidence stays upstairs | Warn a neighbor or get her into the street |
| Close the door | Your friend backs away as the real latch starts to lift | Reopen it or hold it while she takes the fire escape |

**WEB-ENG-04.** Deliver at least three materially distinct endings across the ten paths. Name what changed, what stays unknown and what another person might do differently. Allow retry, return to the previous choice, share a spoiler-safe start and continue to a character or session. Do not leak other outcomes through global navigation, titles or link previews. Label this as a narrated sample with scripted branches. No fake die rolls or simulated randomness.

## B • Give them someone to play and a group to invite

**WEB-ENG-05.** Add “Who would you be?” to Characters. Use six selectable concepts covering investigation, medicine, bootlegging, archaeology, stage magic and railway engineering. Each has an ordinary ambition, useful competence, relationship and impossible complication. For example, a stage magician wants a theater booking until an audience member recognizes what the imitation is meant to do. Keep recurring protagonists, example concepts and Warehouse trial roles distinct.

**WEB-ENG-06.** Each concept branches on at least two motives. Give each of the resulting 12 or more outcomes a short first-person pitch, a useful skill, someone owed a favor, a question for another player and a decision for the first session. Make it selectable as text and linkable without storing personal data. Changing motive must change the pitch and opening decision. Offer a blank prompt for original characters. Future Virtual import is deferred pending an actual compatible, authorized interface.

**WEB-ENG-07.** On /play/ put an example before the long overview. Let visitors decide whether to spend Resolve after a short roll, see the resulting cost, compare a card-assisted alternative and continue without a card. Show a World card and an Agency card in context using source-backed IDs. Explain who acts, what is uncertain, what each result changes and why competence can suffice. Keep the full reading path.

**WEB-ENG-08.** Provide six concise examples across the existing pages covering Resolve, cards, conflict, magic, ancient adaptation and campaign continuity. Use decisions followed by observable consequences. Include nonviolent resolution and withdrawal, a practiced procedure whose execution can succeed without manifestation, an ancient actor unable to learn without an observation channel, and a later scene preserving a real victory. Cross-link Isaiah's story where available. Never silently blend 2d6, descriptive examples and W1. Verify numbers against one identified trial version, label prototypes and distinguish deferred advancement from current play.

**WEB-ENG-09.** Create a Play destination with separate “I want to play” and “I want to run a game” paths. During development offer the working solo preview, concepts, player-safe Warehouse introduction and GM overview. Present the Warehouse trial target as 3–6 players plus one GM, 90–120 minutes, six pregenerated roles, one d20 per player, two decks and multiple solutions. Recheck the latest candidate before using any detail. No public access to the internal PDF, private branch, solution, GM notes, research or test logs. Never promise a date or an unavailable download.

**WEB-ENG-10.** Give the GM a selectable spoiler-safe invitation with a stable player-facing link. Example draft follows.

> Who’s up for a mystery in Chicago, 1927? A dockworker hasn’t come home. His sister heard him calling through a warehouse door. When they opened it, nobody was there. Who would you bring to look for him?

Use the approved canonical URL when known and relative links in preview. Offer a public starter package only after explicit release approval and version verification. Test preview, approved and withdrawn states with synthetic assets excluded from deployment. Ensure unavailable buttons disappear and old links have a safe fallback. Keep player and GM materials separate.

## C • Make discovery worth sharing

**WEB-ENG-11.** Launch a small Archives case with two entry points and at least four accessible, original records across three formats. Provide transcripts, provenance as fictional material, cross-links, a case index and spoiler-safe share links. Avoid requiring a hover, precise image inspection or color discrimination.

**WEB-ENG-12.** Prototype a case unrelated to the Warehouse. A radio engineer's log records a repeat signal accompanying a freight whistle. A repair ticket places the receiver out of service during the second reception. A station ledger records the whistle time. A conductor's letter describes the same notes heard on an unpowered platform bell. One route supplies times and the other physical constraints. Make the combined evidence support a new testable hypothesis while leaving plausible alternatives. Author exact timestamps and locations before implementation. Keep this fictional puzzle provisional. Require both evidence paths for the intended deduction, include a solo route to both, and never pretend a static link is secure. Test each half alone, the pair in either order, and a misleading near match. Offer an optional hint and a compare-notes invitation. Publish no campaign secrets.

**WEB-ENG-13.** Store case ID, version, evidence, observations, competing explanations, dependency links, hints, reveal and follow-up in a reviewable source. Support adding another case through the existing generator. Never promise recurring releases. Keep old evidence URLs stable.

**WEB-ENG-14.** Build “How far will you go?” using five linked scales from Chicago to international expeditions, extraordinary discoveries, other realities and ancient intelligences. Give each a concrete ambition, a choice, a cost, a possible collaborator and a relevant adventure. Include wonder, humor, commerce and ordinary human stakes. Preserve uncertainty about the oldest beings.

## D • Navigation, verification and handoff

**WEB-ENG-15.** Map Enter Aevor to home, The World to /world/, Your Character to /characters/, How to Play to /play/, Adventures to /adventures/, The Archives to the new index and Play Aevor to a distinct start route. Use the wordmark for home if space is limited. Keep About, GM and campaign routes reachable. Do not expose empty destinations. The homepage should remain a cinematic entry, with details on distinct pages.

**WEB-ENG-16.** Each new page has an obvious onward choice and a return route. From home require one activation to the opening choice or Play destination. Check refresh, browser back, deep links from nested and root deployments, keyboard-only operation, visible focus, logical reading order, reduced motion, text zoom, 44 CSS pixel primary touch targets and no horizontal scrolling. Preserve the visible choice on smaller screens without hiding essential story text.

**WEB-ENG-17.** Build via bash website/build.sh. Extend the actual acceptance suite under website/tests. Run npm ci there and test Chromium, Firefox and WebKit at 320, 375, 390, 768, 1024, 1440 and 1920 widths, including no-script operation. Capture representative screenshots of entry, choice, consequence, character, invitation and paired clue views. Verify link integrity, noindex, approved assets, no new scripts and no internal materials in output. Run negative controls for broken route, stale specimen, leaked solution, unavailable download and missing return path. If a tool is unavailable, record that gap and run other checks.

**WEB-ENG-18.** Maintain a route and outcome matrix. Exercise every branch, all 12 character outcomes, each mechanics choice, the two archive orders and both Play paths. Record expected and observed result, tested SHA, fixture, evidence and reviewer. A link check alone cannot establish that choices matter. Have a reviewer compare the actual endings and identify a consequence unique to each path.

**WEB-ENG-19.** Prepare a fresh-visitor protocol for a player, a GM and two people comparing clues. Can they explain what they did, invent a character, pitch a session and uncover a connection? Record observed confusion separately from hypotheses. No analytics, enrollment, participant contact or personal data collection in this assignment. Simulated reviews cannot establish actual conversion or player enjoyment.

**WEB-ENG-20.** Work only on website/visitor-to-play or a scoped child branch. One lead owns shared files. Keep Website and Warehouse work independent. Checkpoint each run under docs/website/development/visitor-to-play/ with version, path claims, requirement status, changes, test commands, failures, reviewer, unresolved dependencies and next executable step. Verify the remote commit. Continue unblocked implementation after failures. Escalate conflicts in approved direction without stopping independent work. No merge to main, release, external messages or deployment. End with a reviewable candidate and explicit untested items.
