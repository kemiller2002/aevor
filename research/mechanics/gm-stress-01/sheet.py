from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.utils import simpleSplit
from reportlab.lib.colors import HexColor
from reportlab.pdfbase.pdfmetrics import stringWidth
c=Canvas('Freight-Well.pdf',pagesize=(612,792))
c.setTitle('Aevor | Last Shift at the Freight Well')
ink='#182A32';bronze='#814521'
def txt(x,y,s,n=11,f='Helvetica',color=ink,w=544):
 assert stringWidth(s,f,n)<=w,(s,w)
 c.setFillColor(HexColor(color));c.setFont(f,n);c.drawString(x,792-y,s)
def rule(y):
 c.setStrokeColor(HexColor(bronze));c.setLineWidth(.8);c.line(34,792-y,578,792-y)
def para(x,y,s,w=261,n=11,h=13,f='Helvetica'):
 for line in simpleSplit(s,f,n,w):
  txt(x,y,line,n,f,w=w);y+=h
 return y
def label(x,y,s):
 txt(x,y,s,10,'Helvetica-Bold',bronze)
def box(x,y,s):
 c.setStrokeColor(HexColor(ink));c.rect(x,792-y-1,10,10);txt(x+15,y,s,10,'Helvetica-Bold')
label(34,40,'A E V O R     /     CHICAGO    •    1927')
label(369,40,'GM SHEET    /    SIX PLAYERS    /    01')
rule(49)
txt(34,81,'Last Shift at the Freight Well',29,'Times-Bold')
y=para(34,102,'“A ghost slams the gate. Mae is pinned under a loading frame. In the reflection on the floor, Tomas pounds on the other side of a door. A dead hand reaches for the porter. The only wage register is in the office. The dry stairs are behind you. You have two rounds before the water closes the route.”',544,12,14,'Times-Italic')
print(y)
rule(149)
label(34,166,'START HERE    /    ONE DIE WITH 20 SIDES, A PENCIL AND SIX COINS')
y=para(34,183,'Give each player a role from the list below and one coin, heads up. Each writes 3 Resolve on scrap paper. Ask what they want to do. Flip the coin to tails to act, help or intercept. One action each round. Allow new ideas. Explain any risk first. If a task is certain, skip the roll. If impossible, say what is missing.',544)
print(y)
def section(x,y,title,body):
 label(x,y,title)
 return para(x,y+16,body)+9
y=section(34,239,'ROLL ONLY WHEN UNCERTAIN','Roll once. Add 5 for your role’s work or 2 for another feasible task. Meet the target to succeed. Help or prior preparation lowers the target by 3 once. A helper must explain how and act before the roll.')
y=section(34,y,'IF SHORT, OFFER A CHOICE','On a die showing 15+, add a free roll if you wish. Repeat on any new 15+ while short. Stop or pay 1 Resolve to add a roll worth at least 10 (a 4 adds 10). A paid 15+ can start free rolls again. Pay at most twice per action. Stop at success. No refill.')
y=section(34,y,'1    GUARD    /    RESOLVE THE GRASP FIRST','Each round the Drowned grabs the porter. Before it rolls, the guard may act to intercept at 18 instead. Only the guard rolls. A miss lets the grasp land. If nobody intercepts, roll once for the Drowned, adding 2 against 18. A hit costs the porter unaided grip. They can still run. Mark it on their paper.')
y=section(34,y,'2    WITNESS    /    OPEN THE GATE','The Watchman died before the ramp was repaired. He thinks it will collapse. Show it bearing weight at 18 to convince him. The gate then stays open. A miss leaves it shut.')
print('left',y)
x=317
y=section(x,239,'3    TECHNICIAN    /    STOP THE DRIVE','A ghostly chain sweeps the motor platform. Cross at 18 to stop the drive. A miss pushes you back. The brass guide starts seated in the sill. Anyone looking sees it. If moved before shutdown, refit it with tools in one action.')
y=section(x,y,'4    RESEARCHER    /    REACH TOMAS','Trace the reflected door in chalk at 25. A miss leaves a broken line. With trace complete, drive stopped and guide seated, the passage holds. Anyone there with an action left can lead Tomas out without rolling. Warn first! Removing the guide with the drive off permanently seals the passage. Mark both Guide out and Link severed. Tomas cannot escape if still inside.')
y=section(x,y,'5    PORTER    /    FREE MAE','Once the gate opens, lift the frame at 18. A miss leaves Mae pinned. Without grip, another player must use an action on the second handle. That makes the lift possible. It grants no extra bonus.')
y=section(x,y,'6    RUNNER    /    CHOOSE','Take that handle or retrieve the register at 18. A miss leaves the book in the office. Ask who else could take the handle before committing.')
print('right',y)
txt(34,599,'After the grasp, take actions in any agreed order. A task can wait for someone else to act first.',10,'Helvetica-Bold')
rule(612)
label(34,629,'MARK CHANGES    /    START AT 2 WITH THE GUIDE SEATED')
for i,(a,b) in enumerate([('Gate open','Mae safe'),('Drive off','Tomas safe'),('Trace complete','Book safe'),('Guide out','Link severed')]):
 box(34+i*138,648,a);box(34+i*138,667,b)
rule(679)
y=para(34,696,'Water     2     /     3     /     4        After everyone acts or passes, circle the next number. At 3, warn that one round remains. Reset coins to heads. A retry needs a changed approach. At 4, the route closes. Keep every rescue. Ask what the survivors do before ending the scene.',544)
print(y)
label(34,754,'PLAYTEST    /    STANDALONE INTRODUCTION                                     NO DECK OR RULEBOOK REQUIRED')
c.save()
