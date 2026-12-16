# Opposing Resolve: candidate design and initial exact pilot

2026-12-16. Owner raised the question whether one Resolve may cancel another, reciprocally for PCs and eligible adversaries. Recommendation: test yes, with bounded timing and causal eligibility; not an approved rule. Approved source design/mechanics/resolve-and-d20.md gives ordinary paid d20 extensions (minimum 10) and reciprocal fundamentals; conditional-opposition.md requires causal limits. No rule currently mandates direct cancellation. This proposal extends EXP-02/03/05 and PT-005/006/007/020/028/058–060, AD-005.

## Alternatives

A (control): no direct cancellation. Eligible opponents spend Resolve on their own feasible actions/defenses under ordinary rules. This preserves existing baseline and agency.

B (recommended first candidate): one Resolve cancels one declared opposing paid extension BEFORE it is rolled. Both points are spent; no paid die or resulting natural extension occurs. A single cancellation per primary action across all actors, not per actor. Attacker may attempt another paid extension if otherwise permitted by remaining pool, candidate expenditure limit, and timing; canceled expenditure counts toward any applicable cap. Counter expenditure is not itself a paid extension and cannot be counter-canceled. Free natural extensions, base dice, card effects, advancement, past outcomes and unrelated actions cannot be canceled. This is symmetrical regardless of who initiated the action; an eligible PC can oppose an eligible adversary's spend on same terms. Clarify that only direct or causally relevant opposition can intervene; an ally may counter on behalf of an affected actor only when actually able to intervene, not simply present or aware. GM declares eligible opposing actor and recognizable reason before any response window. No retroactive cancellation of a revealed die. Do not require exact hidden pool disclosure unless candidate decides it; communicate eligible opposition and the relevant recognizable stakes. If multiple eligible opponents wish to counter, follow shared priority and one overall cancellation cap; only actual selected counter spends.

C: one counter per declared paid extension, otherwise B. Test risk of resource lockout and larger pool dominance. No counter-counter chain.

D: opposing effort rather than cancellation, e.g. actual opposed actor spends Resolve to extend their own contest result using ordinary rules. Only for feasible opposition under a defined opposed-action interface. Compare with B where opposition already modeled; prevent double counting static difficulty and active defense. Do not impose an opposed roll on every action.

E (diagnostic only): allow counter-counter bidding. Analyze worst-case pool depletion and intervention time; not recommended first physical candidate. Bound termination, disclose all variants; no unlimited free responses.

## Illustrative timing

An investigator's feasible attempt to secure a door has provisional 13 against target 18 after natural chain ends. The investigator declares spending 1 Resolve. An eligible opponent actively contesting the door spends 1 to cancel before the paid d20. Both resources decrease, 13 remains. If the investigator has another point and the chosen cap permits, they may spend again. Under B nobody may cancel that second extension on the same action; minimum 10 would reach 23. Under C another eligible counter may cancel it. If no eligible opposing actor can intervene, ordinary spending proceeds. Reverse roles for reciprocity. This is a numerical fixture not a canonical door difficulty.

## Exact conditional pilot (executed)

Question: given failed action with natural chain already ended, how does cancellation affect possible rescue by Resolve? This is deliberately narrow, exploratory, not a calibrated encounter or preregistered confirmation. Model uses current prototype natural threshold 15+, paid contribution max(10,d20), natural extensions after qualifying raw rolls, stop at success. Fixed remaining deficit d, active spend budget a, opposing pool b. Greedy policies: active spends until success/exhaustion, opponent cancels earliest eligible declared spend; no cards, no later actions, no partial results, no effect of opportunity cost other than counted expenditures. No separate paid-attempt cap beyond a; a can represent min(pool, remaining cap). Opposing pools do not determine static target. Exact finite recursion: each rolled branch strictly reduces positive deficit, each cancellation reduces resources, so no truncation. This is arithmetic enumeration under assumptions, not empirical choice behavior. Rounded to five decimals. Columns: d, a, b, Psuccess/control, expected active spend/control, expected counter spend/control, same three for single-counter B, same three for per-extension C.

