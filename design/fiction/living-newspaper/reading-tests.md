# Reading tests

**These are editorial self-checks: one editor reasoning through each reading, written down.
They are not tests with human readers, and they say nothing about what real people will notice,
enjoy or misread.** A human check is still needed before anything here is used.

Method: for each pass, the expected result was written first, then the text was read as a reader
holding only the stated documents, and what could actually be concluded was recorded. Pass 1 ran
on commit `5089805` (first drafts). Failures were fixed in `2a0148e` and `cc9c545`. Pass 2 ran on
the fixed text. The four archive records do not exist yet; passes that use them read the
proposed content in [evidence-map.md](evidence-map.md) §5.

## Summary

| Check | Pass 1 | Pass 2 |
|---|---|---|
| (a) Issue alone | Pass, with one overrun (item count) and one accepted ambiguity | Pass |
| (b) Follow-up alone | Pass | Pass |
| (c) Issue, then follow-up | **Fail**: two inferences changed, not one | Pass |
| (d) Follow-up, then issue | Pass | Pass |
| (e) Issue + four archive records | Pass, with one partial bypass left open and flagged | Pass, same flag |
| (f) Unrelated report as negative control | **Fail** twice: a stray advertisement, and an open time gap | **Fail** once more (the fix created a time coincidence), fixed, then pass |
| (g) Spoiler check | Pass | Pass |
| Arithmetic and dates | Pass | Pass |
| Names | **Fail**: one firm name too close to a real firm | Pass |

## (a) Issue alone

**Expected.** A reader with no other document follows every item. From the bell item the reader
concludes: a station bell with no current sounded four notes at about 9:45 on Tuesday night while
a freight whistled; the likeliest cause is the shake of the passing freight. The reader cannot
reach anything about wireless. The page reads as a newspaper, not as a puzzle.

**Observed, pass 1.**

- Bell item: conclusion as expected. Who, where, when and the offered cause are all in the item. The flagman's quote explains why a bell without current can still sound (loose hammer), so the reader is not left stuck on that.
- The flagman's shake accounts for tapping, not for "four notes, and then the same four over". The item does not press the point. A careful reader notices; a casual one does not. Intended.
- Mrs. Oberholt says the freight was whistling "down the track". The flagman says it comes "through there". The issue already holds a small tension between the two. Intended; the follow-up turns on it.
- **Overrun.** The brief asks for 6–9 ordinary items. Pass 1 had ten, plus weather and classifieds. *Fix:* ball score and festival merged into "Neighborhood Notes". Now nine, plus the weather ear and the classified column.
- **Ambiguity, accepted.** "A quarter to ten" is not marked city time, and the rail notes on the same page say the Harlow road's cards read in standard time. A reader could wonder which clock the witnesses meant. A 1927 city paper would print city time unmarked, so no fix was made in the issue. The follow-up says "by city time", and the archive ledger is headed "Standard time".

**Observed, pass 2.** As expected. Nothing in the issue alone leads to wireless at Thane Street.

## (b) Follow-up alone

**Expected.** A reader who never saw the issue understands what was reported, what is being
corrected and what remains unknown.

**Observed, both passes.** The first paragraph restates the original report (which bell, when,
no current since 13 June, what cause was offered and by whom). The operator's letter gives the
correction. The last lines say no explanation is offered. Standalone. The reader concludes: an
idle bell sounded; the passing-freight explanation is wrong because the freight was standing 300
yards off; slow suburban coaches were moving nearby, as on every night; cause unknown.

## (c) Issue, then follow-up

**Expected.** Exactly one inference changes: "the passing freight shook the bell" is withdrawn.
Everything else the reader believed after the issue still stands. The case is not resolved.

**Observed, pass 1. FAIL.** The draft follow-up ended with the operator writing, "I heard the
whistle. I did not hear the bell, being inside at the levers." That shifts a second belief: it
invites the reader to doubt that the bell sounded at all. Two inferences moved.

*Fix:* the sentence was cut. The follow-up now says only that Mr. Rusk offers no explanation.

**Observed, pass 2.** Inventory of beliefs after the issue, and what the follow-up does to each:

