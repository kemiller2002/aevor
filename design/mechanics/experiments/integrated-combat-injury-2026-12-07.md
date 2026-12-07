# Integrated combat, movement, injury and recovery — d20 playtest candidate
2026-12-07. Experimental, not owner-adopted, not human-tested. Does not amend the frozen 2d6 baseline. Read alongside ../../declarative-roleplaying.md, ../../injury-recovery-simplicity.md, ../../medicine-recovery-and-magical-consequences.md, ../../equipment-and-possessions.md, ../resolve-and-d20.md, ../playtests/integrated-01.md, and fluid-exchange-timing-2026-12-07.md. Campaign-first; persistent consequences without a universal HP, stamina or wound clock.

## Candidate one-page combat rules
1. Establish objectives, participants, recognizable danger, position and access. Characters declare intentions and optional constraints, not required maneuvers. Ordinary competent precautions are included; no roll when certain or impossible.
2. Use fluid exchanges: one primary commitment per participant; compatible speech/handling/movement incidental. Independent actions can both succeed, causal prerequisites resolve first, genuine exclusive uncertainty uses opposition. A clear fictional lead takes precedence; active opposition may be necessary when someone deliberately contests an outcome.
3. Passive defense is a capability/circumstance-informed difficulty, not an extra roll. Active defense is a meaningful commitment; protect, intercept, restrain or avoid when feasible. No blanket defense bonus on top of the same causal fact. An active contest provisionally uses two d20 totals with natural extensions and reciprocal eligible interventions; ties preserve existing circumstances when coherent, otherwise a simultaneous stalemate or both fail to gain the exclusive objective. Exact passive formula and opposed intervention policy are pending integration.
4. For the calibration fixture: d20 + capability once; while below declared target natural 15+ allows a free additive roll; paid Resolve contributes max(10,d20), raw 15+ can extend if still short. Stop on target for the basic fixture; if a better effect is meaningful, declare that effect and target before further paid intervention. Cap one paid Resolve per primary action in the first calibration only, not a permanent rule. Draft fixed margins 0–4 success, 5–9 strong, 10+ exceptional, -1 to -9 failure, <=-10 severe failure only if a meaningful severe consequence is feasible. Active contest margin is difference in totals, not a second static check; ties do not achieve exclusive change. For comparable tests use no cards first, then run the separately versioned integrated card rules; do not mix the frozen 2d6 personal deck. Keep raw rolls, spending and interventions visible, communicate recognizable stakes; hidden difficulty must not leak unrecognized information.
5. Establish provisional effects constrained by intention, means, target, and known circumstances. A strong or exceptional result may improve control, time, durability, scope or collateral safety within feasibility; never automatically intensify injury against declared constraints. Failure need not cause injury; severe failure cannot invent catastrophe. No mandatory second damage, armor, resistance, hit-location or consciousness roll. Armor and barriers change feasibility, difficulty or effect only as justified; do not double count. Cards/Resolve act only before consequences become established.
6. Track position relationally: within reach, nearby, across the space, beyond immediate access; also barriers, elevation and exits where relevant. Labels are not measured units or a mandatory map. Compatible short movement may be included in a primary action. Crossing dangerous space, significant repositioning, pursuit, getting around a barrier or moving an injured ally may be a primary commitment. If certain, no roll; if opposed, one meaningful contest. Disengagement is not a mandatory free attack; opponents can intervene if their actual commitments and opportunity permit. Do not charge both movement and attack for the same action without a meaningful conflict in duration or attention.
7. End when goals are achieved, abandoned, surrendered or no longer feasible. Opponents have objectives and can withdraw or negotiate. A crowd can be a group profile with a single collective action/effect, not an invisible multiplier of individual attacks. Each independent consequential opponent needs a meaningful opportunity, not necessarily a separate stat block.

