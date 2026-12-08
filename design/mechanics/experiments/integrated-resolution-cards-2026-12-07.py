import random
from collections import defaultdict
N=100000
rng=random.Random(1927)
stats=defaultdict(lambda:[0]*5)
for _ in range(N):
    a=[rng.randrange(1,21) for _ in range(16)]; b=[rng.randrange(1,21) for _ in range(16)]
    for mod,d in [(5,12),(5,18),(5,23),(5,25),(5,35),(8,22),(5,22)]:
        for policy in ['stop','full','full+paid','full+quality']:
            total=mod+a[0]; i=1; last=a[0]; paid=0
            while last>=15 and (policy!='stop' or total<d):
                last=a[i]; i+=1; total+=last
            goal=d+5 if policy=='full+quality' else d
            if policy in ('full+paid','full+quality') and total<goal:
                paid=1; last=b[0]; total+=max(10,last); j=1
                while last>=15:
                    last=b[j]; j+=1; total+=last
            else:j=0
            s=stats[mod,d,policy]; s[0]+=total>=d;s[1]+=total>=d+5;s[2]+=total>=d+10;s[3]+=paid;s[4]+=i+j
for k,s in stats.items():print(k,*[round(x/N,5) for x in s])
# World card encounter label and reward tags from integrated-01.
world=[('detect',('Discover','Deceive')),('exploit',('Exploit','Support')),('threat',('Recover','Discover')),('social',('Support','Pressure')),('maintain',('Protect','Manipulate')),('investigate',('Discover','Exploit')),('debt',('Pressure','Support')),('prepare',('Recover','Discover')),('coordinate',('Maneuver','Support')),('resist',('Protect','Pressure')),('protect',('Protect','Support')),('mistake',('Deceive','Exploit')),('interference',('Discover','Manipulate')),('environment',('Maneuver','Discover')),('alternative',('Discover','Maneuver')),('avoid',('Deceive','Recover')),('interrupt',('Pressure','Maneuver')),('gamble',('Exploit','Manipulate')),('assist',('Support','Protect')),('vulnerability',('Assault','Exploit')),('information',('Discover','Pressure')),('unusual',('Discover','Manipulate')),('reposition',('Maneuver','Assault')),('disengage',('Recover','Maneuver'))]
fixtures=[('investigate','Discover',18),('assist','Support',18),('protect','Protect',23),('reposition','Maneuver',23),('vulnerability','Exploit',25),('threat','Recover',25),('social','Pressure',18),('interrupt','Maneuver',23),('information','Discover',18),('resist','Protect',25),('coordinate','Support',23),('disengage','Recover',18)]
# Agency: only IDs 0 (Against the Odds), 2 (Make It Count), 4 (One Last Effort) implemented.
def deckrun(seed,policy):
    rnd=random.Random(seed); sh=random.Random(seed^0x1234567); w=list(range(24)); a=list(range(36));rnd.shuffle(w);rnd.shuffle(a); h=[[],[],[],[]]; ad=[];wd=[];pool=[3]*4
    def draw():
        if not a and ad: a.extend(ad);ad.clear();sh.shuffle(a)
        return a.pop() if a else None
    for hand in h:
        for _ in range(2):hand.append(draw())
    successes=paid=played=reward=overflow=0
    for e in range(12):
        wi=w.pop(); effect,tags=world[wi]
        for p in range(4):
            kind,tag,d=fixtures[(e+p*3)%12]; total=5; r=rnd.randrange(1,21); tape=[rnd.randrange(1,21) for _ in range(15)]; paidt=[rnd.randrange(1,21) for _ in range(16)]
            bonus=3 if effect==kind else 0
            hand=h[p]; used=False; total+=bonus
            def use(k):
                hand.remove(k);ad.append(k)
            if policy=='cards' and kind=='vulnerability' and 2 in hand: total+=7;use(2);used=True;played+=1
            total+=r;i=0
            while r>=15:r=tape[i];i+=1;total+=r
            if policy=='cards' and not used and 0 in hand and 0<d-total<=5:total+=5;use(0);used=True;played+=1
            if total<d and pool[p]:
                pool[p]-=1;paid+=1;r=paidt[0];total+=max(10,r);i=1
                while r>=15:r=paidt[i];i+=1;total+=r
                if policy=='cards' and not used and 4 in hand and 0<d-total<=3:total+=3;use(4);used=True;played+=1
            successes+=total>=d
            if total>=d and tag in tags:
                k=draw()
                if k is not None:
                    reward+=1;hand.append(k)
                    if len(hand)>3:
                        overflow+=1
                        j=next((j for j in range(len(hand)-1,-1,-1) if hand[j] not in (0,2,4)),len(hand)-1);ad.append(hand.pop(j))
            assert len(a)+len(ad)+sum(map(len,h))==36
            assert len(hand)<=3
        wd.append(wi);assert len(w)+len(wd)==24
    return successes,paid,played,reward,overflow,sum(pool)
for policy in ('world_only','cards'):
    ss=[0]*6
    for i in range(10000):
        z=deckrun(1927+i,policy)
        ss=[x+y for x,y in zip(ss,z)]
    print(policy,[round(x/10000,4) for x in ss])
