'use strict';
// Pins the page's models against independent recomputation and the prose numbers ({=…} bindings) against values
// derived here, never against literals. Independent routes: closed forms (threshold-drop limits, the hyperbolic
// NMOS pull-up for λ = 0, the switching threshold for λ = 0, small-signal gain, RC charging, ½CV², Landauer), a second
// square-law implementation with its own RK4 integrators (one node; the whole ring oscillator), brute-force worst-case
// noise chains, and a second switch-level evaluator. Also: copy parity, no CJK in English, literal copy keys used by
// app.js exist, registry ids and aliases are not taken elsewhere on the site.
// Run: node computing/foundations/how-a-transistor-becomes-a-gate/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const num = s => Number(String(s).replace(/,/g, '').replace('−', '-').replace('%', ''));
// a binding equals an independently derived value, to the precision it is printed with
const pin = (key, want, extra) => { const s = String(B[key]), d = (s.split('.')[1] || '').replace('%', '').length; const tol = 0.5 * Math.pow(10, -d) + (extra || 0) + 1e-9; ok('binding ' + key, Math.abs(num(s) - (s.endsWith('%') ? want * 100 : want)) <= tol, `${s} vs derived ${s.endsWith('%') ? want * 100 : want}`); };

/* ───────── a second, independent square-law device (same toy parameters, own code) ───────── */
const P = M.P;
function idsq(vov, vds, k, lam) { // NMOS-like magnitudes; vds may be negative (terminals swapped)
  if (vds < 0) return -idsq(vov + vds, -vds, k, lam); // the other end becomes the source: vov' = vg − v_low − Vt
  if (vov <= 0) return 0;
  return vds >= vov ? 0.5 * k * vov * vov * (1 + lam * vds) : k * (vov - vds / 2) * vds * (1 + lam * vds);
}
const KN = P.KN, KP = P.KN / P.MU * P.WP; // unit sizes
// current from rail into node through NMOS (gate g) / PMOS (gate g)
const nInto = (g, rail, v, lam) => rail >= v ? idsq(g - v - P.VTN, rail - v, KN, lam) : -idsq(g - rail - P.VTN, v - rail, KN, lam);
const pInto = (g, rail, v, lam, k) => rail >= v ? idsq(rail - g - P.VTP, rail - v, k || KP, lam) : -idsq(v - g - P.VTP, v - rail, k || KP, lam);
function rk4Node(fI, v0, C, T, h) { // dV/dt = 1e-3 I / C
  let v = v0, t = 0, t90 = null; const f = x => 1e-3 * fI(x) / C;
  while (t < T - 1e-12) { const k1 = f(v), k2 = f(v + h / 2 * k1), k3 = f(v + h / 2 * k2), k4 = f(v + h * k3); const vn = v + h / 6 * (k1 + 2 * k2 + 2 * k3 + k4); if (t90 == null && fI.up && vn >= 0.9 * P.VDD) t90 = t + h * (0.9 * P.VDD - v) / (vn - v); if (t90 == null && !fI.up && vn <= 0.1 * P.VDD) t90 = t + h * (v - 0.1 * P.VDD) / (v - vn); v = vn; t += h; }
  return { v, t90 };
}