## Injury and recovery quick reference
- Minor: no lasting mechanical limitation; significant in fiction if appropriate. Serious: specific meaningful limitation. Grievous: major capability restriction or loss. Critical is separate danger of death; incapacitation separate inability to act. Death is possible when established causal circumstances support it, not a routine failed-roll consequence.
- Record one line per consequential injury (injury; severity; functional limitation; treatment state; critical if appropriate). No automatic global modifiers, HP, or accumulation of minor wounds into a grievous injury; injuries interact if their real functional effects interact. Learned competence unchanged. A damaged hand may preclude precise handwork without assistance; unrelated skills remain intact.
- For playtest profiles, GM writes baseline plausible effect for success, what higher margins can improve, and any actual critical/irreversible danger. Illustrative fictional examples: a successful noninjuring restraint restricts movement, stronger success improves control; a dangerous weapon can plausibly cause serious or grievous injury depending on circumstances, not a universal severity table. If direct lethal effect is plausible, make recognized stakes explicit; do not give immunity by default or promise survivability.
- Treatment changes the cause and immediate danger; stabilize when feasible, use one ordinary primary roll only if uncertain. Critical is removed when underlying immediate danger is controlled; stabilization does not erase an injury. If untreated danger reaches a materially changed opportunity for deterioration, describe it and resolve meaningful uncertainty once if needed; no routine countdown or compulsory daily check. Establish known care requirements and believable recovery milestones; untreated -> recovering -> recovered. Grievous cases may require specialist care or a supported magical technique; no automatic supernatural rescue. Record consequential recovery and impairment across sessions.
- The calibration GM should specify what can be treated at the scene versus requiring later care, without pretending that a generic historical treatment schedule is verified. No final healing rates or universal fatality threshold.

## Executed computational fixture
100,000 shared random tapes of 64 independent d20 draws each, seed 1927, eight evaluations per tape (800,000 evaluations, not independent across configurations). First roll plus capability; natural extension only while short; optional single paid Resolve on failure; stops at target. All draws fit the tape. Success includes strong/exceptional. Strong+ means margin >=5; exceptional >=10. Difficulty/capabilities and +3 aid are illustrative fixtures, not prescribed values.

|Fixture|Capability|Target|Paid cap|Success %|Strong+ %|Exceptional %|Mean Resolve|Mean dice|
|---|---:|---:|---:|---:|---:|---:|---:|---:|
|Exposed|5|18|0|40.002|14.944|0.000|0|1.00000|
|Protected|5|23|0|29.247|10.605|6.786|0|1.15038|
|Exposed|5|18|1|94.582|52.190|13.827|0.59998|1.59998|
|Protected|5|23|1|77.911|35.677|14.418|0.70753|1.86466|
|Rescue alone|5|22|0|29.731|7.317|4.796|0|1.10055|
|Rescue aided|8|22|0|34.922|9.936|0.000|0|1.00000|
|Rescue alone|5|22|1|81.337|36.600|13.967|0.70269|1.80569|
|Rescue aided|8|22|1|91.557|48.084|13.746|0.65078|1.65078|

A deliberately bad automatic injury escalation rule (every strong+ noninjuring restraint creates unintended injury) gives 52.190% at exposed with paid cap 1; an intent-constrained fixture permits zero such automatic injuries by definition, not an empirical mortality result. The stop-at-success gate produces non-monotone quality: protected with no Resolve has 6.786% exceptional vs exposed 0%; increased competence can similarly reduce tail opportunity. This is a structural flaw for numeric degrees, not evidence that protection improves an attack. Test a predeclared desired effect target or target-independent natural extension separately before freezing quality thresholds. Paid Resolve grants substantial immediate agency; this fixture does not model long-term cost, counterspending, cards, fatigue or player behavior. Aid uses a single illustrative +3 and does not include the helper's opportunity cost. No simulated mortality or measured adjudication time is claimed.

### Reproduction (Python 3 standard library)
```python
import random
from collections import Counter
N=100000
rng=random.Random(1927)
def resolve(tape,cap,target,paid_budget=0):
    it=iter(tape); r=next(it); total=cap+r; rolls=1; spent=0
    while total<target:
        if r>=15:
            r=next(it); total+=r; rolls+=1
        elif spent<paid_budget:
            r=next(it); total+=max(10,r); spent+=1; rolls+=1
        else: break
    return total,spent,rolls
cases=[('exposed',5,18,0),('protected',5,23,0),('protected+resolve',5,23,1),('exposed+resolve',5,18,1),('rescue-solo',5,22,0),('rescue-assisted',8,22,0),('rescue-solo+resolve',5,22,1),('rescue-assisted+resolve',8,22,1)]
stats={name:Counter() for name,*_ in cases}
for _ in range(N):
    tape=[rng.randint(1,20) for _ in range(64)]
    for name,cap,target,budget in cases:
        t,s,r=resolve(tape,cap,target,budget); m=t-target; c=stats[name]
        c['success']+=m>=0; c['strong']+=m>=5; c['exceptional']+=m>=10; c['resolve']+=s; c['rolls']+=r
for name,c in stats.items(): print(name,{k:round(v/N,5) for k,v in c.items()})
```
Timing code in preceding branch file also rerun independently in this work; its four reported match percentages reproduced exactly (49.99/100; 49.76/88.79; 49.95/87.44; 50.08/87.51). Earlier chat-only opposed/quality tables not independently verified.

