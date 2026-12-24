/* How paper folds: every calculation on the page. Works in the browser (window.FoldModels) and in node (require).
   Units: metres for paper, degrees for angles unless a name says otherwise; points are [x, y] or [x, y, z]. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.FoldModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const fmt = (x, d = 0) => { const s = Math.abs(x).toFixed(d), z = Number(s) === 0, p = s.split('.'); return (x < 0 && !z ? '−' : '') + p[0].replace(/\B(?=(\d{3})+$)/g, ',') + (p[1] ? '.' + p[1] : ''); };
const RAD = Math.PI / 180, MOON = 384400e3;

/* ───────── ch1 to ch3: folding in half (limits: B. Gallivan, December 2001) ───────── */
/* paper used up by the k-th fold: 2^(k−1) nested half circles of radius t, 2t, 3t … */
const turn = (t, k) => { const m = Math.pow(2, k - 1); return Math.PI * t * m * (m + 1) / 2; };
const strip = (t, n) => (n < 1 ? 0 : Math.PI * t / 6 * (Math.pow(2, n) + 4) * (Math.pow(2, n) - 1)); // all folds the same way
const square = (t, n) => (n < 1 ? 0 : Math.PI * t * Math.pow(2, 1.5 * (n - 1))); // side of a square, folds in alternate directions
const need = (kind, t, n) => (kind === 'strip' ? strip(t, n) : square(t, n));
const most = (kind, t, L) => { let n = 0; while (n < 60 && need(kind, t, n + 1) <= L * (1 + 1e-12)) n++; return n; };
/* the stack after n folds: thickness, and the flat part of each layer (strip: the bends taken off) or the side about to be folded (square: a bound, bends not taken off) */
const stack = (kind, t, L, n) => ({ high: t * Math.pow(2, n), long: kind === 'strip' ? Math.max(0, L - strip(t, n)) / Math.pow(2, n) : L / Math.pow(2, Math.floor(n / 2)), layers: Math.pow(2, n) });
const foldsTo = (t, d) => { let n = 0; while (t * Math.pow(2, n) < d) n++; return n; };

/* ───────── ch4: bend a sheet round a radius and let go (elastic, then perfectly plastic) ───────── */
/* rt = radius of the middle of the sheet ÷ thickness; y = strain at which the material starts to yield */
function bend(rt, y) {
  const k = 1 / rt, ky = 2 * y, peak = k / 2, core = Math.min(1, ky / k); // curvatures times thickness
  const m = k <= ky ? k : ky * (1.5 - 0.5 * core * core), rest = k - m; // m: curvature given back when released
  return { peak, core, keep: rest / k, rest };
}

/* ───────── ch5, ch6: one corner, folded flat ───────── */
/* a: sector angles in order. f[i] = 1 for a mountain, 0 for a valley, on the crease between sector i−1 and sector i. */
const altern = a => a.reduce((s, x, i) => s + (i % 2 ? -x : x), 0);
const anglesOK = a => a.length % 2 === 0 && Math.abs(altern(a)) < 1e-6;
const countOK = f => { const m = f.reduce((s, x) => s + x, 0); return Math.abs(m - (f.length - m)) === 2; };
/* where each crease lands when the corner is flat; crease 0 at 0, every other sector turned over */
function landing(a) { const p = [0]; a.forEach((x, i) => p.push(p[i] + (i % 2 ? -x : x))); return p; } // the last entry is crease 0 again
/* every order of the layers in which no paper passes through paper: order[r] = the sector at height r */
function orders(a, want) {
  const n = a.length, p = landing(a), eps = 1e-6, out = [], rank = new Array(n).fill(-1); if (!anglesOK(a)) return out;
  const lo = a.map((x, i) => Math.min(p[i], p[i + 1])), hi = a.map((x, i) => Math.max(p[i], p[i + 1]));
  const J = a.map((x, i) => { const A = (i + n - 1) % n, B = i, at = p[i]; return { A, B, at, side: lo[B] > at - eps ? 1 : -1 }; }); // side: where the two layers lie from the crease
  const good = () => {
    for (const j of J) {
      const u = Math.min(rank[j.A], rank[j.B]), v = Math.max(rank[j.A], rank[j.B]);
      for (let c = 0; c < n; c++) if (rank[c] > u && rank[c] < v && lo[c] < j.at - eps && hi[c] > j.at + eps) return false; // a layer runs through the crease
      for (const k of J) if (k !== j && k.side === j.side && Math.abs(k.at - j.at) < eps) { const s = Math.min(rank[k.A], rank[k.B]), t = Math.max(rank[k.A], rank[k.B]); if ((s > u && s < v) !== (t > u && t < v)) return false; } // two creases cross
    }
    return true;
  };
  const fold = () => J.map(j => (j.A % 2 === 0 ? (rank[j.B] > rank[j.A] ? 0 : 1) : (rank[j.B] > rank[j.A] ? 1 : 0))); // even sectors lie face up: a valley puts the next one on top
  (function go(r) {
    if (r === n) { if (good()) { const f = fold(); if (!want || f.every((x, i) => x === want[i])) out.push({ order: rank.map((x, i) => i).sort((x, y) => rank[x] - rank[y]), f }); } return; }
    for (let i = 0; i < n; i++) if (rank[i] < 0) { rank[i] = r; go(r + 1); rank[i] = -1; }
  })(0);
  return out;
}
const ways = a => new Set(orders(a).map(o => o.f.join(''))).size;
/* what stops this corner: 'angles', 'count', 'order', or nothing ('flat') */
function verdict(a, f) { if (!anglesOK(a)) return 'angles'; if (!countOK(f)) return 'count'; return orders(a, f).length ? 'flat' : 'order'; }
/* move one crease so that the alternate angles come to 180° each */
function settle(at, gap) {
  const n = at.length, sect = q => q.map((x, i) => (i + 1 < n ? q[i + 1] - x : q[0] + 360 - x)), d = altern(sect(at)); let best = null;
  for (let i = 1; i < n; i++) { const q = at.slice(), s = i % 2 ? -d / 2 : d / 2; q[i] += s; const S = sect(q); if (S.every(x => x >= gap - 1e-9) && (!best || Math.abs(s) < Math.abs(best.s))) best = { q, s }; }
  return best && best.q;
}

