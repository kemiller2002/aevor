# Magical discovery and hidden mechanisms experiment 0.1
Date: 2026-12-05. Executed seeded policy comparison, not a human playtest, autonomous researchers or canonical magical law. Prior records verified on main: research-and-experimentation-prototype-0.1.md; gm-evidence-and-hypothesis-toolkit-0.1.md; phenomenon-generation-prototype-0.1.md; equivalent-magical-procedures-and-manufacturing-experiment-0.1.md.

## Question
Given a known working recipe, can researchers identify which conditions are necessary, discover substitutions, preserve practical competence and avoid unsupported certainty? A researcher need not understand a mechanism to use the known recipe. Compare seven fixed research policies at equal budget of 12 abstract investigation units; this is not player currency or a mandatory research track.

## Design
Seven independently manipulable fictional conditions: acoustic, living, material, provenance, alignment, receiverTiming, ceremonialCloth. Initial all-present recipe works for every candidate. Ten candidate Boolean mechanisms (OR of conjunctions), three additional mechanisms outside the researchers' candidate catalog. Hidden truth drawn uniformly within selected catalog per seed. Tests remove specified conditions; name 'replace words with faithful sound' means removal of a hypothesized acoustic requirement in the abstract fixture, not faithful replacement actually removing sound; better read as substitute expression with acoustic condition absent. Tests are labeled scenarios, not real experiments. All mechanisms deterministic conditional on actual state. Noise is flipped observation, not random magical failure. All tests available in baseline; restricted case grants specialists only certain categories and team all categories. Equal budget but not equal staff labor or expertise. Scientist/team choose maximal expected binary observation entropy reduction per cost under current posterior. Other policies use fixed discipline-first orders and deterministic test order (adventurer random tie); not representative of human abilities, do not interpret as stereotypes. Occult scholar/historian differ in priority only. Same noise model known to all, uniform initial prior; after observed result update weights by likelihood. No candidate expansion, out-of-model truth intentionally exposes model misspecification. All policies choose most confident candidate at end even if unresolved; confidence >= .9 flagged but not a game threshold. Simplified recipe is the observed successful trial with most removed conditions, evaluated against hidden truth (only validated within fixture; no independent replication). Baseline recipe is safe by stipulation. All 128 conditions exhaustively evaluated for predictive accuracy; 24 random conditions separately scored, may overlap training. Not independent held-out researcher-authored experiments. No additional causal dependencies, time-sensitive world state, component wear, resource donor accounting or dynamic theory generation. No actual human playtest, pacing measured, historical factual claims or DCs.
## Executed results
5 environments × 1200 seeds × 7 policies = 42,000 researcher evaluations. 1200 matched latent seeds reused across environments, not 42,000 independent worlds. Each evaluation asserted nonnegative budget, unique test IDs and normalized posterior. Metrics proportions except actions and cost. exact = named true mechanism, confidence = posterior >= .9, confidentWrong = confident incorrect mechanism (includes outside-catalog truth), prediction = accuracy across 24 sampled condition vectors, allPrediction = accuracy over all 128, simplified = at least one removed condition with observed positive result, safeSimplification = such recipe actually works, badRecipe = chosen simplified recipe fails under truth, outside = truth outside catalog. No simulation output proves real-world research efficiency. 
```json
[
  {
    "name": "baseline",
    "roles": {
      "Practitioner": {
        "exact": 0.7308,
        "confidence": 0.46,
        "confidentWrong": 0.0208,
        "prediction": 0.9411,
        "allPrediction": 0.9422,
        "simplified": 1,
        "safeSimplification": 0.9742,
        "badRecipe": 0.0258,
        "actions": 8,
        "cost": 11,
        "outside": 0
      },
      "Scientist": {
        "exact": 0.98,
        "confidence": 0.9683,
        "confidentWrong": 0.0058,
        "prediction": 0.9951,
        "allPrediction": 0.9953,
        "simplified": 0.9958,
        "safeSimplification": 0.9717,
        "badRecipe": 0.0242,
        "actions": 7,
        "cost": 11.1267,
        "outside": 0
      },
      "Engineer": {
        "exact": 0.8475,
        "confidence": 0.7142,
        "confidentWrong": 0.0058,
        "prediction": 0.9737,
        "allPrediction": 0.9742,
        "simplified": 1,
        "safeSimplification": 0.9658,
        "badRecipe": 0.0342,
        "actions": 8,
        "cost": 12,
        "outside": 0
      },
      "Historian": {
        "exact": 0.7367,
        "confidence": 0.4642,
        "confidentWrong": 0.0258,
        "prediction": 0.9209,
        "allPrediction": 0.9227,
        "simplified": 0.9967,
        "safeSimplification": 0.9567,
        "badRecipe": 0.04,
        "actions": 7,
        "cost": 12,
        "outside": 0
      },
      "Occult scholar": {
        "exact": 0.7492,
        "confidence": 0.5433,
        "confidentWrong": 0.0083,
        "prediction": 0.9473,
        "allPrediction": 0.9484,
        "simplified": 1,
        "safeSimplification": 0.96,
        "badRecipe": 0.04,
        "actions": 8,
        "cost": 12,
        "outside": 0
      },
      "Adventurer": {
        "exact": 0.6933,
        "confidence": 0.4017,
        "confidentWrong": 0.0242,
        "prediction": 0.9352,
        "allPrediction": 0.9343,
        "simplified": 0.9342,
        "safeSimplification": 0.8908,
        "badRecipe": 0.0433,
        "actions": 6.3358,
        "cost": 12,
        "outside": 0
      },
      "Collaborative team": {
        "exact": 0.98,
        "confidence": 0.9683,
        "confidentWrong": 0.0058,
        "prediction": 0.9951,
        "allPrediction": 0.9953,
        "simplified": 0.9958,
        "safeSimplification": 0.9717,
        "badRecipe": 0.0242,
        "actions": 7,
        "cost": 11.1267,
        "outside": 0
      }
    }
  },
  {
    "name": "noisy evidence",
    "roles": {
      "Practitioner": {
        "exact": 0.5033,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.8726,
        "allPrediction": 0.8735,
        "simplified": 0.9983,
        "safeSimplification": 0.8083,
        "badRecipe": 0.19,
        "actions": 8,
        "cost": 11,
        "outside": 0
      },
      "Scientist": {
        "exact": 0.6925,
        "confidence": 0.245,
        "confidentWrong": 0.0117,
        "prediction": 0.9206,
        "allPrediction": 0.9216,
        "simplified": 0.9925,
        "safeSimplification": 0.8242,
        "badRecipe": 0.1683,
        "actions": 7,
        "cost": 11.21,
        "outside": 0
      },
      "Engineer": {
        "exact": 0.5658,
        "confidence": 0.0308,
        "confidentWrong": 0.0017,
        "prediction": 0.8958,
        "allPrediction": 0.8944,
        "simplified": 0.9992,
        "safeSimplification": 0.7842,
        "badRecipe": 0.215,
        "actions": 8,
        "cost": 12,
        "outside": 0
      },
      "Historian": {
        "exact": 0.4625,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.8556,
        "allPrediction": 0.8572,
        "simplified": 0.99,
        "safeSimplification": 0.7642,
        "badRecipe": 0.2258,
        "actions": 7,
        "cost": 12,
        "outside": 0
      },
      "Occult scholar": {
        "exact": 0.5175,
        "confidence": 0.0633,
        "confidentWrong": 0.0042,
        "prediction": 0.8783,
        "allPrediction": 0.8804,
        "simplified": 1,
        "safeSimplification": 0.7575,
        "badRecipe": 0.2425,
        "actions": 8,
        "cost": 12,
        "outside": 0
      },
      "Adventurer": {
        "exact": 0.4358,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.8582,
        "allPrediction": 0.8562,
        "simplified": 0.9617,
        "safeSimplification": 0.7542,
        "badRecipe": 0.2075,
        "actions": 6.3358,
        "cost": 12,
        "outside": 0
      },
      "Collaborative team": {
        "exact": 0.6925,
        "confidence": 0.245,
        "confidentWrong": 0.0117,
        "prediction": 0.9206,
        "allPrediction": 0.9216,
        "simplified": 0.9925,
        "safeSimplification": 0.8242,
        "badRecipe": 0.1683,
        "actions": 7,
        "cost": 11.21,
        "outside": 0
      }
    }
  },
  {
    "name": "limited access",
    "roles": {
      "Practitioner": {
        "exact": 0.7308,
        "confidence": 0.46,
        "confidentWrong": 0.0208,
        "prediction": 0.9411,
        "allPrediction": 0.9422,
        "simplified": 1,
        "safeSimplification": 0.9742,
        "badRecipe": 0.0258,
        "actions": 8,
        "cost": 11,
        "outside": 0
      },
      "Scientist": {
        "exact": 0.8617,
        "confidence": 0.74,
        "confidentWrong": 0.0033,
        "prediction": 0.9772,
        "allPrediction": 0.9776,
        "simplified": 0.9958,
        "safeSimplification": 0.9708,
        "badRecipe": 0.025,
        "actions": 7,
        "cost": 11.0983,
        "outside": 0
      },
      "Engineer": {
        "exact": 0.8475,
        "confidence": 0.7142,
        "confidentWrong": 0.0058,
        "prediction": 0.9737,
        "allPrediction": 0.9742,
        "simplified": 1,
        "safeSimplification": 0.9658,
        "badRecipe": 0.0342,
        "actions": 7,
        "cost": 11,
        "outside": 0
      },
      "Historian": {
        "exact": 0.7367,
        "confidence": 0.4642,
        "confidentWrong": 0.0258,
        "prediction": 0.9209,
        "allPrediction": 0.9227,
        "simplified": 0.9967,
        "safeSimplification": 0.9567,
        "badRecipe": 0.04,
        "actions": 7,
        "cost": 12,
        "outside": 0
      },
      "Occult scholar": {
        "exact": 0.7492,
        "confidence": 0.5433,
        "confidentWrong": 0.0083,
        "prediction": 0.9473,
        "allPrediction": 0.9484,
        "simplified": 1,
        "safeSimplification": 0.96,
        "badRecipe": 0.04,
        "actions": 7,
        "cost": 11,
        "outside": 0
      },
      "Adventurer": {
        "exact": 0.6158,
        "confidence": 0.3142,
        "confidentWrong": 0.0175,
        "prediction": 0.9175,
        "allPrediction": 0.9166,
        "simplified": 0.9342,
        "safeSimplification": 0.8908,
        "badRecipe": 0.0433,
        "actions": 6,
        "cost": 11.6642,
        "outside": 0
      },
      "Collaborative team": {
        "exact": 0.98,
        "confidence": 0.9683,
        "confidentWrong": 0.0058,
        "prediction": 0.9951,
        "allPrediction": 0.9953,
        "simplified": 0.9958,
        "safeSimplification": 0.9717,
        "badRecipe": 0.0242,
        "actions": 7,
        "cost": 11.1267,
        "outside": 0
      }
    }
  },
  {
    "name": "incomplete theory",
    "roles": {
      "Practitioner": {
        "exact": 0.7075,
        "confidence": 0.4558,
        "confidentWrong": 0.0292,
        "prediction": 0.9352,
        "allPrediction": 0.9356,
        "simplified": 1,
        "safeSimplification": 0.9742,
        "badRecipe": 0.0258,
        "actions": 8,
        "cost": 11,
        "outside": 0.0292
      },
      "Scientist": {
        "exact": 0.9508,
        "confidence": 0.95,
        "confidentWrong": 0.0167,
        "prediction": 0.9875,
        "allPrediction": 0.9873,
        "simplified": 0.9958,
        "safeSimplification": 0.9692,
        "badRecipe": 0.0267,
        "actions": 7,
        "cost": 11.1225,
        "outside": 0.0292
      },
      "Engineer": {
        "exact": 0.8208,
        "confidence": 0.7133,
        "confidentWrong": 0.0258,
        "prediction": 0.9683,
        "allPrediction": 0.9679,
        "simplified": 1,
        "safeSimplification": 0.965,
        "badRecipe": 0.035,
        "actions": 8,
        "cost": 12,
        "outside": 0.0292
      },
      "Historian": {
        "exact": 0.7142,
        "confidence": 0.4592,
        "confidentWrong": 0.035,
        "prediction": 0.915,
        "allPrediction": 0.9168,
        "simplified": 0.9967,
        "safeSimplification": 0.9575,
        "badRecipe": 0.0392,
        "actions": 7,
        "cost": 12,
        "outside": 0.0292
      },
      "Occult scholar": {
        "exact": 0.7275,
        "confidence": 0.5383,
        "confidentWrong": 0.0183,
        "prediction": 0.942,
        "allPrediction": 0.9423,
        "simplified": 1,
        "safeSimplification": 0.9592,
        "badRecipe": 0.0408,
        "actions": 8,
        "cost": 12,
        "outside": 0.0292
      },
      "Adventurer": {
        "exact": 0.6733,
        "confidence": 0.3958,
        "confidentWrong": 0.0333,
        "prediction": 0.9296,
        "allPrediction": 0.9284,
        "simplified": 0.9358,
        "safeSimplification": 0.8917,
        "badRecipe": 0.0442,
        "actions": 6.3358,
        "cost": 12,
        "outside": 0.0292
      },
      "Collaborative team": {
        "exact": 0.9508,
        "confidence": 0.95,
        "confidentWrong": 0.0167,
        "prediction": 0.9875,
        "allPrediction": 0.9873,
        "simplified": 0.9958,
        "safeSimplification": 0.9692,
        "badRecipe": 0.0267,
        "actions": 7,
        "cost": 11.1225,
        "outside": 0.0292
      }
    }
  },
  {
    "name": "combined stress",
    "roles": {
      "Practitioner": {
        "exact": 0.4908,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.8684,
        "allPrediction": 0.8694,
        "simplified": 0.9983,
        "safeSimplification": 0.8083,
        "badRecipe": 0.19,
        "actions": 8,
        "cost": 11,
        "outside": 0.0292
      },
      "Scientist": {
        "exact": 0.5983,
        "confidence": 0.1217,
        "confidentWrong": 0.0092,
        "prediction": 0.9016,
        "allPrediction": 0.9026,
        "simplified": 0.9917,
        "safeSimplification": 0.8025,
        "badRecipe": 0.1892,
        "actions": 7,
        "cost": 11.1425,
        "outside": 0.0292
      },
      "Engineer": {
        "exact": 0.55,
        "confidence": 0.0308,
        "confidentWrong": 0.0017,
        "prediction": 0.8922,
        "allPrediction": 0.89,
        "simplified": 0.9975,
        "safeSimplification": 0.78,
        "badRecipe": 0.2175,
        "actions": 7,
        "cost": 11,
        "outside": 0.0292
      },
      "Historian": {
        "exact": 0.4475,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.8507,
        "allPrediction": 0.852,
        "simplified": 0.99,
        "safeSimplification": 0.7675,
        "badRecipe": 0.2225,
        "actions": 7,
        "cost": 12,
        "outside": 0.0292
      },
      "Occult scholar": {
        "exact": 0.5033,
        "confidence": 0.0617,
        "confidentWrong": 0.0042,
        "prediction": 0.875,
        "allPrediction": 0.8763,
        "simplified": 1,
        "safeSimplification": 0.7592,
        "badRecipe": 0.2408,
        "actions": 7,
        "cost": 11,
        "outside": 0.0292
      },
      "Adventurer": {
        "exact": 0.385,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.8472,
        "allPrediction": 0.8443,
        "simplified": 0.9625,
        "safeSimplification": 0.7575,
        "badRecipe": 0.205,
        "actions": 6,
        "cost": 11.6642,
        "outside": 0.0292
      },
      "Collaborative team": {
        "exact": 0.6733,
        "confidence": 0.2425,
        "confidentWrong": 0.0133,
        "prediction": 0.9157,
        "allPrediction": 0.9162,
        "simplified": 0.9942,
        "safeSimplification": 0.8233,
        "badRecipe": 0.1708,
        "actions": 7,
        "cost": 11.2067,
        "outside": 0.0292
      }
    }
  }
]
```

