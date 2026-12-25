'use strict';
// Checks the page's models against published figures, hand calculations and measurements on the finished sounds, then pins
// the numbers the prose states. Run: node arts/architecture/why-concert-halls-sound-good/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (key, want) => ok('binding ' + key, B[key] === want, `${B[key]}, expected ${want}`);
const between = (name, x, a, b) => ok(name, x >= a && x <= b, `${x} not in ${a}..${b}`);

/* the constant, against Sabine's own measurements (mean 0.164) */
near('K', M.K, 0.164, 0.004); near('K by hand', M.K, 24 * 2.302585 / 343, 1e-6);
/* Sabine's forecasts of 1900 for three halls: volume, absorbing power, seconds, with his 0.164 */
for (const [V, A, T] of [[18300, 1292, 2.31], [11400, 810, 2.30], [25300, 1370, 3.02]]) near('Sabine table ' + V, 0.164 * V / A, T, 0.02);

/* lab 1: image sources against paths found by search on the wall, and the width rule at every setting */
for (const [W, H, D, off] of [[23, 18, 20, 0.35], [36, 9, 8, 0], [14, 24, 36, 0.9]]) {
  const a = M.arrivals(W, H, D, off), x = off * W / 2; let side = Infinity, ceil = Infinity;
  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]), S = [0, 0, 2], R = [x, D, 1.2];
  for (let y = 0; y <= D; y += 0.02) { ceil = Math.min(ceil, ...[0, 0.25, 0.5, 0.75, 1].map(f => { const p = [x * y / D, y, H]; return dist(S, p) + dist(p, R); })); const f = y / D, p = [W / 2, y, 2 - 0.8 * f]; side = Math.min(side, dist(S, p) + dist(p, R)); }
  near(`first ceiling path ${W}`, a.all.find(p => p.kind === 'ceil').d, ceil, 0.02); near(`first side path ${W}`, a.all.find(p => p.kind === 'side').d, side, 0.02);
}
let wrong = 0, bad = 0; for (let W = 14; W <= 36; W++) for (let H = 6; H <= 24; H++) for (let D = 8; D <= 36; D++) { const a = M.arrivals(W, H, D, 0), f = a.all.find(p => p.kind === 'side' || p.kind === 'ceil'); if ((f.kind === 'side') !== (W < 2 * H - 3.2)) wrong++; for (let o = 0; o <= 0.9; o += 0.45) { const b = M.arrivals(W, H, D, o); if (!(b.gap > 0 && b.lateral >= 0 && b.lateral < 1 && b.early >= 0)) bad++; } }
ok('width rule on the centre line', wrong === 0, wrong); ok('lab 1 values at all settings', bad === 0, bad);

/* lab 2 */
for (const r of ['box', 'class', 'hall']) {
  const g = M.geo(M.ROOMS[r]), d = M.decay(r, 0.25, false, false); near(r + ' mean free path 4V/S', d.mfp / (4 * g.V / g.S), 1, 0.03);
  const lo = M.decay(r, 0.05, false, false); near(r + ' little absorption: Sabine', lo.TS / lo.T, 1, 0.05); near(r + ' little absorption: Eyring', lo.TE / lo.T, 1, 0.05);
  for (let a = 10; a <= 95; a += 5) { const q = M.decay(r, a / 100, false, false); between(`${r} ${a}% counted lies between the formulas`, q.T, q.TE, q.TS); }
  for (const [f, m] of [[true, false], [true, true], [false, true]]) for (const a of [0.05, 0.25, 0.5, 0.95]) { const q = M.decay(r, a, f, m); ok(`${r} ${a} ${f} ${m} finite`, isFinite(q.T) && q.T > 0 && q.mean <= a + 1e-9 && q.curve[0].L === 0, q.T); if (f && m) ok(`${r} ${a} smooth walls, floor only: at Sabine's time still far from 60 dB`, q.curve.find(p => p.t >= q.TS).L > -40, q.curve.find(p => p.t >= q.TS).L); }
}
/* only the floor absorbs, rough walls: a separate count of 60,000 rays from random places, written here on its own, gives the same T */
{
  const own = (d, aF, tm) => {
    const n = 300, E = new Float64Array(n + 1), r = M.rng(99), N = 60000;
    for (let i = 0; i < N; i++) {
      const p = d.map(q => r() * q), u = 2 * r() - 1, f = 2 * Math.PI * r(), h = Math.sqrt(1 - u * u); let v = [h * Math.cos(f), h * Math.sin(f), u], t = 0, w = 1, k = 0;
      while (k <= n && w > 1e-6) {
        const m = v.map((q, j) => (q > 0 ? d[j] - p[j] : -p[j]) / (q || 1e-300)), b = Math.min(...m), ax = m.indexOf(b), hi = v[ax] > 0; t += b / 343; while (k <= n && k * tm / n < t) E[k++] += w;
        for (let j = 0; j < 3; j++) p[j] += v[j] * b; p[ax] = hi ? d[ax] : 0; if (ax === 2 && !hi) w *= 1 - aF;
        const s = Math.sqrt(r()), g = 2 * Math.PI * r(), z = Math.sqrt(1 - s * s); v = [0, 0, 0]; v[ax] = hi ? -z : z; v[(ax + 1) % 3] = s * Math.cos(g); v[(ax + 2) % 3] = s * Math.sin(g);
      }
    }
    const L = [...E].map(e => M.db(e / N)), at = x => { const i = L.findIndex(l => l <= x); return (i - 1 + (L[i - 1] - x) / (L[i - 1] - L[i])) * tm / n; }; return 3 * (at(-25) - at(-5));
  };
  for (const r of ['box', 'class', 'hall']) for (const a of [0.05, 0.2, 0.25]) { const q = M.decay(r, a, true, false); near(`${r} ${a} floor only, against a separate count`, q.T / own(M.ROOMS[r], q.aF, q.TS), 1, 0.07); ok(`${r} ${a} floor only: Sabine too long`, q.T < q.TS, q.T); }
}
near('fully absorbing: Eyring goes to 0', M.eyring(1000, 600, 1 - 1e-300), 0, 0.001); ok('fully absorbing: Sabine does not', M.sabine(16.07, 38.99) > 0.06);

