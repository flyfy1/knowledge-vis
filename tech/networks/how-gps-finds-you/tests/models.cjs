'use strict';
// node tech/networks/how-gps-finds-you/tests/models.cjs
// Checks the models against published examples and independent calculations, then pins the numbers printed in the prose.
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '..');
const M = require(path.join(D, 'models.js')), B = require(path.join(D, 'bindings.cjs'))(M);
let n = 0; const bad = [];
const ok = (c, m) => { n++; if (!c) bad.push(m); };
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, `${m}: got ${a}, want ${b} ± ${tol}`);
const C = 299792458;

/* 1. Position solver against a published example: J. Raquet (AFIT), ICTP workshop 2012, seven satellites, ECEF metres */
{ const R = [[-9924909.896, -22418412.217, -10238600.462, 24915088.264, 24943810.919, -4.208], [19519446.654, -12864169.870, 12106498.214, 22135304.471, 22117181.292, 0.220], [9518973.908, -24465469.002, -347289.566, 22003529.125, 22013598.807, -0.248], [6420995.137, -25601178.700, -2907089.329, 22644973.532, 22660408.867, 2.103], [-8265550.815, -16497554.935, 19234406.500, 21026908.513, 20990847.857, -1.946], [-22299549.612, -6458590.524, 13615554.839, 24776961.101, 24757718.148, 0.431], [-18044425.181, -19566072.431, -289953.964, 24055233.876, 24064325.866, 3.648]];
  const x0 = [506071.529, -4882278.667, 4109624.557, 15.807], S = R.map(r => r.slice(0, 3));
  R.forEach((r, i) => near(Math.hypot(...[0, 1, 2].map(j => r[j] - x0[j])) + x0[3], r[4], 0.005, `Raquet: first calculated pseudorange ${i + 1}`));
  const X = M.solve(S, R.map(r => r[3]), x0), it1 = [506068.143, -4882283.665, 4059632.252, 63.927], fin = [506075.869, -4882274.608, 4059622.275, 13.120];
  it1.forEach((v, j) => near(X.hist[0][j], v, 0.01, `Raquet: after iteration 1, unknown ${j + 1}`));
  fin.forEach((v, j) => near(X.hist[1][j], v, 0.01, `Raquet: after iteration 2, unknown ${j + 1}`));
  X.x.concat(X.b).forEach((v, j) => near(v, fin[j], 0.01, `Raquet: final unknown ${j + 1}`));
  R.forEach((r, i) => near(-X.res[i], r[5], 0.01, `Raquet: residual ${i + 1} (calculated minus measured)`)); }

/* 2. The plane example by hand: quadratic 59b² − 1496b + 2756 = 0 from substituting x and y into the first circle */
{ const d = Math.sqrt(1496 ** 2 - 4 * 59 * 2756), r1 = (1496 - d) / 118, r2 = (1496 + d) / 118; near(d, 1260, 1e-9, 'plane: discriminant'); near(r1, 2, 1e-12, 'plane: root'); ok(r2 > 17, 'plane: the other root makes distances negative');
  const X = M.solve(M.PLANE.sats, M.PLANE.rho, [6, 6, 0]); near(X.x[0], 5, 1e-6, 'plane x'); near(X.x[1], 12, 1e-6, 'plane y'); near(X.b, 2, 1e-6, 'plane b');
  near(Math.hypot(4.7142857, 13.3333333), 14.142, 0.001, 'plane: b = 0 distance'); }

