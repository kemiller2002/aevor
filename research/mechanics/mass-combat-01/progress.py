from pathlib import Path
import subprocess,json
s=Path('mass.mjs').read_text().split('for(let order of')[0]
s=s.replace("const start=","const hit=new Set();const start=").replace('strike(p)\n','hit.add(p.id);strike(p)\n').replace('const x=improve(lead','if(!hit.has(lead.id)){steps++;return}\n    const x=improve(lead')
assert s.count('hit.')==2
s+="""
for(let enemy of [0,4])for(let budget of [0,1,2,3])for(let policy of ['screen','help','press'])for(let mode of ['single','pairs','four','split'])run({mode,order:'enemy',budget,policy,aim:'focus',bonus:2,lanes:3,enemy})
writeFileSync('progress.json',JSON.stringify(data,null,1))
"""
subprocess.run(['node','--input-type=module'],input=s,text=True,check=True)
d=json.load(open('progress.json'))
for r in d:
 if r['enemy']==0: assert r['all']==1 and r['gm']==0 and r['pc']==0
 if r['enemy'] and (r['mode']=='split' or (r['policy']=='screen' and r['budget'] in [0,3])):print(*(r[k] for k in 'mode policy budget all saved gm pc out anyEarly'.split()))
