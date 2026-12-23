'use strict';
// Checks the page's models against published figures, printed tables or a calculation written separately here (simulation with another random
// number generator, power iteration-free fitting, Simpson's rule), never against models.js itself. Then the prose numbers, copy parity, REGISTRY.json.
// Run: node psychology/individual/what-tests-measure/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
let seed = 4242; const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;          // Park–Miller; the page uses mulberry32
const gauss = () => { let s = 0; for (let i = 0; i < 12; i++) s += rnd(); return s - 6; };      // sum of twelve uniforms; the page uses Box–Muller
const mean = a => a.reduce((x, y) => x + y, 0) / a.length, sd = a => { const m = mean(a); return Math.sqrt(mean(a.map(x => (x - m) ** 2))); };
const PHI = z => { const N = 4000, a = -9, h = (z - a) / N; let s = 0; for (let i = 0; i <= N; i++) { const x = a + i * h; s += Math.exp(-x * x / 2) * (i === 0 || i === N ? 1 : i % 2 ? 4 : 2); } return s * h / 3 / Math.sqrt(2 * Math.PI); };
const says = (key, zh, en) => ok(`text ${key}: ${zh}`, String(Z[key]).includes(zh) && String(E[key]).includes(en || zh), `${Z[key]} | ${E[key]}`);

/* normal curve: Simpson's rule and printed-table values */
for (const z of [-2.5, -1, 0, 0.7, 1.96, 2.9, 3.1, 4]) near(`Phi(${z})`, M.Phi(z), PHI(z), 1e-9);
near('table 1', M.Phi(1), 0.8413, 5e-5); near('table 2', M.Phi(2), 0.9772, 5e-5); near('inverse .975', M.inv(0.975), 1.95996, 1e-4); near('inverse .90', M.inv(0.9), 1.28155, 1e-4);

/* ch1: people drawn one at a time; ranks counted, then looked up with Simpson's rule */
for (const [hard, g] of [[0, 0], [-2, 0], [2, 0], [0, 1], [0, -0.56]]) {
  const T = 60000, C = new Array(61).fill(0); for (let i = 0; i < T; i++) { const p = 1 / (1 + Math.exp(hard - 1.3 * (g + gauss()))); let k = 0; for (let q = 0; q < 60; q++) if (rnd() < p) k++; C[k]++; }
  const Q = M.norm({ hard, group: g }), tag = `norm ${hard}/${g}`; near(`${tag} mean`, Q.mean, C.reduce((s, c, k) => s + c * k, 0) / T, 0.25); near(`${tag} adds to 1`, Q.d.reduce((a, b) => a + b), 1, 1e-9);
  for (const k of [15, 30, 45, 60]) { let c = 0; for (let i = 0; i < k; i++) c += C[i]; const r = (c + C[k] / 2) / T; near(`${tag} rank ${k}`, Q.rank[k], r, 0.008); near(`${tag} score ${k} goes with its rank`, PHI((Q.scale[k] - 100) / 15), Q.rank[k], 1e-6); }
  const st = M.steps(Q.d); near(`${tag} the converted chart holds everyone (it stops 3.7 SD out)`, st.reduce((s, x) => s + x.h * (x.b - x.a), 0), 1, 3e-4); const inner = st.filter(x => x.a > 46 && x.b < 154 && x.b - x.a < 4); ok(`${tag} converted chart is the normal curve`, inner.every(x => Math.abs(x.h - Math.exp(-((((x.a + x.b) / 2 - 100) / 15) ** 2) / 2) / 15 / 2.5066) < 0.0006));
}
near('30 years at 0.28 a year is 8.4 points', -M.oldGroup(30) * 15, 8.4, 1e-9);

/* ch2: Hall v. Florida and the WISC-IV retest figures, then simulated people */
{
  const r = 1 - (2.16 / 15) ** 2, b = M.band({ x: 71, r }); near('SEM 2.16 comes back', b.sem, 2.16, 1e-9); near('court range, low 66', b.lo, 66, 1); near('court range, high 76', b.hi, 76, 1);
  near('WISC-IV: 25% moved 10 points or more', M.band({ r: 0.82 }).ten, 0.25, 0.025);
  for (const [x, q] of [[112, 0.82], [130, 0.82], [100, 0.6]]) { const T = 900000, t = [], y = []; let ten = 0; for (let i = 0; i < T; i++) { const tr = Math.sqrt(q) * gauss(), a = 100 + 15 * (tr + Math.sqrt(1 - q) * gauss()), c = 100 + 15 * (tr + Math.sqrt(1 - q) * gauss()); if (Math.abs(a - c) >= 10) ten++; if (Math.abs(a - x) < 1) { t.push(100 + 15 * tr); y.push(c); } } const Q = M.band({ x, r: q }), tag = `band ${x}/${q}`; near(`${tag} best`, Q.best, mean(t), 0.35); near(`${tag} true sd`, Q.ts, sd(t), 0.25); near(`${tag} retest sd`, Q.rs, sd(y), 0.35); near(`${tag} ten`, Q.ten, ten / T, 0.004); near(`${tag} over`, Q.over, mean(t.map(v => (v >= 115 ? 1 : 0))), 0.02); }
}

