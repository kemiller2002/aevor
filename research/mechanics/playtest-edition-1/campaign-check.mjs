// Independent campaign model for Playtest Edition 1. Simulated players, never human evidence.
// Written from rules.md sections 2, 4, 6 and gm-rules.md "Opponents" and "Ending a section",
// before campaign.mjs was opened. After the blind run three things were added: fights follow section 3
// (the GM rolls for each threat, harm depends on the weapon), habits rotate through the seats, and more
// habits and awards can be compared. Usage: node campaign-check.mjs [campaigns] [awards|rolls|table|exploits]
import { pathToFileURL } from 'node:url';

// ---------- chance ----------
// One stream per campaign, passed in explicitly. Same seed, same campaign.
export const stream = seed => {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6D2B79F5) >>> 0;
    const a = Math.imul(s ^ (s >>> 15), 1 | s);
    const b = (a + Math.imul(a ^ (a >>> 7), 61 | a)) ^ a;
    return ((b ^ (b >>> 14)) >>> 0) / 4294967296;
  };
};
const range = n => Array.from({ length: n }, (_, i) => i);
const sum = xs => xs.reduce((a, b) => a + b, 0);
const mean = xs => (xs.length ? sum(xs) / xs.length : 0);
const pick = (rnd, xs) => xs[Math.floor(rnd() * xs.length)];
const weighted = (rnd, pairs) => {
  const u = rnd() * sum(pairs.map(p => p[1]));
  const walk = (i, acc) => (i === pairs.length - 1 || u < acc + pairs[i][1] ? pairs[i][0] : walk(i + 1, acc + pairs[i][1]));
  return walk(0, 0);
};

// ---------- section 2: rolling ----------
const d20 = rnd => 1 + Math.floor(rnd() * 20);
export const openDie = rnd => { const d = d20(rnd); return d >= 15 ? d + openDie(rnd) : d; };
export const resolveDie = rnd => { const d = d20(rnd); return d >= 15 ? d + openDie(rnd) : Math.max(10, d); };
const STEPS = [12, 18, 25, 32];
export const harder = (target, n) => STEPS[Math.min(3, STEPS.indexOf(target) + Math.min(2, n))];

// `spend` = { reach, dice, keep }: spend when short by at most `reach`, at most `dice` dice, never below `keep`.
export const attempt = (rnd, rating, target, resolve, spend) => {
  const go = (total, spent) =>
    total < target && spent < spend.dice && resolve - spent > spend.keep && target - total <= spend.reach
      ? go(total + resolveDie(rnd), spent + 1) : { total, spent };
  const { total, spent } = go(rating + openDie(rnd), 0);
  return { ok: total >= target, extras: Math.max(0, Math.floor((total - target) / 10)), spent };
};

// ---------- habits ----------
const NO = { reach: 0, dice: 0, keep: 99 };
const LIFE = { reach: 20, dice: 2, keep: 0 };
export const HABITS = {
  free:    { small: { reach: 10, dice: 1, keep: 0 }, matters: LIFE, fight: LIFE, soften: 'serious', softenKeep: 0, reserve: 0, buy: 'useful' },
  steady:  { small: NO, matters: { reach: 10, dice: 1, keep: 0 }, fight: { reach: 10, dice: 1, keep: 0 }, soften: 'serious', softenKeep: 0, reserve: 1, buy: 'useful' },
  careful: { small: NO, matters: { reach: 10, dice: 1, keep: 1 }, fight: { reach: 10, dice: 1, keep: 1 }, soften: 'serious', softenKeep: 1, reserve: 2, buy: 'useful' },
  saver:   { small: NO, matters: NO, fight: NO, soften: 'grievous', softenKeep: 0, reserve: 1, buy: 'big' },
};
// Extra habits for tests. `broke` is `steady` with nothing held back when buying.
// `dumper` is `broke` but in the last quarter of a section also burns any Resolve a top-up to 3 would replace.
// `investor` plays like `saver` for the first half of the campaign, then like `free`. `never` spends freely and buys nothing.
const EXTRA = {
  broke: { ...HABITS.steady, reserve: 0 },
  dumper: { ...HABITS.steady, reserve: 0, dump: 3 },
  investor: { ...HABITS.saver, later: 'free' },
  never: { ...HABITS.free, reserve: 99 },
};
const ALL = { ...HABITS, ...EXTRA };
const playing = (habit, s, sections) => (ALL[habit].later && s > sections / 2 ? ALL[ALL[habit].later] : ALL[habit]);
const LEVELS = ['none', 'minor', 'serious', 'grievous', 'dying'];
const lv = name => LEVELS.indexOf(name);