/* ───────── ch2: one transistor ───────── */
{
  const L = P.LAMBDA, C = P.CNODE;
  // closed-form limits from the turn-off condition
  near('NMOS up limit = VDD − Vt', M.passLimit('n', 'up', P.VDD), P.VDD - P.VTN, 1e-12);
  near('PMOS down limit = Vt', M.passLimit('p', 'down', 0), P.VTP, 1e-12);
  near('NMOS down limit = 0', M.passLimit('n', 'down', P.VDD), 0, 1e-12);
  near('PMOS up limit = VDD', M.passLimit('p', 'up', 0), P.VDD, 1e-12);
  // λ = 0: the NMOS pull-up is saturated all the way, dV/dt = a (L − V)² → V(t) = L − 1 / (a t + 1/L)
  const Lim = P.VDD - P.VTN, a = 1e-3 * KN / 2 / C, closed = Lim - 1 / (a * 200 + 1 / Lim);
  const m0 = M.passTransient({ dev: 'n', task: 'up', p: Object.assign({}, P, { LAMBDA: 0 }) });
  near('λ = 0 NMOS pull-up matches the hyperbola at 200 ps', m0.final, closed, 2e-3);
  // with λ: own RK4
  const up = Object.assign(x => nInto(P.VDD, P.VDD, x, L), { up: true }), dn = Object.assign(x => nInto(P.VDD, 0, x, L), { up: false });
  const pdn = Object.assign(x => pInto(0, 0, x, L), { up: false });
  const rUp = rk4Node(up, 0, C, 200, 0.005), rDn = rk4Node(dn, P.VDD, C, 200, 0.005), rPd = rk4Node(pdn, P.VDD, C, 200, 0.005);
  pin('c2.n200', rUp.v); pin('c2.t90', rDn.t90, 0.1); pin('c2.pd', rPd.v); pin('c2.lim', Lim);
  ok('NMOS pull-up never reaches 90%', M.passTransient({ dev: 'n', task: 'up' }).t90 === null && rUp.v < Lim);
  pin('c2.ion', KN / 2 * Math.pow(P.VDD - P.VTN, 2) * (1 + L * P.VDD));
  ok('PMOS pull-up is as fast as NMOS pull-down (equal k)', Math.abs(M.passTransient({ dev: 'p', task: 'up' }).t90 - M.passTransient({ dev: 'n', task: 'down' }).t90) < 0.05);
  pin('c2.vdd', P.VDD); pin('c2.vt', P.VTN);
}

/* ───────── ch3: the inverter ───────── */
function ownVtc(vin, p) { // bisection on own currents: f = current in through the PMOS − current out through the NMOS
  const kp = p.KN / p.MU * p.WP;
  const f = v => pInto(vin, p.VDD, v, p.LAMBDA, kp) - idsq(vin - p.VTN, v, p.KN, p.LAMBDA);
  if (f(0) <= 0) return 0; if (f(p.VDD) >= 0) return p.VDD;
  let lo = 0, hi = p.VDD; for (let i = 0; i < 70; i++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; }
  return (lo + hi) / 2;
}
{
  const p2 = Object.assign({}, P), p1 = Object.assign({}, P, { WP: 1 }), p4 = Object.assign({}, P, { WP: 4 });
  for (const x of [0, 0.2, 0.45, 0.5, 0.55, 0.8, 1]) near(`VTC at ${x} (own solver)`, M.vtc(x, p2), ownVtc(x, p2), 1e-9);
  const vmOwn = p => { let lo = 0, hi = p.VDD; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (ownVtc(m, p) > m) lo = m; else hi = m; } return (lo + hi) / 2; };
  pin('c3.vm', P.VDD / 2); // symmetric: kp = kn and equal thresholds, so VM = VDD/2 exactly
  near('symmetric VM = VDD/2', M.inverterStats({}).VM, P.VDD / 2, 1e-9);
  pin('c3.vm1', vmOwn(p1)); pin('c3.vm4', vmOwn(p4));
  // λ → 0: the closed form (Vtn + r (VDD − |Vtp|)) / (1 + r), r = √(kp/kn), derived here
  for (const W of [1, 3, 4]) { const r = Math.sqrt(P.KN / P.MU * W / P.KN), cf = (P.VTN + r * (P.VDD - P.VTP)) / (1 + r); near(`VM closed form for λ → 0, W = ${W}`, vmOwn(Object.assign({}, P, { WP: W, LAMBDA: 1e-7 })), cf, 2e-4); }
  // small-signal gain at VM, both saturated: (gm_n + gm_p) / (gds_n + gds_p)
  const vm = P.VDD / 2, vov = vm - P.VTN, gm = KN * vov * (1 + P.LAMBDA * vm), gds = P.LAMBDA * KN / 2 * vov * vov;
  pin('c3.gain', 2 * gm / (2 * gds)); near('model gain = small-signal gain', M.inverterStats({}).gain, gm / gds, 0.05);
  pin('c3.ipk', KN / 2 * vov * vov * (1 + P.LAMBDA * vm)); pin('c3.wp', P.WP); pin('c3.vtsum', P.VTN + P.VTP);
  // unity-gain points by a dense own scan
  let VIL = null, VIH = null; const h = 1e-4;
  for (let x = h; x < P.VDD - h; x += h) { const s = (ownVtc(x + h, p2) - ownVtc(x - h, p2)) / (2 * h); if (VIL == null && s <= -1) VIL = x; if (VIL != null && VIH == null && x > vm && s >= -1) VIH = x; }
  pin('c4.nml', VIL, 2e-4); near('NMH = NML (symmetric)', P.VDD - VIH, VIL, 5e-4);
  const st = M.inverterStats({}); ok('no static current at input 0 or 1', st.I0 === 0 && st.IV === 0);
}

