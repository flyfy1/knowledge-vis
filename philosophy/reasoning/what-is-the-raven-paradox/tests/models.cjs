'use strict';
// Recomputes each lab another way (whole numbers, or random draws) and pins every prose number.
// Run: node philosophy/reasoning/what-is-the-raven-paradox/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), read = f => fs.readFileSync(path.join(DIR, f), 'utf8'), PJ = JSON.parse(read('page.json')), REG = JSON.parse(read('REGISTRY.json'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `${a} vs ${b}`);
let sd = 41; const rnd = () => (sd = (sd * 48271) % 2147483647) / 2147483647;

/* number format: a factor is printed as 1 only when it is exactly 1 */
ok('factors as text', [[1, 1, '1'], [100, 90, '1.111'], [1000010, 1000000, '1.00001'], [99990, 100000, '0.9999'], [0, 5, '0'], [1001, 100, '10'], [101, 100, '1.01']].every(([a, b, s]) => M.times(a, b) === s), M.times(1001, 100));
ok('near misses are not 0, 1 or 100', M.pct(0) === '0' && M.pct(1, 0) === '100' && M.pct(1, 1e-9) === '>99.999' && M.pct(1e-9) === '<0.001' && M.pct(0.99) === '99');

/* ch5: build the worlds thing by thing and count, for every way of looking */
{
  const things = (R, N, K, w, rule, keep) => { const o = []; const x = keep === 'total' && rule ? w : 0; for (let i = 0; i < R; i++) o.push({ raven: true, black: rule || i >= w }); for (let i = 0; i < N + x; i++) o.push({ raven: false, black: false }); for (let i = 0; i < K - x; i++) o.push({ raven: false, black: true }); return o; };
  const pool = { ravens: t => t.raven, nonblack: t => !t.black, nonravens: t => !t.raven && !t.black, all: () => true }, kind = { black: t => t.raven && t.black, white: t => t.raven && !t.black, apple: t => !t.raven && !t.black, cat: t => !t.raven && t.black };
  let bad = 0, seen = 0; for (const how of Object.keys(pool)) for (const keep of ['paint', 'total']) for (let w = 1; w <= 9; w++) {
    const kp = how === 'all' ? keep : 'paint', yes = things(10, 40, 20, w, true, kp).filter(pool[how]), no = things(10, 40, 20, w, false, kp).filter(pool[how]), q = M.finds(10, 40, 20, w, how, keep);
    if (things(10, 40, 20, w, true, kp).length !== 70) bad++;
    for (const k of M.KINDS) { seen++; const a = yes.filter(kind[k]).length, b = no.filter(kind[k]).length; if (a + b === 0) { if (q[k]) bad++; continue; } if (!q[k] || a * no.length * q[k].den !== b * yes.length * q[k].num) bad++; }
  } ok(`${seen} rooms counted thing by thing`, bad === 0, bad);
  const f = (how, keep, k) => M.finds(100, 1000000, 100000, 10, how, keep)[k].side; ok('the prose about the apple and the cat', f('nonblack', 'paint', 'apple') === 'for' && f('nonravens', 'paint', 'apple') === 'none' && f('all', 'paint', 'apple') === 'none' && f('all', 'paint', 'cat') === 'none' && f('all', 'total', 'apple') === 'for' && f('all', 'total', 'cat') === 'against' && f('all', 'total', 'black') === 'for' && f('all', 'paint', 'white') === 'out');
}

