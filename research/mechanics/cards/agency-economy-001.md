# Agency economy 001
Executed 5,000 four-character adventures per configuration, 12 configurations, 12 exchanges, 4 actions each (2.88 million actions). Abstract proxy, not full encounter simulation: no opposition actions, injuries, narrative effects or actual catalog eligibility. Each exchange random domain, 60% shared eligibility, 50% advantage conditional on eligibility, reward probability 25% or 75% conditional on eligibility and first successful action (proxy for optional meaningful action, not actual choice). Rating 4 own domain, 2 otherwise, target 11. Start one card, hand cap 3, two Resolve per adventure. Six-card abstract decks refill after depletion, not actual discard-only reshuffle (held copies can duplicate); overflow discarded. Greedy use advantage before roll, reroll on failure, Resolve on near failure. Reroll uses normal dice even when shared advantage applies; this is a modeling choice requiring sensitivity test. Seed reset per configuration, but draw/shuffle consumption diverges, so not matched histories. Results per adventure, not percentages unless divided by 48 actions. No human or independent review.

```javascript
function run(policy,deck,reward,seed=1927,N=5000){let s=seed;function rnd(){s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}const die=()=>1+Math.floor(rnd()*6);let m={actions:0,success:0,draw:0,overflow:0,played:0,resolve:0,combo:0,dead:0,reward:0,empty:0};for(let k=0;k<N;k++){let hands=Array.from({length:4},()=>[]),res=[2,2,2,2],piles=Array.from({length:4},()=>[]);function draw(i){if(!piles[i].length){piles[i]=deck==='general'?['reroll','reroll','adv','adv','special','special']:deck==='specialist'?['special','special','special','special','reroll','adv']:['reroll','reroll','reroll','reroll','adv','adv'];for(let j=5;j>0;j--){let a=Math.floor(rnd()*(j+1));[piles[i][j],piles[i][a]]=[piles[i][a],piles[i][j]]}}let c=piles[i].pop();m.draw++;if(hands[i].length<3)hands[i].push(c);else m.overflow++}for(let i=0;i<4;i++)draw(i);for(let e=0;e<12;e++){let domain=Math.floor(rnd()*4),eligible=rnd()<0.6,shared=rnd()<0.5,rewardRoll=rnd(),order=[e%4,(e+1)%4,(e+2)%4,(e+3)%4],rewarded=false;for(let i of order){let own=domain===i, rating=own?4:2,target=11, h=hands[i],x=die(),y=die(),z=die(),u=die(),v=die();let adv=eligible&&shared&&i===order[0],used=false;m.actions++;if(!h.length)m.empty++;if(h.length&&h.every(c=>c==='special'&&!own))m.dead++;let j=h.findIndex(c=>c==='special'&&own);if(j<0)j=h.indexOf('adv');if(!adv&&j>=0){h.splice(j,1);adv=true;used=true;m.played++}let total=(adv?x+y+z-Math.min(x,y,z):x+y)+rating;if(total<target&&!used&&h.includes('reroll')){h.splice(h.indexOf('reroll'),1);total=u+v+rating;used=true;m.played++}if(total<target&&total+2>=target&&res[i]>0&&(policy==='combine'||!used)){res[i]--;total+=2;m.resolve++;if(used)m.combo++}if(total>=target){m.success++;if(!rewarded&&eligible&&rewardRoll<reward){rewarded=true;m.reward++;draw(i)}}}}}return Object.fromEntries(Object.entries(m).map(([k,v])=>[k,v/N]))}
```

