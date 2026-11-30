# Experiment 06: adversary agency and encounter cards

Executed final stress test: 80,000 encounters, 10,000 per configuration, seed 1927. Initial pilot (80,000 encounters) saturated and produced no enemy attacks; final increased difficulties and reduced player Resolve. Results columns: cards, adversary, all objectives success, ritual success, injury increments, player Resolve spent, qualifying card reward events, enemy Resolve spent.
```
False mindless 0.7393 0.839 0.141 4.2514 0.0 0.0
False adaptive 0.6764 0.7747 0.1396 4.2434 0.0 0.0
False experienced 0.673 0.7768 0.3678 4.2583 0.0 0.2574
False coordinated 0.6728 0.7774 0.3957 4.2591 0.0 0.2215
True mindless 0.7511 0.844 0.126 4.2256 0.7433 0.0
True adaptive 0.6858 0.7775 0.1259 4.2184 0.7174 0.0
True experienced 0.6822 0.7805 0.3426 4.2344 0.7164 0.2509
True coordinated 0.6819 0.7806 0.3698 4.2354 0.7164 0.2252
```
Cards are a four-state proxy: three objective-specific difficulty reductions of 3, or universal difficulty increase of 2; containment card also raises enemy attack difficulty by 3. Reward events counted only, not drawn or spent. Enemy attacks use same d20 and paid floor but different spending policies (one vs two paid rolls). Coordination is a +2 proxy, not multiple independently acting opponents. Fixed four exchanges, player-first order, no counterplay or card eligibility modeled. Enemy escape ends encounter after second exchange if containment achieved but ritual incomplete; artificial condition, not proposed world rule. Injury increments are not distinct injured people. Random streams diverge when encounters end early; 40-roll cap not instrumented. No human GM testing. No numerical rules approved.

## Reproduction (Python)
```python
import random
N=10000
def roll(tape,mod,d,pool,cap):
 total=mod; paid=0; free=True
 for r in tape:
  if not free:
   if paid>=cap or pool==0:break
   pool-=1;paid+=1;total+=max(10,r)
  else:total+=r
  if total>=d:return True,pool,paid
  free=r>=15
 return False,pool,paid
for cards in (False,True):
 for kind in ('mindless','adaptive','experienced','coordinated'):
  rng=random.Random(1927); sums=[0]*6
  for _ in range(N):
   p=[2]*4; hurt=[0]*4; done=[False]*3; ep=3 if kind in ('experienced','coordinated') else 0; rewards=spent=0; escaped=False
   for ex in range(4):
    card=rng.randrange(4); tapes=[[rng.randint(1,20) for _ in range(40)] for i in range(6)]; tie=rng.randrange(4)
    if all(done) or escaped:break
    active=[i for i in range(4) if hurt[i]<2]
    if not active:break
    targets=[j for j in range(3) if not done[j]]; assignments={}
    for i in active:
     j=i if i in targets else next((j for j in targets if j not in assignments),targets[0]);assignments.setdefault(j,[]).append(i)
    for j,actors in assignments.items():
     i=max(actors,key=lambda i:(6 if i==j else 2)-hurt[i]); mod=(6 if i==j else 2)-hurt[i]+2*(len(actors)-1); d=[36,39,34][j]
     if cards:d+=(-3 if card==j else 2 if card==3 else 0)
     ok,p[i],cost=roll(tapes[i],mod,d,p[i],2);spent+=cost;done[j]=ok
     if cards and ok and card==j:rewards+=1
    if all(done):break
    if kind!="mindless" and ex>=1 and done[0] and not done[1]:escaped=True;break
    if done[0]:continue
    target=active[tie%len(active)] if kind=='mindless' else max(active,key=lambda i:(i==1,hurt[i],-i))
    mod=5+(2 if kind=='coordinated' else 0);d=19+(3 if cards and card==0 else 0)
    ok,ep,cost=roll(tapes[4],mod,d,ep,1);sums[5]+=cost
    if ok:hurt[target]+=1
   sums[0]+=all(done);sums[1]+=done[1];sums[2]+=sum(hurt);sums[3]+=spent;sums[4]+=rewards
  print(cards,kind,*[round(x/N,4) for x in sums])
```

## Proposed next steps
Prototype compact adversary profiles (intent, capability, behavior, limits, optional Resolve and card eligibility), shared encounter cards with immediate effects and optional meaningful-action rewards, then test actual card draws/expenditure, adversary eligibility, resource loops, alternative timing and GM workload. Separate action reward eligibility from action permission. No new rule approved.
