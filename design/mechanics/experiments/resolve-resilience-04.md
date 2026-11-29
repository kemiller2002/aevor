# Experiment 04: equal-budget resilience
Executed with NumPy, seed 1927, 20,000 parties per configuration, 18 configurations, 64 opportunities per party (23,040,000 total). Results columns: independent unavailability probability, profile, paid support, success %, total Resolve spent per party, support Resolve per party, no eligible actor %, advancements per party.
```
0 general False 88.84 57.55 0.0 0.0 17.36
0 general True 90.03 74.8 23.05 0.0 14.45
0 hybrid False 92.69 55.54 0.0 0.0 17.7
0 hybrid True 93.62 68.5 17.71 0.0 15.51
0 narrow False 96.78 44.06 0.0 0.0 19.63
0 narrow True 96.77 45.92 2.55 0.0 19.32
0.25 general False 89.02 57.86 0.0 0.39 17.31
0.25 general True 90.21 74.03 21.5 0.39 14.58
0.25 hybrid False 91.64 55.96 0.0 0.59 17.63
0.25 hybrid True 92.45 68.33 16.94 0.61 15.54
0.25 narrow False 87.98 43.92 0.0 7.48 19.64
0.25 narrow True 88.18 47.9 5.36 7.55 18.98
0.5 general False 84.7 55.3 0.0 6.26 17.74
0.5 general True 85.63 66.79 15.26 6.26 15.8
0.5 hybrid False 85.25 53.38 0.0 7.27 18.06
0.5 hybrid True 85.86 62.31 12.16 7.33 16.55
0.5 narrow False 75.77 41.4 0.0 19.2 20.06
0.5 narrow True 76.0 45.31 5.23 19.33 19.41
```
Narrow specialization excels with full availability; hybrid is robust under disruptions. Tested paid support policy is expensive relative to success gains. No numerical rule approved. Lower spending by narrow parties partly reflects missed opportunities, not efficiency. Eligibility is a skill-score proxy, not actual secondary attributes. Independent availability is not persistent injury. Fixed awards, horizontal advancement only, no equal-budget award comparison or action-cost assistance yet. 24-roll safety cap, no cap-hit count recorded. Next test actual action opportunity costs, persistent disruption, alternative approaches and separate secondary attribute gates.
## Executed source
```python
import numpy as np
N=20000
rng=np.random.default_rng(1927)
shape=(8,8,N)
domain=rng.integers(0,4,shape); difficulty=rng.integers(15,33,shape); availability=rng.random(shape+(4,)); rolls=rng.integers(1,21,shape+(24,)); ties=rng.random(shape+(4,))
for outage in (0,.25,.5):
 for profile,base in [('general',[3,3,3,3]),('hybrid',[5,4,2,1]),('narrow',[9,1,1,1])]:
  for support in (False,True):
   p=np.full((N,4),5); skills=np.tile(np.array([np.roll(base,i) for i in range(4)]),(N,1,1)); wins=spent=helps=missing=adv=0; idx=np.arange(N)
   for s in range(8):
    for j in range(8):
     t=domain[s,j]; d=difficulty[s,j].copy(); available=availability[s,j]>=outage; scores=skills[idx,:,t]; eligible=available & (scores>=2); actor=np.argmax(np.where(eligible,scores+ties[s,j]*.01,-100),axis=1); valid=eligible.any(axis=1); missing+=(~valid).sum(); total=scores[idx,actor].copy(); paid=np.zeros(N,int)
     if support:
      helpers=eligible & (np.arange(4)[None,:]!=actor[:,None]) & (p>0); h=np.argmax(np.where(helpers,scores,-100),axis=1); use=valid & helpers.any(axis=1) & (d-total>=23); p[idx[use],h[use]]-=1; d[use]-=5; helps+=use.sum()
     active=valid.copy(); free=np.ones(N,bool)
     for k in range(24):
      pay=active & ~free & (paid<2) & (p[idx,actor]>0); active=active & (free|pay)
      if not active.any():break
      p[idx[pay],actor[pay]]-=1;paid+=pay;spent+=pay.sum();r=rolls[s,j,:,k];total+=np.where(active,np.where(pay,np.maximum(10,r),r),0);free=r>=15;active &= total<d
     wins+=(valid & (total>=d)).sum()
    p+=5
    for i in range(4):
     buy=p[:,i]>=8; p[buy,i]-=6; low=np.argmin(skills[:,i,:],axis=1);skills[idx[buy],i,low[buy]]+=1;adv+=buy.sum()
   print(outage,profile,support,round(wins/(N*64)*100,2),round((spent+helps)/N,2),round(helps/N,2),round(missing/(N*64)*100,2),round(adv/N,2))
```