## Practical proposal
Maintain player evidence separately from GM facts. Offer several actionable experiments appropriate to character expertise, not a mandatory checklist. A known recipe remains usable while the explanation is unresolved. Record actual observed outcomes even when analysis fails. Distinguish evidence of practical substitution from a complete explanation; use control tests and independent confirmation if stakes justify. A theory that predicts existing observations may still be wrong; identify what it cannot explain, permit a new hypothesis rather than force selection from a fixed list. Do not give numerical posterior probabilities at the table by default. Use existing core resolution for genuine uncertainty in accessing, performing, observing or interpreting a test, not for determining whether established conditions cause effects. Never silently change truth to match player guess. No required research XP or fixed count of successful tests. Collaborative access can help, but same-access team and scientist use identical selection policy here; do not claim superior teamwork when results are identical. A human playtest should vary access, skill help, time pressure, goals, independent authors and novel player-generated experiments.

## Reproduce
```javascript
const features=["acoustic","living","material","provenance","alignment","receiverTiming","ceremonialCloth"], all=127,ruleDefs=[["A",[[0,2]]],["B",[[0,1]]],["C",[[0,3,4]]],["D",[[2,4]]],["E",[[0,5]]],["F",[[1,3]]],["G",[[0,2],[3,4]]],["H",[[2,5]]],["I",[[0,2,4]]],["J",[[3,5]]]],outside=[["X",[[0,6]]],["Y",[[1,2,5]]],["Z",[[0,3],[1,4]]]],testDefs=[["remove cloth",[6],1,"tradition"],["replace words with faithful sound",[0],1,"lab"],["replace living performer",[1],1,"lab"],["substitute material",[2],1,"lab"],["replace original with duplicate",[3],2,"history"],["move apparatus",[4],2,"field"],["alter receiver timing",[5],2,"engineering"],["remove sound and living input",[0,1],2,"engineering"],["replace material and provenance",[2,3],2,"history"],["move and change timing",[4,5],3,"field"],["remove sound and cloth",[0,6],2,"tradition"],["replace living and original",[1,3],2,"history"],["change material and timing",[2,5],2,"engineering"],["remove cloth and move",[4,6],2,"field"],["remove sound and material",[0,2],2,"lab"],["change living and alignment",[1,4],2,"field"],["replace original and timing",[3,5],2,"engineering"],["baseline repeat",[],1,"tradition"]],roles=["Practitioner","Scientist","Engineer","Historian","Occult scholar","Adventurer","Collaborative team"],order={"Practitioner":["tradition","lab","history","engineering","field"],"Engineer":["engineering","lab","field","history","tradition"],"Historian":["history","tradition","field","lab","engineering"],"Occult scholar":["history","lab","engineering","tradition","field"],"Adventurer":["field","tradition","engineering","lab","history"]};
const mask=xs=>xs.reduce((a,i)=>a|(1<<i),0);
const predict=(rule,m)=>rule[1].some(xs=>(m&mask(xs))===mask(xs));
const tests=testDefs.map(([name,remove,cost,group],id)=>({id,name,mask:all^mask(remove),cost,group,removed:remove.length}));
function simulate(seed,c){
 let st=seed>>>0;const rand=()=>{st=(Math.imul(st,1664525)+1013904223)>>>0;return st/4294967296};
 const truthDraw=rand(), pick=rand(), truth=truthDraw<c.outside?outside[Math.floor(pick*outside.length)]:ruleDefs[Math.floor(pick*ruleDefs.length)];
 const obs=tests.map(()=>rand()),tie=tests.map(()=>rand()), field=Array.from({length:24},()=>Math.floor(rand()*128));
 const result={};
 for(const role of roles){
  let weights=ruleDefs.map(()=>1/ruleDefs.length),budget=12,seen=[],used=new Set(),reported=all,bestRemoved=0;
  const accessible=t=>!c.restricted||role==="Collaborative team"||role==="Scientist"&&["lab","tradition","engineering"].includes(t.group)||order[role]?.slice(0,3).includes(t.group);
  const entropy=p=>p<=0||p>=1?0:-p*Math.log2(p)-(1-p)*Math.log2(1-p);
  const score=t=>{const p=weights.reduce((a,w,i)=>a+w*(predict(ruleDefs[i],t.mask)?1:0),0);return (entropy(c.noise+(1-2*c.noise)*p)-entropy(c.noise))/t.cost;};
  while(budget>0){
   const avail=tests.filter(t=>!used.has(t.id)&&accessible(t)&&t.cost<=budget);
   if(!avail.length)break;
   if(role==="Scientist"||role==="Collaborative team")avail.sort((a,b)=>score(b)-score(a)||tie[a.id]-tie[b.id]);
   else avail.sort((a,b)=>order[role].indexOf(a.group)-order[role].indexOf(b.group)|| (role==="Adventurer"?tie[a.id]-tie[b.id]:a.id-b.id));
   const t=avail[0];if((role==="Scientist"||role==="Collaborative team")&&score(t)<1e-9)break;
   used.add(t.id);budget-=t.cost;
   const actual=predict(truth,t.mask), observed=obs[t.id]<c.noise?!actual:actual;
   if(observed&&t.removed>bestRemoved){bestRemoved=t.removed;reported=t.mask;}
   weights=weights.map((w,i)=>w*(predict(ruleDefs[i],t.mask)===observed?1-c.noise:c.noise));
   const sum=weights.reduce((a,b)=>a+b,0);weights=weights.map(w=>w/sum);
   seen.push({test:t.name,observed,budget,top:+Math.max(...weights).toFixed(3)});
  }
  const top=Math.max(...weights), idx=weights.indexOf(top), guess=ruleDefs[idx], exact=guess[0]===truth[0];
  const accuracy=field.filter(m=>predict(guess,m)===predict(truth,m)).length/field.length;
  const allAccuracy=Array.from({length:128},(_,m)=>m).filter(m=>predict(guess,m)===predict(truth,m)).length/128;
  const confidently=top>=.9;
  const recipeSuccess=predict(truth,reported), simplified=bestRemoved>0;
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
        "confidence": 0,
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
            "observed": true,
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
            "test": "replace words with faithful sound",
            "observed": true,
            "budget": 7,
            "top": 0.2
          },
          {
            "test": "replace living performer",
            "observed": true,
            "budget": 6,
            "top": 0.248
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 5,
            "top": 0.484
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 3,
            "top": 0.499
          },
          {
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 1,
            "top": 0.499
          }
        ],
        "truth": "D",
        "guess": "D"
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
        "cost": 12,
        "outside": 0,
        "trace": [
          {
            "test": "replace words with faithful sound",
            "observed": true,
            "budget": 11,
            "top": 0.194
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 10,
            "top": 0.463
          },
          {
            "test": "replace original and timing",
            "observed": true,
            "budget": 8,
            "top": 0.888
          },
          {
            "test": "move apparatus",
            "observed": false,
            "budget": 6,
            "top": 0.967
          },
          {
            "test": "remove sound and living input",
            "observed": true,
            "budget": 4,
            "top": 0.997
          },
          {
            "test": "remove cloth and move",
            "observed": false,
            "budget": 2,
            "top": 0.999
          },
          {
            "test": "remove sound and cloth",
            "observed": true,
            "budget": 0,
            "top": 1
          }
        ],
        "truth": "D",
        "guess": "D"
      },
      "Engineer": {
        "exact": 1,
        "confidence": 0,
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
            "observed": false,
            "budget": 10,
            "top": 0.311
          },
          {
            "test": "remove sound and living input",
            "observed": true,
            "budget": 8,
            "top": 0.477
          },
          {
            "test": "change material and timing",
            "observed": false,
            "budget": 6,
            "top": 0.484
          },
          {
            "test": "replace original and timing",
            "observed": true,
            "budget": 4,
            "top": 0.32
          },
          {
            "test": "replace words with faithful sound",
            "observed": true,
            "budget": 3,
            "top": 0.33
          },
          {
            "test": "replace living performer",
            "observed": true,
            "budget": 2,
            "top": 0.33
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 1,
            "top": 0.492
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 0,
            "top": 0.492
          }
        ],
        "truth": "D",
        "guess": "D"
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
            "observed": false,
            "budget": 8,
            "top": 0.194
          },
          {
            "test": "replace living and original",
            "observed": true,
            "budget": 6,
            "top": 0.199
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 5,
            "top": 0.199
          },
          {
            "test": "remove sound and cloth",
            "observed": true,
            "budget": 3,
            "top": 0.326
          },
          {
            "test": "baseline repeat",
            "observed": true,
            "budget": 2,
            "top": 0.326
          },
          {
            "test": "move apparatus",
            "observed": false,
            "budget": 0,
            "top": 0.914
          }
        ],
        "truth": "D",
        "guess": "D"
      },
      "Occult scholar": {
        "exact": 1,
        "confidence": 0,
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
            "observed": false,
            "budget": 8,
            "top": 0.194
          },
          {
            "test": "replace living and original",
            "observed": true,
            "budget": 6,
            "top": 0.199
          },
          {
            "test": "replace words with faithful sound",
            "observed": true,
            "budget": 5,
            "top": 0.326
          },
          {
            "test": "replace living performer",
            "observed": true,
            "budget": 4,
            "top": 0.326
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 3,
            "top": 0.478
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 1,
            "top": 0.485
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 0,
            "top": 0.485
          }
        ],
        "truth": "D",
        "guess": "D"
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
            "test": "move apparatus",
            "observed": false,
            "budget": 8,
            "top": 0.326
          },
          {
            "test": "move and change timing",
            "observed": false,
            "budget": 5,
            "top": 0.333
          },
          {
            "test": "remove cloth and move",
            "observed": false,
            "budget": 3,
            "top": 0.333
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 2,
            "top": 0.333
          },
          {
            "test": "remove sound and cloth",
            "observed": true,
            "budget": 0,
            "top": 0.942
          }
        ],
        "truth": "D",
        "guess": "D"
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
        "cost": 12,
        "outside": 0,
        "trace": [
          {
            "test": "replace words with faithful sound",
            "observed": true,
            "budget": 11,
            "top": 0.194
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 10,
            "top": 0.463
          },
          {
            "test": "replace original and timing",
            "observed": true,
            "budget": 8,
            "top": 0.888
          },
          {
            "test": "move apparatus",
            "observed": false,
            "budget": 6,
            "top": 0.967
          },
          {
            "test": "remove sound and living input",
            "observed": true,
            "budget": 4,
            "top": 0.997
          },
          {
            "test": "remove cloth and move",
            "observed": false,
            "budget": 2,
            "top": 0.999
          },
          {
            "test": "remove sound and cloth",
            "observed": true,
            "budget": 0,
            "top": 1
          }
        ],
        "truth": "D",
        "guess": "D"
      }
    }
  },
  {
    "config": "noisy evidence",
    "run": {
      "Practitioner": {
        "exact": 1,
        "confidence": 0,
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
            "observed": true,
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
            "test": "replace words with faithful sound",
            "observed": true,
            "budget": 7,
            "top": 0.191
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 6,
            "top": 0.508
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 5,
            "top": 0.277
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 3,
            "top": 0.403
          },
          {
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 1,
            "top": 0.442
          }
        ],
        "truth": "D",
        "guess": "D"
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
        "cost": 12,
        "outside": 0,
        "trace": [
          {
            "test": "replace words with faithful sound",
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
            "test": "move apparatus",
            "observed": false,
            "budget": 6,
            "top": 0.71
          },
          {
            "test": "remove sound and living input",
            "observed": true,
            "budget": 4,
            "top": 0.852
          },
          {
            "test": "remove cloth and move",
            "observed": false,
            "budget": 2,
            "top": 0.928
          },
          {
            "test": "remove sound and cloth",
            "observed": true,
            "budget": 0,
            "top": 0.966
          }
        ],
        "truth": "D",
        "guess": "D"
      },
      "Engineer": {
        "exact": 1,
        "confidence": 0,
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
            "observed": false,
            "budget": 10,
            "top": 0.22
          },
          {
            "test": "remove sound and living input",
            "observed": true,
            "budget": 8,
            "top": 0.345
          },
          {
            "test": "change material and timing",
            "observed": false,
            "budget": 6,
            "top": 0.382
          },
          {
            "test": "replace original and timing",
            "observed": true,
            "budget": 4,
            "top": 0.253
          },
          {
            "test": "replace words with faithful sound",
            "observed": true,
            "budget": 3,
            "top": 0.295
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 2,
            "top": 0.289
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 1,
            "top": 0.417
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 0,
            "top": 0.417
          }
        ],
        "truth": "D",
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
            "observed": true,
            "budget": 10,
            "top": 0.131
          },
          {
            "test": "replace material and provenance",
            "observed": false,
            "budget": 8,
            "top": 0.164
          },
          {
            "test": "replace living and original",
            "observed": true,
            "budget": 6,
            "top": 0.185
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 5,
            "top": 0.185
          },
          {
            "test": "remove sound and cloth",
            "observed": true,
            "budget": 3,
            "top": 0.277
          },
          {
            "test": "baseline repeat",
            "observed": true,
            "budget": 2,
            "top": 0.277
          },
          {
            "test": "move apparatus",
            "observed": false,
            "budget": 0,
            "top": 0.571
          }
        ],
        "truth": "D",
        "guess": "D"
      },
      "Occult scholar": {
        "exact": 1,
        "confidence": 0,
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
            "top": 0.131
          },
          {
            "test": "replace material and provenance",
            "observed": false,
            "budget": 8,
            "top": 0.164
          },
          {
            "test": "replace living and original",
            "observed": true,
            "budget": 6,
            "top": 0.185
          },
          {
            "test": "replace words with faithful sound",
            "observed": true,
            "budget": 5,
            "top": 0.277
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 4,
            "top": 0.262
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 3,
            "top": 0.365
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 1,
            "top": 0.396
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 0,
            "top": 0.396
          }
        ],
        "truth": "D",
        "guess": "D"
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
            "test": "move apparatus",
            "observed": false,
            "budget": 8,
            "top": 0.272
          },
          {
            "test": "move and change timing",
            "observed": false,
            "budget": 5,
            "top": 0.307
          },
          {
            "test": "remove cloth and move",
            "observed": false,
            "budget": 3,
            "top": 0.327
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 2,
            "top": 0.327
          },
          {
            "test": "remove sound and cloth",
            "observed": true,
            "budget": 0,
            "top": 0.676
          }
        ],
        "truth": "D",
        "guess": "D"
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
        "cost": 12,
        "outside": 0,
        "trace": [
          {
            "test": "replace words with faithful sound",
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
            "test": "move apparatus",
            "observed": false,
            "budget": 6,
            "top": 0.71
          },
          {
            "test": "remove sound and living input",
            "observed": true,
            "budget": 4,
            "top": 0.852
          },
          {
            "test": "remove cloth and move",
            "observed": false,
            "budget": 2,
            "top": 0.928
          },
          {
            "test": "remove sound and cloth",
            "observed": true,
            "budget": 0,
            "top": 0.966
          }
        ],
        "truth": "D",
        "guess": "D"
      }
    }
  },
  {
    "config": "limited access",
    "run": {
      "Practitioner": {
        "exact": 1,
        "confidence": 0,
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
            "observed": true,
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
            "test": "replace words with faithful sound",
            "observed": true,
            "budget": 7,
            "top": 0.2
          },
          {
            "test": "replace living performer",
            "observed": true,
            "budget": 6,
            "top": 0.248
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 5,
            "top": 0.484
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 3,
            "top": 0.499
          },
          {
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 1,
            "top": 0.499
          }
        ],
        "truth": "D",
        "guess": "D"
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
        "cost": 12,
        "outside": 0,
        "trace": [
          {
            "test": "replace words with faithful sound",
            "observed": true,
            "budget": 11,
            "top": 0.194
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 10,
            "top": 0.463
          },
          {
            "test": "replace original and timing",
            "observed": true,
            "budget": 8,
            "top": 0.888
          },
          {
            "test": "remove sound and living input",
            "observed": true,
            "budget": 6,
            "top": 0.939
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 4,
            "top": 0.967
          },
          {
            "test": "alter receiver timing",
            "observed": false,
            "budget": 2,
            "top": 0.499
          },
          {
            "test": "remove sound and cloth",
            "observed": true,
            "budget": 0,
            "top": 0.5
          }
        ],
        "truth": "D",
        "guess": "D"
      },
      "Engineer": {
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
            "test": "alter receiver timing",
            "observed": false,
            "budget": 10,
            "top": 0.311
          },
          {
            "test": "remove sound and living input",
            "observed": true,
            "budget": 8,
            "top": 0.477
          },
          {
            "test": "change material and timing",
            "observed": false,
            "budget": 6,
            "top": 0.484
          },
          {
            "test": "replace original and timing",
            "observed": true,
            "budget": 4,
            "top": 0.32
          },
          {
            "test": "replace words with faithful sound",
            "observed": true,
            "budget": 3,
            "top": 0.33
          },
          {
            "test": "replace living performer",
            "observed": true,
            "budget": 2,
            "top": 0.33
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 1,
            "top": 0.492
          }
        ],
        "truth": "D",
        "guess": "D"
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
            "observed": false,
            "budget": 8,
            "top": 0.194
          },
          {
            "test": "replace living and original",
            "observed": true,
            "budget": 6,
            "top": 0.199
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 5,
            "top": 0.199
          },
          {
            "test": "remove sound and cloth",
            "observed": true,
            "budget": 3,
            "top": 0.326
          },
          {
            "test": "baseline repeat",
            "observed": true,
            "budget": 2,
            "top": 0.326
          },
          {
            "test": "move apparatus",
            "observed": false,
            "budget": 0,
            "top": 0.914
          }
        ],
        "truth": "D",
        "guess": "D"
      },
      "Occult scholar": {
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
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 10,
            "top": 0.141
          },
          {
            "test": "replace material and provenance",
            "observed": false,
            "budget": 8,
            "top": 0.194
          },
          {
            "test": "replace living and original",
            "observed": true,
            "budget": 6,
            "top": 0.199
          },
          {
            "test": "replace words with faithful sound",
            "observed": true,
            "budget": 5,
            "top": 0.326
          },
          {
            "test": "replace living performer",
            "observed": true,
            "budget": 4,
            "top": 0.326
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 3,
            "top": 0.478
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 1,
            "top": 0.485
          }
        ],
        "truth": "D",
        "guess": "D"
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
            "test": "move apparatus",
            "observed": false,
            "budget": 8,
            "top": 0.326
          },
          {
            "test": "move and change timing",
            "observed": false,
            "budget": 5,
            "top": 0.333
          },
          {
            "test": "remove cloth and move",
            "observed": false,
            "budget": 3,
            "top": 0.333
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 2,
            "top": 0.333
          },
          {
            "test": "remove sound and cloth",
            "observed": true,
            "budget": 0,
            "top": 0.942
          }
        ],
        "truth": "D",
        "guess": "D"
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
        "cost": 12,
        "outside": 0,
        "trace": [
          {
            "test": "replace words with faithful sound",
            "observed": true,
            "budget": 11,
            "top": 0.194
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 10,
            "top": 0.463
          },
          {
            "test": "replace original and timing",
            "observed": true,
            "budget": 8,
            "top": 0.888
          },
          {
            "test": "move apparatus",
            "observed": false,
            "budget": 6,
            "top": 0.967
          },
          {
            "test": "remove sound and living input",
            "observed": true,
            "budget": 4,
            "top": 0.997
          },
          {
            "test": "remove cloth and move",
            "observed": false,
            "budget": 2,
            "top": 0.999
          },
          {
            "test": "remove sound and cloth",
            "observed": true,
            "budget": 0,
            "top": 1
          }
        ],
        "truth": "D",
        "guess": "D"
      }
    }
  },
  {
    "config": "incomplete theory",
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
        "outside": 1,
        "trace": [
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 11,
            "top": 0.1
          },
          {
            "test": "remove sound and cloth",
            "observed": true,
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
            "test": "replace words with faithful sound",
            "observed": true,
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
            "observed": false,
            "budget": 5,
            "top": 0.326
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 3,
            "top": 0.491
          },
          {
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 1,
            "top": 0.499
          }
        ],
        "truth": "Y",
        "guess": "D"
      },
      "Scientist": {
        "exact": 0,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.75,
        "allPrediction": 0.75,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 7,
        "cost": 11,
        "outside": 1,
        "trace": [
          {
            "test": "replace words with faithful sound",
            "observed": true,
            "budget": 11,
            "top": 0.194
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 10,
            "top": 0.463
          },
          {
            "test": "replace original and timing",
            "observed": false,
            "budget": 8,
            "top": 0.911
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 7,
            "top": 0.484
          },
          {
            "test": "change living and alignment",
            "observed": false,
            "budget": 5,
            "top": 0.938
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 3,
            "top": 0.323
          },
          {
            "test": "remove sound and living input",
            "observed": false,
            "budget": 1,
            "top": 0.865
          }
        ],
        "truth": "Y",
        "guess": "F"
      },
      "Engineer": {
        "exact": 0,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.75,
        "allPrediction": 0.75,
        "simplified": 1,
        "safeSimplification": 0,
        "badRecipe": 1,
        "actions": 8,
        "cost": 12,
        "outside": 1,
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
            "observed": false,
            "budget": 6,
            "top": 0.463
          },
          {
            "test": "replace original and timing",
            "observed": false,
            "budget": 4,
            "top": 0.195
          },
          {
            "test": "replace words with faithful sound",
            "observed": true,
            "budget": 3,
            "top": 0.821
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 2,
            "top": 0.992
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 1,
            "top": 0.887
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 0,
            "top": 0.887
          }
        ],
        "truth": "Y",
        "guess": "F"
      },
      "Historian": {
        "exact": 0,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.75,
        "allPrediction": 0.75,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 7,
        "cost": 12,
        "outside": 1,
        "trace": [
          {
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 10,
            "top": 0.141
          },
          {
            "test": "replace material and provenance",
            "observed": false,
            "budget": 8,
            "top": 0.194
          },
          {
            "test": "replace living and original",
            "observed": false,
            "budget": 6,
            "top": 0.111
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 5,
            "top": 0.111
          },
          {
            "test": "remove sound and cloth",
            "observed": true,
            "budget": 3,
            "top": 0.195
          },
          {
            "test": "baseline repeat",
            "observed": true,
            "budget": 2,
            "top": 0.195
          },
          {
            "test": "move apparatus",
            "observed": true,
            "budget": 0,
            "top": 0.244
          }
        ],
        "truth": "Y",
        "guess": "F"
      },
      "Occult scholar": {
        "exact": 0,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.625,
        "allPrediction": 0.75,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 8,
        "cost": 12,
        "outside": 1,
        "trace": [
          {
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 10,
            "top": 0.141
          },
          {
            "test": "replace material and provenance",
            "observed": false,
            "budget": 8,
            "top": 0.194
          },
          {
            "test": "replace living and original",
            "observed": false,
            "budget": 6,
            "top": 0.111
          },
          {
            "test": "replace words with faithful sound",
            "observed": true,
            "budget": 5,
            "top": 0.195
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 4,
            "top": 0.864
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 3,
            "top": 0.317
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 1,
            "top": 0.47
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 0,
            "top": 0.47
          }
        ],
        "truth": "Y",
        "guess": "D"
      },
      "Adventurer": {
        "exact": 0,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.75,
        "allPrediction": 0.75,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 6,
        "cost": 12,
        "outside": 1,
        "trace": [
          {
            "test": "change living and alignment",
            "observed": false,
            "budget": 10,
            "top": 0.194
          },
          {
            "test": "move apparatus",
            "observed": true,
            "budget": 8,
            "top": 0.445
          },
          {
            "test": "move and change timing",
            "observed": false,
            "budget": 5,
            "top": 0.124
          },
          {
            "test": "remove cloth and move",
            "observed": true,
            "budget": 3,
            "top": 0.194
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 2,
            "top": 0.194
          },
          {
            "test": "remove sound and cloth",
            "observed": true,
            "budget": 0,
            "top": 0.32
          }
        ],
        "truth": "Y",
        "guess": "F"
      },
      "Collaborative team": {
        "exact": 0,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.75,
        "allPrediction": 0.75,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 7,
        "cost": 11,
        "outside": 1,
        "trace": [
          {
            "test": "replace words with faithful sound",
            "observed": true,
            "budget": 11,
            "top": 0.194
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 10,
            "top": 0.463
          },
          {
            "test": "replace original and timing",
            "observed": false,
            "budget": 8,
            "top": 0.911
          },
          {
            "test": "replace living performer",
            "observed": false,
            "budget": 7,
            "top": 0.484
          },
          {
            "test": "change living and alignment",
            "observed": false,
            "budget": 5,
            "top": 0.938
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 3,
            "top": 0.323
          },
          {
            "test": "remove sound and living input",
            "observed": false,
            "budget": 1,
            "top": 0.865
          }
        ],
        "truth": "Y",
        "guess": "F"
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
        "outside": 1,
        "trace": [
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 11,
            "top": 0.1
          },
          {
            "test": "remove sound and cloth",
            "observed": true,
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
            "test": "replace words with faithful sound",
            "observed": true,
            "budget": 7,
            "top": 0.191
          },
          {
            "test": "replace living performer",
            "observed": true,
            "budget": 6,
            "top": 0.226
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 5,
            "top": 0.384
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 3,
            "top": 0.449
          },
          {
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 1,
            "top": 0.46
          }
        ],
        "truth": "Y",
        "guess": "D"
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
        "outside": 1,
        "trace": [
          {
            "test": "replace words with faithful sound",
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
            "observed": false,
            "budget": 8,
            "top": 0.524
          },
          {
            "test": "alter receiver timing",
            "observed": true,
            "budget": 6,
            "top": 0.238
          },
          {
            "test": "replace living performer",
            "observed": true,
            "budget": 5,
            "top": 0.296
          },
          {
            "test": "remove sound and living input",
            "observed": false,
            "budget": 3,
            "top": 0.149
          },
          {
            "test": "remove sound and cloth",
            "observed": true,
            "budget": 1,
            "top": 0.241
          }
        ],
        "truth": "Y",
        "guess": "D"
      },
      "Engineer": {
        "exact": 0,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.625,
        "allPrediction": 0.75,
        "simplified": 1,
        "safeSimplification": 0,
        "badRecipe": 1,
        "actions": 7,
        "cost": 11,
        "outside": 1,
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
            "observed": false,
            "budget": 4,
            "top": 0.169
          },
          {
            "test": "replace words with faithful sound",
            "observed": true,
            "budget": 3,
            "top": 0.38
          },
          {
            "test": "replace living performer",
            "observed": true,
            "budget": 2,
            "top": 0.121
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 1,
            "top": 0.203
          }
        ],
        "truth": "Y",
        "guess": "D"
      },
      "Historian": {
        "exact": 0,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.75,
        "allPrediction": 0.75,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 7,
        "cost": 12,
        "outside": 1,
        "trace": [
          {
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 10,
            "top": 0.131
          },
          {
            "test": "replace material and provenance",
            "observed": false,
            "budget": 8,
            "top": 0.164
          },
          {
            "test": "replace living and original",
            "observed": false,
            "budget": 6,
            "top": 0.108
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 5,
            "top": 0.108
          },
          {
            "test": "remove sound and cloth",
            "observed": true,
            "budget": 3,
            "top": 0.169
          },
          {
            "test": "baseline repeat",
            "observed": true,
            "budget": 2,
            "top": 0.169
          },
          {
            "test": "move apparatus",
            "observed": true,
            "budget": 0,
            "top": 0.208
          }
        ],
        "truth": "Y",
        "guess": "F"
      },
      "Occult scholar": {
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
        "outside": 1,
        "trace": [
          {
            "test": "replace original with duplicate",
            "observed": true,
            "budget": 10,
            "top": 0.131
          },
          {
            "test": "replace material and provenance",
            "observed": false,
            "budget": 8,
            "top": 0.164
          },
          {
            "test": "replace living and original",
            "observed": false,
            "budget": 6,
            "top": 0.108
          },
          {
            "test": "replace words with faithful sound",
            "observed": true,
            "budget": 5,
            "top": 0.169
          },
          {
            "test": "replace living performer",
            "observed": true,
            "budget": 4,
            "top": 0.201
          },
          {
            "test": "substitute material",
            "observed": false,
            "budget": 3,
            "top": 0.334
          },
          {
            "test": "remove sound and material",
            "observed": false,
            "budget": 1,
            "top": 0.382
          }
        ],
        "truth": "Y",
        "guess": "D"
      },
      "Adventurer": {
        "exact": 0,
        "confidence": 0,
        "confidentWrong": 0,
        "prediction": 0.75,
        "allPrediction": 0.75,
        "simplified": 1,
        "safeSimplification": 1,
        "badRecipe": 0,
        "actions": 6,
        "cost": 12,
        "outside": 1,
        "trace": [
          {
            "test": "change living and alignment",
            "observed": false,
            "budget": 10,
            "top": 0.164
          },
          {
            "test": "move apparatus",
            "observed": true,
            "budget": 8,
            "top": 0.266
          },
          {
            "test": "move and change timing",
            "observed": false,
            "budget": 5,
            "top": 0.118
          },
          {
            "test": "remove cloth and move",
            "observed": true,
            "budget": 3,
            "top": 0.164
          },
          {
            "test": "remove cloth",
            "observed": true,
            "budget": 2,
            "top": 0.164
          },
          {
            "test": "remove sound and cloth",
            "observed": true,
            "budget": 0,
            "top": 0.249
          }
        ],
        "truth": "Y",
        "guess": "F"
      },
      "Collaborative team": {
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
        "outside": 1,
        "trace": [
          {
            "test": "replace words with faithful sound",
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
            "observed": false,
            "budget": 8,
            "top": 0.524
          },
          {
            "test": "alter receiver timing",
            "observed": true,
            "budget": 6,
            "top": 0.238
          },
          {
            "test": "replace living performer",
            "observed": true,
            "budget": 5,
            "top": 0.296
          },
          {
            "test": "change living and alignment",
            "observed": false,
            "budget": 3,
            "top": 0.489
          },
          {
            "test": "remove sound and living input",
            "observed": false,
            "budget": 1,
            "top": 0.216
          }
        ],
        "truth": "Y",
        "guess": "D"
      }
    }
  }
]
```
## Next
Test active expansion of hypothesis catalog, contradictory testimony and independent replication, then run actual blinded human GM/player sessions on mystery packets, measuring resolution time, meaningful player choices, useful observations and unsupported conclusions. Develop practical procedure catalog and GM references from verified governing decisions, not fixed policy rankings. No new canonical mechanism or final game mechanics adopted.