/* 3. The civilian code: first ten chips as octal, IS-GPS-200N table 3-Ia */
{ const OCT = ['1440', '1620', '1710', '1744', '1133', '1455', '1131', '1454', '1626', '1504', '1642', '1750', '1764', '1772', '1775', '1776', '1156', '1467', '1633'];
  OCT.forEach((o, i) => { const b = M.caBits(i + 1), s = String(b[0]) + parseInt(b.slice(1, 10).join(''), 2).toString(8).padStart(3, '0'); ok(s === o, `C/A code ${i + 1}: ${s}, want ${o}`); });
  for (const p of [1, 12, 24, 32]) { const c = M.code(p), v = new Set(); let one = 0; for (let d = 0; d < 1023; d++) { let q = 0; for (let i = 0; i < 1023; i++) q += c[i] * c[(i + d) % 1023]; if (d) v.add(q); else one = q; } ok(one === 1023 && [...v].every(q => [-65, -1, 63].includes(q)), `Gold code ${p}: autocorrelation takes only −65, −1, 63`); ok(M.caBits(p).reduce((a, b) => a + b, 0) === 512, `code ${p}: 512 ones`); }
  let mx = 0; const a = M.code(12), b = M.code(24); for (let d = 0; d < 1023; d++) { let q = 0; for (let i = 0; i < 1023; i++) q += a[i] * b[(i + d) % 1023]; mx = Math.max(mx, Math.abs(q)); } ok(mx <= 65, 'two different codes never exceed 65 of 1,023');
  near(M.cn0(0), -158.5 + 228.599 - 24.624 - 2, 0.01, 'carrier to noise density by hand'); near(-M.snr(0), 63.109 - 43.475, 0.02, 'signal below noise, dB');
  const r = M.correlate({ ms: 1 }), many = M.correlate({ ms: 1000 }); ok(r.found && r.best === 357, 'open sky: found in 1 ms'); near(many.peak, 1, 0.01, 'long sum: peak 1');
  near(r.sd, Math.sqrt(1 / (2 * 10 ** 4.3475 * 1e-3)), 0.002, 'noise after 1 ms: sqrt(1/(2 C/N0 T))'); const s = Array.from(r.c).filter((_, d) => Math.abs(d - 357) > 1); near(Math.sqrt(s.reduce((q, v) => q + v * v, 0) / s.length), r.sd, 0.03, 'measured spread of the off-peak values');
  near(M.correlate({ ms: 100 }).sd / M.correlate({ ms: 400 }).sd, 2, 1e-9, 'four times as long halves the noise');
  ok(!M.correlate({ ms: 20, loss: 20 }).found && M.correlate({ ms: 50, loss: 20 }).found && M.correlate({ ms: 100, loss: 20 }).found, '20 dB down: lost at 20 ms, found at 50 and 100 ms'); ok(!M.correlate({ ms: 1000, replica: 24 }).found, 'wrong satellite: never found'); }

/* 4. Geometry: closed forms, and the GPS standard's own availability figure */
{ // one satellite overhead and three evenly spaced at elevation e: HDOP² = 4/(3cos²e), VDOP² = (4/3)/(1−sin e)²
  const e = 20 * Math.PI / 180, q = M.dop([[0, 90], [0, 20], [120, 20], [240, 20]]); near(q.h, Math.sqrt(4 / (3 * Math.cos(e) ** 2)), 1e-9, 'HDOP closed form'); near(q.v, Math.sqrt(4 / 3) / (1 - Math.sin(e)), 1e-9, 'VDOP closed form');
  const S = M.SKIES.open, d = M.dop(S), F = M.fixes(S, 2, 6000), sd = i => Math.sqrt(F.reduce((s, p) => s + p[i] ** 2, 0) / F.length); near(Math.hypot(sd(0), sd(1)), 2 * d.h, 0.08, 'scatter agrees with HDOP'); near(sd(2), 2 * d.v, 0.15, 'scatter agrees with VDOP');
  const E = M.ellipse(d.Q, 1), c = Math.cos(E.th), s = Math.sin(E.th); const inside = F.filter(p => { const u = (p[0] * c + p[1] * s) / (2 * E.a), v = (-p[0] * s + p[1] * c) / (2 * E.b); return u * u + v * v < M.K95 ** 2; }).length / F.length; near(inside, 0.95, 0.012, 'the ellipse holds 95%');
  let w = 0, good = 0; for (let t = 0; t < 86164; t += 1800) for (let la = -85; la <= 85; la += 10) for (let lo = 0; lo < 360; lo += 20) { const g = M.dop(M.sky(la, lo, t, 5).map(v => [v.az, v.el])), k = Math.cos(la * Math.PI / 180); w += k; if (g && g.p <= 6) good += k; } ok(good / w >= 0.98, `SPS table 3.7-1: PDOP ≤ 6 at least 98% of the time, got ${good / w}`);
  const T = 2 * Math.PI * Math.sqrt(M.A_GPS ** 3 / M.GM); near(T, 86164.09 / 2, 12, 'orbit is half a sidereal day'); }

