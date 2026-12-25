'use strict';
/* node signal/control/inverted-pendulum/tests/core.cjs
 *
 * Every number this lesson prints in prose or in a table is recomputed here, from the two modules the page
 * itself uses: sim-core.js (the engine of all the interactive labs) and analysis.js (the linear analysis
 * that also tracks the cart's position, kept from the retired parallel edition). A claim that cannot be
 * reproduced here does not belong on the page.
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const dir = path.resolve(__dirname, '..');
const S = require(path.join(dir, 'sim-core.js'));
const A = require(path.join(dir, 'analysis.js'));

const G = 9.8, L = 0.5, D2R = Math.PI / 180;
const near = (a, b, tol, what) => assert.ok(Math.abs(a - b) <= tol, `${what}: ${a} vs ${b} (tolerance ${tol})`);
let checks = 0;
const ok = (cond, what) => { assert.ok(cond, what); checks++; };

/* ── the two modules are the same physics ── */
{
  // P only, Kp = 20 (> g): both keep the amplitude, because neither has friction or damping.
  const sim = new S.BalanceSim({ L, Kp: 20, Ki: 0, Kd: 0, aMax: 1e9, theta0: 3 * D2R });
  const th = [];
  for (let i = 0; i < 4 * 480; i++) { sim.substep(); th.push(sim.theta); }
  const peak = Math.max(...th.map(Math.abs)) / D2R;
  const old = A.simulate({ Kp: 20, Kd: 0 }, { L, th0: 3 * D2R, T: 4 });
  near(peak, 3, 0.05, 'sim-core keeps the P-only amplitude');
  near(Math.max(...old.th.map(Math.abs)) / D2R, 3, 0.05, 'analysis.js keeps the P-only amplitude');
  near(A.swingPeriod(old), 2 * Math.PI / Math.sqrt((20 - G) / L), 0.01, 'measured period matches 2π/ωn');
  checks += 3;
}

/* ── step 1: τ = √(L/g), the doublings and the table ── */
{
  const tau = l => Math.sqrt(l / G);
  near(tau(L), 0.226, 0.001, 'τ at L = 0.5 m');
  near(tau(L) * Math.LN2, 0.157, 0.001, 'later doublings take τ·ln2');
  near(tau(L) * Math.acosh(2), 0.297, 0.002, 'the first doubling from rest takes τ·arccosh2');
  near(tau(2) / tau(0.5), 2, 1e-9, 'four times the length doubles every time (√L law)');
  checks += 4;
  // the table: time from 3° to 60° with the control off, and the first doublings, from the page's simulator
  const fall = l => {
    const sim = new S.BalanceSim({ L: l, Kp: 0, Ki: 0, Kd: 0, aMax: 0, theta0: 3 * D2R });
    let t = 0;
    while (Math.abs(sim.theta) < 60 * D2R && t < 20) { sim.substep(); t += 1 / 480; }
    return t;
  };
  for (const [l, want] of [[0.3, 0.65], [0.5, 0.84], [1.0, 1.19], [2.0, 1.68]]) { near(fall(l), want, 0.02, `3°→60° at L = ${l}`); checks++; }
  const doubling = (from, to) => {
    const sim = new S.BalanceSim({ L, Kp: 0, Ki: 0, Kd: 0, aMax: 0, theta0: 3 * D2R });
    let t = 0, t0 = null;
    while (t < 20) { sim.substep(); t += 1 / 480; const a = Math.abs(sim.theta) / D2R; if (t0 === null && a >= from) t0 = t; if (a >= to) return t - t0; }
    return null;
  };
  near(doubling(3, 6), 0.30, 0.01, 'first doubling 3°→6° from rest');
  near(doubling(6, 12), 0.17, 0.01, 'second doubling 6°→12°');
  near(doubling(12, 24), 0.16, 0.01, 'third doubling 12°→24°');
  checks += 3;
}

