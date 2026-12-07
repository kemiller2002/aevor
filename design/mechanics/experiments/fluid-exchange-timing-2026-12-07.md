# Fluid exchanges and timing — playtest candidate
Date: 2026-12-07. Status: experimental; not adopted, not human-tested. Does not change the frozen 2d6 Aevor 0.1 baseline or approve numerical d20 rules. Supports the owner-approved campaign-first direction. Related: ../resolve-and-d20.md; ../playtests/integrated-01.md; ../../declarative-roleplaying.md; ../../injury-recovery-simplicity.md; ../../campaign-first-play.md.

## Executed timing experiment
Python standard library, seed 1927, four configurations of 100,000 trials each. Abstract durations independently uniform integer, both actors' durations measured from a common start (including delay for reaction). A mutually exclusive race is decided by earliest completion, random tie if exactly simultaneous. Fixed initiative is independent random priority and ignores duration. Coarse model groups completion times: 1 quick; 2–3 standard; 4+ extended, with random same-band resolution using the same tie sample as reference. The precise timing reference is a constructed oracle, not empirical reality. No d20 rolls, skill, Resolve, cards, interrupted-task persistence or human time modeled.

|Case|A duration|B duration|Reference A wins %|Fixed matches %|Coarse matches %|Same band %|
|---|---|---|---:|---:|---:|---:|
|Quick vs extended|1–2|4–6|100.00|49.99|100.00|0.00|
|Similar|2–4|2–4|49.59|49.76|88.79|55.59|
|Quick vs ordinary|1–2|2–3|87.52|49.95|87.44|50.20|
|Delayed reaction|2–4|3–6|83.38|50.08|87.51|41.94|

Coarse timing loses real distinctions inside a band; a fictional timing distinction should override the band when clear. Random priority is a deliberately naive comparison, not representative of every initiative system. The experiment measures agreement with an assumed reference rather than playability, fairness or tabletop speed.

### Reproduction
```python
import random, collections
rng = random.Random(1927)
N = 100000
cases = {"Quick vs extended": ((1,2),(4,6)), "Similar actions": ((2,4),(2,4)), "Quick vs ordinary": ((1,2),(2,3)), "Delayed reaction": ((2,4),(3,6))}
def band(t): return 0 if t == 1 else 1 if t <= 3 else 2
def winner(a,b,tie): return 0 if a<b else 1 if b<a else tie
for name,(ar,br) in cases.items():
    sums=collections.Counter()
    for _ in range(N):
        a=rng.randint(*ar); b=rng.randint(*br)
        tie=rng.randrange(2); turn=rng.randrange(2)
        ref=winner(a,b,tie)
        coarse=winner(band(a),band(b),tie)
        for key,value in [('refA',ref==0),('fixedA',turn==0),('fixedmatch',turn==ref),('coarseA',coarse==0),('coarsematch',coarse==ref),('sameband',band(a)==band(b)),('exacttie',a==b)]:
            sums[key]+=value
    print(name,{k:round(v/N*100,2) for k,v in sums.items()})
```