// ---------- people ----------
const SLOTS = [5, 2, 2, 0, 0, 0];               // ratings a character starts with
const USE = [0.35, 0.2, 0.2, 0.1, 0.1, 0.05];   // how often each gets rolled
const newcomer = (habit, seat) => ({ habit, h: ALL[habit], seat, resolve: 3, skills: SLOTS, wounds: [], bought: 0, paid: 0, minor: 0, state: 'up' });
const setAt = (xs, i, f) => xs.map((x, j) => (j === i ? f(x) : x));
const pay = (p, n) => ({ ...p, resolve: p.resolve - n });

const affects = (w, slot) => w.slots.includes(slot);
const lame = (p, slot) => p.wounds.some(w => affects(w, slot) && w.level === 'grievous');
const sore = (p, slot) => p.wounds.some(w => affects(w, slot) && w.level === 'serious');

// ---------- section 4: harm ----------
// A wound spoils a random half of what a person does. Softening costs 1 and lowers one level.
export const hurt = (rnd, p, level) => {
  const h = p.h;
  const soft = lv(level) >= lv(h.soften) && p.resolve > (lv(level) >= lv('grievous') ? 0 : h.softenKeep);
  const q = soft ? pay(p, 1) : p;
  const got = lv(level) - (soft ? 1 : 0);
  const minors = got === 1 && !(soft && level === 'minor') ? q.minor + 1 : q.minor;
  const real = got === 1 && minors === 3 ? 2 : got;
  const r = { ...q, minor: minors === 3 ? 0 : minors };
  if (real < 2) return r;
  if (real === 4) return { ...r, state: 'dying', clock: 1 };
  const slots = range(6).filter(() => rnd() < 0.5);
  const again = real === 2 && r.wounds.some(w => w.level === 'serious' && w.slots.some(s => slots.includes(s)) && rnd() < 0.33);
  const levelNow = real === 3 || again ? 'grievous' : 'serious';
  const wounds = [...r.wounds, { level: levelNow, slots, treated: false }];
  return { ...r, wounds, state: wounds.filter(w => w.level === 'grievous').length >= 2 ? 'out' : r.state };
};
const saved = p => ({ ...p, state: 'out', wounds: [...p.wounds, { level: 'grievous', slots: range(6).filter(i => i % 2 === 0), treated: true }] });

// ---------- a fight ----------
// Thugs carry clubs (a hit is minor) or guns (serious). Every other seat has a gun, and every other pair
// uses its best rating to fight. Important and great opponents hit like a gun.
const RATING = { ordinary: 3, important: 5, great: 6 };
const makeFoes = (rnd, n) => {
  const kind = weighted(rnd, [['ordinary', 0.6], ['important', 0.3], ['great', 0.1]]);
  const thugs = kind === 'great' ? 0 : kind === 'important' ? Math.ceil(n / 2) : rnd() < 0.7 ? n : 2 * n;
  return { kind, thugs, start: thugs, base: rnd() < 0.7 ? 1 : 2, boss: kind === 'ordinary' ? 0 : 2, purse: { ordinary: 0, important: rnd() < 0.5 ? 1 : 2, great: n }[kind] };
};
const threats = f => Math.ceil(Math.ceil(f.thugs) / 2) + (f.boss > 0 ? (f.kind === 'great' ? Math.ceil(f.boss) : 1) : 0);
const over = f => f.boss <= 0 && (f.start === 0 || Math.ceil(f.thugs) * 2 < f.start);
// `level` 1 minor, 2 serious, 3 grievous. A thug takes one serious or two minor. An important opponent takes a
// grievous, two serious or six minor. A great one has a hide, ignores minor harm and softens grievous first.
const hit = (f, level, atBoss) => {
  if (!atBoss) return { ...f, thugs: Math.max(0, f.thugs - (level >= 2 ? 1 : 0.5)) };
  const armoured = level - (f.kind === 'great' ? 1 : 0);
  const soft = f.purse > 0 && armoured >= (f.kind === 'great' ? 3 : 2);
  const got = armoured - (soft ? 1 : 0);
  return { ...f, purse: f.purse - (soft ? 1 : 0), boss: f.boss - (got >= 3 ? 9 : got === 2 ? 1 : got === 1 && f.kind !== 'great' ? 1 / 3 : 0) };
};
const fightSlot = p => { const first = p.seat % 4 < 2 ? 0 : 1; return lame(p, first) ? 1 - first : first; };
const usable = (p, slot) => p.state === 'up' && !lame(p, slot);

