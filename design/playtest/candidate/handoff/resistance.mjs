// PT-039.01–02, IX-020. Counterfactual test bench only. No new live Warehouse
// power or recovery law. Scope and evidence are precommitted for each fixture.
// Source: design/magic/cosmology-decision-register.md, December 5 clarification.
import assert from 'node:assert/strict'
function attempt(s,actor,kit,property,site){
 if(!s.practiced[actor].includes(property))return 'untrained'
 if(s.worn.includes(kit))return 'worn'
 if(!s.links[site].includes(property))return 'incompatible'
 if(s.damped[property])return 'faint'
 return 'clear'
}
function observe(s,property,signal){
 if(s.remedy[property]===signal)delete s.damped[property]
}
for(const [a,b] of [['A','B'],['B','A']]){
 let s={practiced:{A:['reflection','sound'],B:['reflection','sound']},worn:[],
  links:{river:['reflection'],mirror:['reflection'],bell:['sound']},
  damped:{sound:'historic suppression'},remedy:{reflection:'distinct tide with restored contrast',sound:'independent control rings again'}}
 const trace=(user,kit,site='river')=>attempt(s,user,kit,'reflection',site)
 assert.equal(trace(a,'first'),'clear')
 // Inject observed shared degradation after sustained use. No inferred use count.
 s.damped.reflection='shared loss of contrast'
 s.worn.push('first')
 assert.equal(trace(a,'first'),'worn')
 assert.equal(trace(a,'spare'),'faint')
 s=JSON.parse(JSON.stringify(s))
 assert.equal(trace(b,'fresh','mirror'),'faint')
 assert.equal(trace(b,'fresh','bell'),'incompatible')
 assert.equal(attempt(s,b,'other','sound','bell'),'faint')
 observe(s,'reflection','new session')
 assert.equal(trace(b,'fresh'),'faint')
 observe(s,'sound','independent control rings again')
 assert.equal(attempt(s,b,'other','sound','bell'),'clear')
 assert.equal(trace(b,'fresh'),'faint')
 observe(s,'reflection','distinct tide with restored contrast')
 assert.equal(trace(b,'fresh'),'clear')
 assert.equal(trace(a,'first'),'worn')
 // Independent property remains usable under renewed saturation.
 s.damped.reflection='repeated loading'
 assert.equal(attempt(s,a,'other','sound','bell'),'clear')
 console.log('IX-020',a,'to',b,'PASS: fresh copy faint across pause, unrelated control clear, spent kit still worn')
}
