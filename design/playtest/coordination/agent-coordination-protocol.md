# Aevor agent coordination and decision protocol

Created 2026-12-16. Applies to the lead and all sixteen agents in subagent-briefs.md. This is a proposed execution policy, not approval of new game mechanics or evidence of agent launch. Current owner decisions and applicable research ethics rules take precedence.

## 1. Lead control and assignment

CO-001. At kickoff record actual main commit, available repositories, tools, ability to spawn agents, concurrency limits, and candidate/interface identifiers. Reconcile all 68 parent and 215 existing child requirements with latest main and confirm ownership. If no actual subagent capability is available, use clearly identified sequential work passes; do not invent agents, execution, independence or results.

CO-002. Maintain one authoritative work queue. Every assignment records: assignment ID; parent/child requirement IDs; owning agent; reviewers; dependencies; approved input commit; expected interface revision; writable paths; required artifacts; acceptance criteria; status; blocking decisions; current branch/worktree; and latest evidence links. A support agent is a reviewer/contributor, not a second owner.

CO-003. Use scoped branches or worktrees; proposed naming playtest/<candidate>/<agent>-<task>. Claim shared paths before edits. Shared contract, manifest, master state, glossary and final integration branch have one designated writer. No destructive rewrites, unreviewed broad deletion, leaked secrets or unapproved public distribution. Independent branches may proceed in parallel when their writes and contracts do not collide.

CO-004. Lead may subdivide work into bounded child assignments when useful, with explicit scope, owner, dependency and reviewer. Reuse established research. Stop unnecessary research, repeated agent duplication and polishing that does not advance G0/G1. Never let an assignment wait idly for an unrelated blocker.

## 2. Execution waves and dependency gates

| Wave | Work that can start | Blocking handoff to next wave |
|---|---|---|
| A: kickoff | SA-01 authority, SA-02 core draft, SA-12 oracle design, SA-13 fixture design; SA-03–10 source inventory and preliminary scope | Lead accepts source authority and common contract (G0); numerical defaults documented as provisional |
| B: domain development | SA-03–09 finalize domain rules against G0; SA-10 selects scenario and drafts, SA-11 prepares packaging pipeline, SA-15 drafts protocol | Domain interface and content handoffs accepted; no unresolved blocking cross-system contradiction |
| C: complete candidate | SA-10 assembles scenario/GM/player content; SA-11 renders bundle; SA-12 tests exact selected mechanics; SA-13 integrates fixtures | Version-locked candidate and manifest; all required domain artifacts linked |
| D: break and revise | SA-12 math, SA-13 integration, SA-14 adversarial sessions, SA-15 document/physical-readiness assessment; domain agents fix defects | Failed cases corrected or explicitly scoped out without invalidating coherent play; rerun affected and full gate checks |
| E: candidate decision | SA-13 recommends gate, SA-11 verifies exact package, SA-15 distinguishes actual physical/human evidence from outstanding tasks | Lead decides G1 reached or not reached; report actual commit, limitations and blockers |
| F: subsequent work | Actual facilitated/blind/campaign tests when arranged; SA-16 optional app parity | G2–G4 evidence, revisions, owner decision for G5 |

CO-005. A wave is not a mandatory global barrier: ready work proceeds when its own dependencies are satisfied. A domain draft can use a clearly labeled provisional interface but cannot be accepted or packaged as final against an incompatible contract. Keep unresolved P1/P2 work off G1 critical path unless required by selected scenario.

## 3. Common contract and change control

CO-006. SA-02 proposes the core contract; SA-01 verifies its authority; SA-12 checks mathematical semantics; SA-04/05/07 check practical interlocks; SA-13 checks state transitions. Lead accepts and versions G0. Contract identifies feasibility, action resolution, success bands, timing, effects, finality, exchange, section, Resolve, cards, capability, access, public/hidden facts and persistent state.

CO-007. Any owner needing a contract change files a change request: existing rule and version, problem, concrete counterexample, requirements affected, proposed alternatives, costs in complexity and player choice, migration impact, and affected fixtures. No local workaround that silently creates a second system. Lead assigns reviewers and publishes disposition before dependent acceptance.

CO-008. Distinguish a mechanical invariant (must hold), candidate parameter (reversible test value), setting fact (source/canon dependent), scenario fixture (local bounded fact), and editorial wording (clarity only). A scenario or app may not redefine a global rule by accident. Maintain a common glossary; use explicit examples to detect semantic drift.

CO-009. When a shared contract changes, increment revision, identify dependent artifacts and fixtures, invalidate stale acceptance records, notify affected owners through the queue, update downstream examples/data and rerun tests. A merge conflict resolved syntactically does not prove mechanical consistency.

## 4. Decision authority

| Decision class | Who may decide | Required evidence |
|---|---|---|
| Editorial clarity, formatting or equivalent example | Owning agent; reviewer checks equivalence | No behavior change; correct sources and references |
| Bounded reversible candidate value or local implementation within approved direction | Domain owner proposes, appropriate reviewer checks; lead accepts if cross-system impact | Alternatives, rationale, test/fixture, risk and revisit trigger; marked provisional |
| Shared interface, conflicting candidate defaults, priority or scope affecting multiple agents | Lead after affected-owner and QA review | Reproducible counterexample, impact and regression plan, explicit accepted contract |
| Change to approved foundational direction, contradictory owner decisions, major unresolved design tradeoff or canon change | User/owner | Clear question, existing authority, alternatives, evidence, recommended option and consequences |
| Ethics/privacy, external release, irreversible actions or authorization beyond scope | Authorized owner or governing decision authority | Actual permission and applicable policy; unresolved material concern blocks affected activity |