const swing = (rnd, p, base, spend) => {
  const slot = fightSlot(p);
  return usable(p, slot) ? attempt(rnd, p.skills[slot], harder(base, sore(p, slot) ? 1 : 0), p.resolve, spend) : { ok: false, extras: 0, spent: 0 };
};

export const exchange = (rnd, people, foes) => {
  const up = range(people.length).filter(i => people[i].state === 'up');
  const n = threats(foes);
  const aimed = range(n).map(() => pick(rnd, up));
  const hitKind = i => (foes.boss > 0 && (foes.kind === 'great' || i === 0) ? foes.kind : 'ordinary');
  // Anyone dying gets the first person nobody is attacking, who rolls Medicine +2 at 18.
  const down = people.findIndex(p => p.state === 'dying');
  const helper = down >= 0 ? up.find(i => !aimed.includes(i)) ?? up[0] : undefined;
  const step = (acc, i) => {
    const p = acc.people[i];
    if (p.state !== 'up') return acc;
    if (i === helper) {
      const r = attempt(rnd, 2, 18, p.resolve, LIFE);
      const paid = setAt(acc.people, i, x => pay(x, r.spent));
      return { ...acc, people: r.ok ? setAt(paid, down, saved) : paid };
    }
    const spend = p.h.fight;
    if (aimed.includes(i) && rnd() < 0.3) { // a threatened person sometimes blocks and otherwise fights on
      const r = swing(rnd, p, 18, spend);
      return { ...acc, people: setAt(acc.people, i, x => pay(x, r.spent)), stopped: r.ok ? [...acc.stopped, i] : acc.stopped };
    }
    const atBoss = acc.foes.boss > 0 && (acc.foes.thugs === 0 || rnd() < 0.6);
    const r = swing(rnd, p, 18, spend);
    return { ...acc, people: setAt(acc.people, i, x => pay(x, r.spent)), foes: r.ok ? hit(acc.foes, (i % 2 ? 1 : 2) + r.extras, atBoss) : acc.foes };
  };
  const acted = up.reduce(step, { people, foes, stopped: [] });
  // Taking people out removes their threats, latest first. The GM rolls for the rest.
  const left = over(acted.foes) ? 0 : Math.min(n, threats(acted.foes));
  const struck = aimed.slice(0, left).reduce((ps, who, i) => {
    if (acted.stopped.includes(who) || ps[who].state !== 'up') return ps;
    const r = attempt(rnd, RATING[hitKind(i)], 18, 0, NO);
    return r.ok ? setAt(ps, who, p => hurt(rnd, p, LEVELS[Math.min(4, (hitKind(i) === 'ordinary' ? foes.base : 2) + r.extras)])) : ps;
  }, acted.people);
  return { people: struck.map(tick), foes: acted.foes };
};
// End of an exchange: a dying person runs down, then holds on for 1 Resolve at a time.
const tick = p => p.state !== 'dying' ? p : p.clock > 1 ? { ...p, clock: p.clock - 1 }
  : p.clock === 1 ? { ...p, clock: 0 } : p.resolve > 0 ? pay(p, 1) : { ...p, state: 'dead' };

