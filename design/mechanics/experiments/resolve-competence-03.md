# Resolve competence experiment 03

Executed Python, 10,000 parties per configuration, seed 1927, eight sections. Results: specialist, support, success %, paid Resolve per party, injury events per party, advancements per party, tasks.
```
False False 87.63 56.1 5.35 17.57 640482
False True 89.52 52.11 4.51 18.21 639736
True False 93.46 52.44 2.64 18.21 639463
True True 94.99 48.22 2.04 18.93 640075
```
Support is a free stochastic difficulty reduction, not actual teamwork with opportunity cost. Specialist eligibility is an abstract secondary attribute proxy. Best eligible actor always available. Generalist ties favor first character. Skill budgets differ (12 vs 9), specialization coverage perfect. Injuries abstract, no death. Horizontal advancement only, fixed awards, no adversary Resolve or cards. No equal-budget award comparison performed. Prior experiment tables not independently rerun here. Next test imperfect coverage, support costs, equal skill budgets, rotating ties, role availability, vertical vs horizontal advancement and equal expected award budgets. No rules finalized.

## Executed source
```python
import random
N=10000
for specialist in (False,True):
 for teamwork in (False,True):
  rng=random.Random(1927); wins=tasks=spent=injuries=adv=0
  for _ in range(N):
   p=[5]*4; skills=[[3]*4 for i in range(4)]; hurt=[0]*4
   if specialist:
    skills=[[6 if i==j else 1 for j in range(4)] for i in range(4)]
   for section in range(8):
    for j in range(rng.randint(5,11)):
     t=rng.randrange(4); d=rng.randint(15,32); i=max(range(4),key=lambda i:skills[i][t]-hurt[i]); tasks+=1
     eligible=[k for k in range(4) if not specialist or (k+2)%4!=t]; i=max(eligible,key=lambda k:skills[k][t]-hurt[k])
     if teamwork and rng.random()<.5: d-=3
     total=skills[i][t]-hurt[i]; r=rng.randint(1,20);total+=r; paid=0
     while total<d:
      if r>=15:r=rng.randint(1,20);total+=r
      elif p[i] and paid<2:p[i]-=1;spent+=1;paid+=1;r=rng.randint(1,20);total+=max(10,r)
      else:break
     wins+=total>=d
     if total<d and d-total>=5: hurt[i]=min(2,hurt[i]+1);injuries+=1
    for i in range(4):
     p[i]+=5;hurt[i]=max(0,hurt[i]-1)
     if p[i]>=8:
      p[i]-=6; k=min(range(4),key=lambda k:skills[i][k]);skills[i][k]+=1;adv+=1
  print(specialist,teamwork,round(wins/tasks*100,2),round(spent/N,2),round(injuries/N,2),round(adv/N,2),tasks)
```