/* ───────── ch4: noise relay ───────── */
{
  // own transfer table from the own solver, then brute-force worst-case chains
  const tab = []; for (let i = 0; i <= 2000; i++) tab.push(ownVtc(P.VDD * i / 2000, P));
  const g = x => { const u = Math.max(0, Math.min(1, x / P.VDD)) * 2000, i = Math.min(1999, Math.floor(u)); return tab[i] + (tab[i + 1] - tab[i]) * (u - i); };
  const worstChain = (noise, N) => { // signal starting at 0; returns first stage that lands on the wrong side, or null
    let v = 0; for (let s = 1; s <= N; s++) { const wantHigh = s % 2 === 1; v = g(v) + (wantHigh ? -noise : noise); v = Math.max(0, Math.min(P.VDD, v)); if ((v > P.VDD / 2) !== wantHigh) return s; } return null;
  };
  let lo = 0, hi = 0.5; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (worstChain(m, 4000) == null) lo = m; else hi = m; }
  pin('c4.tol', lo, 0.003); near('tolerable noise (model) = brute-force worst-case threshold', M.tolerableNoise('inv').noise, lo, 0.003);
  const tol = M.tolerableNoise('inv').noise;
  pin('c4.wLo', Math.floor(tol * 100 - 0.5) / 100); pin('c4.wHi', Math.ceil(tol * 100 + 0.5) / 100);
  ok('just below: survives 1000 worst-case stages (own chain)', worstChain(num(B['c4.wLo']), 1000) == null);
  pin('c4.wDie', worstChain(num(B['c4.wHi']), 1000));
  ok('model relay: worst case below the line, no errors', M.relay({ mode: 'inv', kind: 'worst', noise: num(B['c4.wLo']), N: 1000 }).wrong === 0);
  ok('model relay: random 0.3 V through 1000 stages, no errors (default of the lab)', M.relay({ mode: 'inv', kind: 'random', noise: 0.3, N: 1000 }).wrong === 0);
  // linear clipped stage: closed form of the tolerable noise, h (1 − 1/a) for a > 1, 0 for a ≤ 1
  for (const a of [0.9, 1, 1.25, 1.5, 2]) near(`linear stage a = ${a}: tolerable noise closed form`, M.tolerableNoise('lin', a).noise, a > 1 ? P.VDD / 2 * (1 - 1 / a) : 0, 2e-4);
  pin('c4.lin15', P.VDD / 2 * (1 - 1 / 1.5));
  // a < 1 with noise: signals collapse to the midline; about half end on the wrong side (a coin toss)
  const w9 = num(B['c4.lin9']); ok('gain 0.9: about half wrong', w9 >= 20 && w9 <= 44, w9);
  ok('gain 0.9 without noise: nothing crosses', M.relay({ mode: 'lin', a: 0.9, noise: 0, N: 1000 }).wrong === 0);
}

