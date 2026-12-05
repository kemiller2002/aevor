# Magical discovery and hidden mechanisms experiment 0.1
Date: 2026-12-05. Executed seeded policy comparison, not a human playtest, autonomous researchers or canonical magical law. Prior records verified on main: research-and-experimentation-prototype-0.1.md; gm-evidence-and-hypothesis-toolkit-0.1.md; phenomenon-generation-prototype-0.1.md; equivalent-magical-procedures-and-manufacturing-experiment-0.1.md.

## Question
Given a known working recipe, can researchers identify which conditions are necessary, discover substitutions, preserve practical competence and avoid unsupported certainty? A researcher need not understand a mechanism to use the known recipe. Compare seven fixed research policies at equal budget of 12 abstract investigation units; this is not player currency or a mandatory research track.

## Design
Seven independently manipulable fictional conditions: acoustic, living, material, provenance, alignment, receiverTiming, ceremonialCloth. Initial all-present recipe works for every candidate. Ten candidate Boolean mechanisms (OR of conjunctions), three additional mechanisms outside the researchers' candidate catalog. Hidden truth drawn uniformly within selected catalog per seed. Tests remove specified conditions; removal of acoustic input means the actual hypothesized acoustic condition is absent, not merely a different waveform source. Tests are labeled scenarios, not real experiments. All mechanisms deterministic conditional on actual state. Noise is flipped observation, not random magical failure. All tests available in baseline; restricted case grants specialists only certain categories and team all categories. Equal budget but not equal staff labor or expertise. Scientist/team choose maximal expected binary observation entropy reduction per cost under current posterior. Other policies use fixed discipline-first orders and deterministic test order (adventurer random tie); not representative of human abilities, do not interpret as stereotypes. Occult scholar/historian differ in priority only. Same noise model known to all, uniform initial prior; after observed result update weights by likelihood. No candidate expansion, out-of-model truth intentionally exposes model misspecification. All policies choose most confident candidate at end even if unresolved; confidence >= .9 flagged but not a game threshold. Simplified recipe is the observed successful trial with most removed conditions, evaluated against hidden truth (only validated within fixture; no independent replication). Baseline recipe is safe by stipulation. All 128 conditions exhaustively evaluated for predictive accuracy; 24 random conditions separately scored, may overlap training. Not independent held-out researcher-authored experiments. No additional causal dependencies, time-sensitive world state, component wear, resource donor accounting or dynamic theory generation. No actual human playtest, pacing measured, historical factual claims or DCs.
## Executed results
5 environments × 1200 seeds × 7 policies = 42,000 researcher evaluations. 1200 matched latent seeds reused across environments, not 42,000 independent worlds. Each evaluation asserted nonnegative budget, unique test IDs and normalized posterior. Metrics proportions except actions and cost. exact = named true mechanism, confidence = posterior >= .9, confidentWrong = confident incorrect mechanism (includes outside-catalog truth), prediction = accuracy across 24 sampled condition vectors, allPrediction = accuracy over all 128, simplified = at least one removed condition with observed positive result, safeSimplification = such recipe actually works, badRecipe = chosen simplified recipe fails under truth, outside = truth outside catalog. No simulation output proves real-world research efficiency. 
```json
[
  {
    "name": "baseline",
    "roles": {
      "Practitioner": {
        "exact": 0.7542,
        "confidence": 0.4742,
        "confidentWrong": 0.0167,
        "prediction": 0.9497,
        "allPrediction": 0.9489,
        "simplified": 1,
        "safeSimplification": 0.9733,
        "badRecipe": 0.0267,
        "actions": 8,
        "cost": 11,
        "outside": 0
      },
      "Scientist": {
        "exact": 0.985,
        "confidence": 0.9742,
        "confidentWrong": 0.005,
        "prediction": 0.9968,
        "allPrediction": 0.9965,
        "simplified": 0.9983,
        "safeSimplification": 0.9683,
        "badRecipe": 0.03,
        "actions": 7,
        "cost": 11.1242,
        "outside": 0
      },
      "Engineer": {
        "exact": 0.8475,
        "confidence": 0.7283,
        "confidentWrong": 0.0092,
        "prediction": 0.9737,
        "allPrediction": 0.9736,
        "simplified": 1,
        "safeSimplification": 0.9717,
        "badRecipe": 0.0283,
        "actions": 8,
        "cost": 12,
        "outside": 0
      },
      "Historian": {
        "exact": 0.7325,
        "confidence": 0.4667,
        "confidentWrong": 0.0283,
        "prediction": 0.9247,
        "allPrediction": 0.9229,
        "simplified": 1,
        "safeSimplification": 0.96,
        "badRecipe": 0.04,
        "actions": 7,
        "cost": 12,
        "outside": 0
      },
      "Occult scholar": {
        "exact": 0.7575,
        "confidence": 0.5458,
        "confidentWrong": 0.0092,
        "prediction": 0.9502,
        "allPrediction": 0.9502,
        "simplified": 1,
        "safeSimplification": 0.9542,
        "badRecipe": 0.0458,
        "actions": 8,
        "cost": 12,
        "outside": 0
      },
      "Adventurer": {
        "exact": 0.7017,
        "confidence": 0.4025,
        "confidentWrong": 0.0292,
        "prediction": 0.9378,
        "allPrediction": 0.9361,
        "simplified": 0.945,
        "safeSimplification": 0.9,
        "badRecipe": 0.045,
        "actions": 6.3258,
        "cost": 12,
        "outside": 0
      },
      "Collaborative team": {
        "exact": 0.985,
        "confidence": 0.9742,
        "confidentWrong": 0.005,
        "prediction": 0.9968,
        "allPrediction": 0.9965,
        "simplified": 0.9983,
        "safeSimplification": 0.9683,
        "badRecipe": 0.03,
        "actions": 7,
        "cost": 11.1242,
        "outside": 0
      }
    }
  },
  {
    "name": "noisy evidence",
    "roles": {
      "Practitioner": {
        "exact": 0.4767,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.8679,
        "allPrediction": 0.8661,
        "simplified": 0.9983,
        "safeSimplification": 0.8133,
        "badRecipe": 0.185,
        "actions": 8,
        "cost": 11,
        "outside": 0
      },
      "Scientist": {
        "exact": 0.6775,
        "confidence": 0.2267,
        "confidentWrong": 0.01,
        "prediction": 0.9212,
        "allPrediction": 0.9174,
        "simplified": 0.9933,
        "safeSimplification": 0.8258,
        "badRecipe": 0.1675,
        "actions": 7,
        "cost": 11.1908,
        "outside": 0
      },
      "Engineer": {
        "exact": 0.5492,
        "confidence": 0.0258,
        "confidentWrong": 0.0042,
        "prediction": 0.8911,
        "allPrediction": 0.8892,
        "simplified": 1,
        "safeSimplification": 0.7908,
        "badRecipe": 0.2092,
        "actions": 8,
        "cost": 12,
        "outside": 0
      },
      "Historian": {
        "exact": 0.4583,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.8546,
        "allPrediction": 0.8548,
        "simplified": 0.9925,
        "safeSimplification": 0.7675,
        "badRecipe": 0.225,
        "actions": 7,
        "cost": 12,
        "outside": 0
      },
      "Occult scholar": {
        "exact": 0.5033,
        "confidence": 0.0567,
        "confidentWrong": 0.0075,
        "prediction": 0.8762,
        "allPrediction": 0.8762,
        "simplified": 1,
        "safeSimplification": 0.7567,
        "badRecipe": 0.2433,
        "actions": 8,
        "cost": 12,
        "outside": 0
      },
      "Adventurer": {
        "exact": 0.465,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.8674,
        "allPrediction": 0.8632,
        "simplified": 0.9708,
        "safeSimplification": 0.7558,
        "badRecipe": 0.215,
        "actions": 6.3258,
        "cost": 12,
        "outside": 0
      },
      "Collaborative team": {
        "exact": 0.6775,
        "confidence": 0.2267,
        "confidentWrong": 0.01,
        "prediction": 0.9212,
        "allPrediction": 0.9174,
        "simplified": 0.9933,
        "safeSimplification": 0.8258,
        "badRecipe": 0.1675,
        "actions": 7,
        "cost": 11.1908,
        "outside": 0
      }
    }
  },
  {
    "name": "limited access",
    "roles": {
      "Practitioner": {
        "exact": 0.7542,
        "confidence": 0.4742,
        "confidentWrong": 0.0167,
        "prediction": 0.9497,
        "allPrediction": 0.9489,
        "simplified": 1,
        "safeSimplification": 0.9733,
        "badRecipe": 0.0267,
        "actions": 8,
        "cost": 11,
        "outside": 0
      },
      "Scientist": {
        "exact": 0.8767,
        "confidence": 0.7558,
        "confidentWrong": 0.0042,
        "prediction": 0.9804,
        "allPrediction": 0.981,
        "simplified": 0.9975,
        "safeSimplification": 0.9808,
        "badRecipe": 0.0167,
        "actions": 7,
        "cost": 11.0933,
        "outside": 0
      },
      "Engineer": {
        "exact": 0.8467,
        "confidence": 0.7283,
        "confidentWrong": 0.0092,
        "prediction": 0.9735,
        "allPrediction": 0.9734,
        "simplified": 0.9992,
        "safeSimplification": 0.9708,
        "badRecipe": 0.0283,
        "actions": 7,
        "cost": 11,
        "outside": 0
      },
      "Historian": {
        "exact": 0.7325,
        "confidence": 0.4667,
        "confidentWrong": 0.0283,
        "prediction": 0.9247,
        "allPrediction": 0.9229,
        "simplified": 1,
        "safeSimplification": 0.96,
        "badRecipe": 0.04,
        "actions": 7,
        "cost": 12,
        "outside": 0
      },
      "Occult scholar": {
        "exact": 0.7575,
        "confidence": 0.5458,
        "confidentWrong": 0.0092,
        "prediction": 0.9502,
        "allPrediction": 0.9502,
        "simplified": 1,
        "safeSimplification": 0.9542,
        "badRecipe": 0.0458,
        "actions": 7,
        "cost": 11,
        "outside": 0
      },
      "Adventurer": {
        "exact": 0.6275,
        "confidence": 0.3258,
        "confidentWrong": 0.0267,
        "prediction": 0.9199,
        "allPrediction": 0.9186,
        "simplified": 0.9442,
        "safeSimplification": 0.8992,
        "badRecipe": 0.045,
        "actions": 6,
        "cost": 11.6742,
        "outside": 0
      },
      "Collaborative team": {
        "exact": 0.985,
        "confidence": 0.9742,
        "confidentWrong": 0.005,
        "prediction": 0.9968,
        "allPrediction": 0.9965,
        "simplified": 0.9983,
        "safeSimplification": 0.9683,
        "badRecipe": 0.03,
        "actions": 7,
        "cost": 11.1242,
        "outside": 0
      }
    }
  },
  {
    "name": "incomplete theory",
    "roles": {
      "Practitioner": {
        "exact": 0.5675,
        "confidence": 0.4342,
        "confidentWrong": 0.0892,
        "prediction": 0.8928,
        "allPrediction": 0.8946,
        "simplified": 1,
        "safeSimplification": 0.97,
        "badRecipe": 0.03,
        "actions": 8,
        "cost": 11,
        "outside": 0.2483
      },
      "Scientist": {
        "exact": 0.74,
        "confidence": 0.82,
        "confidentWrong": 0.0917,
        "prediction": 0.929,
        "allPrediction": 0.93,
        "simplified": 0.9983,
        "safeSimplification": 0.97,
        "badRecipe": 0.0283,
        "actions": 7,
        "cost": 11.0942,
        "outside": 0.2483
      },
      "Engineer": {
        "exact": 0.6333,
        "confidence": 0.695,
        "confidentWrong": 0.1583,
        "prediction": 0.921,
        "allPrediction": 0.9212,
        "simplified": 1,
        "safeSimplification": 0.9608,
        "badRecipe": 0.0392,
        "actions": 8,
        "cost": 12,
        "outside": 0.2483
      },
      "Historian": {
        "exact": 0.5483,
        "confidence": 0.4217,
        "confidentWrong": 0.0992,
        "prediction": 0.8733,
        "allPrediction": 0.8743,
        "simplified": 1,
        "safeSimplification": 0.9717,
        "badRecipe": 0.0283,
        "actions": 7,
        "cost": 12,
        "outside": 0.2483
      },
      "Occult scholar": {
        "exact": 0.5675,
        "confidence": 0.4942,
        "confidentWrong": 0.0917,
        "prediction": 0.8925,
        "allPrediction": 0.8948,
        "simplified": 1,
        "safeSimplification": 0.9658,
        "badRecipe": 0.0342,
        "actions": 8,
        "cost": 12,
        "outside": 0.2483
      },
      "Adventurer": {
        "exact": 0.5242,
        "confidence": 0.3683,
        "confidentWrong": 0.085,
        "prediction": 0.8838,
        "allPrediction": 0.8839,
        "simplified": 0.9625,
        "safeSimplification": 0.9258,
        "badRecipe": 0.0367,
        "actions": 6.3258,
        "cost": 12,
        "outside": 0.2483
      },
      "Collaborative team": {
        "exact": 0.74,
        "confidence": 0.82,
        "confidentWrong": 0.0917,
        "prediction": 0.929,
        "allPrediction": 0.93,
        "simplified": 0.9983,
        "safeSimplification": 0.97,
        "badRecipe": 0.0283,
        "actions": 7,
        "cost": 11.0942,
        "outside": 0.2483
      }
    }
  },
  {
    "name": "combined stress",
    "roles": {
      "Practitioner": {
        "exact": 0.3542,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.8284,
        "allPrediction": 0.8274,
        "simplified": 0.9992,
        "safeSimplification": 0.8083,
        "badRecipe": 0.1908,
        "actions": 8,
        "cost": 11,
        "outside": 0.2483
      },
      "Scientist": {
        "exact": 0.4458,
        "confidence": 0.105,
        "confidentWrong": 0.0233,
        "prediction": 0.86,
        "allPrediction": 0.8603,
        "simplified": 0.9933,
        "safeSimplification": 0.8167,
        "badRecipe": 0.1767,
        "actions": 7,
        "cost": 11.1308,
        "outside": 0.2483
      },
      "Engineer": {
        "exact": 0.4125,
        "confidence": 0.0275,
        "confidentWrong": 0.0075,
        "prediction": 0.853,
        "allPrediction": 0.8517,
        "simplified": 0.9925,
        "safeSimplification": 0.755,
        "badRecipe": 0.2375,
        "actions": 7,
        "cost": 11,
        "outside": 0.2483
      },
      "Historian": {
        "exact": 0.3442,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.8213,
        "allPrediction": 0.8227,
        "simplified": 0.9933,
        "safeSimplification": 0.8117,
        "badRecipe": 0.1817,
        "actions": 7,
        "cost": 12,
        "outside": 0.2483
      },
      "Occult scholar": {
        "exact": 0.3725,
        "confidence": 0.0442,
        "confidentWrong": 0.0117,
        "prediction": 0.8361,
        "allPrediction": 0.8356,
        "simplified": 0.9967,
        "safeSimplification": 0.7858,
        "badRecipe": 0.2108,
        "actions": 7,
        "cost": 11,
        "outside": 0.2483
      },
      "Adventurer": {
        "exact": 0.3267,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.8247,
        "allPrediction": 0.8216,
        "simplified": 0.9742,
        "safeSimplification": 0.79,
        "badRecipe": 0.1842,
        "actions": 6,
        "cost": 11.6742,
        "outside": 0.2483
      },
      "Collaborative team": {
        "exact": 0.5058,
        "confidence": 0.1808,
        "confidentWrong": 0.0217,
        "prediction": 0.8739,
        "allPrediction": 0.8693,
        "simplified": 0.9942,
        "safeSimplification": 0.8242,
        "badRecipe": 0.17,
        "actions": 7,
        "cost": 11.18,
        "outside": 0.2483
      }
    }
  }
]
```

