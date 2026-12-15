// Analytical fixture only; not production rules. Node >=18.
const defs=[{"id":"A","name":"Resonant cold cabinet","source":"P10→P02 verified local adapter","market":0,"props":[0,1],"research":3,"train":2,"build":5,"op":1,"prob":0.37,"price":3},{"id":"B","name":"Mechanically driven cold cabinet","source":"P02 with separately demonstrated ordinary drive","market":0,"props":[0],"research":2,"train":2,"build":4,"op":2,"prob":0.48,"price":3},{"id":"C","name":"Independent cold cabinet","source":"Hypothetical new thermal interface, not deduced from catalogue","market":0,"props":[2],"research":4,"train":3,"build":6,"op":1,"prob":0.24,"price":3},{"id":"D","name":"Remote visual consultation","source":"P07→conscious viewer→P05","market":1,"props":[3],"research":3,"train":2,"build":4,"op":1,"prob":0.4,"price":3},{"id":"E","name":"Geometry restoration workshop","source":"P03 with demonstrated workpiece/frame scope","market":2,"props":[4],"research":2,"train":2,"build":4,"op":1,"prob":0.5,"price":3},{"id":"F","name":"Ordinary cold cabinet","source":"Hypothetical ordinary technology benchmark; no magical property","market":0,"props":[],"research":2,"train":2,"build":5,"op":2,"prob":0.55,"price":3}];
const roles=[{"name":"Halden Institute","cash":12,"grant":3,"apt":1.2,"weights":[4,3,5,4,3,1],"researchBias":2,"capacity":5},{"name":"Meridian Works","cash":20,"grant":2,"apt":1,"weights":[5,5,4,2,4,4],"researchBias":0,"capacity":8},{"name":"Ashwell Syndicate","cash":17,"grant":2,"apt":0.8,"weights":[4,3,3,5,3,3],"researchBias":0,"capacity":7},{"name":"Independent Company","cash":10,"grant":2,"apt":1,"weights":[2,2,3,5,4,1],"researchBias":0.3,"capacity":4}];
function run(seed,c,regime){
 let z=Math.imul(seed,2654435761)>>>0;
 const rand=()=>{z=(Math.imul(z,1664525)+1013904223)>>>0;return z/4294967296;};
 const feasible=defs.map(d=>d.id!=="C"||rand()<c.altChance);
 // draw for every role, every design, every interval irrespective of decisions.
 const u=Array.from({length:36},()=>roles.map(()=>defs.map(()=>rand())));
 const a=roles.map(r=>({cash:r.cash,grant:0,revenue:0,spent:0,known:defs.map(()=>false),trained:defs.map(()=>false),units:defs.map(()=>0),discovery:0,copied:0,trainCount:0,researchAttempts:0,trainAttempts:0,builds:0,services:0,operatingFailures:0,activity:0}));
 let r=Array(5).fill(0),totalService=0,unfilled=0,marketService=[0,0,0],byDesign=defs.map(()=>0),failed=0,blocked=0,first=defs.map(()=>null),independentRepeats=0,trace=[],checks=0,spread=null,knowledgeAtFirstSaturation=null,peakInstalled=0,peakR=0,endedUnavailable=0;
 for(let t=0;t<36;t++){
  const pre=r.map(x=>x*(1-c.recovery)),activity=Array(5).fill(0);
  const totalUnits=defs.map((d,i)=>a.reduce((s,x)=>s+x.units[i],0)), demand=[c.demand,5,5],used=[0,0,0],actions=[],discoveries=[];
  const deposit=(i,amount)=>{for(const p of defs[i].props)activity[p]+=amount;};
  for(let j=0;j<a.length;j++){a[j].cash+=roles[j].grant;a[j].grant+=roles[j].grant;}
  function pay(x,n){if(x.cash<n)throw Error("negative budget");x.cash-=n;x.spent+=n;}
  for(let j=0;j<a.length;j++){
   const x=a[j],role=roles[j],opts=[];
   for(let i=0;i<defs.length;i++){
    const d=defs[i],p=role.weights[i],stress=Math.max(0,...d.props.map(k=>pre[k])),competition=defs.reduce((sum,b,k)=>sum+(b.market===d.market?totalUnits[k]:0),0);
    // public installed counts and property diagnostic are available by assumption; hidden feasibility is not.
    if(!x.known[i]&&x.cash>=d.research)opts.push({i,kind:"research",cost:d.research,score:p+role.researchBias-.12*d.research-.09*x.researchAttempts/(1+t)+(i===2&&t>9?.8:0)});
    if(x.known[i]&&!x.trained[i]&&x.cash>=d.train&&stress<=1.4)opts.push({i,kind:"train",cost:d.train,score:p+1.8-.45*stress});
    if(x.trained[i]&&x.cash>=d.build+d.op&&x.units.reduce((s,v)=>s+v,0)<role.capacity&&competition<demand[d.market]+2&&stress<1.15)opts.push({i,kind:"build",cost:d.build,score:p+2.3-.55*competition-.55*x.units[i]-1.8*stress});
   }
   opts.sort((x,y)=>y.score-x.score||x.i-y.i);
   const o=opts[0];if(!o||o.score<1){actions.push({j,kind:"wait"});continue;}
   const i=o.i,d=defs[i];pay(x,o.cost);actions.push({j,kind:o.kind,i});
   if(o.kind==="research"){
    x.researchAttempts++;
    if(feasible[i]&&u[t][j][i]<.75){deposit(i,.45);x.activity+=d.props.length?.45:0;}
    if(feasible[i]&&u[t][j][i]<Math.min(.95,d.prob*role.apt*c.researchEase)){x.known[i]=true;x.discovery++;discoveries.push([j,i]);if(first[i]===null)first[i]=t+1;else independentRepeats++;}
   }else if(o.kind==="train"){x.trainAttempts++;deposit(i,.65);x.activity+=d.props.length?.65:0;if(Math.max(0,...d.props.map(k=>pre[k]))<=1.15){x.trained[i]=true;x.trainCount++;}}
   else {x.units[i]++;x.builds++;}
  }
  // Communicate instructions after decisions. Publishing never trains another operator.
  for(const [j,i] of discoveries)for(let k=0;k<a.length;k++){
   const permitted=regime==="open"||(regime==="club"&&Math.floor(j/2)===Math.floor(k/2));
   if(permitted&&!a[k].known[i]){a[k].known[i]=true;a[k].copied++;}
  }
  const candidates=[];
  for(let j=0;j<a.length;j++)for(let i=0;i<defs.length;i++)for(let k=0;k<a[j].units[i];k++)candidates.push({j,i,k});
  // Rotate service priority; no auction or prices inferred. Prefer lower stress then rotating organization within equal stress.
  candidates.sort((x,y)=>Math.max(0,...defs[x.i].props.map(k=>pre[k]))-Math.max(0,...defs[y.i].props.map(k=>pre[k]))||((x.j+t)%4)-((y.j+t)%4)||x.i-y.i||x.k-y.k);
  for(const {j,i} of candidates){
   const d=defs[i],x=a[j],stress=Math.max(0,...d.props.map(k=>pre[k]));
   if(used[d.market]>=demand[d.market]||x.cash<d.op)continue;
   if(stress>1.35){blocked++;continue;}
   pay(x,d.op);deposit(i,1);x.activity+=d.props.length?1:0;
   if(stress>1){failed++;x.operatingFailures++;continue;}
   used[d.market]++;x.cash+=d.price;x.revenue+=d.price;x.services++;totalService++;marketService[d.market]++;byDesign[i]++;
  }
  // External users affect the shared thermal property, not anyone's competence.
  activity[0]+=c.external;
  const delta=activity.map((v,i)=>c.rate*v/(1+pre[i]));
  r=pre.map((v,i)=>v+delta[i]);
  if(c.overlap){r[2]+=c.overlap*delta[0];r[0]+=c.overlap*delta[2];}
  peakR=Math.max(peakR,...r);
  if(knowledgeAtFirstSaturation===null&&r.some(v=>v>1))knowledgeAtFirstSaturation=a.reduce((s,x)=>s+x.known.filter(Boolean).length,0);
  const installs=a.reduce((s,x)=>s+x.units.reduce((q,v)=>q+v,0),0);peakInstalled=Math.max(peakInstalled,installs);
  unfilled+=demand.reduce((s,v,i)=>s+v-used[i],0);
  if(spread===null&&a.filter(x=>x.known.some(Boolean)).length===4)spread=t+1;
  if(a.some((x,j)=>x.cash<0||x.cash!==roles[j].cash+x.grant+x.revenue-x.spent||x.trained.some((v,i)=>v&&!x.known[i])||x.units.some((v,i)=>v>0&&(!x.trained[i]||!feasible[i]))||x.units.reduce((s,v)=>s+v,0)>roles[j].capacity)||used.some((v,i)=>v>demand[i])||r.some(v=>!Number.isFinite(v)||v<0)||!feasible[2]&&a.some(x=>x.known[2]))throw Error("invariant "+seed+" "+t);
  checks++;
  trace.push({t:t+1,actions,used,r:r.map(v=>+v.toFixed(3)),cash:a.map(x=>x.cash),known:a.map(x=>x.known.map(Number)),trained:a.map(x=>x.trained.map(Number)),units:a.map(x=>x.units.slice())});
 }
 endedUnavailable=a.reduce((s,x)=>s+x.units.reduce((q,v,i)=>q+(Math.max(0,...defs[i].props.map(k=>r[k]))>1?v:0),0),0);
 return {feasibleC:feasible[2],totalService,unfilled,marketService,byDesign,failed,blocked,first,independentRepeats,knowledge:a.reduce((s,x)=>s+x.known.filter(Boolean).length,0),trained:a.reduce((s,x)=>s+x.trained.filter(Boolean).length,0),copied:a.reduce((s,x)=>s+x.copied,0),discovery:a.reduce((s,x)=>s+x.discovery,0),distinct:first.filter(x=>x!==null).length,spread,knowledgeAtFirstSaturation,peakInstalled,peakR,endedUnavailable,assets:a.map(x=>({cash:x.cash,spent:x.spent,revenue:x.revenue,services:x.services,units:x.units,known:x.known,trained:x.trained,discovery:x.discovery,copied:x.copied,activity:x.activity})),checks,trace};
}
const configs=[{"name":"baseline","recovery":0.2,"rate":0.13,"overlap":0,"external":0,"demand":10,"altChance":0.5,"researchEase":1},{"name":"slow recovery","recovery":0.05,"rate":0.13,"overlap":0,"external":0,"demand":10,"altChance":0.5,"researchEase":1},{"name":"no resistance deposition","recovery":0.2,"rate":0,"overlap":0,"external":0,"demand":10,"altChance":0.5,"researchEase":1},{"name":"external industrial use","recovery":0.2,"rate":0.13,"overlap":0,"external":2,"demand":10,"altChance":0.5,"researchEase":1},{"name":"alternatives share property","recovery":0.2,"rate":0.13,"overlap":0.7,"external":0,"demand":10,"altChance":0.5,"researchEase":1},{"name":"no independent alternative","recovery":0.2,"rate":0.13,"overlap":0,"external":0,"demand":10,"altChance":0,"researchEase":1},{"name":"independent alternative exists","recovery":0.2,"rate":0.13,"overlap":0,"external":0,"demand":10,"altChance":1,"researchEase":1},{"name":"higher discovery friction","recovery":0.2,"rate":0.13,"overlap":0,"external":0,"demand":10,"altChance":0.5,"researchEase":0.55},{"name":"high demand","recovery":0.2,"rate":0.13,"overlap":0,"external":0,"demand":18,"altChance":0.5,"researchEase":1},{"name":"combined stress","recovery":0.05,"rate":0.13,"overlap":0.7,"external":2,"demand":18,"altChance":0.5,"researchEase":0.55}],regimes=["private","club","open"],N=250;
(rows,key)=>+(rows.reduce((s,x)=>s+x[key],0)/rows.length).toFixed(3)
function summarize(rows){
 return {...Object.fromEntries(["totalService","unfilled","failed","blocked","independentRepeats","knowledge","trained","copied","discovery","distinct","peakInstalled","peakR","endedUnavailable"].map(k=>[k,sum(rows,k)])),byDesign:defs.map((_,i)=>+(rows.reduce((s,x)=>s+x.byDesign[i],0)/rows.length).toFixed(3)),marketService:[0,1,2].map(i=>+(rows.reduce((s,x)=>s+x.marketService[i],0)/rows.length).toFixed(3)),actorCash:roles.map((_,i)=>+(rows.reduce((s,x)=>s+x.assets[i].cash,0)/rows.length).toFixed(3)),actorService:roles.map((_,i)=>+(rows.reduce((s,x)=>s+x.assets[i].services,0)/rows.length).toFixed(3)),allInformed:rows.filter(x=>x.spread!==null).length,feasibleC:rows.filter(x=>x.feasibleC).length,saturated:rows.filter(x=>x.knowledgeAtFirstSaturation!==null).length};
}
const reports=configs.map(c=>({config:c.name,policies:Object.fromEntries(regimes.map(p=>{const runs=Array.from({length:N},(_,i)=>run(i+1,c,p));return [p,summarize(runs)]}))}));
const sample=configs.filter(x=>["baseline","combined stress"].includes(x.name)).flatMap(c=>regimes.map(p=>({config:c.name,regime:p,...run(1,c,p)})));
const checks=[];const check=(name,ok)=>{if(!ok)throw Error(name);checks.push(name);};
check("Private instructions never copied",reports.every(x=>x.policies.private.copied===0));
check("No-resistance control never saturates",regimes.every(p=>reports.find(x=>x.config==="no resistance deposition").policies[p].saturated===0));
check("Infeasible alternate never delivers",regimes.every(p=>reports.find(x=>x.config==="no independent alternative").policies[p].byDesign[2]===0));
check("Matched feasibility counts across regimes",reports.every(x=>regimes.every(p=>x.policies[p].feasibleC===x.policies.private.feasibleC)));
check("All private taught counts at most known",reports.every(x=>regimes.every(p=>x.policies[p].trained<=x.policies[p].knowledge)));
console.log(JSON.stringify({reports,sample,checks},null,2));
