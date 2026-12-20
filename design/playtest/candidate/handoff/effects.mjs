// Bounded synthetic transitions for the printed Warehouse cases. The facilitator
// supplies observable facts and feasibility. No English parser or hidden oracle.
import {readFileSync} from 'node:fs'
export const cards=Object.fromEntries(JSON.parse(readFileSync(new URL('../cards.json',import.meta.url))).map(c=>[c.id,c]))
const number=id=>Number(id.slice(1))-1
const triggers=[
 'detect observer','exploit opportunity','address threat','shared interest','maintain protection','investigate uncertainty',
 'invoke obligation','prepare','coordinate','resist pressure','protect others','exploit mistake',
 'detect interference','environmental knowledge','alternate approach','avoid confrontation','interrupt','accept greater consequence',
 'assist','exploit vulnerability','gather information','interpret anomaly','reposition','withdraw or recover'
]
export function encounter(s,raw){
 const [bonus]=cards[s.active].fields[1].split(' ')
 const qualifies=s.intent===triggers[number(s.active)] && (s.active!=='W18'||(s.stake && s.acceptedBeforeRoll))
 return {...s,total:s.mod+raw+(qualifies?Number(bonus):0),raw,
  risk:qualifies&&s.active==='W18'?s.stake:s.risk}
}
export function extend(s,raw){
 if(s.settled || s.declined || s.total>=s.target || s.raw<15)return s
 return {...s,total:s.total+raw,raw}
}
export function reward(s){
 const listed=cards[s.active].fields[3].split(', ')
 if(!s.settled || !s.meaningful || !(s.certain||s.total>=s.target||(s.agreedBeforeRoll&&s.costPaid&&s.achievement==="full"))||s.solved.includes(s.task))return s
 const next=structuredClone(s)
 next.solved.push(s.task)
 if(!listed.includes(s.kind))return next
 if(next.agency.length){
  const hand=next.hands[next.lead]
  const id=next.agency[0]
  if(Object.values(next.hands).flat().includes(id)||next.agency.slice(1).includes(id)||next.discard.includes(id))throw Error('Duplicate Agency draw')
  hand.push(next.agency.shift())
  if(hand.length>3){
   if(!hand.includes(s.trim))throw Error('Choose one card to discard after drawing')
   next.discard.push(hand.splice(hand.indexOf(s.trim),1)[0])
  }
 }
 return next
}

// Each line states a concrete prerequisite and its permitted change in the
// private record. Only apply after drawing. Existing settled history is separate.
const resonance=[
 ['signal','observerNoticed'],['chalkAccessible','chalkRevealed'],['anchored','connectionPersists'],
 ['canNegotiate','sharedInterest'],['guideSlipping','traceUnstable'],['doubleOutline','gapUnderstood'],
 ['debtorKnowsSignal','debtRecognized'],['quiet',null],['sharedFrame','tracesIntersect'],
 ['interference','traceResisted'],['lightSpills','marksLit'],['ambiguousSignal','observerMisread'],
 ['localContact','localIntervention'],['matchingSample','traceRecognized'],['alternateAccess','approachRevealed'],
 ['asleep',null],['unfinishedStroke','strokeBroken'],['beltCorrelation','linkUnderstood'],
 ['compatibleTraces','outlineStrengthened'],['alignedGuide','barrierOpen'],['reportSent','reportReceived'],
 ['translucentBoundary','secondFloorSeen'],['returnCurrent','influenceReversed'],['exposure',null]
]
const legacy=[
 ['tipDelivered','interestRenewed'],['rescuedWitnessPromised','testimonyGiven'],['unpaidClaim','claimResurfaced'],
 ['familiesInContact','shelterCoordinated'],['risingRentOnShelter','agreementThreatened'],['clerkHasCarbon','carbonChecked'],
 ['caretakerPromised','promiseHonored'],['maintainedGuide','guideStable'],['sharedHearing','witnessesMeet'],
 ['reformBeforeBoard','reformBlocked'],['localWages','shopsSupported'],['mistakeShared','falseReputation'],
 ['clerkKnowsEvidence','evidenceSubmitted'],['oldContactHasAddress','letterReceived'],['notesRetained','surveyProposed'],
 ['truce','pursuitFades'],['crewKnowsRisk','routineChanged'],['copyPreserved','copyUseful'],
 ['jointEvacuation','allianceStronger'],['gateAccessible','newRoute'],['accountShared','reputationSpreads'],
 ['comparisonData','modelImproved'],['copyKnown','leverageShifted'],['shipmentScheduled','shipmentDeparted']
]
export function privateDraw(s,purpose){
 const res=purpose==='Resonance'
 if(res?(!s.live||!s.exposed||s.seen.includes(s.operation)):
   (purpose!=='Legacy'||!s.sectionEnd||!s.lasting||s.legacyUsed))return s
 const next=structuredClone(s)
 if(res)next.seen.push(s.operation)
 else next.legacyUsed=true
 // Input queue includes any previously reshuffled discards in draw order.
 if(next.world.length){
  const id=next.world.shift()
  if(id===s.active||next.world.includes(id)||next.worldDiscard.includes(id))throw Error('Duplicate World draw')
  next.worldDiscard.push(id)
  const [basis,change]=(res?resonance:legacy)[number(id)]
  if(change && s.facts[basis]===true)next.private[change]=true
 }
 if(res&&s.sever)next.live=false
 return next
}

