'use strict';
// Checks the page's models against random simulations that share no code with models.js, closed forms and published figures,
// pins the numbers the prose states, and verifies copy parity, English without Chinese, and REGISTRY.json.
// Run: node psychology/individual/do-job-interviews-predict-performance/tests/models.cjs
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
const corr = P => { let a = 0, b = 0, aa = 0, bb = 0, ab = 0; for (const [p, q] of P) { a += p; b += q; aa += p * p; bb += q * q; ab += p * q; } const N = P.length; return (ab - a * b / N) / Math.sqrt((aa - a * a / N) * (bb - b * b / N)); };
const sdev = L => { const m = L.reduce((s, v) => s + v, 0) / L.length; return Math.sqrt(L.reduce((s, v) => s + (v - m) * (v - m), 0) / L.length); };

near('normal 1.96', M.Phi(1.96), 0.9750021, 1e-6); near('normal tail', M.Phi(-5), 2.866516e-7, 1e-12); near('normal 90%', M.ppf(0.9), 1.2815516, 1e-6);

/* ch1: a crowd of applicants, the top fifth hired; pairs of applicants */
for (const r of [0.19, 0.42]) {
  const N = 400000, A = []; for (let i = 0; i < N; i++) { const s = G(); A.push([s, r * s + Math.sqrt(1 - r * r) * G()]); }
  const cut = A.map(p => p[0]).sort((a, b) => b - a)[N / 5], top = A.filter(p => p[0] > cut); near(`above the middle, ${r}`, M.aboveMedian(r, 0.2), top.filter(p => p[1] > 0).length / top.length, 0.005);
  let h = 0; for (let i = 0; i < N; i += 2) if ((A[i][0] > A[i + 1][0]) === (A[i][1] > A[i + 1][1])) h++; near(`pairs, ${r}`, M.right(r), h / (N / 2), 0.004);
}
near('picked by lot', M.aboveMedian(0, 0.2), 0.5, 1e-6);
say('ch1.pair', '64'); say('ch1.pairU', '56'); say('ch1.half', '74'); say('ch1.miss', '26'); say('ch1.r2', '18'); say('ch1.r2u', '4'); ok('figure 1, loose interview', Math.round(100 * M.aboveMedian(0.19, 0.2)) === 61);

/* ch2: people needed to see a correlation of 0.21 with 80% power, two-sided 5%: simulated */
{ const N = Number(B['ch2.n']), r = M.hired().seen; let hit = 0; const T = 6000; for (let q = 0; q < T; q++) { const P = []; for (let i = 0; i < N; i++) { const s = G(); P.push([s, r * s + Math.sqrt(1 - r * r) * G()]); } const c = corr(P); if (Math.abs(Math.atanh(c)) * Math.sqrt(N - 3) > 1.95996) hit++; } near('power', hit / T, 0.8, 0.025); say('ch2.n', '170'); }

/* ch4: people answering questions */
for (const o of [{}, { same: true, scale: true }, { n: 10 }, { n: 3, j: 0.4, h: 0.3, same: true }]) {
  const P = Object.assign({ j: 0.2, h: 0.1, n: 5 }, o), D = []; for (let i = 0; i < 60000; i++) { const s = G(), t = G(); let a = 0; for (let q = 0; q < P.n; q++) a += Math.sqrt(P.j) * s + Math.sqrt(P.h) * t + Math.sqrt(1 - P.j - P.h) * G() + (P.same ? 0 : Math.sqrt(0.3) * G()) + (P.scale ? 0 : Math.sqrt(0.3) * G()); D.push([s, a / P.n]); }
  near('questions ' + JSON.stringify(o), M.asked(o).acc, corr(D), 0.01);
}
near('ceiling reached', M.asked({ n: 1e7 }).acc, M.asked().cap, 1e-4); ok('errorless corner', M.asked({ j: 0.6, h: 0.4, same: true, scale: true, n: 1 }).acc <= 1);
say('ch4.def', '0.60'); say('ch4.full', '0.67'); say('ch4.ten', '0.68'); say('ch4.cap', '0.82'); say('ch4.capH', '0.63');

