# D20 resolution and Resolve economy

Status: approved design direction; numerical implementation is a prototype, not balanced or final. 2026-11-29.

## Approved requirements
- Every player needs only one physical d20. Use a common resolution system for combat, magic and other uncertain actions.
- Difficulties may exceed 20. A qualifying natural roll (initial prototype: 15+) permits another roll whose result is added.
- Resolve is a finite resource that can improve an action after the initial roll. A Resolve-funded additional d20 contributes at least 10.
- Resolve also serves as experience available for permanent advancement. Spending it now competes with investing it later; spending does not erase character history.
- Permanent Resolve-funded advancement occurs only at section boundaries, not after each encounter.
- A section is a meaningful narrative collection of encounters, not necessarily a session. Sections may contain combat and noncombat challenges.
- Resolve does not automatically replenish after encounters. Unspent Resolve carries forward. Players track their own resources and advancement.
- Players and eligible adversaries use the same fundamental rules; not every creature has Resolve or cards. Avoid individual experience ledgers for ordinary creatures.
- Keep GM workload low: one primary resolution sequence, compact references, no routine extra damage rolls or probability lookups.

## Working prototype
Roll d20 plus capability modifier once. Natural 15+ permits a free additive roll; test repeated natural extensions. Spend one Resolve to add max(10, natural d20). A natural 15+ on a paid roll permits a free extension. Test multiple sequential Resolve expenditures on the same action, with no fixed cap initially. An inherently impossible action remains impossible. Whether extensions or paid rolls may improve an already successful result remains open.

At section completion, evaluate meaningful experiences and award Resolve, then permit permanent investment or retention. Ordinary awards at section boundaries are the proposed default; exceptional immediate awards remain open. No automatic encounter reset. Advancement should have appropriate historical or practical prerequisites; emergent and consequential changes need not be purchased.

## Related mechanics baseline
Action-first, fluid exchanges, shared encounter card with default mechanical effect and optional rewarded meaningful actions inspired by TORG; personal agency cards distinct from Resolve. Rewards are opportunities, not restrictions. Narrative authority may introduce plausible unestablished details or influence unresolved events, not contradict established reality. Mechanical reciprocity does not require administrative symmetry: basic, group and individual GM profiles; shared pools where appropriate; condition-based recovery; avoid individual initiative and countdowns by default. Favor horizontal development, knowledge, preparation and multiple victory paths.

## Validation backlog
- Exact probability recurrence and independently verified simulation for thresholds 15, 16, 18, 20; compare ordinary d20, capped and unlimited extensions.
- Test monotonic difficulty and competence, difficulty compression, long tails, degree of success, average and worst-case roll counts.
- Test paid minimum 10, sequential spending, guaranteed success, resource scarcity, starting pools 3/5/7 as experimental values, awards and advancement costs across sections.
- Test hoarding, survival-versus-advancement feedback loops, uneven character progression, card farming, resource loops and eligible adversary expenditure.
- Test whether players need to know target difficulty before spending and when an outcome becomes final.
- Human playtests: ordinary encounter preparation <5 minutes, player action <30 seconds, monster action <15 seconds, card reveal <5 seconds (provisional targets).
- Do not treat earlier conversational probability tables as verified test artifacts; reproduce and validate them before relying on them.

## Open decisions
Exact dice formula and modifiers, extension threshold and cap, multiple Resolve spending limit, success margins, injury/damage, starting pool, awards and recovery, advancement prices and prerequisites, exceptional immediate awards, section boundary guidance, card integration and creature eligibility. No numerical balance or tabletop validation is claimed.
