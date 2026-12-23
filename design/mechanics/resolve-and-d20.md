# D20 resolution and Resolve economy

Status: approved design direction; numerical implementation is a prototype, not balanced or final. 2026-11-29.

## Approved requirements
- Every player needs only one physical d20. Use a common resolution system for combat, magic and other uncertain actions.
- Difficulties may exceed 20. A qualifying natural roll (initial prototype: 15+) permits another roll whose result is added, even if the action has already succeeded.
- Success is graded by the final margin above the target, not merely binary. A wider success margin must permit a better outcome within the declared intent, actual circumstances and feasible effects.
- Resolve is a finite resource that can improve an action after the initial roll. A Resolve-funded additional d20 contributes at least 10.
- Resolve also serves as experience available for permanent advancement. Spending it now competes with investing it later; spending does not erase character history.
- Permanent Resolve-funded advancement occurs only at section boundaries, not after each encounter.
- A section is a meaningful narrative collection of encounters, not necessarily a session. Sections may contain combat and noncombat challenges.
- Resolve does not automatically replenish after encounters. Unspent Resolve carries forward. Players track their own resources and advancement.
- Players and eligible adversaries use the same fundamental rules; not every creature has Resolve or cards. Avoid individual experience ledgers for ordinary creatures.
- Keep GM workload low: one primary resolution sequence, compact references, no routine extra damage rolls or probability lookups.

## Working prototype
Roll d20 plus capability modifier once. Natural 15+ permits a free additive roll; test repeated natural extensions. Spend one Resolve to add max(10, natural d20). A natural 15+ on a paid roll permits a free extension. Test multiple sequential Resolve expenditures on the same action, with no fixed cap initially. An inherently impossible action remains impossible. Natural extensions may improve an already successful result before finality. Whether players may voluntarily spend additional Resolve solely to improve an already successful result remains open.

At section completion, evaluate meaningful experiences and award Resolve, then permit permanent investment or retention. Ordinary awards at section boundaries are the proposed default; exceptional immediate awards remain open. No automatic encounter reset. Advancement should have appropriate historical or practical prerequisites; emergent and consequential changes need not be purchased.

## Success margin and natural extensions

Owner-approved direction, December 22, 2026, from interactive combat playtesting. Calculate success margin as final total minus target after all elected eligible natural extensions and other legal interventions. Do not stop a qualifying natural extension just because the target has been reached. Under the current prototype threshold, a natural 19 with capability +5 against target 18 is already a success by 6, but permits another d20 whose result is added without adding capability a second time. If that die is also a qualifying natural roll, another extension is permitted under the repeated-extension prototype. The player can elect to stop; resolve the outcome once the roll sequence and relevant intervention windows close.

Larger margins should allow materially improved effect where feasible: greater control, speed, precision, scope, a stronger injury or a more decisive achievement of the stated objective. Do not make every extra point a damage increment, invent extra targets, override established facts, or expand an impossible action into a possible one. A higher margin cannot worsen the same feasible action merely because the roll is higher; when the achievable effect is already maximal, communicate that limit. Apply the same principle to player characters and eligible adversaries, and to noncombat actions. Preserve functional injuries and one primary resolution sequence, without mandatory secondary damage rolls or body-part hit points.

Exact margin bands, injury mappings, repeated-extension caps, optional paid improvement after success and interaction timing remain to be calibrated. Do not treat experimental numerical thresholds as approved merely because the principle is approved. Existing simulations that stop natural extensions at first success are historical or incomplete for this requirement; preserve their results and add an updated comparative fixture before claiming validation.

## Competent defaults and deterministic consequences

Owner-approved direction, December 22, 2026. A player may state an intention in ordinary language without specifying a technique. Resolve the intention using the character's reasonable competent default method, established equipment, actual capabilities and circumstances. Ask a clarification only when a material choice remains ambiguous; do not require a tactical description merely to participate. Equivalent concise and elaborate declarations must have equivalent mechanics when their intent, method and relevant facts are the same. More words are not a bonus; meaningful changes of approach can be.

Establish the applicable action profile, target, relevant facts, recognizable risks, eligible protection and consequence rules before commitment or rolling. After all eligible interventions close, identical input state, declarations, resources and dice must result in identical mechanical consequences. Descriptive narration may differ. The GM establishes and interprets fiction, but cannot select a harsher or more favorable mechanical outcome, revise a target, or negotiate an injury after seeing the total. Players may challenge incorrect premises or arithmetic; correct actual errors transparently without treating negotiation as a new bonus. Hidden facts remain hidden when appropriate, but pre-established and auditable in the GM profile; do not invent or alter them to fit a roll.

Combat example: “I attack the monster” invokes the ordinary attack with the equipped feasible method, relevant capability, standard defense, applicable protection and predefined default target/effect profile. The player need not specify a body part. A declared targeted action, restraint, displacement or other genuinely different intention can use a distinct pre-established action profile. An ordinary attack can still achieve extraordinary feasible success. This principle also applies to investigation, negotiation, exploration, treatment and magical actions without waiving knowledge or feasibility prerequisites. Exact combat modifiers and injury tables remain experimental; see [injury and recovery](../injury-recovery-simplicity.md).

## Related mechanics baseline
Action-first, fluid exchanges, shared encounter card with default mechanical effect and optional rewarded meaningful actions inspired by TORG; personal agency cards distinct from Resolve. Rewards are opportunities, not restrictions. Narrative authority may introduce plausible unestablished details or influence unresolved events, not contradict established reality. Mechanical reciprocity does not require administrative symmetry: basic, group and individual GM profiles; shared pools where appropriate; condition-based recovery; avoid individual initiative and countdowns by default. Favor horizontal development, knowledge, preparation and multiple victory paths.

## Validation backlog
- Exact probability recurrence and independently verified simulation for thresholds 15, 16, 18, 20; compare ordinary d20, capped and unlimited extensions.
- Test monotonic difficulty and competence, difficulty compression, long tails, degree of success, average and worst-case roll counts.
- Replay the same declared action at increasing successful margins with all other facts fixed; confirm improved feasible effects or an explained ceiling. Include the 19 + 5 versus 18 natural-extension example, repeated natural extensions after success, elective stopping, mirrored adversary rolls, combat and noncombat actions, and a case where no further improvement is feasible. Compare against prior stop-at-success simulations; measure roll counts, severity, event duration and GM workload.
- Test paid minimum 10, sequential spending, guaranteed success, resource scarcity, starting pools 3/5/7 as experimental values, awards and advancement costs across sections.
- Test hoarding, survival-versus-advancement feedback loops, uneven character progression, card farming, resource loops and eligible adversary expenditure.
- Test whether players need to know target difficulty before spending and when an outcome becomes final.
- Replay concise versus verbose equivalent declarations, explicit materially different methods, ambiguous equipment choices, inaccessible default methods, and attempted post-roll bargaining by GM or player. Require identical mechanical outcomes for identical locked inputs and transparent pre-roll clarification when the choice matters.
- Human playtests: ordinary encounter preparation <5 minutes, player action <30 seconds, monster action <15 seconds, card reveal <5 seconds (provisional targets).
- Do not treat earlier conversational probability tables as verified test artifacts; reproduce and validate them before relying on them.

## Open decisions
Exact dice formula and modifiers, extension threshold and cap, multiple Resolve spending limit, exact success-margin bands and effect calibration, injury/damage, starting pool, awards and recovery, advancement prices and prerequisites, exceptional immediate awards, section boundary guidance, card integration and creature eligibility. No numerical balance or tabletop validation is claimed.