/* ───────── ch5: switch level, a second evaluator ───────── */
{
  const tree = { a: ['A'], b: ['B'], abS: ['s', 'A', 'B'], abP: ['p', 'A', 'B'], abcS: ['s', 'A', 'B', 'C'], abcP: ['p', 'A', 'B', 'C'], aBCp: ['s', 'A', ['p', 'B', 'C']], aBCs: ['p', 'A', ['s', 'B', 'C']] };
  const on = (t, x) => typeof t === 'string' ? x(t) : t.length === 1 ? x(t[0]) : t[0] === 's' ? t.slice(1).every(c => on(c, x)) : t.slice(1).some(c => on(c, x));
  const names = t => typeof t === 'string' ? [t] : t.length === 1 ? [t[0]] : t.slice(1).flatMap(names);
  const keys = Object.keys(tree);
  ok('same 8 wirings as the bench', JSON.stringify(keys) === JSON.stringify(M.NET_KEYS));
  let good = 0, dualGood = 0, funcAgree = true, modelAgree = true;
  for (const u of keys) for (const d of keys) {
    const ins = [...new Set(names(tree[u]).concat(names(tree[d])))].sort(); let clean = true, functional = true;
    for (let m = 0; m < 1 << ins.length; m++) {
      const x = {}; ins.forEach((k, i) => { x[k] = (m >> i) & 1; });
      const up = on(tree[u], k => x[k] === 0), dn = on(tree[d], k => x[k] === 1);
      if (up === dn) clean = false;
      if (up !== !dn) functional = false;
    }
    if (clean !== functional) funcAgree = false;
    if (clean) good++;
    const isDual = JSON.stringify(M.dual(M.NETS[d])) === JSON.stringify(M.NETS[u]);
    if (clean && isDual) dualGood++;
    if (clean !== M.describe({ pu: M.NETS[u], pd: M.NETS[d], puType: 'p', pdType: 'n' }).complementary) modelAgree = false;
  }
  pin('c5.good', good); ok('every clean pair is a network with its structural dual', dualGood === good, `${dualGood} of ${good}`);
  ok('clean ⇔ PU on exactly when PD off (functional criterion)', funcAgree); ok('model and second evaluator agree on all 64 pairs', modelAgree);
  for (const k of M.NET_KEYS) ok('dual of ' + k + ' gives a clean gate', M.describe({ pu: M.dual(M.NETS[k]), pd: M.NETS[k], puType: 'p', pdType: 'n' }).complementary);
  const tt = k => M.describe(M.gateOf(M.PRESETS[k])).tt.rows.map(r => r.out).join('');
  const want = { inv: '10', nand2: '1110', nor2: '1000', nand3: '11111110', aoi21: '11100000', short: '1XX0', float: '1ZZ0', and2: 'LLLH' };
  for (const [k, w] of Object.entries(want)) ok('preset truth table ' + k, tt(k) === w, tt(k));
  ok('NAND2 has 4 transistors, NAND3 and AOI21 have 6', M.describe(M.gateOf(M.PRESETS.nand2)).transistors === 4 && M.describe(M.gateOf(M.PRESETS.nand3)).transistors === 6 && M.describe(M.gateOf(M.PRESETS.aoi21)).transistors === 6);
  // single-stage CMOS gates are monotone decreasing in every input (why XOR needs two stages), checked by brute force
  let mono = true; for (const u of keys) for (const d of keys) { const D = M.describe({ pu: M.NETS[u], pd: M.NETS[d], puType: 'p', pdType: 'n' }); if (!D.complementary) continue; const rows = D.tt.rows, ins = D.tt.ins; for (const r of rows) for (const k of ins) if (r.x[k] === 0) { const r2 = rows.find(q => ins.every(j => q.x[j] === (j === k ? 1 : r.x[j]))); if (Number(r2.out) > Number(r.out)) mono = false; } }
  ok('every clean single-stage gate is non-increasing in each input', mono);
}

