/* How Roman aqueducts worked: every calculation on the page. Works in the browser (window.AqueductModels) and in node (require).
   Units: metres, seconds, cubic metres unless a name says otherwise. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.AqueductModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const fmt = (x, d = 0) => { const s = Math.abs(x).toFixed(d), z = Number(s) === 0, p = s.split('.'); return (x < 0 && !z ? '−' : '') + p[0].replace(/\B(?=(\d{3})+$)/g, ',') + (p[1] ? '.' + p[1] : ''); };
const DAY = 86400, G = 9.81, RHO = 1000, sum = a => a.reduce((x, y) => x + y, 0);

/* ───────── open channel: Manning's formula for steady, even flow in a box-shaped channel ───────── */
/* w width, d depth of water, s slope (fall ÷ length), n roughness */
function flow(w, d, s, n) {
  if (w <= 0 || d <= 0 || s <= 0) return { v: 0, q: 0, day: 0, r: 0 };
  const r = w * d / (w + 2 * d), v = Math.pow(r, 2 / 3) * Math.sqrt(s) / n, q = w * d * v;
  return { v, q, day: q * DAY, r };
}
/* how deep a given flow (m³ a second) stands in the channel: flow() turned round by halving */
function depthFor(q, w, s, n) { let a = 0, b = 50; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (flow(w, m, s, n).q < q) a = m; else b = m; } return b; }
const reynolds = (v, r) => 4 * r * v / 1.1e-6; // water at about 16 °C

/* ───────── ch2: sharing out the fall ───────── */
/* the four lengths are close to the four stretches marked for Nîmes by Ortloff 2020; the valley is invented */
const LEGS = [15, 10, 15, 10], VALLEY = 60, WIDE = 1.2, DEEP = 1, SMOOTH = 0.013, ROUGH = 0.017;
function budget(total, a, b, c) {
  const drops = [a, b, c, total - a - b - c].map(x => Math.round(x * 10) / 10), cmkm = drops.map((x, i) => 100 * x / LEGS[i]), least = Math.min(...cmkm), at = cmkm.indexOf(least);
  const cap = flow(WIDE, DEEP, least / 1e5, SMOOTH).day, state = drops[3] < 0 ? 'over' : least <= 0 ? 'stop' : cap < 20000 ? 'thin' : 'ok';
  return { drops, cmkm, least, at, cap, bridge: VALLEY - a, state };
}

/* ───────── ch3: a table that always leans the same way ───────── */
const TABLE = 6;
function level(km, cmkm, lean, turn) { // lean: mm each table reads too high, so the trench is dug too shallow
  const sets = Math.round(km * 1000 / TABLE), want = cmkm * km / 100, off = (turn ? sets % 2 : sets) * lean / 1000, got = want - off;
  const state = lean === 0 ? 'true' : turn ? 'turn' : Math.abs(got) < 0.03 * want ? 'flat' : got < 0 ? 'back' : 'less';
  return { sets, want, off, got, state };
}

/* ───────── ch5: one line across a hill and a valley ───────── */
const SPAN = 4000, CELL = 20;
const ground = x => 100 + 42 * Math.exp(-Math.pow((x - 1150) / 380, 2)) - 38 * Math.exp(-Math.pow((x - 2850) / 330, 2)) + 3 * Math.sin(x / 260);
const kindOf = over => (over > 6 ? 'tunnel' : over >= 0 ? 'trench' : over >= -2 ? 'wall' : 'arch'); // over: metres of earth above the channel bed
function route(start, dear, arch, round) { // costs per metre, a trench metre = 1; round: km of trench if you go round instead
  const len = { tunnel: 0, trench: 0, wall: 0, arch: 0 }; let high = 0, deep = 0;
  for (let x = CELL / 2; x < SPAN; x += CELL) { const over = ground(x) - bed(start, x); len[kindOf(over)] += CELL; high = Math.max(high, -over); deep = Math.max(deep, over); }
  const cost = len.trench + 2 * len.wall + dear * len.tunnel + arch * len.arch, about = round * 1000;
  return { len, high, deep, cost, about, state: Math.abs(cost - about) < 0.02 * about ? 'same' : cost < about ? 'straight' : 'round' };
}
const bed = (start, x) => start - 0.001 * x; // 1 m per km

/* ───────── ch6: a closed pipe through a valley, water at rest ───────── */
const BORE = 0.18;
function siphon(valley, bridge, out) { // out: outlet above (+) or below (−) the inlet
  const depth = valley - bridge, pa = RHO * G * depth;
  return { depth, bar: pa / 1e5, split: pa * BORE / G / 1000, state: out > 0 ? 'stop' : out === 0 ? 'even' : 'run' };
}

/* outward push of still water on a bend of deg degrees, in tonnes' weight: 2 p A sin(deg / 2) */
const bend = (depth, deg) => 2 * RHO * depth * Math.PI * BORE * BORE / 4 * Math.sin(deg * Math.PI / 360) / 1000;

/* ───────── ch7: quinariae ───────── */
const QUIN = 14018;
const supply = m3 => QUIN * m3;
const PACE = 1.48;
/* Frontinus (Bennett): total and underground in paces. Julia and Alsietina: total less the part said to be above ground. */
const ROME = [['appia', 11190, 11130], ['oldanio', 43000, 42779], ['marcia', 61710.5, 54247.5], ['julia', 15426.5, 8426.5], ['virgo', 14105, 12865], ['alsietina', 22172, 21814], ['claudia', 46606, 36230], ['newanio', 58700, 49300]];
const paces = { all: sum(ROME.map(r => r[1])), under: sum(ROME.map(r => r[2])) };

/* ───────── ch8: crust on both walls and the floor ───────── */
const YEARLY = 0.002;
function crust(w, cmkm, years, n) { // the water may stand 1 m above the clean floor, and no higher
  const c = YEARLY * years, f = flow(w - 2 * c, DEEP - c, cmkm / 1e5, n), clean = flow(w, DEEP, cmkm / 1e5, n);
  return { c, width: Math.max(0, w - 2 * c), depth: DEEP - c, v: f.v, day: f.day, left: f.day / clean.day, state: f.day >= 40000 ? 'over' : f.day >= 20000 ? 'near' : 'under' };
}

return { fmt, DAY, flow, depthFor, bend, reynolds, LEGS, VALLEY, WIDE, DEEP, SMOOTH, ROUGH, budget, TABLE, level, SPAN, CELL, ground, bed, kindOf, route, BORE, siphon, QUIN, supply, PACE, ROME, paces, YEARLY, crust };
});
