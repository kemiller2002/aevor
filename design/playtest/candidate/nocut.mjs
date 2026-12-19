// No-cut World variant. Comparison only. It never replaces the physical deck in Warehouse.pdf.
//   node nocut.mjs           checks world-orders.json and the list procedure
//   node nocut.mjs --write   regenerates world-orders.json from the fixed seeds
// The World deck is replaced by uncut printed draw-order lists kept by the GM. Agency stays physical.
// Checked here: deck identity, finite ownership and conservation through refill, and that the list
// procedure draws exactly what a physical deck stacked in the same order would draw.
// Not checked here: anything about a real table. No list has been printed or used.
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
const file=new URL('./world-orders.json',import.meta.url)
const cards=JSON.parse(readFileSync(new URL('./cards.json',import.meta.url),'utf8'))
const world=cards.filter(k=>k.deck==='World').map(k=>k.id)
assert.equal(world.length,24)

// Fisher-Yates driven by the same linear congruential step verify.mjs uses. Pure: returns the
// shuffled copy and the next seed.
const next=seed=>(Math.imul(seed,1664525)+1013904223)>>>0
const shuffle=(items,seed)=>items.reduceRight(({out,seed},_,i)=>{
 const s=next(seed),j=Math.floor(s/4294967296*(i+1))
 return {out:out.map((x,n)=>n===i?out[j]:n===j?out[i]:x),seed:s}
},{out:[...items],seed})
// One stream from one seed. Neighbouring seeds would give nearly equal first steps and so
// correlated lists: seeds 1927 to 1932 used separately put W24 last in all six. The position
// check near the end of this file guards against that.
const seed=1927,letters=['A','B','C','D','E','F']
const generate=()=>letters.reduce(({orders,seed},letter)=>{
 const r=shuffle(world,seed)
 return {orders:{...orders,[letter]:r.out},seed:r.seed}
},{orders:{},seed}).orders
if(process.argv.includes('--write')){
 writeFileSync(file,JSON.stringify({note:'Six uniform arrangements of W01-W24, Fisher-Yates over the verify.mjs generator. Regenerate with node nocut.mjs --write.',seed,orders:generate()},null,1)+'\n')
 console.log('world-orders.json written')
}
const orders=JSON.parse(readFileSync(file,'utf8')).orders

// 1. Deck identity. Every list is exactly the 24 World cards once each, and matches its seed.
const isDeck=order=>order.length===24&&new Set(order).size===24&&order.every(id=>world.includes(id))
assert.deepEqual(orders,generate())
for(const order of Object.values(orders))assert(isDeck(order))
assert.equal(new Set(Object.values(orders).map(o=>o.join())).size,6)
assert(!isDeck([...orders.A.slice(0,23),orders.A[0]]),'a duplicated row must be rejected')
assert(!isDeck(orders.A.slice(1)),'a missing row must be rejected')

// 2. The list procedure exactly as printed on a list page. A page is its order plus one mark per row:
//    ' ' unmarked (in the deck), 'O' circled (the active Encounter), 'X' crossed (discarded).
const fresh=order=>({order,marks:order.map(()=>' ')})
const mark=(page,id,m)=>({...page,marks:page.marks.map((x,i)=>page.order[i]===id?m:x)})
const active=page=>page.order.find((_,i)=>page.marks[i]==='O')??null
const top=page=>page.order.find((_,i)=>page.marks[i]===' ')??null
// No unmarked row left: take the next list and circle there the card still circled here.
const refill=(state,carry=true)=>{
 const [order,...spare]=state.spare
 const a=active(state.page),page=fresh(order)
 return {...state,page:a&&carry?mark(page,a,'O'):page,spare,retired:state.retired+1}
}
const ready=(state,carry)=>top(state.page)?state:refill(state,carry)
const privateDraw=(state,carry=true)=>{
 const s=ready(state,carry),id=top(s.page)
 return {...s,page:mark(s.page,id,'X'),drawn:[...s.drawn,['private',id]]}
}
const encounter=state=>{
 const a=active(state.page)
 const crossed=a?{...state,page:mark(state.page,a,'X')}:state
 const s=ready(crossed),id=top(s.page)
 return {...s,page:mark(s.page,id,'O'),drawn:[...s.drawn,['encounter',id]]}
}
const begin=spare=>({page:fresh(spare[0]),spare:spare.slice(1),retired:0,drawn:[]})

// Finite ownership: each card is in exactly one of deck, active, discard, at every step.
const zones=page=>({deck:page.order.filter((_,i)=>page.marks[i]===' '),active:page.order.filter((_,i)=>page.marks[i]==='O'),discard:page.order.filter((_,i)=>page.marks[i]==='X')})
const conserved=page=>{
 const z=zones(page),all=[...z.deck,...z.active,...z.discard]
 return all.length===24&&new Set(all).size===24&&z.active.length<=1
}

