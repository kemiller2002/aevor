const {out,N,configs}=require('./results.json')
const assert=require('node:assert/strict')
const rows=['model,seat,earlyPct,latePct,lateUnpaidSuccessPct,meanUpgrades,p10,p50,p90,spent,bank,lowStreakPct,leads,forcedSwitches,teamCombatPct,teamCleanPct,cleanDeltaPP,paired95HalfWidthPP']
for(const [n,{team:t,seats:a,pairedComplete:d}] of Object.entries(out)){
 assert(Math.abs(a.reduce((s,x)=>s+x.leads[0],0)-50)<.00001)
 for(const [i,x] of a.entries()){
 assert(Math.abs(3+x.earned[0]-x.paid[0]-x.bought[0]-x.bank[0])<.00001)
 if(n==='static')assert.equal(x.rank[0],0)
 if(n==='healthy')assert.equal(x.block[0],0)
 if(n==='flat')assert.equal(x.early[0],out.untreated.seats[i].early[0])
 if(n==='handoff')assert(x.leads[1]>=8&&x.leads[3]<=9)
 rows.push([n,x.label,...[x.early[0]*10,x.late[0]*10,x.free[0]*10,...x.rank,x.paid[0],x.bank[0],x.drought*100,x.leads[0],x.block[0],t.combat[0]*4,t.complete[0]*4,...d.map(v=>v*4)].map(z=>z.toFixed(2))].join(','))
 }
}
require('node:fs').writeFileSync('summary.csv',rows.join('\n')+'\n')
