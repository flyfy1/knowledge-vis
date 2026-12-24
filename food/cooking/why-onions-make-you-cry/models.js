/* Why onions make you cry: models. Language-neutral; used by app.js, bindings.cjs and tests/models.cjs. */
(function (root, factory) { const M = factory(); if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.OnionModels = M; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
function fmt(x, d = 0) {
  if (!isFinite(x)) return '–';
  const s = Math.abs(x).toFixed(d), neg = x < 0 && Number(s) !== 0, [i, f] = s.split('.');
  return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
}
/* two significant figures, never more decimals than useful */
const sig = x => (x === 0 ? '0' : fmt(x, Math.min(3, Math.max(0, 1 - Math.floor(Math.log10(Math.abs(x)))))));

/* ───── ch2: share of the cells that the knife opens. Every cut opens a sheet `layers` cells thick; cells are 0.1 mm across.
   Both numbers are the page's own. ways: 1 slices, 2 sticks, 3 dice. ───── */
const CELL = 0.1;                                                  // mm
function opened({ ways = 3, size = 5, layers = 1, crush = false } = {}) {
  const w = Math.min(size, layers * CELL), share = crush ? 1 : 1 - (1 - w / size) ** ways;
  return { w, share, kind: crush || share > 0.999 ? 'all' : share < 0.1 ? 'few' : share < 0.5 ? 'some' : 'most' };
}

/* ───── ch4: a round drop thrown straight up into still air. Drag: Clift and Gauvin 1971 (Stokes drag times a factor that grows with Re). ───── */
const AIR = { rho: 1.204, mu: 1.81e-5 }, JUICE = 1000, G = 9.81;    // 20 °C; juice taken as dense as water, as Wu et al. 2025 do
const EYE = 0.45;                                                  // m above the board, the page's own
const drag = Re => (Re <= 0 ? 1 : 1 + 0.15 * Re ** 0.687 + 0.0175 * Re / (1 + 42500 * Re ** -1.16));
function slow(v, d) { const s = Math.abs(v); return 18 * AIR.mu / (JUICE * d * d) * drag(AIR.rho * s * d / AIR.mu) * v; }   // m/s²
function sink(d) { let a = 0, b = 20; const g = G * (1 - AIR.rho / JUICE); for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (slow(m, d) < g) a = m; else b = m; } return a; }
function toss({ um = 20, speed = 10 } = {}) {
  const d = um * 1e-6, tau = JUICE * d * d / (18 * AIR.mu); let v = speed, z = 0, t = 0;
  for (let i = 0; i < 200000 && v > 1e-6; i++) {
    const acc = u => -G - slow(u, d), dt = Math.min(tau / drag(AIR.rho * v * d / AIR.mu) / 20, 0.002);
    const m = v + acc(v) * dt / 2, dv = acc(m) * dt;               // midpoint step
    if (v + dv <= 0) { const q = v / -acc(v); z += v * q / 2; t += q; v = 0; break; }
    z += (v + dv / 2) * dt; v += dv; t += dt;
  }
  const s = sink(d); return { top: z, time: t, sink: s, kind: z >= EYE ? 'eye' : s < 0.05 ? 'float' : 'fall' };
}
const SIZES = [10, 15, 20, 30, 40, 50, 70, 100, 150, 200, 300, 400, 500];   // µm, the slider's stops

/* ───── ch4 text: time for a gas to spread by diffusion alone, r²/(2D); D = 1e-5 m²/s is the page's own round value ───── */
const spread = (r, D = 1e-5) => r * r / (2 * D);

/* ───── ch6: a steady source in a steady draught, spread by the room's own mixing K (exact solution).
   Level at distance r, at an angle th between "towards you" and where the draught blows. 1 = still air, 40 cm away. ───── */
const MIX = { calm: 0.001, usual: 0.005, lively: 0.013 };          // m²/s; Cheng et al. 2011 measured 0.001 to 0.013
const REF = 0.4;
const cut = (U, r, cos, K) => Math.exp(-U * r * (1 - cos) / (2 * K));
function plume({ wind = 0, angle = 0, dist = 40, mix = 'usual' } = {}) {
  const r = dist / 100, c = cut(wind, r, Math.cos(angle * Math.PI / 180), MIX[mix]);
  return { ratio: c, level: c * REF / r, kind: wind === 0 ? 'still' : c > 0.9 ? 'at' : c > 0.1 ? 'part' : 'off' };
}

/* ───── ch7: mashed fruit. Oxygen soaks in from the top and is used at a steady rate wherever there is any (steady state, exact).
   A still sheet of water `film` mm thick may lie on top. ───── */
const O2 = { D: 1.97e-9, sat: 9.09, air: 20.9 };                   // m²/s in water at 20 °C; mg/L in water under air at 20 °C; % of air
function brown({ use = 2, oxygen = 20.9, film = 0 } = {}) {        // use: mg of oxygen per litre of mash per minute (the page's own)
  const c0 = O2.sat * oxygen / O2.air * 1e-3, k = use * 1e-3 / 60, h = film * 1e-3, A = 2 * O2.D * c0 / k;   // kg/m³, kg/m³/s, m, m²
  const L = -h + Math.sqrt(h * h + A), bare = Math.sqrt(2 * O2.D * O2.sat * 1e-3 / k), cs = k * L * L / (2 * O2.D);
  const at = x => (x < 0 ? (h ? c0 + (cs - c0) * (x + h) / h : c0) : x < L ? cs * (1 - x / L) ** 2 : 0) * 1e3;   // mg/L at depth x (m); x < 0 is in the film
  return { depth: L * 1e3, bare: bare * 1e3, flow: L / bare, c0: c0 * 1e3, cs: cs * 1e3, at, kind: film > 0 ? 'film' : oxygen < 15 ? 'low' : oxygen > 27 ? 'rich' : 'air' };
}

/* ───── ch8: vitamin C is used up first, then the brown builds (exact). Every number here is the page's own. ───── */
const PHENOL = 2, RATE = 0.05;                                     // doses; per minute
function lag({ vitc = 0, enzyme = 1 } = {}) {
  const wait = vitc / (RATE * PHENOL * enzyme), col = t => (t <= wait ? 0 : 1 - Math.exp(-RATE * enzyme * (t - wait)));
  return { wait, col, half: wait + Math.LN2 / (RATE * enzyme), left: t => Math.max(0, vitc - RATE * PHENOL * enzyme * t), kind: (vitc > 0 ? 'c' : '') + (enzyme < 1 ? 'e' : '') || 'none' };
}

return { fmt, sig, CELL, opened, AIR, JUICE, G, EYE, SIZES, drag, slow, sink, toss, spread, MIX, REF, cut, plume, O2, brown, PHENOL, RATE, lag };
});