/* ── step 4: poles, damping ratio and the settling table ── */
{
  const Kp = 25, wn = Math.sqrt((Kp - G) / L), th0 = 5 * D2R;
  near(wn, 5.514, 0.002, 'ωn at Kp = 25');
  near(2 * Math.PI / wn, 1.140, 0.002, 'undamped period at Kp = 25');
  checks += 2;
  const poles = Kd => {
    const disc = Kd * Kd - 4 * L * (Kp - G);
    return disc >= 0
      ? { re: [(-Kd - Math.sqrt(disc)) / (2 * L), (-Kd + Math.sqrt(disc)) / (2 * L)], im: 0 }
      : { re: [-Kd / (2 * L), -Kd / (2 * L)], im: Math.sqrt(-disc) / (2 * L) };
  };
  const settle = Kd => {
    const sim = new S.BalanceSim({ L, Kp, Ki: 0, Kd, aMax: 25, theta0: th0 });
    let t = 0, last = 0;
    while (t < 8) { sim.substep(); t += 1 / 480; if (Math.abs(sim.theta) > 0.02 * th0) last = t; }
    return sim.fallen ? null : (last >= 7.99 ? Infinity : last);
  };
  const rows = [[0, 0.00, Infinity], [1, 0.18, 3.59], [2, 0.36, 1.89], [3.5, 0.63, 1.03], [5, 0.91, 0.93], [7, 1.27, 1.61], [10, 1.81, 2.46], [12, 2.18, 3.00]];
  for (const [Kd, zeta, ts] of rows) {
    near(Kd / (2 * L * wn), zeta, 0.005, `ζ at Kd = ${Kd}`);
    const s = settle(Kd);
    if (ts === Infinity) ok(s === Infinity, 'Kd = 0 never settles within 8 s');
    else near(s, ts, 0.03, `settling time at Kd = ${Kd}`);
    checks += 2;
  }
  // the poles printed in the table
  for (const [Kd, re, im] of [[1, -1.00, 5.42], [2, -2.00, 5.14], [3.5, -3.50, 4.26], [5, -5.00, 2.32]]) {
    const p = poles(Kd);
    near(p.re[0], re, 0.01, `pole real part at Kd = ${Kd}`);
    near(p.im, im, 0.01, `pole imaginary part at Kd = ${Kd}`);
    checks += 2;
  }
  for (const [Kd, a, b] of [[7, -11.31, -2.69], [10, -18.34, -1.66], [12, -22.66, -1.34]]) {
    const p = poles(Kd);
    near(p.re[0], a, 0.01, `left real pole at Kd = ${Kd}`);
    near(p.re[1], b, 0.01, `right real pole at Kd = ${Kd}`);
    checks += 2;
  }
  // the claim in the text: settling is fastest between ζ ≈ 0.6 and 1
  ok(settle(3.5) < settle(1) && settle(5) < settle(7) && settle(5) < settle(12), 'ζ between 0.6 and 1 settles fastest');
}

/* ── step 6: the hard bound on a catchable shove ── */
{
  const tau = Math.sqrt(L / G);
  const recovers = (om0, aMax) => {
    const sim = new S.BalanceSim({ L, Kp: 30, Ki: 6, Kd: 6, aMax, theta0: 0, omega0: om0 });
    let t = 0, last = 0;
    while (t < 8 && !sim.fallen) { sim.substep(); t += 1 / 480; if (Math.abs(sim.theta) > 2 * D2R) last = t; }
    return !sim.fallen && last < 7;
  };
  const measured = aMax => {
    let lo = 0, hi = 1.3 * aMax / (G * tau);
    for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (recovers(m, aMax)) lo = m; else hi = m; }
    return lo / D2R;
  };
  for (const [aMax, lin, meas, share] of [[4, 104, 100, 97], [8, 207, 190, 92], [15, 388, 319, 82], [25, 647, 459, 71]]) {
    near(aMax / (G * tau) / D2R, lin, 1, `linear bound at a_max = ${aMax}`);
    const m = measured(aMax);
    near(m, meas, 3, `measured boundary at a_max = ${aMax}`);
    near(100 * m / (aMax / (G * tau) / D2R), share, 2, `share of the bound at a_max = ${aMax}`);
    checks += 3;
  }
  // the bound is a ceiling: the controller never beats it
  for (const aMax of [4, 8, 15, 25]) { ok(measured(aMax) <= aMax / (G * tau) / D2R + 1, `a_max = ${aMax}: the measured boundary stays under the linear bound`); }
}