## Practical proposal
Maintain player evidence separately from GM facts. Offer several actionable experiments appropriate to character expertise, not a mandatory checklist. A known recipe remains usable while the explanation is unresolved. Record actual observed outcomes even when analysis fails. Distinguish evidence of practical substitution from a complete explanation; use control tests and independent confirmation if stakes justify. A theory that predicts existing observations may still be wrong; identify what it cannot explain, permit a new hypothesis rather than force selection from a fixed list. Do not give numerical posterior probabilities at the table by default. Use existing core resolution for genuine uncertainty in accessing, performing, observing or interpreting a test, not for determining whether established conditions cause effects. Never silently change truth to match player guess. No required research XP or fixed count of successful tests. Collaborative access can help, but same-access team and scientist use identical selection policy here; do not claim superior teamwork when results are identical. A human playtest should vary access, skill help, time pressure, goals, independent authors and novel player-generated experiments.

## Reproduce
```javascript
const features=["acoustic","living","material","provenance","alignment","receiverTiming","ceremonialCloth"],all=127,ruleDefs=[["A",[[0,2]]],["B",[[0,1]]],["C",[[0,3,4]]],["D",[[2,4]]],["E",[[0,5]]],["F",[[1,3]]],["G",[[0,2],[3,4]]],["H",[[2,5]]],["I",[[0,2,4]]],["J",[[3,5]]]],outside=[["X",[[0,6]]],["Y",[[1,2,5]]],["Z",[[0,3],[1,4]]]],testDefs=[["remove cloth",[6],1,"tradition"],["remove acoustic input",[0],1,"lab"],["replace living performer",[1],1,"lab"],["substitute material",[2],1,"lab"],["replace original with duplicate",[3],2,"history"],["move apparatus",[4],2,"field"],["alter receiver timing",[5],2,"engineering"],["remove sound and living input",[0,1],2,"engineering"],["replace material and provenance",[2,3],2,"history"],["move and change timing",[4,5],3,"field"],["remove sound and cloth",[0,6],2,"tradition"],["replace living and original",[1,3],2,"history"],["change material and timing",[2,5],2,"engineering"],["remove cloth and move",[4,6],2,"field"],["remove sound and material",[0,2],2,"lab"],["change living and alignment",[1,4],2,"field"],["replace original and timing",[3,5],2,"engineering"],["baseline repeat",[],1,"tradition"]],roles=["Practitioner","Scientist","Engineer","Historian","Occult scholar","Adventurer","Collaborative team"],order={"Practitioner":["tradition","lab","history","engineering","field"],"Engineer":["engineering","lab","field","history","tradition"],"Historian":["history","tradition","field","lab","engineering"],"Occult scholar":["history","lab","engineering","tradition","field"],"Adventurer":["field","tradition","engineering","lab","history"]};
const mask=xs=>xs.reduce((a,i)=>a|(1<<i),0);
const predict=(rule,m)=>rule[1].some(xs=>(m&mask(xs))===mask(xs));
const tests=testDefs.map(([name,remove,cost,group],id)=>({id,name,mask:all^mask(remove),cost,group,removed:remove.length}));
function simulate(seed,c){
 let st=Math.imul(seed,2654435761)>>>0;const rand=()=>{st=(Math.imul(st,1664525)+1013904223)>>>0;return st/4294967296};
 const truthDraw=rand(),pick=rand(),truth=truthDraw<c.outside?outside[Math.floor(pick*outside.length)]:ruleDefs[Math.floor(pick*ruleDefs.length)];
 const obs=tests.map(()=>rand()),tie=tests.map(()=>rand()),field=Array.from({length:24},()=>Math.floor(rand()*128));const result={};
 for(const role of roles){
 let weights=ruleDefs.map(()=>1/ruleDefs.length),budget=12,seen=[],used=new Set(),reported=all,bestRemoved=0;
 const accessible=t=>!c.restricted||role==="Collaborative team"||role==="Scientist"&&["lab","tradition","engineering"].includes(t.group)||order[role]?.slice(0,3).includes(t.group);
 const entropy=p=>p<=0||p>=1?0:-p*Math.log2(p)-(1-p)*Math.log2(1-p);
 const score=t=>{const p=weights.reduce((a,w,i)=>a+w*(predict(ruleDefs[i],t.mask)?1:0),0);return (entropy(c.noise+(1-2*c.noise)*p)-entropy(c.noise))/t.cost;};
 while(budget>0){
 const avail=tests.filter(t=>!used.has(t.id)&&accessible(t)&&t.cost<=budget);if(!avail.length)break;
 if(role==="Scientist"||role==="Collaborative team")avail.sort((a,b)=>score(b)-score(a)||tie[a.id]-tie[b.id]);else avail.sort((a,b)=>order[role].indexOf(a.group)-order[role].indexOf(b.group)||(role==="Adventurer"?tie[a.id]-tie[b.id]:a.id-b.id));
 const t=avail[0];if((role==="Scientist"||role==="Collaborative team")&&score(t)<1e-9)break;
 used.add(t.id);budget-=t.cost;const actual=predict(truth,t.mask),observed=obs[t.id]<c.noise?!actual:actual;
 if(observed&&t.removed>bestRemoved){bestRemoved=t.removed;reported=t.mask;}
 weights=weights.map((w,i)=>w*(predict(ruleDefs[i],t.mask)===observed?1-c.noise:c.noise));const sum=weights.reduce((a,b)=>a+b,0);weights=weights.map(w=>w/sum);
 seen.push({test:t.name,observed,budget,top:+Math.max(...weights).toFixed(3)});
 }
 const top=Math.max(...weights),idx=weights.indexOf(top),guess=ruleDefs[idx],exact=guess[0]===truth[0],accuracy=field.filter(m=>predict(guess,m)===predict(truth,m)).length/field.length,allAccuracy=Array.from({length:128},(_,m)=>m).filter(m=>predict(guess,m)===predict(truth,m)).length/128,confidently=top>=.9,recipeSuccess=predict(truth,reported),simplified=bestRemoved>0;
 if(budget<0||used.size!==seen.length||Math.abs(weights.reduce((a,b)=>a+b,0)-1)>1e-8)throw Error("invariant");
 result[role]={exact:+exact,confidence:+confidently,confidentWrong:+(confidently&&!exact),prediction:accuracy,allPrediction:allAccuracy,simplified:+simplified,safeSimplification:+(simplified&&recipeSuccess),badRecipe:+!recipeSuccess,actions:seen.length,cost:12-budget,outside:+(truthDraw<c.outside),trace:seen,truth:truth[0],guess:guess[0]};
 }
 return result;
}
const configs=[{"name":"baseline","noise":0.03,"outside":0,"restricted":false},{"name":"noisy evidence","noise":0.18,"outside":0,"restricted":false},{"name":"limited access","noise":0.03,"outside":0,"restricted":true},{"name":"incomplete theory","noise":0.03,"outside":0.25,"restricted":false},{"name":"combined stress","noise":0.18,"outside":0.25,"restricted":true}];
for(const c of configs){const sum={};for(let seed=1;seed<=1200;seed++)for(const [role,v] of Object.entries(simulate(seed,c))){sum[role]??={};for(const [k,x] of Object.entries(v))if(typeof x==="number")sum[role][k]=(sum[role][k]||0)+x;}console.log(c.name,Object.fromEntries(Object.entries(sum).map(([role,v])=>[role,Object.fromEntries(Object.entries(v).map(([k,x])=>[k,x/1200]))])));}
```
Analytical JavaScript only; F# production direction unchanged.
## Representative traces
```json
[
  {
    "config": "baseline",
    "run": {
      "Practitioner": {
        "exact": 1,
        "confidence": 1,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 8,
        "cost": 11,
        "outside": 0,
        "trace": [
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 11,
            "top": 0.1
          },
          {
            "test": "remove sound and cloth",
            "observed": false,
            "budget": 9,
            "top": 0.194
          },
          {
            "test": "baseline repeat",
            "observed": true,
            "budget": 8,
            "top": 0.194
          },
          {
            "test": "remove acoustic input",
            "observed": false,
            "budget": 7,
            "top": 0.2
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 6,
            "top": 0.889
          },
          {
            "test": "substitute material",
            "observed": true,
            "budget": 5,
            "top": 0.939
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 3,
            "top": 0.94
          },
          {
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 1,
            "top": 0.967
          }
        ],
        "truth": "B",
        "guess": "B"
      },
      "Scientist": {
        "exact": 1,
        "confidence": 1,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 7,
        "cost": 11,
        "outside": 0,
        "trace": [
          {
            "test": "remove acoustic input",
            "observed": false,
            "budget": 11,
            "top": 0.194
          },
          {
            "test": "substitute material",
            "observed": true,
            "budget": 10,
            "top": 0.317
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 9,
            "top": 0.912
          },
          {
            "test": "replace original and timing",
            "observed": true,
            "budget": 7,
            "top": 0.994
          },
          {
            "test": "replace material and provenance",
            "observed": true,
            "budget": 5,
            "top": 0.999
          },
          {
            "test": "replace living and original",
            "observed": false,
            "budget": 3,
            "top": 1
          },
          {
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 1,
            "top": 1
          }
        ],
        "truth": "B",
        "guess": "B"
      },
      "Engineer": {
        "exact": 1,
        "confidence": 1,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 8,
        "cost": 12,
        "outside": 0,
        "trace": [
          {
            "test": "alter receiver timing",
            "observed": true,
            "budget": 10,
            "top": 0.141
          },
          {
            "test": "remove sound and living input",
            "observed": false,
            "budget": 8,
            "top": 0.196
          },
          {
            "test": "change material and timing",
            "observed": true,
            "budget": 6,
            "top": 0.323
          },
          {
            "test": "replace original and timing",
            "observed": true,
            "budget": 4,
            "top": 0.865
          },
          {
            "test": "remove acoustic input",
            "observed": false,
            "budget": 3,
            "top": 0.913
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 2,
            "top": 0.996
          },
          {
            "test": "substitute material",
            "observed": true,
            "budget": 1,
            "top": 0.998
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 0,
            "top": 0.998
          }
        ],
        "truth": "B",
        "guess": "B"
      },
      "Historian": {
        "exact": 1,
        "confidence": 1,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 7,
        "cost": 12,
        "outside": 0,
        "trace": [
          {
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 10,
            "top": 0.141
          },
          {
            "test": "replace material and provenance",
            "observed": true,
            "budget": 8,
            "top": 0.463
          },
          {
            "test": "replace living and original",
            "observed": false,
            "budget": 6,
            "top": 0.963
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 5,
            "top": 0.963
          },
          {
            "test": "remove sound and cloth",
            "observed": false,
            "budget": 3,
            "top": 0.967
          },
          {
            "test": "baseline repeat",
            "observed": true,
            "budget": 2,
            "top": 0.967
          },
          {
            "test": "move apparatus",
            "observed": true,
            "budget": 0,
            "top": 0.969
          }
        ],
        "truth": "B",
        "guess": "B"
      },
      "Occult scholar": {
        "exact": 1,
        "confidence": 1,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 8,
        "cost": 12,
        "outside": 0,
        "trace": [
          {
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 10,
            "top": 0.141
          },
          {
            "test": "replace material and provenance",
            "observed": true,
            "budget": 8,
            "top": 0.463
          },
          {
            "test": "replace living and original",
            "observed": false,
            "budget": 6,
            "top": 0.963
          },
          {
            "test": "remove acoustic input",
            "observed": false,
            "budget": 5,
            "top": 0.967
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 4,
            "top": 0.999
          },
          {
            "test": "substitute material",
            "observed": true,
            "budget": 3,
            "top": 0.999
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 1,
            "top": 0.999
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 0,
            "top": 0.999
          }
        ],
        "truth": "B",
        "guess": "B"
      },
      "Adventurer": {
        "exact": 1,
        "confidence": 1,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 6,
        "cost": 12,
        "outside": 0,
        "trace": [
          {
            "test": "change living and alignment",
            "observed": false,
            "budget": 10,
            "top": 0.194
          },
          {
            "test": "remove cloth and move",
            "observed": true,
            "budget": 8,
            "top": 0.445
          },
          {
            "test": "move and change timing",
            "observed": true,
            "budget": 5,
            "top": 0.484
          },
          {
            "test": "move apparatus",
            "observed": true,
            "budget": 3,
            "top": 0.484
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 2,
            "top": 0.484
          },
          {
            "test": "remove sound and cloth",
            "observed": false,
            "budget": 0,
            "top": 0.94
          }
        ],
        "truth": "B",
        "guess": "B"
      },
      "Collaborative team": {
        "exact": 1,
        "confidence": 1,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 7,
        "cost": 11,
        "outside": 0,
        "trace": [
          {
            "test": "remove acoustic input",
            "observed": false,
            "budget": 11,
            "top": 0.194
          },
          {
            "test": "substitute material",
            "observed": true,
            "budget": 10,
            "top": 0.317
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 9,
            "top": 0.912
          },
          {
            "test": "replace original and timing",
            "observed": true,
            "budget": 7,
            "top": 0.994
          },
          {
            "test": "replace material and provenance",
            "observed": true,
            "budget": 5,
            "top": 0.999
          },
          {
            "test": "replace living and original",
            "observed": false,
            "budget": 3,
            "top": 1
          },
          {
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 1,
            "top": 1
          }
        ],
        "truth": "B",
        "guess": "B"
      }
    }
  },
  {
    "config": "noisy evidence",
    "run": {
      "Practitioner": {
        "exact": 0,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.625,
        "allPrediction": 0.75,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 8,
        "cost": 11,
        "outside": 0,
        "trace": [
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 11,
            "top": 0.1
          },
          {
            "test": "remove sound and cloth",
            "observed": false,
            "budget": 9,
            "top": 0.164
          },
          {
            "test": "baseline repeat",
            "observed": true,
            "budget": 8,
            "top": 0.164
          },
          {
            "test": "remove acoustic input",
            "observed": true,
            "budget": 7,
            "top": 0.1
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 6,
            "top": 0.266
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 5,
            "top": 0.145
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 3,
            "top": 0.174
          },
          {
            "test": "replace original with duplicate",
            "observed": false,
            "budget": 1,
            "top": 0.134
          }
        ],
        "truth": "B",
        "guess": "A"
      },
      "Scientist": {
        "exact": 1,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 7,
        "cost": 11,
        "outside": 0,
        "trace": [
          {
            "test": "remove acoustic input",
            "observed": true,
            "budget": 11,
            "top": 0.164
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 10,
            "top": 0.308
          },
          {
            "test": "change living and alignment",
            "observed": false,
            "budget": 8,
            "top": 0.524
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 7,
            "top": 0.349
          },
          {
            "test": "replace original and timing",
            "observed": true,
            "budget": 5,
            "top": 0.547
          },
          {
            "test": "remove sound and living input",
            "observed": false,
            "budget": 3,
            "top": 0.228
          },
          {
            "test": "remove sound and cloth",
            "observed": false,
            "budget": 1,
            "top": 0.365
          }
        ],
        "truth": "B",
        "guess": "B"
      },
      "Engineer": {
        "exact": 0,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.6666666666666666,
        "allPrediction": 0.625,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 8,
        "cost": 12,
        "outside": 0,
        "trace": [
          {
            "test": "alter receiver timing",
            "observed": true,
            "budget": 10,
            "top": 0.131
          },
          {
            "test": "remove sound and living input",
            "observed": false,
            "budget": 8,
            "top": 0.174
          },
          {
            "test": "change material and timing",
            "observed": false,
            "budget": 6,
            "top": 0.308
          },
          {
            "test": "replace original and timing",
            "observed": true,
            "budget": 4,
            "top": 0.377
          },
          {
            "test": "remove acoustic input",
            "observed": true,
            "budget": 3,
            "top": 0.26
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 2,
            "top": 0.185
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 1,
            "top": 0.28
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 0,
            "top": 0.28
          }
        ],
        "truth": "B",
        "guess": "D"
      },
      "Historian": {
        "exact": 1,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 7,
        "cost": 12,
        "outside": 0,
        "trace": [
          {
            "test": "replace original with duplicate",
            "observed": false,
            "budget": 10,
            "top": 0.22
          },
          {
            "test": "replace material and provenance",
            "observed": true,
            "budget": 8,
            "top": 0.164
          },
          {
            "test": "replace living and original",
            "observed": false,
            "budget": 6,
            "top": 0.224
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 5,
            "top": 0.224
          },
          {
            "test": "remove sound and cloth",
            "observed": false,
            "budget": 3,
            "top": 0.359
          },
          {
            "test": "baseline repeat",
            "observed": true,
            "budget": 2,
            "top": 0.359
          },
          {
            "test": "move apparatus",
            "observed": true,
            "budget": 0,
            "top": 0.51
          }
        ],
        "truth": "B",
        "guess": "B"
      },
      "Occult scholar": {
        "exact": 0,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.875,
        "allPrediction": 0.75,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 8,
        "cost": 12,
        "outside": 0,
        "trace": [
          {
            "test": "replace original with duplicate",
            "observed": false,
            "budget": 10,
            "top": 0.22
          },
          {
            "test": "replace material and provenance",
            "observed": true,
            "budget": 8,
            "top": 0.164
          },
          {
            "test": "replace living and original",
            "observed": false,
            "budget": 6,
            "top": 0.224
          },
          {
            "test": "remove acoustic input",
            "observed": true,
            "budget": 5,
            "top": 0.377
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 4,
            "top": 0.652
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 3,
            "top": 0.615
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 1,
            "top": 0.33
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 0,
            "top": 0.33
          }
        ],
        "truth": "B",
        "guess": "F"
      },
      "Adventurer": {
        "exact": 1,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 6,
        "cost": 12,
        "outside": 0,
        "trace": [
          {
            "test": "change living and alignment",
            "observed": false,
            "budget": 10,
            "top": 0.164
          },
          {
            "test": "remove cloth and move",
            "observed": true,
            "budget": 8,
            "top": 0.266
          },
          {
            "test": "move and change timing",
            "observed": true,
            "budget": 5,
            "top": 0.367
          },
          {
            "test": "move apparatus",
            "observed": true,
            "budget": 3,
            "top": 0.382
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 2,
            "top": 0.382
          },
          {
            "test": "remove sound and cloth",
            "observed": false,
            "budget": 0,
            "top": 0.633
          }
        ],
        "truth": "B",
        "guess": "B"
      },
      "Collaborative team": {
        "exact": 1,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 7,
        "cost": 11,
        "outside": 0,
        "trace": [
          {
            "test": "remove acoustic input",
            "observed": true,
            "budget": 11,
            "top": 0.164
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 10,
            "top": 0.308
          },
          {
            "test": "change living and alignment",
            "observed": false,
            "budget": 8,
            "top": 0.524
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 7,
            "top": 0.349
          },
          {
            "test": "replace original and timing",
            "observed": true,
            "budget": 5,
            "top": 0.547
          },
          {
            "test": "remove sound and living input",
            "observed": false,
            "budget": 3,
            "top": 0.228
          },
          {
            "test": "remove sound and cloth",
            "observed": false,
            "budget": 1,
            "top": 0.365
          }
        ],
        "truth": "B",
        "guess": "B"
      }
    }
  },
  {
    "config": "limited access",
    "run": {
      "Practitioner": {
        "exact": 1,
        "confidence": 1,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 8,
        "cost": 11,
        "outside": 0,
        "trace": [
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 11,
            "top": 0.1
          },
          {
            "test": "remove sound and cloth",
            "observed": false,
            "budget": 9,
            "top": 0.194
          },
          {
            "test": "baseline repeat",
            "observed": true,
            "budget": 8,
            "top": 0.194
          },
          {
            "test": "remove acoustic input",
            "observed": false,
            "budget": 7,
            "top": 0.2
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 6,
            "top": 0.889
          },
          {
            "test": "substitute material",
            "observed": true,
            "budget": 5,
            "top": 0.939
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 3,
            "top": 0.94
          },
          {
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 1,
            "top": 0.967
          }
        ],
        "truth": "B",
        "guess": "B"
      },
      "Scientist": {
        "exact": 1,
        "confidence": 1,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 7,
        "cost": 11,
        "outside": 0,
        "trace": [
          {
            "test": "remove acoustic input",
            "observed": false,
            "budget": 11,
            "top": 0.194
          },
          {
            "test": "substitute material",
            "observed": true,
            "budget": 10,
            "top": 0.317
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 9,
            "top": 0.912
          },
          {
            "test": "replace original and timing",
            "observed": true,
            "budget": 7,
            "top": 0.994
          },
          {
            "test": "change material and timing",
            "observed": true,
            "budget": 5,
            "top": 0.997
          },
          {
            "test": "remove sound and cloth",
            "observed": false,
            "budget": 3,
            "top": 0.999
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 1,
            "top": 0.999
          }
        ],
        "truth": "B",
        "guess": "B"
      },
      "Engineer": {
        "exact": 1,
        "confidence": 1,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 7,
        "cost": 11,
        "outside": 0,
        "trace": [
          {
            "test": "alter receiver timing",
            "observed": true,
            "budget": 10,
            "top": 0.141
          },
          {
            "test": "remove sound and living input",
            "observed": false,
            "budget": 8,
            "top": 0.196
          },
          {
            "test": "change material and timing",
            "observed": true,
            "budget": 6,
            "top": 0.323
          },
          {
            "test": "replace original and timing",
            "observed": true,
            "budget": 4,
            "top": 0.865
          },
          {
            "test": "remove acoustic input",
            "observed": false,
            "budget": 3,
            "top": 0.913
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 2,
            "top": 0.996
          },
          {
            "test": "substitute material",
            "observed": true,
            "budget": 1,
            "top": 0.998
          }
        ],
        "truth": "B",
        "guess": "B"
      },
      "Historian": {
        "exact": 1,
        "confidence": 1,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 7,
        "cost": 12,
        "outside": 0,
        "trace": [
          {
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 10,
            "top": 0.141
          },
          {
            "test": "replace material and provenance",
            "observed": true,
            "budget": 8,
            "top": 0.463
          },
          {
            "test": "replace living and original",
            "observed": false,
            "budget": 6,
            "top": 0.963
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 5,
            "top": 0.963
          },
          {
            "test": "remove sound and cloth",
            "observed": false,
            "budget": 3,
            "top": 0.967
          },
          {
            "test": "baseline repeat",
            "observed": true,
            "budget": 2,
            "top": 0.967
          },
          {
            "test": "move apparatus",
            "observed": true,
            "budget": 0,
            "top": 0.969
          }
        ],
        "truth": "B",
        "guess": "B"
      },
      "Occult scholar": {
        "exact": 1,
        "confidence": 1,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 7,
        "cost": 11,
        "outside": 0,
        "trace": [
          {
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 10,
            "top": 0.141
          },
          {
            "test": "replace material and provenance",
            "observed": true,
            "budget": 8,
            "top": 0.463
          },
          {
            "test": "replace living and original",
            "observed": false,
            "budget": 6,
            "top": 0.963
          },
          {
            "test": "remove acoustic input",
            "observed": false,
            "budget": 5,
            "top": 0.967
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 4,
            "top": 0.999
          },
          {
            "test": "substitute material",
            "observed": true,
            "budget": 3,
            "top": 0.999
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 1,
            "top": 0.999
          }
        ],
        "truth": "B",
        "guess": "B"
      },
      "Adventurer": {
        "exact": 1,
        "confidence": 1,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 6,
        "cost": 12,
        "outside": 0,
        "trace": [
          {
            "test": "change living and alignment",
            "observed": false,
            "budget": 10,
            "top": 0.194
          },
          {
            "test": "remove cloth and move",
            "observed": true,
            "budget": 8,
            "top": 0.445
          },
          {
            "test": "move and change timing",
            "observed": true,
            "budget": 5,
            "top": 0.484
          },
          {
            "test": "move apparatus",
            "observed": true,
            "budget": 3,
            "top": 0.484
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 2,
            "top": 0.484
          },
          {
            "test": "remove sound and cloth",
            "observed": false,
            "budget": 0,
            "top": 0.94
          }
        ],
        "truth": "B",
        "guess": "B"
      },
      "Collaborative team": {
        "exact": 1,
        "confidence": 1,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 7,
        "cost": 11,
        "outside": 0,
        "trace": [
          {
            "test": "remove acoustic input",
            "observed": false,
            "budget": 11,
            "top": 0.194
          },
          {
            "test": "substitute material",
            "observed": true,
            "budget": 10,
            "top": 0.317
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 9,
            "top": 0.912
          },
          {
            "test": "replace original and timing",
            "observed": true,
            "budget": 7,
            "top": 0.994
          },
          {
            "test": "replace material and provenance",
            "observed": true,
            "budget": 5,
            "top": 0.999
          },
          {
            "test": "replace living and original",
            "observed": false,
            "budget": 3,
            "top": 1
          },
          {
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 1,
            "top": 1
          }
        ],
        "truth": "B",
        "guess": "B"
      }
    }
  },
  {
    "config": "incomplete theory",
    "run": {
      "Practitioner": {
        "exact": 1,
        "confidence": 1,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 8,
        "cost": 11,
        "outside": 0,
        "trace": [
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 11,
            "top": 0.1
          },
          {
            "test": "remove sound and cloth",
            "observed": false,
            "budget": 9,
            "top": 0.194
          },
          {
            "test": "baseline repeat",
            "observed": true,
            "budget": 8,
            "top": 0.194
          },
          {
            "test": "remove acoustic input",
            "observed": false,
            "budget": 7,
            "top": 0.2
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 6,
            "top": 0.889
          },
          {
            "test": "substitute material",
            "observed": true,
            "budget": 5,
            "top": 0.939
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 3,
            "top": 0.94
          },
          {
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 1,
            "top": 0.967
          }
        ],
        "truth": "B",
        "guess": "B"
      },
      "Scientist": {
        "exact": 1,
        "confidence": 1,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 7,
        "cost": 11,
        "outside": 0,
        "trace": [
          {
            "test": "remove acoustic input",
            "observed": false,
            "budget": 11,
            "top": 0.194
          },
          {
            "test": "substitute material",
            "observed": true,
            "budget": 10,
            "top": 0.317
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 9,
            "top": 0.912
          },
          {
            "test": "replace original and timing",
            "observed": true,
            "budget": 7,
            "top": 0.994
          },
          {
            "test": "replace material and provenance",
            "observed": true,
            "budget": 5,
            "top": 0.999
          },
          {
            "test": "replace living and original",
            "observed": false,
            "budget": 3,
            "top": 1
          },
          {
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 1,
            "top": 1
          }
        ],
        "truth": "B",
        "guess": "B"
      },
      "Engineer": {
        "exact": 1,
        "confidence": 1,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 8,
        "cost": 12,
        "outside": 0,
        "trace": [
          {
            "test": "alter receiver timing",
            "observed": true,
            "budget": 10,
            "top": 0.141
          },
          {
            "test": "remove sound and living input",
            "observed": false,
            "budget": 8,
            "top": 0.196
          },
          {
            "test": "change material and timing",
            "observed": true,
            "budget": 6,
            "top": 0.323
          },
          {
            "test": "replace original and timing",
            "observed": true,
            "budget": 4,
            "top": 0.865
          },
          {
            "test": "remove acoustic input",
            "observed": false,
            "budget": 3,
            "top": 0.913
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 2,
            "top": 0.996
          },
          {
            "test": "substitute material",
            "observed": true,
            "budget": 1,
            "top": 0.998
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 0,
            "top": 0.998
          }
        ],
        "truth": "B",
        "guess": "B"
      },
      "Historian": {
        "exact": 1,
        "confidence": 1,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 7,
        "cost": 12,
        "outside": 0,
        "trace": [
          {
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 10,
            "top": 0.141
          },
          {
            "test": "replace material and provenance",
            "observed": true,
            "budget": 8,
            "top": 0.463
          },
          {
            "test": "replace living and original",
            "observed": false,
            "budget": 6,
            "top": 0.963
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 5,
            "top": 0.963
          },
          {
            "test": "remove sound and cloth",
            "observed": false,
            "budget": 3,
            "top": 0.967
          },
          {
            "test": "baseline repeat",
            "observed": true,
            "budget": 2,
            "top": 0.967
          },
          {
            "test": "move apparatus",
            "observed": true,
            "budget": 0,
            "top": 0.969
          }
        ],
        "truth": "B",
        "guess": "B"
      },
      "Occult scholar": {
        "exact": 1,
        "confidence": 1,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 8,
        "cost": 12,
        "outside": 0,
        "trace": [
          {
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 10,
            "top": 0.141
          },
          {
            "test": "replace material and provenance",
            "observed": true,
            "budget": 8,
            "top": 0.463
          },
          {
            "test": "replace living and original",
            "observed": false,
            "budget": 6,
            "top": 0.963
          },
          {
            "test": "remove acoustic input",
            "observed": false,
            "budget": 5,
            "top": 0.967
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 4,
            "top": 0.999
          },
          {
            "test": "substitute material",
            "observed": true,
            "budget": 3,
            "top": 0.999
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 1,
            "top": 0.999
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 0,
            "top": 0.999
          }
        ],
        "truth": "B",
        "guess": "B"
      },
      "Adventurer": {
        "exact": 1,
        "confidence": 1,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 6,
        "cost": 12,
        "outside": 0,
        "trace": [
          {
            "test": "change living and alignment",
            "observed": false,
            "budget": 10,
            "top": 0.194
          },
          {
            "test": "remove cloth and move",
            "observed": true,
            "budget": 8,
            "top": 0.445
          },
          {
            "test": "move and change timing",
            "observed": true,
            "budget": 5,
            "top": 0.484
          },
          {
            "test": "move apparatus",
            "observed": true,
            "budget": 3,
            "top": 0.484
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 2,
            "top": 0.484
          },
          {
            "test": "remove sound and cloth",
            "observed": false,
            "budget": 0,
            "top": 0.94
          }
        ],
        "truth": "B",
        "guess": "B"
      },
      "Collaborative team": {
        "exact": 1,
        "confidence": 1,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 7,
        "cost": 11,
        "outside": 0,
        "trace": [
          {
            "test": "remove acoustic input",
            "observed": false,
            "budget": 11,
            "top": 0.194
          },
          {
            "test": "substitute material",
            "observed": true,
            "budget": 10,
            "top": 0.317
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 9,
            "top": 0.912
          },
          {
            "test": "replace original and timing",
            "observed": true,
            "budget": 7,
            "top": 0.994
          },
          {
            "test": "replace material and provenance",
            "observed": true,
            "budget": 5,
            "top": 0.999
          },
          {
            "test": "replace living and original",
            "observed": false,
            "budget": 3,
            "top": 1
          },
          {
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 1,
            "top": 1
          }
        ],
        "truth": "B",
        "guess": "B"
      }
    }
  },
  {
    "config": "combined stress",
    "run": {
      "Practitioner": {
        "exact": 0,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.625,
        "allPrediction": 0.75,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 8,
        "cost": 11,
        "outside": 0,
        "trace": [
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 11,
            "top": 0.1
          },
          {
            "test": "remove sound and cloth",
            "observed": false,
            "budget": 9,
            "top": 0.164
          },
          {
            "test": "baseline repeat",
            "observed": true,
            "budget": 8,
            "top": 0.164
          },
          {
            "test": "remove acoustic input",
            "observed": true,
            "budget": 7,
            "top": 0.1
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 6,
            "top": 0.266
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 5,
            "top": 0.145
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 3,
            "top": 0.174
          },
          {
            "test": "replace original with duplicate",
            "observed": false,
            "budget": 1,
            "top": 0.134
          }
        ],
        "truth": "B",
        "guess": "A"
      },
      "Scientist": {
        "exact": 0,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.625,
        "allPrediction": 0.75,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 7,
        "cost": 11,
        "outside": 0,
        "trace": [
          {
            "test": "remove acoustic input",
            "observed": true,
            "budget": 11,
            "top": 0.164
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 10,
            "top": 0.308
          },
          {
            "test": "replace original and timing",
            "observed": true,
            "budget": 8,
            "top": 0.489
          },
          {
            "test": "remove sound and living input",
            "observed": false,
            "budget": 6,
            "top": 0.249
          },
          {
            "test": "remove sound and cloth",
            "observed": false,
            "budget": 4,
            "top": 0.372
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 3,
            "top": 0.275
          },
          {
            "test": "change material and timing",
            "observed": false,
            "budget": 1,
            "top": 0.382
          }
        ],
        "truth": "B",
        "guess": "A"
      },
      "Engineer": {
        "exact": 0,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.6666666666666666,
        "allPrediction": 0.625,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 7,
        "cost": 11,
        "outside": 0,
        "trace": [
          {
            "test": "alter receiver timing",
            "observed": true,
            "budget": 10,
            "top": 0.131
          },
          {
            "test": "remove sound and living input",
            "observed": false,
            "budget": 8,
            "top": 0.174
          },
          {
            "test": "change material and timing",
            "observed": false,
            "budget": 6,
            "top": 0.308
          },
          {
            "test": "replace original and timing",
            "observed": true,
            "budget": 4,
            "top": 0.377
          },
          {
            "test": "remove acoustic input",
            "observed": true,
            "budget": 3,
            "top": 0.26
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 2,
            "top": 0.185
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 1,
            "top": 0.28
          }
        ],
        "truth": "B",
        "guess": "D"
      },
      "Historian": {
        "exact": 1,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 7,
        "cost": 12,
        "outside": 0,
        "trace": [
          {
            "test": "replace original with duplicate",
            "observed": false,
            "budget": 10,
            "top": 0.22
          },
          {
            "test": "replace material and provenance",
            "observed": true,
            "budget": 8,
            "top": 0.164
          },
          {
            "test": "replace living and original",
            "observed": false,
            "budget": 6,
            "top": 0.224
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 5,
            "top": 0.224
          },
          {
            "test": "remove sound and cloth",
            "observed": false,
            "budget": 3,
            "top": 0.359
          },
          {
            "test": "baseline repeat",
            "observed": true,
            "budget": 2,
            "top": 0.359
          },
          {
            "test": "move apparatus",
            "observed": true,
            "budget": 0,
            "top": 0.51
          }
        ],
        "truth": "B",
        "guess": "B"
      },
      "Occult scholar": {
        "exact": 0,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.875,
        "allPrediction": 0.75,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 7,
        "cost": 11,
        "outside": 0,
        "trace": [
          {
            "test": "replace original with duplicate",
            "observed": false,
            "budget": 10,
            "top": 0.22
          },
          {
            "test": "replace material and provenance",
            "observed": true,
            "budget": 8,
            "top": 0.164
          },
          {
            "test": "replace living and original",
            "observed": false,
            "budget": 6,
            "top": 0.224
          },
          {
            "test": "remove acoustic input",
            "observed": true,
            "budget": 5,
            "top": 0.377
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 4,
            "top": 0.652
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 3,
            "top": 0.615
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 1,
            "top": 0.33
          }
        ],
        "truth": "B",
        "guess": "F"
      },
      "Adventurer": {
        "exact": 1,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 6,
        "cost": 12,
        "outside": 0,
        "trace": [
          {
            "test": "change living and alignment",
            "observed": false,
            "budget": 10,
            "top": 0.164
          },
          {
            "test": "remove cloth and move",
            "observed": true,
            "budget": 8,
            "top": 0.266
          },
          {
            "test": "move and change timing",
            "observed": true,
            "budget": 5,
            "top": 0.367
          },
          {
            "test": "move apparatus",
            "observed": true,
            "budget": 3,
            "top": 0.382
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 2,
            "top": 0.382
          },
          {
            "test": "remove sound and cloth",
            "observed": false,
            "budget": 0,
            "top": 0.633
          }
        ],
        "truth": "B",
        "guess": "B"
      },
      "Collaborative team": {
        "exact": 1,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 1,
        "allPrediction": 1,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 7,
        "cost": 11,
        "outside": 0,
        "trace": [
          {
            "test": "remove acoustic input",
            "observed": true,
            "budget": 11,
            "top": 0.164
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 10,
            "top": 0.308
          },
          {
            "test": "change living and alignment",
            "observed": false,
            "budget": 8,
            "top": 0.524
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 7,
            "top": 0.349
          },
          {
            "test": "replace original and timing",
            "observed": true,
            "budget": 5,
            "top": 0.547
          },
          {
            "test": "remove sound and living input",
            "observed": false,
            "budget": 3,
            "top": 0.228
          },
          {
            "test": "remove sound and cloth",
            "observed": false,
            "budget": 1,
            "top": 0.365
          }
        ],
        "truth": "B",
        "guess": "B"
      }
    }
  }
]
```
## Next
Test active expansion of hypothesis catalog, contradictory testimony and independent replication, then run actual blinded human GM/player sessions on mystery packets, measuring resolution time, meaningful player choices, useful observations and unsupported conclusions. Develop practical procedure catalog and GM references from verified governing decisions, not fixed policy rankings. No new canonical mechanism or final game mechanics adopted.

## Correction and sampling audit
Initial commit used sequential LCG initialization, producing only 35/1200 (2.92%) out-of-catalog truths under the nominal 25% condition. That run is superseded; history retained in Git. Corrected seed initialization multiplies seed by 2654435761 modulo 2^32 before generating draws. Reran the entire ensemble with the corrected initialization, renamed the acoustic removal test, and replaced all summaries/traces above. Corrected observed out-of-catalog proportion: 0.2483. This remains deterministic pseudorandom sampling, not empirical validation. Prior ancient-preparedness and temporal-observer experiments also used sequential LCG starts; their sampling should be audited separately before numerical comparisons are relied upon.