```json
[
  {
    "policy": "combine",
    "deck": "general",
    "reward": 1.756,
    "actions": 48,
    "success": 26.7114,
    "draw": 5.756,
    "overflow": 0,
    "played": 5.3634,
    "resolve": 7.4414,
    "combo": 1.068,
    "dead": 5.1604,
    "empty": 36.151
  },
  {
    "policy": "combine",
    "deck": "general",
    "reward": 5.2668,
    "actions": 48,
    "success": 27.5046,
    "draw": 9.2668,
    "overflow": 0.0028,
    "played": 8.198,
    "resolve": 7.3872,
    "combo": 1.4576,
    "dead": 6.9856,
    "empty": 30.8334
  },
  {
    "policy": "combine",
    "deck": "specialist",
    "reward": 1.7538,
    "actions": 48,
    "success": 26.5524,
    "draw": 5.7538,
    "overflow": 0.0004,
    "played": 5.1344,
    "resolve": 7.4616,
    "combo": 0.7816,
    "dead": 10.4616,
    "empty": 31.5854
  },
  {
    "policy": "combine",
    "deck": "specialist",
    "reward": 5.2124,
    "actions": 48,
    "success": 27.0902,
    "draw": 9.2124,
    "overflow": 0.0118,
    "played": 7.4782,
    "resolve": 7.4004,
    "combo": 1.0124,
    "dead": 14.1558,
    "empty": 25.1694
  },
  {
    "policy": "combine",
    "deck": "reroll-heavy",
    "reward": 1.7566,
    "actions": 48,
    "success": 26.8942,
    "draw": 5.7566,
    "overflow": 0,
    "played": 5.5506,
    "resolve": 7.421,
    "combo": 1.3782,
    "dead": 0,
    "empty": 40.1788
  },
  {
    "policy": "combine",
    "deck": "reroll-heavy",
    "reward": 5.2096,
    "actions": 48,
    "success": 27.7704,
    "draw": 9.2096,
    "overflow": 0.0022,
    "played": 8.5592,
    "resolve": 7.3676,
    "combo": 1.8704,
    "dead": 0,
    "empty": 35.9706
  },
  {
    "policy": "exclusive",
    "deck": "general",
    "reward": 1.7596,
    "actions": 48,
    "success": 26.5082,
    "draw": 5.7596,
    "overflow": 0,
    "played": 5.3634,
    "resolve": 7.2348,
    "combo": 0,
    "dead": 5.1632,
    "empty": 36.1426
  },
  {
    "policy": "exclusive",
    "deck": "general",
    "reward": 5.2716,
    "actions": 48,
    "success": 27.0892,
    "draw": 9.2716,
    "overflow": 0.0012,
    "played": 8.1768,
    "resolve": 7.0286,
    "combo": 0,
    "dead": 7.0568,
    "empty": 30.7726
  },
  {
    "policy": "exclusive",
    "deck": "specialist",
    "reward": 1.7554,
    "actions": 48,
    "success": 26.407,
    "draw": 5.7554,
    "overflow": 0.0002,
    "played": 5.134,
    "resolve": 7.3158,
    "combo": 0,
    "dead": 10.4414,
    "empty": 31.604
  },
  {
    "policy": "exclusive",
    "deck": "specialist",
    "reward": 5.1606,
    "actions": 48,
    "success": 26.758,
    "draw": 9.1606,
    "overflow": 0.0152,
    "played": 7.3944,
    "resolve": 7.156,
    "combo": 0,
    "dead": 14.039,
    "empty": 25.3648
  },
  {
    "policy": "exclusive",
    "deck": "reroll-heavy",
    "reward": 1.7646,
    "actions": 48,
    "success": 26.6088,
    "draw": 5.7646,
    "overflow": 0,
    "played": 5.5558,
    "resolve": 7.1348,
    "combo": 0,
    "dead": 0,
    "empty": 40.17
  },
  {
    "policy": "exclusive",
    "deck": "reroll-heavy",
    "reward": 5.2662,
    "actions": 48,
    "success": 27.2162,
    "draw": 9.2662,
    "overflow": 0.0014,
    "played": 8.6184,
    "resolve": 6.796,
    "combo": 0,
    "dead": 0,
    "empty": 35.8638
  }
]
```
