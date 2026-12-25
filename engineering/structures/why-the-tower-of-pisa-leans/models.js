/* Why the Tower of Pisa leans: every calculation on the page. Works in the browser (window.PisaModels) and in node (require).
   Units: metres, meganewtons, kilopascals, degrees; arcsec = 1/3600 degree. North is the high side, south the low side. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.PisaModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const fmt = (x, d = 0) => { const s = Math.abs(x).toFixed(d), z = Number(s) === 0, p = s.split('.'); return (x < 0 && !z ? '−' : '') + p[0].replace(/\B(?=(\d{3})+$)/g, ',') + (p[1] ? '.' + p[1] : ''); };
const RAD = Math.PI / 180, sin = a => Math.sin(a * RAD);

/* ───────── published values (Burland, Jamiolkowski, Viggiani 2003) ───────── */
const W = 141.8, H = 22.6, D = 19.6, DI = 4.5, R = D / 2;
const AREA = Math.PI / 4 * (D * D - DI * DI), INER = Math.PI / 64 * (D ** 4 - DI ** 4);

/* ───────── ch5: a stiff block, and the pressure under its two edges ───────── */
const TIP = Math.atan(R / H) / RAD;                       // the plumb line leaves the base
const LIFT = Math.asin(INER / (AREA * R) / H) / RAD;      // the high edge stops pressing (springs that cannot pull)
const AVG = 1000 * W / AREA;
function press(moment) { const s = 1000 * moment * R / INER; return { low: AVG + s, high: AVG - s }; }
function rest(lean) {
  const e = H * sin(lean), p = press(W * e);
  return { e, low: p.low, high: p.high, state: lean >= TIP ? 'fall' : lean >= LIFT ? 'lift' : 'both' };
}

/* ───────── ch6: the tower on a springy ground ───────── */
/* An even column built to the fraction s of its height: weight W·s, centre of mass H·s. Turning stiffness of a round plate on elastic ground: E·D³/6. */
const EGROUND = 2.85;
const turnK = E => E * D ** 3 / 6;
const hold = (E, s) => turnK(E) / (W * s * H * s);        // resisting moment ÷ overturning moment
function lean(E, s, first) {
  const fs = hold(E, s), r = 1 / fs, end = r < 1 ? first / (1 - r) : Infinity;
  return { fs, r, end, top: Math.sqrt(hold(E, 1)), state: r >= 1 ? 'run' : 1 / (1 - r) > 2 ? 'grow' : 'calm' };
}
const round = (r, n) => Math.pow(r, n);

/* ───────── ch3: build, wait, and let the clay harden ───────── */
const LOADS = [0, 25, 50, 75, 93, 107, 121, 135, 142], S0 = 100, GAIN = 0.42;
/* acts: list of { up: true|false, dt } ; tau: hardening time in years */
function build(acts, tau) {
  let n = 0, year = 1173, s = S0, gone = false; const hist = [{ year, load: 0, s }];
  const pass = dt => { const k = Math.max(1, Math.ceil(dt / 2)); for (let i = 0; i < k; i++) { const goal = S0 + GAIN * LOADS[n]; s = goal + (s - goal) * Math.exp(-dt / k / tau); year += dt / k; hist.push({ year, load: LOADS[n], s }); } };
  for (const a of acts) { if (gone) break; pass(a.dt); if (a.up && n < 8) { n++; hist.push({ year, load: LOADS[n], s }); if (LOADS[n] > s) gone = true; } }
  return { n, year, s, load: LOADS[n], gone, hist, spare: s - LOADS[n], state: gone ? 'gone' : !acts.length ? 'start' : n === 8 ? 'done' : s - LOADS[Math.min(8, n + 1)] < 0 ? 'wait' : 'ok' };
}
const up = dt => ({ up: true, dt }), rest10 = dt => ({ up: false, dt });
const NONSTOP = Array.from({ length: 8 }, () => up(1));
const REAL = [up(1), up(1), up(1), up(2), rest10(94), up(2), up(2), up(2), rest10(82), up(10)];
const HALF = [up(1), up(1), up(1), up(2), rest10(94), up(2), up(2), up(2), up(1)];

/* ───────── ch4: every new part set upright ───────── */
/* lengths above the plinth, read from figure 5 of the 2003 paper; lean of the base when each part was added */
const PARTS = [[24.5, 0], [5.5, 0], [5.5, 0.2], [5.5, 0.4], [5.5, 0.6], [8, null]];
function shaft(base, bell, fix) {
  let x = 0, z = 0; const P = [[0, 0]];
  for (const [l, a0] of PARTS) { const a = base - (fix ? (a0 == null ? bell : a0) : 0); x += l * sin(a); z += l * Math.cos(a * RAD); P.push([x, z, a]); }
  const all = PARTS.reduce((s, p) => s + p[0], 0);
  return { P, top: x, straight: all * sin(base), low: base, high: P[P.length - 1][2], state: !fix ? 'line' : Math.abs(base - bell) < 0.05 ? 'plumb' : bell > base ? 'back' : 'bent' };
}

/* ───────── ch8: soil from under the high side ───────── */
/* arcsec of righting for one cubic metre taken out at x metres north of the centre: a shape chosen for this page, zero on the critical line at 5 m */
const RESP = [[2, -45], [5, 0], [7.8, 65], [9.8, 45], [11, 18], [14, 0]], LINE = 5, GOAL = 1800, SCOOP = 5;
function resp(x) { for (let i = 1; i < RESP.length; i++) if (x <= RESP[i][0]) { const [a, p] = RESP[i - 1], [b, q] = RESP[i]; return p + (q - p) * (x - a) / (b - a); } return 0; }
function dig(xs) {
  let turned = 0, last = 0, k = 0;
  for (const x of xs) { last = resp(x); turned += last * SCOOP; k++; if (turned <= -360 || turned >= GOAL) break; }
  return { turned, last, soil: k * SCOOP, lean: 5.5 - turned / 3600, state: !k ? 'start' : turned >= GOAL ? 'done' : turned <= -360 ? 'lost' : last < 0 ? 'wrong' : last < 1 ? 'zero' : last < 20 ? 'far' : 'good' };
}

/* ───────── measured rotation of the base, arcsec north since May 1993 ───────── */
const AFTER = [[1993.4, 0], [1994.6, 48], [1999.7, 178], [2001.45, 1800], [2002.5, 1880], [2008.7, 1948], [2026.5, 1997]];
/* the paper's 130 arcsec of 1999 are counted from early 1999, after the 48 gained by the lead */
/* lean of the base (degrees south) as the engineers reconstruct or measure it; 1838 and 1859 only draw the estimated half-degree jump */
const STORY = [[1173, 0], [1178, -0.1], [1272, -0.2], [1278, 0.6], [1360, 1.6], [1817, 4.9], [1838, 4.95], [1859, 5.4], [1993, 5.5], [1999, 5.48], [2001.45, 5.0], [2026.5, 5.5 - 1997 / 3600]];

return { fmt, sin, W, H, D, DI, R, AREA, INER, TIP, LIFT, AVG, press, rest, EGROUND, turnK, hold, lean, round, LOADS, S0, GAIN, build, up, wait: rest10, NONSTOP, REAL, HALF, PARTS, shaft, RESP, LINE, GOAL, SCOOP, resp, dig, AFTER, STORY };
});