/* lab 3: sums, the tail, and the reverberation time measured again on the finished sound */
for (const [T, g] of [[2, 0.2], [6, 0.2], [0.3, 0.1], [2, 0.4]]) { let s = 0; for (let k = 1; k < 2000; k++) s += Math.pow(10, -6 * k * g / T); near(`leftover ${T} ${g}`, M.leftover(T, g), M.db(s), 1e-6); }
for (const T of [0.3, 1, 2, 4, 6]) {
  const h = M.hallTail(T, Math.round(T * 1.2 * M.SR)), i0 = Math.round(0.015 * M.SR); let e = 0, l = 0; for (let i = i0; i < h.length; i++) { const v = h[i] * h[i]; if (i < i0 + 0.08 * M.SR) e += v; else l += v; } near(`C80 of the tail ${T}`, M.db(e / l), M.c80(T), 0.5); near(`tail energy ${T}`, e + l, T, 0.01);
  { let a = 0, b = 0; for (let i = 0; i < h.length; i++) { if (i < 0.08 * M.SR) a += h[i] * h[i]; else b += h[i] * h[i]; } near(`C80 of the played room ${T}`, M.db(a / b), M.c80Room(T), 0.5); }
  for (const g of [0.1, 0.2, 0.6]) {
    const y = M.soundRun(T, g, false), env = M.envelope(y, M.SR), t0 = 7 * g + 0.25, t1 = Math.min(t0 + 0.5 * T, y.length / M.SR - 0.3), p = env.filter(q => q.t > t0 && q.t < t1 && q.L > -65); ok(`peak ${T} ${g}`, M.peak(y) <= M.PEAK + 1e-6 && M.peak(y) > 0.03, M.peak(y));
    if (T >= 2) { const m = p.length, sx = p.reduce((s, q) => s + q.t, 0) / m, sy = p.reduce((s, q) => s + q.L, 0) / m; let a = 0, b = 0; for (const q of p) { a += (q.t - sx) * (q.L - sy); b += (q.t - sx) ** 2; } near(`T60 measured on the sound ${T} ${g}`, -60 * b / a / T, 1, 0.15); }
  }
}
/* the finished sound is the dry run with the tail laid over it: one gain, checked by direct sums */
for (const [T, g] of [[2, 0.2], [0.3, 0.1], [6, 0.6]]) {
  const y = M.soundRun(T, g, false), N = y.length, d = M.dryRun(g, N), h = M.hallTail(T, N), ks = [...Array(12).keys()].map(i => Math.round(N * (0.06 + 0.06 * i))), w = ks.map(k => { let s = 0; for (let i = 0; i <= k; i++) s += d[i] * h[k - i]; return s; });
  const gain = w.reduce((s, v, i) => s + v * y[ks[i]], 0) / w.reduce((s, v) => s + v * v, 0); ok(`sound = notes * tail ${T} ${g}`, gain > 0 && w.every((v, i) => Math.abs(gain * v - y[ks[i]]) < 2e-5), gain);
}
{ const y = M.soundRun(2, 0.2, true); ok('dry peak', M.peak(y) <= M.PEAK + 1e-6); const v = M.envelope(y, M.SR), u = v.filter(q => q.t > 1.9 && q.t < 2.1); ok('dry: silent after the last note', u.every(q => q.L < -20)); }