/* ch5 and ch6: the published table, the published corrections, then simulated hiring */
near('Sackett 2022, table 1, direct, half hired', M.left(0.5), 0.60, 0.006); near('direct, 70%', M.left(0.7), 0.70, 0.006); near('direct, 30%', M.left(0.3), 0.52, 0.006); near('direct, 10%', M.left(0.1), 0.41, 0.006);
for (const [q, sr, v] of [[0.5, 0.3, 0.90], [0.5, 0.1, 0.89], [0.3, 0.1, 0.96], [0.9, 0.3, 0.63], [0.7, 0.5, 0.83], [0.8, 0.7, 0.82]]) near(`table 1, indirect ${q} ${sr}`, M.spreadX(sr, q), v, 0.0075);
for (const q of [0.1, 0.3, 0.5]) for (const sr of [0.15, 0.3, 0.5, 0.9]) ok(`fair addition under 12%, ${q} ${sr}`, 1 / M.spreadX(sr, q) < 1.12);
near('McDaniel structured, 0.37 to 0.51', M.fix(0.37, 1.47), 0.51, 0.006); near('McDaniel unstructured, 0.27 to 0.38', M.fix(0.27, 1.47), 0.38, 0.006);
for (const o of [{}, { sr: 0.5 }, { mode: 'indirect' }, { mode: 'indirect', q: 0.9, sr: 0.3 }]) {
  const P = Object.assign({ r: 0.42, sr: 0.2, mode: 'direct', q: 0.3 }, o), N = 600000, A = []; for (let i = 0; i < N; i++) { const s = G(), p = P.r * s + Math.sqrt(1 - P.r * P.r) * G(); A.push([s, p, P.mode === 'direct' ? s : P.q * s + Math.sqrt(1 - P.q * P.q) * G()]); }
  const cut = A.map(p => p[2]).sort((a, b) => b - a)[Math.round(N * P.sr)], H = A.filter(p => p[2] > cut), R = M.hired(o); near('seen ' + JSON.stringify(o), R.seen, corr(H), 0.008); near('spread ' + JSON.stringify(o), R.ux, sdev(H.map(p => p[0])), 0.006); near('own correction is exact ' + JSON.stringify(o), R.own, 0.42, 1e-9);
  near('columns add up to the hired', R.cols.reduce((s, c) => s + c.hired, 0) / 10, P.sr, 0.003); const lo = M.ppf(0.6), hi = M.ppf(0.7), C = A.filter(p => p[0] > lo && p[0] <= hi); near('one column ' + JSON.stringify(o), R.cols[6].hired, C.filter(p => p[2] > cut).length / C.length, 0.012); near('its average', R.cols[6].mean, C.reduce((s, p) => s + p[1], 0) / C.length, 0.015);
}
say('ch6.seen', '0.21'); say('ch6.left', '47'); say('ch6.ileft', '96'); say('ch6.iseen', '0.41'); say('ch6.ilent', '0.55'); say('ch6.nleft', '61'); say('ch6.nseen', '0.27');
{ const S = M.DATA.sackett; near('80% range, low end', S.s.m - 1.28 * S.s.sd, S.s.lo, 0.006); near('80% range, high end', S.s.m + 1.28 * S.s.sd, S.s.hi, 0.006); near('unstructured, low end', S.u.m - 1.28 * S.u.sd, S.u.lo, 0.006); ok('unstructured, high end', (S.u.m + 1.28 * S.u.sd).toFixed(2) === '0.39'); }

/* ch7: Spearman-Brown by hand, then rooms simulated */
near('separate rooms are Spearman-Brown', M.rooms().apart(3) ** 2, 3 * 0.44 / (1 + 2 * 0.44), 1e-12);
for (const [t, c, k] of [[0.44, 0.3, 3], [0.44, 0.3, 1], [0.6, 0.2, 5]]) {
  const P = [], S = []; for (let i = 0; i < 120000; i++) { const a = Math.sqrt(t) * G(), day = Math.sqrt(c) * G(); let p = 0, s = 0; for (let j = 0; j < k; j++) { p += day + Math.sqrt(1 - t - c) * G(); s += Math.sqrt(c) * G() + Math.sqrt(1 - t - c) * G(); } P.push([a, a + p / k]); S.push([a, a + s / k]); }
  const R = M.rooms({ t, c, k }); near(`one room ${[t, c, k]}`, R.panel(k), corr(P), 0.007); near(`separate ${[t, c, k]}`, R.apart(k), corr(S), 0.007);
}
for (const t of [0.2, 0.44, 0.8]) for (const goal of [0.6, 0.77, 0.9, 0.95]) for (const c of [0, 0.1, 0.3]) { const R = M.rooms({ t, goal, c }); ok(`needed, separate ${[t, goal]}`, R.apart(R.need) >= goal - 1e-9 && (R.need === 1 || R.apart(R.need - 1) < goal)); if (R.needP === Infinity) ok(`panel never ${[t, goal, c]}`, R.panel(1e9) < goal + 1e-6); else ok(`needed, panel ${[t, goal, c]}`, R.panel(R.needP) >= goal - 1e-9 && (R.needP === 1 || R.panel(R.needP - 1) < goal)); }
say('ch7.one', '0.66'); say('ch7.a3', '0.84'); say('ch7.p3', '0.73'); say('ch7.cap', '0.77'); say('ch7.need', '6'); say('ch7.like', '54'); say('ch7.worth', '1.9');
near('a panel of any size equals 1 / likeness separate interviewers', M.rooms().apart(0.56 / 0.30), M.rooms().panel(1e9), 1e-6);

