// Aevor analytical test only. Node >=18, no dependencies.
function simulate(c,policy){
 const s={cold:6,sink:2,q:8,r10:0,r2:0,command:false,history:[6],transferred:0,heatAdded:0,heatRejected:0,inputAccepted:0,inputSpent:0,commandSwitches:0,serviceSwitches:0,serviceLast:false,good:0,hot:0,coldOver:0,sinkHot:0,actualDrive:0,actualThermal:0,failedThermal:0,resistanceBlocks:0,resourceBlocks:0,trace:[]};
 for(let t=1;t<=60;t++){
  const oldCommand=s.command;
  const input=Math.min(c.supply,8-s.q); s.q+=input;s.inputAccepted+=input;
  s.cold+=c.load;s.heatAdded+=c.load;
  const rejected=Math.min(s.sink,c.reject);s.sink-=rejected;s.heatRejected+=rejected;
  const pre10=s.r10*(1-c.recovery),pre2=s.r2*(1-c.recovery);
  // delay 0 means the current post-load reading; delay 2 reads two previous control sampling instants.
  s.history.push(s.cold);
  const measured=s.history[Math.max(0,s.history.length-1-c.delay)];
  if(policy==="always")s.command=true;
  else if(policy==="threshold")s.command=measured>=6;
  else {if(measured>=7)s.command=true;else if(measured<=4)s.command=false;}
  // independent safety switch is current sink reading, not delayed temperature; automatic restart is a deliberate controller design.
  const safetyInhibit=policy==="guarded"&&s.sink>=7;
  const requested=s.command&&!safetyInhibit;
  if(s.command!==oldCommand)s.commandSwitches++;
  const verified=c.interface==="verified";
  let drive=false,thermal=false,amount=0,d10=0,d2=0;
  if(requested&&verified){
   if(pre10>1)s.resistanceBlocks++;
   else if(s.q<2)s.resourceBlocks++;
   else {s.q-=2;s.inputSpent+=2;drive=true;s.actualDrive++;d10=.18/(1+pre10);}
   if(drive){
    // Demonstrated drive can couple even when the thermal property is too resistant or the sink has no acceptance.
    s.actualThermal++;d2=.18/(1+pre2);
    if(pre2>1){s.failedThermal++;s.resistanceBlocks++;}
    else {amount=Math.min(3,s.cold,Math.max(0,12-s.sink));
     if(amount>0){s.cold-=amount;s.sink+=amount;s.transferred+=amount;thermal=true;}else{s.failedThermal++;}
    }
   }
  }
  const bg=.18*c.background/(1+pre2);
  s.r10=pre10+d10+c.overlap*(d2+bg);s.r2=pre2+d2+bg+c.overlap*d10;
  if(thermal!==s.serviceLast)s.serviceSwitches++;
  s.serviceLast=thermal;
  s.good+=+(s.cold>=4&&s.cold<=8);s.hot+=+(s.cold>8);s.coldOver+=+(s.cold<4);s.sinkHot+=+(s.sink>8);
  if(s.cold<0||s.sink<0||s.sink>12||s.q<0||s.q>8||Math.abs(s.cold+s.sink-(8+s.heatAdded-s.heatRejected))>1e-9||Math.abs(s.q-(8+s.inputAccepted-s.inputSpent))>1e-9||thermal&&!drive||drive&&!verified||s.r2<0||s.r10<0||s.actualThermal!==s.actualDrive||s.failedThermal>s.actualThermal)throw Error("invariant "+t);
  s.trace.push({t,cold:s.cold,sink:s.sink,q:s.q,r10:+s.r10.toFixed(5),r2:+s.r2.toFixed(5),measured,command:s.command,safetyInhibit,drive,thermal,amount});
 }
 const {trace,history,...metrics}=s;
 return {metrics,trace};
}
const base={"supply":3,"reject":3,"load":1,"recovery":0.2,"overlap":0,"background":0,"delay":0,"interface":"verified"},policies=["always","threshold","hysteresis","guarded"],variants=[["ample supply",{}],["delayed measurement",{"delay":2}],["poor sink",{"reject":1,"load":2}],["limited gradient",{"supply":1}],["slow recovery and shared resistance",{"recovery":0.05,"overlap":0.6,"background":0.8}],["unverified coupling",{"interface":"unknown"}],["incompatible coupling",{"interface":"incompatible"}]];
const grid=[];for(const supply of [1,3])for(const reject of [1,3])for(const load of [1,2])for(const recovery of [.05,.2])for(const overlap of [0,.6])for(const background of [0,.8])for(const delay of [0,2])grid.push({...base,supply,reject,load,recovery,overlap,background,delay});
const all=grid.map(c=>({c,policies:Object.fromEntries(policies.map(p=>[p,simulate(c,p).metrics]))}));
function summarize(rows){return Object.fromEntries(policies.map(p=>{const rs=rows.map(x=>x.policies[p]);const mean=k=>+(rs.reduce((a,x)=>a+x[k],0)/rs.length).toFixed(2);return [p,{good:mean("good"),hot:mean("hot"),coldOver:mean("coldOver"),sinkHot:mean("sinkHot"),commandSwitches:mean("commandSwitches"),serviceSwitches:mean("serviceSwitches"),inputSpent:mean("inputSpent"),actualThermal:mean("actualThermal"),transferred:mean("transferred"),failedThermal:mean("failedThermal"),resistanceBlocks:mean("resistanceBlocks"),resourceBlocks:mean("resourceBlocks")}]}));}
const named=variants.map(([name,o])=>({name,c:{...base,...o},policies:Object.fromEntries(policies.map(p=>[p,simulate({...base,...o},p)]))}));
const tests=[];const check=(name,pass)=>{if(!pass)throw Error(name);tests.push(name)};const get=(n,p)=>named.find(x=>x.name===n).policies[p].metrics;
for(const n of ["unverified coupling","incompatible coupling"])for(const p of policies)check(n+" "+p+" no drive or heat transfer",get(n,p).actualDrive===0&&get(n,p).transferred===0&&get(n,p).inputSpent===0);
check("ample always-on overcools more than threshold",get("ample supply","always").coldOver>get("ample supply","threshold").coldOver);
check("ample hysteresis has fewer command changes than threshold",get("ample supply","hysteresis").commandSwitches<get("ample supply","threshold").commandSwitches);
check("guarded low sink has fewer excessive sink intervals than hysteresis",get("poor sink","guarded").sinkHot<get("poor sink","hysteresis").sinkHot);
check("limited gradient causes resource blocking with always-on control",get("limited gradient","always").resourceBlocks>0);
check("slow recovery and shared load causes resistance blocking",get("slow recovery and shared resistance","always").resistanceBlocks>0);
check("every interval counted once across temperature bands",all.every(x=>policies.every(p=>{const m=x.policies[p];return m.good+m.hot+m.coldOver===60;})));
const interfaceCases=[{"id":"I01","output":"P10 vibration","input":"P02 drive","compat":"verified","expected":"works","reason":"Local calibrated adapter explicitly stipulated."},{"id":"I02","output":"P10 vibration","input":"P07 precise tone","compat":"unknown","expected":"precommit","reason":"Frequency alone does not establish full expression equivalence."},{"id":"I03","output":"P07 optical output","input":"P08 material traversal","compat":"incompatible","expected":"blocked","reason":"Light is not a traversable matter interface in selected fixtures."},{"id":"I04","output":"P04 trace cue","input":"P08 current alignment requirement","compat":"incompatible","expected":"blocked","reason":"Historical disturbance is not present access."},{"id":"I05","output":"P07 visual scene via conscious viewer","input":"P05 selected visual impression","compat":"verified","expected":"works","reason":"Specific viewer and cooperative paired recipient; not raw optical signal feeding consciousness."},{"id":"I06","output":"P07 raw optical signal","input":"P05 conscious source","compat":"incompatible","expected":"blocked","reason":"Raw optical output does not replace conscious source."},{"id":"I07","output":"P03 repaired geometry","input":"P08 historically compatible pair","compat":"incompatible","expected":"blocked","reason":"Shape repair does not create pairing."},{"id":"I08","output":"P03 repaired frame","input":"P08 frame condition","compat":"unknown","expected":"precommit","reason":"Test dimensional and functional compatibility; repair alone not certification."},{"id":"I09","output":"P02 receiver warmth","input":"P09 adequate biological inputs","compat":"incompatible","expected":"blocked","reason":"Heat alone does not supply living tissue or biological inputs."},{"id":"I10","output":"P01 extinguished candle","input":"P02 temperature transfer","compat":"incompatible","expected":"blocked","reason":"Extinguishing does not implement heat transfer."},{"id":"I11","output":"P06 arrangement on P07 light link","input":"P07 interruption","compat":"verified","expected":"works","reason":"Specific compatible severance separately demonstrated in this hypothetical station."},{"id":"I12","output":"P06 arrangement on P07 light link","input":"P08 separate passage","compat":"incompatible","expected":"blocked","reason":"No demonstrated causal dependence on selected link."},{"id":"I13","output":"P10 vibration","input":"P03 matching frame history","compat":"incompatible","expected":"blocked","reason":"Vibration does not supply historical relationship."},{"id":"I14","output":"P02 transferred heat","input":"P10 usable gradient","compat":"unknown","expected":"precommit","reason":"A possible heat-derived source requires actual conversion and measured demand; no self-powering conclusion."}];
function gate(x){return x==="verified"?"works":x==="incompatible"?"blocked":"precommit";}
for(const x of interfaceCases)check(x.id+" typed interface outcome",gate(x.compat)===x.expected);
const sequences=[{"id":"S01","initial":{"light":true,"passage":true,"impression":false,"knowledge":false,"severed":false},"actions":["relay","severLight","removeSeverance"],"expected":{"light":true,"passage":true,"impression":false,"knowledge":true,"severed":false}},{"id":"S02","initial":{"light":true,"passage":false,"impression":false,"knowledge":false,"severed":false},"actions":["relay","severLight"],"expected":{"light":false,"passage":false,"impression":false,"knowledge":true,"severed":true}},{"id":"S03","initial":{"pair":false,"frameDamaged":true,"missingMass":true,"passage":false},"actions":["repairFrame","open"],"expected":{"pair":false,"frameDamaged":false,"missingMass":true,"passage":false}},{"id":"S04","initial":{"pair":true,"frameDamaged":false,"missingMass":false,"passage":false,"crossed":false},"actions":["open","cross","loseAlignment"],"expected":{"passage":false,"crossed":true}},{"id":"S05","initial":{"candle":true,"heat":5,"minorWound":true,"seriousInjury":true,"support":true},"actions":["flame","renew","stopRenewal"],"expected":{"candle":false,"heat":5,"minorWound":false,"seriousInjury":true,"support":false}},{"id":"S06","initial":{"trace":true,"alignment":false,"traceCue":false,"passage":false,"pair":true,"frameDamaged":false},"actions":["inspect","open"],"expected":{"traceCue":true,"passage":false}}];
function transitions(test){
 const s={...test.initial},trace=[];
 for(const a of test.actions){
  switch(a){
  case "relay":if(s.light){s.impression=true;s.knowledge=true;}break;
  case "severLight":s.light=false;s.impression=false;s.severed=true;break;
  case "removeSeverance":s.light=true;s.severed=false;break;
  case "repairFrame":s.frameDamaged=false;break;
  case "open":s.passage=s.pair&&!s.frameDamaged&&s.alignment!==false;break;
  case "cross":if(s.passage)s.crossed=true;break;
  case "loseAlignment":s.passage=false;s.alignment=false;break;
  case "flame":s.candle=false;break;
  case "renew":if(s.support)s.minorWound=false;break;
  case "stopRenewal":s.support=false;break;
  case "inspect":s.traceCue=s.trace;break;
  default:throw Error(a);
  }
  trace.push({action:a,state:{...s}});
 }
 return {id:test.id,trace,final:s};
}
const sequenceResults=sequences.map(x=>{const v=transitions(x);for(const [k,val] of Object.entries(x.expected))check(x.id+" "+k,v.final[k]===val);return v;});
console.log(JSON.stringify({grid:all,means:summarize(all),named,interfaceCases,sequenceResults,checks:tests},null,2));
