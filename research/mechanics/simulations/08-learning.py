import numpy as np
rng=np.random.default_rng(1927)
N=20000
thresholds=np.array([0,20,80,240,600,1400])
profiles={'Ordinary':(1,0,1),'Gifted':(1.4,0,1),'Related experience':(1.2,40,1),'Limited aptitude':(.75,0,1),'Mentored':(1,0,1.5),'Limited opportunity':(1,0,.25)}
for name,(apt,start,opp) in profiles.items():
    progress=np.full(N,float(start)); results=[]
    for month in range(1,121):
        hours=rng.gamma(4,5,N)*opp
        progress+=hours*apt
        if month in (1,12,60,120):
            level=np.searchsorted(thresholds,progress,side='right')-1
            results.append((round(float(np.mean(level)),2),round(float(np.mean(level==5)*100),1)))
    print(name,results)
