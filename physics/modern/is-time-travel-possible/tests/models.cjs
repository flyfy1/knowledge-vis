'use strict';
// node physics/modern/is-time-travel-possible/tests/models.cjs
// Checks each model by an independent route and against published figures, then pins the numbers printed in the prose.
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '..');
const M = require(path.join(D, 'models.js')), B = require(path.join(D, 'bindings.cjs'))(M);
let n = 0; const bad = [];
const ok = (c, m) => { n++; if (!c) bad.push(m); };
const near = (a, b, tol, m) => ok(Math.abs(a - b) <= tol, `${m}: got ${a}, want ${b} ± ${tol}`);

/* 1. The traveller's clock */
near(10 * M.slow(0.8), 6, 1e-12, 'twins: 10 years against 6'); near(1 / M.slow(M.speedFor(29.33)), 29.33, 1e-9, 'gamma'); near(2.1948 * 29.33, 64.37, 0.06, 'Bailey 1977: 64.42 and 64.37 µs');
near(M.station(365.25) * 1000, 8.9, 0.2, 'station: about 9 ms a year, as on how-gravity-bends-time');
{ // same sum from its two parts: speed and height, first order
  const GM = 3.986004418e14, R = 6378137, r = R + 420e3, c2 = M.C ** 2, part = (GM / (2 * r) - (GM / R - GM / r)) / c2 - 465.1 ** 2 / 2 / c2; near(M.station(1111), part * 1111 * 86400, 0.0002, 'station by parts'); }

/* 2. Gödel's ring: every step obeys his metric; the boundary; the paths to the past */
{ const metric = (r, dt, dphi) => { const s = Math.sinh(r); return dt * dt + (s ** 4 - s ** 2) * dphi * dphi + 2 * Math.SQRT2 * s * s * dphi * dt; };
  for (const r of [0.1, 0.4, 0.87, 0.89, 1, 1.3, 1.6]) { const g = M.ring(r), s = Math.sinh(r);
    near(metric(r, g.right, 1 / s), 0, 1e-9, `r ${r}: right edge is light`); near(metric(r, -g.left, 1 / s), 0, 1e-9, `r ${r}: left edge is light`);
    for (let w = -0.99; w < 1; w += 0.11) { const h = M.heading(g, w), own = metric(r, h.dt, h.dx / s); near(h.own ** 2, own, 1e-9, `own time ${r},${w}`); ok(own > 0, 'slower than light'); }
    // the direction parameter is the speed measured by the matter at rest, by projection on dt + √2 sh²r dφ
    for (const w of [-0.6, 0.3, 0.95]) { const h = M.heading(g, w), e = h.dt + Math.SQRT2 * s * h.dx; near(Math.sqrt(1 - h.own ** 2 / e ** 2), Math.abs(w), 1e-9, `speed ${r},${w}`); }
    let any = false; for (let w = -0.9999; w < 1; w += 0.0001) if (M.heading(g, w).dt < 0) any = true; ok(any === (r > M.R_CRIT + 1e-3), `r ${r}: a way down only beyond the boundary`); }
  near(M.R_CRIT, Math.asinh(1), 1e-12, 'boundary sh r = 1'); ok(M.lap(1.2, 0.95).dt < 0 && M.lap(1.2, 0.95).own > 0, 'default lap ends before it starts');
  near(M.heading(M.ring(1.3), M.ringSpeed(1.3)).dt, 0, 1e-9, 'at this speed the lap closes'); near(M.ringSpeed(9), Math.SQRT1_2, 1e-6, 'least speed c/√2');
  // the cheapest closed lap: the push from the metric by a numerical derivative of the squared length of one lap, and the fuel of a light rocket
  { const len2 = r => { const s = Math.sinh(r); return s ** 4 - s ** 2; }, cost = r => { const h = 1e-5, G = len2(r); return Math.PI * (len2(r + h) - len2(r - h)) / (2 * h) / Math.sqrt(G); };
    let low = Infinity; for (let r = 0.9; r < 3; r += 0.001) low = Math.min(low, cost(r)); const c = M.cheapestLap(); near(c.total, low, 1e-3, 'cheapest lap'); near(c.total, 2 * Math.PI * Math.sqrt(9 + 6 * Math.sqrt(3)), 1e-4, 'cheapest lap, closed form');
    near(c.own, 2 * Math.PI * Math.sqrt(len2(c.r)), 1e-9, 'its own time'); ok(c.fuel > 0.9e12 && c.fuel < 1.2e12, 'fuel: about a trillion times the ship'); ok(c.push * M.C / (M.godel().radius / M.R_CRIT * M.YEAR) < 1e-8, 'push too gentle to feel'); }
  near(M.godel().turn / 1e11, 2.17, 0.02, 'Gödel: 2 × 10¹¹ years for 10⁻³⁰ g/cm³'); }

