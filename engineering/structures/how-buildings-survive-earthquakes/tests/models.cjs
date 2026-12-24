'use strict';
// Checks the page's models against calculations that do not use them (closed forms, a separate Newmark integrator, a determinant scan,
// Den Hartog's printed values, the bridge page's own damper) and against the paper that published the records; pins the prose numbers;
// tries every setting of every lab for the truth of its result sentence; verifies copy parity, REGISTRY.json and HTML hygiene.
// Run: node engineering/structures/how-buildings-survive-earthquakes/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M), NS = require('./records-ns.json');
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const TAU = 2 * Math.PI, peak = a => a.reduce((m, v) => Math.max(m, Math.abs(v)), 0);

/* a separate integrator: Newmark's average acceleration on fine steps; also returns velocity */
function newmark(a, dt, T, z, sub) {
  const w = TAU / T, h = dt / sub, k = w * w + 4 / h / h + 4 * z * w / h; let u = 0, v = 0, ac = -a[0]; const U = [0], V = [0];
  for (let i = 0; i < a.length - 1; i++) { for (let j = 1; j <= sub; j++) { const p = -(a[i] + (a[i + 1] - a[i]) * j / sub), un = (p + 4 / h / h * u + 4 / h * v + ac + 2 * z * w * (2 / h * u + v)) / k, vn = 2 / h * (un - u) - v; ac = p - 2 * z * w * vn - w * w * un; u = un; v = vn; } U.push(u); V.push(v); }
  return { U, V };
}

/* ch2: a sine push from rest, closed form; then the same with half the time step */
for (const [T, z, P] of [[1, 0.05, 1], [0.3, 0.02, 0.8], [3, 0.05, 2.4], [2, 0.1, 0.5]]) {
  const err = dt => { const N = Math.round(20 / dt), a = Array.from({ length: N + 1 }, (_, i) => Math.sin(TAU / P * i * dt)), u = M.linear(a, dt, T, z).u; let e = 0, m = 0; u.forEach((x, i) => { const y = M.sineClosed(i * dt, 1, TAU / P, T, z); e = Math.max(e, Math.abs(x - y)); m = Math.max(m, Math.abs(y)); }); return e / m; };
  const e1 = err(0.02), e2 = err(0.01); ok(`ch2 sine push T ${T}, push ${P}: within the error of joining the samples by straight lines`, e1 < 0.0065, e1); near(`ch2 half the step, a quarter of the error (T ${T})`, e1 / e2, 4, 0.4);
}
{ // the closed form itself: starts from rest and satisfies the equation of motion
  const f = t => M.sineClosed(t, 1, 5, 1.3, 0.07), h = 1e-4, w = TAU / 1.3; near('ch2 closed form starts at rest', f(0), 0, 1e-12); near('ch2 closed form starts without speed', (f(h) - f(-h)) / 2 / h, 0, 1e-6);
  for (const t of [0.7, 3.1, 9]) near(`ch2 closed form obeys the equation at ${t}`, (f(t + h) - 2 * f(t) + f(t - h)) / h / h + 2 * 0.07 * w * (f(t + h) - f(t - h)) / 2 / h + w * w * f(t), -Math.sin(5 * t), 1e-5);
}
/* ch2, ch3: recorded shaking, exact step against Newmark at 1/20 of the step */
for (const s of ['ktp', 'tvu']) for (const T of [0.2, 0.3, 0.5, 1, 3, 6]) { const D = M.spectrum(s, T).D, N = peak(newmark(M.ground[s], M.DT, T, 0.05, 20).U); near(`ch3 ${s} at ${T} s by a separate integrator`, D / N, 1, 0.012); }

/* the records against Takai et al. (2016): peak ground acceleration and velocity, and Figure 6 (both horizontals, h = 0.05) */
{
  const vel = a => { let v = 0; return Array.from(a, (x, i) => (i ? (v += (x + a[i - 1]) * M.DT / 2) : 0)); }, vec = (a, b) => a.reduce((m, x, i) => Math.max(m, Math.hypot(x, b[i])), 0), ns = k => NS[k].map(v => v * NS.unit);
  near('KTP east–west peak, 241 cm/s² in the paper', 100 * peak(M.ground.ktp), 241, 12); near('KTP both horizontals, 250 in the paper', 100 * vec(Array.from(M.ground.ktp), ns('ktp')), 250, 13);
  near('TVU north–south peak velocity, 99 cm/s in the paper', 100 * peak(vel(ns('tvu'))), 99, 3); near('TVU both horizontals, 108 cm/s in the paper', 100 * vec(vel(M.ground.tvu), vel(ns('tvu'))), 108, 4);
  const S = {}; for (const k of ['ktp', 'tvu']) S[k] = T => { const p = newmark(M.ground[k], M.DT, T, 0.05, 3).V, q = newmark(ns(k), M.DT, T, 0.05, 3).V; return 100 * vec(p, q); };
  const at = (k, L) => L.reduce((q, T) => (S[k](T) > S[k](q) ? T : q)); const L = []; for (let T = 1; T <= 10; T += 0.25) L.push(T);
  near('Figure 6: lake-mud peak near 3.5 s', at('tvu', L), 3.5, 0.3); near('Figure 6: rock peak near 6 s', at('ktp', L), 6, 0.6);
  near('Figure 6: lake-mud peak, read off as about 335 cm/s', S.tvu(3.5), 335, 17); near('Figure 6: rock peak, read off as about 80 cm/s', S.ktp(6), 80, 6); near('Figure 6: lake mud at 1.5 s, read off as about 170', S.tvu(1.5), 170, 12);
}