## Candidate table rules
- Use free narrative time until timing, opposition or a consequential deadline matters. Exchange is a coordination window, not a fixed number of seconds. State the relevant time horizon.
- Each available character declares one primary commitment per exchange. A quick action is still a primary commitment unless it is genuinely incidental; ordinary speech, reasonable movement/handling and professional precautions are included when compatible. Do not chain unlimited quick or free actions. Immediate responses cannot grant extra independent effects by default.
- Actions are immediate/incidental, quick, standard or extended. Duration depends on method, circumstances and established facts; not on a universal action table. Establish foreseeable costs and risks before commitment. If obvious timing determines order, use it; if genuinely uncertain and mutually exclusive, use ordinary opposed resolution. Independent compatible effects can both occur; narrating one first does not grant priority.
- Resolve prerequisites first; if enabling action fails, dependent action cannot proceed by that method. Player can redirect only if causally feasible and not already committed; otherwise it remains unperformed. An extended task occupies its participant across exchanges until the fictional milestone is reached; record only task, next milestone/remaining window, and material dependencies. Never roll once per exchange merely because time passes; roll when meaningful uncertainty is resolved. No automatic progress clock for routine activities.
- Interruption: establish awareness, reach, opportunity, and whether the intervention could arrive before completion. If clear, apply the causal outcome; if uncertain and exclusive, resolve opposition. Apply interruption only if the intervening action actually succeeds where uncertainty exists. An interruption can pause, spoil or change a task according to what physically changed; do not automatically erase completed work. A completed outcome is established and cannot be undone by ordinary cards or Resolve.
- Waiting: reserve primary commitment for a stated observable trigger and response. If trigger happens and response is feasible, resolve it; if not, waiting consumes that commitment while the world progresses. Do not grant both a full primary action and a second waited-for action. Surprise affects information and opportunity, not an automatic extra universal turn. If unaware, cannot intentionally respond to that event until awareness changes.
- Resolve and eligible cards can affect provisional outcomes before finality; both sides may intervene in active opposition. Close intervention when both decline consecutively or no legal intervention remains. Exact card timing and resource policy remain open; do not force a spending contest when no participant wishes to continue.
- Pursuit: describe relative position, routes, obstacles, and immediate objectives. Use one contested resolution when both actively compete for a mutually exclusive result; do not require simultaneous movement dice if timing is obvious. A chase need not be repeated until success; change circumstances and stakes after each meaningful result.

## Desk checks (theoretical, not human)
1. Quick warning while walking: included only if compatible; no additional independent objective.
2. Quick obstruction against lengthy ritual: feasible interruption arrives first if it succeeds; a hidden or inaccessible ritual cannot be interrupted merely by winning a roll.
3. Independent physician and mechanic: both outcomes may establish even if narration is sequential.
4. Two people reach one object: clear lead wins if certain; genuinely uncertain exclusive acquisition uses opposed resolution, tie preserves state (object not acquired if neither has it).
5. Engineer enables ritual: resolve prerequisite before ritual completion; failed support cannot be ignored.
6. Interrupted repair: completed work remains unless the specific interruption destroys it; record only remaining milestone.
7. Waiting for a courier: observable trigger enables reaction, with no free second primary action; untriggered waiting advances world.
8. Ambush: unaware character cannot deliberately counter before recognizing threat; may respond when awareness/opportunity changes. No automatic surprise round.
9. Chase: changing distance or routes alters feasibility; one contested check per meaningful uncertainty, no arbitrary repeating.
10. Door already closed: a later reaction cannot negate closure, but opening it is a new feasible action.

## First human test
Use pre-generated characters and the existing integrated warehouse adventure as a short mechanical calibration, or the Chicago amulet adventure once its packet is ready. Use a separately labeled d20 candidate, never silently mix with frozen 0.1. Keep dice, capability, difficulty, injury, Resolve and card rules fixed throughout a trial; document provisional parameters. Table test target 3–5 players plus GM; 60–90 min calibration, then full adventure. Before play, resolve only actual hard blockers (integrated d20 quick reference, pregens, card pack and GM scenario, initial resources and carryover). Full advancement costs, exhaustive equipment and deep cosmology can be deferred if explicit temporary boundaries are communicated. Record each timing dispute, redundant roll, untriggered wait, interruption, stalled activity, opportunities lost to narration order, declaration and resolution times, GM improvisations and player agency/fairness. Stop only when safe or mechanically blocked; log provisional rulings instead of silently altering test rules. Human test should establish whether two GMs independently reach similar causal outcomes, whether each participant gets a meaningful opportunity and whether timing guidance is fast enough. No human trial has occurred.

## Open questions
When durations remain disputed, whether opposed rolls should govern speed, what exact margin affects simultaneous partial outcomes, competing intervention windows, how many meaningful milestones to track, action grouping for crowds, and how much aid changes duration. Prior simulations from chat are not independently reproduced here. The rules above are candidates, not owner-approved mechanics.
