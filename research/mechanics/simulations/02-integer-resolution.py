import numpy as np
from itertools import product
N=1_000_000
rng=np.random.default_rng(1927)
for name,sides,count,target,step in [('2d6',6,2,7,1),('3d6',6,3,10,1),('d20',20,1,9,3),('d100',100,1,41,15)]:
    rolls=rng.integers(1,sides+1,(N,count)).sum(axis=1)
    exact=np.array([sum(p) for p in product(range(1,sides+1),repeat=count)])
    print(name,'target',target,'step',step)
    for k in range(-2,3):
        t=target-k*step
        print(k,round(100*np.mean(rolls>=t),3),round(100*np.mean(exact>=t),3))
    other=rng.integers(1,sides+1,(N,count)).sum(axis=1)
    print('advantage/normal/disadvantage',*[round(100*np.mean(a>=target),3) for a in [np.maximum(rolls,other),rolls,np.minimum(rolls,other)]])
    print('exact advantage/normal/disadvantage',*[round(100*x,3) for x in [1-(1-np.mean(exact>=target))**2,np.mean(exact>=target),np.mean(exact>=target)**2]])
