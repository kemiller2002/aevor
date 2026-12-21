import json
from statistics import mean
r=json.load(open('report.json'))['rows']
assert len(r)==40 and len(json.load(open('battle.json')))==64
for row in r:
 assert abs(sum(row['lead'])-100)<.05 and abs(sum(row['wins'])-100)<.05
 assert abs(mean(row['byScene'])-row['success'])<.02
 assert row['perfect']<=row['success']
for p in ['best','captain','rotate','handoff']:
 a=[x for x in r if x['policy']==p and x['build']=='mixed']
 assert len(a)==6
 print(p, 'mean goal %, perfect %, no lead per section, optimized lead %',*(round(mean(x[k] for x in a),3) for k in ('success','perfect','zero')),round(mean(x['lead'][i] for i,x in enumerate(a)),3))
for i in [0,1,4,5,6,7,8,9,12,13,15]:
 x=r[i]
 print(i,x['build'],x['success'],x['perfect'],x['first'],x['last'],x['spent'],x['byScene'])
