// The playable sheets. Region names follow website/sheet.fsx where the two agree
// (resolve, capabilities, conditions, possessions, access, connections, knowledge).
import { join, field, area, ticks, tick, checkWord, region, table, sheet, footer, signed, e } from './parts.mjs'

const EDITION = 'Aevor Playtest Edition 1'
const range = n => Array.from({ length: n }, (_, i) => i + 1)

// The name of the sheet is its first heading, in print as well as on a screen. Chromium leaves hidden text out of
// a PDF, so a hidden heading would be missing from it.
const masthead = (kind, right = '', tag = 'h1') =>
  `<header class="masthead"><span class="wordmark">Aevor</span><${tag} class="kind">${e(kind)}</${tag}><span class="where">${e(right)}</span></header>`

// ---------- shared regions ----------
const resolveBox = p => region({ id: `${p}resolve`, title: 'Resolve', cls: 'resolve' },
  `<div class="ticks large">${ticks(`${p}resolve`, 'Resolve point', 3)}</div>`,
  '<p class="small">You start with 3. Cross one off each time you spend one.</p>')

const ratingRow = (p, i, rating, skill, cls) =>
  `<div class="rating ${cls}"><span class="number">${signed(rating)}</span>${skill
    ? `<div class="skill"><span class="written">${e(skill.skill)}</span><span class="note">${e(skill.note)}</span></div>`
    : field({ id: `${p}skill-${i}`, label: rating === 5 ? 'The one thing I am best at' : `Capable at, ${i} of 4`, hideLabel: rating !== 5, cls: 'skill' })}</div>`

// A line to write the injury on, with a box to tick once it has been treated.
const hurt = (id, label, name) => `<div class="hurt">${field({ id, label, hideLabel: true })}<span class="check"><input type="checkbox" id="${id}-treated" name="${id}-treated"><label for="${id}-treated">Treated<span class="sr">: ${e(name)}</span></label></span></div>`

const harm = p => region({ id: `${p}conditions`, title: 'Harm', cls: 'harm' },
  `<div class="harmline"><span class="level">Minor</span><span class="ticks">${ticks(`${p}minor`, 'Minor harm', 3)}</span><span class="small">The third in one fight counts as serious. Clear these after that, or when you can rest.</span></div>`,
  `<div class="harmline"><span class="level">Serious</span><span class="small">What doesn't work well? Using it is one step harder. A second to the same thing is grievous.</span></div>`,
  range(2).map(i => hurt(`${p}serious-${i}`, `Serious harm ${i}: what doesn't work properly?`, `Serious harm ${i}`)),
  `<div class="harmline"><span class="level">Grievous</span><span class="small">What can't you do? A second grievous harm puts you out of the scene.</span></div>`,
  hurt(`${p}grievous`, "Grievous harm: what can't you do?", 'Grievous harm'),
  `<div class="harmline"><span class="level">Dying</span><span class="ticks">${tick(`${p}dying`, 'Dying')}</span><span class="small">You are out of action. Somebody needs to reach you before the end of the next exchange.</span></div>`)

const cardLines = p => region({ id: `${p}cards`, title: 'My Agency cards', hint: 'Start with two. Hold up to three.', cls: 'cards' },
  range(3).map(i => field({ id: `${p}card-${i}`, label: `Name of Agency card ${i}`, hideLabel: true })))

const rollStrip = `<section class="region strip" data-box aria-labelledby="roll-title"><h2 id="roll-title">When you roll</h2><ol>
<li>The GM says the target and what a miss costs.</li>
<li>Roll one twenty-sided die and add your rating. If you reach the target, you succeed.</li>
<li>If the die shows 15 or higher, you may roll and add another.</li>
<li>If you are short, you may spend 1 Resolve for another die. It counts as at least 10. You can do this twice.</li></ol></section>`

