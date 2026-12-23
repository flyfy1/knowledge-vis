'use strict';
// Checks the page's models against random simulations that share no code with models.js, closed forms and published figures,
// pins the numbers the prose states, and verifies copy parity, English without Chinese, and REGISTRY.json.
// Run: node society/work/why-performance-ratings-go-wrong/tests/models.cjs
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
const rate = (N, f) => { let h = 0; for (let i = 0; i < N; i++) if (f()) h++; return h / N; };

near('normal 1.96', M.Phi(1.96), 0.9750021, 1e-6); near('normal 90%', M.ppf(0.9), 1.2815516, 1e-6);

/* ch1: two people from two different teams, whole teams simulated */
for (const o of [{}, { lam: 1.2 }, { tau: 1 }, { n: 3, tau: 0.6 }]) {
  const P = Object.assign({ lam: 0.8, tau: 0.3, n: 8 }, o), R = M.lenient(o); let raw = 0, cen = 0; const N = 100000;
  const team = () => { const a = P.tau * G(), b = P.lam * G(); let s0 = 0, t0 = 0, sum = 0; for (let i = 0; i < P.n; i++) { const t = a + G(), s = t + b + Math.sqrt(0.5) * G(); if (!i) { s0 = s; t0 = t; } sum += s; } return [t0, s0, s0 - sum / P.n]; };
  for (let i = 0; i < N; i++) { const p = team(), q = team(); if ((p[0] > q[0]) === (p[1] > q[1])) raw++; if ((p[0] > q[0]) === (p[2] > q[2])) cen++; }
  near('leniency, raw ' + JSON.stringify(o), R.rawRight, raw / N, 0.007); near('leniency, levelled ' + JSON.stringify(o), R.cenRight, cen / N, 0.007);
}
{ let s = 0; for (let i = 0; i < 200000; i++) s += Math.abs(0.8 * G() - 0.8 * G()); near('average gap in strictness', M.lenient().gap, s / 200000, 0.01); }
say('ch1.raw', '75'); say('ch1.cen', '76'); say('ch1.raw12', '70'); say('ch1.rawT', '79'); say('ch1.cenT', '68');

/* ch3: Spearman-Brown by hand, then pairs of people rated by k raters */
near('two raters', M.shares({ k: 2 }).rel, 2 * 0.52 / 1.52, 1e-12); near('three raters', M.shares({ k: 3 }).rel, 3 * 0.52 / 2.04, 1e-12); near('five raters', M.shares({ k: 5 }).rel, 5 * 0.52 / 3.08, 1e-12);
for (const [p, k, l, cal] of [[0.52, 1, 0.2, false], [0.52, 3, 0.2, false], [0.65, 1, 0.2, false], [0.21, 1, 0.2, false], [0.45, 2, 0.3, true]]) {
  const one = () => { const t = Math.sqrt(p) * G(); let e = 0; for (let j = 0; j < k; j++) e += (cal ? 0 : Math.sqrt(l) * G()) + Math.sqrt(1 - p - l) * G(); return [t, t + e / k]; };
  near(`order right, ${[p, k, l, cal]}`, M.shares({ p, k, l, cal }).right, rate(150000, () => { const a = one(), b = one(); return (a[0] > b[0]) === (a[1] > b[1]); }), 0.006);
}
say('ch3.wrong', '24'); say('ch3.wrong65', '20'); say('ch3.k2', '0.68'); say('ch3.k3', '0.76'); say('ch3.k5', '0.84'); say('ch3.wrong3', '16');
near('half and half agrees with the older correlation', M.DATA.jackson.person / 100, 0.52, 0.03);

/* ch4: the regression in Sturman et al. 2005 (Table 2) worked by hand, then pairs of years drawn at random; cut-off for the top tenth from tables */
near('one year apart, all measures', M.lagged(M.DATA.sturman.all, 1), 0.463, 1e-9); near('one year apart, ratings', M.lagged(M.DATA.sturman.split, 1), 0.582, 1e-9); near('one year apart, objective', M.lagged(M.DATA.sturman.split, 1, true), 0.362, 1e-9);
// Table 3 of the paper prints one-year values for simple and complex jobs: .58 and .59 (ratings), .36 and .37 (objective)
near('printed one-year value, ratings', M.lagged(M.DATA.sturman.split, 1), (0.58 + 0.59) / 2, 0.006); near('printed one-year value, objective', M.lagged(M.DATA.sturman.split, 1, true), (0.36 + 0.37) / 2, 0.006);
for (const q of [0.362, 0.463, 0.582]) {
  const T = M.twoYears(q, 0.1); let c = 0, a = 0, b = 0, s = 0; for (let i = 0; i < 600000; i++) { const u = G(), v = q * u + Math.sqrt(1 - q * q) * G(); if (u > 1.2815516) { c++; a += u; b += v; if (v > 1.2815516) s++; } }
  near('top tenth now ' + q, T.mean, a / c, 0.01); near('top tenth next year ' + q, T.next, b / c, 0.015); near('still in the top tenth ' + q, T.stay, s / c, 0.008);
}
say('ch4.now', '1.75'); say('ch4.next', '1.02'); say('ch4.lo', '25'); say('ch4.mid', '30'); say('ch4.hi', '38');