/* ───────── ch6: the ring, re-simulated with an own RK4 integrator ───────── */
function ownRing(N, F, VDD) {
  const C = P.CPAR + F * P.CIN, kp = KP, V = VDD;
  const tpe = C * V / 2 / (1e-3 * KN / 2 * Math.pow(V - P.VTN, 2)), h = tpe / 400;
  let v = Array.from({ length: N }, (_, i) => i % 2 ? V : 0); v[0] = 0.55 * V;
  const der = x => { const d = new Array(N); let ip = 0; for (let i = 0; i < N; i++) { const vin = x[(i + N - 1) % N], up = pInto(vin, V, x[i], P.LAMBDA, kp), dn = -nInto(vin, 0, x[i], P.LAMBDA); d[i] = 1e-3 * (up - dn) / C; ip += up; } return [d, ip]; };
  let t = 0, q = 0, prev = v[0]; const rises = [], qs = [];
  while (rises.length < 9 && t < 1e7) {
    const [k1, i1] = der(v), [k2, i2] = der(v.map((x, i) => x + h / 2 * k1[i])), [k3, i3] = der(v.map((x, i) => x + h / 2 * k2[i])), [k4, i4] = der(v.map((x, i) => x + h * k3[i]));
    v = v.map((x, i) => x + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])); q += h / 6 * (i1 + 2 * i2 + 2 * i3 + i4); t += h;
    if (prev < V / 2 && v[0] >= V / 2) { rises.push(t - h * (v[0] - V / 2) / (v[0] - prev)); qs.push(q); }
    prev = v[0];
  }
  const a = 3, b = rises.length - 1, T = (rises[b] - rises[a]) / (b - a), E = (qs[b] - qs[a]) / (b - a) * V * 1e-3;
  return { T, f: 1 / T, tp: T / (2 * N), P: E / T, C };
}
{
  const R = (N, F, V) => ownRing(N, F, V);
  const r11 = R(11, 1, 1), r5 = R(5, 1, 1), r21 = R(21, 1, 1), f2 = R(11, 2, 1), f4 = R(11, 4, 1), v08 = R(11, 1, 0.8), v06 = R(11, 1, 0.6), v12 = R(11, 1, 1.2);
  const m11 = M.ring({ N: 11, F: 1, VDD: 1 });
  near('ring period: model vs own RK4 (relative)', m11.T / r11.T, 1, 0.01);
  pin('c6.tp', r11.tp, 0.3); pin('c6.f11', r11.f * 1000, 0.01); pin('c6.f5', r5.f * 1000, 0.02); pin('c6.f21', r21.f * 1000, 0.01);
  pin('c6.tpF2', f2.tp, 0.5); pin('c6.tpF4', f4.tp, 0.8); pin('c6.f08', v08.f * 1000, 0.01); pin('c6.f06', v06.f * 1000, 0.01);
  near('delay per stage does not depend on N', r5.tp / r21.tp, 1, 0.01);
  near('power does not depend on N (twice the stages, half the frequency)', r5.P / r21.P, 1, 0.01);
  near('model: simulated power ≈ N·C·V²·f (energy conservation)', m11.Psim / m11.Pcv2f, 1, 0.02);
  ok('delay grows with fan-out, roughly with the load', f2.tp > r11.tp && f4.tp > f2.tp && Math.abs(f4.tp / r11.tp - (P.CPAR + 4 * P.CIN) / (P.CPAR + P.CIN)) < 0.5);
  pin('c6.c1', P.CPAR + P.CIN); pin('c6.c4', P.CPAR + 4 * P.CIN); pin('c6.cin', P.CIN); pin('c6.cpar', P.CPAR);
  pin('c6.isat', KN / 2 * Math.pow(P.VDD - P.VTN, 2)); pin('c6.tp0', (P.CPAR + P.CIN) * P.VDD / 2 / (1e-3 * KN / 2 * Math.pow(P.VDD - P.VTN, 2)));
  // ch7 and ch10 numbers that come from the ring
  pin('c7.ring', r11.P * 1000, 0.5); pin('c7.sc', m11.Psim / (11 * r11.C * 1 * m11.f) - 1, 0.002);
  pin('c10.f08', 1 - v08.f / r11.f, 0.01); pin('c10.p08', 1 - v08.P / r11.P, 0.01); pin('c10.e08', 1 - 0.8 * 0.8);
  pin('c10.f12', v12.f / r11.f - 1, 0.01); pin('c10.p12', v12.P / r11.P - 1, 0.01);
}

/* ───────── ch7: charging a capacitor, closed forms ───────── */
{
  const C = P.CNODE;
  for (const R of [1, 10, 100]) { const c = M.charge({ kind: 'R', R }); near(`R = ${R}: supply = C V²`, c.Es, C, 1e-3); near(`R = ${R}: heat = ½ C V²`, c.heat, C / 2, 1e-3); near(`R = ${R}: t90 = R C ln 10`, c.t90, R * C * Math.LN10, R * C * 0.01); }
  for (const w of [1, 2, 8]) { const c = M.charge({ kind: 'pmos', w }); near(`PMOS w = ${w}: heat = ½ C V²`, c.heat, C / 2, 1e-3); }
  const half = M.charge({ kind: 'R', R: 10, VDD: 0.5 }); near('0.5 V: a quarter of the energy', half.Es / M.charge({ kind: 'R', R: 10 }).Es, 0.25, 1e-3);
  pin('c7.es', C * P.VDD ** 2); pin('c7.st', C * P.VDD ** 2 / 2); pin('c7.ht', C * P.VDD ** 2 / 2); pin('c7.c', C);
  pin('c7.exP', 1e-9 * 1 * 3e9); pin('c7.exP2', 1e-9 * 0.64 * 2e9); pin('c7.exR', 0.64 * 2 / 3, 0.005);
}