/* 5. Error budget */
{ near(M.TEC1, 40.3e16 / 1575.42e6 ** 2, 1e-12, 'metres per TECU'); near(M.TEC1 * 0.1 * 100, 1.6, 0.05, 'Navipedia: 0.1 TECU is about 1.6 cm');
  const dly = f => 40.3e16 * 25 / f ** 2, combo = M.IF.a * dly(M.L1) - M.IF.b * dly(M.L5); near(combo, 0, 1e-9, 'two frequencies cancel the ionosphere'); near(M.IF.a - M.IF.b, 1, 1e-12, 'and keep the distance'); near((M.L1 / M.L5) ** 2, 1.79, 0.005, 'figure 5: 1.8 parts');
  const g = M.gauss(M.rng(9)), r = []; for (let i = 0; i < 40000; i++) r.push(Math.hypot(g(), g()) / Math.SQRT2); r.sort((a, b) => a - b); for (const p of [0.5, 0.68, 0.95]) near(M.KP(p), r[Math.floor(p * r.length)], 0.02, `percentile ${p} by drawing points`);
  near(M.slant(90), 1, 1e-12, 'slant overhead'); const x = M.budget(); near(x.sig, Math.sqrt((2 / 1.96) ** 2 + 0.09 + x.iono ** 2 + 2.25), 1e-12, 'errors add in squares'); ok(M.budget({ rx: 'dual' }).r95 > x.r95 && M.budget({ rx: 'dual', tec: 80 }).r95 < M.budget({ tec: 80 }).r95, 'dual frequency loses on a quiet day and wins on a stormy one');
  const F = M.dualFlip(), gap = o => M.budget(Object.assign({ rx: 'dual' }, o)).r95 - M.budget(o).r95; near(gap({ noise: F.noise }), 0, 1e-9, 'break-even noise at 25 TECU'); near(gap({ tec: F.tec }), 0, 1e-9, 'break-even electron count at 1.5 m'); ok(gap({ noise: 0.5 }) < 0 && gap({ noise: 3 }) > 0, 'low noise: two frequencies win even at 25 TECU; high noise: they lose');
  let tn = 0, tl = 5; for (let i = 0; i < 60; i++) { const m = (tn + tl) / 2; if (gap({ noise: m }) < 0) tn = m; else tl = m; } near(tn, F.noise, 1e-6, 'break-even noise by bisection'); }

/* 6. The street: rebuild paths from explicit points with satellites 20,000 km away, and solve with the nonlinear solver */
{ for (const o of [{}, { p: 5 }, { p: 9 }, { p: 14 }, { H: 60 }, { W: 40, H: 40, p: 30 }]) { const P = Object.assign({ W: 24, H: 25, p: 19 }, o), F = 2e7, s3 = [], rho = [], me = [P.p, 0, 0], a = M.street(o);
    a.R.forEach(r => { const e = r.el * Math.PI / 180, s = [P.p + r.side * F * Math.cos(e), 0, F * Math.sin(e)], hAt = x => (x - P.p) / (s[0] - P.p) * s[2];
      const wall = r.side > 0 ? P.W : 0, other = r.side > 0 ? 0 : P.W; let kind = hAt(wall) >= P.H ? 'direct' : 'blocked', len = Math.hypot(...s.map((v, j) => v - me[j]));
      if (kind === 'blocked') { const im = [2 * other - P.p, 0, 0], z = x => (x - im[0]) / (s[0] - im[0]) * s[2]; if (z(other) <= P.H && z(wall) >= P.H) { kind = 'echo'; len = Math.hypot(...s.map((v, j) => v - im[j])); } } // mirror image of the receiver in the far wall
      ok(kind === r.kind, `street ${JSON.stringify(o)} ${r.side * r.el}: ${r.kind}, geometry says ${kind}`); if (kind !== 'blocked') { s3.push(s); rho.push(len); } });
    M.ALONG.forEach(([q, el]) => { const e = el * Math.PI / 180, s = [P.p, q * F * Math.cos(e), F * Math.sin(e)]; s3.push(s); rho.push(Math.hypot(...s.map((v, j) => v - me[j]))); });
    const X = M.solve(s3, rho, [P.p, 0, 0, 0]); near(X.x[0] - P.p, a.across, 0.02, `street ${JSON.stringify(o)} across`); near(X.x[1], a.along, 0.02, 'along'); near(X.x[2], a.up, 0.02, 'up'); }
  near(M.street({ H: 0 }).across, 0, 1e-9, 'no walls, no error'); near(M.street({ clean: true }).across, 0, 1e-9, 'no echoes, no bias'); }

