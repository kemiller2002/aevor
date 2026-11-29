# Party Resolve economy experiment 02

Executed Python simulation, seed 1927 reset per configuration, 10,000 parties each, six configurations, eight sections of eight actions. Starting pool 5, modifier 3, difficulty uniform 12..30. Four roles alternate actions; last four actions critical. Investigator pays up to one on critical actions, protector and occultist up to two on any failure, specialist never pays. Natural 15+ extends, paid minimum 10, stop on success. Fixed award 5 or shared award 3+min(3, critical successes), each character. At section end buy +1 global modifier at 6+2*prior advancements while retaining chosen reserve.

Results: shared flag, reserve, critical success %, mean advancements by role, mean paid Resolve, mean depleted section endings, individual success %.
```
False 0 72.65 [4.0,3.23,3.24,4.0] [4.44,11.26,11.29,0] [1.16,1.88,1.88,0] [57.43,90.06,89.98,38.31]
False 2 77.93 [3.98,3.01,3.01,4.0] [5.04,13.02,12.98,0] [0,0.69,0.69,0] [59.31,97.65,97.68,37.5]
False 4 79.03 [3.61,2.91,2.91,4.0] [5.07,13.49,13.44,0] [0,0.02,0.03,0] [58.88,98.8,98.84,37.3]
True 0 73.82 [4.04,3.89,3.9,4.8] [4.59,11.18,11.13,0] [1.06,1.8,1.8,0.06] [58.88,90.45,90.6,38.46]
True 2 78.70 [4,3.68,3.69,4.65] [4.98,12.84,12.8,0] [0,0.59,0.58,0] [60.16,97.98,98.05,38.61]
True 4 79.52 [4,3.42,3.42,4] [5.01,13.19,13.21,0] [0,0.03,0.03,0] [59.78,98.96,98.96,38.15]
```
Reserve is voluntary, not a spending restriction. Shared awards have higher average payouts than fixed in successful parties, so award structure and generosity are confounded. Roles differ only in spending policy; no direct assistance, injury, survival, cards, differentiated skills or real objectives modeled. Critical checks are proxies, not proposed per-roll rewards. No balance values approved. Next: equal-budget awards, actual teamwork, distinct skill profiles, adversity and consequences, variable section lengths, horizontal advancement, free riding and reserve-aware spending.

## Reproduction
```python
import random
N=10000
for shared in (False,True):
 for reserve in (0,2,4):
  rng=random.Random(1927); sums=[0]*4; advs=[0]*4; spends=[0]*4; empty=[0]*4; objectives=0
  for _ in range(N):
   p=[5]*4;a=[0]*4
   for section in range(8):
    wins=[0]*4; goals=0
    for j in range(8):
     i=j%4; d=rng.randint(12,30); critical=j>=4; cap=[int(critical),2,2,0][i]; total=3+a[i];r=rng.randint(1,20);total+=r; paid=0
     while total<d:
      if r>=15:r=rng.randint(1,20);total+=r
      elif p[i] and paid<cap:p[i]-=1;paid+=1;spends[i]+=1;r=rng.randint(1,20);total+=max(10,r)
      else:break
     wins[i]+=total>=d;goals+=critical and total>=d
    objectives+=goals
    for i in range(4):
     sums[i]+=wins[i];empty[i]+=p[i]==0;p[i]+=3+min(3,goals) if shared else 5
     while p[i]-reserve>=6+2*a[i]:p[i]-=6+2*a[i];a[i]+=1
   for i in range(4):advs[i]+=a[i]
  print(shared,reserve,round(objectives/(N*32)*100,2),*[ [round(x/N,2) for x in v] for v in (advs,spends,empty)], [round(x/(N*16)*100,2) for x in sums])
```