/* ── step 7: pole placement and the step the wrong way ── */
{
  for (const [p, Kp, Kd, Kx, Kv, wrong, tilt] of [[2, 22.2, 4.8, 0.8, 1.6, 0.7, 1.5], [3, 38.9, 8.8, 4.1, 5.5, 2.0, 3.4], [4, 64.3, 14.5, 13.1, 13.1, 4.1, 6.1], [6, 150.9, 34.0, 66.1, 44.1, 10.4, 13.7]]) {
    const g = A.placeGains(p, L);
    near(g.Kp, Kp, 0.1, `placed Kp at p = ${p}`);
    near(g.Kd, Kd, 0.1, `placed Kd at p = ${p}`);
    near(g.Kx, Kx, 0.1, `placed Kx at p = ${p}`);
    near(g.Kv, Kv, 0.1, `placed Kv at p = ${p}`);
    checks += 4;
    // all four poles really sit at −p: the characteristic polynomial must equal (s + p)⁴
    const want = [1, 4 * p, 6 * p * p, 4 * p * p * p, p * p * p * p];
    A.charPoly(g, L).forEach((c, i) => { near(c, want[i], 1e-6 * Math.max(1, Math.abs(want[i])), `(s+p)^4 coefficient ${i} at p = ${p}`); checks++; });
    const run = A.simulate(g, { L, x0: 0.5, th0: 0, T: 8 });
    let away = 0, th = 0;
    for (let i = 0; i < run.x.length; i++) { away = Math.max(away, run.x[i] - 0.5); th = Math.max(th, Math.abs(run.th[i])); }
    near(away * 100, wrong, 0.15, `the cart first goes the wrong way at p = ${p}`);
    near(th / D2R, tilt, 0.15, `largest tilt at p = ${p}`);
    ok(Math.abs(run.x[run.x.length - 1]) < 0.005, `the cart is home again at p = ${p}`);
    ok(away > 0, `the step away from home is real at p = ${p}`);
    checks += 2;
  }
  // a pendulum-only controller leaves the cart rolling
  const pd = A.PD4;
  const run = A.simulate(pd, { L, th0: 5 * D2R, T: 8 });
  near(run.x[run.x.length - 1], 2.18, 0.03, 'PD only: how far the cart has gone by 8 s');
  near(run.vEnd, 0.27, 0.02, 'PD only: the cart is still rolling at 8 s');
  near(A.settleTime(run, 5 * D2R), 1.35, 0.02, 'PD only: the rod is upright in 1.35 s');
  near(pd.Kp, 19.6, 0.05, 'the gains quoted in the text (Kp = 2g)');
  near(pd.Kd, 3.10, 0.02, 'the gains quoted in the text (Kd for ζ = 0.7)');
  checks += 5;
}

/* ── the page prints exactly these numbers ── */
{
  const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  const i18n = fs.readFileSync(path.join(dir, 'i18n.js'), 'utf8');
  for (const s of ['0.175 s', '0.226 s', '0.319 s', '0.452 s', '0.65 s', '0.84 s', '1.19 s', '1.68 s',
    '5.51i', '5.42i', '5.14i', '4.26i', '2.32i', '−11.31, −2.69', '−18.34, −1.66', '−22.66, −1.34',
    '104 °/s', '207 °/s', '388 °/s', '647 °/s', '100 °/s', '190 °/s', '319 °/s', '459 °/s',
    '22.2 / 4.8', '38.9 / 8.8', '64.3 / 14.5', '150.9 / 34.0', '0.7 cm', '2.0 cm', '4.1 cm', '10.4 cm']) {
    ok(html.includes(s), `the page prints ${s}`);
  }
  for (const s of ['2.18', '0.27 m/s', '1.35']) { ok(i18n.includes(s) || html.includes(s), `the page prints ${s}`); }
  // both languages define every key of the new sections
  for (const k of ['s1tt', 's1te', 's1tn', 'tbL', 'tbTau', 'tbDbl1', 'tbDbl', 'tbFall', 's4pt', 's4pe', 's4pn',
    'pbZeta', 'pbPoles', 'pbSettle', 'pbNever', 's6bt', 's6be', 's6bn', 'sbA', 'sbLin', 'sbMeas', 'sbShare',
    's7t', 's7k', 's7e', 's7f', 's7n', 's7src', 'xbP', 'xbWrong', 'xbTilt', 'nav7',
    'plTitle', 'plUnstable', 'plReal', 'plImag', 'plCircle', 'plCap', 'xpTitle', 'xpTime', 'xpX', 'xpWrong', 'xpCap']) {
    ok((i18n.match(new RegExp('\\b' + k + ':', 'g')) || []).length === 2, `${k} is defined in zh and en`);
  }
}

