'use strict';
// Checks the page's models against calculations that share no code with models.js, against published figures, pins the
// numbers the prose states, and verifies copy parity, English without Chinese, and REGISTRY.json.
// Run: node psychology/social/what-couples-arguments-predict/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const say = (key, want) => ok(`prose ${key}`, B[key] === want, `${B[key]}, expected ${want}`);

/* another generator (xorshift128), the polar method for normals, and the trapezoid rule for the bell curve */
let x = 123456789, y = 362436069, z = 521288629, w = 88675123;
const U = () => { const t = x ^ (x << 11); x = y; y = z; z = w; w = (w ^ (w >>> 19) ^ t ^ (t >>> 8)) >>> 0; return (w + 0.5) / 4294967296; };
let spare = null;
const G = () => { if (spare != null) { const v = spare; spare = null; return v; } let a, b, s; do { a = 2 * U() - 1; b = 2 * U() - 1; s = a * a + b * b; } while (s >= 1 || s === 0); const m = Math.sqrt(-2 * Math.log(s) / s); spare = b * m; return a * m; };
const area = (f, a, b, k = 4000) => { const h = (b - a) / k; let s = (f(a) + f(b)) / 2; for (let i = 1; i < k; i++) s += f(a + i * h); return s * h; };
const bell = v => Math.exp(-v * v / 2) / Math.sqrt(2 * Math.PI), below = c => area(bell, -9, c);
for (const c of [-2, -0.3, 0, 0.7, 1.96]) near(`normal ${c}`, M.Phi(c), below(c), 1e-6);

