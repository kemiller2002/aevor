// node handoff/effects-test.mjs [--json] • synthetic only, no human validation
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {cards,encounter,extend,reward,privateDraw,play} from './effects.mjs'
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const plan=JSON.parse(read('card-cases.json'))
const hashes=Object.fromEntries(['../guide.txt','../cards.json','card-cases.json','effects.mjs','effects-test.mjs'].map(file=>
 [file,createHash('sha256').update(read(file)).digest('hex')]))
assert.equal(hashes['../cards.json'],plan.sources['cards.json'])
// Positive context, change for negative, expected effect. These are explicit
// interpretations of the named examples, not universal grants of fictional facts.
const agency=[
 [{window:'final',total:13},{settled:true},{total:18}],
 [{window:'initial',raw:12,total:14,replacement:4},{window:'paid'},{total:6,raw:4,window:'extensions'}],
 [{knownWeakness:true},{knownWeakness:false},{mod:9}],
 [{distraction:-2,mod:0},{distraction:0,lostGrip:true},{distraction:0,mod:2}],
 [{window:'final',paidDice:1,total:22,target:25},{paidDice:0,canceled:1},{total:25}],
 [{routes:[{name:'office',risk:3},{name:'quay',risk:2}]},{routes:null},{answer:'quay'}],
 [{window:'consequence',padding:true,severity:2},{settled:true},{severity:1}],
 [{window:'consequence',failedManeuver:true,scrape:true},{reverseFailure:true},{scrape:false}],
 [{window:'threat',nearCover:'crate'},{nearCover:null},{position:'crate'}],
 [{window:'threat',push:true,brace:true},{brace:false},{push:false}],
 [{window:'threat',reachable:true,falling:true},{reachable:false},{falling:false,acted:['H'],interrupted:['H']}],
 [{window:'consequence',victim:'L',severity:1,reachable:true},{pending:false},{victim:'H'}],
 [{opening:true},{opening:false},{acted:['H'],action:'pull'}],
 [{exit:'quay'},{exit:null},{answer:'quay'}],
 [{compatibleStep:'rope'},{compatibleStep:null},{position:'rope'}],
 [{rail:true,disadvantage:true},{rail:false},{advantage:true,disadvantage:false}],
 [{audible:true},{audible:false},{guardDistracted:true}],
 [{window:'threat',clearStep:true,engaged:true},{pending:false},{engaged:false}],
 [{priorPossible:true},{priorPossible:false},{clerk:'acquaintance'}],
 [{ordinaryAvailable:'pencil',gear:[]},{ordinaryAvailable:null},{gear:['pencil']}],
 [{visitPossible:true},{visitPossible:false},{visitedDock:true}],
 [{crowd:true},{crowd:false},{position:'among workers'}],
 [{rumorChannel:'dock gossip'},{rumorChannel:null},{answer:'dock gossip'}],
 [{obligation:'escort'},{obligation:null},{invoked:'escort'}],
 [{scrapeSeen:true,shiftSeen:true},{shiftSeen:false},{answer:'scrape matches shift'}],
 [{question:'inconsistency',mismatch:'marks'},{question:'identity'},{answer:'marks'}],
 [{experience:'worn belt'},{experience:null},{answer:'worn belt'}],
 [{visibleTension:'clenched hands'},{visibleTension:null},{answer:'clenched hands'}],
 [{categoryRequested:true},{categoryRequested:false},{answer:'alignment data'}],
 [{edgeStops:2},{edgeStops:0},{answer:'echo seems confined to floor'}],
 [{canHelp:true,target:15},{stack:true},{mod:7,target:18,cooperation:'H',acted:['H']}],
 [{compatible:true},{window:'resolved'},{sequence:['whistle','pull']}],
 [{window:'threat',reachable:true,interruption:true},{pending:false},{interruption:false}],
 [{window:'consequence',panic:2},{pending:false},{panic:1}],
 [{optionalTool:true,substitute:'paper'},{optionalTool:false},{tool:'paper'}],
 [{window:'threat',intervener:'I',gateReachable:true,closureWorks:true},{pending:false,escaped:true},
  {acted:['I'],interrupted:['I'],gateClosed:true,escaped:false,pending:false}]
]
const stateKeys='window total raw replacement mod distraction paidDice target severity failedManeuver scrape push falling victim opening disadvantage engaged gear interruption panic intervener pending settled escaped'.split(' ')
function agencyTrial(i,id,yes){
 const [context,negative,delta]=agency[i]
 const extra=id==='A14'?'A20':'A14'
 const start={lead:[11,12,17,31,32,33,36].includes(i+1)?'L':'H',window:'before',pending:true,
  target:18,baseTarget:18,mod:2,hands:{H:[id,extra],L:[],I:[]},used:[],acted:[],interrupted:[],
  discard:[],facts:{exit:'quay',ordinaryAvailable:'pencil'},private:{identity:'sealed'},gear:[]}
 for(const [k,v] of Object.entries({...context,...(!yes&&negative)}))(stateKeys.includes(k)?start:start.facts)[k]=v
 const attempt=patch=>play({...structuredClone(start),...patch},'H',id)
 const expected=yes?{...start,...delta,used:['H'],hands:{H:[extra],L:[],I:[]},discard:[id]}:start
 const observed=attempt({})
 assert.deepEqual(play(structuredClone(start),'L',id),start)
 if(yes){
  const retry={...observed,window:'before'}
  assert.deepEqual(play(structuredClone(retry),'H',extra),retry)
  assert.equal(play({...retry,lead:'H',used:[]},'H',extra).discard.length,2)
  const target=[11,12,17,31,32,33].includes(i+1)?'Ally':[34,36].includes(i+1)?'Self or ally':'Self'
  assert.equal(cards[id].fields[2].split('.')[0],target)
  if(target!=='Self or ally'){
   const invalid={...start,lead:target==='Self'?'L':'H'}
   assert.deepEqual(play(structuredClone(invalid),'H',id),invalid)
  }
  assert.deepEqual(attempt({window:'late'}),{...start,window:'late'})
  if(['A11','A13','A31'].includes(id))assert.deepEqual(attempt({acted:['H']}),{...start,acted:['H']})
  if(id==='A31'){
   const ordinary={...start,active:'W19',intent:'assist',acted:['H']}
   const plus={...observed,active:'W19',intent:'assist'}
   const margin=s=>encounter(s,10).total-s.target
   assert.equal(margin(ordinary),0)
   assert.equal(margin(plus),2)
   assert.equal(plus.hands.L.length,0)
   assert.deepEqual(attempt({cooperation:'I'}),{...start,cooperation:'I'})
  }
  if(id==='A26')assert.equal(attempt({facts:{question:'inconsistency'}}).answer,'none')
  if(id==='A36'){
   for(const patch of [{acted:['I']},{interrupting:true},{interrupted:['I']},{facts:{gateReachable:false}}])
    assert.deepEqual(attempt(patch),{...start,...patch})
   assert.deepEqual(attempt({acted:['H']}),{...expected,acted:['H','I']})
   const open=attempt({facts:{...start.facts,closureWorks:false}})
   assert.deepEqual([open.escaped,open.pending,open.gateClosed],[false,true,false])
  }
 }
 return {start,expected,observed}
}
const intents='detect observer|exploit opportunity|address threat|shared interest|maintain protection|investigate uncertainty|invoke obligation|prepare|coordinate|resist pressure|protect others|exploit mistake|detect interference|environmental knowledge|alternate approach|avoid confrontation|interrupt|accept greater consequence|assist|exploit vulnerability|gather information|interpret anomaly|reposition|withdraw or recover'.split('|')
const misses='tie|demand|catalog|disarm|copy|force|buy|attack|read|give|hide|state truth|swim|decipher|repeat|challenge|observe|accept greater consequence|watch|test wall|tie|copy|stay|assault'.split('|')
function encounterTrial(i,id,yes,c){
 const gamble=id==='W18'
 const start={active:id,intent:(yes?intents:misses)[i],mod:2,target:18,risk:'time',
  ...(gamble?{stake:'ledger',acceptedBeforeRoll:yes}:{})}
 const bonus=yes?(gamble?5:3):0
 const expected={...start,raw:13,total:15+bonus,risk:gamble&&yes?'ledger':'time'}
 const observed=encounter(structuredClone(start),13)
 const high={...start,target:30}
 assert.equal(extend(encounter(high,15),8).total,25+bonus)
 const draws=[]
 for(const kind of c.reward.split(', ')){
  const settled={...observed,total:18,kind,settled:true,meaningful:true,task:'new',solved:[],agency:['A01','A02'],
   lead:'L',hands:{L:[],H:[]},discard:[]}
  const won=reward(structuredClone(settled))
  assert.deepEqual(won,{...settled,solved:['new'],agency:['A02'],hands:{L:['A01'],H:[]}})
  assert.deepEqual(reward(structuredClone(won)),won)
  for(const bad of [{total:17},{settled:false},{meaningful:false}])
   assert.deepEqual(reward({...structuredClone(settled),...bad}),{...settled,...bad})
  assert.deepEqual(reward({...settled,kind:'unlisted'}),{...settled,kind:'unlisted',solved:['new']})
  const certain={...settled,certain:true,total:null,hands:{L:['A03','A04','A05'],H:[]},trim:'A04'}
  assert.deepEqual(reward(structuredClone(certain)),{...certain,solved:['new'],agency:['A02'],
    hands:{L:['A03','A05','A01'],H:[]},discard:['A04']})
  draws.push({kind,lead:won.hands.L,helper:won.hands.H})
 }
 return {start,expected,observed,draws}
}
const evidence={
 Resonance:'signal chalkAccessible anchored canNegotiate guideSlipping doubleOutline debtorKnowsSignal quiet sharedFrame interference lightSpills ambiguousSignal localContact matchingSample alternateAccess asleep unfinishedStroke beltCorrelation compatibleTraces alignedGuide reportSent translucentBoundary returnCurrent exposure',
 Legacy:'tipDelivered rescuedWitnessPromised unpaidClaim familiesInContact risingRentOnShelter clerkHasCarbon caretakerPromised maintainedGuide sharedHearing reformBeforeBoard localWages mistakeShared clerkKnowsEvidence oldContactHasAddress notesRetained truce crewKnowsRisk copyPreserved jointEvacuation gateAccessible accountShared comparisonData copyKnown shipmentScheduled'
}
const results={
 Resonance:'observerNoticed chalkRevealed connectionPersists sharedInterest traceUnstable gapUnderstood debtRecognized - tracesIntersect traceResisted marksLit observerMisread localIntervention traceRecognized approachRevealed - strokeBroken linkUnderstood outlineStrengthened barrierOpen reportReceived secondFloorSeen influenceReversed -',
 Legacy:'interestRenewed testimonyGiven claimResurfaced shelterCoordinated agreementThreatened carbonChecked promiseHonored guideStable witnessesMeet reformBlocked shopsSupported falseReputation evidenceSubmitted letterReceived surveyProposed pursuitFades routineChanged copyUseful allianceStronger newRoute reputationSpreads modelImproved leverageShifted shipmentDeparted'
}
function privateTrial(i,id,yes,purpose){
 const res=purpose==='Resonance',closed=res&&!yes&&['W01','W03','W21','W22'].includes(id)
 const basis=evidence[purpose].split(' ')[i],change=results[purpose].split(' ')[i]
 const start={active:i?'W01':'W02',world:[id,'W03'===id?'W04':'W03'],worldDiscard:[],
  live:!closed,exposed:true,operation:'trace',seen:[],lasting:true,sectionEnd:!res,legacyUsed:false,
  facts:{[basis]:yes},public:{injury:'burn',rescued:true},private:{priorDetection:true,awake:id==='W16'&&!yes}}
 const run=patch=>privateDraw({...structuredClone(start),...patch},purpose)
 const expected=closed?start:{...start,world:start.world.slice(1),worldDiscard:[id],
  ...(res?{seen:['trace']}:{legacyUsed:true}),
  private:{...start.private,...(yes&&change!=='-'?{[change]:true}:{})}}
 const observed=run({})
 assert.deepEqual(privateDraw(structuredClone(observed),purpose),observed)
 for(const patch of res?[{exposed:false},{live:false}]:[{sectionEnd:false},{lasting:false}])
  assert.deepEqual(run(patch),{...start,...patch})
 if(closed)assert.deepEqual(run({live:true}),{...start,live:true,seen:['trace'],worldDiscard:[id],world:start.world.slice(1)})
 if(res&&yes&&id==='W01'){
  const severed=run({sever:true})
  assert.equal(severed.private.observerNoticed,true)
  assert.equal(severed.live,false)
  assert.deepEqual(privateDraw({...severed,operation:'later'},purpose),{...severed,operation:'later'})
 }
 return {start,expected,observed}
}
const rows=[]
for(const c of plan.cases){
 const {id,operation}=c,i=Number(id.slice(1))-1,fields=cards[id].fields
 assert.equal(c.effect,fields[operation==='Agency'?1:fields.indexOf(operation)+1])
 if(c.reward)assert.equal(c.reward,fields[3])
 for(const sign of ['positive','negative']){
  const yes=sign==='positive'
  const trial=operation==='Agency'?agencyTrial(i,id,yes):operation==='Encounter'?encounterTrial(i,id,yes,c):privateTrial(i,id,yes,operation)
  assert.deepEqual(trial.observed,trial.expected,[id,operation,sign].join(' '))
  rows.push({id,operation,sign,scenario:c[sign],effect:c.effect,...trial})
 }
}
assert.equal(new Set(rows.map(r=>r.id+r.operation+r.sign)).size,216)
assert.equal(rows.length,216)
if(process.argv.includes('--json'))console.log(JSON.stringify({hashes,rows},null,2))
else console.log('Synthetic effects PASS • 36 Agency + 24 each Encounter, Resonance and Legacy • 216 signed cases. Use --json for snapshots and source hashes.')
