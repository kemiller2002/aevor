// Checks that every ready-made character is legal under create-a-character.md, and prints exact chances of success.
// Run: node check-pregens.mjs        No randomness: the distribution comes from the edition's own model.
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { distribution, chance } from '../../../../research/mechanics/playtest-edition-1/roll.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const guide = readFileSync(join(here, 'create-a-character.md'), 'utf8')
const { characters } = JSON.parse(readFileSync(join(here, 'pregens.json'), 'utf8'))

// The skill list is read from the guide's own table, so the two can't drift apart.
export const listed = [...guide.matchAll(/^\| \*\*([^*]+)\*\* \|/gm)].map(m => m[1])
const base = skill => skill.replace(/\s*\(.*\)$/, '')
const isWorking = skill => skill.startsWith('Working: ')
const repeated = list => list.filter((x, i) => list.indexOf(x) !== i)

export const problems = c => {
  const skills = [c.best, ...c.capable]
  const workings = c.capable.filter(s => isWorking(s.skill))
  const text = ['sentence', 'possession', 'access', 'helper', 'owes', 'trust', 'want', 'hard_to_leave', 'about', 'good_if_you_like']
  return [
    ...(c.best.rating === 5 ? [] : ['the best skill is not +5']),
    ...(c.capable.length === 4 && c.capable.every(s => s.rating === 2) ? [] : ['there are not four skills at +2']),
    ...repeated(skills.map(s => s.skill)).map(s => `${s} is listed twice`),
    ...skills.filter(s => !isWorking(s.skill) && !listed.includes(base(s.skill))).map(s => `${s.skill} is not in the guide's list`),
    ...skills.filter(s => base(s.skill) === 'Scholarship' && !/\(.+\)/.test(s.skill)).map(() => 'Scholarship has no field'),
    ...(workings.length <= 1 ? [] : ['more than one working']),
    ...(isWorking(c.best.skill) ? ['a working can only be a +2 choice'] : []),
    ...(Boolean(c.working) === (workings.length === 1) && (!c.working || workings[0].skill === `Working: ${c.working.name}`) ? [] : ['the working and the +2 choice do not match']),
    ...text.filter(k => !c[k]?.trim()).map(k => `${k} is empty`),
    ...(/^I'm an? .+ who .+\.$/.test(c.sentence) ? [] : ["the sentence is not \"I'm a … who …\""]),
    ...(c.warehouse === Boolean(c.tonight) ? [] : ['a Warehouse character needs a reason to come tonight, and the others must not have one']),
    ...strings(c).filter(s => /—/.test(s)).map(s => `em dash: ${s}`),
    ...skills.flatMap(s => strings(c.try).flatMap(t => [...t.matchAll(/([A-Z][a-z]+) \+(\d)/g)])
      .filter(m => base(s.skill) === m[1] && s.rating !== Number(m[2])).map(m => `"${m[0]}" does not match the rating`)),
    ...strings(c.try).flatMap(t => [...t.matchAll(/([A-Z][a-z]+) \+[25]/g)]).filter(m => !skills.some(s => base(s.skill) === m[1])).map(m => `"${m[0]}" is not one of this character's skills`),
  ]
}
const strings = v => typeof v === 'string' ? [v] : Array.isArray(v) ? v.flatMap(strings) : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : []

export const cast = [
  ...(characters.length >= 10 ? [] : ['fewer than ten characters']),
  ...(characters.filter(c => c.warehouse).length === 6 ? [] : ['not exactly six Warehouse characters']),
  ...repeated(characters.map(c => c.id)).map(id => `id used twice: ${id}`),
]

const situations = {
  'a fight': ['Fighting', 'Shooting'],
  'a persuasion': ['Persuasion', 'Deception', 'Command'],
  'an investigation': ['Investigation', 'Scholarship', 'Streetwise', 'Occult'],
}
const best = (c, options) => [c.best, ...c.capable].filter(s => options.includes(base(s.skill)))
  .reduce((top, s) => (s.rating > top.rating ? s : top), { skill: 'nothing', rating: 0 })
const odds = (rating, target, resolve) => Math.round(100 * chance(distribution({ rating, target, resolve }), o => o.total >= target))
const pad = (text, n) => String(text).padEnd(n)

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const all = [...cast, ...characters.flatMap(c => problems(c).map(p => `${c.name}: ${p}`))]
  Object.entries(situations).forEach(([name, options]) => {
    console.log(`\nIn ${name}. Best of: ${options.join(', ')}. Percent chance, first with no Resolve, then spending up to 1.`)
    console.log(pad('', 24) + pad('uses', 46) + [12, 18, 25].map(t => pad(`target ${t}`, 12)).join(''))
    characters.forEach(c => {
      const s = best(c, options)
      console.log(pad(c.name, 24) + pad(`${s.skill} +${s.rating}`, 46) + [12, 18, 25].map(t => pad(`${odds(s.rating, t, 0)} / ${odds(s.rating, t, 1)}`, 12)).join(''))
    })
  })
  console.log(all.length ? `\nFAIL\n  ${all.join('\n  ')}` : `\nPASS: ${characters.length} characters are legal. ${new Set(characters.map(c => base(c.best.skill))).size} different skills at +5.`)
  process.exitCode = all.length ? 1 : 0
}