const notes = p => region({ id: `${p}notes`, title: 'Names, clues and promises', cls: 'notes' }, area({ id: `${p}note`, label: 'Names, clues and promises', hideLabel: true, rows: 2 }))

const sectionEnd = p => region({ id: `${p}section-end`, title: 'When the GM ends a section', cls: 'section-end' },
  `<p class="small">Add 2 to the Resolve you have left. Add 1 more if you learned something that mattered by risking or losing something.</p>`,
  field({ id: `${p}resolve-next`, label: 'My new Resolve', cls: 'short' }))

// A working uses its own rating or Occult, whichever is higher (rules, section 7).
const workingRating = c => Math.max(c.working.rating, ...[c.best, ...c.capable].filter(s => s.skill === 'Occult').map(s => s.rating))
const workingBox = (p, w, rating) => region({ id: `${p}working`, title: `Working: ${w.name}`, hint: 'You have practiced this.', cls: 'working' },
  `<p><b>What it does.</b> ${e(w.does)}</p><p><b>What it needs.</b> ${e(w.needs.join(', ').replace(/^./, x => x.toUpperCase()))}.</p><p><b>Where.</b> ${e(w.where_when)}</p>`,
  `<p class="small">With all of that in place and nobody interfering, it works without a roll. Under pressure, roll at 18 with ${signed(rating)}${rating > w.rating ? ' for Occult' : ''}.</p>`)

// ---------- (a) and filled: the one-page starter sheet ----------
export const starter = (format, c = null) => {
  const p = c ? `${c.id}-` : ''
  const v = c ?? {}
  return sheet({
    format, label: c ? `${c.name}, starter sheet` : 'Starter sheet', cls: `starter${c ? ' filled' : ''}`,
    header: masthead(c ? `${c.role}, ${c.age}, ${c.pronouns}` : 'Starter sheet', c?.warehouse ? 'Recommended for The Warehouse That Remembered' : 'Chicago, 1927', c ? 'span' : 'h1'),
    footer: footer(`${EDITION} · ${c ? 'Ready-made character' : 'Starter sheet for a first session'}`, 'Rules of 28 December 2026'),
  },
  `<div class="top"><div class="identity" data-box>${c
    ? `<h1>${e(c.name)}</h1><p class="sentence">${e(c.sentence)}</p><p class="about">${e(c.about)}</p>`
    : `${field({ id: 'name', label: 'Name', big: true })}${field({ id: 'who', label: "I'm a … who …" })}`}</div>${resolveBox(p)}</div>`,
  region({ id: `${p}capabilities`, title: 'What I can do', hint: 'Anything else an ordinary adult might try is +0.', cls: 'capabilities' },
    ratingRow(p, 0, 5, v.best, 'best'),
    `<div class="four">${range(4).map(i => ratingRow(p, i, 2, v.capable?.[i - 1], 'two')).join('')}</div>`),
  c?.working ? workingBox(p, c.working, workingRating(c)) : '',
  `<div class="columns grow"><div>${harm(p)}${cardLines(p)}${sectionEnd(p)}</div><div>${c
    ? join([
      region({ id: `${p}try`, title: 'If you are not sure what to do', cls: 'try' },
        `<dl><div><dt>In danger</dt><dd>${e(c.try.danger)}</dd></div><div><dt>Talking</dt><dd>${e(c.try.talk)}</dd></div><div><dt>Finding out</dt><dd>${e(c.try.find_out)}</dd></div></dl>`),
      region({ id: `${p}life`, title: 'My life', cls: 'life' }, `<dl>${[
        ['Matters to me', c.possession], ['I can get into', c.access], ["Who'd help me", c.helper], ['Who I owe', c.owes],
        ['What I want', c.want], ['Hard to walk away from', c.hard_to_leave],
        ...(c.tonight ? [['Why I came tonight', c.tonight]] : []), ['Ask the others', c.trust]]
        .map(([k, t]) => `<div><dt>${e(k)}</dt><dd>${e(t)}</dd></div>`).join('')}</dl>`),
      c.working ? '' : notes(p)])
    : join([
      region({ id: 'life', title: 'My life', cls: 'life' },
        field({ id: 'possession', label: 'One thing that matters to me' }),
        field({ id: 'access', label: "One thing I can get into that others can't" }),
        field({ id: 'helper', label: "Someone who'd help me, and why" }),
        field({ id: 'owes', label: 'Someone I owe, and what they want' }),
        field({ id: 'trust', label: "Another player's character I trust, and why" }),
        field({ id: 'want', label: 'What I want' }),
        field({ id: 'hard-to-leave', label: "What I'd find hard to walk away from" })),
      rollStrip])}</div></div>`,
  c ? '' : notes(p))
}