/* 3. The wormhole: closed form, brute walking, and the earliest arrival */
for (const b of [0.1, 0.5, 0.8, 0.95]) for (const L of [4, 10, 16]) for (const d of [1, 2, 6]) for (const v of [0.5, 0.95, 1]) {
  const P = { b, L, d, v }, W = M.worm(P); near(W.gain, L * (1 - Math.sqrt(1 - b * b)) - d / v, 1e-9, 'gain');
  const l = M.wormLap(P, L + 40); near(l.back, L + 40 - W.gain, 1e-9, 'one lap after the trip');
  // walk in small steps from A to B
  if (d === 2) { const a = L * 0.4; let T = a; while (v * (T - a) < M.mouthB(P, T).x) T += 1e-3; near(M.meet(P, a), T, 2e-3, 'meets B'); }
  let T = L + 6; for (let i = 0; i < 4000; i++) { const q = M.wormLap(P, T); if (Math.abs(q.back - T) < 1e-13 || T > 200) break; T = q.back; }
  if (W.open) { near(T, W.first, 1e-6, `laps settle at the earliest moment ${b},${L},${d},${v}`); ok(W.first >= L / 2 - 1e-9 && W.first <= L + 1e-9, 'on the way home'); } else ok(T >= L + 6 - 1e-9, 'closed: never earlier');
}

/* 4. The film: the scan against a second count, and halving */
for (const rule of ['negative', 'copy']) for (let k = 2; k <= 20; k++) for (let c = 0.3; c < 0.71; c += 0.05) {
  const all = M.fixed(rule, k, c); ok(all.length >= 1, `${rule} ${k} ${c}: always one`); for (const x of all) near(M.FILMS[rule](x, k, c), x, 1e-9, 'fixed');
  if (rule === 'negative') ok(all.length === 1, 'negative: only one'); else ok([1, 3].includes(all.length), `copy ${k} ${c.toFixed(2)}: ${all.length}`);
  let r = [0, 1]; for (let i = 0; i < 40; i++) r = M.halve(rule, k, c, r); near(M.FILMS[rule](r[0], k, c), r[0], 1e-9, 'halving ends on one of them');
}
for (let c = 0.3; c < 0.71; c += 0.05) ok(M.fixed('snap', 9, c).length === 0, 'hard switch: none'); ok(M.fixed('copy', 10, 0.5).length === 3, 'photocopy: three');