/* ───────── ch9: Landauer ───────── */
{
  const kT = 1.380649e-23 * 300 * Math.log(2), esw = (P.CPAR + P.CIN) * P.VDD ** 2 / 2;
  const mant = s => num(String(s).split(' × ')[0]), expo = s => Number(String(s).split('10')[1].replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]/g, c => ({ '⁻': '-' }[c] || '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c))));
  const sciOk = (k, x) => near('binding ' + k, mant(B[k]) * Math.pow(10, expo(B[k])), x, 0.051 * Math.pow(10, Math.floor(Math.log10(x))));
  sciOk('c9.land', kT); pin('c9.esw', esw); sciOk('c9.eswJ', esw * 1e-15); sciOk('c9.ratio', esw * 1e-15 / kT);
}

/* ───────── every binding is pinned above ───────── */
{
  const src = fs.readFileSync(__filename, 'utf8');
  const unpinned = Object.keys(B).filter(k => !src.includes(`'${k}'`) && k !== 'c2.T');
  ok('every binding is derived in this file', !unpinned.length, unpinned.join(', '));
  ok('c2.T is the simulated span', B['c2.T'] === String(200));
}

/* ───────── copy and registry ───────── */
{
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort();
  ok('copy parity', JSON.stringify(kz) === JSON.stringify(ke), kz.filter(k => !(k in E)).concat(ke.filter(k => !(k in Z))).slice(0, 5).join());
  const cjk = /[　-〿㐀-鿿＀-￯]/;
  ok('no CJK in English', !Object.entries(E).some(([k, v]) => cjk.test(v)), Object.entries(E).filter(([k, v]) => cjk.test(v)).map(([k]) => k).slice(0, 5).join());
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  const lit = [...app.matchAll(/\bt\('([^'+]+)'[,)]/g)].map(m => m[1]);
  const miss = lit.filter(k => !(k in Z)); ok('literal keys used by app.js exist', !miss.length, miss.join());
  const dyn = ['ch2.opt.n', 'ch2.opt.p', 'ch2.opt.up', 'ch2.opt.down', ...['X', 'Z', 'H', 'L'].map(v => 'ch5.val.' + v), ...['0', '1', 'X', 'Z', 'H', 'L'].map(v => 'ch5.now.' + v)];
  for (const k of dyn) ok('dynamic key ' + k, k in Z && k in E);
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  const concepts = Array.isArray(SR.concepts) ? SR.concepts : Object.values(SR.concepts);
  const owned = new Set(); for (const c of concepts) { if (c.page === REG.slug) continue; for (const l of ['zh', 'en']) { (c.aliases && c.aliases[l] || []).forEach(a => owned.add(a.toLowerCase())); if (c.title) owned.add(c.title[l].toLowerCase()); } }
  const atlas = fs.readFileSync(path.join(ROOT, 'atlas', 'data.js'), 'utf8');
  ok('at most 6 concepts + frontier', REG.concepts.length <= 7);
  for (const c of REG.concepts) {
    const atlasCtx = { window: {} }; vm.runInNewContext(atlas, atlasCtx);
    const own = nd => String(nd.source).startsWith('../' + path.relative(ROOT, DIR) + '/');
    ok('atlas id not held by another page: ' + c.id, atlasCtx.window.ATLAS.nodes.filter(nd => nd.id === c.id).every(own));
    for (const l of ['zh', 'en']) for (const a of c.aliases[l].concat(c.title[l])) ok(`alias free: ${a}`, !owned.has(a.toLowerCase()));
    ok('anchor exists: ' + c.anchor, (c.anchor.slice(1) + '.title') in Z || Object.keys(Z).some(k => k.startsWith(c.anchor.slice(1) + '.')));
  }
  const banned = ['晶体管', 'mosfet', '逻辑门', '与非门', '门延迟', '动态功耗', 'dynamic power', 'transistor', 'logic gate', 'nand gate', 'gate delay'];
  for (const c of REG.concepts) for (const l of ['zh', 'en']) for (const a of c.aliases[l]) ok('alias not on the spec\'s "Not" list: ' + a, !banned.includes(a.toLowerCase()));
  ok('registry title = hero', REG.title.zh === Z['hero.title'] && REG.title.en === E['hero.title']);
}

console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
