import re,html,json,sys
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.utils import simpleSplit
from reportlab.lib.colors import HexColor
# python print.py          builds Warehouse.pdf, the physical baseline, and cards.json
# python print.py --nocut  builds Warehouse-nocut.pdf, a separately labeled comparison variant.
#                          The World deck becomes uncut printed draw-order lists. Nothing else changes.
NOCUT='--nocut' in sys.argv
VERSION='W1.2d TRIAL'
MARK=VERSION+('     /     NO-CUT COMPARISON' if NOCUT else '')
c=Canvas('Warehouse-nocut.pdf' if NOCUT else 'Warehouse.pdf',pagesize=(612,792),invariant=1)
c.setTitle('Aevor | The Warehouse That Remembered | '+VERSION+(' | no-cut World variant' if NOCUT else ''))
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
 rule(55,49,502);put(55,32,'THE WAREHOUSE THAT REMEMBERED     /     INTERNAL TRIAL     '+MARK,8)
 put(530,32,'%02d'%c.getPageNumber(),9)
blocks=open('guide.txt').read().strip().split('\n%\n')
if NOCUT:blocks=open('guide-nocut.txt').read().strip().split('\n%\n')+blocks[1:]
for block in blocks:
 tag,title,*lines=block.splitlines();header(tag,title);y=657
 for t in lines:
  if t.startswith('#') and not t.startswith('#CUT'):put(55,y-3,t[1:].upper(),10);y-=21
  elif t.startswith('#CUT'):
   put(55,y-3,'CUT',10)
   c.setDash(2,3);rule(86,y,471);c.setDash();y-=21
  else:y=para(55,y,t,s=12.2 if tag.startswith(('TABLE','PLAYER','GM ONLY')) else 12.6)-7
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
cards=[dict(zip(('deck','id','name'),a[:3]),fields=a[3:]) for a in map(fields,re.findall('<article .*?</article>',open('decks.html').read(),re.S))]
cards=[dict(id=k['id'],deck=k['deck'],name=k['name'],fields=k['fields']) for k in cards]
assert [a['id'] for a in cards]==[k+str(i+1).zfill(2) for k,n in [('W',24),('A',36)] for i in range(n)]
def sheet(group):
 for i,k in enumerate(group):
  kind,id,name,txt=k['deck'],k['id'],k['name'],k['fields']
  x=36+i%3*180;y=702-(i%6//3)*306;color=teal if kind=='World' else br
  if i%6==0:
   put(36,738,'A E V O R    /    '+kind.upper()+'     •     CUT ALONG THE LINES',10,'Helvetica-Bold',color)
   put(36,58,MARK+'     /     US LETTER     /     SINGLE SIDED     /     100%     /     USE OPAQUE BACKS',8)
   put(555,58,'%02d'%c.getPageNumber(),9)
  c.setLineWidth(.5);c.setStrokeColor(HexColor('#85796c'));c.rect(x,y-306,180,306)
  put(x+12,y-23,kind.upper()+'     /     '+id,10,'Helvetica-Bold',color);rule(x+12,y-33,156)
  z=para(x+12,y-55,name,156,15,'Times-Bold')-7
  for j,t in enumerate(txt):
   label=(kind=='World' and j%2==0) or j==0
   z=para(x+12,z,t.upper() if label else t,156,9 if label else 11.5,'Helvetica-Bold' if label else 'Times-Roman',color if label else ink)-(3 if label else 12)
  assert z>=y-315,(id,z-y)
  if i%6==5:c.showPage()
# One uncut GM-only page per printed draw order. Each row carries the whole card, so nothing is looked up.
COLS=((54,'ID'),(80,'NAME'),(192,'ENCOUNTER'),(318,'REWARD'),(396,'RESONANCE'),(484,'LEGACY'),(576,''))
def worldlist(letter,order,world):
 header('GM ONLY    /    WORLD LIST '+letter,'World list '+letter)
 y=para(55,662,'This uncut page is the World deck. Keep it covered and slide the cover down one row per draw. Do not read ahead. To reveal or draw a World card, take the top unmarked row. Encounter: circle the box and read Encounter and Reward aloud. When it is replaced, cross the box. Private draw: read it silently and cross the box. No unmarked row left: take your second list, circle there the card still circled here and carry on from its top.',s=9.6)-9
 for (x,t),(r,_) in zip(COLS,COLS[1:]):put(x,y,t,7,'Helvetica-Bold',teal)
 rule(36,y-5,540);y-=17
 for n,id in enumerate(order):
  k=world[id];f=k['fields'];assert f[0::2]==['Encounter','Reward','Resonance','Legacy']
  c.setLineWidth(.6);c.setStrokeColor(HexColor(ink));c.rect(37,y-3,10,10)
  for (x,_),(r,_),t,face in zip(COLS,COLS[1:],(id,k['name'],f[1],f[3],f[5],f[7]),('Helvetica-Bold','Times-Bold')+('Times-Roman',)*4):
   lines=simpleSplit(t,face,8.6,r-x-5);assert len(lines)<=2,(id,t)
   for j,line in enumerate(lines):put(x,y-j*9.2,line,8.6,face,ink)
  rule(36,y-14.4,540);y-=22.2
 print('World list '+letter,y);assert y>52
 c.showPage()
if NOCUT:
 world={k['id']:k for k in cards if k['deck']=='World'}
 orders=json.load(open('world-orders.json'))['orders']
 for letter,order in orders.items():
  assert sorted(order)==sorted(world),letter
  worldlist(letter,order,world)
 sheet([k for k in cards if k['deck']=='Agency'])
else:
 sheet(cards)
 json.dump(cards,open('cards.json','w'),indent=1)
c.save()