const fight = (rnd, people, n = 0, foes = makeFoes(rnd, people.length)) => {
  const up = people.filter(p => p.state === 'up').length;
  const quit = n >= 6 || up === 0 || up * 2 < people.length || over(foes);
  if (!quit) { const e = exchange(rnd, people, foes); return fight(rnd, e.people, n + 1, e.foes); }
  return people.map(p => ({ ...settle(rnd, p, up), minor: 0 }));
};
// After a fight anyone still dying gets rolled for until they are safe, dead or out of Resolve.
const settle = (rnd, p, helpers) => {
  if (p.state !== 'dying') return p;
  if (helpers > 0 && attempt(rnd, 2, 18, 0, NO).ok) return saved(p);
  const t = tick(p);
  return t.state === 'dead' ? t : settle(rnd, t, helpers);
};
const wake = p => (p.state === 'out' ? { ...p, state: 'up' } : p);

// ---------- quiet scenes ----------
const quietRoll = (rnd, cfg, p, late) => {
  const matters = rnd() < cfg.matter;
  const target = weighted(rnd, [[12, 0.3], [18, 0.55], [25, 0.15]]);
  const slot = weighted(rnd, range(6).map(i => [i, USE[i]]));
  if (lame(p, slot)) return { p, ok: false, matters };
  const h = p.h;
  const base = matters ? h.matters : h.small;
  const spend = h.dump && late && p.resolve <= h.dump ? { reach: 20, dice: 2, keep: 0 } : base;
  const r = attempt(rnd, p.skills[slot] + (rnd() < 0.5 ? 3 : 0), harder(target, sore(p, slot) ? 1 : 0), p.resolve, spend);
  const paid = pay(p, r.spent);
  return { p: !r.ok && matters && rnd() < 0.1 ? wake(hurt(rnd, paid, 'serious')) : paid, ok: r.ok, matters };
};
const quiet = (rnd, cfg, p, n, late) => range(n).reduce((acc, i) => {
  if (acc.p.state !== 'up') return acc;
  const r = quietRoll(rnd, cfg, acc.p, late && i >= n / 2);
  return { p: r.p, ok: acc.ok + r.ok, all: acc.all + 1, vital: acc.vital + r.matters, vitalOk: acc.vitalOk + (r.matters && r.ok), cost: acc.cost || (!r.ok && r.matters) };
}, { p, ok: 0, all: 0, vital: 0, vitalOk: 0, cost: false });

// ---------- section 6: the end of a section ----------
// Each award is (Resolve left, lesson point) => new Resolve. `last` runs after improvements instead of before.
export const AWARDS = {
  written: { give: (r, l) => r + 2 + l },
  three: { give: (r, l) => r + 3 + l },
  top2: { give: (r, l) => Math.max(2, r) + 2 + l },
  top3: { give: (r, l) => Math.max(3, r) + 2 + l },
  low1: { give: (r, l) => r + 2 + l + (r < 3 ? 1 : 0) },                // one more if you have less than 3
  low2: { give: (r, l) => r + 2 + l + (r === 0 ? 2 : r < 3 ? 1 : 0) },  // two more at zero, one more below 3
  least5: { give: (r, l) => Math.max(5, r + 2 + l) },                   // leave with at least 5
  last3: { give: (r, l) => r + 2 + l, last: r => Math.max(3, r) },      // improve first, then go up to 3
  top3a1: { give: (r, l) => Math.max(3, r) + 1 + l },                   // top up to 3, award 1
};
const PRICES = { fresh: 2, five: 4, eight: 8 };
const costOf = (prices, p, i) => (p.skills[i] === 0 ? (p.bought === 0 ? 1 : prices.fresh) : p.skills[i] === 2 ? prices.five : p.skills[i] === 5 ? prices.eight : Infinity);
const gain = r => (r === 0 ? 2 : 3);
export const improve = (p, prices) => {
  const h = p.h;
  const options = range(6).filter(i => p.skills[i] < 8).map(i => ({ i, cost: costOf(prices, p, i), worth: gain(p.skills[i]) * USE[i] }));
  const can = o => o.cost <= p.resolve - h.reserve;
  const best = xs => xs.reduce((a, b) => (a && a.worth >= b.worth ? a : b), undefined);
  // `big` takes the cheap first improvement, then waits for the single most useful one.
  const want = h.buy === 'useful' || p.bought === 0 ? best(options.filter(can)) : [best(options)].filter(o => o && can(o))[0];
  return want ? { ...p, resolve: p.resolve - want.cost, paid: p.paid + want.cost, bought: p.bought + 1, skills: setAt(p.skills, want.i, r => r + gain(r)) } : p;
};
// Two chances to be treated (12 calm, +2). Grievous becomes serious, serious goes.
const heal = (rnd, w) => {
  const treated = w.treated || attempt(rnd, 2, 12, 0, NO).ok || attempt(rnd, 2, 12, 0, NO).ok;
  return !treated ? [{ ...w }] : w.level === 'serious' ? [] : [{ ...w, level: 'serious', treated: true }];
};