/* ch3. Independent build: ordinary least squares of a 0/1 outcome with an intercept, by Gauss-Jordan, then real new couples */
function gaussJordan(A, b) { const k = b.length, m = A.map((r, i) => [...r, b[i]]); for (let i = 0; i < k; i++) { let p = i; for (let r = i + 1; r < k; r++) if (Math.abs(m[r][i]) > Math.abs(m[p][i])) p = r; [m[i], m[p]] = [m[p], m[i]]; for (let r = 0; r < k; r++) if (r !== i) { const f = m[r][i] / m[i][i]; for (let c = i; c <= k; c++) m[r][c] -= f * m[i][c]; } } return m.map((r, i) => r[k] / r[i]); }
function study({ n: N, p, b, d, aware }) {
  const n1 = Math.round(N * b), row = one => { const r = [1]; for (let j = 0; j < p; j++) r.push(G() + (j === p - 1 && one ? d : 0)); return r; };
  const X = [], Y = []; for (let i = 0; i < N; i++) { X.push(row(i < n1)); Y.push(i < n1 ? 1 : 0); }
  const A = Array.from({ length: p + 1 }, (_, i) => Array.from({ length: p + 1 }, (_, j) => X.reduce((s, r) => s + r[i] * r[j], 0))), c = A.map((_, i) => X.reduce((s, r, k) => s + r[i] * Y[k], 0)), beta = gaussJordan(A, c), f = r => r.reduce((s, v, j) => s + v * beta[j], 0);
  const fit = X.map(f), m1 = fit.slice(0, n1).reduce((s, v) => s + v, 0) / n1, m0 = fit.slice(n1).reduce((s, v) => s + v, 0) / (N - n1), my = n1 / N, r2 = fit.reduce((s, v) => s + (v - my) ** 2, 0) / Y.reduce((s, v) => s + (v - my) ** 2, 0);
  // least squares scores are discriminant scores times (m1 - m0) / D2, with D2 from R2; that carries the base-rate shift over
  const D2 = r2 / (1 - r2) * N * (N - 2) / (n1 * (N - n1)), cut = (m1 + m0) / 2 + (aware ? Math.log((N - n1) / n1) * (m1 - m0) / D2 : 0);
  const o = { r2, tp: 0, fp: 0, TP: 0, FP: 0 }; fit.forEach((v, i) => { if (v > cut) i < n1 ? o.tp++ : o.fp++; }); for (let i = 0; i < N; i++) if (f(row(i < n1)) > cut) i < n1 ? o.TP++ : o.FP++;
  return o;
}
const many = (P, reps) => { const s = { r2: 0, tp: 0, fp: 0, TP: 0, FP: 0 }, n1 = Math.round(P.n * P.b); for (let i = 0; i < reps; i++) { const r = study(P); for (const k in s) s[k] += r[k] / reps; } return { r2: s.r2, old: (s.tp + P.n - n1 - s.fp) / P.n, fresh: (s.TP + P.n - n1 - s.FP) / P.n, pold: s.tp / (s.tp + s.fp), pnew: s.TP / (s.TP + s.FP) }; };
for (const [name, o, reps, tol] of [['default', {}, 600, 0.015], ['forty', { p: 40 }, 250, 0.02], ['300 couples', { n: 300 }, 120, 0.015], ['some signal', { d: 1 }, 500, 0.015], ['half divorce', { b: 0.5 }, 500, 0.015], ['size of 2001', M.SIZE01, 50, 0.025], ['2001 signal, 50 measurements', Object.assign({}, M.SIZE01, { p: 50 }), 80, 0.02], ['signal, 300 couples', { d: 1, n: 300 }, 150, 0.015], ['signal, 300 couples, cut for the total', { d: 1, n: 300, aware: true }, 150, 0.015]]) {
  const P = Object.assign({}, M.FIT, o), a = M.fit(o), q = many(P, reps), n1 = Math.round(P.n * P.b), n0 = P.n - n1;
  near(`${name}: old couples`, a.old.acc, q.old, tol); near(`${name}: new couples`, a.fresh.acc, q.fresh, tol); near(`${name}: old, flagged`, a.old.ppv, q.pold, 2 * tol); near(`${name}: new, flagged`, a.fresh.ppv, q.pnew, 2 * tol);
  // exact expectation of the fitted squared distance between the groups (Lachenbruch); no simulation involved
  const D2 = (P.n - 2) / (P.n - P.p - 3) * (P.d * P.d + P.p * P.n / (n1 * n0)); near(`${name}: mean squared distance`, a.D2 / D2, 1, 0.06);
  if (!P.d) { near(`${name}: noise explains p/(n-1)`, q.r2, P.p / (P.n - 1), 0.012); near(`${name}: flags no better than the base rate`, a.fresh.ppv, n1 / P.n, 0.006); }
}
// the lesson does not hang on the settings: noise always looks better on old couples, by an amount set by p and n, and new couples never beat "all stay".
// The size of the fall is predicted, not just bounded: old accuracy at the cut is about Phi(D/2) with D2 from the exact expectation above, new accuracy about one half shifted by the unequal groups.
for (const N of [60, 120, 240, 400]) for (const p of [5, 20, 40]) for (const b of [0.15, 0.3, 0.5]) { const r = M.fit({ n: N, p, b }); const n1 = Math.round(N * b), D2 = (N - 2) / (N - p - 3) * p * N / (n1 * (N - n1)), fall = r.old.acc - r.fresh.acc; ok(`fall at n=${N} p=${p} b=${b}`, fall > (p / N >= 0.04 ? 0.04 : 0.02) && fall > 0 && r.fresh.acc < r.none + 0.01, `${r.old.acc} ${r.fresh.acc}`); if (b === 0.5) { near(`old score predicted at n=${N} p=${p}`, r.old.acc, below(Math.sqrt(D2) / 2), 0.03); near(`new score is a coin at n=${N} p=${p}`, r.fresh.acc, 0.5, 0.01); } }
// Heyman & Slep 2001: percentages quoted elsewhere, from the counts
{ const f = M.table(M.DATA.hs.fit), c = M.table(M.DATA.hs.cv); near('2001 fit accuracy', f.acc, 0.8971, 5e-5); near('2001 fit PPV', f.ppv, 0.654, 5e-4); near('2001 new accuracy', c.acc, 0.6931, 5e-5); near('2001 new sensitivity', c.sens, 0.4595, 5e-5); near('2001 new specificity', c.spec, 0.7455, 5e-5); near('2001 new PPV', c.ppv, 0.2881, 5e-5); ok('2001: "all stay" beats the formula', c.none > c.acc);
  const S = M.fit(M.SIZE01); near('model near 2001, old', S.old.acc, f.acc, 0.02); near('model near 2001, new', S.fresh.acc, c.acc, 0.04); near('model near 2001, flagged old', S.old.ppv, f.ppv, 0.04); near('model near 2001, flagged new', S.fresh.ppv, c.ppv, 0.05); }
say('hs.a', '90'); say('hs.b', '69'); say('hs.none', '82'); say('hs.pa', '65'); say('hs.pb', '29'); say('hs.flag', '59'); say('ch3.r2', '34'); say('ch3.old', '78'); say('ch3.new', '53'); say('ch3.old40', '94'); say('ch3.new40', '53'); say('ch3.old300', '61'); say('ch3.sa', '90'); say('ch3.sb', '66'); say('ch3.spa', '67'); say('ch3.spb', '26'); say('ch3.s5a', '83'); say('ch3.s5b', '67');
// the paper's own table at a 16% divorce rate prints 45.95%, 67.01% and 20.99%
{ const q = M.table(M.DATA.hs.at16); near('2001 at 16%, sensitivity', q.sens, 0.4595, 5e-5); near('2001 at 16%, specificity', q.spec, 0.6701, 5e-5); near('2001 at 16%, PPV', q.ppv, 0.2099, 5e-5); near('2001 at 16%, base', q.base, 0.16, 5e-4); near('lab button at 16%', M.base({ sens: 0.46, spec: 0.67 }).ppv, 0.2099, 0.003); }