/* ch4: elastic–plastic spring: energy balance, elastic limit, and an independent explicit integrator */
for (const [s, T, q] of [['tvu', 2, 0.5], ['tvu', 0.5, 0.35], ['ktp', 1, 0.5], ['ktp', 3, 0.25]]) {
  const r = M.yielding(s, T, q), a = M.ground[s], w = TAU / T, fy = q * w * w * r.de, h = M.DT / 200; let u = 0, v = 0, up = 0, m = 0;
  for (let i = 0; i < a.length - 1; i++) for (let j = 0; j < 200; j++) { let f = w * w * (u - up); if (Math.abs(f) > fy) { f = Math.sign(f) * fy; up = u - f / w / w; } v += h * (-(a[i] + (a[i + 1] - a[i]) * j / 200) - 2 * 0.05 * w * v - f); u += h * v; m = Math.max(m, Math.abs(u)); }
  near(`ch4 ${s} T ${T} at ${q}: greatest sway by explicit steps`, r.dm / m, 1, 0.03); near(`ch4 ${s} T ${T} at ${q}: lean left behind`, r.left, Math.abs(up), 0.03 * r.dm + 1e-4); ok(`ch4 ${s} T ${T}: force never above the yield force`, peak(r.f) <= fy * (1 + 1e-9));
}
near('ch4 full strength equals the elastic answer', M.yielding('tvu', 2, 1).dm, M.spectrum('tvu', 2).D, 0.004 * M.spectrum('tvu', 2).D);

/* ch5: natural periods: closed form for equal storeys, and a scan of the determinant for a weak one */
{
  const p = M.periods([1, 1, 1], [1, 1, 1]); [1, 3, 5].forEach((q, i) => near(`ch5 equal storeys, period ${i + 1}`, p[i], TAU / (2 * Math.sin(q * Math.PI / 14)), 1e-9));
  for (const w of [1, 0.5, 0.3]) { const P = M.frameParts(w), [k1, k2, k3] = P.k, det = x => (k1 + k2 - x) * ((k2 + k3 - x) * (k3 - x) - k3 * k3) - k2 * k2 * (k3 - x), got = M.periods(P.m, P.k), roots = []; let last = det(0); const top = 4 * k3, st = top / 2e5; for (let x = st; x < top; x += st) { const d = det(x); if (d * last < 0) roots.push(TAU / Math.sqrt(x - st / 2)); last = d; } ok(`ch5 three periods at ${w}`, roots.length === 3); roots.forEach((r, i) => near(`ch5 period ${i + 1} at ${w} by scanning the determinant`, got[i], r, 0.0005)); }
  near('ch5 the sound frame has the stated period', M.frame('tvu', 1).T[0], M.FRAME.T, 1e-9);
  const P = M.frameParts(0.5), a = M.chain(M.ground.tvu, M.DT, Object.assign({}, P, { sub: 4 })), b = M.chain(M.ground.tvu, M.DT, Object.assign({}, P, { sub: 16 })); for (let i = 0; i < 3; i++) near(`ch5 storey ${i + 1}: finer steps`, peak(a.drift[i]) / peak(b.drift[i]), 1, 0.02);
}

/* ch8: transmissibility: 1/8 at three times the frequency, and the long-run answer of the integrator for a sine push */
near('ch8 three times faster, one eighth', M.through(3), 1 / 8, 1e-12);
for (const r of [2, 3, 5]) { const T = 3, z = 0.002, w = TAU / T, Om = r * w, dt = 0.01, a = Array.from({ length: 200001 }, (_, i) => Math.sin(Om * i * dt)), acc = M.linear(a, dt, T, z).acc; near(`ch8 share that gets through at ${r}`, peak(Array.from(acc.slice(170000))), M.through(r), 0.03 * M.through(r) + 0.003); }
{ // a rigid block on bearings is one mass: the two-mass model must tend to it
  const m = [0.25, 1], wb = TAU / 3, r = M.chain(M.ground.tvu, M.DT, { m, k: [1.25 * wb * wb, 1e6], c: [2 * 0.15 * wb * 1.25, 100], sub: 8 }), one = peak(newmark(M.ground.tvu, M.DT, 3, 0.15, 10).U); near('ch8 stiff building on bearings equals one mass', peak(r.drift[0]) / one, 1, 0.01); }

