'use strict';
// Model checks for "Why Do Cities Grow". Usage: node society/cities/why-cities-grow/tests/models.cjs
// Each number the prose states is derived here by a second route that does not call the function it checks.
const path = require('path');
const M = require(path.join(__dirname, '..', 'models.js')), B = require(path.join(__dirname, '..', 'bindings.cjs'))(M);
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, `${m}: ${a} vs ${b} (±${tol})`);
const bind = (k, v) => ok(B[k] === v, `binding ${k} is ${B[k]}, derived ${v}`);
let s0 = 12345; const rnd = () => { s0 = (s0 * 48271) % 2147483647; return s0 / 2147483647; }; // Lehmer generator, not the page's
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;

/* ch2: draw towns directly */
for (const k of [1, 5, 20]) { let d = 0, hit = 0; const T = 60000; for (let t = 0; t < T; t++) { let b = 1; for (let i = 0; i < k; i++) { const u = rnd(); b = Math.min(b, u, 1 - u); } d += b; if (b <= 0.02) hit++; } near(M.mismatch(k), d / T, 0.003, `ch2 average gap, ${k} jobs`); near(M.fitChance(k, 0.02), hit / T, 0.008, `ch2 chance, ${k} jobs`); }
bind('ch2.p10', String(Math.round(100 * (1 - 0.96 ** 10)))); bind('ch2.p100', String(Math.round(100 * (1 - 0.96 ** 100))));
{ const Q = M.market(40, 3); ok(Q.jobs.every(j => Math.min(j, 1 - j) >= Q.d - 1e-12), 'ch2 the gold job is the nearest'); }

/* ch3: elasticity to gain, through logarithms */
const gain = (e, k) => 100 * (Math.exp(e * Math.log(k)) - 1);
bind('ch3.lo', gain(0.04, 2).toFixed(0)); bind('ch3.hi', gain(0.07, 2).toFixed(0)); bind('ch3.fix', gain(0.02, 2).toFixed(1)); bind('ch3.sp', gain(0.025, 2).toFixed(1)); bind('ch3.sp7', gain(0.049, 2).toFixed(1)); bind('ch3.ten', gain(0.02, 10).toFixed(0)); bind('ch3.ten7', gain(0.049, 10).toFixed(0));

/* ch4: totals of the data, then regression by a grid-free second formula (correlation and standard deviations) */
near(M.METRO.reduce((a, m) => a + m.p, 0), 293746059, 0, 'ch4 population total'); ok(M.METRO.length === 387, 'ch4 387 areas'); ok(M.METRO.every((m, i) => !i || m.p <= M.METRO[i - 1].p), 'ch4 sorted by population');
function reg(P, Q) { const mx = mean(P), my = mean(Q), sx = Math.sqrt(mean(P.map(v => (v - mx) ** 2))), sy = Math.sqrt(mean(Q.map(v => (v - my) ** 2))), r = mean(P.map((v, i) => (v - mx) * (Q[i] - my))) / (sx * sy); return { b: r * sy / sx, r2: r * r }; }
for (const [cut, key] of [[0, 'ch4.b'], [5e5, 'ch4.b500'], [3e6, 'ch4.b3m']]) { const S = M.METRO.filter(m => m.p >= cut), T = reg(S.map(m => Math.log2(m.p)), S.map(m => Math.log2(m.g))), C = reg(S.map(m => Math.log2(m.p)), S.map(m => Math.log2(m.g / m.p))); near(T.b - 1, C.b, 1e-9, 'ch4 slope per person = slope of totals - 1'); bind(key, T.b.toFixed(2)); if (!cut) { bind('ch4.pc', (100 * (2 ** C.b - 1)).toFixed(1)); bind('ch4.r2', (100 * T.r2).toFixed(0)); bind('ch4.r2pc', (100 * C.r2).toFixed(0)); } }
ok(M.scaling(3e6).n === 19, 'ch4 nineteen areas above 3 million');
{ const y = M.METRO.map(m => m.g / m.p * 1000); bind('ch4.lo', Math.min(...y).toFixed(0)); bind('ch4.hi', Math.max(...y).toFixed(0)); }