/* ── every cell of every table, recomputed: a single changed digit has to fail ── */
{
  const cells = f => [...fs.readFileSync(path.join(dir, 'figures/' + f), 'utf8').matchAll(/<tr>(.*?)<\/tr>/gs)]
    .map(r => [...r[1].matchAll(/<t[dh][^>]*>(.*?)<\/t[dh]>/gs)].map(c => c[1].replace(/<[^>]*>/g, '').trim()))
    .filter(r => r.length && /\d/.test(r[0]));
  const row = (t, i) => { const r = cells(t)[i]; ok(!!r, `${t} has a row ${i}`); return r || []; };
  const same = (got, want, what) => ok(got === want, `${what}: the page says "${got}", the model says "${want}"`);

  // step 1, the rod lengths: τ, the first doubling (3°→6°), the later doublings and 3°→60°
  const tau = l => Math.sqrt(l / G);
  const roll = (l, from, to) => {
    const sim = new S.BalanceSim({ L: l, Kp: 0, Ki: 0, Kd: 0, aMax: 0, theta0: 3 * D2R });
    let t = 0, t0 = from === 3 ? 0 : null;
    while (t < 20) { sim.substep(); t += 1 / 480; const a = Math.abs(sim.theta) / D2R; if (t0 === null && a >= from) t0 = t; if (a >= to) return t - t0; }
    return NaN;
  };
  [[0.3, '0.3 m'], [0.5, '0.5 m'], [1.0, '1.0 m'], [2.0, '2.0 m']].forEach(([l, label], i) => {
    const r = row('step1-3.html', i);
    same(r[0].replace(/[^\d. m]/g, '').trim(), label, `step 1 table row ${i}: the rod length`);
    same(r[1], tau(l).toFixed(3) + ' s', `step 1 table row ${i}: τ`);
    same(r[2], roll(l, 3, 6).toFixed(2) + ' s', `step 1 table row ${i}: the first doubling`);
    same(r[3], (tau(l) * Math.LN2).toFixed(2) + ' s', `step 1 table row ${i}: the later doublings`);
    same(r[4], roll(l, 3, 60).toFixed(2) + ' s', `step 1 table row ${i}: 3°→60°`);
  });

  // step 4, the damping table: ζ, both poles and the 2 % settling time of a 5° start
  const KP = 25, WN = Math.sqrt((KP - G) / L);
  [0, 1, 2, 3.5, 5, 7, 10, 12].forEach((Kd, i) => {
    const r = row('step4-2.html', i);
    const zeta = Kd / (2 * L * WN), disc = Kd * Kd - 4 * L * (KP - G);
    const fmt = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
    const poles = disc < 0 ? `${fmt(-Kd / (2 * L))} ± ${(Math.sqrt(-disc) / (2 * L)).toFixed(2)}i`
      : `${fmt((-Kd - Math.sqrt(disc)) / (2 * L))}, ${fmt((-Kd + Math.sqrt(disc)) / (2 * L))}`;
    same(r[0], String(Kd), `step 4 table row ${i}: Kd`);
    same(r[1], zeta.toFixed(2), `step 4 table row ${i}: ζ`);
    same(r[2], poles, `step 4 table row ${i}: the poles`);
    if (Kd > 0) {
      // the cells come from the page's own engine: the last moment the 5° start is outside the 2 % band
      const sim = new S.BalanceSim({ L, Kp: KP, Ki: 0, Kd, aMax: 25, theta0: 5 * D2R });
      let t = 0, last = 0;
      while (t < 15) { sim.substep(); t += 1 / 480; if (Math.abs(sim.theta) > 0.02 * 5 * D2R) last = t; }
      same(r[3], last.toFixed(2) + ' s', `step 4 table row ${i}: the settling time`);
    }
  });

  // step 6, the shove table: the linear ceiling, what the PID reaches and the share
  const caught = (om0, aMax) => {                 // the page's own engine, shoved from upright
    const sim = new S.BalanceSim({ L, Kp: 30, Ki: 6, Kd: 6, aMax });
    sim.omega = om0;
    let peak = 0;
    for (let i = 0; i < 8 * 480; i++) { sim.substep(); if (i > 6 * 480) peak = Math.max(peak, Math.abs(sim.theta)); }
    return !sim.fallen && peak < 2 * D2R;
  };
  [4, 8, 15, 25].forEach((aMax, i) => {
    const r = row('step6-4.html', i);
    const lin = A.pushBound(aMax, L) / D2R;
    let lo = 0, hi = 1000 * D2R;
    for (let k = 0; k < 24; k++) { const m = (lo + hi) / 2; if (caught(m, aMax)) lo = m; else hi = m; }
    const meas = lo / D2R;
    same(r[0], `${aMax} m/s²`, `step 6 table row ${i}: a_max`);
    same(r[1], `${Math.round(lin)} °/s`, `step 6 table row ${i}: the linear ceiling`);
    const printed = Number(r[2].replace(/[^\d.]/g, ''));
    ok(Math.abs(printed - meas) <= 0.03 * meas, `step 6 table row ${i}: the measured ceiling (${r[2]} vs ${meas.toFixed(0)} °/s)`);
    ok(Math.abs(Number(r[3].replace(/[^\d.]/g, '')) - 100 * printed / lin) <= 1, `step 6 table row ${i}: the share (${r[3]} of ${(100 * printed / lin).toFixed(0)} %)`);
  });

  // step 7, the position table: the four gains, the wrong-way excursion and the peak tilt
  [2, 3, 4, 6].forEach((p, i) => {
    const r = row('step7-1.html', i), g = A.placeGains(p, L);
    const run = A.simulate(g, { L, x0: 0.5, th0: 0, T: 6 });
    same(r[0], `${p} /s`, `step 7 table row ${i}: p`);
    same(r[1], `${g.Kp.toFixed(1)} / ${g.Kd.toFixed(1)}`, `step 7 table row ${i}: Kp / Kd`);
    same(r[2], `${g.Kx.toFixed(1)} / ${g.Kv.toFixed(1)}`, `step 7 table row ${i}: Kx / Kv`);
    const away = (Math.max(...run.x) - 0.5) * 100, tilt = Math.max(...run.th.map(Math.abs)) / D2R;
    ok(Math.abs(Number(r[3].replace(/[^\d.]/g, '')) - away) <= 0.15, `step 7 table row ${i}: the wrong-way excursion (${r[3]} vs ${away.toFixed(2)} cm)`);
    ok(Math.abs(Number(r[4].replace(/[^\d.]/g, '')) - tilt) <= 0.15, `step 7 table row ${i}: the peak tilt (${r[4]} vs ${tilt.toFixed(2)}°)`);
  });
}