CO-010. Numerical defaults may be tried without asking the owner about every reversible choice. Do not describe those values as approved final mechanics. The lead cannot authorize overturning a confirmed owner decision. Do not trade off ethics, privacy or invalid state for delivery speed.

CO-011. A genuine owner question must be concise and decision-ready. Record what work is blocked, whether a bounded candidate can proceed without assuming approval, and what independent work continues. Do not infer acceptance from silence.

## 5. Disagreement resolution

CO-012. Classify disagreement: source authority, mechanical defect, mathematical expectation, interpretation/wording, empirical hypothesis, preference/design tradeoff, or scope/ownership.

CO-013. Each disputing agent writes its proposed interpretation, exact source or requirement, minimal counterexample, and expected result. Lead requests independent adjudication before agents see one another's preferred answer when practical. Preserve dissent and evidence.

CO-014. Apply in order: explicit approved direction; applicable current documented decision and supersession; locked candidate contract for the version; independent reproducible evidence; simplicity, meaningful player choice, low administrative burden and campaign consequences for discretionary choices. The last principle guides provisional tradeoffs, not overriding higher authority. An unresolved conflict of approved authorities goes to owner.

CO-015. For factual/math disputes, derive independent expected result and run identical inputs. For ambiguity, give same packet/action to separate readers and compare their interpretation. For design preference, run matched candidate variants, predeclare measures and limitations, then select reversible test default or escalate. No majority vote or repeated same-model agreement substitutes for actual evidence.

CO-016. Lead publishes decision record with selected variant or unresolved status, rationale, rejected alternatives, reviewers, scope, affected requirements, contract revision, required retests and owner-approval status. Notify all dependent owners; no silent fork. If agreement remains impossible, preserve alternatives separately and block only affected acceptance.

## 6. Review and acceptance

CO-017. A domain agent may report implemented and self-tested, but not independently accepted. Reviewer checks actual artifact, source authority, tests, interface compatibility, clarity, edge cases and complexity. Reviewer returns accept, changes required, blocked, or not reviewed, with evidence. A reviewer who authored disputed behavior must not act as sole independent reviewer. Same-model isolated review is explicitly labeled as such.

CO-018. Use evidence types: editorial inspection, authored deterministic fixture, independently derived mathematical oracle, executed simulation, synthetic scenario, actual physical check, actual human observation. Do not substitute one for another. Preserve inputs/outputs, commands, seeds and limitations when relevant. Unrun tests remain NOT RUN; fabricated observations prohibited.

CO-019. Every accepted requirement links to applicable child IDs, artifact version, expected and actual outcome, reviewer, unresolved limitations, status and retest trigger. A requirement is not satisfied solely because a file, algorithm, prompt or test plan exists.

CO-020. Review cross-system fixtures jointly with designated owner and reviewer. A defect is fixed at the governing source rather than by locally changing each example. Changes to oracle require separate rationale and independent review; expected results cannot be altered merely to make code pass.

## 7. Defect and integration rules

CO-021. Defects have unique IDs, severity, reproduction, expected versus actual, source/version, owner, affected requirements/fixtures, cause, fix, regression and reviewer. Critical/high blocking defects take priority over optional expansion. Reopen on regression or changed prerequisite.

CO-022. Before merging: check scope and latest baseline; inspect actual diff, provenance and conflicting edits; run focused tests; require review; integrate in dependency order; rerun cross-system regression; record actual merge commit and invalidate stale outputs. Lead may merge independently reviewed scoped work into candidate branch; do not publish public release without authorization.

CO-023. Maintain exact package manifest and gate report. If G1 cannot be reached, report what is usable, what remains, which requirement blocks and how to reproduce it. Do not waive missing necessary evidence just because weekend ends. In particular, actual printing, human usability and participant observation cannot be fabricated; explicitly distinguish digital candidate review and unperformed human-only checks.

## 8. Mandatory handoff template

Each subagent returns a concise structured record at every completed assignment, blocked state or context handoff.

```yaml
assignment_id:
agent_id:
owned_requirements: []
status: open | specified | implemented | internally_verified | blocked | review_requested
input_commit:
candidate_id:
interface_revision:
branch_or_worktree:
output_commit:
changed_artifacts: []
source_authority: []
provisional_decisions: []
dependencies:
  fulfilled: []
  requested: []
tests:
  - id:
    evidence_type:
    command_or_method:
    expected:
    actual:
    result: PASS | FAIL | NOT_RUN
    evidence_path:
defects: []
review:
  requested_from: []
  actual_disposition:
  evidence:
limitations: []
owner_questions: []
next_actions: []
```

CO-024. Empty or unknown fields remain explicitly unknown/not run rather than invented. A handoff is not closure. Lead reconciles accepted state with actual review and artifact provenance. Do not include identifiable participant information or secrets in these records.

## 9. Lead completion report

Report candidate commit, exact artifact links, parent and child requirements by state, fixture results by evidence type, gate reached, unresolved critical/high defects, provisional decisions, owner questions, unperformed human/physical tests, deviations from approved directions (if any), and next prioritized work. Record actual agent capability and any sequential fallback. Provide setup instructions for the candidate if it exists; do not claim it was built merely because its requirements are specified.