{ // figure 2: five tests of one invented person, drawn again and again
  const F = M.several(M.FIVE), T = 60000, e = [], a = []; for (let i = 0; i < T; i++) { let s = 0; for (let k = 0; k < 5; k++) { const d = 15 * Math.sqrt(1 - 0.96) * gauss(); if (!k) e.push(d); s += d; } a.push(s / 5); }
  for (const r of F.rows) near(`five tests ${r[0]}`, r[2] - r[0], 1.96 * sd(e), 0.12); near('five tests: average', F.avg[0], mean(M.FIVE.x), 1e-9); near('five tests: range of the average', F.avg[2] - F.avg[0], 1.96 * sd(a), 0.06);
  ok('figure 2: only the highest clears 115, the average range stays below it', M.FIVE.x.filter(x => x >= 115).length === 1 && F.avg[2] < 115); says('dg.cases.aria', '107'); says('dg.cases.aria', '2.6');
}

/* ch4: loadings published for Spearman's table; then gradient fitting instead of eigenvectors; then the analytic overlap */
{
  const R = M.PUB.spearman.R, F = M.one(R); [0.958, 0.882, 0.803, 0.750, 0.673, 0.646].forEach((v, i) => near(`Spearman loading ${i + 1}`, F.a[i], v, 0.0015)); ok('table is symmetric', R.every((r, i) => r.every((x, j) => x === R[j][i])));
  // other settings: pool size, and appetites drawn at random (table built here from counted overlaps)
  for (const [N, hi] of [[100, 0.2], [2000, 0.05], [20000, 0.015]]) { let w = 0; for (let t = 0; t < 20; t++) { const q = Array.from({ length: 6 }, () => 0.35 + 0.35 * rnd()), S = q.map(p => Array.from({ length: N }, () => rnd() < p)), c = S.map(s => s.filter(Boolean).length), T = S.map((a, i) => S.map((b, j) => (i === j ? 1 : a.reduce((k, v, m) => k + (v && b[m] ? 1 : 0), 0) / Math.sqrt(c[i] * c[j])))); w = Math.max(w, M.one(T).miss); } ok(`pool of ${N}: still close to one factor`, w < hi, w); ok(`pool of ${N}: the page's worst cell is of the same size`, M.poolWorst(N) < hi && M.poolWorst(N) > w / 3, `${M.poolWorst(N)} vs ${w}`); }
  { // two separate sets of tests in the world with no general ability: their factors correlate about 1
    const N = 4000, S = Array.from({ length: 12 }, () => { const p = 0.35 + 0.35 * rnd(); return Array.from({ length: N }, () => rnd() < p); }), c = S.map(s => s.filter(Boolean).length), T = S.map((a, i) => S.map((b, j) => (i === j ? 1 : a.reduce((k, v, m) => k + (v && b[m] ? 1 : 0), 0) / Math.sqrt(c[i] * c[j])))), g1 = M.one(T.slice(0, 6).map(r => r.slice(0, 6))).a, g2 = M.one(T.slice(6).map(r => r.slice(6))).a; let x = 0, y = 0; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { x += T[i][6 + j]; y += g1[i] * g2[j]; } near('two sets of tests, two g factors, correlation', x / y, 1, 0.03); }
  near('row averages as in his text', mean(R[4].filter((_, j) => j !== 4)), 0.54, 0.005);
  const fit = R => { let a = R.map(() => 0.5); for (let it = 0; it < 6000; it++) a = a.map((x, i) => { let p = 0, q = 0; R.forEach((_, j) => { if (j !== i) { p += R[i][j] * a[j]; q += a[j] * a[j]; } }); return 0.5 * x + 0.5 * p / q; }); return a; };
  for (const [tag, T] of [['Spearman', R], ['skills', M.skills().R], ['two pools', M.skills({ mix: 0.6 }).R]]) { const a = fit(T), G = M.one(T); near(`${tag}: share by another fit`, G.share, mean(a.map(x => x * x)), 0.001); let w = 0; T.forEach((r, i) => r.forEach((x, j) => { if (i !== j) w = Math.max(w, Math.abs(x - a[i] * a[j])); })); near(`${tag}: worst cell`, G.miss, w, 0.002); }
  for (const [reach, mix] of [[0.5, 1], [0.3, 1], [0.6, 0.5], [0.5, 0]]) { const S = M.skills({ reach, mix }); S.R.forEach((r, i) => r.forEach((x, j) => { if (i <= j) return; const qi = S.q[i], qj = S.q[j], same = (i < 3) === (j < 3), want = (qi * qj * mix * mix + (same ? qi * qj * (1 - mix) ** 2 : 0)) / Math.sqrt(qi * qj); near(`skills ${reach}/${mix} ${i}${j}: shared over used`, x, want, 0.045); })); }
}
{ // the correlation formula itself: give people random skills and add them up
  const K = 200, sets = [0.6, 0.4].map(q => Array.from({ length: K }, () => rnd() < q)), T = 8000, X = [[], []]; for (let i = 0; i < T; i++) { const s = [0, 0]; for (let k = 0; k < K; k++) { const v = rnd() - 0.5; if (sets[0][k]) s[0] += v; if (sets[1][k]) s[1] += v; } X[0].push(s[0]); X[1].push(s[1]); }
  const c = sets[0].filter((v, k) => v && sets[1][k]).length, want = c / Math.sqrt(sets[0].filter(Boolean).length * sets[1].filter(Boolean).length), m = X.map(mean); near('adding up skills gives shared / root(n1 n2)', mean(X[0].map((v, i) => (v - m[0]) * (X[1][i] - m[1]))) / sd(X[0]) / sd(X[1]), want, 0.03);
}