| Belief after the issue | After the follow-up |
|---|---|
| The bell had no current | Unchanged (restated) |
| It sounded four notes about 9:45 Tuesday | Unchanged |
| A freight was whistling then | Unchanged, and now placed: at the signal, calling to be let in |
| **The freight was passing and its shake set the bell going** | **Withdrawn.** It stood 300 yards east for seven minutes and passed at 9:53 |
| The cause is ordinary | Still open: slow coaches on the crossover, the sound of the whistle, a prank, mistaken witnesses |

New facts that add detail without reversing a belief: the whistle was blown twice; the hold
lasted seven minutes; a suburban train was crossing over. One inference changed. Not resolved.

## (d) Follow-up, then issue

**Expected.** A reader who meets the correction first can go back to the issue without being
confused, and ends in the same place as in (c).

**Observed, both passes.** The reader reaches the bell item already knowing the flagman was wrong
and reads his quote as the discredited guess. Mrs. Oberholt's "whistling down the track" now
reads as agreeing with the operator. The issue adds the witnesses' names, the count of three or
four repeats, and the man who looked for a boy with a stick. End state identical to (c). The
issue's rail note on standard time lets this reader work out that 9:53 city time is 8:53 on the
railroad's clock.

## (e) Issue with the four WEB-ENG-12 archive records

**Expected.** The newspaper agrees with the records, strengthens the bell half, and does not make
either archive route unnecessary. All four records together support the hypothesis in the
evidence map (§7) and leave the listed alternatives standing.

**Observed.**

| Reading | What the reader can conclude |
|---|---|
| Route A only (log + ledger) | After converting city time to standard time, both receptions fall on No. 77 calling for the board. Natural guess: a wireless effect tied to that train. The intended hypothesis is **not** reachable; nothing says the receiver was absent |
| Route B only (ticket + letter) | A set was in a shop; a dead bell sounded while a freight stood whistling. No reason to connect them. **Not** reachable |
| A then B | The ticket shows the set was away on the 21st, so the second reception did not come through it. The letter adds a second unpowered object and a matching description. Hypothesis reachable |
| B then A | The log gives the ticket its meaning (there was a reception on the 21st) and the ledger times both nights. Same end state |
| Issue + follow-up + Route A, **without Route B** | Partial. The reader has a dead bell and a wireless log at the same whistle, and may suspect the two are one thing, but still believes the receiver was working. Wireless is **not** ruled out. **Flag:** the newspaper stands in for part of the conductor's letter. The repair ticket stays indispensable. Left as designed; the archive editor should confirm this is acceptable under "require both evidence paths" |
| Issue + follow-up + Route B, without Route A | Bell story twice over, plus a repair ticket. Not reachable |
| All four + newspaper | Passengers confirm the bell independently of the conductor, which weakens "the conductor made it up" (M7). The follow-up's "9:53 by city time" beside the ledger's "By 8:53" confirms the one-hour offset. Hypothesis reachable; M2, M3, M4 and M5 remain live |

Consistency checks between newspaper and evidence map, all passing on pass 2: bell without
current from 13 June; "about a quarter to ten" city against 8:44–8:45 standard; local to town
against No. 12 leaving 8:54; freight held seven minutes (8:44 to 8:51); passed 9:53 city against
8:53 standard; two calls for the board; crossover occupied; night operator not reached before
Thursday's paper; conductor's letter of the 24th saying the paper "got it wrong".

**Near match (Extra 512 West).** Read without converting, the log's 9:44 p.m. on the 21st sits two
minutes from Extra 512's whistle at 9:45 standard. The trap works on a careless reader and fails
on three printed checks (form heads; no train at that hour on the 16th; the crossover move in
the letter). Fair.

## (f) The unrelated report as a negative control

**Expected.** A reader may wonder whether the North Side chimes and the Thane Street bell are
connected. Nothing in any document should require or reward that connection, and every
attribute a reader can check should point away from it.

**Observed, pass 1. FAIL, two faults.**

