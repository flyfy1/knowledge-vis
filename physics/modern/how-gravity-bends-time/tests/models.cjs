'use strict';
// node physics/modern/how-gravity-bends-time/tests/models.cjs
// Checks the models against published values and independent calculations, then pins the numbers printed in the prose.
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '..');
const M = require(path.join(D, 'models.js')), B = require(path.join(D, 'bindings.cjs'))(M);
let n = 0; const bad = [];
const ok = (c, m) => { n++; if (!c) bad.push(m); };
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, `${m}: got ${a}, want ${b} ± ${tol}`);
const C = 299792458, C2 = C * C, GMS = 1.32712440018e20, GME = 3.986004418e14, AS = Math.PI / 648000;

/* 1. The room: step the outside view of the rocket and compare with the formula */
for (const v of [5, 800, C]) { const X = M.lift({ v }), N = 20000, dt = 3 / v / N; let y = 0, u = 0; for (let i = 0; i < N; i++) { y += u * dt + 4.9 * dt * dt; u += 9.8 * dt; } near(X.drop / y, 1, 1e-9, `room, v = ${v}`); near(X.sink / u, 1, 1e-9, 'floor speed'); }

/* 2. Clocks: published figures */
{ near(M.weak(0.33) * 79 * M.YEAR * 1e9, 90, 1.5, 'NIST 2010: 33 cm is about 90 ns in 79 years');
  near(M.weak(0.01) * 1e19, 10.9, 0.03, 'Zheng 2023: 10.9e-19 per cm'); near(M.weak(0.001) * 1e19, 1.09, 0.01, '1 mm');
  near(M.still(1e13), 6.95e-10, 0.02e-10, 'far away'); near(M.still(1) / M.weak(1), 1, 5e-4, 'weak formula at 1 m'); near(M.still(4000) / M.weak(4000), 1, 1.5e-3, 'and at 4,000 m');
  // exact ratio in extended form: integrate dφ/c² = GM/(r²c²(1−rs/r)) from the surface up
  const rs = 2 * GME / C2; for (const h of [1000, 420e3, 2e7]) { const N = 20000; let s = 0; for (let i = 0; i < N; i++) { const r = M.AE + (i + 0.5) / N * h; s += GME / (r * r * C2 * (1 - rs / r)) * h / N; } near(Math.expm1(s) / M.still(h), 1, 1e-6, `resting clock at ${h} m by integration`); }
  const g = M.orbit(26559.8e3 - M.AE), d = v => v * 86400e6; near(d(g.net), 38.57, 0.02, 'GPS net, as on how-gps-finds-you'); near(d(g.height), 45.7, 0.05, 'GPS height'); near(d(g.speed), 7.2, 0.05, 'GPS speed'); near(d(M.still(g.r - M.AE) - M.speedLoss(g.v)), 38.44, 0.01, 'the lab, without the Earth’s turning and flattening');
  near(M.speedLoss(250), 250 * 250 / 2 / C2, 1e-18, 'slow speeds: v²/2c²'); near(M.speedLoss(0.6 * C), 0.2, 1e-12, 'fast: 1 − √(1−β²)'); near(M.detour(10, 0.8), 6, 1e-12, 'figure 4');
  // centre of a uniform ball: add up the pull from the centre to the surface
  let s = 0; for (let i = 0; i < 1000; i++) { const r = (i + 0.5) * M.RMEAN / 1000; s += GME * r / M.RMEAN ** 3 * M.RMEAN / 1000; } near(s / C2 * 4.54e9, M.centreYears(), 1e-3, 'Earth’s centre'); near(M.centreYears(), 1.58, 0.01, 'Uggerhøj: 1.58 years for a uniform Earth'); }

