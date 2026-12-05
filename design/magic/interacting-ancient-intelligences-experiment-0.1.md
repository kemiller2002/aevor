# Interacting ancient intelligences and scientific civilization experiment 0.1

Date: 2026-12-05. Status: executed exploratory synthetic experiment and proposed campaign worldbuilding; not new canon, finalized civilizations, human playtest or validated physics.

## Continuity and research question

Read current main ancient-foreknowledge-and-epoch-preparation.md, strategic-patience-and-rapid-execution-experiment-0.1.md, three-preparations-campaign-experiment-0.1.md and planar-reindexing-and-relational-interdependence.md. Ancient beings are patient but not inherently slow, can prepare and experiment over vast durations, and act rapidly when conditions allow. They do not cause the overall planar shift; no universal foreknowledge, fear, unlimited resources or predetermined future. Historical information may be repurposed; natural laws remain fixed while conditions change. Relational interdependence constrains intervention. The experiment explores knowledge transfer, independent verification and conflicts between preparations. It does not simulate million-year durations or establish a universal time scale.

## Fixture and protocol

Three agents with distinct local goals, corresponding loosely to Architect, Custodian and Naturalist placeholders. Four routes, two resource families. Each route has a shared viability property with probability .65; each agent-route has an independent local compatibility property with probability .70. Success requires both. A route has a .25 probability of a systematic measurement bias (standard modality reports reversed truth with .80 probability rather than correct truth). All worlds and observation random variates are identical across policies. Each agent receives six observations (four shared-property tests, one per route; two goal-specific site tests chosen by current score) and can prepare two routes and attempt up to two deployments over two rounds. Alternative modality used in last two shared-property observations by verification policies is stipulated to avoid the bias with equal observation allowance and .80 accuracy; not a proven costless capability. Local observations have .80 accuracy. Estimate properties using smoothed frequency (1+positive)/(2+observations); rank by product of general and local estimates. This is a deliberately simple heuristic, not a calibrated posterior under correlated errors. Shared policies pool only general observations, while coordinated action additionally discloses goal-specific scores and commitments. Independent policies preserve local samples; no strategic lying.

Each successful deployment consumes one unit of total and family capacity, and occupies a unique route. Family capacities randomly 1 or 2, total capacity 2 or 3 (3 with probability .70). Custodian route 0 conflicts with Naturalist routes 0 or 1; this is a fixture-specific mechanism, not a universal planar law. Independent deployments process in a common randomized priority order; rejected/failed attempts consume an attempt but no persistent capacity. Coordinated policy knows these constraints and selects feasible assignments maximizing sum of heuristic scores each deployment round, without lookahead. Common doctrine policy deliberately ranks the same two routes for all agents by shared general scores and ignores local suitability in preparation selection; because unique route occupancy is required it cannot achieve three simultaneous goals by construction. This is a diagnostic extreme, not proof of any actual culture's failure. Omniscient oracle enumerates all physically feasible assignments with unrestricted candidate access and perfect knowledge; upper bound, not fair equal-information competitor.

## Results