1. A classified advertisement offered a five-tube radio set for sale at "2109 Thane st." It was meant as colour. A reader holding the archive records could fairly take a radio set on Thane Street for the engineer's receiver, or for a second set. That is an accidental false lead that no document resolves. *Fix:* the address moved to an invented street elsewhere (1846 W. Corbin st.). The only radio business now placed on Thane Street is Brandt's, which the repair ticket names anyway.
2. The chimes were said to sound at 8:15 "and several times more before 9". Nothing said they stopped, so a reader could suppose they ran on until the bell sounded at 9:45. *Fix:* the item now says when the chimes were put away.

**Observed, pass 2. FAIL, one fault, introduced by the fix.** The first fix had the chimes put
away "at a quarter to nine". That is 8:45 city time. The ledger has No. 77 calling for the board
at 8:44 and 8:45 standard time. The two are an hour apart, but they read as the same minute, and
the page would have handed a careless reader a ready-made false match. *Fix:* the chimes moved to
7:30–8:00 city time (6:30–7:00 standard), which matches no time in the evidence map on either
clock.

**Observed, pass 3.**

| Attribute | Thane Street bell | North Side chimes | Points to a link? |
|---|---|---|---|
| Night | Tuesday 21 June | Tuesday 21 June | Yes (deliberate) |
| Kind of sound | Notes, repeated | Notes, repeated | Yes (deliberate) |
| Time, city | About 9:45 | 7:30 to 8:00 | No |
| Same times read as standard | 8:45 | 6:30 to 7:00 | No |
| Number of notes | Four | Three | No |
| Place | Southwest Side | Ravenswood, Lake View | No |
| Heard on | A bell with no current | Many working sets, one station's wave | No |
| Cause | Not known | Found and admitted | No |
| Earlier night (16 June) | Figure logged | Chimes not yet in use | No |

Two shared features make the mistake possible. Seven checkable features contradict it. No
document asks the reader to connect them. Pass.

Other items checked for accidental links: the strawberry festival was also "Tuesday evening"
(a church hall, no link); Mrs. Oberholt's lost umbrella notice places her on the platform Tuesday
(agrees with the bell item, adds no case fact); Brandt's advertisement (agrees with the ticket,
adds no case fact); the "Dial Hunt" item mentions howling sets (general, citywide, gives the
wireless guess in Route A an ordinary footing). None forces a connection.

## (g) Spoiler check

**Expected.** No statement reveals or implies a hidden cause, a campaign secret, or anything from
the Warehouse.

The author of this draft was given no hidden cause and authored none, so there is none to leak.
The check below is against implication and against Warehouse overlap. Every statement in the two
case-bearing items and the follow-up is listed; the ordinary items are checked as a group.

**Bell item (issue 01).**

| # | Statement | Reveals a cause? | Warehouse content? |
|---|---|---|---|
| 1 | Passengers say the bell sounded four notes about a quarter to ten Tuesday | No. Reported claim | No |
| 2 | The bell has not rung in more than a week | No | No |
| 3 | It hangs under the canopy and is rung by current from the office | No | No |
| 4 | No current since 13 June; wires down with the planking | No | No |
| 5 | Road's office: battery box empty until planking is done | No | No |
| 6 | Mrs. Oberholt: a freight was whistling down the track and the bell took it up | No. A witness's impression of sequence | No |
| 7 | Four notes, repeated; three times or four | No | No |
| 8 | Simms looked for a boy with a stick and found none | No. Rules nothing in | No |
| 9 | Flagman, not present: loose hammer, heavy freight, a shake | Offers an ordinary cause, later corrected | No |
| 10 | The night operator could not be reached | No | No |

**Chimes item (issue 01).** Six statements: listeners heard three notes from 7:30; they telephoned
the paper; they feared a new station; the studio director says it was dinner chimes being tried;
they were put away at 8; he says the station should have announced it. A complete ordinary
explanation. No cause withheld, no Warehouse content.

**Follow-up 01.**