/* ch5: rank-size, retyped sizes, random growth written again (multiplicative step of ±, other generator) */
bind('ch5.ny', '20.1'); bind('ch5.la', '12.9'); bind('ch5.chi', '9.4'); bind('ch5.half', (20.080087 / 2).toFixed(1)); bind('ch5.third', (20.080087 / 3).toFixed(1));
for (const [N, key] of [[50, 'ch5.z50'], [387, 'ch5.z387'], [135, null]]) { const S = M.METRO.slice(0, N), z = -reg(S.map(m => Math.log10(m.p)), S.map((m, i) => Math.log10(i + 0.5))).b; if (key) bind(key, z.toFixed(2)); else near(z, 1.11, 0.005, 'ch5 fig. 4 middle line'); }
bind('ch5.lim', (1 / 0.8).toFixed(2));
{ // Gabaix's process with coin-flip steps instead of normal ones: up 20% or down by the factor that keeps the mean
  const runs = []; for (let r = 0; r < 12; r++) { let a = new Array(1000).fill(1); for (let t = 0; t < 1000; t++) { a = a.map(x => x * (rnd() < 0.5 ? 1.2 : 0.8)); const m = mean(a); a = a.map(x => Math.max(0.2, x / m)); } a.sort((x, y) => y - x); const q = a.slice(0, 300); runs.push(-reg(q.map(Math.log), q.map((v, i) => Math.log(i + 0.5))).b); }
  near(mean(runs), Number(B['ch5.mean']), 0.09, 'ch5 mean slope, second program'); ok(mean(runs) < 1.25 && mean(runs) > 1, 'ch5 finite towns sit below the formula'); }
{ const free = M.grow({ floor: 0 }), z = [200, 400, 600, 800, 1000].map(t => free.snaps[t / 20].z); ok(z.every((v, i) => !i || v < z[i - 1]), 'ch5 without a floor the slope keeps falling'); const f = M.grow({ floor: 0.2 }); ok([200, 400, 600, 800, 1000].every(t => f.snaps[t / 20].z > 0.95 && f.snaps[t / 20].z < 1.35), 'ch5 with a floor it settles'); ok(f.snaps[0].z == null, 'ch5 round 0 has no slope'); near(mean(f.snaps[50].a), 1, 0.05, 'ch5 mean size stays near 1'); }
{ // the end point for steps of 20%: iterate the distribution of ln(size / floor) on a grid instead of using Spitzer's identity
  const sd = 0.2, h = 0.04, n = 2600, K = 30, floorFor = z => { const c = z * sd * sd / 2, w = []; let t = 0; for (let j = -K; j <= K; j++) { const g = Math.exp(-((j * h + c) ** 2) / (2 * sd * sd)); w.push(g); t += g; }
    let p = new Float64Array(n).map((_, i) => z * h * Math.exp(-z * i * h)); for (let it = 0; it < 1500; it++) { const q = new Float64Array(n); for (let i = 0; i < n; i++) for (let j = -K; j <= K; j++) q[Math.min(n - 1, Math.max(0, i + j))] += p[i] * w[j + K] / t; p = q; }
    let S = 0, E = 0; p.forEach((v, i) => { S += v; E += v * Math.exp(i * h); }); return S / E * Math.exp(sd * sd * (z - 1) / 2); };
  near(floorFor(M.stepExponent(0.2, sd)), 0.2, 0.002, 'ch5 end point for finite steps'); near(2 * M.stepExponent(0.2, 0.1) - M.stepExponent(0.2, 0.2), 1.25, 0.005, 'ch5 steps shrinking to nothing give back 1 / (1 - floor)'); bind('ch5.step', '1.22'); }
{ // the estimator is not to blame: exact power-law samples with slope 1.25
  const z = []; for (let r = 0; r < 200; r++) { const a = Array.from({ length: 1000 }, () => rnd() ** (-1 / 1.25)).sort((x, y) => y - x).slice(0, 300); z.push(-reg(a.map(Math.log), a.map((v, i) => Math.log(i + 0.5))).b); } near(mean(z), 1.25, 0.02, 'ch5 estimator on exact samples'); }
{ // margins: jackknife for the scaling exponent, z * sqrt(2/N) for the rank fits
  for (const [cut, a, b, tol] of [[0, 'ch4.cilo', 'ch4.cihi', 0.006], [3e6, 'ch4.b3lo', 'ch4.b3hi', 0.06]]) { const S = M.METRO.filter(m => m.p >= cut), B1 = S.map((_, k) => { const T = S.filter((_, i) => i !== k); return reg(T.map(m => Math.log(m.p)), T.map(m => Math.log(m.g))).b; }), mb = mean(B1), se = Math.sqrt((S.length - 1) * mean(B1.map(v => (v - mb) ** 2))), b0 = reg(S.map(m => Math.log(m.p)), S.map(m => Math.log(m.g))).b; near(Number(B[a]), b0 - 1.96 * se, tol, `ch4 ${a}`); near(Number(B[b]), b0 + 1.96 * se, tol, `ch4 ${b}`); }
  const S = M.METRO.slice(0, 135), raw = -reg(S.map(m => Math.log(m.p)), S.map((m, i) => Math.log(i + 1))).b; bind('ch5.raw135', raw.toFixed(2)); bind('ch5.z135', '1.11'); for (const [N, z, k] of [[50, 1.423, 'ch5.e50'], [135, 1.113, 'ch5.e135'], [387, 0.896, 'ch5.e387']]) bind(k, (z * Math.sqrt(2 / N)).toFixed(2)); }