/* 7. Relativity, from constants, against IS-GPS-200N and Ashby */
{ near(M.REL.net, 4.4647e-10, 2e-14, 'rate offset, performance-standard orbit: four figures'); near(M.W0C2 - 1.5 * M.GM / (C * C * 26561.75e3), 4.4647e-10, 5e-15, 'rate offset, orbit of 26,561.75 km: all published digits'); near(10.23e6 * (1 - M.REL.net), 10229999.9954326, 1e-6, 'factory frequency 10.2299999954326 MHz');
  near(M.REL.grav - M.REL.speed + M.REL.spin, M.REL.net, 2e-15, 'the three parts add up'); near(M.usDay(M.REL.net), 38.574, 0.01, 'µs per day'); near(M.usDay(M.REL.grav - M.REL.speed), 38.47, 0.01, 'without the ground clock’s motion: 38.5');
  near(M.eccTerm(1, Math.PI / 2), -4.442807633e-10 * Math.sqrt(M.A_GPS), 2e-9 * 1e-3, 'oval-orbit constant F'); ok(Math.abs(M.eccTerm(0.02, Math.PI / 2)) * C < 25, 'IS-GPS-200: under 25 m');
  near(442.5e-12 * 86400e9, 38232, 1, 'NTS-2 in ns a day'); near((442.5 - 446.47) / 442.5, -0.009, 0.001, 'NTS-2 about 1% from the prediction');
  // independent second look: solve the same skies with a plain linear step about the true place
  const S = M.sky(30, 120, 0, 10), H = S.map(s => M.row([s.az, s.el])); ok(S.length === 7, 'seven satellites'); const y = S.map((_, k) => (k === 0 ? -M.REL.net * 86400 * C : 0)), L = M.lsq(H, y); near(Math.hypot(L.x[0], L.x[1], L.x[2]), M.relFix({ mode: 'one' }).err, 30, 'one satellite off: linear step agrees');
  const same = M.lsq(H, S.map(() => -11564)); near(Math.hypot(...same.x.slice(0, 3)), 0, 1e-6, 'a common shift goes entirely into the clock'); near(same.x[3], -11564, 1e-6, 'clock takes it all');
  const a = M.relFix({ days: 1 }), b = M.relFix({ days: 30 }); near(b.err / a.err, 30, 0.1, 'the remainder grows with the days'); ok(a.err < 0.15 && a.err > 0.005, 'and stays centimetres after a day');
  // the remainder when all clocks drift together: each orbit is looked up a moment late, so the range is off by (range rate × drift); solve that alone
  { const d = M.REL.net * 86400, me = M.place(30, 120), r = (i, t) => Math.hypot(...M.satPos(i, t).map((v, j) => v - me[j])), Q = M.lsq(H, S.map(s => -(r(s.i, 1) - r(s.i, -1)) / 2 * d)); near(Math.hypot(...Q.x.slice(0, 3)), a.err, 0.002, 'range rates times 38.6 µs give the few centimetres'); }
  // other places and times: solve the same linear problem over the globe
  { const d = M.REL.net * 86400, R = M.rng(12), E = []; for (let k = 0; k < 600; k++) { const la = Math.asin(2 * R() - 1) * 180 / Math.PI, lo = R() * 360, t = R() * 86164, V = M.sky(la, lo, t, 10), G = V.length > 4 && M.dop(V.map(s => [s.az, s.el])); if (!G || G.p > 6) continue; const me = M.place(la, lo), r = (i, u) => Math.hypot(...M.satPos(i, u).map((v, j) => v - me[j])), Q = M.lsq(V.map(s => M.row([s.az, s.el])), V.map(s => -(r(s.i, t + 1) - r(s.i, t - 1)) / 2 * d)); E.push(Math.hypot(...Q.x.slice(0, 3)) * 100); } E.sort((p, q) => p - q); const part = E.filter(v => v >= 1 && v <= 5).length / E.length; ok(E.length > 400 && part > 0.8, `after a day the position error is mostly 1 to 5 cm: ${part}`); ok(E[E.length - 1] < 20, 'and never more than centimetres'); }
  { const e1 = S.map((_, k) => { const L = M.lsq(H, S.map((_, j) => (j === k ? -M.REL.net * 86400 * C : 0))); return Math.hypot(...L.x.slice(0, 3)) / 1000; }); near(Math.min(...e1), 4.1, 0.1, 'one satellite off: smallest, km'); near(Math.max(...e1), 10.5, 0.1, 'one satellite off: largest, km'); }
  near(2 ** 21 * 2 ** -31 / 38.574e-6, 25.3, 0.05, 'the 22-bit clock-offset field is full after 25 days');
  near(2 ** 15 * 2 ** -43 / 4.4647e-10, 8.34, 0.01, 'the 16-bit clock-rate field holds the drift eight times over');
  let lo = M.AE + 1e5, hi = 2e7; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (M.relAt(m).net < 0) lo = m; else hi = m; } near(lo, 1.5 * M.AE, 10, 'gravity and speed cancel at 1.5 Earth radii'); }