// ---------- (b) the two-page campaign sheet ----------
const skillTable = n => table({
  cls: 'write', head: ['What I can do', '+2', '+5', '+8', 'What it covers'],
  rows: range(n).map(i => [
    `<input type="text" id="cs-${i}" name="cs-${i}" aria-label="Skill ${i}" autocomplete="off">`,
    ...[2, 5, 8].map(r => tick(`cs-${i}-${r}`, `Skill ${i} is at plus ${r}`)),
    `<input type="text" id="cs-${i}-note" name="cs-${i}-note" aria-label="What skill ${i} covers" autocomplete="off">`]),
})

const harmTable = table({
  cls: 'write harmtable', head: ['Serious or grievous', "What can't you do, or not do well?", 'Treated', 'Gone after'],
  rows: range(4).map(i => [
    `<span class="check"><input type="checkbox" id="h-${i}-s" name="h-${i}-s"><label for="h-${i}-s">S<span class="sr">erious, harm ${i}</span></label></span> <span class="check"><input type="checkbox" id="h-${i}-g" name="h-${i}-g"><label for="h-${i}-g">G<span class="sr">rievous, harm ${i}</span></label></span>`,
    `<input type="text" id="h-${i}" name="h-${i}" aria-label="Harm ${i}: what can't you do, or not do well?" autocomplete="off">`,
    tick(`h-${i}-t`, `Harm ${i} has been treated`),
    `<input type="text" id="h-${i}-e" name="h-${i}-e" aria-label="Harm ${i} is gone after which section?" autocomplete="off">`]),
})

const ledger = table({
  cls: 'write ledger', head: ['Section', 'Resolve left', 'Gained: 2 or 3', 'Spent to improve', 'Resolve now', 'What I improved, and how I came to learn it'],
  rows: range(6).map(i => [String(i), ...[['left', 'Resolve left at the end of'], ['gain', 'Resolve gained at the end of'], ['cost', 'Resolve spent to improve after'], ['now', 'Resolve carried on from'], ['what', 'What I improved after']]
    .map(([k, l]) => `<input type="text" id="l-${i}-${k}" name="l-${i}-${k}" aria-label="${l} section ${i}" autocomplete="off">`)]),
})