// 3. The physical reference: a face-down pile, one active card, a discard pile. On refill the
//    discards alone are restacked. The restack order is supplied, as a shuffle result would be.
const physical={
 begin:order=>({pile:order,active:null,discard:[],drawn:[]}),
 take:(s,restack)=>s.pile.length?s:{...s,pile:restack.filter(id=>s.discard.includes(id)),discard:[]},
 privateDraw:(s,restack)=>{const r=physical.take(s,restack),[id,...pile]=r.pile;return {...r,pile,discard:[...r.discard,id],drawn:[...r.drawn,['private',id]]}},
 encounter:(s,restack)=>{
  const d=s.active?{...s,discard:[...s.discard,s.active],active:null}:s
  const r=physical.take(d,restack),[id,...pile]=r.pile
  return {...r,pile,active:id,drawn:[...r.drawn,['encounter',id]]}
 }
}

// Scripts of draws. 'E' replaces the Encounter, 'P' is a private Resonance or Legacy draw.
const scripts=['EPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEPEP','EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE',
 'EPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPP','EPPEPPPEPPPPEPEEPPEPPPPPPEPEPPEPPPPPPPPPPEEEEPPEPEPPPPPEPE',
 'EPPPPPPPPPPPPPPPPPPPPPPEEPPPPPPPPPPPPPPPPPPPPPPPEPPPPP']
let runs=0,steps=0,refills=0,recurrences=0
for(const first of letters)for(const second of letters)for(const third of letters){
 if(new Set([first,second,third]).size<3)continue
 const lists=[orders[first],orders[second],orders[third]]
 for(const script of scripts){
  let s=begin(lists),p=physical.begin(lists[0])
  for(const op of script){
   const before=s.retired,previous=active(s.page)
   s=op==='E'?encounter(s):privateDraw(s)
   p=op==='E'?physical.encounter(p,lists[s.retired]):physical.privateDraw(p,lists[s.retired])
   assert(conserved(s.page),'conservation')
   const z=zones(s.page)
   // The list and the physical deck hold the same cards in the same places, in the same order.
   assert.deepEqual(z.deck,p.pile);assert.deepEqual(z.active,p.active?[p.active]:[]);assert.deepEqual([...z.discard].sort(),[...p.discard].sort())
   assert.deepEqual(s.drawn,p.drawn)
   const [kind,id]=s.drawn.at(-1)
   if(kind==='private')assert.notEqual(id,active(s.page),'a private draw can never be the active Encounter')
   if(s.retired>before){refills++;if(kind==='encounter'&&id===previous)recurrences++}
   steps++
  }
  assert(s.retired>=1,'every script must cross at least one refill')
  runs++
 }
}
assert(recurrences>0,'a replaced Encounter may legitimately come straight back after a refill, as with a real reshuffle')

// 4. Negative controls. Each is a plausible wrong procedure and each must break something.
// a. Refill without carrying the circle: the active Encounter is drawn again while still active.
const broken=[...'EPPPPPPPPPPPPPPPPPPPPPPP'].reduce(s=>privateDraw(s,false),encounter(begin([orders.A,orders.A])))
assert.equal(active(broken.page),null,'the circle was lost')
assert.equal(broken.drawn.filter(([,id])=>id===orders.A[0]).length,2,'so the active card was drawn twice')
// b. "Skip the active card" applied when the Encounter itself is replaced. The old Encounter could
//    then never return first, which a real reshuffle allows. The printed rule crosses it first.
const lastActive=orders.A[23],restart=[lastActive,...orders.B.filter(id=>id!==lastActive)]
const correct=[...'E'.repeat(25)].reduce(s=>encounter(s),begin([orders.A,restart]))
assert.deepEqual(correct.drawn.at(-1),['encounter',lastActive])
// c. A list short one card or with a repeat is caught before play (isDeck above) and by conservation.
assert(!conserved(fresh(orders.A.slice(1))));assert(!conserved(mark(mark(fresh(orders.A),'W01','O'),'W02','O')))

// 5. Distribution. Removing the active card from a uniform arrangement leaves a uniform arrangement
//    of the rest. Checked exhaustively for four cards: each of the 6 orders of the other three
//    arises from exactly 4 of the 24 arrangements, whichever card is active.
const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]))
for(const held of 'abcd'){
 const tally=perms([...'abcd']).map(p=>p.filter(x=>x!==held).join('')).reduce((m,k)=>({...m,[k]:(m[k]??0)+1}),{})
 assert.deepEqual(Object.values(tally),[4,4,4,4,4,4])
}
// Six fixed lists are not a full shuffle. Report plainly how far they are from covering positions.
// No position may hold the same card in more than two of the six lists (correlation guard).
const worst=Math.max(...world.map((_,i)=>Math.max(...world.map(id=>letters.filter(l=>orders[l][i]===id).length))))
assert(worst<=2,'lists are correlated: one position repeats a card '+worst+' times')
const firsts=new Set(Object.values(orders).map(o=>o[0])).size
console.log(`PASS: 6 lists are each the 24 World cards once. ${runs} scripted runs, ${steps} draws, ${refills} refills: list marks and a physical pile agreed at every step, each card in exactly one place. ${recurrences} legitimate immediate returns after refill. 3 wrong procedures rejected. Uniformity after removing the active card shown exhaustively for 4 cards.`)
console.log(`LIMIT: only 6 fixed arrangements exist, with ${firsts} different first cards out of 24 and no position repeating a card more than ${worst} times. A real shuffle has 24! arrangements. Not printed, not used at a table.`)