/* ch4: how many are needed, by multiplying odds one check at a time; the same by drawing */
{
  const steps = (sure, r) => { let o = 1, k = 0; while (o / (1 + o) < sure - 1e-12) { o *= r; k++; } return k; };
  for (const R of [100, 1000]) for (const N of [100, 1000, 10000]) for (const f of M.FS) for (const s of M.SURE) { const w = M.worth(R, N, f), a = steps(s, R / (R - R * f / 100)), b = steps(s, (N + R * f / 100) / N); ok(`needed ${R} ${N} ${f} ${s}`, a === M.need(s, w.lr) && b === M.need(s, w.la), `${a} ${b} / ${M.need(s, w.lr)} ${M.need(s, w.la)}`); ok(`which is worth more ${R} ${N} ${f}`, w.more === (R - w.w === N ? 'same' : R - w.w < N ? 'raven' : 'apple')); }
  ok('one raven is so many others: powers', (() => { const w = M.worth(100, 1000000, 10); return 1.00001 ** Math.floor(w.perRaven) < 100 / 90 && 1.00001 ** Math.ceil(w.perRaven) > 100 / 90; })());
  const w = M.worth(100, 1000000, 10); near('Karmon’s total', w.met, 10000.1 * Math.log(1.00001) / Math.log(10 / 9), 1e-6); ok('close to one raven, below it', w.met > 0.94 && w.met < 0.96);
  /* the black things that are not ravens, counted one by one: 99,990 of them for 100 ravens, each 99,990 / 100,000 */
  let cats = 0; for (let i = 0; i < 99990; i++) cats += Math.log(100000 / 99990); cats /= 100 * Math.log(100 / 90); near('black others per raven', M.blackOthers(100, 100000, 10), cats, 1e-9); ok('apples and black others nearly cancel', Math.abs(w.met - cats) < 0.001, w.met - cats);
  /* what holds for every setting, and what does not */
  let low = 0; for (const R of [2, 10, 40]) for (const N of [1, 40, 300]) for (const K of [45, 60]) for (let v = 1; v <= R; v++) { if (v < R && !(M.finds(R, N, K, v, 'ravens').black.side === 'for')) low++; if (M.finds(R, N, K, v, 'nonblack').apple.side !== 'for') low++; } ok('from the ravens or the non-black things, a find that fits never counts against', low === 0, low);
  { const { yes, no } = M.world(100, 1000000, 100000, 10), lr = yes.black / (yes.black + yes.cat) / (no.black / (no.black + no.cat)); near('a raven drawn from black things supports the rule as in Lab 1, though no counterexample can turn up', lr, w.raven[0] / w.raven[1], 0.001); }
  let hit = 0, pass = 0; for (let i = 0; i < 400000; i++) { const rule = rnd() < 0.5; let all = true; for (let k = 0; k < 7 && all; k++) all = rule || rnd() >= 0.1; if (all) { pass++; hit += rule; } } near('belief after 7 black ravens, by draws', M.belief(7, w.lr), hit / pass, 0.005);
}

/* ch6: Good's worlds in whole numbers */
{
  let bad = 0; for (const b of M.GB) for (const w of M.GW) { const Tb = BigInt(b + w + 1000000), a = 100n * Tb, c = BigInt(b) * 1000100n, q = M.good(b, w), d = M.good(b, w, 'crows'); if (BigInt(q.both[0]) !== a || BigInt(q.both[1]) !== c || (q.side === 'against') !== (a < c)) bad++; if (d.side !== 'for' || d.both[0] / d.both[1] !== (b + w) / b) bad++; if (Math.abs(q.crow[0] / q.crow[1] * q.black[0] / q.black[1] / (q.both[0] / q.both[1]) - 1) > 1e-12) bad++; } ok('32 pairs of worlds; black is always good news', bad === 0, bad);
  const g = M.good(1000, 1); near('Good: “about 10”', g.both[1] / g.both[0], 9.991, 0.0005); ok('with 100 or fewer black ravens it supports the rule', [10, 50, 100].every(b => M.good(b, 1).side === 'for') && [200, 500, 1000].every(b => M.good(b, 1).side === 'against'));
}

/* ch7: checks drawn at random */
{
  for (const [k, cost, money] of [['trip', 1, 10], ['trip', 2, 10], ['ravens', 10, 100], ['ravens', 100, 1000]]) { const { R, N, w } = M.CASES[k], q = M.budget(k, cost, money), T = 60000; let a = 0, b = 0; for (let i = 0; i < T; i++) { let h = false; for (let j = 0; j < q.n1 && !h; j++) h = rnd() * R < w; a += h; h = false; for (let j = 0; j < q.n2 && !h; j++) h = rnd() * (N + w) < w; b += h; } near(`first side, by draws ${k} ${cost}`, q.p1, a / T, 0.008); near(`other side, by draws ${k} ${cost}`, q.p2, b / T, 0.008); }
  ok('who is ahead', M.budget('ravens', 1000, 100000).ahead === 'first' && M.budget('ravens', 20000, 100000).ahead === 'second' && M.budget('trip', 1, 10).ahead === 'second'); ok('19 people without a form, 4 of them went', M.CASES.trip.N + M.CASES.trip.w === 19);
}