ok(M.METRO[0].p / M.METRO[1].p < 2, 'ch5 Los Angeles is more than half of New York');

/* ch6 */
near(M.reach(5), 2.5, 1e-12, 'ch6 walking'); near(M.reach(15), 7.5, 1e-12, 'ch6 tram'); near(M.reach(30), 15, 1e-12, 'ch6 car'); bind('ch6.day', (362 / 366 * 60).toFixed(0));

/* ch7: drivers switch one small step at a time to the quicker route until none gains */
function settle(d, open) { const F = [d, 0, 0], T = () => { const [u, l, m] = F, ab = u + m, cz = l + m; return [10 * ab + 50 + u, 50 + l + 10 * cz, 10 * ab + 10 + m + 10 * cz]; }; let step = d / 20; for (let k = 0; k < 60000; k++) { const t = T(), R = open ? [0, 1, 2] : [0, 1], best = R.reduce((a, b) => t[b] < t[a] ? b : a), used = R.filter(i => F[i] > 1e-9), worst = used.reduce((a, b) => t[b] > t[a] ? b : a); if (t[worst] - t[best] < 1e-7) break; const q = Math.min(step, F[worst]); F[worst] -= q; F[best] += q; if (k % 40 === 39) step *= 0.93; } const t = T(); return { t: Math.max(...[0, 1, 2].filter(i => F[i] > 1e-6).map(i => t[i])), mid: F[2] }; }
for (const d of [1.5, 2.5, 3.6, 5, 6, 8, 10]) for (const open of [false, true]) { const a = settle(d, open), b = M.braess(d, open); near(b.t, a.t, 0.02, `ch7 time at ${d}, ${open ? 'open' : 'closed'}`); near(b.mid, a.mid, 0.02, `ch7 middle flow at ${d}`); }
bind('ch7.a', '83'); bind('ch7.b', '92'); // Braess 1968
for (const [d, sign] of [[2.5, -1], [2.7, 1], [8.8, 1]]) ok(Math.sign(settle(d, true).t - settle(d, false).t) === sign, `ch7 sign at ${d}`); near(settle(9, true).t, settle(9, false).t, 0.01, 'ch7 unused above 8.9'); bind('ch7.lo', (40 / 15.5).toFixed(1)); bind('ch7.hi', (40 / 4.5).toFixed(1));

/* ch8: solve by damped iteration instead of bisection */
function road2(lanes, toll, e) { const T = V => 20 * (1 + 0.15 * (V / (2000 * lanes)) ** 4), c0 = 0.25 * 20 * (1 + 0.15 * 1.3 ** 4); let V = 5200; for (let i = 0; i < 4000; i++) V += 0.02 * (5200 * ((0.25 * T(V) + toll) / c0) ** -e - V); return { V, t: T(V), fixed: T(5200) }; }
for (const [l, c, e] of [[2, 0, 2], [3, 0, 2], [4, 0, 1], [2, 2, 2], [3, 1.5, 0.5], [3, 0, 4], [2, 3, 0]]) { const a = road2(l, c, e), b = M.road({ lanes: l, toll: c, e }); near(b.V, a.V, 1, `ch8 cars ${l}/${c}/${e}`); near(b.t, a.t, 0.01, `ch8 minutes ${l}/${c}/${e}`); }
{ const a = road2(2, 0, 2), b = road2(3, 0, 2), c = road2(2, 2, 2); bind('ch8.b', a.t.toFixed(1)); bind('ch8.p', b.fixed.toFixed(1)); bind('ch8.t3', b.t.toFixed(1)); bind('ch8.lost', (100 * (b.t - b.fixed) / (a.t - b.fixed)).toFixed(0)); bind('ch8.dv', (100 * (1 - c.V / 5200)).toFixed(0)); bind('ch8.t2', c.t.toFixed(1)); }
near(road2(2, 3, 0).t, road2(2, 0, 0).t, 1e-6, 'ch8 a charge does nothing if nobody changes their mind'); near(M.road({ lanes: 3, e: 0 }).lost, 0, 1e-6, 'ch8 no induced traffic if nobody changes their mind');

