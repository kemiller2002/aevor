# Resume Aevor Warehouse development

Internal work order • Dec 18, 2026 • W1 • G0 and G1 open

Start on kemiller2002/aevor branch playtest/g1-warehouse-8e32c87 at current HEAD. W1 is f27b2bddc5eeb16a692d25938dc059c3d927404e from main 8e32c8737b0cbabca3035cf72f0227f08f98cd0f. The scheduled lead has four opportunities, Dec 19 and 20 at 09:00 and 15:00 Indianapolis time. Make progress as far as possible on every run. No worker is assumed to persist across runs.

## Recover state before editing

1. Fetch latest main, the candidate branch, design/playtest/KICKOFF.md and its governing sources. Review changes since the source baseline and reconcile owner decisions. Read candidate README.md, this directory's latest checkpoint, work.json and any open reviews. Use GitHub direct file reads when clone is unavailable. Materialize the candidate directory preserving paths and PDF bytes. Preserve existing work, frozen controls and unrelated branches.
2. Read the coordination protocol, delegation register and subagent briefs. Check active claims before editing. Claim a scoped path with run ID, actor, revision, task, start and checkpoint in a dated handoff/runs file. Only the lead writes shared rules, work.json, release artifacts and integration branch. Subagents return isolated patches and evidence. If another lead is active, perform a read-only review for it. After a stale claim verify current HEAD, run state and unfinished changes before reassignment. Never assume inactivity from time alone.
3. From design/playtest/candidate run the checks below. Record versions, inputs, command, stdout, exit, failing seed and first divergence. If an input changed, compare it with the last verified revision, reopen affected work and update fingerprints only after review. Preserve the W1 baseline for replay. Check generated output in a separate temporary copy.

    node handoff/check.mjs
    node verify.mjs
    node independent.mjs
    node ancient.mjs
    python print.py
    python render_check.py

The first script checks data integrity and planned coverage. The independent oracle reads the W1 report and compares exact weighted outcomes. It saw the original code. Neither verifies card behavior or real players. The ancient fixture is separate from Warehouse. If runtime access fails record the exact blocker, continue source reviews and produce executable pending cases without inventing runs.

## First dispatch, then continue by dependency

| Assignment | Owner and independent check | First action and exit evidence |
|---|---|---|
| Rules | SA-02 with SA-01, reviewed by SA-12 and SA-13 | Resolve A1 and C1 in blind-review.md. Specify wait, trigger expiry, who rolls and spends, opposing access and action cost. Compare reversed order, simultaneous helpers, no resources, and voluntary stopping. Lock the shared contract only after reproducing core outcomes and reviewing approved directions. |
| Scenario and magic | SA-10 with SA-07 and SA-08, reviewed by SA-06 | Resolve B1 and B2. Write the initial guide state before rolls. Replay seated, displaced, absent channel, late observation, failed trace, ordinary rescue and early severance. Preserve successful human outcomes. Fix the witness benefit on pages 1 and 3 and check totals 18, 23 and 24. |
| Decks | SA-04, reviewed by SA-05 and SA-13 | Start with C2, A36 and W19 assistance. Define exact before and after snapshots, then execute both signs for every card-cases.json operation. Reconcile against the existing encounter-runner card contract before reuse. Distinguish a legal empty result from an illegal spend. Include reward loops, incompatible effects, timing priority, reroll, discarded hands, recycle and pause. |
| Party and consequences | SA-03, SA-05, SA-06 and SA-09, reviewed by SA-10 | Reconcile injury, treatment, movement, lost gear, access and possession. Play through every dropped role and party sizes 3–6. A possible roll alone is insufficient. Check refusal, retreat, betrayal, depleted Resolve, significant failure, split knowledge and a changed narrative section. |
| Integration | SA-13 with adversarial SA-14, reviewed by lead | Assign every IX row its own preconditions, choices, fixed faces, cards, expected state, observed delta and failure trace. Test mixed player styles and an independent replay. Prove the validator rejects an injected stale rule. Run the full linked scenario and failure library after fixes. |
| Packet and usability | SA-11 and SA-15, reviewed by fresh facilitator | Build from reviewed sources. Verify PDF, sheets, inventory, cut lines, secrecy and version. Give only the revised packet to a fresh reviewer before revealing previous rulings. Separate synthetic, physical and human evidence. Prepare consent protocol only. SA-16 handles parity questions without collecting or exporting participant data. |

Run independent preparation concurrently. Final integration depends on G0. Where agents cannot run, label sequential passes honestly. SA-12 must derive expected results before reading revised implementation outputs. Do not use a test that compares its own predictions to itself. Do not copy proposed defaults into canon. Run applicable minimum development, aspirations and experience cases. Defer broader DPX-01, AEX-01, EEX-01 and IWX-01 until capacity permits or a documented blocker requires them.

## State and monitoring contract

work.json tracks 68 PT parents and 32 IX checks. The original queue.tsv is a source snapshot. Link child requirements and extension IDs in supplemental ledgers before acceptance. The 216 signed card cases are inputs awaiting execution. The five ambiguities and conflicting example in blind-review.md are open findings. Existing results are partial evidence only. No item starts accepted.

Use ready, running, blocked, review, accepted or deferred. Update checked, owner, reviewer, source, tested candidate, depends, blocker, next and retest at every handoff. For accepted rows include review with by equal to reviewer and decision pass. Each evidence entry needs tested commit, command or manual procedure, expected, actual, result pass, and path relative to handoff. Preserve negative results separately. A validator pass cannot replace review. Keep prior reports and pin each to the input commit, not the later commit adding evidence.

After each wave, failure, interface change or interrupted worker, inspect actual diffs and results. Reassign stalled work where possible. Reopen all downstream evidence invalidated by a changed rule. Stop only affected work for conflicting owner decisions, consent, privacy or unsafe operations. No main merge, external publication or participant activity. Resolve reversible trial choices locally.

Before stopping commit a dated checkpoint under handoff/runs with actual baseline and tested HEAD, files changed, active claims released or transferred, commands and results, unresolved defects by severity, independent review limits, next executable action and exact dependency. Fetch the branch back and verify the committed paths. If HEAD moved, inspect and reconcile without a force update. Report the final commit and material blockers. On the last opportunity leave a complete reproduction path even when G1 is blocked. No estimates from counts or claims of continuous monitoring.
