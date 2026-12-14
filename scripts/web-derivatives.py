"""Pure crop specifications and one effectful writer. No generative edit."""
import sys, json, hashlib, os
from PIL import Image
# (derivative id, parent, crop box in parent pixels or None, output size)
SPECS = (
  ("AEV-ART-INC-0145-WB01","AEV-ART-INC-0145",(130,0,610,600),(640,800)),
  ("AEV-ART-INC-0147-WB01","AEV-ART-INC-0147",(110,0,610,625),(640,800)),
  ("AEV-ART-INC-0131-WB01","AEV-ART-INC-0131",(10,50,580,762),(640,800)),
  ("AEV-ART-INC-0141-WB01","AEV-ART-INC-0141",(110,0,630,650),(640,800)),
  ("AEV-ART-INC-0124-WB01","AEV-ART-INC-0124",(50,0,570,650),(640,800)),
  ("AEV-ART-INC-0136-WB01","AEV-ART-INC-0136",(0,100,520,750),(640,800)),
  ("AEV-ART-INC-0133-WB01","AEV-ART-INC-0133",(0,60,1536,924),(1280,720)),
  ("AEV-ART-INC-0146-WB01","AEV-ART-INC-0146",None,(1200,800)),
  ("AEV-ART-INC-0144-WB01","AEV-ART-INC-0144",None,(1200,800)),
  ("AEV-ART-INC-0132-WB01","AEV-ART-INC-0132",(0,600,1024,1368),(1024,768)),
  ("AEV-ART-INC-0137-WB01","AEV-ART-INC-0137",(0,120,1024,888),(1024,768)),
  ("AEV-ART-INC-0141-WB02","AEV-ART-INC-0141",(912,0,1536,640),(624,640)),
  ("AEV-ART-INC-0147-WB02","AEV-ART-INC-0147",(935,0,1536,535),(601,535)),
  ("AEV-ART-INC-0147-WB03","AEV-ART-INC-0147",(940,570,1530,985),(590,415)),
  ("AEV-ART-INC-0136-WB02","AEV-ART-INC-0136",(890,380,1536,1024),(646,644)),
  ("AEV-ART-INC-0145-WB02","AEV-ART-INC-0145",(925,0,1536,555),(611,555)),
  ("AEV-ART-INC-0143-WB01","AEV-ART-INC-0143",(0,150,1024,918),(1024,768)),
)
def render(spec, root):
    did, parent, box, size = spec
    im = Image.open(f"{root}/artwork/originals/{parent}.webp").convert("RGB")
    return (im.crop(box) if box else im).resize(size, Image.LANCZOS)
def write(spec, root, out, q=74):
    path = f"{out}/{spec[0]}.webp"
    render(spec, root).save(path, "WEBP", quality=q, method=6)
    data = open(path,"rb").read()
    return {"id":spec[0],"parent":spec[1],"box":spec[2],"size":spec[3],"bytes":len(data),"sha256":hashlib.sha256(data).hexdigest()}
if __name__ == "__main__":
    print(json.dumps([write(s, sys.argv[1], sys.argv[2]) for s in SPECS]))
