from pathlib import Path
import subprocess,json
s=Path('mass.mjs').read_text().split('for(let order of')[0]
s+="""
for(let enemy of [0,4])for(let budget of [0,1,2,3])for(let mode of ['single','pairs','four','split'])run({mode,order:'enemy',budget,policy:'screen',aim:'focus',bonus:2,lanes:3,enemy})
writeFileSync('control.json',JSON.stringify(data,null,1))
"""
subprocess.run(['node','--input-type=module'],input=s,text=True,check=True)
d=json.load(open('control.json'))
for r in d:
 if r['enemy']==4:
  if r['budget'] in [0,3]: assert r in json.load(open('results.json'))['data']
 if r['mode']=='split': print(r['enemy'], r['budget'],r['all'],r['saved'],r['gm'])