export const campaign = format => join([
  sheet({ format, label: 'Campaign sheet, page 1 of 2: in play', cls: 'campaign',
    header: masthead('Campaign sheet · in play', 'Page 1 of 2'),
    footer: footer(EDITION, 'Rules of 28 December 2026') },
  `<div class="top"><div class="identity" data-box>${field({ id: 'c-name', label: 'Name', big: true })}${field({ id: 'c-who', label: "I'm a … who …" })}</div>
  ${region({ id: 'c-resolve', title: 'Resolve now', cls: 'resolve' }, '<input class="hugebox" type="text" inputmode="numeric" id="c-resolve-now" name="c-resolve-now" aria-label="Resolve now">', '<p class="small">Start at 3. Use a pencil. There is no upper limit.</p>')}</div>`,
  region({ id: 'c-capabilities', title: 'What I can do', hint: 'Everything else an ordinary adult might try is +0.' }, skillTable(10)),
  region({ id: 'c-conditions', title: 'Harm' },
    `<div class="harmline"><span class="level">Minor</span><span class="ticks">${ticks('c-minor', 'Minor harm', 3)}</span><span class="small">The third in one fight counts as serious instead.</span><span class="level">Dying</span><span class="ticks">${tick('c-dying', 'Dying')}</span></div>`,
    harmTable,
    '<p class="small"><b>Serious</b> makes anything that depends on it one step harder. <b>Grievous</b> means you can\'t do it, and a second one puts you out of the scene. A second serious harm to the same thing makes it grievous. Treated serious harm is gone at the end of this section. Treated grievous harm becomes serious then, and is gone at the end of the next.</p>'),
  `<div class="columns"><div>${region({ id: 'c-cards', title: 'My Agency cards', hint: 'Hold up to three.', cls: 'cards' }, range(3).map(i => field({ id: `c-card-${i}`, label: `Name of Agency card ${i}`, hideLabel: true })))}</div>
  <div>${region({ id: 'c-spend', title: 'What Resolve can do', cls: 'spend' }, '<ul><li>Roll another die when you are short. It counts as at least 10.</li><li>Lower harm to you by one level.</li><li>Cancel an opponent\'s Resolve die.</li><li>Hold on for one more exchange when you are dying.</li><li>Improve at the end of a section.</li></ul>')}</div></div>`),
  sheet({ format, label: 'Campaign sheet, page 2 of 2: my life', cls: 'campaign second',
    header: masthead('Campaign sheet · my life', 'Page 2 of 2'),
    footer: footer(EDITION, 'Rules of 28 December 2026') },
  
  `<div class="columns"><div>${region({ id: 'c-possessions', title: 'Things that matter to me' }, range(3).map(i => field({ id: `c-thing-${i}`, label: `Possession ${i}`, hideLabel: true })))}
  ${region({ id: 'c-access', title: "Places and people I can get to that others can't" }, range(2).map(i => field({ id: `c-access-${i}`, label: `Access ${i}`, hideLabel: true })))}
  ${region({ id: 'c-wants', title: 'What moves me' }, field({ id: 'c-want', label: 'What I want' }), field({ id: 'c-leave', label: "What I'd find hard to walk away from" }))}</div>
  <div>${region({ id: 'c-connections', title: 'People' }, range(2).map(i => field({ id: `c-help-${i}`, label: "Someone who'd help me, and why" })), range(2).map(i => field({ id: `c-owe-${i}`, label: 'Someone I owe, and what they want' })), field({ id: 'c-trust', label: 'Who I trust in the group, and why' }), field({ id: 'c-enemy', label: 'An enemy I have made' }))}</div></div>`,
  region({ id: 'c-knowledge', title: 'What I have found out', hint: 'Knowledge is yours without paying.' }, area({ id: 'c-known', label: 'What I have found out', hideLabel: true, rows: 4 })),
  region({ id: 'c-workings', title: 'Workings I know', hint: 'Keep the details in a workings notebook.' }, table({
    cls: 'write', head: ['Name', 'Read about', 'Tried', 'Practiced (+2)'],
    rows: range(3).map(i => [`<input type="text" id="w-${i}" name="w-${i}" aria-label="Working ${i}" autocomplete="off">`, ...['read', 'tried', 'practiced'].map(k => tick(`w-${i}-${k}`, `Working ${i}: ${k}`))]) })),
  region({ id: 'c-ledger', title: 'At the end of each section' },
    '<p class="small">Everyone gains 2 Resolve. Gain 1 more if you learned something that mattered by risking or losing something. You may then buy one improvement: something new at +2 costs 2, or 1 if it is your first in the campaign. From +2 to +5 costs 4. From +5 to +8 costs 8.</p>', ledger)),
])