/* 3. The path of most own time */
{ const f = (H, p, T, g) => { const N = 200000; let s = 0; for (let i = 0; i < N; i++) { const a = i * T / N, b = (i + 1) * T / N, y = t => H * (1 - Math.abs(2 * t / T - 1) ** p), v = (y(b) - y(a)) / (b - a); s += (g * (y(a) + y(b)) / 2 - v * v / 2) * (b - a); } return s / C2; };
  for (const [H, p, T, g] of [[2, 1, 2, 9.8], [4.9, 2, 2, 9.8], [8, 3, 3, 1.62], [5, 1.5, 2, 0]]) near(M.shapeGain({ H, p, T, g }).net * C2, f(H, p, T, g) * C2, 2e-3, `shape ${H},${p},${T},${g} by adding up`);
  for (const H of [1, 2, 4.9, 8, 9.8]) near(M.shapeGain({ H, p: 1 }).net * C2, 9.8 * H - H * H, 1e-9, `hand formula at ${H}`);
  const f2 = (H, p) => { const N = 1000; let s = 0; for (let i = 0; i < N; i++) { const x = 2 * (i + 0.5) / N - 1, h = H * (1 - Math.abs(x) ** p), v = H * p * Math.abs(x) ** (p - 1); s += (9.8 * h - v * v / 2) * 2 / N; } return s; };
  let top = 0, bh = 0; for (let H = 0; H <= 10; H += 0.01) { const v = M.shapeGain({ H, p: 1 }).net; if (v > top) { top = v; bh = H; } } near(bh, 4.9, 0.006, 'best corner path: 4.9 m');
  for (const p of [1, 1.5, 2, 3]) { let t = -1, b = 0; for (let H = 2; H <= 8; H += 0.005) { const v = f2(H, p); if (v > t) { t = v; b = H; } } near(M.bestTop(p, 2, 9.8), b, 0.006, `best top for shape ${p}, by trying them all`); if (p !== 2) ok(t < 32, `shape ${p} gains less than the parabola`); }
  // Newton, stepped forward, against the path found by maximising (which never uses a force law)
  for (const [T, g] of [[2, 9.8], [3.3, 1.62], [2, 0]]) { const y = M.nudge(M.makePath({ H: 7, p: 1.3, T }), T, g, 9000), N = 40, m = 500, dt = T / N / m; let h = 0, v = g * T / 2, e = 0; for (let i = 0; i < N * m; i++) { h += v * dt - g * dt * dt / 2; v -= g * dt; if ((i + 1) % m === 0) e = Math.max(e, Math.abs(h - y[(i + 1) / m])); } ok(e < 1e-6, `T=${T}, g=${g}: the longest path is Newton's throw (off by ${e})`);
    const best = M.pathGain(y, T, g).net; near(best * C2, M.bestThrow(T, g).net * C2 * (1 - 1 / N ** 2), 1e-6, 'and reaches the closed-form gain, less 1/N² for its straight pieces'); let worse = 0; for (let k = 0; k < 200; k++) { const z = y.map((q, i) => (i && i < N ? q + Math.sin(k * 12.9 + i * 78.2) * 0.2 : q)); if (M.pathGain(z, T, g).net < best) worse++; } ok(worse === 200, 'all 200 shaken paths count less'); }
  { const y = M.makePath({ H: 3, p: 1, T: 2 }); let last = -1, up = true; for (let i = 0; i < 300; i++) { M.nudge(y, 2, 9.8, 1); const g = M.pathGain(y, 2, 9.8).net; if (g < last - 1e-30) up = false; last = g; } ok(up, 'no search step ever loses time'); }
  // an arc of an orbit, 0.6 of a period: neighbours with the same ends count less; beyond half a lap a tilted neighbour counts more
  { const GM = 1, arc = (turns, amp, mode) => { const N = 6000, dt = turns * 2 * Math.PI / N, p = []; for (let i = 0; i <= N; i++) { const q = i * dt, r = 1 + amp * Math.sin(mode * Math.PI * i / N); p.push([r * Math.cos(q), r * Math.sin(q)]); } return M.orbitArc(p, dt, GM); };
    // orbitArc takes −(GM/r + v²/2): the most own time
    ok([1, 2, 3].every(m => [-0.02, 0.02].every(a => arc(0.6, a, m) < arc(0.6, 0, 1))), 'orbit arc of 0.6 lap: radial neighbours count less');
    // tilted out of the plane: r grows and so does the speed; the sign of the change flips at half a lap
    const tilt = (turns, eps) => { const N = 20000, W = turns * 2 * Math.PI, dt = W / N, P = i => [Math.cos(i * dt), Math.sin(i * dt), eps * Math.sin(Math.PI * i / N)]; let s = 0, a = P(0); for (let i = 0; i < N; i++) { const b = P(i + 1), v2 = a.reduce((q, x, k) => q + (b[k] - x) ** 2, 0) / dt ** 2; s -= (v2 / 2 + 1 / Math.hypot(...a.map((x, k) => (x + b[k]) / 2))) * dt; a = b; } return s; };
    for (const x of [0.3, 0.45, 0.49]) ok(tilt(x, 0.02) < tilt(x, 0), `orbit arc of ${x} lap: a tilted neighbour counts less`); for (const x of [0.51, 0.6, 0.9]) ok(tilt(x, 0.02) > tilt(x, 0), `orbit arc of ${x} lap: a tilted neighbour counts more`); } }
near(M.curveRadius(9.8) / M.LY, 0.97, 0.005, 'c²/g in light years');
{ const a = 9.8, half = C * 1; near(half * half / (2 * 4.9), C2 / a, C2 / a * 1e-9, 'the radius from chord and height: (ct)²/2h'); }