```csv
deficit,active_budget,opponent_budget,A_success,A_active,A_counter,B_success,B_active,B_counter,C_success,C_active,C_counter
5,1,0,1.00000,1.00000,0.00000,1.00000,1.00000,0.00000,1.00000,1.00000,0.00000
5,1,1,1.00000,1.00000,0.00000,0.00000,1.00000,1.00000,0.00000,1.00000,1.00000
5,1,2,1.00000,1.00000,0.00000,0.00000,1.00000,1.00000,0.00000,1.00000,1.00000
5,2,0,1.00000,1.00000,0.00000,1.00000,1.00000,0.00000,1.00000,1.00000,0.00000
5,2,1,1.00000,1.00000,0.00000,1.00000,2.00000,1.00000,1.00000,2.00000,1.00000
5,2,2,1.00000,1.00000,0.00000,1.00000,2.00000,1.00000,0.00000,2.00000,2.00000
5,3,0,1.00000,1.00000,0.00000,1.00000,1.00000,0.00000,1.00000,1.00000,0.00000
5,3,1,1.00000,1.00000,0.00000,1.00000,2.00000,1.00000,1.00000,2.00000,1.00000
5,3,2,1.00000,1.00000,0.00000,1.00000,2.00000,1.00000,1.00000,3.00000,2.00000
15,1,0,0.30000,1.00000,0.00000,0.30000,1.00000,0.00000,0.30000,1.00000,0.00000
15,1,1,0.30000,1.00000,0.00000,0.00000,1.00000,1.00000,0.00000,1.00000,1.00000
15,1,2,0.30000,1.00000,0.00000,0.00000,1.00000,1.00000,0.00000,1.00000,1.00000
15,2,0,1.00000,1.70000,0.00000,1.00000,1.70000,0.00000,1.00000,1.70000,0.00000
15,2,1,1.00000,1.70000,0.00000,0.30000,2.00000,1.00000,0.30000,2.00000,1.00000
15,2,2,1.00000,1.70000,0.00000,0.30000,2.00000,1.00000,0.00000,2.00000,2.00000
15,3,0,1.00000,1.70000,0.00000,1.00000,1.70000,0.00000,1.00000,1.70000,0.00000
15,3,1,1.00000,1.70000,0.00000,1.00000,2.70000,1.00000,1.00000,2.70000,1.00000
15,3,2,1.00000,1.70000,0.00000,1.00000,2.70000,1.00000,0.30000,3.00000,2.00000
25,1,0,0.20250,1.00000,0.00000,0.20250,1.00000,0.00000,0.20250,1.00000,0.00000
25,1,1,0.20250,1.00000,0.00000,0.00000,1.00000,1.00000,0.00000,1.00000,1.00000
25,1,2,0.20250,1.00000,0.00000,0.00000,1.00000,1.00000,0.00000,1.00000,1.00000
25,2,0,0.53500,1.79750,0.00000,0.53500,1.79750,0.00000,0.53500,1.79750,0.00000
25,2,1,0.53500,1.79750,0.00000,0.20250,2.00000,1.00000,0.20250,2.00000,1.00000
25,2,2,0.53500,1.79750,0.00000,0.20250,2.00000,1.00000,0.00000,2.00000,2.00000
25,3,0,1.00000,2.26250,0.00000,1.00000,2.26250,0.00000,1.00000,2.26250,0.00000
25,3,1,1.00000,2.26250,0.00000,0.53500,2.79750,1.00000,0.53500,2.79750,1.00000
25,3,2,1.00000,2.26250,0.00000,0.53500,2.79750,1.00000,0.20250,3.00000,2.00000
```

Reproduction (plain Python, no external dependencies; same recurrence as executed JavaScript):

```python
from functools import lru_cache
@lru_cache(None)
def f(d,a,b,c,free=False):
    if d<=0: return (1.,0.,0.)
    if not free and a==0: return (0.,0.,0.)
    if not free and b>0 and c>0:
        p,x,y=f(d,a-1,b-1,c-1,False)
        return p,x+1,y+1
    z=[0.,0.,0.]
    for r in range(1,21):
        q=f(d-(r if free else max(10,r)),a if free else a-1,b,c,r>=15)
        for i in range(3): z[i]+=q[i]/20
    if not free: z[1]+=1
    return tuple(z)
for d in (5,15,25):
    for a in (1,2,3):
        for b in (0,1,2):
            print(d,a,b,*f(d,a,b,0),*f(d,a,b,1),*f(d,a,b,min(a,b)))
```

Interpretation: one counter completely denies rescue when only one paid attempt is available, even if that attempt would guarantee success. With two available spends and deficit <=10, variant B preserves guaranteed rescue after one cancel but doubles active expenditure, and C with two counters denies rescue entirely. The cancellation price is particularly consequential near success and for low-pool characters. A single-counter cap reduces escalation, but still consumes scarce advancement currency and may be unfun if routinely deployed. No conclusion on balance or human enjoyment. No independent implementation review yet. Need compare normal active defense, selective counter policies, group economy and human feedback before adopting.

## Required tests

OR-001 P0: role symmetry and causal eligibility; ordinary mindless enemy with no pool cannot cancel. OR-002 P0: known impossible action rejected before any legal spend; hidden conditions use ordinary actual-feasibility policy. OR-003 P0: before paid roll only; no canceled roll or natural chain; both spend exactly once; cannot counter-counter. OR-004 P0: one-counter-per-action cap across group, explicit priority, no duplicate actor/group spending. OR-005 P0: active repeat spend under candidate cap includes canceled spend; zero pool and already-final facts unchanged. OR-006 P0: test cards/rerolls/free natural extensions/degree improvement/ally protection and simultaneous interventions; preserve shared timing. OR-007 P0: compare A/B/C/D with exact and stochastic models, varied party size, pool disparity, goals, action targets, selective policies and adversary intelligence; measure rolls, spend, rescue, denial, depletion, pacing proxies. OR-008 P1: section/campaign economy, progression disparity, recurring antagonists and hoarding, actual fairness/tension and GM workload under human protocol. OR-009 P0: no new universal counter resource or deck, no automatic replenishment or every-monster eligibility. OR-010 P0: decision record with tradeoffs, provisional selected variant, independent review, regression and human revisit; do not claim approved rule.

Next: independent oracle verification; simulate encounters EN-15/16/18 and existing adversary experiment, compare selective policies (counter only crucial goals vs always counter), one per action vs per exchange as separately scoped option if needed. No blanket cancellation for actors who cannot affect the action. Test whether automatic denial is more frustrating than interactive defense, especially for newcomers; human evidence required. If B causes routine cancellation or denies low-pool agency, reduce frequency/eligibility or prefer A/D rather than adding complicated bidding.
