// Node: node ancient.mjs. No dependencies. Synthetic, noncanonical SA-08 fixture.
// design/magic/ancient-adaptive-preparedness.md blob eed16958fc6ba056d1621a0ffaed2cbd2e7004db
// A custodian seeks continued contact with a remote archive. Humans seek
// destruction of its local anchor. Either, both, or neither may succeed.
// Units and ticks are test constraints only. No probabilities or player rules.
import assert from 'node:assert/strict';
const plans = { concentrated: ['A1','A2'], diverse: ['A1','B1'], none: [] };
const routes = { A1: ['north','grid'], A2: ['north','grid'], B1: ['south','grid'] };
function run({ plan='diverse', funds=3, failed=[], report=0, witness=true,
               technique=true, fragment=true, aligned=true, preferred='B1',
               policy='contact', deadline=1 }={}) {
  const prepared = plans[plan];
  const sunk = prepared.length;
  assert(funds >= sunk);
  // The novel composition destroys the local anchor at t=0. Its effects
  // remain independent of what the custodian subsequently sees or does.
  const destroyed = technique && fragment && aligned;
  const viable = prepared.filter(r => routes[r].every(x => !failed.includes(x)) && !failed.includes(r));
  const received = report !== null && report <= deadline;
  // No telemetry about backup viability. A witness can report the demonstration
  // but cannot tell which of its physical conditions were necessary.
  const evidence = !received ? 'unknown' : !destroyed ? 'intact' : witness ? 'novel loss' : 'loss';
  const triggered = ['loss','novel loss'].includes(evidence);
  const chosen = triggered && policy==='contact' && funds>sunk ?
    (prepared.includes(preferred) ? preferred : prepared[0]) : undefined;
  const spent = sunk + Number(Boolean(chosen));
  const connected = !destroyed || viable.includes(chosen);
  const result = { destroyed, evidence, investigate:evidence==='novel loss' && policy==='study',
    chosen:chosen ?? null, attemptedAt:chosen ? report : null, connected,
    untriedViable:viable.filter(r=>r!==chosen), spent, remaining:funds-spent };
  assert(result.remaining >= 0);
  return result;
}
let count=0;
function check(label, inputs, expected) {
  const result=run(inputs);
  for (const key of Object.keys(expected)) assert.deepEqual(result[key],expected[key],label+' '+key);
  count++;
  console.log(label,JSON.stringify(result));
}
for (const plan of ['concentrated','diverse']) {
  const split=plan==='diverse';
  check(plan+' north loss',{plan, failed:['north']},
    {destroyed:true,connected:split,spent:3,attemptedAt:0,untriedViable:[]});
  check(plan+' grid loss',{plan, failed:['grid']},
    {destroyed:true,connected:false,spent:3,untriedViable:[]});
  check(plan+' wrong southern forecast',{plan, failed:['south']},
    {destroyed:true,connected:!split,spent:3,untriedViable:[split?'A1':'A2'],remaining:0});
}
check('no observer',{report:null},{destroyed:true,evidence:'unknown',chosen:null,connected:false,spent:2});
check('late report',{report:2},{evidence:'unknown',connected:false,chosen:null});
check('last timely report',{report:1},{attemptedAt:1,connected:true,destroyed:true});
check('no backup',{plan:'none'},{chosen:null,spent:0,destroyed:true,connected:false});
check('no activation funds',{funds:2},{chosen:null,spent:2,connected:false,untriedViable:['A1','B1']});
for (const key of ['aligned','fragment','technique']) {
  check('missing '+key,{[key]:false},{destroyed:false,connected:true,chosen:null,evidence:'intact'});
}
check('study witnessed anomaly',{policy:'study'},{investigate:true,chosen:null,connected:false,destroyed:true});
check('loss alone',{policy:'study',witness:false},{investigate:false,evidence:'loss',connected:false});
check('hidden composition',{policy:'study',report:null},{investigate:false,evidence:'unknown',destroyed:true});
assert.deepEqual(run({report:null,policy:'study'}).evidence,run({report:null,aligned:false,policy:'study'}).evidence);
console.log(count+' cases passed plus one hidden-state evidence comparison');
