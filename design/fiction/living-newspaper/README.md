# Living newspaper, draft 01

**Status: DRAFT for owner review. Working title only. Not approved. Not canon. Not published.
Not linked from the website.**

Expansion 2 of the 18 December 2026 expansion order
(`docs/website/development/implementation-queue.md`; `docs/coordination/MASTER-AGENT.md` §5).
Branch `fiction/living-newspaper-01`, from main at `51a14ea`. The repository had no home for
fiction drafts, so this folder, `design/fiction/living-newspaper/`, is new.

"Living newspaper" and *The Chicago Morning Semaphore* are working titles.

## What is here

| File | What it is |
|---|---|
| [evidence-map.md](evidence-map.md) | Proposed times, places and physical facts for the WEB-ENG-12 Archives case; who knows what and when; how clues combine; ordinary explanations; near match; what stays unknown. **Editors only. Not for publication** |
| [issue-01.md](issue-01.md) | Invented Chicago daily, Thursday 23 June 1927. Nine ordinary items, one item carrying a clue, one unrelated report. Also the transcript |
| [follow-up-01.md](follow-up-01.md) | A correction from Saturday 25 June 1927 that changes one inference. Also the transcript |
| [layout-descriptions.md](layout-descriptions.md) | Text description of how each page would be laid out. No images exist |
| [history-vs-fiction.md](history-vs-fiction.md) | Every real-history claim with its source, every invention, and what has no source |
| [reading-tests.md](reading-tests.md) | Editorial self-checks: each document alone, both orders, with the archive records, negative control, spoiler check. Failures and fixes recorded. **Not human reader tests** |

## In one paragraph

Passengers at an invented Southwest Side depot hear a station bell, which has had no electric
current for a week, sound four notes while a freight whistles. The paper prints a flagman's
guess that the passing freight shook it. Two days later the night operator writes that the
freight was standing still 300 yards away. That is all the newspaper knows. The archive case
(not yet built) would add a radio engineer's log, a repair ticket, the station's record and a
conductor's letter. Together they suggest the notes did not come by wireless. No cause is given
anywhere, because none has been authored.

## What the owner needs to decide

1. **Is the evidence map acceptable as the basis for the WEB-ENG-12 case?** It proposes the date (16 and 21 June 1927), the places, the train times and the use of Chicago's daylight saving time against railroad standard time as the puzzle's fair trap. Recommendation: accept as provisional and hand to the archive editor.
2. **Is there a hidden cause, and whose is it to write?** This draft has none. The case works as a puzzle that ends at a testable hypothesis. If the owner wants a cause behind it, the texts should be re-checked against it before use.
3. **Which newspaper?** The owner approved two in-world papers, *The Lakefront Clarion* and *The Evening Lantern*. This draft uses a third, smaller invented paper so that nothing is pinned on those two. Recommendation: keep a small third paper; choose its final name after a clearance search.
4. **Is the bell motif wanted here?** See continuity question 2.
5. **May real institutions appear at all?** The ordinary items name real bodies (Surface Lines, Federal Radio Commission, Reserve Bank, Ford and others) only with sourced facts. `docs/art/in-world-names.md` swaps real names for invented ones in artwork. If that rule should extend to fiction text, the ordinary items need rewriting.
6. **Two real-fact items carry an invented date of announcement** (Surface Lines figures; the health department's diphtheria warning). Acceptable, or cut?
7. **Proceed to expansion 3?** The expansion order asks for review of each expansion before the next starts.

## Dependencies on the Archives case

- The case itself (WEB-ENG-11, 12, 13) is not built. The four records exist only as proposed content in the evidence map.
- The newspaper relies on these values: bell disconnected 13 June; bell sounded about 9:45 city time on 21 June; freight held at the signal 9:44–9:51 and past the platform 9:53 city time; reporter did not reach the night operator on the 22nd. If the archive editor changes any of them, both newspaper texts must change.
- The follow-up doubles as the case's optional hint (WEB-ENG-12): it gives one city-clock time to set against the ledger. If the archive editor writes a different hint, decide whether to keep both.
- Reading test (e) found that the newspaper can stand in for part of the conductor's letter. The repair ticket stays indispensable. The archive editor should confirm that still meets "require both evidence paths".
- WEB-ENG-13 wants case data in a reviewable source for the site generator. This folder is prose, not that source. Converting it is website work.
- Stable URLs, share links, transcripts on the site, the compare-notes invitation and browser tests are all still to do, and belong to the website lead.

## Open continuity questions

1. **Whistle motif.** The Warehouse trial uses a person's whistled pattern. This case uses a locomotive whistle and a repeated figure of notes. WEB-ENG-12 says the case is unrelated to the Warehouse, and nothing here links them, but two "pattern with a whistle" stories side by side may read as connected. Owner's call.
2. **Bell motif.** `design/playtest/the-bell-beneath-the-city.md` (reference adventure) and instrument I-019, Threshold Bell (`design/cosmology/magical-instruments-and-manufacturing.md`), both involve bells. This draft asserts no link and was written without using either. If a link is wanted, or must be avoided, the object can be changed; WEB-ENG-12 itself specifies a platform bell.
3. **Eleanor Voss (RC-01)** is a licensed amateur who logs odd signals and mends neighbours' sets. She would be an obvious person to hear about this. She is deliberately absent, and the engineer and repair shop are other people. Whether she ever touches this case is for the owner.
4. **Jack Mercer (RC-02)** is a former newspaper researcher. Which paper is not established. This draft does not make it the *Semaphore*.
5. **Where is Ferrier Park?** "Southwest Side" only. Invented street and station names were not checked against a 1927 street guide.
6. **Does the figure recur?** The texts leave open whether it happened on other nights. A later issue could report a night when nothing happened, which would be a strong ordinary note, but it would be a new case fact and was left out.
7. **The second whistle on 21 June** produced nothing anyone recorded. That is deliberate and unexplained. Keep, or drop to simplify?

## Research gaps this draft exposed

Listed in full in [history-vs-fiction.md](history-vs-fiction.md) §3. The one that matters most:
Chicago's daylight saving time and the railroads' standard time in 1927 are not in the
repository's research. The case timing leans on them. They were checked against one outside
source (Chicago Public Library) on 2026-12-19 and should get a proper research entry. The real
weather for 22–23 June 1927 was not looked up; the weather report is invented.

## AI transparency

Drafted by an AI model (Claude) under the project's AI transparency policy
(`docs/ai-transparency-and-public-positioning.md`). It has had no human editorial review. Do not
describe it as reviewed, verified or tested with readers until that has happened.
