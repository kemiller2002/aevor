import fitz,re
from PIL import Image
d=fitz.open('Warehouse.pdf')
assert len(d)==22
out=Image.new('RGB',(800,518),'white')
for i,p in enumerate(d):
 t=p.get_text()
 assert '2d6' not in t and 'Start with 5' not in t
 for x,y,r,b,*_ in p.get_text('words'): assert 30<x<r<582 and 20<y<b<772,(i,x,r)
 if i>=12:assert len(re.findall(r'\b[WA]\d\d\b',t))==6
 pix=p.get_pixmap(matrix=fitz.Matrix(.326,.326))
 if i in (0,1,3,5,6,9,12,20):
  j=(0,1,3,5,6,9,12,20).index(i)
  out.paste(Image.frombytes('RGB',(pix.width,pix.height),pix.samples),(j%4*200,j//4*259))
out.save('/tmp/review.png')
print('22 rendered pages passed')