const endSection = (rnd, cfg, p, cost) => {
  const lesson = rnd() < (cost ? cfg.lesson * 1.25 : cfg.lesson * 0.5) ? 1 : 0;
  const { give, last = r => r } = AWARDS[cfg.award];
  const better = improve({ ...p, resolve: give(p.resolve, lesson), wounds: p.wounds.flatMap(w => heal(rnd, w)) }, cfg.prices);
  return { ...better, resolve: last(better.resolve) };
};

// ---------- campaign ----------
export const DEFAULTS = { award: 'written', party: ['free', 'steady', 'careful', 'saver'], sections: 12, rolls: 8, matter: 0.4, lesson: 0.5, fights: 0.7, prices: PRICES };

// Section 8: a new character gets one improvement if the rest have made two or more.
const joins = (p, others) => (others >= 2 ? { ...p, bought: 1, skills: setAt(p.skills, 3, () => 2) } : p);
const section = (rnd, cfg, group, s) => {
  const people = group.map(p => ({ ...p, h: playing(p.habit, s, cfg.sections) }));
  const half = Math.floor(cfg.rolls / 2);
  const before = people.map(p => quiet(rnd, cfg, p, half, false));
  const fought = rnd() < cfg.fights ? fight(rnd, before.map(b => b.p)) : before.map(b => b.p);
  const after = fought.map(p => (p.state === 'dead' ? { p, ok: 0, all: 0, vital: 0, vitalOk: 0, cost: false } : quiet(rnd, cfg, wake(p), cfg.rolls - half, true)));
  const rows = people.map((p, i) => ({
    habit: p.habit, start: p.resolve, bought: p.bought, hurt: p.wounds.length > 0, end: after[i].p.resolve,
    ok: before[i].ok + after[i].ok, all: before[i].all + after[i].all, vital: before[i].vital + after[i].vital, vitalOk: before[i].vitalOk + after[i].vitalOk, died: after[i].p.state === 'dead',
  }));
  const others = i => mean(people.filter((_, j) => j !== i).map(p => p.bought));
  const next = after.map((a, i) => (a.p.state === 'dead' ? joins(newcomer(a.p.habit, i), others(i))
    : endSection(rnd, cfg, a.p, before[i].cost || a.cost || a.p.wounds.length > people[i].wounds.length)));
  return { rows: rows.map((r, i) => ({ ...r, boughtAfter: next[i].bought, got: next[i].resolve + (next[i].paid - (r.died ? next[i].paid : people[i].paid)) - r.end })), next };
};
// `turn` moves the habits round the seats so that nobody's result comes from the seat.
export const campaign = (cfg, seed, turn = 0) => {
  const rnd = stream(seed);
  const party = cfg.party.map((_, i) => cfg.party[(i + turn) % cfg.party.length]);
  return range(cfg.sections).reduce((acc, s) => {
    const r = section(rnd, cfg, acc.people, s + 1);
    return { people: r.next, rows: acc.rows.concat(r.rows.map((x, seat) => ({ ...x, s: s + 1, seat }))) };
  }, { people: party.map(newcomer), rows: [] }).rows;
};

