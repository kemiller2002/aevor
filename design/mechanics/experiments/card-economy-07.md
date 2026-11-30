# Experiment 07: agency card economy
Executed NumPy simulation, seed 1927, 10,000 parties per configuration, 18 configurations plus two controls, 24 actions per character, four characters. Common pre-generated randomness. Results columns: hand cap, match probability, enemy access, player success %, Resolve spent/party, cards played/party, qualifying rewards/party, overflow/party, mean hand, enemy hit %, enemy cards played/party.
```
2 .25 False 91.212 73.624 17.995 17.495 4.484 .973 34.969 0
2 .25 True 91.212 73.624 17.995 17.495 4.484 .973 42.744 1.866
2 .5 False 93.660 71.196 23.446 35.939 15.063 1.439 34.969 0
2 .5 True 93.660 71.196 23.446 35.939 15.063 1.439 49.885 3.580
2 .75 False 94.614 70.026 25.797 54.507 29.900 1.727 34.969 0
2 .75 True 94.614 70.026 25.797 54.507 29.900 1.727 54.648 4.723
3 .25 False 91.834 72.967 19.416 17.614 2.028 1.301 34.969 0
3 .25 True 91.834 72.967 19.416 17.614 2.028 1.301 42.875 1.897
3 .5 False 94.187 70.468 24.829 36.147 10.917 2.118 34.969 0
3 .5 True 94.187 70.468 24.829 36.147 10.917 2.118 50.255 3.669
3 .75 False 94.852 69.671 26.447 54.647 25.605 2.602 34.969 0
3 .75 True 94.852 69.671 26.447 54.647 25.605 2.602 54.898 4.783
5 .25 False 91.962 72.756 19.784 17.638 .348 1.522 34.969 0
5 .25 True 91.962 72.756 19.784 17.638 .348 1.522 42.883 1.900
5 .5 False 94.322 70.226 25.231 36.200 5.125 2.969 34.969 0
5 .5 True 94.322 70.226 25.231 36.200 5.125 2.969 50.301 3.680
5 .75 False 94.897 69.592 26.580 54.674 17.821 3.989 34.969 0
5 .75 True 94.897 69.592 26.580 54.674 17.821 3.989 54.913 4.787
```
Controls suppress reward when a card was used; cap 0: success 80.454%, spent 78.056; cap 3: success 92.974%, spent 71.826, played 21.962, rewards 26.898, overflow 6.777, hand 1.649.
## Executed source
```python
import numpy as np
N=10000
rng=np.random.default_rng(1927)
shape=(24,N,4)
d=rng.integers(15,33,shape); dice=rng.integers(1,21,shape+(24,)); match=rng.random(shape); meaningful=rng.random(shape); enemy=rng.integers(1,21,(24,N)); enemy_match=rng.random((24,N))
for limit in (2,3,5):
 for freq in (.25,.5,.75):
  for access in (False,True):
   h=np.full((N,4),min(2,limit)); p=np.full((N,4),5); eh=np.zeros(N,int); wins=spent=played=earned=overflow=hits=enemyplays=0; held=0
   for t in range(24):
    total=np.full((N,4),3); active=np.ones((N,4),bool); free=active.copy(); paid=np.zeros((N,4),int); used=np.zeros((N,4),bool)
    for k in range(24):
     r=dice[t,:,:,k]; pay=active & ~free & (p>0)&(paid<2); active &= free|pay
     if not active.any():break
     p-=pay; paid+=pay;spent+=pay.sum();total+=np.where(active,np.where(pay,np.maximum(10,r),r),0)
     use=active & (r<15)&(total<d[t])&(total+5>=d[t])&(h>0)&~used
     h-=use;used|=use;played+=use.sum();total+=5*use
     active &= total<d[t];free=r>=15
    ok=total>=d[t];wins+=ok.sum(); reward=ok&(match[t]<freq)&(meaningful[t]<.8);earned+=reward.sum();overflow+=(reward&(h>=limit)).sum();h=np.minimum(limit,h+reward);held+=h.sum()
    er=enemy[t]+5; eu=access&(eh>0)&(er<19)&(er+5>=19);eh-=eu;enemyplays+=eu.sum();hit=er+5*eu>=19;hits+=hit.sum();eh=np.minimum(limit,eh+(access&hit&(enemy_match[t]<freq)))
    if t%6==5:p+=5
   print(limit,freq,access,*(round(x,3) for x in (wins/(N*96)*100,spent/N,played/N,earned/N,overflow/N,held/(N*96),hits/(N*24)*100,enemyplays/N)))
```
Control: replace limit loop with (0,3), freq with (.5,), access with (False,), reward with ok&~used&(match[t]<freq)&(meaningful[t]<.8).
## Limitations and next steps
Cards are homogeneous +5, one per action, perfect knowledge of target, no actual decks, no advancement purchases, fixed section awards, two paid Resolve cap, 24-roll cap not instrumented. Reward match and meaningfulness independent random proxies, not player behavior. Enemy uses single nonexploding roll and no Resolve, no injury feedback; its hit rates are isolated sensitivity only, not reciprocal combat validation. No actual GM workload measurement. Test varied cards, timing, stacking, shared enemy pool, real encounter cards, farming, and hand management in human playtests. Three-card cap and 25–50% match rate are prototype recommendations only. No new rules approved.
