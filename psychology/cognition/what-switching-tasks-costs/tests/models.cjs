'use strict';
// Checks the page's models against calculations that share no code with models.js, pins the numbers the prose states, and
// verifies copy parity, English without Chinese, and REGISTRY.json.
// Run: node psychology/cognition/what-switching-tasks-costs/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const say = (key, want) => ok(`prose ${key}`, B[key] === want, `${B[key]}, expected ${want}`);

/* an independent sampler: another generator (xorshift128) and the polar method for normals */
let x = 123456789, y = 362436069, z = 521288629, w = 88675123;
const U = () => { const t = x ^ (x << 11); x = y; y = z; z = w; w = (w ^ (w >>> 19) ^ t ^ (t >>> 8)) >>> 0; return (w + 0.5) / 4294967296; };
let spare = null;
const G = () => { if (spare != null) { const v = spare; spare = null; return v; } let a, b, s; do { a = 2 * U() - 1; b = 2 * U() - 1; s = a * a + b * b; } while (s >= 1 || s === 0); const m = Math.sqrt(-2 * Math.log(s) / s); spare = b * m; return a * m; };

const mean = a => a.reduce((s, v) => s + v, 0) / a.length;
const mid = a => { const s = Float64Array.from(a).sort(); return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2; };

/* ch1: the order of trials. Labels are worked out again here from the rules shown, not from the page's own label */
{
  const right = { par: d => (d % 2 === 1 ? 'L' : 'R'), mag: d => (d < 5 ? 'L' : 'R') }; let bad = 0, side = 0, sw1 = 0, seqs = new Set();
  for (let s = 1; s <= 400; s++) {
    const T = M.trials(s, 24, s % 2 ? 12 : 4), P = T.filter(q => q.practice), Q = T.filter(q => !q.practice);
    if (P.length !== (s % 2 ? 12 : 4) || Q.length !== 49 || Q[0].kind !== 'first' || P[0].kind !== 'first') bad++;
    let nS = 0, nR = 0; for (const B of [P, Q]) B.forEach((q, i) => { if (i) { const k = q.rule === B[i - 1].rule ? 'repeat' : 'switch'; if (k !== q.kind) bad++; if (B === Q) k === 'switch' ? nS++ : nR++; if (q.digit === B[i - 1].digit) bad++; } if (q.digit === 5 || q.digit < 1 || q.digit > 9 || q.side !== right[q.rule](q.digit)) bad++; });
    if (nS !== 24 || nR !== 24) bad++; side += Q.filter(q => q.side === 'L').length; if (Q[1].kind === 'switch') sw1++; seqs.add(Q.map(q => q.kind[0]).join(''));
  }
  ok('400 random orders: labels, sides, 24 + 24', bad === 0, bad); near('left and right about even', side / (400 * 49), 0.5, 0.03); near('first counted trial is a switch half the time', sw1 / 400, 0.5, 0.08); ok('orders differ', seqs.size === 400);
}
/* ch1: scoring, first by hand */
{
  const r = (kind, rt, right = true, more = {}) => ({ kind, rt, ok: right, practice: false, hidden: false, ...more }), rows = [r('repeat', 9, true, { practice: true }), r('first', 3000)];
  for (let i = 0; i < 9; i++) rows.push(r('repeat', 500 + 10 * i), r('switch', 700 + 10 * i));
  rows.push(r('switch', 100), r('repeat', 9999), r('repeat', 300, true, { hidden: true }), r('switch', 650, false), r('repeat', 5000 / 2), r('repeat', 540));
  const q = M.score(rows, 1); near('median, same rule', q.medR, 540, 1e-9); near('median, other rule', q.medS, 740, 1e-9); near('cost', q.cost, 200, 1e-9);
  ok('what was left out', q.out.time === 2 && q.out.afterError === 1 && q.out.hidden === 1, JSON.stringify(q.out)); ok('errors by kind', q.err.switch === 1 && q.err.repeat === 0 && q.tot.switch === 11 && q.tot.repeat === 12, JSON.stringify([q.err, q.tot]));
  ok('too few trials gives no number', M.score(rows.slice(0, 12), 1).enough === false && M.score(rows.slice(0, 12), 1).cost === undefined);
}
/* ch1: scoring on readers invented HERE (own sampler, own skewed shape) with a known cost */
for (const [cost, shape] of [[0, 'exp'], [200, 'exp'], [350, 'exp'], [200, 'ln']]) for (const nn of [24, 96]) {
  const est = [], N = 500; let cover = 0;
  for (let i = 0; i < N; i++) {
    const rows = M.trials(90000 + i, nn, 12).map((q, j, A) => { const chg = !q.practice && j && !A[j - 1].practice && q.rule !== A[j - 1].rule; const base = shape === 'exp' ? 600 + 80 * G() - 170 * Math.log(U()) : 420 + 250 * Math.exp(0.5 * G()); return { kind: q.kind, practice: q.practice, rt: base + (chg ? cost : 0), ok: U() > (chg ? 0.08 : 0.04), hidden: false }; });
    const q = M.score(rows, i + 1); est.push(q.cost); if (q.lo <= cost && cost <= q.hi) cover++;
  }
  near(`recovers ${cost} ms (${shape}, ${nn} of each)`, mean(est), cost, 10); near(`range covers the truth about 95% of the time (${cost}, ${shape}, ${nn})`, cover / N, 0.955, 0.035);
  if (cost === 200 && shape === 'exp') { est.sort((a, b) => a - b); const w = est[Math.floor(N * 0.975)] - est[Math.floor(N * 0.025)]; ok(`one result wobbles as the page says (${nn})`, Math.abs(w - (nn === 24 ? 230 : 110)) < 40, w); }
}
say('ch1.lo', '90'); say('ch1.hi', '320'); say('ch1.lo4', '140'); say('ch1.hi4', '250');