10,000 common worlds, deterministic seed 20261205. Mean objectives per world (0–3), all/none as fractions, conflicts/attempts/failed as mean counts, oracle mean and fraction physically allowing all three, regret = oracle minus achieved objectives. A rejected conflict is not necessarily an actual destructive event. Failed = compatible allocation but physically unsuccessful deployment.
```json
{
  "main": {
    "private": {
      "n": 10000,
      "mean": 1.6048,
      "all": 0.0495,
      "none": 0.0373,
      "conflicts": 1.6861,
      "attempts": 4.7778,
      "failed": 1.4869,
      "oracle": 1.9888,
      "oracleAll": 0.2032,
      "regret": 0.384
    },
    "broadcast": {
      "n": 10000,
      "mean": 1.5533,
      "all": 0.0373,
      "none": 0.0467,
      "conflicts": 1.9071,
      "attempts": 4.8475,
      "failed": 1.3871,
      "oracle": 1.9888,
      "oracleAll": 0.2032,
      "regret": 0.4355
    },
    "crossCheck": {
      "n": 10000,
      "mean": 1.6743,
      "all": 0.0539,
      "none": 0.0265,
      "conflicts": 1.9841,
      "attempts": 4.7252,
      "failed": 1.0668,
      "oracle": 1.9888,
      "oracleAll": 0.2032,
      "regret": 0.3145
    },
    "coordinated": {
      "n": 10000,
      "mean": 1.6844,
      "all": 0.0747,
      "none": 0.037,
      "conflicts": 0,
      "attempts": 2.6179,
      "failed": 0.9335,
      "oracle": 1.9888,
      "oracleAll": 0.2032,
      "regret": 0.3044
    },
    "convergence": {
      "n": 10000,
      "mean": 1.3702,
      "all": 0,
      "none": 0.0641,
      "conflicts": 2.2068,
      "attempts": 5.2059,
      "failed": 1.6289,
      "oracle": 1.9888,
      "oracleAll": 0.2032,
      "regret": 0.6186
    },
    "privateVerified": {
      "n": 10000,
      "mean": 1.6694,
      "all": 0.0564,
      "none": 0.0274,
      "conflicts": 1.7395,
      "attempts": 4.6969,
      "failed": 1.288,
      "oracle": 1.9888,
      "oracleAll": 0.2032,
      "regret": 0.3194
    },
    "broadcastCoordinated": {
      "n": 10000,
      "mean": 1.546,
      "all": 0.0524,
      "none": 0.0634,
      "conflicts": 0,
      "attempts": 2.6867,
      "failed": 1.1407,
      "oracle": 1.9888,
      "oracleAll": 0.2032,
      "regret": 0.4428
    }
  },
  "biased": {
    "broadcast": {
      "n": 6789,
      "mean": 1.4643,
      "all": 0.025,
      "none": 0.0585,
      "conflicts": 1.8456,
      "attempts": 4.9439,
      "failed": 1.634,
      "oracle": 1.9829,
      "oracleAll": 0.2002,
      "regret": 0.5186
    },
    "crossCheck": {
      "n": 6789,
      "mean": 1.6425,
      "all": 0.0495,
      "none": 0.0287,
      "conflicts": 1.9591,
      "attempts": 4.7637,
      "failed": 1.1622,
      "oracle": 1.9829,
      "oracleAll": 0.2002,
      "regret": 0.3404
    },
    "coordinated": {
      "n": 6789,
      "mean": 1.6453,
      "all": 0.0673,
      "none": 0.0418,
      "conflicts": 0,
      "attempts": 2.6615,
      "failed": 1.0162,
      "oracle": 1.9829,
      "oracleAll": 0.2002,
      "regret": 0.3376
    }
  },
  "clean": {
    "broadcast": {
      "n": 3211,
      "mean": 1.7415,
      "all": 0.0632,
      "none": 0.0218,
      "conflicts": 2.0371,
      "attempts": 4.6437,
      "failed": 0.8652,
      "oracle": 2.0012,
      "oracleAll": 0.2096,
      "regret": 0.2597
    },
    "crossCheck": {
      "n": 3211,
      "mean": 1.7415,
      "all": 0.0632,
      "none": 0.0218,
      "conflicts": 2.0371,
      "attempts": 4.6437,
      "failed": 0.8652,
      "oracle": 2.0012,
      "oracleAll": 0.2096,
      "regret": 0.2597
    },
    "coordinated": {
      "n": 3211,
      "mean": 1.7671,
      "all": 0.0903,
      "none": 0.0268,
      "conflicts": 0,
      "attempts": 2.5257,
      "failed": 0.7586,
      "oracle": 2.0012,
      "oracleAll": 0.2096,
      "regret": 0.2342
    }
  }
}
```

## Findings and limitations

Pooling unverified information performs worse than private research in this fixture (1.5533 vs 1.6048). Pooled verified research improves to 1.6743, while private verified research is nearly equivalent at 1.6694. In worlds without systematic bias, broadcast and cross-check are identical by construction; with bias, verification materially improves the result. Sharing and coordination solve different problems: coordination removes rejected allocation conflicts by design, reduces attempts from 4.7252 to 2.6179 with verification, and raises three-goal completion from 5.39% to 7.47%, but barely improves mean objectives and increases zero-goal worlds from 2.65% to 3.70%. Greedy coordination without verification actually reduces mean versus broadcast. Thus coordination is not universally beneficial, and the objectives' distribution matters. All three goals are physically feasible in only 20.32% of generated worlds even for the oracle. No guarantee of mutually satisfactory solutions. Common doctrine cannot realize three because its identical top-two selection excludes a third distinct route. This is a deliberately constrained model, not a general empirical conclusion about science, institutions or cooperation. No statistical inference to Aevor; no actual externalities, incentives, secrecy costs, trust updating, resistance, source loss, dynamic revisions, negotiation, information pricing, temporal loops or long time horizons simulated. Strategies share observation and preparation allowances, not equal costs for verification/coordinating or equal actual deployment expenditure. Next experiments must explicitly address these omissions.