// ---------- (c) the workings notebook ----------
export const notebook = format => sheet({ format, label: 'Workings notebook', cls: 'notebook',
  header: masthead('Workings notebook', 'One page for each working'),
  footer: footer(EDITION, 'Copy this page as often as you like') },
`<div class="top"><div class="identity" data-box>${field({ id: 'n-name', label: 'What I call this working', big: true })}${field({ id: 'n-from', label: 'Where I learned it, or who taught me' })}</div>
${region({ id: 'n-known', title: 'How well I know it', cls: 'resolve' }, `<div class="stack">${checkWord('n-read', 'Only read about it')}${checkWord('n-seen', 'Seen it done or tried it')}${checkWord('n-prac', 'Practiced: +2')}</div>`)}</div>`,
region({ id: 'n-method', title: 'The method', hint: 'What you do, in order.' }, area({ id: 'n-steps', label: 'The method', hideLabel: true, rows: 6 })),
`<div class="columns"><div>${region({ id: 'n-needs', title: 'What it needs', hint: 'Things, words, sounds, people.' }, area({ id: 'n-need', label: 'What it needs', hideLabel: true, rows: 5 }))}</div><div>${region({ id: 'n-where', title: 'Where and when', hint: 'The right place, time or connection.' }, area({ id: 'n-place', label: 'Where and when', hideLabel: true, rows: 5 }))}</div></div>`,
region({ id: 'n-tries', title: 'What happened', hint: 'Write down only what you saw and heard.' }, table({
  cls: 'write tries', head: ['When and where', 'What I did differently', 'What happened', 'Who or what noticed'],
  rows: range(5).map(i => ['where', 'change', 'result', 'noticed'].map((k, j) => `<textarea rows="2" id="t-${i}-${k}" name="t-${i}-${k}" aria-label="Try ${i}: ${['when and where', 'what I did differently', 'what happened', 'who or what noticed'][j]}"></textarea>`)) })),
region({ id: 'n-think', title: 'What I think it means', hint: 'This can be wrong. Cross it out when you learn better.' }, area({ id: 'n-idea', label: 'What I think it means', hideLabel: true, rows: 5 })),
'<p class="small rule-line">If you have practiced it, everything is in place and nobody is interfering, it works. Under pressure, roll at 18. If you have only read about it, always roll: 18 when things are calm and 25 under pressure. Use your Practiced rating or your Occult rating, whichever is higher. If something is missing, no roll will help.</p>')

