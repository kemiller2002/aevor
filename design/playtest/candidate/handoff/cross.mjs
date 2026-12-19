// Lead adversarial passes against effects.mjs. Fixed observations, no random inputs.
import assert from 'node:assert/strict'
import {play,encounter,extend,reward,privateDraw} from './effects.mjs'
const s={lead:'M',active:'W19',hands:{M:['A02','A20'],H:['A31'],J:['A07']},acted:[],used:[],
 facts:{canHelp:true},intent:'assist',mod:2,target:25,baseTarget:25,discard:[],window:'before'}
// IX-003/005: W19, physical helper H + A31, raw 14 replaced by 15, free 1.
const aided=play(s,'H','A31')
const first={...encounter(aided,14),window:'initial',replacement:15}
assert.equal(first.total,24)
const next=play(first,'M','A02')
assert.equal(next.total,25)
assert.deepEqual(extend(next,1),next)
const hard=play({...first,target:30},'M','A02')
assert.equal(extend(hard,5).total,30)
assert.deepEqual(hard.acted,['H'])
assert.deepEqual(hard.discard,['A31','A02'])
assert.deepEqual(hard.hands.M,['A20'])
// IX-004 finality
const burn={...hard,lead:'J',window:'consequence',pending:true,facts:{padding:true},severity:2}
assert.equal(play(burn,'J','A07').severity,1)
assert.equal(play({...burn,lead:'M'},'J','A07').severity,2)
const final={...burn,settled:true}
assert.deepEqual(play(final,'J','A07'),final)
// IX-022: contradictory positive suggestion must not override known loss or duplicate property.
const kit={...s,gear:['paper'],lost:['watch'],facts:{ordinaryAvailable:'watch'}}
assert.deepEqual(play(kit,'M','A20'),kit,'restore lost watch')
for(const item of ['paper',null]){
 const blocked={...kit,facts:{ordinaryAvailable:item}}
 assert.deepEqual(play(blocked,'M','A20'),blocked)
}
const pencil=play({...kit,facts:{ordinaryAvailable:'pencil'}},'M','A20')
assert.deepEqual(pencil.gear,['paper','pencil'])
assert.deepEqual(pencil.lost,['watch'])
// IX-007. Legacy cannot invalidate an evacuation or apply twice.
const end={active:'W02',world:['W05','W01'],worldDiscard:[],sectionEnd:true,lasting:true,
 facts:{risingRentOnShelter:true},private:{},safe:['family']}
const out=privateDraw(end,'Legacy')
assert.deepEqual(out,{...end,world:['W01'],worldDiscard:['W05'],legacyUsed:true,private:{agreementThreatened:true}})
assert.deepEqual(privateDraw(out,'Legacy'),out)
// IX-008. Broken draw queues must fail closed.
assert.throws(()=>privateDraw({...end,world:['W02']},'Legacy'))
const won={...next,kind:'Support',solved:[],task:'brace',meaningful:true,settled:true,agency:['A20']}
assert.throws(()=>reward(won))
console.log('Cross checks passed: reroll into success or free chain, help, finality, lost gear, Legacy and two duplicate draws.')
