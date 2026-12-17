import re,html,json
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.utils import simpleSplit
from reportlab.lib.colors import HexColor
c=Canvas('Warehouse.pdf',pagesize=(612,792),invariant=1)
c.setTitle('Aevor | The Warehouse That Remembered | W1')
ink='#192c34';br='#834420';teal='#175550'
def put(x,y,t,size=10,f='Helvetica-Bold',color=br):
 c.setFont(f,size);c.setFillColor(HexColor(color));c.drawString(x,y,t)
def rule(x,y,w):
 c.setStrokeColor(HexColor('#a99275'));c.line(x,y,x+w,y)
def para(x,y,t,w=502,s=12.5,f='Times-Roman',color=ink):
 for line in simpleSplit(t,f,s,w):
  assert c.stringWidth(line,f,s)<=w+1,line
  put(x,y,line,s,f,color);y-=s*1.23
 return y
def header(tag,title):
 put(55,741,'A E V O R     /     1927',10);put(365,741,tag,10)
 rule(55,728,502);put(55,688,title,27,'Times-Bold',ink)
 rule(55,49,502);put(55,32,'THE WAREHOUSE THAT REMEMBERED     /     INTERNAL TRIAL     W1',8)
 put(530,32,'%02d'%c.getPageNumber(),9)
for block in open('guide.txt').read().strip().split('\n%\n'):
 tag,title,*lines=block.splitlines();header(tag,title);y=657
 for t in lines:
  if t.startswith('#'):put(55,y-3,t[1:].upper(),10);y-=21
  else:y=para(55,y,t,s=12.6)-7
 print(title,y);assert y>39
 c.showPage()
def fields(t):return [html.unescape(x).strip().replace('\xa0',' ') for x in re.findall(r'>([^<>]+)<',t) if x.strip()]
for part in re.findall('<section>.*?</section>',open('characters.html').read(),re.S):
 a=fields(part);header('CHARACTER    /    '+a[1][-2:],a[2])
 y=para(55,658,a[3])-10
 put(55,y,'NAME');rule(98,y-2,160);put(276,y,'FAVOR OWED TO');rule(370,y-2,187)
 y-=28;put(55,y,a[5]+'      /      '+a[6],11,'Helvetica-Bold',teal);y-=27
 for i in range(7,17,2):
  put(55,y,a[i].upper());y=para(55,y-16,a[i+1])-8
 put(55,y,'RESOLVE     [   ]    [   ]    [   ]      Start with 3. Cross off each point spent.')
 y=para(55,y-19,a[19],s=11)-7
 for line in a[20:25]:
  put(55,y,line,9);x=65+c.stringWidth(line,'Helvetica-Bold',9);rule(x,y-1,557-x);y-=25
 y=para(55,y,a[25],s=10)
 print(a[2],y);assert y>40
 c.showPage()
cards=[]
for i,part in enumerate(re.findall('<article .*?</article>',open('decks.html').read(),re.S)):
 a=fields(part);kind,id,name,*txt=a;cards.append(dict(id=id,deck=kind,name=name,fields=txt))
 x=36+i%3*180;y=702-(i%6//3)*306;color=teal if kind=='World' else br
 if i%6==0:
  put(36,738,'A E V O R    /    '+kind.upper()+'     •     CUT ALONG THE LINES',10,'Helvetica-Bold',color)
  put(36,58,'W1     /     US LETTER     /     SINGLE SIDED     /     100%     /     USE OPAQUE BACKS',8)
 c.setLineWidth(.5);c.setStrokeColor(HexColor('#85796c'));c.rect(x,y-306,180,306)
 put(x+12,y-23,kind.upper()+'     /     '+id,10,'Helvetica-Bold',color);rule(x+12,y-33,156)
 z=para(x+12,y-55,name,156,15,'Times-Bold')-7
 for j,t in enumerate(txt):
  label=(kind=='World' and j%2==0) or j==0
  z=para(x+12,z,t.upper() if label else t,156,9 if label else 11.5,'Helvetica-Bold' if label else 'Times-Roman',color if label else ink)-(3 if label else 12)
 assert z>=y-315,(id,z-y)
 if i%6==5:c.showPage()
assert [a['id'] for a in cards]==[k+str(i+1).zfill(2) for k,n in [('W',24),('A',36)] for i in range(n)]
json.dump(cards,open('cards.json','w'),indent=1)
c.save()