## Reproduction

```js
function experiment(){
let seed=20261205;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
const N=10000,A=3,R=4;
const worlds=Array.from({length:N},()=>{let g=Array.from({length:R},()=>rnd()<.65),bias=Array.from({length:R},()=>rnd()<.25),local=Array.from({length:A},()=>Array.from({length:R},()=>rnd()<.7)),cap=[1+Math.floor(rnd()*2),1+Math.floor(rnd()*2)],total=2+(rnd()<.7?1:0),order=[0,1,2];for(let i=2;i>0;i--){let j=Math.floor(rnd()*(i+1));[order[i],order[j]]=[order[j],order[i]]}return{g,bias,local,cap,total,order,u:Array.from({length:A},()=>Array.from({length:6},rnd))}});
const policies={private:{share:false},broadcast:{share:true},crossCheck:{share:true,verify:true},coordinated:{share:true,verify:true,coord:true},convergence:{share:true,doctrine:true},privateVerified:{share:false,verify:true},broadcastCoordinated:{share:true,coord:true}};
function run(w,p){
 const general=[[],[],[]],site=[[],[],[]];
 const mean=(rows,r)=>{let x=rows.filter(z=>z.r===r);return (1+x.filter(z=>z.y).length)/(2+x.length)};
 const common=a=>p.share?general.flat():general[a];
 const score=(a,r)=>mean(common(a),r)*mean(site[a],r);
 for(let t=0;t<4;t++)for(let a=0;a<A;a++){
   let r=(a+t)%R, independent=p.verify&&t>=2;
   let truth=w.g[r], expected=!independent&&w.bias[r]?!truth:truth;
   let y=w.u[a][t]<.8?expected:!expected;
   general[a].push({r,y});
 }
 for(let t=4;t<6;t++)for(let a=0;a<A;a++){
   let tested=new Set(site[a].map(z=>z.r));
   let r=[0,1,2,3].filter(r=>!tested.has(r)).sort((i,j)=>score(a,j)-score(a,i)||i-j)[0];
   let y=w.u[a][t]<.8?w.local[a][r]:!w.local[a][r];site[a].push({r,y});
 }
 const selected=Array.from({length:A},(_,a)=>[0,1,2,3].sort((i,j)=>p.doctrine?mean(common(a),j)-mean(common(a),i)||i-j:score(a,j)-score(a,i)||i-j).slice(0,2));
 let done=[-1,-1,-1],attempted=[new Set(),new Set(),new Set()],conflicts=0,failed=0,attempts=0;
 function valid(assign){let routes=assign.filter(r=>r>=0);return routes.length<=w.total&&new Set(routes).size===routes.length&&[0,1].every(f=>routes.filter(r=>(r>>1)===f).length<=w.cap[f])&&!(assign[1]===0&&(assign[2]===0||assign[2]===1))}
 for(let round=0;round<2;round++){
  let opts=selected.map((rs,a)=>done[a]>=0?[-1]:[-1,...rs.filter(r=>!attempted[a].has(r))]);let proposal=[-1,-1,-1];
  if(p.coord){let best=-1;for(let x of opts[0])for(let y of opts[1])for(let z of opts[2]){let v=[x,y,z],combined=done.map((d,a)=>d>=0?d:v[a]);if(!valid(combined))continue;let value=v.reduce((s,r,a)=>s+(r>=0?score(a,r):0),0);if(value>best+1e-10){best=value;proposal=v}}}
  else proposal=opts.map(rs=>rs[1]??-1);
  for(let a of w.order){let r=proposal[a];if(r<0||done[a]>=0)continue;attempted[a].add(r);attempts++;let combined=done.slice();combined[a]=r;if(!valid(combined)){conflicts++;continue}
   if(!w.g[r]||!w.local[a][r]){failed++;continue}done[a]=r;
  }
 }
 let k=done.filter(r=>r>=0).length;
 let oracle=0;for(let x=-1;x<R;x++)for(let y=-1;y<R;y++)for(let z=-1;z<R;z++){let v=[x,y,z];if(valid(v)&&v.every((r,a)=>r<0||w.g[r]&&w.local[a][r]))oracle=Math.max(oracle,v.filter(r=>r>=0).length)}
 return {k,oracle,conflicts,attempts,failed};
}
function agg(p,ws=worlds){let sums={mean:0,all:0,none:0,conflicts:0,attempts:0,failed:0,oracle:0,oracleAll:0,regret:0};for(let w of ws){let r=run(w,p);sums.mean+=r.k;sums.all+=+(r.k===3);sums.none+=+(r.k===0);sums.conflicts+=r.conflicts;sums.attempts+=r.attempts;sums.failed+=r.failed;sums.oracle+=r.oracle;sums.oracleAll+=+(r.oracle===3);sums.regret+=r.oracle-r.k}return {n:ws.length,...Object.fromEntries(Object.entries(sums).map(([k,v])=>[k,+(v/ws.length).toFixed(4)]))}}
return {main:Object.fromEntries(Object.entries(policies).map(([k,p])=>[k,agg(p)])),biased:Object.fromEntries(["broadcast","crossCheck","coordinated"].map(k=>[k,agg(policies[k],worlds.filter(w=>w.bias.some(Boolean)))])),clean:Object.fromEntries(["broadcast","crossCheck","coordinated"].map(k=>[k,agg(policies[k],worlds.filter(w=>!w.bias.some(Boolean)))]))};
}
console.log(JSON.stringify(experiment(),null,2));
```