/* 5. The ball: rebuild every history from its first shot, by stepping forward in time */
{ const len = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), Tb = M.TABLE; let clash = 0, many = 0, most = 0;
  for (let back = 3; back <= 9.001; back += 0.5) for (let i = -12; i <= 12; i++) { const y = i / 10, H = M.histories(y, back); if (H.plain.kind === 'clash') { clash++; ok(H.all.length >= 1, `clash without an answer ${y},${back}`); } if (H.all.length > 1) many++; most = Math.max(most, H.all.length);
    for (const h of H.all) { if (h.kind !== 'knock') continue; const tag = `${y},${back}`;
      near(len(M.young(h, h.t1), M.old(h, h.t1)), 2 * Tb.rb, 1e-7, `${tag}: touching`); near(h.te - h.T, back, 1e-9, `${tag}: earlier by`); ok(h.T < h.t1 && h.t1 < h.te, `${tag}: out, knock, in`);
      near(h.v[0] ** 2 + h.v[1] ** 2 + h.v3[0] ** 2 + h.v3[1] ** 2, 1 + h.v2[0] ** 2 + h.v2[1] ** 2, 1e-9, `${tag}: energy`); for (const j of [0, 1]) near(h.v[j] + h.v3[j], Tb.v[j] + h.v2[j], 1e-9, `${tag}: momentum`);
      near(h.e[0], Tb.A[0], 1e-9, `${tag}: at the door`); ok(Math.abs(h.e[1]) <= Tb.w, `${tag}: inside the frame`); near(len(h.o, M.image(h.e)), 0, 1e-9, `${tag}: comes out where the door says`); near(len(h.v2, M.rot(Tb.turn, h.v)), 0, 1e-9, `${tag}: comes out turned`);
      // the push acts along the line of centres and the balls approach before it
      const m = [(h.o1[0] - h.p1[0]) / 0.6, (h.o1[1] - h.p1[1]) / 0.6], ap = (Tb.v[0] - h.v2[0]) * m[0] + (Tb.v[1] - h.v2[1]) * m[1]; ok(ap > 0, `${tag}: closing in`); near((h.v[0] - Tb.v[0]) * m[1] - (h.v[1] - Tb.v[1]) * m[0], 0, 1e-9, `${tag}: push along the centres`);
      let low = 9; for (let t = Math.max(0, h.T); t < h.t1; t += 0.005) low = Math.min(low, len(M.young(h, t), M.old(h, t))); ok(low >= 2 * Tb.rb - 1e-3, `${tag}: no earlier touch`); } }
  ok(clash > 80 && many > 100 && most === 3, `ball: ${clash} clashes, ${many} with several, most ${most}`); }

/* 6. The switch */
for (let q = 0; q <= 1.0001; q += 0.05) { near(M.leave(M.balance(q), q), M.balance(q), 1e-12, 'balance'); let roots = 0; for (let p = 0; p <= 1.00001; p += 0.001) if (Math.abs(M.leave(p, q) - p) < 5e-4 * (1 + q) + 1e-12) roots++; ok(roots >= 1 && roots <= 2, `one balance at ${q}`); }
near(M.balance(1), 0.5, 1e-12, 'half'); { let k = 0; for (let s = 1; s <= 400; s++) k += M.sieve(0.7, 200, s).kept; near(k / 80000, 0.3, 0.006, 'kept share'); ok(M.sieve(1, 200, 5).kept === 0 && M.sieve(0, 200, 5).kept === 200, 'sieve ends'); }

/* 7. The numbers printed in the prose */
const want = { 'ch2.mu0': '2.19', 'ch2.mu': '64.4', 'ch2.muv': '99.94', 'ch2.kon': '27', 'ch2.v10': '99.5', 'ch2.v100': '99.995', 'ch2.e': '6.2 × 10²⁰', 'ch3.crit': '0.88', 'ch3.vmin': '70.7', 'ch3.ren': '43', 'ch3.trip': '217', 'ch4.lag': '4', 'ch4.gain': '2', 'ch4.out': '5', 'ch9.two': '85', 'ch9.three': '49' };
for (const k of Object.keys(want)) ok(B[k] === want[k], `prose ${k}: ${B[k]}, want ${want[k]}`); ok(Object.keys(want).length === Object.keys(B).length, 'every bound number is pinned');

/* 8. Nothing is sent; no link to a held page; page.json has no status before registration */
{ const app = fs.readFileSync(path.join(D, 'app.js'), 'utf8'); ok(!/geolocation|fetch\(|XMLHttpRequest|sendBeacon/.test(app), 'app.js sends nothing');
  for (const l of ['zh', 'en']) ok(!/how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad|how-kidneys-clean-blood|how-digestion-works/.test(fs.readFileSync(path.join(D, `content.${l}.md`), 'utf8')), `${l}: no held page`);
  const s = JSON.parse(fs.readFileSync(path.join(D, 'page.json'), 'utf8')).status; ok(s === undefined || s === 'live', 'page.json: no status until registration'); }

if (bad.length) { console.error(bad.slice(0, 40).map(b => 'FAIL ' + b).join('\n')); console.log(`${n - bad.length}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