/* ch2: arithmetic on published figures */
// 24 cards, 23 changes (their equation 1): the published costs and the published times must give the same shares
[[545, 2094, 'ch2.s1', '25'], [582, 1830, 'ch2.s2', '30'], [1386, 3080, 'ch2.s3', '43']].forEach(([c, a, k, v], i) => { near('share from the cost ' + k, c * 23 / 24 / a, 1 - M.DATA.rubin.rep[i] / a, 0.001); say(k, v); }); near('0.6 s in three minutes', 0.6 / 180.6, 0.0033, 0.0001); say('ch2.thin', '0.3');

/* ch3: the bottleneck, stepped forward one millisecond at a time */
for (const [gap, b1, b2] of [[0, 350, 350], [100, 350, 350], [100, 100, 350], [350, 350, 50], [351, 350, 50], [800, 800, 200], [1200, 50, 800]]) {
  let st = [['A', 150, 0], ['A', 150, gap]], free = true, holder = -1, end = [0, 0], left = [150, 150], b = [b1, b2], waited = 0;
  for (let t = 0; t < 5000 && !(end[0] && end[1]); t++) {
    for (const i of [0, 1]) { const s = st[i]; if (t < s[2]) continue; if (s[0] === 'A' && left[i] === 0) s[0] = 'Q'; if (s[0] === 'B' && left[i] === 0) { s[0] = 'C'; left[i] = 150; free = true; } if (s[0] === 'C' && left[i] === 0) { s[0] = 'D'; end[i] = t; } }
    for (const i of [0, 1]) if (st[i][0] === 'Q') { if (free) { free = false; st[i][0] = 'B'; left[i] = b[i]; } else waited += i; }
    for (const i of [0, 1]) if (t >= st[i][2] && 'ABC'.includes(st[i][0])) left[i]--;
  }
  const q = M.prp({ gap, b1, b2 }); near(`bottleneck ${gap}/${b1}/${b2}: first`, q.rt1, end[0], 1); near(`bottleneck ${gap}/${b1}/${b2}: second`, q.rt2, end[1] - gap, 1); near(`bottleneck ${gap}/${b1}/${b2}: wait`, q.wait, waited, 1);
}
say('ch3.wait', '250'); say('ch3.rt2', '900'); say('ch3.alone', '650'); say('ch3.short', '0'); say('ch3.metres', '28');

/* ch4: fading place marker. One published point sets the rate, the other checks it, for a wide range of starting rates */
for (const p0 of [0.005, 0.01, 0.02, 0.05]) {
  near(`2.8 s doubles (${p0})`, M.place({ p0, t: 2.8 }).times, 2, 1e-9); near(`4.4 s: published 3 times (${p0})`, M.place({ p0, t: 4.4 }).times, 3, 0.1);
  // the odds stepped forward in hundredths of a second instead of by formula
  const k = M.rate(p0); let o = p0 / (1 - p0); for (let i = 0; i < 440; i++) o *= 1 + k * 0.01 + (k * 0.01) ** 2 / 2; near(`stepped odds (${p0})`, M.place({ p0, t: 4.4 }).p, o / (1 + o), 1e-5);
}
near('no fading, no change', M.place({ fade: 0, t: 10 }).times, 1, 1e-12); ok('a marker helps', M.place({ note: 0.5 }).times < M.place({}).times); ok('never above certainty', M.place({ t: 15, fade: 2, p0: 0.05 }).p < 1);
near('random interruptions', M.placeRuns({}, 200000, 3) / 200000, M.place({}).p, 0.002); say('ch4.raw', '6.0'); { let q = Math.log(0.018 / 0.982); const s = (Math.log(0.043 / 0.957) - Math.log(0.02 / 0.98)) / 276; for (let i = 0; i < 436; i++) q += s; near('unrounded rates: guess for 4.36 s', 1 / (1 + Math.exp(-q)), 0.058, 0.003); } say('ch4.x', '2.9'); say('ch4.xLo', '2.9'); say('ch4.xHi', '3.0');