/* ch8: one factor at a time */
{
  let bad = 0; for (const s of [0, 10, 100, 1000]) for (const Q of M.QS) for (const e of M.ES) for (let k = 0; k <= 5; k++) { const er = e ? 1 / e : 0; let a = 1, b = 1; for (let i = 0; i < s; i++) { a *= 1 - er; b *= (1 - 1 / Q) * (1 - er) + er / Q; const m = a + b; a /= m; b /= m; } for (let i = 0; i < k; i++) { a *= er; b *= (1 - er) / Q + er * (1 - 1 / Q); const m = a + b; a /= m; b /= m; } const r = M.reports(s, Q, e, k); if (Math.abs(r.strict - a / (a + b)) > 1e-9 || Math.abs(r.strict + r.loose - 1) > 1e-9) bad++; if (Math.abs(r.odds[0] / r.odds[1] - er / ((1 - er) / Q + er * (1 - 1 / Q))) > 1e-9) bad++; } ok('360 settings of the reports, step by step', bad === 0, bad);
  near('five reports, multiplied out', (1998 / 1000) ** 5, Number(B['ch8.five']), 0.5);
  ok('one true counterexample leaves nothing of the strict rule', M.reports(10000, 1000, 0, 1).strict === 0 && M.reports(10000, 1000, 0, 1).loose === 1);
}

/* prose, wording rules and registry */
{
  const want = { 'ch4.raven': '1.111', 'ch4.apple': '1.00001', 'ch4.per': '10,536', 'ch4.nr': '44', 'ch4.na': '459,515', 'ch6.ten': '10', 'ch7.even': '10,536', 'ch8.half': '0.5', 'ch8.five': '32', 'ch10.cats': '0.95', 'ch10.met': '0.95' };
  ok('no unpinned number', Object.keys(B).sort().join() === Object.keys(want).sort().join()); for (const k in want) ok('prose ' + k, B[k] === want[k], B[k]);
  ok('same keys in both languages', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
  const slots = s => (String(s).match(/\{[a-z]\}/g) || []).sort().join(); ok('same slots in both languages', Object.keys(Z).every(k => slots(Z[k]) === slots(E[k])), Object.keys(Z).filter(k => slots(Z[k]) !== slots(E[k])).join());
  const app = read('app.js'); ok('only the language is stored; nothing is sent', (app.match(/setItem/g) || []).length === 1 && !/sessionStorage|fetch\(|sendBeacon|XMLHttp|dataLayer|gtag|document\.cookie|indexedDB|new Image|WebSocket/.test(app));
  const SITE = JSON.parse(fs.readFileSync(path.join(DIR, '../../../site-registry.json'), 'utf8')).pages, refs = JSON.parse(read('refs.json')).refs, dead = refs.filter(r => !SITE[r.to] || SITE[r.to].status !== 'live' || !SITE[r.to].anchors.includes(r.anchor)); ok('every linked page is live and has the section', refs.length > 0 && dead.length === 0, dead.map(r => r.to + '#' + r.anchor).join());
  ok('status is absent (draft) or live (registered)', !('status' in PJ) || PJ.status === 'live', PJ.status); for (const [l, L] of [['zh', Z], ['en', E]]) { ok(l + ' registry title is the heading', L['doc.title'].startsWith(REG.title[l]), L['doc.title']); ok(l + ' registry description', L['doc.desc'] === REG.desc[l]); }
  ok('seven concepts, anchors in the page', REG.concepts.length === 7 && REG.concepts.every(c => /^#ch([1-9]|1[01])$/.test(c.anchor)));
  const ALL = JSON.parse(fs.readFileSync(path.join(DIR, '../../../site-registry.json'), 'utf8')).concepts, taken = new Set(), norm = x => x.toLowerCase().trim(); for (const [id, c] of Object.entries(ALL)) { if (c.page === REG.slug) continue; taken.add('id ' + id); for (const l of ['zh', 'en']) { taken.add(norm(c.title[l] || '')); for (const x of (c.aliases && c.aliases[l]) || []) taken.add(norm(x)); } }
  const clash = REG.concepts.flatMap(c => [c.id].filter(x => taken.has('id ' + x)).concat(['zh', 'en'].flatMap(l => [c.title[l], ...c.aliases[l]].filter(x => taken.has(norm(x)))))); ok('no concept id, title or alias taken by another page', taken.size > 5000 && clash.length === 0, clash.join() + ' of ' + taken.size);
}
console.log(`${n - fails}/${n} model checks passed`); process.exit(fails ? 1 : 0);
