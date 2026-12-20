import fitz,re,json,os
from PIL import Image
# Checks the rendered baseline Warehouse.pdf and, when present, the separately labeled
# Warehouse-nocut.pdf comparison variant. Rendering checks only. Nothing here is a print or cut test.
SECRET=('Tomas','overlap','courier','echo','ignit','shell company','drive belt','caretaker','untenable')
VERSION='W1.2d TRIAL'
def common(d,cards):
 for i,p in enumerate(d):
  t=p.get_text()
  assert '2d6' not in t and 'Start with 5' not in t
  assert VERSION in t,(i,'version mark missing')
  for x,y,r,b,*_ in p.get_text('words'): assert 30<x<r<582 and 20<y<b<772,(i,x,r)
  if i in cards:assert len(re.findall(r'\b[WA]\d\d\b',t))==6
 tags=[d[i].get_text().split('\n')[1].split('/')[0].strip() for i in range(13)]
 assert tags==['GM START','PLAYER','TABLE','GM ONLY','GM ONLY','GM ONLY','CUT APART']+['CHARACTER']*6,tags
 # GM-only scenario terms must stay off the start sheet, the player page, the table page and the roles.
 for i in (0,1,2,*range(7,13)):
  t=d[i].get_text().lower()
  for s in SECRET:assert s.lower() not in t,(i+1,s)
 assert sum(s.lower() in d[3].get_text().lower() for s in SECRET)>3,'negative control: the secret list must match the GM pages'
 return [d[i].get_text() for i in range(1,13)]
def ids(d,pages,k):return [x for i in pages for x in re.findall(r'\b'+k+r'\d\d\b',d[i].get_text())]
d=fitz.open('Warehouse.pdf')
assert len(d)==23
shared=common(d,range(13,23))
assert sorted(ids(d,range(13,17),'W'))==['W%02d'%i for i in range(1,25)]
assert sorted(ids(d,range(17,23),'A'))==['A%02d'%i for i in range(1,37)]
first=d[0].get_text().replace('\n',' ')
for n in (3,4,5,6):assert '%d players %d'%(n,2*n+16) in first,n
assert 'not yet been measured' in first and 'meet again and when' in first
assert 'Meet again?' in d[6].get_text() and 'Write the next lead below' not in d[6].get_text()
assert 'Otherwise write none' in d[6].get_text().replace('\n',' ') and 'dead end can stand' in first
out=Image.new('RGB',(800,518),'white')
for j,i in enumerate((0,1,2,4,6,7,13,21)):
 pix=d[i].get_pixmap(matrix=fitz.Matrix(.326,.326))
 out.paste(Image.frombytes('RGB',(pix.width,pix.height),pix.samples),(j%4*200,j//4*259))
out.save('/tmp/review.png')
print('23 rendered pages passed: 1 start, 6 guide, 6 roles, 4 World and 6 Agency sheets of 6 cards')
if os.path.exists('Warehouse-nocut.pdf'):
 v=fitz.open('Warehouse-nocut.pdf')
 assert len(v)==25
 same=common(v,range(19,25))
 assert [t.replace('     /     NO-CUT COMPARISON','') for t in same]==shared,'rules, table and role pages must match the baseline'
 orders=json.load(open('world-orders.json'))['orders']
 for i,(letter,order) in zip(range(13,19),orders.items()):
  t=v[i].get_text()
  assert 'GM ONLY' in t and 'WORLD LIST '+letter in t and 'CUT ALONG' not in t
  assert ids(v,[i],'W')==order,letter
 assert sorted(ids(v,range(19,25),'A'))==['A%02d'%i for i in range(1,37)]
 start=v[0].get_text().replace('\n',' ')
 assert 'COMPARISON VARIANT' in start
 for n in (3,4,5,6):assert '%d players %d'%(n,2*n+14) in start,n
 for i in range(25):assert 'NO-CUT COMPARISON' in v[i].get_text(),i
 for i in range(23):assert 'NO-CUT' not in d[i].get_text(),i
 print('25 rendered variant pages passed: 6 uncut World lists matching world-orders.json, 6 Agency sheets, pages 2-13 identical to baseline')
# Inspect each cut cell independently, including the target and timing footer.
def check_cells(pdf, first, cards):
 for i,card in enumerate(cards):
  page=pdf[first+i//6]
  x=36+180*(i%3)
  y=90+306*((i%6)//3)
  box=fitz.Rect(x+5,y+5,x+175,y+301)
  actual=' '.join(page.get_text(clip=box).split())
  expected=' '.join([card['deck'].upper(),'/',card['id'],card['name']]+[
   t.upper() if j==0 or (card['deck']=='World' and j%2==0) else t for j,t in enumerate(card['fields'])])
  assert actual==' '.join(expected.split()),(card['id'],actual,expected)
manifest=json.load(open('cards.json'))
check_cells(d,13,manifest)
if os.path.exists('Warehouse-nocut.pdf'):check_cells(v,19,manifest[24:])
print('All printed card cells match manifest text inside 5 pt safety margins.')
for doc in ([d,v] if os.path.exists('Warehouse-nocut.pdf') else [d]):
 table=' '.join(doc[2].get_text().split())
 for clause in ('Active defense is an interrupt','A paid 15+ reopens free rolls','Resume where paused','without another die, refund or reward'):
  assert clause in table,clause
 gm=' '.join(doc[5].get_text().split())
 assert 'A33 cannot stop it' in gm and 'A12 transfers only remaining injury or scrapes' in gm
