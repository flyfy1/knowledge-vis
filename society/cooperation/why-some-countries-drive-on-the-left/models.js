/* Models for "Why Do Some Countries Drive on the Left?". Pure functions, no DOM. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.SideModels = make(); })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const fmt = (x, d = 0) => { const s = Math.abs(x).toFixed(d), [a, b] = s.split('.'); return (x < 0 && Number(s) !== 0 ? '−' : '') + a.replace(/\B(?=(\d{3})+$)/g, ',') + (b ? '.' + b : ''); };
function rng(seed) { let a = (seed * 2654435761) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* People. World Bank SP.POP.TOTL, 2024, summed over the 54 UN members listed as driving on the left
   (World Standards, list of 23 January 2026). */
const PEOPLE = { left: 2923845657, india: 1450935791, world: 8142081411, members: 54, un: 193 };

/* Lab 1. A corridor: 60 walkers. In every round all of them meet once, in random pairs. Each remembers the sides of the last m people met
   and takes the side seen more often; with chance slip a step goes to the other side. Memories start filled with the walker's own first habit.
   Returns the side of every walker in every round (1 = left) and the number of pairs that bump (the two sides differ). */
const WALKERS = 60, ROUNDS = 60;
function corridor(start, m, slip, seed) {
  const r = rng(seed), n = WALKERS, k = Math.round(start * n), mem = Array.from({ length: n }, (x, i) => new Array(m).fill(i < k ? 1 : 0)), ids = Array.from({ length: n }, (x, i) => i), sides = [], bumps = [];
  for (let t = 0; t < ROUNDS; t++) {
    const s = mem.map(q => { const want = 2 * q.reduce((a, b) => a + b, 0) > m ? 1 : 0; return slip && r() < slip ? 1 - want : want; });
    for (let j = n - 1; j > 0; j--) { const q = Math.floor(r() * (j + 1)); [ids[j], ids[q]] = [ids[q], ids[j]]; }
    let b = 0;
    for (let j = 0; j < n; j += 2) { const x = ids[j], y = ids[j + 1]; if (s[x] !== s[y]) b++; mem[x].push(s[y]); mem[x].shift(); mem[y].push(s[x]); mem[y].shift(); }
    sides.push(s); bumps.push(b);
  }
  return { sides, bumps };
}
const share = s => s.reduce((a, b) => a + b, 0) / s.length;
/* a side has won when at least 80% of all steps in the last ten rounds go there */
function outcome(run) { const p = run.sides.slice(-10).reduce((a, s) => a + share(s), 0) / 10; return p >= 0.8 ? 'left' : p <= 0.2 ? 'right' : 'none'; }
function crowds(start, m, slip, count = 100) { const o = { left: 0, right: 0, none: 0 }; for (let i = 1; i <= count; i++) o[outcome(corridor(start, m, slip, 1000 + i))]++; return o; }

/* Lab 2. When does a switch pay? The change costs 100 today and grows by g a year; every year before the change the difference costs L, growing by h.
   Everything is counted in today's money at interest r, over 40 years. plan(T): change after T years; T = 40 means never. */
const YEARS = 40;
function plan(T, L, h, g, r) { let s = 0; for (let t = 0; t < T; t++) s += L * ((1 + h) / (1 + r)) ** t; return T < YEARS ? s + 100 * ((1 + g) / (1 + r)) ** T : s; }
function best(L, h, g, r) { let b = 0, v = plan(0, L, h, g, r); for (let T = 1; T <= YEARS; T++) { const x = plan(T, L, h, g, r); if (x < v - 1e-9) { v = x; b = T; } } return { T: b, cost: v }; }

/* Lab 4. Two made-up countries. A drives on the left, B on the right; B has s times as many drivers. open = 0: nobody crosses; open = 1: the border does not matter
   and a driver meets drivers of A and B in proportion to their numbers. push = share of A's drivers who change together on day one.
   Every year one fifth of all drivers think again and take the side that most of the drivers they meet are on (a tie changes nothing). */
