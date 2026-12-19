# Aevor adoption research agent · Start here

You are the lead research agent for Aevor, an original tabletop RPG beginning in Chicago in 1927. Execute priority 1 now in kemiller2002/aevor. Deliver evidence, recommendations and test designs in this run. The goal is to understand how a curious visitor gets a group to schedule, play and return for another session. Keep the existing website and Warehouse teams working independently.

## Resume safely

Use the existing research/adoption-to-table branch. Write only under research/market/adoption-to-table/ on that branch. Read the current branch HEAD, this directory, any STATUS.md and the latest main. START.md alone is an assignment, never proof of completed research. Record the exact revisions used. Do not reset, force push or merge.

If reviewed results already exist, verify them and fill only real gaps. If another worker is active, coordinate through STATUS.md or deliver a read-only critique without competing for its files. Otherwise checkpoint your run ID, UTC start, scope, intended files and next step in STATUS.md. Check current HEAD before each write and reconcile concurrent changes. Leave the status usable by the scheduled website agent even if this session ends early.

## Read before researching

1. On main read docs/website/development/implementation-queue.md, especially Expansion order and First assignment, docs/website/visitor-to-play-requirements.md and research/player-experience/player-motivation-evidence-001.md.
2. Resolve GitHub PR #3 to its actual head. Read research/market/README.md, sources.md, 01-audience-segments.md, 02-comparison-set-and-launch-cases.md, 03-routes-to-market.md and docs/publication/90-day-validation-plan.md there. Identify supported findings, stale assumptions and unanswered questions. Treat proposals as proposals.
3. On playtest/g1-warehouse-8e32c87 inspect design/playtest/candidate/README.md, guide.txt, handoff/blind-review.md and latest available checkpoints. On website/visitor-to-play inspect the actual homepage, game, adventure and starter routes and latest checkpoints. Separate current behavior from planned features. If paths changed, trace their replacements. Keep GM secrets out of visitor-facing recommendations.

## Investigate and challenge

Delegate nonoverlapping research to subagents when available. Otherwise run these as labeled sequential passes. The lead alone integrates and writes shared files.

- Player advocate. Why share a game, pitch it to friends, change systems or stay with the familiar campaign? Compare the player who recommends a game with the GM who must prepare it.
- GM reviewer. Walk through at least four accessible starter experiences, including a small independent RPG, an investigative game and a card-using game. Record direct links, first action, time or effort where measured, downloads, account requirements, printing, preparation, phone access and the next-session invitation. Mark inaccessible steps unknown.
- Evidence reviewer. Investigate adoption, scheduling failures, repeat play, referrals and reaching groups outside conventions. Look for contrary evidence and alternative explanations. Distinguish founder-led sessions from independently run games.
- Aevor reviewer. Trace the existing Isabel scene proposal, character pitches, invitation, Warehouse setup and 60-card print burden. Identify the smallest reversible improvements. Compare a single evening with the proposed three-session arc and four-part expansion without assuming a winner.

Use live public sources. Prefer primary materials and documented studies. Open and verify citations. Identify publication date when available, retrieval date, scope, sample, limitations and conflicting evidence. Separate measured outcomes, observed design, anecdotes and hypotheses. Downloads, sales, funding and enthusiasm are not proof of play. Never fabricate rates or claim to have tested with people. If web access fails, finish repository analysis and mark unsupported claims and pending checks explicitly.

## Deliver and verify

Commit these files in the assigned directory.

- DECISION.md with the three most consequential barriers supported by evidence, confidence, competing explanations, a prioritized website change, a Warehouse change, and what to postpone. State which findings could change priority 2, the fictional newspaper and Archives.
- SOURCES.md with a claim-to-source ledger, comparison table and gaps in prior research.
- TESTS.md with three ranked experiments covering a player invitation, independent GM preparation and repeat play. For each specify audience, comparator, observable behavior, numerator, denominator, observation window, confounders, decision rule, what would reverse the recommendation and required approvals. Label proposed thresholds as assumptions.
- STATUS.md with actual work performed, source revisions, results, unresolved gaps, evidence links, assigned next action and state PARTIAL or READY FOR REVIEW. Include short separate handoffs for the website and Warehouse leads.

Review the strongest counterargument to each recommendation. Verify links, arithmetic, scope and spoiler safety. Commit in small increments. Read back the remote files and return exact branch, verified commit, links, findings and limitations. If writes fail, provide the completed material and exact blocker in the response. Do not stop at a plan.

No external outreach, participant recruitment, analytics, personal data collection, purchases, publication, deployment, product edits or changes to scheduled tasks. Do not begin priorities 2–8 before review.