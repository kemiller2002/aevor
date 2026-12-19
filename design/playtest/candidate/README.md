# The Warehouse That Remembered • W1.2b TRIAL

Internal d20 candidate. G0 review incomplete and G1 open. The operative rules are pages 2–7 of Warehouse.pdf, built from guide.txt. See [lead checkpoint](handoff/runs/2026-12-19-lead-b.md), [input hashes](handoff/inputs.sha256), [source map](handoff/main.sources) and [child index](handoff/children.tsv). The 215 child links establish scope only. All numerical and scenario choices remain reversible. No participant activity or external distribution authorized.

## Set up

Download Warehouse.pdf. Page 1 is the facilitator's start sheet and repeats these instructions. Print US Letter, actual size, single sided. Print page 1 once. Print page 2 for each player and page 3 once for the table to share. Print pages 4–7 once for the facilitator. Cut the note off page 7. Give it only to the researcher if present. Choose three to six different sheets from pages 8–13. Print pages 14–23 once on opaque stock. Cut on lines, clear of the outer margins, into 24 World and 36 Agency cards. Use a pencil and one d20 per player and share one die with the facilitator if needed. Keep a sheet of scratch paper for positions. Read the opening and start with the sister. Keep the sealed pages out of sight.

That is 2n + 16 sheets for n players with one role sheet each: 22, 24, 26 or 28 for three to six. The guide and this file now agree that page 3 is shared. W1 had this file asking for a copy per player. The guide's instruction was kept because the page is the table's timing reference, the guide is the only instruction a facilitator holding the PDF sees, and it costs n − 1 fewer sheets. No evidence from play favours either. Allow 90–120 minutes at the table. The four timed parts total 85 and the rest is for choosing roles, the opening and slack. These are targets. No play time has been observed and preparation time has not been measured.

Warehouse-nocut.pdf is a separately labeled comparison variant, not the packet. It replaces the 24 World cards with uncut printed draw-order lists and changes nothing else. See the run record before using it.

## Retained W1 decisions and checks

See sources.txt for primary input blobs. Approved d20, two-deck, section trading and functional injury decisions govern over integrated-01. Keep the frozen 2d6 adventure and its different warehouse outside this packet. Page 2 defines the trial roll, page 3 its timing, pages 4–7 the scenario. Cards use the integrated prototype wording. No universal creature resource. No permanent purchases in this trial.

- Free chains stop on success to bound time and prevent fishing for margins. A qualifying extra die is optional. Five-point margins add a declared effect without extra dice. Two commitments preserve repeat spending. A paid die always adds at least ten. A cancellation spends both points and creates no die.
- A control allows no cancellation. W1 uses B, one cancellation per action. C allows one per commitment. At +5 vs 25 with initial 1 and paid tens, A gives 26, B gives 16, C gives 6 against two willing counter points. B preserves a second chance without allowing unlimited interference.
- Independent SA-12 recurrence supplied 12 expected probability values. verify.mjs reproduces them and propagates the full remaining pool distribution across a scripted specialist 18, ordinary 18, specialist 25 sequence. No cards, help, opposition or opting out. With two commitments and three starting points the final success probability is 80.405% and 50.402% finish empty. Five points gives 99.771% and 3.804% empty. A single commitment makes the last action 70.875% for either pool here. Test three and two commitments first. Scarcity, hoarding and table enjoyment remain open.
- No redraw for incompatible effects to preserve uncertainty. A single helping reduction avoids stacking. Optional aspiration and retained award keep the story consequential while prices remain untested.

## Scripted walkthrough for replay

Stack Agency A01–A06 in order, deal two consecutive cards each to negotiator, mechanic and researcher. World order W01, W02, W03, W04. Leave other cards in ID order. Start with three points each.

1. W01. The sister repeats the whistle. Negotiator rolls 8 + 5 against 18 for trust, plays A01 for 18 and gets an introduction. No Discover or Deceive reward for straightforward persuasion. Mechanic finds the scrape, researcher compares the reflection. Treat each distinct discovery as meaningful, draw A07 and A08 respectively. Hands now 1, 3, 3.
2. W02. Negotiator enters the office to persuade the caretaker with an evacuation plan. He agrees. Mechanic waits on the quay. Researcher takes the carbon there (Recover) while the courier takes the original. Nobody knows about the other's copy. No extra points. Pause here and keep the same hands, positions and W02 if the session stops.
3. W03. Start clear of the echo's return stroke. Caretaker shows the mechanic the stop. Mechanic stops the drive before ignition. Negotiator escorts the family, rolling 10 + 5 + 3 against 12, also securing the family’s papers as agreed. Researcher traces at 25, rolls 14 + 5 and pays one for a raw 2, reaching 29. Draw W04 privately. No established common interest, so no effect. Original guide seated. The two outlines align. Nobody has an action left to escort Tomas. Trace is Discover. Draw A09 and discard A05 to keep three. Stop and evacuation are Protect, with no draw. Courier departs with the original.
   Next exchange, W05. Mechanic leads Tomas out with a clear approach, no roll. Classify this rescue as Recover, outside the listed rewards. Leave the overlap open.
4. Decline Legacy. Record the family safe, Tomas out, fire prevented, overlap open and carbon retained. Give each one point for learning through the emergency if the players explain what changed. Example balances 4, 4, 3. No trade or reset.

Negative replay: remove researcher, use whistle and quay line from a secure position, raw 16 + 2 succeeds. Shift the guide and a successful trace alone cannot open the passage. Leave with the copy before entering and record the rescue unresolved. These are authored walkthroughs, not observed player decisions.

## Evidence and open work

Run node verify.mjs and node ancient.mjs. See results.txt. The ancient custodian is a separate synthetic example. No custodian is imposed on this adventure. Losing the shared grid defeats both preparations, and no fallback restores the destroyed anchor. Inventory stress checks conservation, not card semantics. The subset check proves only one available numerical route per party under stated assumptions. Counter checks inject eligibility, so they do not prove actor perception.

Rebuild with Python, ReportLab 4.4.10 and python print.py using guide.txt and the two HTML sources. python print.py --nocut builds the variant from guide-nocut.txt and world-orders.json. Run python render_check.py with PyMuPDF and Pillow. PDF checked for 23 rendered pages, word bounds, card counts, version marks and GM-only terms kept off player pages, with visual inspection of rendered pages. Run node handoff/rulings.mjs for the six replayed findings and node nocut.mjs for the variant. Run node handoff/check.mjs for current fingerprints. W1 and W1.1 hashes are archival. Use the matching commit to replay either. Run python handoff/replay.py for all checks in a temporary directory. HTML browser print unverified. No paper print or cut test and no human trial yet.

queue.tsv covers all 68 parent rows. SA identifiers assign review roles, not running jobs. Common dependency for domain acceptance is G0. Evidence above is partial for PT-001–007, 010, 016–022, 050–055 and 058–059. No row closed. Recheck affected rows whenever source blobs, packet or rules change. Review the 32 IX cases against W1 and attach individual traces next.

- D01. Review synthetic card predicates independently, particularly untimed interventions, same-window competition and future draws. New text requires regeneration and replay.
- D02. Independently check G0 against child requirements, including interruption, spent actions and no-effect magic. Expand failure cases and adversarial runs before G1.
- D03. Test novice facilitation, timing, partial groups and physical legibility. In an authorized session ask players to teach back a cancellation, rescue and section break. Observe lookups, stalls, dead draws, cost of later actions and whether the combination felt discoverable. Stop for discomfort. No participant data collection or export authorized by this file.
- D04. Further historical, economic, progression, campaign and virtual parity work remains open. No real Chicago site is claimed.