/* 4. Tides in a falling room: against the tidal formula, and the volume */
{ const r = M.RMEAN + 400e3, q = M.tide(r), a = M.room({ d: 10, t: 10 }); near(a.up / (q.along * 10 * 50), 1, 2e-3, 'stretch 2GM/r³'); near(a.side / (q.across * 10 * 50), 1, 2e-3, 'squeeze GM/r³'); near(q.along + 2 * q.across, 0, 1e-20, 'stretch and squeezes add to zero'); ok(Math.abs(a.vol) < 1e-6 * 10, 'volume unchanged at first'); near(M.room({ t: 10 }).fall, GME / r / r * 50, 0.1, 'room falls ½gt²'); ok(M.room({ mode: 'ideal' }).up === 0, 'uniform gravity: nothing left'); }

/* 5. Einstein's equation for a ball of dust: shells of a uniform ball falling under Newton */
{ const rho = M.RHO_EARTH; near(rho, 5513, 3, 'mean density of the Earth'); let r = 1, v = 0; const N = 20000, dt = 100 / N; for (let i = 0; i < N; i++) { const a = -4 / 3 * Math.PI * M.G * rho / (r * r); v += a * dt; r += v * dt; } near(1 - r ** 3, M.shrink(rho, 100), 5e-4, 'volume lost in 100 s');
  let x = 1, u = 0, t = 0; const w2 = 4 / 3 * Math.PI * M.G * rho; while (u <= 0) { u -= w2 * x * 0.05; x += u * 0.05; t += 0.05; } near(t, M.tunnel(rho), 1, 'tunnel through the Earth by stepping'); near(8 * Math.PI * M.G / C2 / C2 * 1e43, 2.08, 0.01, '8πG/c⁴'); }

/* 6. Light and slow things past the Sun: integrate the exact path in Schwarzschild's solution */
{ const X = M.pass(); near(X.all * M.ARC, 1.751, 0.002, 'edge of the Sun: 1.75 arcseconds'); near(X.time * M.ARC, 0.875, 0.002, 'half'); near(X.time, X.space, 1e-20, 'equal shares for light');
  // u'' + u = GM/h² + 3(GM/c²)u² with u = 1/r; start at the closest point and follow it out to u = 0
  const exact = (beta, k) => { let u = 1, q = 0, f = 0; const rs = 2 * k; // k = GM/c² in units of the closest distance
    // conserved: (du/dφ)² = (E² − (1−rs u)(μ + L²u²))/L²; at u=1 the left side is 0; μ = 1 for matter, 0 for light
    const g2 = beta === 1 ? 0 : 1 / (1 - beta * beta), mu = beta === 1 ? 0 : 1, E2 = beta === 1 ? 1 : g2, L2 = E2 / (1 - rs) - mu, K = k * mu / L2, dphi = 1e-4, F = (u, q) => [q, K + 3 * k * u * u - u]; while (u > 0) { const u0 = u, a = F(u, q), c = F(u + dphi / 2 * a[0], q + dphi / 2 * a[1]), d = F(u + dphi / 2 * c[0], q + dphi / 2 * c[1]), e = F(u + dphi * d[0], q + dphi * d[1]); u += dphi / 6 * (a[0] + 2 * c[0] + 2 * d[0] + e[0]); q += dphi / 6 * (a[1] + 2 * c[1] + 2 * d[1] + e[1]); if (u <= 0) { f += dphi * u0 / (u0 - u); break; } f += dphi; } return 2 * f - Math.PI; };
  for (const beta of [1, 0.7, 0.3]) { const k = 1e-5, first = 2 * k * (1 + 1 / (beta * beta)); near(exact(beta, k) / first, 1, 2e-3, `bend at β = ${beta} from the exact path`); }
  near(M.pass({ beta: 0.5 }).time / X.time, 4, 1e-9, 'time share grows as 1/v²'); near(M.pass({ beta: 0.5 }).space, X.space, 1e-20, 'space share does not change'); }