/* ch5: a log-normal with the published mean and standard deviation, sampled */
{
  const L = M.lopsided(25 + 26 / 60, 54.8), v = []; for (let i = 0; i < 2000000; i++) v.push(L.median * Math.exp(L.s * G())); const m = mean(v); near('mean', m, 25.43, 0.4); near('standard deviation', Math.sqrt(mean(v.map(q => (q - m) ** 2))), 54.8, 6); near('middle', mid(v), L.median, 0.1); say('ch5.med', '11');
}

/* ch7: schedules, worked minute by minute */
{
  const walk = (sizes, slice, lose) => { const left = sizes.slice(), done = []; let t = 0, i = 0, on = 0, prev = -1; while (left.some(v => v > 0)) { if (left[i] === 0) { i = (i + 1) % left.length; on = 0; continue; } if (on === 0 && prev !== i && prev !== -1) t += lose; prev = i; left[i]--; t++; on++; if (left[i] === 0) { done[i] = t; i = (i + 1) % left.length; on = 0; } else if (on === slice) { i = (i + 1) % left.length; on = 0; } } return { avg: mean(done) / 480, last: Math.max(...done) / 480, done: done.map(v => v / 480) }; };
  for (const o of [{}, { lose: 10 }, { k: 2, w: 10, slice: 1 }, { k: 5, w: 2.5, slice: 0.25, lose: 7 }, { short: true }, { short: true, lose: 10, slice: 0.1 }, { k: 4, w: 0.5, slice: 2, lose: 30 }]) {
    const J = M.juggle(o), a = walk(J.sizes, 1e9, J.P.lose), b = walk(J.sizes, Math.round(J.P.slice * 480), J.P.lose), T = JSON.stringify(o); near('in turn ' + T, J.turn.avg, a.avg, 1e-9); near('rotation ' + T, J.mix.avg, b.avg, 1e-9); near('rotation, last ' + T, J.mix.last, b.last, 1e-9); near('rotation, final job ' + T, J.mix.done[J.P.k - 1], b.done[J.P.k - 1], 1e-9);
  }
  near('Coviello et al., alternate days', M.juggle({ k: 2, w: 10, slice: 1 }).mix.avg, 19.5, 1e-9); near('Coviello et al., in sequence', M.juggle({ k: 2, w: 10, slice: 1 }).turn.avg, 15, 1e-9);
  // equal jobs, free switching: rotation never beats doing them in turn, whatever the settings
  let worse = 0; for (const k of [2, 3, 5]) for (const w of [0.5, 1, 4, 10]) for (const slice of [0.05, 0.3, 1, 2]) { const J = M.juggle({ k, w, slice }); if (J.mix.avg < J.turn.avg - 1e-9) worse++; } ok('equal jobs: rotation never helps the average', worse === 0);
  say('ch7.turn', '2'); say('ch7.mix', '2.95'); say('ch7.b1', '15'); say('ch7.b2', '19.5'); say('ch7.lastC', '4.2'); say('ch7.lostH', '9.8'); say('ch7.sTurn', '2.25'); say('ch7.sMix', '0.75'); say('ch7.sAvgT', '1.75'); say('ch7.sAvgM', '1.73');
}

/* ch8: random pairs drawn from a correlated population */
for (const r of [0, Math.tanh(0.091), 0.5]) { let hit = 0; const N = 400000; for (let i = 0; i < N; i++) { const a = G(), b = G(), c = -r * a + Math.sqrt(1 - r * r) * G(), d = -r * b + Math.sqrt(1 - r * r) * G(); if ((a > b) === (c < d)) hit++; } near(`pairs at r = ${r.toFixed(3)}`, M.pairs(r), hit / N, 0.003); }
say('ch8.pair', '53'); say('ch8.r2', '0.8');

/* copy, HTML, registry */
if (fs.existsSync(path.join(DIR, 'copy.en.js'))) {
  const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
  const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  for (const k of ek) ok(`en no CJK in ${k}`, !/[\u4e00-\u9fff]/.test(String(E[k])), E[k]);
  // every computed number stands in both languages
  for (const l of ['zh', 'en']) { const src = fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8'), used = new Set([...src.matchAll(/\{=([\w.]+)\}/g)].map(m => m[1])); for (const k of used) ok(`${l} binding ${k}`, B[k] != null); for (const k of Object.keys(B)) ok(`${l} uses ${k}`, used.has(k)); }
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs')), raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed Chinese in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'); ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const miss = [...new Set([...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.') && Z[k] == null))]; ok('keys used by app.js exist', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys || {})) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page is live', PJ.status === 'live');
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')); ok('six concepts and the frontier', R.concepts.length <= 7);
  for (const c of R.concepts) ok(`anchor ${c.anchor}`, raw.includes(`id="${c.anchor.slice(1)}"`));
  const all = R.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase())); ok('no duplicate alias', new Set(all).size === all.length);
  const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), taken = new Map(); for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== R.slug) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const clash = all.filter(a => taken.has(a)); ok('no alias clash', clash.length === 0, clash.join()); ok('new concept ids', R.concepts.every(c => !SR.concepts[c.id] || SR.concepts[c.id].page === R.slug));
  ok('related pages are live', R.concepts.every(c => c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')));
}

if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