const rate = rows => 100 * sum(rows.map(r => r.ok)) / Math.max(1, sum(rows.map(r => r.all)));
export const measure = (cfg, rows, runs, seats) => {
  const at = n => mean(rows.filter(r => r.s === n).map(r => r.boughtAfter));
  const third = Math.ceil(cfg.sections / 3);
  return {
    start: mean(rows.filter(r => r.s > 1).map(r => r.start)), startLast: mean(rows.filter(r => r.s === cfg.sections).map(r => r.start)),
    zero: 100 * mean(rows.map(r => (r.end <= 0 ? 1 : 0))),
    b4: at(4), b8: at(8), b12: at(12), bLast: at(cfg.sections), got: mean(rows.filter(r => !r.died).map(r => r.got)), whole: rate(rows),
    early: rate(rows.filter(r => r.s <= third)), late: rate(rows.filter(r => r.s > cfg.sections - third)),
    impt: 100 * sum(rows.map(r => r.vitalOk)) / Math.max(1, sum(rows.map(r => r.vital))),
    hurt: 100 * mean(rows.filter(r => r.s > 1).map(r => +r.hurt)), deaths: sum(rows.map(r => +r.died)) / (runs * seats),
  };
};
export const study = (change, runs = 1000) => {
  const cfg = { ...DEFAULTS, ...change };
  const rows = range(runs).flatMap(i => campaign(cfg, 1000003 * (i + 1), i));
  const kinds = [...new Set(cfg.party)];
  return { cfg, all: measure(cfg, rows, runs, cfg.party.length), kinds: kinds.map(k => [k, measure(cfg, rows.filter(r => r.habit === k), runs, cfg.party.filter(x => x === k).length)]) };
};

// ---------- printing ----------
const f = (x, d = 1) => (x.toFixed(d) === '-0' ? '0' : x.toFixed(d)).padStart(6);
export const HEAD = `${''.padEnd(34)} start  last zero%    b4    b8   b12  bEnd   got whole early  late  impt hurt% deaths`;
export const line = (name, m) => name.padEnd(34) + [m.start, m.startLast].map(x => f(x)).join('') + f(m.zero, 0) + [m.b4, m.b8, m.b12, m.bLast, m.got].map(x => f(x)).join('') + f(m.whole, 0) + f(m.early, 0) + f(m.late, 0) + f(m.impt, 0) + f(m.hurt, 0) + f(m.deaths, 2);
const block = (name, change, runs) => { const r = study(change, runs); return [line(name, r.all), ...r.kinds.map(([k, m]) => line(`   ${k}`, m))]; };
const MAIN = ['written', 'three', 'top2', 'top3'];
const grid = (changes, awards = ['written', 'top3']) => changes.flatMap(([name, c]) => awards.map(award => [`${name}, ${award}`, { ...c, award }]));
const solo = habit => Array(4).fill(habit);
export const REPORTS = {
  awards: Object.keys(AWARDS).map(award => [award, { award }]),
  long: grid([['24 sections', { sections: 24 }]], Object.keys(AWARDS)),
  rolls: grid([4, 16].map(rolls => [`${rolls} rolls`, { rolls }]).concat([.2, .7].map(matter => [`${matter} matter`, { matter }]), [.2, .8].map(lesson => [`lesson ${lesson}`, { lesson }]))),
  table: grid([['party of 3', { party: ['free', 'steady', 'saver'] }], ['party of 5', { party: ['free', 'steady', 'careful', 'saver', 'free'] }], ['prices 2/3/6', { prices: { fresh: 2, five: 3, eight: 6 } }], ['prices 1/2/4', { prices: { fresh: 1, five: 2, eight: 4 } }]]),
  exploits: grid([['exploits', { party: ['broke', 'dumper', 'investor', 'never'] }]], [...MAIN, 'low1', 'low2', 'least5', 'last3']),
  exploits24: grid([['exploits 24', { sections: 24, party: ['broke', 'dumper', 'investor', 'never'] }]], MAIN),
  sametable: grid(['free', 'saver', 'dumper'].map(h => [`all ${h}`, { party: solo(h) }])),
};
const main = (runs, names) => names.forEach(name => {
  console.log(`\n${name} (${runs} campaigns)\n${HEAD}`);
  REPORTS[name].forEach(([label, change]) => console.log(block(label, change, runs).join('\n')));
});
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main(Number(process.argv[2]) || 1000, process.argv[3] ? process.argv.slice(3) : Object.keys(REPORTS));
