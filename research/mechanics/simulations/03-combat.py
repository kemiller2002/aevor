import numpy as np
N=100000
rng=np.random.default_rng(1927)
def run(model,a,b,bonus=0):
    hp=np.full((N,a+b),10 if model=='hp' else 3 if model=='wounds' else 6,dtype=np.int16)
    duration=np.zeros(N,int)
    for turn in range(1,31):
        alive=hp>0; active=alive[:,:a].any(1)&alive[:,a:].any(1)
        if not active.any(): break
        duration[active]=turn
        damage=np.zeros_like(hp)
        for i in range(a+b):
            lo,hi=(a,a+b) if i<a else (0,a)
            target=lo+np.argmax(np.where(alive[:,lo:hi],rng.random((N,hi-lo)),-1),axis=1)
            margin=rng.integers(1,7,N)+rng.integers(1,7,N)-7+(bonus if i<a else 0)
            hit=(margin>=0)&alive[:,i]&active
            if model=='hp': d=np.where(margin>=3,6,3)
            elif model=='wounds': d=np.where(margin>=3,3,1)
            else: d=np.where(margin>=3,6,2)
            damage[np.arange(N),target]+=d*hit
        hp-=damage
    left=(hp[:,:a]>0).sum(1); right=(hp[:,a:]>0).sum(1)
    return [round(float(x),3) for x in [100*np.mean((left>0)&(right==0)),100*np.mean((left==0)&(right==0)),100*np.mean((left>0)&(right>0)),duration.mean(),np.mean(a-left)]]
if __name__=='__main__':
 for m in ['hp','wounds','hybrid']:
  for a,b,bonus in [(1,1,0),(4,4,0),(4,6,0),(4,6,2)]: print(m,a,b,bonus,run(m,a,b,bonus))