/* ch9: Den Hartog; the bridge page's own functions; the time-stepping tower in a steady sine */
{
  const D = M.denHartog(0.02), W = require(path.join(ROOT, 'engineering/structures/why-bridges-stand/models.js')), b = W.denHartog(0.02);
  near('ch9 tuning 0.980', D.fr, 0.980, 0.0005); near('ch9 damping 8.4%', D.z, 0.084, 0.0002); near('ch9 peak √(1 + 2/μ)', M.worst(0.02, 0), Math.sqrt(1 + 2 / 0.02), 0.03); near('ch9 same tuning as the bridge page', D.fr, b.fr, 1e-12); near('ch9 same damping as the bridge page', D.z, b.z, 1e-12);
  const K = 60000 * Math.pow(TAU * 2, 2); for (const r of [0.9, 0.96, 1, 1.05]) near(`ch9 same curve as the bridge page at ${r}`, M.dampedPeak(r, 0.02, 0.01), W.tmdAmp(2 * r, 1) * K, 1e-6);
  for (const mu of [0.01, 0.05]) near(`ch9 peak for a mass of ${mu}`, M.worst(mu, 0), Math.sqrt(1 + 2 / mu), 0.06);
}
for (const kind of ['ktp', 'tvu', 'wind']) { // the same tower as a 4-state problem with a tenth of the step and semi-implicit Euler
  const T = 5, r = M.tower(kind, T), wind = kind === 'wind', a = wind ? M.windPush(T) : M.ground[kind], dt = wind ? 0.05 : M.DT, w = TAU / T, d = M.denHartog(0.02), w2 = w * d.fr, sub = 100, h = dt / sub; let x1 = 0, v1 = 0, x2 = 0, v2 = 0, m = 0;
  for (let i = 0; i < a.length - 1; i++) for (let j = 0; j < sub; j++) { const g = a[i] + (a[i + 1] - a[i]) * j / sub, q = w2 * w2 * (x2 - x1) + 2 * d.z * w2 * (v2 - v1); v1 += h * (-g - 0.02 * w * v1 - w * w * x1 + 0.02 * q); v2 += h * ((wind ? 0 : -g) - q); x1 += h * v1; x2 += h * v2; m = Math.max(m, Math.abs(x1)); }
  near(`ch9 tower in ${kind} by a separate integrator`, r.pd / m, 1, 0.01);
}

/* every setting of every lab: the sentence shown must be true */
for (let i = 2; i <= 60; i++) { const T = i / 10, a = M.spectrum('ktp', T).A, b = M.spectrum('tvu', T).A; ok(`lab 2 at ${T}: finite`, a > 0 && b > 0 && isFinite(a / b)); }
M.PER.forEach(T => { const a = M.spectrum('ktp', T), b = M.spectrum('tvu', T); if (T <= 0.55) ok(`lab 3 short at ${T}: a few centimetres`, Math.max(a.D, b.D) < 0.06, b.D); if (T >= 2) ok(`lab 3 long at ${T}: half a metre to one and a half on mud`, b.D > 0.45 && b.D < 1.52, b.D); ok(`lab 3 chart limits at ${T}`, a.A < 1 && b.A < 1 && b.D < 1.6); });
{ const less = [], states = new Set(); for (const s of ['ktp', 'tvu']) for (let i = 3; i <= 30; i++) for (let q = 15; q <= 100; q += 5) { const r = M.yielding(s, i / 10, q / 100), x = r.dm / r.de, k = q === 100 ? 'full' : x < 0.8 ? 'less' : x <= 1.25 ? 'same' : 'more'; states.add(k); if (k === 'less') less.push(r.mu); if (q === 100 && Math.abs(r.left) > 1e-9) less.push(-1); if (q < 100 && r.mu < 1 - 1e-6) ok(`lab 4 ${s} ${i} ${q}: yields`, false, r.mu); } ok('lab 4: every sentence appears; "less" still needs stretching past yield', states.size === 4 && less.every(m => m > 1), [...states].join()); }
for (const s of ['ktp', 'tvu']) { const L = []; for (let w = 100; w >= 30; w -= 5) L.push(M.frame(s, w / 100)); ok(`lab 5 ${s}: the share grows as the storey weakens`, L.every((r, i) => !i || r.share > L[i - 1].share - 1e-9), L.map(r => r.share.toFixed(2)).join()); L.forEach(r => { if (r.share > 0.8) ok(`lab 5 ${s}: upper storeys easier than in the sound frame`, r.d[1] < L[0].d[1] && r.d[2] < L[0].d[2]); }); ok(`lab 5 ${s}: the ground storey carries most in the sound frame`, L[0].d[0] > L[0].d[1] && L[0].d[1] > L[0].d[2]); }
{ let g = 0, w = 0; for (const s of ['ktp', 'tvu']) for (let i = 10; i <= 40; i++) { const r = M.isolated(s, i / 10); ok(`lab 8 ${s} ${i / 10}: never worse than fixed; slide fits the picture`, r.ratio < 1 && r.travel < 1.05, r.ratio + ' ' + r.travel); if (r.ratio < 0.62) g++; else { w++; if (s === 'ktp') ok('lab 8: rock is never called weak', false, i); } } ok('lab 8: both sentences appear', g > 0 && w > 0); }
for (let i = 4; i <= 14; i++) { const T = i / 2, w = M.tower('wind', T); ok(`lab 9 wind at ${T}: large cuts`, w.cutRms > 0.45 && w.cutPeak > 0.3, w.cutPeak + ' ' + w.cutRms); for (const s of ['ktp', 'tvu']) { const r = M.tower(s, T); ok(`lab 9 ${s} at ${T}: helps less than in wind, and more afterwards`, r.cutPeak < w.cutPeak && r.cutRms > r.cutPeak && r.cutPeak >= -0.01, r.cutPeak + ' ' + r.cutRms); } }

