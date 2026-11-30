# Experiment 05: competing objectives

Executed Python standard library, 10,000 encounters per configuration, 90,000 total in final sweep, seed 1927 reset per configuration. Initial pilot with difficulties 22/29/23/21, five Resolve and rescue deadline after exchange two saturated at 100% for all strategies (30,000 additional encounters). Final stress test increased difficulties to 29/39/34/30 and rescue deadline to first exchange. These are stress-test assumptions, not approved mechanics.

Results columns: initial Resolve per character, policy, ritual success, rescue success, fire success, all objectives success (fractions), mean injury increments, mean Resolve spent, mean helper commitments.
```
1 independent .5781 .4716 .7775 .1747 .6254 3.301 2.0893
1 focus .6127 .5172 .6828 .1317 1.694 2.7988 6.6192
1 adaptive .5853 .4787 .7494 .1825 .5914 3.3731 3.046
3 independent .8859 .8572 .9869 .7427 .0091 5.5647 .6159
3 focus .9142 .9315 .9515 .7743 .3463 5.5803 4.8195
3 adaptive .8876 .8558 .9904 .7471 .0088 5.5811 .6578
5 independent .9742 .8529 .9995 .8304 .006 5.7847 .3946
5 focus .9751 .933 .9919 .9005 .2454 5.8568 4.4454
5 adaptive .9767 .8547 .9985 .8328 .0062 5.7863 .4277
```

Focused policy trades injuries and fire containment for rescue and ritual outcomes. No universal winner across tested policies and resource levels. Independent policy can incidentally assign multiple actors to one target; adaptive is a closely related heuristic. Results do not isolate causal value of assistance from priority ordering. Injury is abstract and persists only within encounter. Ritual or containment prevents injury; containment remains a separate required objective for all-success metric. Fixed exchanges and deadlines are simulation devices, not proposed tabletop clocks. No adversary rolls, cards, section awards, advancement or human GM tests. RNG streams diverge across policies. Next compare identical priorities with/without support, shared pre-generated randomness, alternate approaches, adversary agency and actual tabletop adjudication. 

## Executed final source
```python
import random
N=10000
for initial in (1,3,5):
 for policy in ('independent','focus','adaptive'):
  rng=random.Random(1927); sums=[0]*7
  for trial in range(N):
   pool=[initial]*4; hurt=[0]*4; done=[False]*4; fire=0; lost=False; spent=helps=0
   for ex in range(4):
    available=[i for i in range(4) if hurt[i]<2]; targets=[j for j in range(4) if not done[j] and not(j==2 and lost)]
    if not targets:break
    assignments={}
    for i in available:
     if policy=='independent': j=i if i in targets else next((t for t in targets if t not in assignments),None)
     elif policy=='focus': j=next((t for t in (1,2,3,0) if t in targets and len(assignments.get(t,[]))<2),None)
     else:
      j=i if i in targets and i not in assignments else next((t for t in (2,3,0,1) if t in targets and t not in assignments),None)
      if j is None:j=next((t for t in (2,1,3,0) if t in targets and len(assignments.get(t,[]))<2),None)
     if j is not None:assignments.setdefault(j,[]).append(i)
    for j,actors in assignments.items():
     i=max(actors,key=lambda a:(6 if a==j else 2)-hurt[a]); bonus=3*(len(actors)-1);helps+=len(actors)-1
     d=[29,39,34,30][j]+fire; total=(6 if i==j else 2)-hurt[i]+bonus; r=rng.randint(1,20);total+=r;paid=0
     while total<d:
      if r>=15:r=rng.randint(1,20);total+=r
      elif pool[i] and paid<2:pool[i]-=1;spent+=1;paid+=1;r=rng.randint(1,20);total+=max(10,r)
      else:break
     done[j]=total>=d
    if not done[0] and not done[1] and available:
     i=rng.choice(available);hurt[i]+=1
    if not done[3]:fire+=2
    if ex==0 and not done[2]:lost=True
   sums[0]+=done[1];sums[1]+=done[2];sums[2]+=done[3];sums[3]+=all(done);sums[4]+=sum(hurt);sums[5]+=spent;sums[6]+=helps
  print(initial,policy,[round(x/N,4) for x in sums])
```
