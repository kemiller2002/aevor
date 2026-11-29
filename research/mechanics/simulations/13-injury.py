import numpy as np
N=100000
r=np.random.default_rng(1927)
u=r.random((20,5,N))
for name,care,restore,resolve in [('Basic care',.65,0,0),('Medical care',.9,0,0),('Medical + restoration',.9,.65,0),('Medical + restoration + Resolve',.9,.65,1)]:
 s=np.zeros(N,int); dead=np.zeros(N,bool); ever=np.zeros(N,bool); missed=np.zeros(N,int); spent=np.zeros(N,int)
 for a,b,c,d,e in u:
  active=(s<3)&~dead; missed+=(~active)&~dead
  hit=active&(a<.35); severity=np.select([b<.55,b<.85,b<.97],[1,2,3],default=4)
  s=np.minimum(4,s+hit*severity); ever|=s>=3
  critical=(s==4)&~dead
  rescue=critical&(c<care)
  use=critical&~rescue&(spent<resolve); spent+=use; rescue|=use
  dead|=critical&~rescue; s[rescue]=3
  s-=((s==1)&(d<.9)&~dead)|((s==2)&(d<care*.65)&~dead)|((s==3)&(d<care*.25)&~dead)
  s[(s==3)&(e<restore)&~dead]=1
 print(name, 'death%',round(dead.mean()*100,2),'ever grievous%',round(ever.mean()*100,2),'missed',round(missed.mean(),2),'survivor impaired%',round((s[~dead]>=2).mean()*100,2))
