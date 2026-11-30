# Experiment 10
Executed NumPy simulation, seed 1927, 20,000 campaigns per configuration, six configurations, 24 actions, four entities. 2.88 million campaign actions. Common random inputs.
```
mixed danger friendly 0.0 hostile 86.72 both 0.0 aware 3.94 peak 2.57 lost interest 0.78
mixed relationship friendly 27.36 hostile 27.17 both 5.8 aware 3.94 peak 2.57 lost interest 0.78
cooperative danger friendly 0.0 hostile 92.75 both 0.0 aware 3.98 peak 3.11 lost interest 0.54
cooperative relationship friendly 70.27 hostile 35.75 both 22.4 aware 3.98 peak 3.11 lost interest 0.54
intrusive danger friendly 0.0 hostile 92.75 both 0.0 aware 3.98 peak 3.11 lost interest 0.54
intrusive relationship friendly 35.61 hostile 70.1 both 22.16 aware 3.98 peak 3.11 lost interest 0.54
```
Friendly/hostile/both are percentages of campaigns with at least one corresponding engagement, not actual alliances or fights. Aware is mean entities with any observation; peak is mean maximum simultaneously interested entities; lost interest is mean entities with >=2 observations and zero final interest.
## Reproduction
```python
import numpy as np
N=20000; T=24; E=4
r=np.random.default_rng(1927)
seen=r.random((T,N,E)); act=r.choice([-1,0,1],(T,N),p=[.25,.5,.25]); decay=r.random((T,N,E)); contact=r.random((T,N,E)); affinity=r.choice([-1,0,1],(N,E),p=[.25,.5,.25]); capability=r.random((N,E))<.65
for policy in ['mixed','cooperative','intrusive']:
 for model in ['danger','relationship']:
  a=np.zeros((N,E),int); i=a.copy(); d=a.copy(); friendly=np.zeros_like(a,bool); hostile=friendly.copy(); peak=np.zeros(N,int)
  for t in range(T):
   x=act[t] if policy=='mixed' else np.where(act[t]==0,1 if policy=='cooperative' else -1,act[t]); obs=seen[t]<(.12+.08*(x[:,None]!=0)); a+=obs; i=np.maximum(0,i+obs-(~obs&(decay[t]<.18)))
   if model=='danger': d=-a
   else: d=np.clip(d+obs*x[:,None]*np.where(affinity==-1,-1,1),-6,6)
   engage=(i>=2)&capability&(contact[t]<.25); friendly|=engage&(d>=2); hostile|=engage&(d<=-2); peak=np.maximum(peak,(i>=2).sum(1))
  print(policy,model,'friendly',round(friendly.any(1).mean()*100,2),'hostile',round(hostile.any(1).mean()*100,2),'both',round((friendly.any(1)&hostile.any(1)).mean()*100,2),'aware',round((a>0).sum(1).mean(),2),'peak',round(peak.mean(),2),'lost interest',round(((a>=2)&(i==0)).sum(1).mean(),2))
```
## Design implications
Separate awareness, interest, disposition and capability conceptually. Awareness persists even if interest declines. Entity-specific motives matter, not cosmic moral judgment. Do not expose numerical simulation variables as mandatory GM bookkeeping. Suggested record: entity, observed history, current interest/disposition, means of contact, next plausible opportunity (optional, no countdown). Preserve history when consolidating.
## Additional candidate cards (12, carried forward from experiment 09 discussion)
Growing Interest: existing observer becomes more interested.
A Favorable Impression: observer develops more favorable opinion.
Unwelcome Recognition: recognizes actor through prior activity.
A Reputation Beyond: accomplishment spreads through existing connections.
An Unexpected Patron: entity offers assistance for its own reasons.
Mutual Curiosity: intelligence wishes to learn about humanity.
A Shared Adversary: entity recognizes common interests.
Respect Earned: intelligence recognizes courage or competence.
A Question of Intent: observer seeks to understand purpose.
Interest Lost: observer loses interest as circumstances change.
A Quiet Intervention: subtle favorable intervention within capabilities.
An Unspoken Understanding: parties recognize shared interest without formal agreement.
These supplement the 49 resonance concepts; total 145 catalog concepts including original 84.
## Limitations
Outcomes are imposed by toy model assumptions, not empirical validation. Affinity is binary in effect (negative reverses action sign; neutral and positive identical); cooperative/intrusive policies are simplified and more visible than mixed. Capability is a fixed contact gate, not a model of separate perception and intervention. Interest decay is arbitrary, no finite deck or causal eligibility, no actual GM workload measured. No numerical rules approved. Prior experiment 09 execution was not independently verified in this run; reproduce before relying on it. Next test distinct motives, conditional perception, mixed finite decks and qualitative GM profiles.