say('ch5.new', '67'); say('ch5.ppv', '46'); say('ch5.aware', '73'); // the "some signal" build above checks the same routine

/* ch4: count couples one by one; the 80% case is printed in Slate (128 of 296, 43%) */
{ const e = M.base({ sens: 0.8, spec: 0.8 }); near('Slate true', e.tp, 128, 1e-9); near('Slate flagged', e.tp + e.fp, 296, 1e-9); near('Slate share', e.ppv, 0.43, 0.005);
  let t = 0, f = 0; for (let i = 0; i < 1000; i++) { const div = i < 160; if (div && i % 10) t++; if (!div && i % 10 === 0) f++; } near('counted true', M.base().tp, t, 1e-9); near('counted false', M.base().fp, f, 1e-9);
  const d = M.base({ b: 0.02, sens: 0.9, spec: 0.95 }); near('same sum as the medical test page', d.ppv, 0.018 / (0.018 + 0.049), 1e-12); }
say('ch4.ppv', '63'); say('ch4.ppv8', '43'); say('ch4.ppvN', '21'); say('ch4.none', '84');

/* ch6: a separate simulation of each truth, and regression by Gauss-Jordan */
{
  const run = (mode, N, g, reps) => { let H = 0, S = 0, eh = 0, es = 0; const third = mode === 'third', a = mode === 'sToH' ? 0 : g, h = mode === 'hToS' ? 0 : g; for (let r = 0; r < reps; r++) {
    const rows = []; for (let i = 0; i < N; i++) { let s, k, s2, k2; if (third) { const u = G(), p = G(), q = G(), rt = Math.sqrt(0.75); s = -u / 2 + rt * p; k = u / 2 + rt * q; s2 = -u / 2 + rt * (0.5 * p + rt * G()); k2 = u / 2 + rt * (0.3 * q + Math.sqrt(1 - 0.09) * G()); }
      else { s = G(); k = -0.25 * s + Math.sqrt(1 - 0.0625) * G(); // innovations chosen so that both variances stay 1 and the correlation stays -0.25
        const ms = 0.6 * s - a * k, mk = 0.45 * k - h * s, vs = 0.36 + a * a + 2 * 0.6 * a * 0.25, vk = 0.2025 + h * h + 2 * 0.45 * h * 0.25, cm = 0.6 * 0.45 * -0.25 - 0.6 * h - a * 0.45 + a * h * -0.25, q1 = 1 - vs, q2 = 1 - vk, qc = -0.25 - cm, e = G(); s2 = ms + Math.sqrt(q1) * e; k2 = mk + qc / Math.sqrt(q1) * e + Math.sqrt(q2 - qc * qc / q1) * G(); } rows.push([1, s, k, s2, k2]); }
    const X = [0, 1, 2], A = X.map(i => X.map(j => rows.reduce((v, r) => v + r[i] * r[j], 0))), fit = (t, j) => { const be = gaussJordan(A, X.map(i => rows.reduce((v, r) => v + r[i] * r[t], 0))), rss = rows.reduce((v, r) => v + (r[t] - be[0] - be[1] * r[1] - be[2] * r[2]) ** 2, 0), e = X.map(i => (i === j ? 1 : 0)), inv = gaussJordan(A, e)[j]; return [be[j], be[j] / Math.sqrt(rss / (N - 3) * inv)]; };
    const u = fit(3, 2), v = fit(4, 1); eh += u[0] / reps; es += v[0] / reps; if (u[1] < -1.96) H++; if (v[1] < -1.96) S++; } return { H: H / reps, S: S / reps, eh, es }; };
  for (const mode of M.MODES) { const g = 0.08, q = run(mode, 430, g, 900), m = M.panel({ mode }, 600, 5), L = M.slopes(Object.assign({}, M.PANEL, { mode })); near(`${mode}: found, arguing first`, m.found.hToS, q.H, 0.055); near(`${mode}: found, satisfaction first`, m.found.sToH, q.S, 0.055); near(`${mode}: arrow 1 in an endless sample`, q.eh, L.hToS, 0.008); near(`${mode}: arrow 2 in an endless sample`, q.es, L.sToH, 0.008); near(`${mode}: one visit always looks the same`, m.corr, -0.25, 0.015); }
  const no = M.panel({ mode: 'hToS' }, 600, 9); near('a missing arrow is "found" about 2.5% of the time', no.found.sToH, 0.025, 0.015);
  // Lavner, Karney & Bradbury 2016: 4 and 5 of 12 gaps significant. Binomial 95% ranges around the model's rate must include them
  const inR = (k, N, p) => { let c = 0, P = []; const ch = (a, b) => { let v = 1; for (let i = 0; i < b; i++) v *= (a - i) / (b - i); return v; }; for (let i = 0; i <= N; i++) P.push(ch(N, i) * p ** i * (1 - p) ** (N - i)); for (let i = 0; i <= N; i++) { c += P[i]; if (i === k) return c > 0.025 && 1 - c + P[i] > 0.025; } };
  const l = M.DATA.lavner; ok('published 4 of 12 fits', inR(l.hitN, 12, M.panel({ g: l.nToS, n: l.n }).found.hToS)); ok('published 5 of 12 fits', inR(l.hitS, 12, M.panel({ g: l.sToN, n: l.n }).found.sToH));
}
say('ch6.ph', '33'); say('ch6.ps', '42');