/* ch5: closed forms for one result a year, then sorted random years */
near('one exponential result, top 5%', M.year({ kind: 'wins', k: 1 }).top5, 0.05 * (1 + Math.log(20)), 0.002);
near('one Pareto result, top 5%', M.year({ kind: 'jackpot', k: 1 }).top5, Math.pow(0.05, 0.8 / 1.8), 0.002);
for (const [kind, k, tol] of [['wins', 12, 0.002], ['wins', 50, 0.002], ['steady', 1, 0.002], ['jackpot', 12, 0.02]]) {
  const m = 0.8 / 1.8, one = { wins: () => -Math.log(U()), steady: () => { let s = 0; for (let i = 0; i < 25; i++) s -= Math.log(U()); return s / 25; }, jackpot: () => m * Math.pow(U(), -1 / 1.8) }[kind], v = []; for (let i = 0; i < 200000; i++) { let s = 0; for (let j = 0; j < k; j++) s += one(); v.push(s); } v.sort((a, b) => b - a);
  const sum = v.reduce((a, b) => a + b, 0), top = v.slice(0, 10000).reduce((a, b) => a + b, 0); near(`top 5%, ${kind} ${k}`, M.year({ kind, k }).top5, top / sum, tol);
}
near('the jackpot setting still sits near the published 26% (chosen to, so no test of the model)', M.year({ kind: 'jackpot', k: 1 }).top5 * 100, M.DATA.oboyle.top5, 1);
for (const a of [1.5, 2.5]) { const v = []; for (let i = 0; i < 400000; i++) v.push(Math.pow(U(), -1 / a)); v.sort((p, q) => q - p); // mean is a / (a - 1): the drawn total is too noisy for a tail this long, so only the top part is exact
  const rest = v.slice(20000).reduce((p, q) => p + q, 0) / 400000, mean = a / (a - 1); near('other jackpot sizes, exponent ' + a, M.paretoTop(a, 0.05), 1 - rest / mean, 0.004); }
say('ch5.thin', '17'); say('ch5.fat', '37'); say('ch5.w1', '20'); say('ch5.w12', '8'); say('ch5.w50', '6.5'); say('ch5.j1', '26'); say('ch5.j12', '13');

/* ch6: teams simulated person by person; the company cut-off is the fixed tenth of a large company */
near('nobody from the bottom tenth', M.quota().none, Math.pow(0.9, 10), 1e-9);
for (const o of [{}, { r: 0.45 }, { tau: 0.4 }, { n: 50, k: 5 }, { r: 0.9999 }]) {
  const P = Object.assign({ n: 10, k: 1, r: 0.65, tau: 0 }, o), Q = M.quota(o), N = P.n > 10 ? 12000 : 60000; let hit = 0, up = 0, none = 0;
  for (let j = 0; j < N; j++) { const T = Math.sqrt(P.tau) * G(), t = []; for (let i = 0; i < P.n; i++) { const h = T + Math.sqrt(1 - P.tau) * G(); t.push([h, h + Math.sqrt((1 - P.r) / P.r) * G()]); } if (!t.some(p => p[0] < -1.2815516)) none++; t.sort((a, b) => a[1] - b[1]); for (let i = 0; i < P.k; i++) { if (t[i][0] < -1.2815516) hit++; if (t[i][0] > 0) up++; } }
  near('quota hit ' + JSON.stringify(o), Q.hit, hit / N / P.k, 0.009); near('quota above ' + JSON.stringify(o), Q.above, up / N / P.k, 0.008); near('quota none ' + JSON.stringify(o), Q.none, none / N, 0.009);
}
say('ch6.none', '35'); say('ch6.hit', '47'); say('ch6.miss', '53'); say('ch6.perfect', '65'); say('ch6.hit45', '38'); say('ch6.hitT', '32'); say('ch6.aboveT', '17'); say('ch6.n50', '55');