/* ch7: pairs of people drawn */
for (const r of [0, 0.22, 0.54, 0.82]) {
  const T = 300000, s = Math.sqrt(1 - r * r); let pair = 0, top = 0, both = 0; const at = [], z = 0.99446; for (let i = 0; i < T; i++) { const a = gauss(), b = r * a + s * gauss(), c = gauss(), d = r * c + s * gauss(); if ((a > c) === (b > d)) pair++; if (a > 1.28155) { top++; if (b > 1.28155) both++; } at.push(r * z + s * gauss()); }
  at.sort((x, y) => x - y); const Q = M.pred({ r, q: 0.84 }), tag = `r ${r}`; near(`${tag} pair`, Q.pair, pair / T, 0.004); near(`${tag} top tenth`, Q.top, both / top, 0.012); near(`${tag} low`, Q.lo, PHI(at[T / 10]), 0.006); near(`${tag} high`, Q.hi, PHI(at[T * 0.9]), 0.006); near(`${tag} middle`, Q.mid, PHI(at[T / 2]), 0.006);
}

/* ch9: people answering twice */
for (const [r, two, blur] of [[0.81, false], [0.86, false], [0.84, false], [0.84, true], [0.6, true], [0.84, false, true]]) {
  const T = 300000; let s = 0, nr = 0, nf = 0; const X = [], Y = []; for (let i = 0; i < T; i++) { const h = blur ? 0.7 : 0.95, tr = two || blur ? (rnd() < 0.5 ? -h : h) + Math.sqrt(1 - h * h) * gauss() : gauss(), a = Math.sqrt(r) * tr + Math.sqrt(1 - r) * gauss(), b = Math.sqrt(r) * tr + Math.sqrt(1 - r) * gauss(); if (a * b > 0) s++; if (Math.abs(a) < 0.5) { nr++; if (a * b < 0) nf++; } X.push(a); Y.push(b); }
  const Q = M.types({ r, two, blur }), tag = `types ${r}${two ? ' two' : blur ? ' blur' : ''}`; near(`${tag} same`, Q.same, s / T, 0.004); near(`${tag} near`, Q.near, nr / T, 0.004); near(`${tag} near flips`, Q.nearFlip, nf / nr, 0.008); near(`${tag} four`, Q.four, (s / T) ** 4, 0.012); near(`${tag} retest correlation is r`, mean(X.map((x, i) => x * Y[i])) / sd(X) / sd(Y), r, 0.006);
}

