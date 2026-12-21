# Six-player GM stress test

Research from 78abc74 using the three-perspective protocol and Warehouse W1.2d at 6ed6265. Fiction combines existing provisional motifs in a new scene. No canonical rule changes or human timing claims. Run node stress.mjs under Node 24 to regenerate results.json.

## What was exercised

One crowded exchange with six actors, the Returning Drowned, the ghost Watchman, a repeating echo, rising water, localized grip loss, conditional tracing, two separate rescues and a register. A guard intercepts or assists the witness. The technician can stop the drive or sever after escort if already stopped. The researcher can trace or escort if already traced. The porter needs the runner after grip loss. A runner fetching the book cannot also take the second handle. A landed grasp affects only grip. The echo follows the link, not the ghost or the Drowned.

E2 deterministic stress test. Vary 16 binary inputs listed in stress.mjs. Include both starting water levels, prior magic and ghost progress, initial injury, action choices and supplied resolution outcomes. These are already adjudicated successes and failures, not dice probabilities. Many inputs are irrelevant on particular branches. 65,536 input combinations yielded 1,568 distinct snapshots across two observation points. No frequency here predicts human error or game balance.

The event simulation uses a compact ten-field state, including two player-held fields (action availability and grip). Worker identities use a bit per person on the computer, separate boxes at the table. A separate closed-form calculation of 15 detailed values from starting inputs matched every final state. Five derived indicators are omitted from the compact record (passage, gate, flooded floor, closed route and echo recurrence). Never erase the inputs needed to derive them. This comparison concerns information content. Existing Warehouse rules already give players ownership of their resources and actions.

Saved and restored state twice per input, after the grasp and after water advances. Checkpoint position is supplied by the harness. It does not test arbitrary mid-roll saves, physical usability, card timing, resource conservation or multiple exchanges. The script tests one allocation of actions. In open play anyone suitably placed may take a feasible role. The example labels in results.json list actions taken, not necessarily successes.

## Compression failures

Each count is the number of distinct shortened records that corresponded to at least two different detailed snapshots when that one shortcut was applied. They are not percentages, comparable risk scores or counts of mistakes.

| Shortcut | Ambiguous records | Keep instead |
|---|---:|---|
| Forget guide position | 624 | One seated mark separate from severance |
| Omit grip loss | 496 | Player's injury line |
| Keep only passage open instead of drive and chalk | 352 | Two cause marks |
| Forget used actions | 252 | Player action markers |
| Count rescues without names | 24 | Mae and Tomas separately |

In 16,384 constructed inputs the guard was asked to help after interception. The model denied a second action. In 18,432 the gate was open but grip loss and an already committed runner blocked the scripted lift. No automatic substitution. These are deliberate conflicts.

## Human pilot still open

Use fresh groups and the existing consent and accessibility procedures. Compare TABLE.md against the same scene with a separate line for each of the five derived facts. Keep starting facts and outcomes fixed for the facilitator replay. Start at water 3, guide seated, drive stopped, chalk complete, ghost unconvinced, grip intact. Interception misses, proof succeeds, runner takes the book, escort succeeds and technician removes the guide afterward. Pause after the grasp. Expected end is Tomas and book safe, Mae still pinned, grip lost, echo ended and route closed. Repeat with the runner helping instead and a successful lift. Both people should be safe and the register left behind.

* Beginner. After up to five minutes of explanation, ask which person can still be helped and what it would cost. Record follow-up coaching separately.
* Optimizer. Try spending the guard twice, reusing the runner, reopening a severed link with chalk alone and claiming duplicate rescue credit. Allow a credible alternate means.
* GM. Observe ruling time after clear intent, lookups, missed warnings, state corrections and forgotten settled facts on resumption. Check the under-ten-second injury target. Ask whether consulting players' markers interrupted play. Record this outside the GM sheet. If a facilitator misses the next event, try a single pointing token before adding new tracking.

No human sessions conducted. The test establishes which distinctions survived the encoding. It cannot show that a person will notice or remember them.