/* ch7: a company of 40,000 people, one by one */
near('first-year gain, closed form', M.yank().first, 0.17549833 * Math.sqrt(0.65) * 0.9, 0.0005);
for (const o of [{}, { v: 0.2 }, { f: 0.05 }, { r: 0.45, h: 0.3 }]) {
  const P = Object.assign({ f: 0.1, r: 0.65, v: 0.1, h: 0 }, o), N = 40000, s = Math.sqrt((1 - P.r) / P.r), Y = M.yank(o); let a = Float64Array.from({ length: N }, G), b = Float64Array.from({ length: N }, G), five = 0, wrong = 0;
  for (let t = 1; t <= 20; t++) {
    const r = a.map(q => q + s * G()), cut = Float64Array.from(r).sort()[Math.floor(P.f * N)], edge = Float64Array.from(a).sort()[Math.floor(P.f * N)]; let fired = 0;
    for (let i = 0; i < N; i++) { if (r[i] < cut) { fired++; if (t === 1 && a[i] >= edge) wrong++; a[i] = P.h + G(); } else if (U() < P.v) a[i] = P.h + G(); if (U() < P.v) b[i] = P.h + G(); } if (t === 1) near('fired by mistake ' + JSON.stringify(o), Y.wrong, wrong / fired, 0.03);
    const g = (a.reduce((p, q) => p + q, 0) - b.reduce((p, q) => p + q, 0)) / N; if (t === 5) five = g; if (t === 20) near('gain in year 20 ' + JSON.stringify(o), Y.last, g, 0.03);
  }
  near('gain in year 5 ' + JSON.stringify(o), Y.five, five, 0.03);
}
// the published directions: early gains, more with more fired, more with fewer leaving
for (const r of [0.45, 0.65, 0.85]) for (const f of [0.05, 0.1, 0.2]) { const Y = M.yank({ r, f }); ok(`most of the gain comes early, r ${r}, f ${f}`, Y.share5 > 0.5 && Y.gain[5] - Y.gain[0] > Y.gain[20] - Y.gain[15]); ok('more fired, more gain', M.yank({ r, f: f + 0.05 }).last > Y.last); ok('fewer leaving, more gain', M.yank({ r, f, v: 0.02 }).last > Y.last); }
ok('nobody fired, nothing changes', M.yank({ f: 0 }).gain.every(g => Math.abs(g) < 1e-9));
say('ch7.one', '0.13'); say('ch7.five', '0.36'); say('ch7.last', '0.54'); say('ch7.share', '66'); say('ch7.wrong', '43'); say('ch7.v2', '0.35'); say('ch7.f5', '0.38'); say('ch7.even', '5');

/* ch8 */
for (const d of [0.04, 0.11, 0.27]) near('one from each group, gap ' + d, M.above(d), rate(400000, () => d + G() > G()), 0.004);
say('ch8.roth', '53'); say('ch8.joshi', '51'); say('ch8.race', '58'); near('fourteen times', M.DATA.gender.pay / M.DATA.gender.joshi, 14, 1e-9);

/* ch9: against the figures printed in Pluchino et al. 2010; one of the six is off by more and is reported on the page */
{
  const D = M.DATA.peter, cs = M.promote({ carry: 'cs' }), ph = M.promote({ carry: 0 }), one = M.promote({ carry: 1 });
  near('start', cs.start, D.start, 0.5); { let s = 0; for (let i = 0; i < 400000; i++) s += Math.max(1, Math.min(10, 7 + 2 * G())); near('start, drawn', cs.start, 10 * s / 400000, 0.03 * 3); }
  // the gains do not hang on the seeds: 40 repeats against 200
  for (const c of ['cs', 0, 1]) { const more = M.promote({ carry: c, reps: 200 }).gain, few = M.promote({ carry: c }).gain; for (const r of M.RULES) near(`steady over seeds, ${c}, ${r}`, few[r], more[r], 0.4); }
  ok('random change at promotion is what softens "promote the worst"', cs.gain.worst - one.gain.worst > 2);
  for (const r of ['best', 'random', 'worst']) { near('skills redrawn, ' + r, ph.gain[r], D.ph[r], 2); ok('direction, carried over, ' + r, Math.sign(cs.gain[r]) === Math.sign(D.cs[r])); }
  near('carried over, best', cs.gain.best, D.cs.best, 2); near('carried over, random', cs.gain.random, D.cs.random, 2); near('carried over, worst: known gap', cs.gain.worst, D.cs.worst, 4);
  near('unchanged skill, best', one.gain.best, D.cs.best, 2);
  for (let c = 0; c <= 10; c++) { const g = M.promote({ carry: c / 10 }).gain; ok(`a hint about the next job always helps, carry ${c / 10}`, g.fit > 4 && g.fit < 9 && g.fit > g.random, g.fit); }
  say('ch9.phB', '\u22128.5'); say('ch9.phW', '+13.7'); say('ch9.phR', '+2.4'); say('ch9.csB', '+10.7'); say('ch9.csW', '\u22125.1'); say('ch9.csB2', '+9.2'); say('ch9.csW2', '\u22121.9'); say('ch9.phF', '6');
}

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
