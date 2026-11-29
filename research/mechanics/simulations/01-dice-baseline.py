import numpy as np
rng=np.random.default_rng(1927)
n=1000000
systems={'2d6':rng.integers(1,7,(n,2)).sum(1),'3d6':rng.integers(1,7,(n,3)).sum(1),'d20':rng.integers(1,21,n),'d100':rng.integers(1,101,n)}
x=rng.integers(1,7,n); total=x.copy(); mask=x==6
while mask.any():
 y=rng.integers(1,7,mask.sum()); total[mask]+=y; mask[mask]=y==6
systems['exploding d6']=total
for name,x in systems.items():
 z=x+rng.random(n)-.5; t=np.quantile(z,.4); sd=z.std()
 print(name, 'threshold',round(t,2),'sd',round(sd,2), 'success', [round(100*np.mean(z+k*.5*sd>=t),2) for k in [-2,-1,0,1,2]], 'tail',round(100*np.mean(z>=t+2*sd),2))