// ---------- (d) the player reference ----------
export const reference = format => sheet({ format, label: 'Player reference', cls: 'reference',
  header: masthead('Player reference', 'One for each player'),
  footer: footer(EDITION, 'Rules of 28 December 2026') },
`<div class="columns"><div>`,
region({ id: 'r-roll', title: 'Rolling' },
  '<p>Say what you want to do. If it could go either way and it matters, the GM tells you the target, what success gets you and what a miss costs. Then you decide whether to try.</p><p class="formula">One twenty-sided die + your rating</p><p>Reach the target and you succeed. If the die shows <b>15 or higher</b>, you may roll again and add the new die, even after you have succeeded.</p>',
  table({ head: ['Target', 'For'], rows: [['12', 'A capable person under pressure'], ['18', 'A demanding action. Usual in danger.'], ['25', 'An exceptional feat'], ['32', 'Beyond most experts']] }),
  '<ul><li><b>+3 for help or preparation</b>, once.</li><li><b>+3 from the World card</b> if it fits, once. With help, that makes +6.</li><li><b>One step harder</b> moves the target up to the next one. Two reasons can move it two steps, and never more.</li><li><b>Every full 10 over the target</b> earns one extra. The first is the one that was named. For any more, choose faster, quieter, further, safer or one more useful fact. When you are hurting someone, each one raises the harm.</li></ul>'),
region({ id: 'r-order', title: 'Order of play for one roll' }, `<ol>
<li>The GM says the target, the result and the cost of a miss.</li>
<li>Add your rating, help and World bonus. Play <b>Before</b> cards.</li>
<li>Roll. Play a <b>First die</b> card. Take free rolls for 15 or higher.</li>
<li>If you are short, you may spend Resolve.</li>
<li>Play <b>After</b> cards.</li>
<li>Work out extras, then harm, then protection. Play <b>Harm</b> cards. Soften harm.</li></ol>
<p class="small">You can play one Agency card on each action, yours or somebody else's. A threat counts as an action. Play <b>Threat</b> cards after a threat is announced and before the GM rolls for it.</p>
<p class="small"><b>Drawing cards.</b> The World card names two kinds of result. The first time you succeed on a roll that does either one, take an Agency card. You can hold three.</p>`),
region({ id: 'r-resolve', title: 'Spending 1 Resolve' }, `<ul>
<li><b>Roll another die</b> when you are short. It counts as at least 10. You can do this twice on one action.</li>
<li><b>Soften harm</b> to you by one level. Each harm can be softened this way once.</li>
<li><b>Counter</b> when someone opposing you spends Resolve on a roll. They lose the point and get no die.</li>
<li><b>Hold on</b> for one more exchange when you are dying.</li></ul>
<p class="small">Resolve doesn't come back after a fight. You gain 2 or 3 when a section ends.</p>`),
'</div><div>',
region({ id: 'r-exchange', title: 'In danger: one exchange' }, `<ol>
<li>The GM reads out the top of a World card.</li>
<li>The GM says who is about to do what, to whom.</li>
<li>Each player moves a little and takes one action.</li>
<li>The GM rolls for each threat that is left. Fire and falling things hit without a roll.</li></ol>
<dl><div><dt>Attack</dt><dd>Usually 18. It is 12 if they don't know you are there or can't defend themselves. One step harder for good cover, and for wanting something specific too. Taking someone out stops their threat. Most ordinary people are out after one serious harm or two minor.</dd></div>
<div><dt>Block</dt><dd>Stop one threat against you or someone close, usually at 18. If you miss, it is rolled as normal.</dd></div>
<div><dt>Trip, shove or disarm</dt><dd>18, and it simply works. No harm.</dd></div>
<div><dt>Hold someone</dt><dd>18. It stops their threat. Holding on takes your action each exchange, but no roll. From the next exchange they can break free at 18. A second person can tie them up at 18.</dd></div>
<div><dt>Help</dt><dd>Someone gets +3.</dd></div>
<div><dt>Anything else</dt><dd>Pull a lever, talk him down.</dd></div>
<div><dt>Leave</dt><dd>If the way is clear, you get away. If someone is stopping you, roll at 18.</dd></div>
<div><dt>Wait</dt><dd>Act when the thing you named happens. If it doesn't this exchange, the action is gone.</dd></div></dl>`),
region({ id: 'r-hit', title: 'What a hit does' }, table({ head: ['Using', 'A hit does'], rows: [['Fists, feet, a chair leg', 'Minor harm, never more than serious'], ['A club, knife or other real weapon', 'Minor harm'], ['A gun, or something as dangerous', 'Serious harm. Reloading takes an action.']] }),
  '<p class="small">Each extra raises the harm one level, unless you named another.</p>'),
region({ id: 'r-harm', title: 'Harm' }, table({ head: ['Harm', 'What it means'], rows: [
  ['Minor', 'No effect. The third in one fight counts as serious. Then start counting again.'],
  ['Serious', 'What depends on it is one step harder. A second to the same thing is grievous.'],
  ['Grievous', "You can't do things that depend on it. A second one puts you out of the scene."],
  ['Dying', 'Someone must save you by the end of the next exchange. Medicine at 18, and anyone may try. No roll with Medicine +2, supplies and no attackers. You are then out for the scene, with a treated grievous harm.']] })),
'</div></div>')

