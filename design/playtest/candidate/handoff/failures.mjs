// SA-14 synthetic transitions, pending SA-10/06 review. Run from candidate.
// failure-scenario-library.md blob 682a468ce098a91565fd230ce6825cdb44e21c45.
// Guide pp2–7 govern. Supplied facts/actions are bounded GM choices, not an
// autonomous facilitator. No injuries or spending at setup. W01–03 fixed.
// Test each branch continuously AND with a JSON restore after every exchange.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {start,tick,act,inventory,close} from './party.mjs'
import {encounter,reward} from './effects.mjs'
const guide=readFileSync(new URL('../guide.txt',import.meta.url),'utf8')
for(const phrase of ['You can walk away','may go straight to the quay','never knows about a copy',
 'will open up for a credible evacuation plan','side key for the ledger','Rescue 18','withdrawn for good'])
 assert(guide.includes(phrase),phrase)
const equal=assert.deepEqual
function run(id,restore,control=false){
 let s=Object.assign(start(['Negotiator','Investigator','River rescue hand']),
  {solved:[],discard:[],knowledge:[[],[],[]],promise:null,key:'courier',next:null,log:[]})
 s.world.sort()
 function save(event){
  inventory(s)
  s.log.push([event,s.active,s.players.map(p=>[p.at,p.used,p.r,[...p.hand]]),
   s.courier,s.original,s.copy,s.tomas,structuredClone(s.knowledge)])
  if(restore)s=JSON.parse(JSON.stringify(s))
 }
 function round(){
  save('before exchange')
  tick(s)
 }
 function courier(){
  if(s.original==='office')s.original='courier'
  else if(s.original==='courier')s.courier='street'
 }
 function doTask(i,task,to,kind,roll){
  const p=s.players[i]
  assert(!s.closed)
  if(p.at!==to)assert(['street-office','office-street','street-quay','quay-floor','floor-quay'].includes(p.at+'-'+to))
  act(p);p.at=to
  let a={active:s.active,agency:s.deck,hands:s.players.map(q=>q.hand),discard:s.discard,
   solved:s.solved,task,lead:i,kind,meaningful:true,settled:true,certain:!roll}
  if(roll){
   const [raw,target,mod,intent]=roll
   a=encounter({...a,target,mod,intent},raw)
   s.log.push([task,raw,a.total,target])
  }
  const z=reward(a)
  s.players.forEach((q,j)=>q.hand=z.hands[j])
  s.deck=z.agency;s.discard=z.discard;s.solved=z.solved
  inventory(s)
  return a.total
 }
 const balances=()=>s.players.map(p=>p.r)
 const observe=i=>{
  const p=s.players[i]
  if((p.at==='quay'&&s.copy==='quay')||(p.at==='office'&&s.original==='office')){
   doTask(i,'addresses',p.at,'Discover')
   s.knowledge[i].push('three addresses')
   return true
  }
  return false
 }
 switch(id){
 case 1: // Decline before any promise or payment. Outside the section the courier has time for two actions.
  close(s,[])
  s.sister='asks other workers'
  courier();courier()
  assert.throws(()=>tick(s))
  equal([s.active,s.promise,s.courier,s.original,s.tomas,balances()],[null,null,'street','courier','inside',[3,3,3]])
  break
 case 2: // Known willing shopkeeper on street. Ask about taking over shop; no ownership or prepared adventure.
  round()
  act(s.players[0]);s.knowledge[0].push('shopkeeper willing to talk')
  courier()
  s.next='prepare business negotiation'
  close(s,[])
  equal([s.solved,s.players.map(p=>p.at),s.knowledge,balances()],[[],['street','street','street'],[['shopkeeper willing to talk'],[],[]],[3,3,3]])
  break
 case 3: // Bypass building via quay. Nobody intervenes in office. Witness and floor never visited.
  round()
  doTask(1,'dispatch box','quay','Recover')
  s.copy=1
  courier()
  assert.throws(()=>act(s.players[1]),/spent action/)
  round()
  doTask(1,'read carbon','quay','Discover')
  s.knowledge[1].push('three addresses')
  courier()
  close(s,[1])
  equal([s.copy,s.original,s.courier,s.knowsCopy,s.knowledge,s.fire,s.tomas],[1,'courier','street',false,[[],['three addresses'],[]],0,'inside'])
  break
 case 4: // Objective only: secure caretaker's permission. Suspicious, family evacuation plan in hand.
  round()
  {const n=doTask(0,'permission','office','Persuade',[control?12:13,18,5,'assure'])
   s.caretaker=n>=18?'opened':'warns family'
   equal([n,s.caretaker],control?[17,'warns family']:[18,'opened'])}
  courier()
  close(s,[]) // Withdraw for good. No extra fight or invented successful rescue.
  equal([s.active,s.family,s.tomas,s.original,balances()],['W01','upstairs','inside','courier',[3,3,3]])
  break
 case 5: // Injected promise to return original to sister. She omitted prior contact with courier.
  // Prior introduction, unlocked office, courier visibly has side key and waits for trade.
  s.promise='return ledger'
  round()
  doTask(1,'take original','office','Recover')
  s.original=1
  doTask(0,'verify offer','office','Discover')
  s.knowledge[0].push('key shown') // no proof that it fits
  equal(s.players[0].hand,['A01','A02','A07'])
  round()
  doTask(1,'swap','office','Support')
  s.original='courier';s.key=1;s.promise='broken'
  courier()
  if(control){doTask(0,'admission','street','Disclose');s.sister='withdraws trust'}
  close(s,[0])
  equal([s.key,s.original,s.courier,s.promise,s.sister??'unaware',s.knowsCopy,balances()],
   [1,'courier','street','broken',control?'withdraws trust':'unaware',false,[4,3,3]])
  break
 case 6: // No magic. Goal rescue and recover ledger. Clear quay entry away from swinging chain.
  round()
  doTask(0,'hear pattern','street','Discover')
  s.knowledge[0].push('whistle')
  doTask(2,'approach','quay','Move')
  doTask(1,'ask caretaker','quay','Discover')
  s.knowledge[1].push('drive stop')
  courier()
  round()
  doTask(0,'approach quay','quay','Move')
  doTask(1,'stop drive','floor','Protect')
  s.drive=false
  doTask(2,'secure rope','floor','Prepare')
  courier()
  round()
  // Return stroke past. Whistler within earshot, rescuer has purchase and prepared line.
  doTask(0,'whistle','quay','Signal')
  s.open=s.knowledge[0].includes('whistle')
  assert(s.open&&s.solved.includes('secure rope'))
  if(doTask(2,'rescue','floor','Recover',[10,15,5,'pull'])>=15)s.tomas='safe'
  equal(s.players[2].hand,['A05','A06','A09'])
  round()
  for(const i of [1,2])doTask(i,'leave '+i,'quay','Move')
  close(s,[2])
  equal([s.open,s.tomas,s.original,s.copy,s.courier,s.drive,s.fire,balances()],[false,'safe','courier','quay','street',false,0,[3,3,4]])
  break
 case 7: // Narrow objective: identify consignor addresses tonight. Courier escapes, unseen carbon lost
  // in injected quay accident (control: intact). Sister/witness know only the whistle, no contact for pursuit.
  round()
  doTask(1,'reach quay','quay','Move')
  courier()
  if(!control)s.copy='lost in river'
  round()
  courier()
  equal(observe(1),control)
  equal(s.players[1].used,control)
  s.next=s.knowledge[1].length?'check company addresses':null
  close(s,control?[1]:[])
  equal([s.original,s.courier,s.next,s.knowledge[1]],['courier','street',control?'check company addresses':null,control?['three addresses']:[]])
  break
 case 9: // A signature is absent. Recognizing a company does not identify a culprit.
 case 12: // Inject a courier's self-serving denial before he leaves with the original.
  round()
  doTask(1,'inspect dispatch box','quay','Discover')
  s.knowledge[1].push('three addresses')
  courier()
  if(id===12){
   doTask(0,'ask at office door','office','Influence')
   s.knowledge[0].push('courier claims no ledger here')
  }
  s.belief=id===9?'caretaker guilty':'office empty of records'
  save('private inference')
  round()
  // Only a street lookout can see the ledger under the courier's arm.
  courier()
  if(control){
   doTask(2,'watch doorway','street','Discover')
   s.knowledge[2].push('courier holds ledger')
   round()
   doTask(2,'report at quay','quay','Report')
   s.knowledge[1].push(...s.knowledge[2])
   if(id===12)doTask(0,'return to street','street','Move')
   s.belief=id===9?'check custody':'office empty of records'
   if(id===12){
    round()
    doTask(0,'hear lookout','quay','Report')
    s.knowledge[0].push(...s.knowledge[2])
    s.belief='denial unreliable'
   }
  }
  equal([s.original,s.courier,s.knowsCopy,s.copy],['courier','street',false,'quay'])
  equal(s.knowledge[1],control?['three addresses','courier holds ledger']:['three addresses'])
  equal(s.knowledge[0].length,id===9?0:control?2:1)
  equal(s.belief,id===9?(control?'check custody':'caretaker guilty'):(control?'denial unreliable':'office empty of records'))
  close(s,[])
  break
 case 10: // Courier deliberately pulps original after escape. Lost carbon contrast as in FS-007.
  round()
  doTask(1,'reach dispatch box','quay','Move')
  if(control)assert(observe(2)===false) // street has no channel
  courier()
  round()
  if(control)assert(observe(1))
  courier()
  assert.equal(s.original,'courier')
  round()
  s.original='destroyed'
  s.copy='lost in river'
  save('documents gone')
  for(const i of [0,1,2])assert(!observe(i))
  equal(s.knowledge,[[],control?['three addresses']:[],[]])
  equal(s.solved.includes('addresses'),control)
  close(s,[])
  break
 case 11: // Witness leaves before inquiry. Only the established sister can repeat the whistle here.
  s.witness='at work'
  round()
  courier()
  if(control){
   doTask(0,'ask sister','street','Discover')
   s.knowledge[0].push('whistle')
  }
  equal([s.players[0].used,s.knowledge[0],s.solved.includes('introduction'),balances()],
   [control,control?['whistle']:[],false,[3,3,3]])
  close(s,[])
  break
 }
 assert(s.closed)
 assert.throws(()=>close(s,[]))
 save('end')
 return s
}
for(const i of [1,2,3,4,5,6,7,9,10,11,12])for(const variant of [4,5,7,9,10,11,12].includes(i)?[false,true]:[false]){
 const expected=run(i,false,variant)
 equal(run(i,true,variant),expected)
 console.log('FS-'+String(i).padStart(3,'0'),variant?'contrast':'base','PASS',JSON.stringify([expected.solved,expected.next,expected.players.map(p=>p.r)]))
 if(process.argv.includes('--trace'))console.log(JSON.stringify(expected))
}