/* lab 4: the formula against the correlation of the finished noise */
for (const both2 of [false, true]) for (const deg of [0, 30, 60, 90]) for (const g of [0.25, 0.71, 1]) {
  const [l, r] = M.rawEars(deg, 0.02, both2, g); let ll = 0, rr = 0, m = 0; for (let i = 0; i < l.length; i++) { ll += l[i] * l[i]; rr += r[i] * r[i]; }
  for (let k = -44; k <= 44; k++) { let s = 0; for (let i = 100; i < l.length - 100; i++) s += l[i] * r[i + k]; m = Math.max(m, Math.abs(s) / Math.sqrt(ll * rr)); } near(`alike ${deg} ${g} ${both2}`, M.alike(deg, 0.02, both2, g), m, 0.03);
  const [a, b] = M.soundEars(deg, 0.02, both2, g); ok(`ears peak ${deg}`, Math.max(M.peak(a), M.peak(b)) <= M.PEAK + 1e-6);
}
{ const y = M.rawEars(90, 0.02, false, 1), lag = Math.round(M.earGap(90) * M.SR2); let best = 0, at = 0; for (let k = -44; k <= 44; k++) { let s = 0; for (let i = 100; i < 60000; i++) s += y[0][i + k] * y[1][i]; if (Math.abs(k) > 12 && s > best) { best = s; at = k; } } ok('from the right: the left ear lags', at > 0 && Math.abs(at - lag) <= 3, `${at} against ${lag}`); let v = 1; for (let d = 0; d <= 90; d += 5) v = Math.min(v, M.alike(d, 0.02, false, Math.pow(10, -3 / 20))); const mid = [...Array(19).keys()].map(i => M.alike(5 * i, 0.02, false, Math.pow(10, -3 / 20))).indexOf(v) * 5; between('least alike above the side', mid, 25, 80); ok('overhead: identical', M.alike(0, 0.02, false, 1) > 0.9999); }

/* lab 5: Sabine's own sum for Boston, 2,579 seats (his table: 1,292 with audience 1,135) */
near('Boston, bare', M.HOUSE.bare, 34 + 46 + 0.6 + 38 + 38, 1); near('Boston, audience', 2579 * 0.44, 1135, 1); near('Boston forecast', 0.164 * 18300 / (157 + 2579 * 0.44), 2.31, 0.02);
near('area and heads agree at .44/.96', M.house(2000, 2000, 0.44 / 0.96, true).full, M.house(2000, 2000, 0.5, true).heads, 1e-9);
for (let s = 0.4; s <= 0.6; s += 0.01) for (const soft of [true, false]) { const h = M.house(2000, 1000, s, soft); ok('full < half < empty', h.full < h.T && h.T < h.empty); }

/* Epidaurus: 1/r² in the open */
near('needed at 1 m', M.needAt1(40, 60), 40 + 20 * Math.log10(60), 1e-9);

/* what the prose states */
eq('ch3.fa', '23'); { const d = M.decay('hall', 0.25, true, false), S = 2 * (45 * 23 + 45 * 18 + 23 * 18), F = 45 * 23; near('floor only: average', d.mean, F / S, 1e-9); near('floor only: Sabine', d.TS, M.K * 45 * 23 * 18 / F, 1e-9); ok('floor only, rough: both formulas too long', d.T < 0.9 * d.TE && d.TE < d.TS, d.T); }
{ const d = M.decay('hall', 0.8, false, false); between('Eyring about a fifth short at 80%', 1 - d.TE / d.T, 0.15, 0.25); }
{ const per = (e, f) => M.K * 25000 * (1 / f - 1 / e) / 1576; near('Shenzhen, rounding, least', per(2.15, 2.05), 0.06, 0.005); near('Shenzhen, rounding, most', per(2.25, 1.95), 0.17, 0.006); }
eq('ch1.w18', '32.8'); eq('ch1.w8', '12.8'); eq('ch4.c2', '+1.3'); eq('ch3.k', '0.161'); eq('ch4.need', '76'); eq('ch4.fall', '36'); eq('ch8.per', '0.12'); eq('ch6.us', '525');
const allText = T => Object.values(T).join(' ');
for (const [l, T] of [['zh', Z], ['en', E]]) for (const s of ['5.61', '0.75', '2.31', '0.164', '25,000', '1,576', '22.9', '1,200', '900']) ok(`${l} says ${s}`, allText(T).includes(s));
ok('same keys in both languages', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
console.log(`${n - fails}/${n} model checks passed`); process.exit(fails ? 1 : 0);