/* a strip of n stamps: every way to fold it up */
function stamps(n) {
  let c = 0; const rank = new Array(n).fill(-1);
  const good = () => { for (let i = 0; i < n - 1; i++) for (let j = i + 2; j < n - 1; j += 2) { const u = Math.min(rank[i], rank[i + 1]), v = Math.max(rank[i], rank[i + 1]), p = rank[j] > u && rank[j] < v, q = rank[j + 1] > u && rank[j + 1] < v; if (p !== q) return false; } return true; };
  (function go(r) { if (r === n) { if (good()) c++; return; } for (let i = 0; i < n; i++) if (rank[i] < 0) { rank[i] = r; go(r + 1); rank[i] = -1; } })(0);
  return c;
}

/* ───────── ch7: a sheet of rigid parallelograms ───────── */
/* side 1, slanted sides at angle g to the straight creases; q = 0 flat, 90 fully shut (tilt of the panels) */
function cell(g, q) { const s = Math.sin(g * RAD), c = Math.cos(g * RAD), D = Math.sqrt(1 - Math.pow(Math.sin(q * RAD) * s, 2)); return { S: Math.cos(q * RAD) * s / D, V: c / D, L: D, H: Math.sin(q * RAD) * s }; }
/* corners of an n × m sheet, [i][j] */
function sheet(g, q, n, m) { const k = cell(g, q), P = []; for (let i = 0; i <= n; i++) { P.push([]); for (let j = 0; j <= m; j++) P[i].push([i * k.S, j * k.L + (i % 2 ? k.V : 0), j % 2 ? k.H : 0]); } return P; }
const spread = (g, q, n, m) => { const k = cell(g, q); return { w: n * k.S, l: m * k.L + k.V, h: k.H }; };

/* ───────── ch8: two points on to two lines ───────── */
/* unit square, corner P = (1, 0) goes to (0, h) on the left edge; Q = (1, 1/3) has to reach the crease y = 2/3 */
const mirror = (p, a, b) => { const d = [b[0] - a[0], b[1] - a[1]], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], k = 2 * ((p[0] - m[0]) * d[0] + (p[1] - m[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]); return [p[0] - k * d[0], p[1] - k * d[1]]; };
const markAt = h => mirror([1, 1 / 3], [1, 0], [0, h]);
const miss = h => markAt(h)[1] - 2 / 3;
const ratio = h => (1 - h) / h;
function solve() { let a = 0.2, b = 0.8; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (miss(a) * miss(m) <= 0) b = m; else a = m; } return (a + b) / 2; }
const LAND = solve();
/* the crease itself, cut off at the edges of the square */
function crease(h) {
  const M = [0.5, h / 2], u = [h, 1], out = []; // direction at right angles to (−1, h)
  for (const [ax, v] of [[0, 0], [0, 1], [1, 0], [1, 1]]) { if (Math.abs(u[ax]) < 1e-12) continue; const t = (v - M[ax]) / u[ax], p = [M[0] + t * u[0], M[1] + t * u[1]]; if (p[0] > -1e-9 && p[0] < 1 + 1e-9 && p[1] > -1e-9 && p[1] < 1 + 1e-9 && !out.some(o => Math.hypot(o[0] - p[0], o[1] - p[1]) < 1e-9)) out.push(p); }
  return out.sort((p, q) => p[1] - q[1]);
}
/* the part of the square on the moving side of the crease, before folding */
function flap(h) {
  const Q = [[0, 0], [1, 0], [1, 1], [0, 1]], s = p => -(p[0] - 0.5) + h * (p[1] - h / 2), out = []; // s < 0: the side of (1, 0)
  Q.forEach((p, i) => { const q = Q[(i + 1) % 4], a = s(p), b = s(q); if (a <= 0) out.push(p); if (a * b < 0) { const t = a / (a - b); out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]); } });
  return out;
}

return { fmt, MOON, turn, strip, square, need, most, stack, foldsTo, bend, altern, anglesOK, countOK, landing, orders, ways, verdict, settle, stamps, cell, sheet, spread, mirror, markAt, miss, ratio, solve, LAND, crease, flap };
});
