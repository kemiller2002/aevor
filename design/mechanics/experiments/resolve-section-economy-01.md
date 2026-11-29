# Resolve section economy experiment 01

Executed 2026-11-29. Experimental, not approved balance. Python standard library, seed 1927 reset per combination, 20,000 histories each, 18 combinations, 8 sections x 6 actions = 17,280,000 actions. Starting pool 5, capability 3, uniform difficulty 12..30. Critical actions indices 2 and 5 (zero based). Hoard never pays; selective pays up to one on critical actions; active up to two on any failure. Natural 15+ extends free, paid roll contributes max(10,r), stop on success. Award fixed 5, accomplishment 2+successes, mixed 4+min(2,successes//2). At section end buy as many +1 global modifiers as affordable, cost 6 or 6+2*prior advancements. No reserve target. Results columns: award, cost, strategy, success percent, mean advancements, mean paid Resolve, mean final pool.

```
fixed flat hoard 41.39 7 0 3
fixed flat selective 51.80 5.75 8.13 2.38
fixed flat active 77.83 2.15 28.37 3.75
fixed rising hoard 38.25 4 0 9
fixed rising selective 50.94 3.53 9.35 5.29
fixed rising active 81.51 1.33 31.18 5.03
accomplishment flat hoard 40.04 6.29 0 2.47
accomplishment flat selective 51.45 5.87 7.97 2.50
accomplishment flat active 69.85 5.39 19.76 2.43
accomplishment rising hoard 37.45 3.84 0 4.92
accomplishment rising selective 50.37 3.56 8.96 5.45
accomplishment rising active 78.55 3.16 26.86 5.82
mixed flat hoard 41.29 7.05 0 2.54
mixed flat selective 51.85 6.16 7.88 2.50
mixed flat active 66.17 4.79 17.99 2.26
mixed rising hoard 38.18 4.00 0 8.11
mixed rising selective 50.72 3.81 9.04 4.33
mixed rising active 79.53 2.28 28.37 5.54
```

Accomplishment awards narrow advancement gap, but per-check awards are a deliberately artificial proxy and could reward farming or create a refund loop. Rising prices reduce vertical divergence and leave more cash for action; the forced purchase strategy confounds pricing with reserve availability. No injuries, death, cards, teamwork, heterogeneous skills, or actual player behavior. Next test shared section objectives, adversity, bounded awards, reserve-aware policies, horizontal development and critical outcome weighting. No balance decision approved.

## Reproduction
```python
import random, statistics as s
for award in ['fixed','accomplishment','mixed']:
 for cost in ['flat','rising']:
  for strategy in ['hoard','selective','active']:
   rng=random.Random(1927); out=[]
   for _ in range(20000):
    pool=5; adv=spent=wins=0
    for section in range(8):
     sw=0
     for j in range(6):
      d=rng.randint(12,30); critical=j in (2,5); total=3+adv; paid=0; r=rng.randint(1,20); total+=r
      while total<d:
       if r>=15: r=rng.randint(1,20);total+=r
       elif pool and paid<(0 if strategy=='hoard' else (2 if strategy=='active' else int(critical))):
        pool-=1;spent+=1;paid+=1;r=rng.randint(1,20);total+=max(10,r)
       else:break
      sw+=total>=d
     wins+=sw
     pool+=5 if award=='fixed' else 2+sw if award=='accomplishment' else 4+min(2,sw//2)
     while pool>=(6 if cost=='flat' else 6+2*adv):
      pool-=6 if cost=='flat' else 6+2*adv;adv+=1
    out.append((wins/48*100,adv,spent,pool))
   print(award,cost,strategy,*(round(s.mean(x),2) for x in zip(*out)))
```