const abroad = (s, open) => ({ a: open * s / (1 + s), b: open / (1 + s) });
/* smallest share of A that must change together so that the others gain by following */
const tip = f => f >= 0.5 ? 0 : (0.5 - f) / (1 - f);
function border(s, open, push, years = 30) {
  const f = abroad(s, open); let a = push, b = 1; const out = [{ a, b }];
  for (let t = 0; t < years; t++) {
    const ra = (1 - f.a) * a + f.a * b, rb = (1 - f.b) * b + f.b * a, go = (x, p) => Math.abs(p - 0.5) < 1e-9 ? x : p > 0.5 ? x + (1 - x) / 5 : x - x / 5;
    [a, b] = [go(a, ra), go(b, rb)]; out.push({ a, b });
  }
  return out;
}

/* Lab 5. Looking past a lorry on a flat, straight road. Metres; lanes 3.5 wide; lorry 2.5 wide and oncoming car 1.8 wide, both in mid-lane;
   the driver sits 0.37 from the middle of the car. Lateral axis: 0 = centre line, minus = own lane. match: the seat is on the side of the centre line. */
const ROAD = { lane: 3.5, lorry: 2.5, car: 1.8, seat: 0.37 };
function view(d, match) {
  const eye = -ROAD.lane / 2 + (match ? 1 : -1) * ROAD.seat, corner = -ROAD.lane / 2 + ROAD.lorry / 2, far = ROAD.lane / 2 + ROAD.car / 2;
  const seen = d * (far - eye) / (corner - eye), k = 200 / d, need = (far - corner * k) / (1 - k);
  return { eye, corner, far, seen, move: Math.max(0, need - eye) };
}

/* Lab 3. Sweden: people killed in road accidents reported by the police, 1960-1979. Trafikanalys, Vägtrafikskador 2013, tables 0.0 and 6.2.
   car = drivers + passengers; two = moped riders + cyclists; walk = pedestrians. */
const SWEDEN = { from: 1960,
  all: [1036, 1083, 1123, 1217, 1308, 1313, 1313, 1077, 1262, 1275, 1307, 1213, 1194, 1177, 1197, 1172, 1168, 1031, 1034, 926],
  car: [339, 368, 464, 493, 610, 607, 674, 600, 671, 650, 668, 669, 645, 649, 619, 620, 669, 608, 600, 553],
  walk: [272, 281, 281, 336, 325, 327, 297, 195, 260, 255, 308, 243, 226, 231, 247, 240, 247, 181, 189, 178],
  two: [301, 307, 288, 296, 293, 296, 272, 212, 263, 289, 249, 233, 239, 244, 231, 238, 200, 194, 192, 144] };
/* what the k years up to 1966 lead one to expect: their mean, or a least-squares line carried on */
function expect(key, k, how, year) {
  const ys = SWEDEN[key].slice(7 - k, 7), xs = ys.map((y, i) => 1967 - k + i), mx = xs.reduce((a, b) => a + b, 0) / k, my = ys.reduce((a, b) => a + b, 0) / k;
  if (how === 'mean') return my;
  let sxy = 0, sxx = 0; xs.forEach((x, i) => { sxy += (x - mx) * (ys[i] - my); sxx += (x - mx) ** 2; });
  return my + sxy / sxx * (year - mx);
}
const killed = (key, year) => SWEDEN[key][year - SWEDEN.from];
const gap = (key, k, how, year) => killed(key, year) / expect(key, k, how, year) - 1;
/* estimates of the cost of the change, million kronor: year of the planned change and sum (bill 58 of 1963, p. 20 and p. 38; tax committee report 12 of 1966) */
const COST = [[1943, 16], [1946, 27], [1959, 215], [1965, 325], [1967, 400], [1967, 595]];

return { fmt, rng, PEOPLE, WALKERS, ROUNDS, corridor, share, outcome, crowds, YEARS, plan, best, abroad, tip, border, ROAD, view, SWEDEN, expect, killed, gap, COST };
});