/* ── the position lab of the chapter shown as step 6 ── */
{
  const fig = fs.readFileSync(path.join(dir, 'figures/step7-3.html'), 'utf8');
  const app = fs.readFileSync(path.join(dir, 'app.js'), 'utf8');
  const lay = fs.readFileSync(path.join(dir, 'layout.html'), 'utf8');
  for (const id of ['s7-canvas', 's7-loop', 's7-kick', 's7-move', 's7-p', 's7-p-val', 's7-readout']) {
    ok(fig.includes(`id="${id}"`), `the lab has ${id}`);
  }
  ok(/min="1.5"[^>]*max="6"/.test(fig), 'the p slider runs from 1.5 to 6');
  ok(lay.includes('analysis.js'), 'the page loads analysis.js, which the lab computes with');
  ok(app.includes("window.PENDULUM_ANALYSIS"), 'the lab uses the same module the tests use');
  const i18n = fs.readFileSync(path.join(dir, 'i18n.js'), 'utf8');
  for (const k of ['xlAria', 'xlLoopOff', 'xlLoopOn', 'xlKick', 'xlMove', 'xlP', 'xlTheta', 'xlX', 'xlTime',
    'xlOffKick', 'xlOffMove', 'xlOnKick', 'xlOnMove']) {
    ok((i18n.match(new RegExp('\\b' + k + ':', 'g')) || []).length === 2, `${k} is defined in zh and en`);
  }
  // the numbers the lab prints: the same model the table uses, so the two agree
  const pd = A.simulate(A.PD4, { L, th0: 5 * D2R, T: 8 });
  near(A.settleTime(pd, 5 * D2R), 1.35, 0.02, 'lab, loop off: the rod is upright in 1.35 s');
  near(pd.x[pd.x.length - 1], 2.18, 0.03, 'lab, loop off: the cart has run to 2.18 m');
  const on = A.simulate(A.placeGains(3, L), { L, x0: 0.5, th0: 0, T: 8 });
  near((Math.max(...on.x) - 0.5) * 100, 2.0, 0.15, 'lab, loop on at p = 3: 2.0 cm the wrong way, as in the table');
  near(A.maxAbs(on.th) / D2R, 3.4, 0.15, 'lab, loop on at p = 3: the rod tilts to 3.4°, as in the table');
  ok(Math.abs(on.x[on.x.length - 1]) < 0.005, 'lab, loop on at p = 3: the cart is home after 8 s');
  checks += 5;
}