/* 8. The tunnel filter */
{ const r = M.tunnel({ bias: 0, seed: 11 }), T = r.secs; ok(r.worst[0] < 25, 'no bias: small drift');
  const b1 = M.tunnel({ bias: 0.02 }), b2 = M.tunnel({ bias: 0.04 }), b0 = M.tunnel({ bias: 0 }); near((b2.last.ex - b0.last.ex) / (b1.last.ex - b0.last.ex), 2, 1e-6, 'bias enters linearly'); const g = b1.last.ex - b0.last.ex; ok(g > 0.5 * 0.02 * T * T && g < 0.5 * 0.02 * (T + 25) ** 2, `growth lies between ½bt² from the portal and a little earlier: ${g}`);
  const off = M.tunnel({ imu: false }); ok(off.worst[0] > 200 && b1.worst[0] < 60, 'motion sensors catch the traffic'); near(9 * 9 + 9 * 20, 261, 0, 'hand: metres lost to the traffic'); near(off.worst[0], 261, 40, 'the blind error is that distance'); ok(M.tunnel({ map: true }).worst[1] < 1 && Math.abs(M.tunnel({ map: true }).worst[0] - b1.worst[0]) < 1e-9, 'the map fixes sideways only');
  near(b1.tr[b1.tr.length - 1].X - b1.t0 * 15 > 600 ? 1 : 0, 1, 0, 'the car leaves the tunnel'); }

/* 9. The numbers printed in the prose */
const want = { 'ch1.alt': '20,200', 'ch1.ms0': '67', 'ch1.ms1': '86', 'ch1.v': '3.9', 'ch2.us': '6.7', 'ch3.w': '92', 'ch3.chip': '293', 'ch3.db': '20', 'ch4.h0': '1.1', 'ch4.h1': '10', 'ch4.h2': '8.4', 'ch5.r50': '2.9', 'ch5.r95': '6.0', 'ch5.d95': '7.0', 'ch5.s95': '17', 'ch5.flip': '1.2', 'ch5.flipT': '30', 'ch5.q95d': '2.9', 'ch5.q95m': '5.5', 'ch5.st95': '50', 'ch6.x': '21', 'ch6.extra': '25', 'ch7.g': '45.7', 'ch7.v': '7.2', 'ch7.net': '38.6', 'ch7.km': '11.6', 'ch7.err': '3', 'ch7.one': '8.6', 'ch7.hr': '360', 'ch7.ecc': '20', 'ch7.times': '1,300', 'ch7.lo': '4', 'ch7.hi': '10', 'ch7.move': '12', 'ch7.fill': '25', 'ch7.room': '8', 'ch8.a0': '282', 'ch8.a1': '44', 'ch8.a3': '19', 'ch10.wl': '19', 'ch10.gal': '23,200' };
for (const k of Object.keys(want)) ok(B[k] === want[k], `prose ${k}: ${B[k]}, want ${want[k]}`);

/* 10. The page never asks where the reader is, and page.json carries no status */
{ const app = fs.readFileSync(path.join(D, 'app.js'), 'utf8'); ok(!/geolocation|fetch\(|XMLHttpRequest|sendBeacon/.test(app), 'app.js neither locates the reader nor sends anything'); ok(!('status' in JSON.parse(fs.readFileSync(path.join(D, 'page.json'), 'utf8'))), 'page.json: no status before registration'); }

if (bad.length) { console.error(bad.map(b => 'FAIL ' + b).join('\n')); console.log(`${n - bad.length}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
