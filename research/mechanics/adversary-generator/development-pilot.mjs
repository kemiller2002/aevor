// Illustrative author-facing developmental graph. Costs are synthetic opportunity units; no new game currency.
// Coordinates localForce and reach are independent diagnostic values, not game ratings.
const graph={
  "status": "illustrative developmental graph; not canon or Resolve prices",
  "nodes": {
    "base": {
      "capabilities": [
        "ordinary mobility"
      ],
      "localForce": 2,
      "reach": 1
    },
    "reinforced": {
      "capabilities": [
        "ordinary mobility",
        "reinforced body"
      ],
      "localForce": 6,
      "reach": 1
    },
    "plateau": {
      "capabilities": [
        "ordinary mobility",
        "reinforced body",
        "maximum local reinforcement"
      ],
      "localForce": 8,
      "reach": 1
    },
    "adaptation": {
      "capabilities": [
        "ordinary mobility",
        "environmental sensing"
      ],
      "localForce": 3,
      "reach": 2
    },
    "prepared": {
      "capabilities": [
        "ordinary mobility",
        "environmental sensing",
        "crossing preparation"
      ],
      "localForce": 4,
      "reach": 3
    },
    "reconfigured": {
      "capabilities": [
        "environmental sensing",
        "crossing preparation"
      ],
      "localForce": 3,
      "reach": 3
    },
    "expanded": {
      "capabilities": [
        "environmental sensing",
        "conditional planar access"
      ],
      "localForce": 5,
      "reach": 8
    },
    "stable": {
      "capabilities": [
        "ordinary mobility",
        "reinforced body",
        "maximum local reinforcement",
        "stable local specialization"
      ],
      "localForce": 8,
      "reach": 1,
      "terminal": true
    },
    "distributed": {
      "capabilities": [
        "environmental sensing",
        "conditional planar access",
        "distributed manifestation"
      ],
      "localForce": 5,
      "reach": 12,
      "terminal": true
    }
  },
  "edges": [
    {
      "id": "rapid",
      "from": "base",
      "to": "reinforced",
      "cost": 1,
      "gains": [
        "reinforced body"
      ],
      "loses": [],
      "learns": [
        "reinforcement method"
      ]
    },
    {
      "id": "plateau",
      "from": "reinforced",
      "to": "plateau",
      "cost": 1,
      "gains": [
        "maximum local reinforcement"
      ],
      "loses": [],
      "learns": [
        "reinforcement limit"
      ]
    },
    {
      "id": "specialize",
      "from": "plateau",
      "to": "stable",
      "cost": 1,
      "gains": [
        "stable local specialization"
      ],
      "loses": [],
      "learns": []
    },
    {
      "id": "slow",
      "from": "base",
      "to": "adaptation",
      "cost": 2,
      "gains": [
        "environmental sensing"
      ],
      "loses": [],
      "learns": [
        "environmental method"
      ]
    },
    {
      "id": "prepare",
      "from": "adaptation",
      "to": "prepared",
      "cost": 2,
      "gains": [
        "crossing preparation"
      ],
      "loses": [],
      "learns": [
        "crossing requirements"
      ]
    },
    {
      "id": "sacrifice",
      "from": "plateau",
      "to": "reconfigured",
      "cost": 2,
      "gains": [
        "environmental sensing",
        "crossing preparation"
      ],
      "loses": [
        "ordinary mobility",
        "reinforced body",
        "maximum local reinforcement"
      ],
      "learns": [
        "crossing requirements"
      ]
    },
    {
      "id": "expand-slow",
      "from": "prepared",
      "to": "expanded",
      "cost": 3,
      "gains": [
        "conditional planar access"
      ],
      "loses": [
        "ordinary mobility",
        "crossing preparation"
      ],
      "learns": [
        "conditional access method"
      ]
    },
    {
      "id": "expand-switch",
      "from": "reconfigured",
      "to": "expanded",
      "cost": 4,
      "gains": [
        "conditional planar access"
      ],
      "loses": [
        "crossing preparation"
      ],
      "learns": [
        "conditional access method"
      ]
    },
    {
      "id": "distribute",
      "from": "expanded",
      "to": "distributed",
      "cost": 4,
      "gains": [
        "distributed manifestation"
      ],
      "loses": [],
      "learns": [
        "distributed method"
      ]
    }
  ]
};
function enumerate(graph, budget){
 const outcomes=[];
 function visit(state,spent,history,knowledge){
   outcomes.push({state,spent,history,knowledge:[...knowledge].sort(),capabilities:graph.nodes[state].capabilities});
   for(const e of graph.edges.filter(e=>e.from===state)){
     if(spent+e.cost>budget)continue;
     if(history.includes(e.id))throw Error("repeat transition");
     visit(e.to,spent+e.cost,[...history,e.id],new Set([...knowledge,...e.learns]));
   }
 }
 visit("base",0,[],new Set(["ordinary competence"]));
 return outcomes;
}
function verify(graph){
 const a=(ok,m)=>{if(!ok)throw Error(m)};
 for(const [id,n] of Object.entries(graph.nodes)){a(n.capabilities.every(v=>typeof v==="string"),"invalid capability "+id);}
 a(new Set(graph.edges.map(e=>e.id)).size===graph.edges.length,"duplicate edge");
 for(const e of graph.edges){a(graph.nodes[e.from]&&graph.nodes[e.to]&&Number.isInteger(e.cost)&&e.cost>0,"bad edge");const old=new Set(graph.nodes[e.from].capabilities),now=new Set(graph.nodes[e.to].capabilities);a(JSON.stringify([...old].filter(v=>!now.has(v)).sort())===JSON.stringify([...e.loses].sort()),"loss mismatch "+e.id);a(JSON.stringify([...now].filter(v=>!old.has(v)).sort())===JSON.stringify([...e.gains].sort()),"gain mismatch "+e.id);}
 const visited=new Set(),active=new Set();
 function dfs(n){a(!active.has(n),"cycle");if(visited.has(n))return;active.add(n);for(const e of graph.edges.filter(x=>x.from===n))dfs(e.to);active.delete(n);visited.add(n)}
 dfs("base");a(visited.size===Object.keys(graph.nodes).length,"unreachable node");for(const id of Object.keys(graph.nodes).filter(n=>graph.nodes[n].terminal))a(!graph.edges.some(e=>e.from===id),"terminal has outgoing edge");
 return true;
}
verify(graph);
const summary=[1,2,4,7,8,11,12].map(budget=>{let o=enumerate(graph,budget);return {budget,reachableHistories:o.length,states:[...new Set(o.map(x=>x.state))],maxLocalForce:Math.max(...o.map(x=>graph.nodes[x.state].localForce)),maxReach:Math.max(...o.map(x=>graph.nodes[x.state].reach))}});
const paths=enumerate(graph,12);const switchPath=paths.find(x=>x.state==="distributed"&&x.history.includes("sacrifice"));if(!switchPath||switchPath.capabilities.includes("reinforced body")||!switchPath.knowledge.includes("reinforcement method"))throw Error("transition regression");
const copy=JSON.parse(JSON.stringify(graph));copy.edges.find(e=>e.id==="sacrifice").loses=[];let rejected=false;try{verify(copy)}catch{rejected=true}if(!rejected)throw Error("invalid sacrifice accepted");
console.log(JSON.stringify({summary,switchPath,invalidSacrificeRejected:rejected},null,2));