// Resolve one response, then check the next proposal against the resulting
// snapshot. Facts are trusted GM observations. Information never reads secrets.
function effect(id,s,h){
 const f=s.facts,ally=h!==s.lead,free=actor=>!s.acted.includes(actor)
 const before=s.window==='before', threat=s.window==='threat'&&s.pending
 const harm=s.window==='consequence'&&s.pending
 const short=s.window==='final'&&s.total<s.target
 switch(id){
  case 'A01':return short&&{total:s.total+5}
  case 'A02':return s.window==='initial'&&s.replacement>=1&&s.replacement<=20&&
   {total:s.total-s.raw+s.replacement,raw:s.replacement,window:'extensions'}
  case 'A03':return before&&f.knownWeakness&&{mod:s.mod+7}
  case 'A04':return before&&s.distraction<0&&{mod:s.mod-s.distraction,distraction:0}
  case 'A05':return short&&s.paidDice>0&&{total:s.total+3}
  case 'A06':return before&&f.routes?.length===2&&{answer:f.routes.slice().sort((a,b)=>a.risk-b.risk)[0].name}
  case 'A07':return harm&&(s.victim??s.lead)===h&&f.padding&&s.severity>0&&{severity:s.severity-1}
  case 'A08':return harm&&(s.victim??s.lead)===h&&s.failedManeuver&&s.scrape&&!f.reverseFailure&&{scrape:false}
  case 'A09':return threat&&f.nearCover&&{position:f.nearCover}
  case 'A10':return threat&&s.push&&f.brace&&{push:false}
  case 'A11':return ally&&threat&&free(h)&&!s.interrupting&&!s.interrupted.includes(h)&&f.reachable&&s.falling&&
   {falling:false,acted:[...s.acted,h],interrupted:[...s.interrupted,h]}
  case 'A12':return ally&&harm&&(s.severity>0||s.scrape)&&f.reachable&&s.victim===s.lead&&{victim:h}
  case 'A13':return before&&s.opening&&free(h)&&{acted:[...s.acted,h],action:'pull'}
  case 'A14':return before&&f.exit&&{answer:f.exit}
  case 'A15':return before&&f.compatibleStep&&{position:f.compatibleStep}
  case 'A16':return before&&f.rail&&s.disadvantage&&{disadvantage:false,advantage:true}
  case 'A17':return before&&ally&&f.audible&&{guardDistracted:true}
  case 'A18':return threat&&s.engaged&&f.clearStep&&{engaged:false}
  case 'A19':return before&&f.priorPossible&&{clerk:'acquaintance'}
  case 'A20':return before&&f.ordinaryAvailable&&!s.lost?.includes(f.ordinaryAvailable)&&!s.gear.includes(f.ordinaryAvailable)&&{gear:[...s.gear,f.ordinaryAvailable]}
  case 'A21':return before&&f.visitPossible&&{visitedDock:true}
  case 'A22':return before&&f.crowd&&{position:'among workers'}
  case 'A23':return before&&f.rumorChannel&&{answer:f.rumorChannel}
  case 'A24':return before&&f.obligation&&{invoked:f.obligation}
  case 'A25':return before&&f.scrapeSeen&&f.shiftSeen&&{answer:'scrape matches shift'}
  case 'A26':return before&&f.question==='inconsistency'&&{answer:f.mismatch??'none'}
  case 'A27':return before&&f.experience&&{answer:f.experience}
  case 'A28':return before&&f.visibleTension&&{answer:f.visibleTension}
  case 'A29':return before&&f.categoryRequested&&{answer:'alignment data'}
  case 'A30':return before&&f.edgeStops>=2&&{answer:'echo seems confined to floor'}
  case 'A31':return before&&ally&&free(h)&&f.canHelp&&s.cooperation==null&&!f.stack&&
    {mod:s.mod+5,target:s.baseTarget,cooperation:h,acted:[...s.acted,h]}
  case 'A32':return before&&ally&&f.compatible&&{sequence:['whistle','pull']}
  case 'A33':return threat&&ally&&f.reachable&&s.interruption&&{interruption:false}
  case 'A34':return harm&&s.panic>0&&{panic:s.panic-1}
  case 'A35':return before&&f.optionalTool&&f.substitute&&{tool:f.substitute}
  case 'A36':{
   const actor=s.intervener
   if(!threat||!s.hands[actor]||!free(actor)||!f.gateReachable||s.interrupting||s.interrupted.includes(actor))return
   return {acted:[...s.acted,actor],interrupted:[...s.interrupted,actor],
    gateClosed:f.closureWorks,escaped:false,pending:!f.closureWorks}
  }
 }
}
export function play(s,holder,id){
 if(s.settled||!s.hands[holder]?.includes(id)||s.used.includes(holder))return s
 const target=cards[id]?.fields[2]?.split('.')[0]
 if(!['Self','Ally','Self or ally'].includes(target))return s
 if(target==='Self'&&s.lead!==holder||target==='Ally'&&s.lead===holder)return s
 const patch=effect(id,s,holder)
 if(!patch)return s
 const next=structuredClone(s)
 next.used.push(holder)
 next.hands[holder].splice(next.hands[holder].indexOf(id),1)
 next.discard.push(id)
 return Object.assign(next,patch)
}