/* 7. Precession */
{ near(M.precess('mercury').century, 42.98, 0.01, 'Will 2014: Mercury 42.98'); near(M.precess('venus').century, 8.62, 0.02, 'Venus 8.62'); near(M.precess('earth').century, 3.84, 0.02, 'Earth 3.84'); near(M.precess('mercury').orbits, 415.2, 0.1, 'laps a century'); near(M.precess('s2').arc / 60, 12.1, 0.2, 'GRAVITY 2020: S2 about 12 arcminutes a lap');
  for (const e of [0.0068, 0.2056, 0.8847]) near(M.rosette({ e, kappa: 1e-4 }).turn / (6 * Math.PI * 1e-4), 1, 2e-3, `drawn turn at e = ${e}`);
  // the start really is the nearest point and the far side is at 1 − e, even for a nearly round orbit drawn with the strongest exaggeration (Venus, Earth)
  for (const e of [0.00677672, 0.01671123, 0.20563593]) { const w = M.rosette({ e, kappa: 0.0133, laps: 3 }).pts.map(q => q[1]); near(Math.max(...w), 1 + e, 1e-6, `nearest point at e = ${e}`); near(Math.min(...w), 1 - e, 1e-5, `farthest point at e = ${e}`); }
  // second method: quadrature of dφ between the turning points
  { const e = 0.2056, k = 0.01, w1 = 1 + e, R = M.rosette({ e, kappa: k }); const P = w => -(w * w) + 2 * (1 - k * (3 + e * e)) * w + 2 * k * w ** 3, c0 = -P(w1); /* w'² = P + c0; other root by bisection */ let lo = 0.3, hi = 1 - e / 2; const Q = w => P(w) + c0; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Q(m) < 0) lo = m; else hi = m; } const w0 = hi, w3 = 1 / (2 * k) - w0 - w1; let s = 0; const N = 2000; for (let i = 0; i < N; i++) { const q = (i + 0.5) / N * Math.PI, w = (w0 + w1) / 2 - (w1 - w0) / 2 * Math.cos(q); s += 1 / Math.sqrt(2 * k * (w3 - w)) * Math.PI / N; } near(2 * s - 2 * Math.PI, R.turn, 1e-5, 'strong exaggeration agrees with quadrature'); } }

/* 8. Round the world: my simple route falls inside the published predictions */
{ const F = M.flights(); near(F.east, -40, 23, 'eastward, Hafele and Keating predicted −40 ± 23'); near(F.west, 275, 21, 'westward, predicted 275 ± 21'); }
near(2 * M.weak(74 * 0.3048) / 4.92e-15, 1, 0.003, 'Pound and Rebka 1960: 74 feet and 4.92e-15');
near(2 * M.weak(21) / 4.67e-15, 0.98, 0.01, 'the tower: “about 21 m” against 4.67e-15'); near(1e-21 * 4000, 4e-18, 1e-22, 'LIGO arm');

/* 9. The numbers printed in the prose */
const want = { 'ch1.up': '72', 'ch1.iss': '88', 'ch2.ball': '1.76', 'ch2.bullet': '0.07', 'ch2.light': '4.9 × 10⁻¹⁶', 'ch3.m1e16': '1.09', 'ch3.m1': '1.09 × 10⁻¹⁶', 'ch3.y1': '0.28', 'ch3.y4000': '1.1', 'ch3.gps': '45.7', 'ch3.far': '7.0 × 10⁻¹⁰', 'ch3.farms': '22', 'ch3.iss': '9', 'ch3.net': '38.6', 'ch3.centre': '1.6', 'ch4.plane': '3.5 × 10⁻¹³', 'ch4.plane10': '12.5', 'ch5.tri': '24.0', 'ch5.h15': '5.2', 'ch5.h3': '4.1', 'ch5.best': '3.6 × 10⁻¹⁶', 'ch5.ly': '0.97', 'ch6.up': '1.3', 'ch6.side': '0.64', 'ch6.small': '0.13', 'ch7.rho': '5,510', 'ch7.rate': '4.62 × 10⁻⁶', 'ch7.shrink': '2.3', 'ch7.tunnel': '42', 'ch7.kappa': '2.08 × 10⁻⁴³', 'ch8.half': '0.88', 'ch8.full': '1.75', 'ch8.ball': '4.5', 'ch9.lap': '0.1035', 'ch9.laps': '415.2', 'ch9.century': '42.98', 'ch10.pound': '4.67 × 10⁻¹⁵', 'ch10.hand': '4.6 × 10⁻¹⁵', 'ch10.east': '−52', 'ch10.west': '259', 'ch10.mm': '1.1 × 10⁻¹⁹', 'ch11.gap': '6.1', 'ch11.sigma': '6.4' };
for (const k of Object.keys(B)) ok(B[k] === want[k], `prose ${k}: ${B[k]}, want ${want[k]}`);
ok(Object.keys(want).length === Object.keys(B).length, 'every bound number is pinned');

/* 10. The page sends nothing; page.json is a draft */
{ const app = fs.readFileSync(path.join(D, 'app.js'), 'utf8'); ok(!/geolocation|fetch\(|XMLHttpRequest|sendBeacon/.test(app), 'app.js sends nothing'); const s = JSON.parse(fs.readFileSync(path.join(D, 'page.json'), 'utf8')).status; ok(s === undefined || s === 'live', 'page.json: no status until registration'); }

if (bad.length) { console.error(bad.map(b => 'FAIL ' + b).join('\n')); console.log(`${n - bad.length}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