/* ── the drawn curves themselves: every point of figures/step7-2.html against the model ── */
{
  const svg = fs.readFileSync(path.join(dir, 'figures/step7-2.html'), 'utf8');
  const paths = [...svg.matchAll(/ d="(M42 64L[^"]+)"/g)].map(m => m[1]);
  ok(paths.length === 4, `the x(t) figure draws four curves (found ${paths.length})`);
  // the axes of the figure: x = 42 px at t = 0 and 338 px at 4 s, y = 184 px at 0 m and 64 px at 0.5 m
  const T2X = t => 42 + t * (338 - 42) / 4, V2Y = v => 184 - v * (184 - 64) / 0.5;
  [2, 3, 4, 6].forEach((p, i) => {
    const run = A.simulate(A.placeGains(p, L), { L, x0: 0.5, th0: 0, T: 6 });
    const pts = [...paths[i].matchAll(/([\d.]+) ([\d.]+)/g)].map(m => [Number(m[1]), Number(m[2])]);
    ok(pts.length >= 30, `the p = ${p} curve has enough points (${pts.length})`);
    let worst = 0, at = null;
    for (const [px, py] of pts) {
      const t = (px - 42) * 4 / (338 - 42);
      const j = run.t.findIndex(v => v >= t);
      if (j < 0) continue;
      const d = Math.abs(py - V2Y(run.x[j]));
      if (d > worst) { worst = d; at = t; }
    }
    ok(worst <= 2.5, `the p = ${p} curve follows the model everywhere (worst ${worst.toFixed(2)} px at t = ${at === null ? '—' : at.toFixed(2)} s)`);
    ok(Math.abs(pts[0][0] - T2X(0)) < 0.5 && Math.abs(pts[0][1] - V2Y(0.5)) < 0.5, `the p = ${p} curve starts at 0.5 m`);
  });
}