/* ch8 */
{ const c = M.ppf(0.7); let a = 0, b = 0, N = 2000000; for (let i = 0; i < N; i++) { if (G() > c && G() > c) a++; if (G() - 0.2 > c && G() - 0.2 > c) b++; } near('two rounds', M.rounds().ratio, a / b, 0.025);
  const D = []; for (let i = 0; i < 400000; i++) { const g = i % 2; D.push([g, G() - 0.2 * g]); } near('share of differences', M.rounds().share, corr(D) ** 2, 0.0015); near('no gap', M.rounds({ b: 0, n: 4 }).ratio, 1, 1e-12);
  // rounds that share 60% of the differences in marks: the prose says about 1.4 after two rounds
  let e = 0, d = 0; for (let i = 0; i < N; i++) { const t = Math.sqrt(0.6) * G(), p = t + Math.sqrt(0.4) * G(), q = t + Math.sqrt(0.4) * G(); if (p > c && q > c) e++; if (p - 0.2 > c && q - 0.2 > c) d++; } near('two rounds that share 60%', e / d, 1.40, 0.03); }
say('ch8.share', '1'); say('ch8.one', '1.28'); say('ch8.two', '1.64'); say('ch8.tight', '2.09'); say('ch8.a', '90'); say('ch8.b', '55');

/* ch9: a population built from hidden causes, the reader's and the equal weights applied to it */
{
  const [a, b, c] = [M.S[0][1], M.S[0][2], M.S[1][2]], best = M.BEST, R2 = best.reduce((s, v, i) => s + v * M.V[i], 0), you = [], eq = [], top = [], one = [[], [], []];
  for (let i = 0; i < 300000; i++) { const u = G(), v = a * u + Math.sqrt(1 - a * a) * G(), k = (c - a * b) / Math.sqrt(1 - a * a), e = (v - a * u) / Math.sqrt(1 - a * a), q = b * u + k * e + Math.sqrt(1 - b * b - k * k) * G(), X = [u, v, q], p = best.reduce((s, h, j) => s + h * X[j], 0) + Math.sqrt(1 - R2) * G(); const raw = 5 * u + 3 * v + 8 * q; you.push([raw, p]); eq.push([u + v + q, p]); top.push([best[0] * u + best[1] * v + best[2] * q, p]); X.forEach((h, j) => one[j].push([h, p])); }
  one.forEach((d, j) => near(`sign ${j}`, corr(d), M.V[j], 0.006)); near('reader, steady', M.judge([5, 3, 8]), corr(you), 0.006); near('equal', M.judge([1, 1, 1]), corr(eq), 0.006); near('best', M.judge(best), corr(top), 0.006);
  const s = sdev(you.map(d => d[0])); near('reader, changing', M.judge([5, 3, 8], 0.5), corr(you.map(d => [d[0] + 0.5 * s * G(), d[1]])), 0.006);
  for (let i = 0; i < 400; i++) ok('nothing beats the best', M.judge([U(), U(), U()]) <= M.judge(best) + 1e-12); ok('learned with much data', M.judge(M.fit(200000, 5)) > M.judge(best) - 0.001);
  ok('little data loses to equal weights', M.fitMean(20) < M.judge([1, 1, 1]) && M.fitMean(100) > M.judge([1, 1, 1]));
}
say('ch9.you', '0.36'); say('ch9.steady', '0.40'); say('ch9.equal', '0.46'); say('ch9.f100', '0.48'); say('ch9.f20', '0.40'); say('ch9.f10', '0.34'); say('ch9.best', '0.49');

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
  ok('page is live or a draft', PJ.status === 'live' || PJ.status == null);
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')); ok('six concepts and the frontier', R.concepts.length <= 7);
  for (const c of R.concepts) ok(`anchor ${c.anchor}`, raw.includes(`id="${c.anchor.slice(1)}"`));
  const all = R.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase())); ok('no duplicate alias', new Set(all).size === all.length);
  const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), taken = new Map(); for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== R.slug) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const clash = all.filter(a => taken.has(a)); ok('no alias clash', clash.length === 0, clash.join()); ok('new concept ids', R.concepts.every(c => !SR.concepts[c.id] || SR.concepts[c.id].page === R.slug));
  ok('related pages are live', R.concepts.every(c => c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')));
}

if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