/* ch7: two people with identical temperaments, one conversation at a time */
for (const P of [{}, { q: 0.5, v: 0 }, { lean: 0.5 }, { k: 0 }, { v: 0 }, { side: 'a' }, { side: 'both' }]) { const R = M.press(P), p = R.P, N = 200000; let all = 0, a = 0, na = 0; for (let i = 0; i < N; i++) { const isA = U() < p.q, wrong = (p.side === 'both' || (p.side === 'a') === isA) && U() < p.v, cares = isA !== wrong ? 1 : -1, hit = p.k * cares + p.lean + G() > 0; if (hit) all++; if (isA) { na++; if (hit) a++; } } near(`press ${JSON.stringify(P)}`, R.all, all / N, 0.005); near(`press A ${JSON.stringify(P)}`, R.onA, a / na, 0.006); }
near('fair topics, same temperament: even', M.press({ q: 0.5, v: 0 }).all, 0.5, 1e-9);
say('ch7.a', '84'); say('ch7.b', '38'); say('ch7.all', '70'); say('ch7.pure', '16'); say('ch7.none', '64'); say('ch7.other', '48'); say('ch7.both', '55');

/* ch9: bell curves by the trapezoid rule, then the trial's own count of couples in trouble */
for (const d of [0.1, 0.13, 0.46, 0.69]) { const e = M.effect({ d }); near(`beats ${d}`, e.beats, area(v => bell(v - d) * below(v), -7, 8, 700), 2e-4); near(`overlap ${d}`, e.overlap, area(v => Math.min(bell(v), bell(v - d)), -8, 9), 1e-4); let c = -3; while (below(c) < 0.473) c += 0.0005; near(`in trouble ${d}`, e.after, below(c - d), 5e-4); }
near('a 30-month effect of 0.13 against the 42.8% counted', M.effect().after, M.DATA.shm.trouble / 100, 0.012); near('with the published 0.09 for that question', M.effect({ d: 0.09 }).after, M.DATA.shm.trouble / 100, 0.012);
say('ch9.beats', '54'); say('ch9.beats7', '69');

/* copy, HTML, registry */
if (fs.existsSync(path.join(DIR, 'copy.en.js'))) {
  const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
  const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]), zk.filter(k => !ek.includes(k)).concat(ek.filter(k => !zk.includes(k))).join());
  for (const k of ek) ok(`en no CJK in ${k}`, !/[\u4e00-\u9fff]/.test(String(E[k])), E[k]);
  for (const l of ['zh', 'en']) { const src = fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8'), used = new Set([...src.matchAll(/\{=([\w.]+)\}/g)].map(m => m[1])); for (const k of used) ok(`${l} binding ${k}`, B[k] != null); for (const k of Object.keys(B)) ok(`${l} uses ${k}`, used.has(k)); }
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs')), raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed Chinese in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'); ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const miss = [...new Set([...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.') && Z[k] == null))]; ok('keys used by app.js exist', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys || {})) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page is live', PJ.status === 'live');
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')); ok('at most six concepts and the frontier', R.concepts.length <= 7);
  for (const c of R.concepts) ok(`anchor ${c.anchor}`, raw.includes(`id="${c.anchor.slice(1)}"`));
  const all = R.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase())); ok('no duplicate alias', new Set(all).size === all.length);
  const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), taken = new Map(); for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== R.slug) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const clash = all.filter(a => taken.has(a)); ok('no alias clash', clash.length === 0, clash.join()); ok('new concept ids', R.concepts.every(c => !SR.concepts[c.id] || SR.concepts[c.id].page === R.slug));
  ok('related pages are live', R.concepts.every(c => c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')));
}

if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