/* ch9: a second simulator. State = gaps and speeds, Heun steps of 0.02 s; equations retyped from the paper */
const P = { v0: 50 / 3.6, T: 0.6, s0: 1, a: 1.6, b: 4, l: 4.5 };
const acc = (v, s, dv, a) => { const w = P.s0 + Math.max(0, v * P.T + v * dv / (2 * Math.sqrt(a * P.b))); return a * (1 - (v / P.v0) ** 4 - (w / s) ** 2); };
function even(gap) { let lo = 0, hi = P.v0; for (let i = 0; i < 60; i++) { const v = (lo + hi) / 2; 1 - (v / P.v0) ** 4 > ((P.s0 + v * P.T) / gap) ** 2 ? lo = v : hi = v; } return lo; }
function sim(N, L, secs, kick, a = P.a) {
  const h = 0.02, g0 = L / N - P.l, v0 = even(g0); let s = new Array(N).fill(g0), v = new Array(N).fill(v0), pos = 0; v[0] -= kick; const log = [];
  const F = (s, v) => [v.map((x, i) => v[(i + 1) % N] - x), v.map((x, i) => acc(x, s[i], x - v[(i + 1) % N], a))];
  for (let k = 0; k <= secs / h; k++) { if (k % 50 === 0) { const x = [pos]; for (let i = 0; i < N - 1; i++) x.push(x[i] + s[i] + P.l); log.push({ x, v: v.slice() }); }
    const [a1, b1] = F(s, v), s1 = s.map((q, i) => q + h * a1[i]), v1 = v.map((q, i) => Math.max(0, q + h * b1[i])), [a2, b2] = F(s1, v1), old = v[0]; s = s.map((q, i) => q + h * (a1[i] + a2[i]) / 2); v = v.map((q, i) => Math.max(0, q + h * (b1[i] + b2[i]) / 2)); pos += h * (old + v[0]) / 2; }
  return { v0, log };
}
{ const R = M.ring({}), Q = sim(22, 230, 420, 2), tail = Q.log.slice(-60).flatMap(q => q.v);
  near(R.even, Q.v0 * 3.6, 0.01, 'ch9 even speed'); near(R.mean, mean(tail) * 3.6, 0.4, 'ch9 mean speed'); near(R.fast, Math.max(...tail) * 3.6, 0.4, 'ch9 fastest'); near(R.slow, Math.min(...tail) * 3.6, 0.1, 'ch9 slowest'); near(R.stopAt, Q.log.findIndex(q => Math.min(...q.v) < 0.1), 12, 'ch9 first stop');
  // jam speed: place and moment at which each car in turn comes to a stop
  const ev = []; for (let i = 0; i < 22; i++) for (let t = 300; t < 420; t++) if (Q.log[t - 1].v[i] >= 1.5 && Q.log[t].v[i] < 1.5) ev.push([t, Q.log[t].x[i]]); ev.sort((a, b) => a[0] - b[0]); let u = ev[0][1]; const U = ev.map(([t, x]) => { while (x - u > 115) x -= 230; while (x - u < -115) x += 230; u = x; return [t, x]; }), w = 3.6 * reg(U.map(e => e[0]), U.map(e => e[1])).b;
  near(R.wave, w, 0.8, 'ch9 speed of the jam, by counting stops'); near(w, -20, 2, 'ch9 against the experiment (Sugiyama et al.: about 20 km/h backward)');
  bind('ch9.w', Math.abs(w).toFixed(0)); bind('ch9.fast', (Math.max(...tail) * 3.6).toFixed(0)); bind('ch9.even', (Q.v0 * 3.6).toFixed(0)); bind('ch9.at', String(R.stopAt)); ok(R.stopped === Number(B['ch9.n']) && Math.abs(R.stopped - 5) <= 1, 'ch9 cars stopped at once (experiment: 5)');
  near(Number(B['ch9.f22'].replace(',', '')), mean(tail) * 22 / 230 * 3600, 40, 'ch9 flow with 22'); near(Number(B['ch9.f20'].replace(',', '')), even(230 / 20 - 4.5) * 20 / 230 * 3600, 5, 'ch9 flow with 20'); ok(M.ring({}).flow / M.ring({ N: 20 }).flow < 0.7, 'ch9 a third fewer'); }
{ // growth rate of a tiny disturbance, measured in the second simulator, against the roots of the linearised equation
  for (const [N, L] of [[20, 230], [22, 230], [25, 314], [27, 314], [30, 314]]) { const Q = sim(N, L, 260, 0.0005), size = q => Math.sqrt(mean(q.v.map(x => (x - mean(q.v)) ** 2))), A = [], T = []; for (let t = 100; t < 250; t++) { A.push(Math.log(size(Q.log[t]))); T.push(t); } near(M.growth(N, L).rate, reg(T, A).b, 0.0012, `ch9 growth rate ${N} on ${L} m`); }
  ok(M.growth(26, 314).rate < 0 && M.growth(27, 314).rate > 0, 'ch9 unstable from 27 on 314 m'); ok(M.growth(25, 314).rate < 0 && M.growth(28, 314).rate > 0, 'ch9 against Tadaki et al.: 25 flow, 28 jam'); ok(M.growth(20, 230).rate < 0 && M.growth(21, 230).rate > 0, 'ch9 on 230 m from 21');
  // long rings: the sign agrees with the published long-wave criterion
  for (const gap of [3, 5, 6, 7, 8, 10, 14]) ok((M.growth(400, 400 * (gap + 4.5)).rate < 1e-6) === M.longWaveStable(gap), `ch9 long-wave criterion at gap ${gap}`);
  // published low-speed condition a >= s0 / T^2
  for (const [a, T, st] of [[1.5, 1, true], [0.8, 1, false], [2, 0.8, true], [1.2, 0.8, false]]) ok(M.longWaveStable(1 + 0.02, { a, T, s0: 1, v0: 200 }) === st, `ch9 low-speed condition a=${a}, T=${T}`);
  ok(M.growth(22, 230, { a: 2.4 }).rate < 0, 'ch9 a quicker start stops the jam'); }

