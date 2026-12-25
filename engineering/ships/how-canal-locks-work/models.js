/* How canal locks work: every calculation on the page. Works in the browser (window.LockModels) and in node (require).
   Units: metres, seconds, cubic metres, tonnes unless a name says otherwise. Fresh water, 1 t per cubic metre. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.LockModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const fmt = (x, d = 0) => { const s = Math.abs(x).toFixed(d), z = Number(s) === 0, p = s.split('.'); return (x < 0 && !z ? '−' : '') + p[0].replace(/\B(?=(\d{3})+$)/g, ',') + (p[1] ? '.' + p[1] : ''); };
const G = 9.81, FT = 0.3048;
/* push of still water on a gate, in tonnes (weight of so many tonnes) per metre of width; a and b: depths on its two sides */
const push = (a, b) => (a * a - b * b) / 2;

/* ───────── ch1: one chamber, one ship ───────── */
const ONE = { L: 120, B: 16, low: 4, shipL: 100, shipB: 14 }; ONE.A = ONE.L * ONE.B;
function chamber(lift, part, ship) { // part: 0 = level with the lower water, 1 = level with the upper; ship: tonnes, 0 for none
  const rise = lift * part, deep = ONE.low + rise, over = Math.max(0, ONE.low - (lift - rise));
  return { rise, deep, draught: ship / (ONE.shipL * ONE.shipB), through: ONE.A * rise, full: ONE.A * lift,
    lower: push(deep, ONE.low) * ONE.B, upper: push(ONE.low, over) * ONE.B, state: part <= 0 ? 'low' : part >= 1 ? 'high' : 'mid' };
}
/* net loss of the upper level for one ship, a fresh filling each time */
const net = (fill, ship, up) => fill + (up ? ship : -ship);

/* ───────── ch4: two leaves against the water ───────── */
const GATE = { B: 20, low: 5 };
function mitre(deg, head, right) { // deg: lean of each leaf from the straight line across; right: the V points at the higher water
  const a = deg * Math.PI / 180, w = push(GATE.low + head, GATE.low), all = w * GATE.B;
  return { w, all, thrust: all / (2 * Math.sin(2 * a)), bend: 1 / (4 * Math.cos(a) ** 2), leaf: GATE.B / 2 / Math.cos(a),
    state: head <= 0 ? 'level' : !right ? 'wrong' : deg < 12 ? 'flat' : deg > 30 ? 'steep' : 'ok' };
}

/* ───────── ch5: filling under a falling head ───────── */
const BIG = { L: 300, B: 34, low: 14, ship: 40000, C: 0.65, tail: 0.1 }; BIG.A = BIG.L * BIG.B;
function fill(lift, valve, open) { // valve: opening in m²; open: seconds the valve takes to open evenly
  const k = BIG.C * valve * Math.sqrt(2 * G) / (2 * BIG.A), T0 = Math.sqrt(lift) / k;
  const area = t => (t < open ? t * t / (2 * open) : t - open / 2); // valve-seconds so far, the full valve = 1
  const when = (x, tv) => (x < tv / 2 ? Math.sqrt(2 * tv * x) : x + tv / 2);
  const left = t => Math.max(0, Math.sqrt(lift) - k * area(t)) ** 2; // metres still to rise
  const flow = t => 2 * BIG.A * k * Math.min(1, t / open) * Math.sqrt(left(t));
  const T = when(T0, open), tail = T - when(T0 * (1 - Math.sqrt(BIG.tail / lift)), open);
  let peak = 0; for (let i = 0; i <= 400; i++) peak = Math.max(peak, flow(T * i / 400));
  const start = 2 * BIG.A * k * Math.sqrt(lift), slope = start / open / (2 * G * BIG.B * BIG.low);
  return { T, T0, tail, share: tail / T, peak, start, slope, pull: slope * BIG.ship, left, flow, slower: when(T0, 2 * open) - T };
}

/* ───────── ch6: a flight of steps ───────── */
const FLIGHT = { A: 1000 * FT * 110 * FT, lift: 85 * FT, ships: 12 };
function flight(n, g) { // n steps; g ships up, then g down, and so on. Runs the chambers one by one; 1 = full
  const c = new Array(n).fill(1), take = []; let drawn = 0;
  const pour = i => { if (c[i]) return; if (i === n - 1) drawn++; else { pour(i + 1); c[i + 1] = 0; } c[i] = 1; }; // fill step i from the one above
  const drain = i => { if (!c[i]) return; if (i > 0) { drain(i - 1); c[i - 1] = 1; } c[i] = 0; }; // empty step i into the one below
  const pass = up => { const before = drawn;
    if (up) { drain(0); for (let i = 1; i < n; i++) pour(i); for (let i = 0; i < n; i++) pour(i); } // bottom step empty, the rest full; then up
    else { pour(n - 1); for (let i = 0; i < n - 1; i++) drain(i); for (let i = n - 1; i >= 0; i--) drain(i); } // top step full, the rest empty; then down
    return drawn - before; };
  const run = keep => { for (let s = 0; s < FLIGHT.ships; s++) { const up = Math.floor(s / g) % 2 === 0, d = pass(up); if (keep) take.push({ up, d }); } };
  run(false); run(true); // the first round only settles the starting levels
  const units = take.reduce((a, x) => a + x.d, 0), per = units / FLIGHT.ships, step = FLIGHT.lift / n, unit = FLIGHT.A * step;
  const one = FLIGHT.A * FLIGHT.lift / 2;
  return { take, units, per, step, unit, water: per * unit, against: per * unit / one, state: n === 1 && g > 1 ? 'more' : n === 1 ? 'one' : g === 1 || n === 2 ? 'same' : 'less' };
}

/* ───────── ch7: side basins ───────── */
const SIDE = { A: 10000, H: 9 };
function basins(n, m) { // n basins, each m times the chamber's area; every time the two levels are allowed to meet
  const H = SIDE.H, d = H / (n + 1 + 1 / m), saved = n ? n * d / H : 0, list = [];
  for (let i = 1; i <= n; i++) list.push({ top: H - i * d, bottom: H - i * d - d / m });
  const more = (n + 1) / (n + 2 + 1 / m) - saved;
  return { d: n ? d : 0, saved, list, use: SIDE.A * H * (1 - saved), full: SIDE.A * H, rest: H - (n ? n * d : 0), more, state: n === 0 ? 'none' : more >= 0.06 ? 'gain' : 'tired' };
}

/* ───────── figures printed in the text ───────── */
const PAN = { chamber: 101000, lake: 163.38 * 1609.344 ** 2, gallon: 0.003785411784, minutes: 8 };
PAN.transit = 2 * PAN.chamber; PAN.level = PAN.chamber / FLIGHT.A; PAN.mm = 1000 * PAN.transit / PAN.lake;
const GORGE = { total: 113, steps: 5, water: 237000, L: 280, B: 34 };
const TANK = { L: 120, B: 18, deep: 3.5, all: 15500 }; TANK.water = TANK.L * TANK.B * TANK.deep;
/* salt water sliding under fresh through an open gate: each layer half the depth */
const slide = (depth, salt) => 0.5 * Math.sqrt(G * salt * depth);

return { fmt, G, FT, push, ONE, chamber, net, GATE, mitre, BIG, fill, FLIGHT, flight, SIDE, basins, PAN, GORGE, TANK, slide };
});
