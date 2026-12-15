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
  const safetyInhibit=policy==="guarded"&&s.sink>=7 || (policy==="strictSink"||policy==="bounded")&&s.sink+3>8 || policy==="bounded"&&s.cold-3<4;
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
const base={supply:3,reject:3,load:1,recovery:.2,overlap:0,background:0,delay:0,interface:"verified"};
const policies=["guarded","strictSink","bounded"];
const grid=[];for(const supply of [1,3])for(const reject of [1,3])for(const load of [1,2])for(const recovery of [.05,.2])for(const overlap of [0,.6])for(const background of [0,.8])for(const delay of [0,2])grid.push({...base,supply,reject,load,recovery,overlap,background,delay});
const cases=grid.map(c=>({c,policies:Object.fromEntries(policies.map(p=>[p,simulate(c,p).metrics]))}));
const stats=Object.fromEntries(policies.map(p=>{const r=cases.map(x=>x.policies[p]);return [p,{mean:Object.fromEntries(["good","hot","coldOver","sinkHot","inputSpent","serviceSwitches"].map(k=>[k,+(r.reduce((a,v)=>a+v[k],0)/r.length).toFixed(2)])),fullBand:r.filter(x=>x.good===60).length,sinkOvershootCases:r.filter(x=>x.sinkHot>0).length,coldOvershootCases:r.filter(x=>x.coldOver>0).length}]}));
const named=[["ample",{}],["delayed",{delay:2}],["poor sink",{reject:1,load:2}],["shared resistance",{recovery:.05,overlap:.6,background:.8}]].map(([name,o])=>({name,policies:Object.fromEntries(policies.map(p=>[p,simulate({...base,...o},p)]))}));
const assertions=[["Strict sink guard prevents sink overshoot throughout the grid",cases.every(x=>x.policies.strictSink.sinkHot===0)],["Bounded control prevents excessive cooling throughout the grid",cases.every(x=>x.policies.bounded.coldOver===0)],["Bounded control also prevents sink overshoot",cases.every(x=>x.policies.bounded.sinkHot===0)],["Bounded control still cannot always maintain desired compartment conditions",cases.some(x=>x.policies.bounded.good<60)],["Ample bounded control stays in band",named[0].policies.bounded.metrics.good===60]];
for(const [n,v] of assertions)if(!v)throw Error(n);
console.log(JSON.stringify({stats,named,cases,assertions}));