{ // outside the tuning: the original paper's motorway settings (Treiber et al. 2000: jams at about -15 km/h)
  const R = M.ring({ v0: 120 / 3.6, T: 1.6, s0: 2, a: 0.73, b: 1.67, l: 5, kick: 3, dt: 0.1, secs: 3000, L: 6000, N: 240 }); near(R.wave, -15, 2, 'ch9 published settings give the published jam speed'); ok(R.wave < -13 && R.wave > -14, 'ch9 the 13 to 14 km/h in the text');
  // average speeds read off fig. 5 of Tadaki et al. 2013 (second day), m/s: two agree, one does not
  const v = N => { const q = sim(N, 314, 420, 2).log.slice(-60).flatMap(x => x.v); return mean(q) * 3.6; }; bind('ch9.v25', v(25).toFixed(0)); bind('ch9.v34', v(34).toFixed(0)); near(Number(B['ch9.v28']), v(28), 1.5, 'ch9 28 cars'); ok(v(34) > 14.5 && v(34) < 17.5, 'ch9 34 cars against the experiment'); ok(v(25) > 8.1 * 3.6 + 5, 'ch9 25 cars: the model is too fast, as the text says'); { const q = M.ring({ N: 40, L: 314 }); ok(q.fast - q.slow > 10, 'ch9 40 cars still jam in the model'); }
  // each driver setting changed by 10% and by 20%
  for (const [d, jams] of [[0.1, 10], [0.2, 8]]) { let c = 0; const on = [], w = []; for (const k of ['v0', 'T', 's0', 'a', 'b']) for (const s of [-1, 1]) { const o = { [k]: M.IDM[k] * (1 + s * d) }, R = M.ring(o); let N = 15; while (M.growth(N, 314, o).rate <= 0) N++; on.push(N); if (R.fast - R.slow > 10) { c++; w.push(-R.wave); } } ok(c === jams, `ch9 settings ±${d * 100}%: ${c} of 10 jam`); if (d === 0.1) { ok(Math.min(...on) === 26 && Math.max(...on) === 29, 'ch9 onset 26 to 29'); ok(Math.min(...w) > 18.5 && Math.max(...w) < 22.5, 'ch9 jam speeds 19 to 22'); } } }

/* ch8, Gothenburg */ bind('ch8.g1', (100 * (52597 - 46855) / 52597).toFixed(0)); bind('ch8.g2', (100 * (52597 - 47581) / 52597).toFixed(0));
/* ch10 */ bind('ch10.metro', '4,380,000'); bind('ch10.drop', (100 * (1 - 649095 / 1849568)).toFixed(0));
ok(Object.keys(B).every(k => B[k] && !/NaN|∞|undefined/.test(B[k])), 'every binding has a value');
if (fails.length) console.error(fails.map(f => 'FAIL ' + f).join('\n'));
console.log(`${n - fails.length}/${n} model checks passed`); process.exit(fails.length ? 1 : 0);