{ const s = M.windSpread(5), q = Math.max(M.tower('ktp', 5).cutPeak, M.tower('tvu', 5).cutPeak); ok('ch9: 60 other winds, always a larger cut than in either earthquake', s.length === 60 && s[0] > q, s[0] + ' ' + q); ok('ch9: the shipped wind lies inside that range', M.tower('wind', 5).cutPeak > s[0] && M.tower('wind', 5).cutPeak < s[59]); }
/* reviewer, 24 December 2026: values from a separate Python program (own sensor correction from the raw files, explicit steps) */
near('TVU east–west peak, 242 cm/s² from the raw file', 100 * peak(M.ground.tvu), 242, 3); near('KTP at 0.2 s, 86.5% of weight', 100 * M.spectrum('ktp', 0.2).A, 86.5, 1); near('TVU at 3 s, 53.0%', 100 * M.spectrum('tvu', 3).A, 53, 0.6);
near('ch4 lean 23.3 cm', 100 * M.yielding('tvu', 2, 0.5).left, 23.3, 0.5); near('ch5 share 92.4%', 100 * M.frame('tvu', 0.5).share, 92.4, 0.5); near('ch8 mud 69.6%', 100 * M.isolated('tvu', 3).ratio, 69.6, 0.5); near('ch8 slide 71.6 cm', 100 * M.isolated('tvu', 3).travel, 71.6, 0.5);

/* prose numbers */
const want = JSON.parse(fs.readFileSync(path.join(__dirname, 'prose.json'), 'utf8'));
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
ok('every binding is pinned', Object.keys(B).every(k => want[k] != null), Object.keys(B).filter(k => want[k] == null).join());
near('ch1 100 tonnes at 0.3 g is the weight of 30 tonnes', 100 * 0.3, 30, 1e-9);

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs'));
  const raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8') + fs.readFileSync(path.join(DIR, 'records.js'), 'utf8')));
  const used = [...app.matchAll(/\bt\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, no status before registration', PJ.layout === 'essay' && PJ.status === undefined);
  for (const l of [Z, E]) { ok('every lab says it cannot judge a real building', (raw.match(/data-i18n="lab\.not"/g) || []).length === 6 && l['lab.not'].length > 30); ok('advice for after the shaking and at the coast is present', ['a1', 'a2', 'a3', 'a4'].every(k => String(l['ch11.' + k] || '').length > 40)); ok('emergency numbers are present', ['110', '119', '120', '911', '999', '112'].every(q => Object.keys(l).filter(k => k.startsWith('ch11')).some(k => String(l[k]).includes(q)))); }
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const SLUG = 'how-buildings-survive-earthquakes', sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== SLUG) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'atlas/data.js'), 'utf8'), ctx);
  const own = new Set(REG.concepts.map(c => c.id));
  for (const x of (ctx.window.ATLAS.nodes || [])) if (!own.has(x.id)) for (const l of ['zh', 'en']) for (const a of [...((x.aliases || {})[l] || []), (x.title || {})[l] || '']) if (a) taken.set(sq(a), x.id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).map(a => a + '<-' + taken.get(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === SLUG); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