{ // the text says a cut away from the middle lets more people keep their type
  const T = 200000, keep = c => { let k = 0; for (let i = 0; i < T; i++) { const t = Math.sqrt(0.86) * gauss(), a = t + Math.sqrt(0.14) * gauss(), b = t + Math.sqrt(0.14) * gauss(); if ((a > c) === (b > c)) k++; } return (k / T) ** 4; }; ok('an off-centre cut keeps more types', keep(0.75) > keep(0) + 0.03);
}

for (const r of [0.5, 0.84, 0.99]) { const f = M.types({ r, blur: true }).dens; ok(`overlapping kinds: one hump at ${r}`, f(0) > f(0.3) && f(0.3) > f(0.6) && f(0.6) > f(1)); } { const f = M.types({ two: true }).dens; ok('separate kinds: two humps', f(0.8) > 1.5 * f(0)); }

/* figures typed into prose and diagrams, against the sources in BRIEF.md */
ok('published figures', JSON.stringify([M.PUB.flynn, M.PUB.norway, M.PUB.school, M.PUB.corr]) === '[{"fluid":0.41,"spatial":0.3,"full":0.28,"crystal":0.21},[[1962,99.5],[1975,102.3],[1989,99.4],[1991,99.7]],[1.197,2.056,5.229],[["edu",0.56,0.48],["grade",0.54,0.44],["occ",0.43,0.36],["job20",0.31,null],["job21",0.22,0.16],["inc",0.2,0.16]]]');
says('dg.flynn.aria', '4.1'); says('dg.norway.aria', '102.3'); says('dg.change.aria', '5.2'); says('dg.corr.aria', '0.43'); says('dg.spear.aria', '0.83');

const want = { 'ch1.two': '68', 'ch1.p130': '2', 'ch1.easyTop': '128', 'ch1.strong': '85', 'ch1.old': '108', 'ch2.rel': '0.98', 'ch2.ten': '27', 'ch2.best130': '125', 'ch4.miss': '0.06', 'ch4.share': '63', 'ch4.lo': '0.41', 'ch4.hi': '0.62', 'ch4.lshare': '52', 'ch4.lmiss': '0.03', 'ch4.pool100': '0.13', 'ch4.pool20000': '0.02', 'ch6.retest': '3.9', 'ch7.lo': '29', 'ch7.hi': '95', 'ch7.pair54': '68', 'ch7.pair22': '57', 'ch7.pair44': '65', 'ch7.pair16': '55', 'ch7.top22': '18', 'ch8.pair28': '59', 'ch9.s81': '80', 'ch9.s86': '83', 'ch9.f81': '41', 'ch9.f86': '47', 'ch9.hump': '90', 'ch9.blur': '49' };
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
ok('every bound number is pinned', Object.keys(B).every(k => want[k] != null));

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.join() === ek.join()); ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const nums = s => (String(s).replace(/<[^>]*>/g, '').replace(/,(?=\d{3})/g, '').match(/\d+(?:\.\d+)?/g) || []).sort().join(' '); const list = zk.filter(k => /^ch\d+\.[nfq]\d$/.test(k)), odd = list.filter(k => nums(Z[k]) !== nums(E[k])); if (process.env.NUMS) odd.forEach(k => console.log(k, nums(Z[k]), '|', nums(E[k])));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'), raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'); ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test((app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')).replace('"PingFang SC"', '')));
  const miss = [...app.matchAll(/'((?:ch\d+|u|dg)\.[a-z0-9.]+)'/gi)].map(m => m[1]).filter(k => !k.endsWith('.') && !/^dg\.spear\.c$/.test(k) && Z[k] == null); ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  const holes = s => (String(s).match(/\{\w+\}/g) || []).sort().join(); const h = zk.filter(k => [...new Set(holes(Z[k]).split(','))].join() !== [...new Set(holes(E[k]).split(','))].join()); ok('same placeholders in both languages', !h.length, h.join());
  ok('page.json: essay layout, no status while a draft (flip at registration)', PJ.layout === 'essay' && PJ.status == null);
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), ME = 'what-tests-measure';
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== ME) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const al = REG.concepts.flatMap(c => [...new Set([...c.aliases.zh, ...c.aliases.en].map(sq))]);
  ok('no duplicate alias', new Set(al).size === al.length, al.filter((a, i) => al.indexOf(a) !== i).join()); ok('no alias collides with a live concept', al.every(a => !taken.has(a)), al.filter(a => taken.has(a)).map(a => a + '=' + taken.get(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === ME); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live'), c.relatedPages.join()); }
  ok('heritability is left to its own page', !REG.concepts.some(c => /herit|twin|遗传/.test(JSON.stringify(c))));
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
