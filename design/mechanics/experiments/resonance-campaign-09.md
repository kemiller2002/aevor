# Experiment 09: campaign Resonance
Executed NumPy, seed 1927, 20,000 histories per configuration, 12 configurations, 96 eligible actions per history (23,040,000). Common action randomness; resolution randomness differs across configurations. Results: control, policy, consolidate, draws/boons/adverse/attention/ambiguous per campaign, mean peak latent records, mean final records, percent peak >5, failed actions with boon, successful actions with adverse.
```
0 flat False [11.52 3.45 4.03 2.30 1.73] 2.77 1.36 2.92 .86 3.02
0 flat True [11.52 3.45 4.03 2.30 1.73] 2.38 1.00 .20 .86 3.02
0 exposure False [17.22 5.17 6.03 3.44 2.59] 3.89 2.19 14.37 1.29 4.52
0 exposure True [17.22 5.17 6.03 3.44 2.59] 3.07 1.42 1.16 1.29 4.52
0 voluntary False [21.47 7.37 7.51 4.29 2.30] 4.48 2.64 24.52 1.84 5.64
0 voluntary True [21.47 7.37 7.51 4.29 2.30] 3.38 1.59 2.23 1.84 5.64
.65 flat False [11.52 4.36 2.38 2.30 2.48] 2.52 1.19 1.68 1.08 1.79
.65 flat True [11.52 4.36 2.38 2.30 2.48] 2.20 .91 .06 1.08 1.79
.65 exposure False [11.64 4.40 2.41 2.33 2.50] 2.54 1.21 1.70 1.10 1.81
.65 exposure True [11.64 4.40 2.41 2.33 2.50] 2.22 .91 .08 1.10 1.81
.65 voluntary False [15.88 6.80 3.29 3.17 2.62] 3.06 1.55 4.96 1.70 2.47
.65 voluntary True [15.88 6.80 3.29 3.17 2.62] 2.57 1.11 .26 1.70 2.47
```
## Executed source
```python
import numpy as np
N=20000; T=96
r=np.random.default_rng(1927)
m=r.choice([1,2,3],(T,N),p=[.55,.35,.1]); u=r.random((T,N)); v=r.random((T,N)); w=r.random((T,N)); z=r.random((T,N)); entity=r.integers(0,8,(T,N)); success=r.random((T,N))<.75
for control in (0,.65):
 for policy in ('flat','exposure','voluntary'):
  for merge in (False,True):
   pending=np.zeros((N,8),int); peak=np.zeros(N,int); counts=np.zeros(5); idx=np.arange(N); failboon=succbad=0
   for t in range(T):
    seek=(policy=='voluntary')&(z[t]<.2); p=np.full(N,.12) if policy=='flat' else (.04+.09*m[t])*(1-.5*control)+.22*seek
    draw=u[t]<p; bad=.35-.22*control; boon=.30+.12*control+.12*seek
    b=draw&(v[t]<boon); a=draw&(v[t]>=boon)&(v[t]<boon+bad); att=draw&(v[t]>=boon+bad)&(v[t]<boon+bad+.2); amb=draw&~(b|a|att)
    counts+=np.array([draw.sum(),b.sum(),a.sum(),att.sum(),amb.sum()]); failboon+=(b&~success[t]).sum();succbad+=(a&success[t]).sum()
    latent=(att|amb|a)&(w[t]<.6); pending[idx[latent],entity[t,latent]]+=1
    if merge: pending=np.minimum(pending,1)
    peak=np.maximum(peak,pending.sum(1))
    if t%8==7: pending=np.maximum(0,pending-1*(pending>0)*(r.random((N,8))<.25))
   print(control,policy,merge, np.round(counts/N,2),round(peak.mean(),2),round(pending.sum(1).mean(),2),round((peak>5).mean()*100,2),round(failboon/N,2),round(succbad/N,2))
```
## Interpretation and limitations
Control and boon/adverse relationships are imposed, not discovered. Magnitude proxy is not independently varied from exposure. Voluntary exposure is random, not strategic; no benefit/cost optimization. Success independent by construction. Eight equally likely entity buckets, 60% latent probability for nonboons, 25% per-section resolution per occupied bucket are artificial. Consolidation clips duplicate counts and does not preserve escalation; actual design should retain meaningful history and consolidate only compatible developments. Peak records proxy administrative burden, not measured GM time. No actual deck, separate deck comparison, causal eligibility, adversary-specific behavior or repeated attention escalation tested. No numerical rules approved. Next test exposure independently, compatible consolidation with history, strategic boon-seeking, finite mixed vs separate decks and actual GM workload. Prefer a mixed deck as a provisional design hypothesis, not a measured result.
