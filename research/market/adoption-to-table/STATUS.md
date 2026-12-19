# Adoption-to-table research · Status

State: READY FOR REVIEW

Priority 1 only. Priorities 2–8 were not started. No one was contacted or recruited, no analytics or personal data were collected, nothing was bought, published or deployed, and no product file or scheduled task was changed. No person has play-tested anything for this review.

## Owner decisions · 2026-12-19

1. The owner approved Test 1 (independent GM preparation) for planning. The plan is [TEST-1-PLAN.md](TEST-1-PLAN.md).
2. The owner then asked for the participant documents to be finished autonomously and said "I approve whatever you need to move forward". Ready-to-use materials are in [test-1/](test-1/README.md), which records how that approval was applied to each open decision.

Nobody has been contacted or recruited and nothing has been sent. The test cannot start until the Warehouse gates are met; see "What still stops the test from starting" in test-1/README.md.

Second pass (same day): read `aevor-virtual` at 1959007bc440c79e847d84401440b010fd11d for the existing participant procedure; re-checked playtest/g1-warehouse-8e32c87, still at 57b9958.

## Run record

- Run ID: adoption-p1-20261219-a
- Started (UTC): 2026-12-19T09:17Z
- Finished (UTC): 2026-12-19T09:28Z
- Worker: one lead session with four read-only review passes (player advocate, GM reviewer, evidence reviewer, Aevor reviewer) and two separate citation re-checks. The lead alone wrote these files.
- No other worker was active on this branch during the run; the branch head moved only through this run's commits.

## Revisions read

| Ref | Commit |
|---|---|
| research/adoption-to-table at start | 005ede2bc2829ff81242a9277b6e11423ebebcde |
| main | a4cc82d01d5d11d96d5e2509ad46f94e2d900754 |
| PR #3 head, claude/aevor-sales-marketing-research-c4uifn (open, draft) | 1c59f673477c242769dc5d438aa642e73da0116d |
| playtest/g1-warehouse-8e32c87 | 57b995897e3a3395d3c8bb843f653908f285b470 |
| website/visitor-to-play | 98ee2073ff2b7a8f281b94369e89a26d36401873 |

## Work performed

1. Read the implementation queue, website brief and motivation review on main; PR #3's README, sources, audience segments, routes to market and validation plan in full, and its comparison set in outline.
2. Aevor reviewer pass over the Warehouse candidate and the website source. Lead re-ran the counts.
3. GM reviewer pass: eight starter experiences opened as a visitor, including an investigative game, a card-using game and two small independent games.
4. Evidence reviewer and player advocate passes over public sources on adoption, switching, scheduling, return play and referral.
5. Seven weight-bearing citations re-fetched separately and confirmed; one link corrected.

## Results

- [DECISION.md](DECISION.md): three barriers, a website change, a Warehouse change, what to postpone, and what could change priority 2.
- [SOURCES.md](SOURCES.md): starter comparison, Aevor current state, 17-row claim ledger, gaps in PR #3, verification log.
- [TESTS.md](TESTS.md): three ranked test designs. None started; all need owner approval.

Headline findings:

1. The GM decides whether a group plays, and neither the website nor the packet tells a GM what the evening costs. Preparation time is unmeasured.
2. The Warehouse asks for 23–26 printed sheets and 60 hand-cut cards for four players. No free starter reviewed asks for a cut deck of that size.
3. Groups that already play resist on time-to-learn and fear of replacing their campaign; the remedy practitioners agree on is a bounded ask.
4. Nothing in the packet leads to a second evening.
5. No public source measures how many people who get an RPG play it, or come back. "Scheduling kills games" is not measured either.

## Unresolved gaps

- Who starts adoption inside a group (player or GM). No evidence found.
- Preparation time and actual play time for the Warehouse.
- Phone behaviour of every page reviewed, and anything behind a cart, account or script.
- Seven suggested starters were not reviewed (listed in SOURCES section 1).
- Reddit, RPG Stack Exchange and several blogs could not be opened.
- PR #3's comparison set (02) was read in outline only; its opportunity register, positioning and economics files were not reviewed, as instructed.
- Ten ledger rows were opened by one reviewer only and are marked so.

## Handoff · Website lead

- Path: research/market/adoption-to-table/DECISION.md, "Website" under Recommendations.
- Ask: when the Play route and Warehouse page are next touched, add the "what it asks" facts and a copyable invitation for the GM to forward (WEB-ENG-09 and 10), and make the play or run path the page's first action. Keep the Isabel scene where it is in the order.
- Use only the packet's player page for premise text. Label the 90–120 minutes as an unobserved target; do not state a preparation time.
- Open question for you and the owner: whether naming the six Warehouse roles on that page fits WEB-ENG-05.
- Also noticed: `docs/website/starter-adventure-requirements.md` on your branch still says five roles and 5 Resolve; the candidate has six roles and 3 Resolve. Your branch's copy of the implementation queue lacks the Expansion order section that is on main.

## Handoff · Warehouse lead

- Path: research/market/adoption-to-table/DECISION.md, "Warehouse" under Recommendations; TESTS.md, Test 1.
- Ask: a one-page "run this tonight" sheet in front of the packet; settle whether each player gets page 2 (README and guide disagree); replace the blank "next lead" line with a step that names the lead and agrees a next date.
- For your judgement, not a recommendation: a way to play the first evening without cutting 60 cards. It is the comparison arm of Test 1 and needs your rules check.
- A1, B1 and C1 need to be settled before any outside GM sees the packet.
- You can already record the physical step counts (sheets, cuts, table items) per variant. That needs no approval.

## Assigned next action

- Warehouse lead: gates 1 to 5 in TEST-1-PLAN.md section 3. Drafts for gates 3 and 4 are in test-1/warehouse-proposals.md for you to adopt, change or reject.
- Owner: fill the two blanks in test-1/participant-pack.md (reply address, log storage location), and decide whether the packet being readable in the public repository matters before recruiting. Then invite GMs using test-1/messages.md once the gates are met.
- Website lead: handoff unchanged.
- Research: nothing further on Test 1 until logs exist. Do not begin priority 2 before the owner's review of DECISION.md.