## Proposed worldbuilding and campaign implications

An ancient intellectual civilization can exist as a distributed network of exchanges without a shared government, species, language, morality or temporal frame. Candidate fields: planar topology, conditional time and causal engineering, existence engineering, historical archaeology, cosmological ecology, information preservation, consciousness and natural-law mathematics. These labels are human descriptions, not canonical institutions. Scientific collaboration could include exchange of conditional procedures, independently preserved evidence, access rights, translation, verification, independent replications, experimental sites and resource commitments. Knowledge can be accurate but incomplete, local, practically obsolete, or misleading after reindexing; reading a report is distinct from mastering a method. Practicing magic can draw attention, and shared widespread use can increase resistance under established mechanisms. Repeated experiments may change their experimental conditions; this was not modeled above. Shared knowledge does not guarantee identical interpretation or capability.

Candidate relationships: independent investigators, long-lived research partnerships, competing schools, custodians of evidence, custodians of access, research intermediaries, temporary alliances and deliberate withholding. Do not assume all Great Old Ones belong to one civilization. Disagreement may persist for immense spans because necessary conditions have not appeared; a decisive observation can rapidly alter behavior. A human contribution can be valuable because it provides independent measurement or an unfamiliar local perspective, not because humanity is chosen. A previously reliable technique can become ineffective without underlying laws changing. Some collaborators may disagree about ethics or objectives rather than facts. Secrecy can protect experiments or preserve resource availability, but can also duplicate work and block verification; no universal optimum. Agreements should be condition- or event-indexed where appropriate rather than governed by a single universal clock. Great Old Ones may be ruthless, compassionate, indifferent or otherwise motivated; cooperation is not moral equivalence.

Campaign fixture: a research exchange reaches Chicago through three incompatible intermediaries. One entity asks for replication of an apparently trivial experiment, another asks that the same technique not be disseminated, a third needs access to an unusual site. Each has a reasonable objective and incomplete evidence. Players can independently verify a result, expose a shared bias, negotiate conditional access, refuse participation, or discover an alternative. No mandatory solution, no secret omniscient plan, no automatic victory by agreement. A successful replication can still have real consequences, including attention and potential resistance; preserve ordinary human agency and independent human history.

## Next experiment

Endogenous scientific discovery and selective disclosure: vary cost of independent verification, reliability of translation, source survival, shared resistance/saturation, local vs transferable knowledge, unequal objectives and incentives, reputation and reciprocity, strategic withholding, cooperation and competition. Include incompatible goals where scientific agreement does not resolve political conflict; run sensitivity checks rather than tuning to favor cooperation. Then develop distinct candidate ancient intellectual traditions and relationships, not a compulsory centralized ancient society. Separate cosmological phase-transition experiment remains open.