// ---------- (e) the GM summary ----------
const cellInput = (id, label) => `<input type="text" id="${id}" name="${id}" aria-label="${e(label)}" autocomplete="off">`
export const gmSummary = format => sheet({ format, landscape: true, label: 'GM summary', cls: 'gm',
  header: masthead('GM summary', 'For the GM'),
  footer: footer(EDITION, 'Copy this page for each session') },
region({ id: 'g-players', title: 'Player characters' }, table({ cls: 'write', head: ['Character', 'Best at (+5)', 'Resolve', 'Harm, and what it stops them doing', 'What they want, or who they owe'],
  rows: range(6).map(i => [['name', 'name'], ['best', 'best skill'], ['resolve', 'Resolve'], ['harm', 'harm'], ['want', 'want or debt']].map(([k, l]) => cellInput(`g-p${i}-${k}`, `Character ${i}: ${l}`))) })),
region({ id: 'g-opponents', title: 'Opponents', hint: 'Cross off each threat a great opponent loses.' }, table({ cls: 'write foes', head: ['Who, and what they want', 'Rating', 'Threats, and the harm a hit does', 'Protection', 'Resolve', 'Minor', 'Serious', 'Grievous', 'They stop when'],
  rows: range(6).map(i => [cellInput(`g-o${i}-who`, `Opponent ${i}: who, and what they want`), cellInput(`g-o${i}-rating`, `Opponent ${i}: rating`), cellInput(`g-o${i}-threats`, `Opponent ${i}: threats and harm`), cellInput(`g-o${i}-prot`, `Opponent ${i}: protection`),
    ticks(`g-o${i}-res`, `Opponent ${i} Resolve`, 6), ticks(`g-o${i}-min`, `Opponent ${i} minor harm`, 3), ticks(`g-o${i}-ser`, `Opponent ${i} serious harm`, 3), tick(`g-o${i}-gri`, `Opponent ${i} grievous harm`), cellInput(`g-o${i}-stop`, `Opponent ${i}: stops when`)]) })),
`<div class="three">`,
region({ id: 'g-exchange', title: 'Each exchange' }, `<ol><li>Turn over a World card. Read the first two lines.</li><li>Announce every threat: who, to whom and what it would hurt.</li><li>Every player acts.</li><li>Roll the threats that are left, at 18. It is 12 against someone who can't defend themselves, and one step harder against cover. A threat that isn't harm, such as driving away, happens without a roll unless someone stops it.</li><li>Move the danger forward.</li></ol>`),
region({ id: 'g-before', title: 'Before any roll, say' }, `<ul><li><b>Target:</b> 12, 18, 25 or 32.</li><li><b>Success:</b> what they get.</li><li><b>Extra:</b> what every full 10 over gets them.</li><li><b>Miss:</b> what it costs.</li></ul><p class="small">After the roll, apply what you said.</p>`),
region({ id: 'g-out', title: 'Threats, and when they are out' }, `<ul><li><b>Ordinary:</b> one threat for every two of them, rounded up. In a crowd, one for every four. Out after one serious harm or two minor.</li><li><b>Important:</b> one threat. Out after a grievous harm or a second serious. Three minor count as one serious.</li><li><b>Great:</b> two threats, or three for a climax. Each serious harm takes one away for good. Out after a grievous harm or when no threats are left. Minor harm never adds up.</li></ul>`),
'</div>')

export const blankSheets = [
  { file: 'starter-sheet', title: 'Aevor starter sheet', render: starter, pages: 1, embed: true },
  { file: 'campaign-sheet', title: 'Aevor campaign sheet', render: campaign, pages: 2, embed: true },
  { file: 'workings-notebook', title: 'Aevor workings notebook', render: notebook, pages: 1, embed: true },
  { file: 'player-reference', title: 'Aevor player reference', render: reference, pages: 1 },
  { file: 'gm-summary', title: 'Aevor GM summary sheet', render: gmSummary, pages: 1, embed: true },
]