## Desk checks (authored hypothetical cases, not measured human trials)
|Situation|Expected adjudication|Risk to log|
|---|---|---|
|Two adventurers simultaneously secure independent exits|Both may succeed; narration order immaterial|False priority|
|Adventurer restrains rather than hurts an opponent|Higher margin improves control within intent|Automatic damage|
|An ally shields a physician while the latter treats a companion|Two distinct commitments; protected treatment as causal effect|Free defense stacking|
|Opponent withdraws while investigator secures artifact|Objective can succeed without defeating opponent|Kill-to-win bias|
|Character with impaired hand seeks help opening a latch|Feasible alternate method; unrelated skills unchanged|Global penalty|
|Character suffers two minor injuries in unrelated locations|No automatic grievous conversion|Hidden HP|
|Critical injured ally is stabilized|Remove critical when cause controlled, serious/grievous injury remains|Healing by fiat|
|Critical danger persists while party abandons scene|At material deterioration, adjudicate causal risk once; death possible|Automatic death or plot armor|
|An occupied character tries to interrupt a simultaneous action|Must have awareness, access and opportunity; no extra full action|Reaction loophole|
|Combatant attempts to move through inaccessible barrier|No roll until a feasible route exists|Dice override reality|
|Protected opponent actively disengages|If exclusive and uncertain contest, otherwise move as fiction dictates|Free attacks, double-roll|
|An intelligent opponent surrenders after losing objective|End conflict if opposition ends; no required extra attack|Forced combat|

## Short calibration: objective-based encounter
Fictional warehouse, Chicago, not a historical site claim. 3–5 adults plus GM; 30–60 minutes. Use precomputed capability +5 primary, +2 relevant secondary, +0 ordinary untrained if feasible; initial 3 Resolve each, never reset per encounter; no cards on first pass, then compare integrated card pack. Roles investigator (evidence, observation), protector (physical defense, movement), physician (care, assessment), optional mechanic (tools), negotiator (social). All ordinary professions carry plausible routine kit; physician medical bag, mechanic tools. Ordinary opponents +3 relevant, no Resolve; one named adversary +5 relevant, 1 Resolve if used. Test these as fixtures, not character creation or advancement canon.
Scene: recover a sealed document case, then leave; a rival wants the same case but values survival. An injured ally requires aid; smoke obstructs one route, another route requires assistance or changed circumstances. Describe relations not grid distances. Test peaceful approach, contested case, evacuation, injury and recovery; avoid mandatory fight, mandatory damage or prescribed route. For fixture, difficulty 18 for exposed uncertainty, 23 for protected uncertainty, 22 for a difficult rescue, aid +3 only for meaningful compatible action; explain and log deviations rather than force these values on implausible acts. At least one case where a declared noninjuring intent exceeds the target and one case of critical danger (use a scenario-initial injury if no combat injury occurs). Record outcomes and state changes. Close with injury, possessions, Resolve and facts persisted. Do not award or spend advancement until section rules are specified. Never force critical injury solely to satisfy coverage.

## Readiness and acceptance
Proceed to human calibration without final balance. Measure per-primary-action time (candidate <30s player/<15s opponent), injury recording (<10s), roll count, unclear timing/defense, unrecognized consequences, duplicated modifiers, opportunity to act, Resolve spending and medical adjudication; no human evidence yet. Run independent GMs with equivalent scenario and compare disagreements. Any safety or consent issue ends or redirects the scene. Retain temporary one-point cap and no-card first pass explicitly; subsequent tests integrate cards and actual section economy. Remaining full-session prerequisites: reconcile single d20 quick reference (quality, opposed response and hidden difficulty), select and freeze card pack/reward rules, pregen sheets with skills/possessions and section persistence, bounded magic procedure and actual Chicago amulet scenario packet. No universal endurance pool, permanent injury schedule, exact weapon effects or final numeric difficulty introduced. 