/* ── the two figures: real coordinates, and the claims their captions make ── */
{
  const svg = f => fs.readFileSync(path.join(dir, 'figures/' + f), 'utf8');
  const poles = svg('step4-3.html'), xs = svg('step7-2.html');
  for (const [f, s] of [[poles, 'Kd = 0'], [poles, 'Kd = 5'], [poles, 'Kd = 12'], [poles, 'plCap'], [xs, 'p = 2'], [xs, 'p = 6'], [xs, 'xpCap'], [xs, '0.5 m']]) {
    ok(f.includes(s), `the figure contains ${s}`);
  }
  for (const f of [poles, xs]) { ok(!/<script/.test(f) && /viewBox/.test(f), 'the figure is plain SVG with a viewBox'); }
  // the caption's breakaway point: the poles become real exactly at Kd = 2√(L(Kp − g))
  near(2 * Math.sqrt(L * (25 - G)), 5.51, 0.01, 'the pair meets on the real axis at Kd = 5.51');
  near(5.51 / (2 * L * Math.sqrt((25 - G) / L)), 1, 0.005, 'that Kd is ζ = 1');
  checks += 2;
  // the x(t) figure's claims
  const runs = [2, 3, 4, 6].map(p => A.simulate(A.placeGains(p, L), { L, x0: 0.5, th0: 0, T: 6 }));
  const at = (r, t) => r.x[r.t.findIndex(v => v >= t)];
  near(at(runs[0], 4), 0.019, 0.004, 'at p = 2 the cart is still 1.9 cm out after 4 s');
  for (const i of [1, 2, 3]) { ok(Math.abs(at(runs[i], 4)) < 0.003, `at p = ${[2, 3, 4, 6][i]} the cart is home by 4 s`); }
  let wi = 0;
  for (let i = 0; i < runs[3].x.length; i++) if (runs[3].x[i] > runs[3].x[wi]) wi = i;
  near(runs[3].t[wi], 0.18, 0.02, 'the largest wrong-way excursion at p = 6 happens at 0.18 s');
  checks += 2;
  // every curve starts by going the wrong way
  for (let i = 0; i < 4; i++) { ok(Math.max(...runs[i].x) > 0.5, `the p = ${[2, 3, 4, 6][i]} curve rises above 0.5 m first`); }
}

/* ── the delay claim of step 7 ① (prose that predates this merge, pinned now) ── */
{
  const survives = ms => {
    const sim = new S.BalanceSim({ L, Kp: 30, Ki: 6, Kd: 6, aMax: 25, theta0: 5 * D2R, delayMs: ms });
    let t = 0, peak = 0;
    while (t < 10 && !sim.fallen) { sim.substep(); t += 1 / 480; if (t > 8) peak = Math.max(peak, Math.abs(sim.theta) / D2R); }
    return { fell: sim.fallen, peak };
  };
  const swing = ms => {
    const sim = new S.BalanceSim({ L, Kp: 30, Ki: 6, Kd: 6, aMax: 25, delayMs: ms });
    sim.kick(1.8);
    let peak = 0;
    for (let i = 0; i < 30 * 480; i++) { sim.substep(); if (i > 25 * 480) peak = Math.max(peak, Math.abs(sim.theta) / D2R); }
    return sim.fallen ? Infinity : peak;
  };
  ok(swing(80) < 0.1, 'a kick dies away at 80 ms');
  ok(swing(90) > 10 && swing(90) < 60, 'at 90 ms the swinging keeps itself going');
  ok(swing(120) < 60 && swing(125) === Infinity, 'it still stands at 120 ms and falls at 125 ms');
  const a = survives(0), b = survives(100), c = survives(150);
  ok(!a.fell && a.peak < 0.5, 'with no delay the swinging has died away by 8 s');
  ok(!b.fell && b.peak > a.peak, 'at 100 ms the swinging is still there');
  ok(c.fell, 'at 150 ms it falls');
}

/* ── the shove limit without the small-angle approximation: the energy formula against a full push ── */
{
  for (const [aMax, want] of [[4, 102], [8, 193], [15, 326], [25, 473]]) {
    near(Math.sqrt(2 * (Math.hypot(G, aMax) - G) / L) / D2R, want, 0.6, `full-push limit at a_max = ${aMax}`);
    const saved = w => { let th = 0; for (let i = 0; i < 1e5; i++) { w += (G * Math.sin(th) - aMax * Math.cos(th)) / L * 1e-4; th += w * 1e-4; if (w <= 0) return true; if (th > S.FALL_RAD) return false; } return true; };
    ok(saved((want - 2) * D2R) && !saved((want + 2) * D2R), `integration agrees at a_max = ${aMax}`);
    checks++;
  }
}

