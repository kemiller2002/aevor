// Consistency checks for the whole edition. Pure checks over file contents. Run: node check-edition.mjs
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
const root = dirname(fileURLToPath(import.meta.url))
const walk = dir => readdirSync(dir, { withFileTypes: true }).flatMap(e =>
  e.isDirectory() ? (['out', 'node_modules'].includes(e.name) ? [] : walk(join(dir, e.name))) : [join(dir, e.name)])
const files = walk(root).filter(f => f.endsWith('.md')).map(path => ({ path, name: relative(root, path), text: readFileSync(path, 'utf8') }))
const cards = JSON.parse(readFileSync(join(root, 'cards/cards.json'), 'utf8'))
const isReport = f => f.name.startsWith('reports/')
const gmOnly = f => /^gm\//.test(f.name) || /gm|reference|walkthrough|handouts/.test(f.name) || isReport(f) || /tests|notes/.test(f.name)
const play = files.filter(f => !isReport(f))
const player = files.filter(f => !gmOnly(f) && !/^(print|feedback|README)/.test(f.name))
const slug = h => h.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s/g, '-')
const anchors = text => [...text.matchAll(/^#+ (.+)$/gm)].map(m => slug(m[1]))
const links = f => [...f.text.matchAll(/\]\((?!https?:|mailto:)([^)\s]+)\)/g)].map(m => m[1])
const bad = (list, pattern) => list.flatMap(f => f.text.split('\n').flatMap((line, i) => pattern.test(line) ? [`${f.name}:${i + 1} ${line.trim().slice(0, 110)}`] : []))
const checks = {
  'links and anchors resolve': () => files.flatMap(f => links(f).flatMap(link => {
    const [path, hash] = link.split('#'), target = path ? join(dirname(f.path), decodeURI(path)) : f.path
    return !existsSync(target) ? [`${f.name} -> ${link}`]
      : hash && target.endsWith('.md') && !anchors(readFileSync(target, 'utf8')).includes(hash) ? [`${f.name} -> ${link} (no such heading)`] : [] })),
  'no em dashes in play materials': () => bad(play, /—/),
  'no superseded rules': () => bad(play, /five Resolve|stop once you|\bhit points?\b|lowers? the target by 3|initiative roll|saving throw/i),
  'players are not told why magic wears out': () => bad([...player, ...files.filter(f => f.name === 'gm/gm-rules.md')], /wears? out|resistance|collective use|too many people (use|lean)/i),
  'player pages keep the Warehouse secret': () => bad(player.filter(f => f.name !== 'rules/magic-for-players.md'), /overlap|second (version|outline)|alive (there|inside)/i),
  'every glossary draw verb exists': () => { const g = files.find(f => f.name === 'glossary.md'); return !g ? ['glossary.md missing'] : Object.keys(cards.verbs).filter(v => !g.text.includes(v)) },
  'decks are 24 and 36 with unique names': () => { const names = [...cards.world, ...cards.agency].map(c => c.name)
    return [...(cards.world.length === 24 && cards.agency.length === 36 ? [] : ['wrong count']), ...names.filter((n, i) => names.indexOf(n) !== i)] },
  'every World card names two known verbs': () => cards.world.flatMap(c => c.draw.length === 2 && c.draw.every(v => v in cards.verbs) ? [] : [c.id]),
  'every verb appears on at least two World cards': () => Object.keys(cards.verbs).filter(v => cards.world.filter(c => c.draw.includes(v)).length < 2),
  'cards named in the text exist': () => { const known = new Set([...cards.world, ...cards.agency].map(c => c.name))
    return files.flatMap(f => [...f.text.matchAll(/(?:plays|played|card is|World card:) \*?\*?([A-Z][\w’']+(?: [A-Z][\w’']+)+)\*?\*?/g)].map(m => m[1].replace(/'/g, '’')).filter(n => !known.has(n)).map(n => `${f.name}: ${n}`)) },
}
const results = Object.entries(checks).map(([name, run]) => ({ name, problems: run() }))
results.forEach(({ name, problems }) => { console.log(problems.length ? 'FAIL' : 'PASS', name); problems.slice(0, 25).forEach(p => console.log('   ', p)) })
process.exitCode = results.some(r => r.problems.length) ? 1 : 0