| # | Statement | Reveals a cause? | Warehouse content? |
|---|---|---|---|
| 1 | Thursday's paper said the bell was probably shaken by a passing freight | No | No |
| 2 | No current since 13 June | No | No |
| 3 | That was the day flagman's view; he was absent | No | No |
| 4 | The freight stood at the signal 300 yards east | No. Removes a cause, supplies none | No |
| 5 | Held seven minutes for a suburban train to cross over | No | No |
| 6 | It whistled twice to be let in | No | No |
| 7 | Passed the platform at 9:53 city time | No | No |
| 8 | Only the suburban coaches were moving, at a walk, as every night | No. Leaves an ordinary cause open | No |
| 9 | Mr. Rusk offers no explanation | No | No |
| 10 | The bell stays without current | No | No |

**Ordinary items (street railway, wave lengths, Reserve Bank, diphtheria, sash mill, Ford, rail
and river notes, market basket, neighborhood notes, weather, classifieds).** No statement
concerns the case except the standard-time reminder, which is public knowledge. No supernatural
claim anywhere on the page. The diphtheria item gives real disease no invented cause.

**Warehouse overlap, checked against `docs/website/visitor-to-play-requirements.md` WEB-ENG-09
and WEB-ENG-10 and the candidate on `playtest/g1-warehouse-adoption-fixes` (read, not changed).**
The Warehouse has a dockworker, a sister, a warehouse door, a quay and a whistled pattern. This
draft has none of them: no docks (the port notes list three invented steamers and nothing else),
no warehouse, no missing person. Both use the word "whistle". Here it is a locomotive's. The
shared motif is flagged for the owner in the README.

**Evidence map.** Written for editors, not for publication. It names no cause and says so in §12.

Result: pass on both passes.

## Arithmetic, dates and technology

| Check | Expected | Observed |
|---|---|---|
| 23 June 1927 | Thursday | Thursday (calculated) |
| 25 June 1927 | Saturday | Saturday |
| 13, 16, 21 June | Monday, Thursday, Tuesday | As expected |
| 2 July 1927 (first half Saturday) | Saturday | Saturday |
| Issue numbers, counting Monday–Saturday issues from 1 January | 149 and 151 | 149 and 151 |
| "A week and a day" after 15 June | 23 June | 8 days |
| "Four weeks after" 26 May | 23 June | 28 days |
| Bell silent "more than a week" on 21 June | Since 13 June | 8 days |
| Ride classes sum to the total | 133,938,656 | 74,591,973 + 55,519,063 + 3,827,620 = 133,938,656 |
| Hold at the signal | Seven minutes | 8:44 to 8:51 |
| 9:53 city time | 8:53 standard | One hour apart |
| Daylight saving 1927 | Last Sundays of April and September | 24 April and 25 September are Sundays |
| Receiver | Battery set with separate horn; dead without batteries and tubes | Agrees with `communications/README.md`. No plug-in set (ANA-044, MIS-071) |
| Telephone | Reporter and listeners telephone; no numbers, no dialling shown | Agrees with manual service as the norm |
| Radio regulation | No receiver licence; commission is new | Agrees with MIS-072 |
| Police or two-way radio | None used | ANA-038 respected |
| Not sourced in the repo | Microphonic tubes, chime whistles, electric platform bell, operator's record, weather, sunrise | Listed in history-vs-fiction.md §3 |

## Names

**Pass 1. FAIL.** The sash mill was first called "Paxton Sash & Door Company". The editor recalled a real
lumber firm of that surname and did not verify it. *Fix, as a precaution:* renamed Dunmore Sash & Door Company. No invented name
has been through a directory or trademark check; history-vs-fiction.md §4 says so.

Checked against the repository: no name collides with a recurring character
(`docs/art/recurring-character-bible.md`) or with the 24 people and 12 organizations in
`design/setting/chicago-1927/institutional-ecosystem-001.md`.

## Limits of these checks

- One editor wrote the text and tested it. The same blind spots apply to both.
- The archive records were tested as summaries, not as finished documents. Their final wording can break any pass above.
- No reader with a screen reader, a phone, or no knowledge of 1927 has seen this.
- Whether the bell item reads as "an ordinary curiosity" or as an obvious plant is a judgment only readers can settle.