/* ── the worked examples in the text (2026-12-25): each quoted value is recomputed, in both languages ── */
{
  const zhT = fs.readFileSync(path.join(dir, 'content.zh.md'), 'utf8'), enT = fs.readFileSync(path.join(dir, 'content.en.md'), 'utf8');
  const passage = (src, key) => src.split('\n').find(l => l.startsWith(key + ':') || l.includes('{#' + key + ' '));
  const says = (key, v, d) => { const s = (v < 0 ? '−' : '') + Math.abs(v).toFixed(d); for (const t of [zhT, enT]) ok(passage(t, key).includes(s), key + ' quotes ' + s); };
  const tau = Math.sqrt(L / G), LK = 4 * L * (25 - G);
  says('s1tw', L / G, 4); says('s1tw', tau, 3); says('s1tx', Math.LN2 * tau, 2); says('s1tx', Math.acosh(2), 3); says('s1tx', Math.acosh(2) * tau, 2); says('s2w', 26 * 5 * D2R, 1);
  says('s3w', (G - 8) / L, 1); says('s3w', (G - 20) / L, 1); says('s3w', Math.sqrt((20 - G) / L), 2); says('s3w', 2 * Math.PI / Math.sqrt((20 - G) / L), 2); says('s3w', Math.sqrt((70 - G) / L), 2); says('s3w', 2 * Math.PI / Math.sqrt((70 - G) / L), 2);
  says('s4pw', LK, 1); says('s4pw', Math.sqrt(LK - 4), 2); says('s4pw', 2 * Math.PI / Math.sqrt(LK - 4), 2); says('s4pw', Math.log(50) / 2, 2); says('s4px', -7 - Math.sqrt(49 - LK), 2); says('s4px', -7 + Math.sqrt(49 - LK), 2); says('s4px', Math.sqrt(LK), 2); says('s4px', 2 / Math.sqrt(LK), 2);
  says('s5w', G * 3 / (30 - G), 2); says('s5fw', 30 * 2 * D2R, 2); says('s5fw', 6 * 2 * D2R * .5, 2); says('s5fw', 6 * 10 * D2R + 30 * 2 * D2R + 6 * 2 * D2R * .5, 2);
  const q = 3, kx = q ** 4 * L / G, kv = 4 * q ** 3 * L / G; says('s7g', kx, 1); says('s7g', kv, 1); says('s7g', 6 * q * q * L + G + L * kx, 1); says('s7g', 4 * q * L + L * kv, 1); says('s7u', .7 * 2 * L * Math.sqrt(G / L), 1);
  /* the four coefficients of the closed loop against (s + p)^4, at an arbitrary s */
  { const kp = 6 * q * q * L + G + L * kx, kd = 4 * q * L + L * kv, s = 1.7; near(s ** 4 + (kd - L * kv) / L * s ** 3 + (kp - G - L * kx) / L * s * s + G * kv / L * s + G * kx / L, (s + q) ** 4, 1e-9, 'pole placement'); checks++; }
  /* the quartic, built from the two equations of motion instead of copied: at a chosen s, x = 1 gives θ, and the law must return s² exactly where the polynomial is 0 */
  { const K = { kp: 21, kd: 3.3, kx: 2, kv: 1.7 }; for (const s of [.7, 1.9, 6]) { const D = L * s * s - G, th = -s * s / D, law = K.kp * th + K.kd * s * th + K.kx + K.kv * s; near((s * s - law) * D / L, s ** 4 + (K.kd - L * K.kv) / L * s ** 3 + (K.kp - G - L * K.kx) / L * s * s + G * K.kv / L * s + G * K.kx / L, 1e-9, 'closed loop from the equations of motion'); checks++; } }
  near(tau / L, 1 / (G * tau), 1e-12, 'what the motor takes off z'); checks++;
  says('s6bw', 4 / (G * tau), 2); says('s6bw', 4 / (G * tau) / D2R, 0); says('s6bw', 4 * tau, 2); says('s6bv', Math.hypot(G, 4), 3); says('s6bv', Math.sqrt(2 * (Math.hypot(G, 4) - G) / L), 2);
}

console.log(`PASS inverted-pendulum core: ${checks} checks · the fall law, the poles, the shove bound and the position loop`);
