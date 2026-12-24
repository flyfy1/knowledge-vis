/* Which shapes tile a floor: every calculation on the page. Works in the browser (window.TileModels) and in node (require).
   Units: angles in degrees unless a name says otherwise; points are [x, y].
   The four metatile rules of the hat (HAT section: metatile outlines, RULES and the lists of children) are adapted from hatviz,
   https://github.com/isohedral/hatviz, Copyright (c) 2023, Craig S. Kaplan, BSD 3-Clause; full text in tools/HATVIZ-LICENSE.txt. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.TileModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const PHI = (1 + Math.sqrt(5)) / 2, H3 = Math.sqrt(3) / 2;
const fmt = (x, d = 0) => { const s = Math.abs(x).toFixed(d), z = Number(s) === 0, p = s.split('.'); return (x < 0 && !z ? '−' : '') + p[0].replace(/\B(?=(\d{3})+$)/g, ',') + (p[1] ? '.' + p[1] : ''); };

/* ───────── plane geometry ───────── */
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], add = (a, b) => [a[0] + b[0], a[1] + b[1]], mulS = (a, k) => [a[0] * k, a[1] * k];
const cross = (a, b) => a[0] * b[1] - a[1] * b[0], dot = (a, b) => a[0] * b[0] + a[1] * b[1], len = a => Math.hypot(a[0], a[1]);
const area = P => { let s = 0; for (let i = 0; i < P.length; i++) s += cross(P[i], P[(i + 1) % P.length]); return s / 2; };
/* smallest distance between two segments */
function segDist(a, b, c, d) {
  const o = (p, q, r) => cross(sub(q, p), sub(r, p));
  if (o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0) return 0;
  const pd = (p, u, v) => { const e = sub(v, u), L = dot(e, e), t = L ? Math.max(0, Math.min(1, dot(sub(p, u), e) / L)) : 0; return len(sub(p, add(u, mulS(e, t)))); };
  return Math.min(pd(a, c, d), pd(b, c, d), pd(c, a, b), pd(d, a, b));
}
/* an outline is accepted when sides that do not share a corner stay at least tol apart and no corner folds back on itself */
function simple(P, tol = 1e-9) {
  const n = P.length;
  for (let i = 0; i < n; i++) {
    const a = P[i], b = P[(i + 1) % n], c = P[(i + 2) % n], u = sub(a, b), v = sub(c, b);
    if (len(u) < tol || len(v) < tol) return false;
    if (dot(u, v) > 0 && Math.abs(cross(u, v)) < tol * Math.max(len(u), len(v))) return false;
    for (let j = i + 2; j < n; j++) { if (i === 0 && j === n - 1) continue; if (segDist(a, b, P[j], P[(j + 1) % n]) < tol) return false; }
  }
  return true;
}
function inside(p, P) { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; }
/* interior angles in degrees of a simple outline */
function angles(P) {
  const s = area(P) > 0 ? 1 : -1, n = P.length;
  return P.map((b, i) => { const u = sub(P[(i + 1) % n], b), v = sub(P[(i + n - 1) % n], b); let t = Math.atan2(s * cross(u, v), dot(u, v)) * 180 / Math.PI; if (t < 0) t += 360; return t; });
}

/* ───────── 1. corners made of regular polygons (exact, in fractions of a turn) ───────── */
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
/* one corner of a regular n-gon is (n-2)/(2n) of a full turn; frac adds these exactly */
const frac = list => { let p = 0, q = 1; for (const n of list) { p = p * 2 * n + (n - 2) * q; q *= 2 * n; const g = gcd(p, q); p /= g; q /= g; } return [p, q]; };
const corner = n => 180 * (n - 2) / n;
const SETS = (() => { // every multiset of regular polygons whose corners make exactly one turn
  const out = [];
  (function go(list, from) {
    const [p, q] = frac(list);
    if (p === q) { out.push(list.slice()); return; } if (p > q || list.length >= 6) return;
    for (let n = from; n <= 42; n++) go(list.concat(n), n); // 3 + 7 leaves the smallest gap, 1/42 of a half turn: nothing beyond a 42-gon is needed
  })([], 3);
  return out;
})();
const canon = w => { let best = null; for (const v of [w, w.slice().reverse()]) for (let i = 0; i < v.length; i++) { const r = v.slice(i).concat(v.slice(0, i)), k = r.map(x => String(x).padStart(2, '0')).join('.'); if (best === null || k < best[0]) best = [k, r]; } return best[1]; };
const TYPES = (() => { const seen = new Map(); const perm = (l, r, f) => { if (!l.length) return f(r); const used = new Set(); l.forEach((x, i) => { if (!used.has(x)) { used.add(x); perm(l.slice(0, i).concat(l.slice(i + 1)), r.concat(x), f); } }); }; SETS.forEach(s => perm(s, [], w => { const c = canon(w); seen.set(c.join('.'), c); })); return [...seen.values()].sort((a, b) => b.length - a.length || a.join().localeCompare(b.join(), 'en', { numeric: true })); })();
/* Walk round one polygon of the corner. Each of its sides has a neighbour, and at each of its corners the two neighbours must fit
   some allowed corner. from: the corners allowed elsewhere. Returns false when no closed walk exists for some polygon at this corner. */
function walkOK(type, from) {
  const pairs = {}; from.forEach(w => w.forEach((p, i) => { const a = w[(i + w.length - 1) % w.length], b = w[(i + 1) % w.length]; (pairs[p] = pairs[p] || new Set()).add(a + ',' + b).add(b + ',' + a); }));
  return type.every((p, i) => {
    const a = type[(i + type.length - 1) % type.length], b = type[(i + 1) % type.length]; let at = new Set([b]);
    for (let k = 1; k < p; k++) { const nx = new Set(); at.forEach(x => (pairs[p] || []).forEach(q => { const [u, v] = q.split(',').map(Number); if (u === x) nx.add(v); })); at = nx; }
    return at.has(a);
  });
}
const KIND = w => { const c = canon(w), k = c.join('.'); if (!TYPES.some(t => t.join('.') === k)) return null; return !walkOK(c, TYPES) ? 'never' : walkOK(c, [c]) ? 'alone' : 'mixed'; };
/* how many of the 17 sets can still be reached by adding polygons to this list */
const reach = list => { const c = {}; list.forEach(n => { c[n] = (c[n] || 0) + 1; }); return SETS.filter(s => Object.keys(c).every(n => s.filter(x => x === Number(n)).length >= c[n])); };
/* a regular n-gon with side 1, one corner at the origin, its first side leaving at angle t (radians), body to the left */
const regular = (n, t) => { const P = [[0, 0]]; let a = t, p = [0, 0]; for (let i = 1; i < n; i++) { p = [p[0] + Math.cos(a), p[1] + Math.sin(a)]; P.push(p); a += 2 * Math.PI / n; } return P; };
/* solutions of k·108° = 360° or 180°: can corners of a regular pentagon close up, at a point or against a straight side? */
const pentagonFits = () => [360, 180].filter(t => t % 108 === 0).length;

/* ───────── 2. any quadrilateral ───────── */
/* the copy turned by half a turn about the middle of side i */
const halfTurn = (P, i) => { const m = add(P[i], P[(i + 1) % P.length]); return P.map(p => sub(m, p)); };
/* the tile and its half-turn copy, shifted by whole steps along the two diagonals */
function quadFloor(P, n) { const u = sub(P[2], P[0]), v = sub(P[3], P[1]), R = halfTurn(P, 0), out = []; for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { const t = add(mulS(u, i), mulS(v, j)); out.push({ P: P.map(p => add(p, t)), flip: 0, i, j }, { P: R.map(p => add(p, t)), flip: 1, i, j }); } return out; }

/* ───────── 3. bend the sides of a unit square ─────────
   Free sides are given as interior points [t, h]: t along the side, h outwards. Sides run 0 bottom, 1 right, 2 top, 3 left. */
const CORNERS = [[0, 0], [1, 0], [1, 1], [0, 1]];
const rot = (p, c, q) => { let d = sub(p, c); for (let k = 0; k < ((q % 4) + 4) % 4; k++) d = [-d[1], d[0]]; return add(c, d); };
const SIDE = [p => [p[0], -p[1]], p => [1 + p[1], p[0]]];
const BEND = { slide: { free: 2, per: 2 }, half: { free: 4, per: 1 }, quarter: { free: 2, per: 2 } };
function bend(rule, pts) {
  const side = [];
  if (rule === 'slide') { side[0] = pts[0].map(SIDE[0]); side[1] = pts[1].map(SIDE[1]); side[2] = side[0].map(p => add(p, [0, 1])).reverse(); side[3] = side[1].map(p => sub(p, [1, 0])).reverse(); }
  if (rule === 'half') for (let k = 0; k < 4; k++) { const a = CORNERS[k], b = CORNERS[(k + 1) % 4], e = sub(b, a), n = [e[1], -e[0]], q = pts[k].map(([t, h]) => add(add(a, mulS(e, t)), mulS(n, h))); side[k] = q.concat(q.slice().reverse().map(p => sub(add(a, b), p))); }
  if (rule === 'quarter') { side[0] = pts[0].map(SIDE[0]); side[3] = side[0].map(p => rot(p, [0, 0], 1)).reverse(); side[1] = pts[1].map(SIDE[1]); side[2] = side[1].map(p => rot(p, [1, 1], -1 + 4)).reverse(); }
  const P = []; for (let k = 0; k < 4; k++) P.push(CORNERS[k], ...side[k]);
  return P;
}
/* the copy of the outline that sits in cell (i, j) */
function bendCopy(rule, P, i, j) {
  if (rule === 'slide') return P.map(p => add(p, [i, j]));
  if (rule === 'half') { const odd = (((i + j) % 2) + 2) % 2; return P.map(p => (odd ? [1 - p[0] + i, 1 - p[1] + j] : add(p, [i, j]))); }
  /* quarter turns about the corners (even, even) and (odd, odd) of the grid; each cell gets the turn that carries those corners along */
  const a = ((i % 2) + 2) % 2, b = ((j % 2) + 2) % 2, q = a === 0 ? (b === 0 ? 0 : 3) : (b === 0 ? 1 : 2);
  return P.map(p => add(rot(p, [0.5, 0.5], q), [i, j]));
}
const FISH = [[[0.32, -0.16], [0.62, 0.12]], [[0.2, -0.1], [0.5, 0.3]]];
const START = { slide: [[[0.3, 0], [0.7, 0]], [[0.3, 0], [0.7, 0]]], half: [[[0.25, 0.16]], [[0.25, -0.14]], [[0.25, 0.12]], [[0.25, 0.18]]], quarter: [[[0.35, 0.18], [0.7, -0.08]], [[0.35, -0.12], [0.65, 0.16]]] };

/* ───────── 4. the seventeen wallpaper groups ─────────
   Operations in cell coordinates: [a, b, c, d, e, f] sends (x, y) to (ax + by + e, cx + dy + f). Three- and six-fold groups use axes at 120°. */
const I = [1, 0, 0, 1, 0, 0], O = (a, b, c, d, e = 0, f = 0) => [a, b, c, d, e, f];
const R2 = O(-1, 0, 0, -1), MX = O(-1, 0, 0, 1), MY = O(1, 0, 0, -1), P3 = [I, O(0, -1, 1, -1), O(-1, 1, -1, 0)], P4 = [I, R2, O(0, -1, 1, 0), O(0, 1, -1, 0)];
const M1 = [O(0, -1, -1, 0), O(-1, 1, 0, 1), O(1, 0, 1, -1)], M2 = [O(0, 1, 1, 0), O(1, -1, 0, -1), O(-1, 0, -1, 1)], P6 = P3.concat([R2, O(0, 1, -1, 1), O(1, -1, 1, 0)]);
const cent = l => l.concat(l.map(o => O(o[0], o[1], o[2], o[3], o[4] + 0.5, o[5] + 0.5)));
const GROUPS = {
  p1: [I], p2: [I, R2], pm: [I, MX], pg: [I, O(-1, 0, 0, 1, 0, 0.5)], cm: cent([I, MX]),
  pmm: [I, R2, MX, MY], pmg: [I, R2, O(-1, 0, 0, 1, 0.5, 0), O(1, 0, 0, -1, 0.5, 0)], pgg: [I, R2, O(-1, 0, 0, 1, 0.5, 0.5), O(1, 0, 0, -1, 0.5, 0.5)], cmm: cent([I, R2, MX, MY]),
  p4: P4, p4m: P4.concat([MX, MY, O(0, 1, 1, 0), O(0, -1, -1, 0)]), p4g: P4.concat([O(-1, 0, 0, 1, 0.5, 0.5), O(1, 0, 0, -1, 0.5, 0.5), O(0, 1, 1, 0, 0.5, 0.5), O(0, -1, -1, 0, 0.5, 0.5)]),
  p3: P3, p3m1: P3.concat(M1), p31m: P3.concat(M2), p6: P6, p6m: P6.concat(M1, M2),
};
const NAMES = Object.keys(GROUPS), HEX = new Set(['p3', 'p3m1', 'p31m', 'p6', 'p6m']);
/* the drawn cell: 120° for the three- and six-fold groups, square for four-fold, slanted for p1 and p2, a rectangle otherwise */
const cellOf = g => (HEX.has(g) ? [[1, 0], [-0.5, H3]] : g[1] === '4' ? [[1, 0], [0, 1]] : g === 'p1' || g === 'p2' ? [[1, 0], [0.28, 0.86]] : [[1.16, 0], [0, 0.82]]);
const apply = (o, p) => [o[0] * p[0] + o[1] * p[1] + o[4], o[2] * p[0] + o[3] * p[1] + o[5]];
const toXY = (cell, p) => [cell[0][0] * p[0] + cell[1][0] * p[1], cell[0][1] * p[0] + cell[1][1] * p[1]];
const toUV = (cell, q) => { const [a, b] = cell, D = cross(a, b); return [cross(q, b) / D, cross(a, q) / D]; };
const fold = [4, 1, 2, 3, 6];
/* mirrors and turning centres to draw: found from the operations themselves, in one cell */
function marks(g) {
  const cell = cellOf(g), out = { centres: [], mirrors: [], glides: [] }, key = new Set();
  for (const o of GROUPS[g]) for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) {
    const a = [o[0], o[1], o[2], o[3]], t = [o[4] + i, o[5] + j], det = a[0] * a[3] - a[1] * a[2], tr = a[0] + a[3];
    if (det === 1 && tr !== 2) { // rotation: solve (1 - A)c = t
      const m = [1 - a[0], -a[1], -a[2], 1 - a[3]], D = m[0] * m[3] - m[1] * m[2], c = [(t[0] * m[3] - m[1] * t[1]) / D, (m[0] * t[1] - m[2] * t[0]) / D], n = { '-2': 2, '-1': 3, 0: 4, 1: 6 }[tr];
      if (c[0] < -1e-9 || c[0] > 1 - 1e-9 || c[1] < -1e-9 || c[1] > 1 - 1e-9) continue; const k = c.map(x => x.toFixed(4)).join(), was = out.centres.find(z => z.k === k); if (was) was.n = Math.max(was.n, n); else out.centres.push({ k, c, n });
    } else if (det === -1) { // reflection or glide: the axis passes through half the shift; the part of the shift along the axis tells them apart
      const twice = [a[0] * t[0] + a[1] * t[1] + t[0], a[2] * t[0] + a[3] * t[1] + t[1]], pure = Math.abs(twice[0]) + Math.abs(twice[1]) < 1e-9; // applying it twice moves by this much
      let d = [a[0] + 1, a[2]]; if (Math.abs(d[0]) + Math.abs(d[1]) < 1e-9) d = [a[1], a[3] + 1]; const xy = toXY(cell, d), L = len(xy), dir = mulS(xy, 1 / L), at = toXY(cell, mulS(t, 0.5));
      const n0 = [-dir[1], dir[0]], off = dot(at, n0), s = dir[0] < -1e-9 || (Math.abs(dir[0]) < 1e-9 && dir[1] < 0) ? -1 : 1, id = [dir[0] * s, dir[1] * s, off * s].map(x => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(4)).join();
      const list = pure ? out.mirrors : out.glides; if (!key.has(pure + id)) { key.add(pure + id); list.push({ id, at: mulS(n0, off), dir }); }
    }
  }
  out.glides = out.glides.filter(x => !out.mirrors.some(m => m.id === x.id)); return out;
}

/* ───────── 5. Penrose rhombs, cut into halves (Robinson triangles) ─────────
   A triangle is [kind, a, b, c]: kind 0 is half a thin rhomb (corner of 36° at a), kind 1 half a wide one (108° at a). */
function penroseStart() { const T = []; for (let i = 0; i < 10; i++) { let b = [Math.cos((2 * i - 1) * Math.PI / 10), Math.sin((2 * i - 1) * Math.PI / 10)], c = [Math.cos((2 * i + 1) * Math.PI / 10), Math.sin((2 * i + 1) * Math.PI / 10)]; if (i % 2 === 0) [b, c] = [c, b]; T.push([0, [0, 0], b, c]); } return T; }
const mix = (a, b) => [a[0] + (b[0] - a[0]) / PHI, a[1] + (b[1] - a[1]) / PHI];
function penroseStep(T) { const out = []; for (const [k, a, b, c] of T) { if (k === 0) { const p = mix(a, b); out.push([0, c, p, b], [1, p, c, a]); } else { const q = mix(b, a), r = mix(b, c); out.push([1, r, c, a], [1, q, r, b], [0, r, q, a]); } } return out; }
const penrose = n => { let T = penroseStart(); for (let i = 0; i < n; i++) T = penroseStep(T); return T; };
/* halves of thin and wide rhombs after n rounds, from the 2 × 2 table alone */
const penroseCount = n => { let t = 10, w = 0; for (let i = 0; i < n; i++) [t, w] = [t + w, t + 2 * w]; return [t, w]; };

/* ───────── 6. the hat ───────── */
const hx = (x, y) => [x + 0.5 * y, H3 * y];
const HAT = [[0, 0], [-1, -1], [0, -2], [2, -2], [2, -1], [4, -2], [5, -1], [4, 0], [3, 0], [2, 2], [0, 3], [0, 2], [-1, 2]];
/* the same outline with the straight corner added on its long side: 14 sides, alternately of kinds a and b in pairs */
const HAT14 = [[0, 0], [-1, -1], [0, -2], [1, -2], [2, -2], [2, -1], [4, -2], [5, -1], [4, 0], [3, 0], [2, 2], [0, 3], [0, 2], [-1, 2]];
const mm = (A, B) => [A[0] * B[0] + A[1] * B[3], A[0] * B[1] + A[1] * B[4], A[0] * B[2] + A[1] * B[5] + A[2], A[3] * B[0] + A[4] * B[3], A[3] * B[1] + A[4] * B[4], A[3] * B[2] + A[4] * B[5] + A[5]];
const inv = T => { const d = T[0] * T[4] - T[1] * T[3]; return [T[4] / d, -T[1] / d, (T[1] * T[5] - T[2] * T[4]) / d, -T[3] / d, T[0] / d, (T[2] * T[3] - T[0] * T[5]) / d]; };
const at = (T, p) => [T[0] * p[0] + T[1] * p[1] + T[2], T[3] * p[0] + T[4] * p[1] + T[5]];
const seg = (p, q) => [q[0] - p[0], p[1] - q[1], p[0], q[1] - p[1], q[0] - p[0], p[1]];
const match = (a, b, c, d) => mm(seg(c, d), inv(seg(a, b)));
const turnAt = (p, w) => { const c = Math.cos(w), s = Math.sin(w); return mm(mm([1, 0, p[0], 0, 1, p[1]], [c, -s, 0, s, c, 0]), [1, 0, -p[0], 0, 1, -p[1]]); };
const cut = (p, q, r, s) => { const d = (s[1] - r[1]) * (q[0] - p[0]) - (s[0] - r[0]) * (q[1] - p[1]), u = ((s[0] - r[0]) * (p[1] - r[1]) - (s[1] - r[1]) * (p[0] - r[0])) / d; return [p[0] + u * (q[0] - p[0]), p[1] + u * (q[1] - p[1])]; };
const RULES = [['H'], [0, 0, 'P', 2], [1, 0, 'H', 2], [2, 0, 'P', 2], [3, 0, 'H', 2], [4, 4, 'P', 2], [0, 4, 'F', 3], [2, 4, 'F', 3], [4, 1, 3, 2, 'F', 0], [8, 3, 'H', 0], [9, 2, 'P', 0], [10, 2, 'H', 0], [11, 4, 'P', 2], [12, 0, 'H', 2], [13, 0, 'F', 3], [14, 2, 'F', 1], [15, 3, 'H', 4], [8, 2, 'F', 1], [17, 3, 'H', 0], [18, 2, 'P', 0], [19, 2, 'H', 2], [20, 4, 'F', 3], [20, 0, 'P', 2], [22, 0, 'H', 2], [23, 4, 'F', 3], [23, 0, 'F', 3], [16, 0, 'P', 2], [9, 4, 0, 2, 'T', 2], [4, 0, 'F', 3]];
const PARTS = { H: [0, 9, 16, 27, 26, 6, 1, 8, 10, 15], P: [7, 2, 3, 4, 28], F: [21, 20, 22, 23, 24, 25], T: [11] };
function hatStart() {
  const O13 = HAT.map(p => hx(p[0], p[1])), h = H3, half = (x, y) => [0.5, 0, x, 0, 0.5, y], tilt = mm([1, 0, 0, 0, 1, 2 * h], mm([0.5, h, 0, -h, 0.5, 0], half(0, 0)));
  const oH = [[0, 0], [4, 0], [4.5, h], [2.5, 5 * h], [1.5, 5 * h], [-0.5, h]];
  return {
    H: { shape: oH, kids: [[match(O13[5], O13[7], oH[5], oH[0]), 'hat'], [match(O13[9], O13[11], oH[1], oH[2]), 'hat'], [match(O13[5], O13[7], oH[3], oH[4]), 'hat'], [mm([1, 0, 2.5, 0, 1, h], mm([-0.5, -h, 0, h, -0.5, 0], [0.5, 0, 0, 0, -0.5, 0])), 'hat']] },
    T: { shape: [[0, 0], [3, 0], [1.5, 3 * h]], kids: [[half(0.5, h), 'hat']] },
    P: { shape: [[0, 0], [4, 0], [3, 2 * h], [-1, 2 * h]], kids: [[half(1.5, h), 'hat'], [tilt, 'hat']] },
    F: { shape: [[0, 0], [3, 0], [3.5, h], [3, 2 * h], [-1, 2 * h]], kids: [[half(1.5, h), 'hat'], [tilt, 'hat']] },
  };
}
function hatStep(S) {
  const C = [], id = [1, 0, 0, 0, 1, 0], P = (n, i) => at(C[n][0], C[n][1].shape[i]);
  for (const r of RULES) {
    if (r.length === 1) { C.push([id, S[r[0]]]); continue; }
    const four = r.length === 4, g = S[four ? r[2] : r[4]], e = four ? r[3] : r[5], m = g.shape.length;
    const p = four ? P(r[0], (r[1] + 1) % C[r[0]][1].shape.length) : P(r[2], r[3]), q = P(r[0], r[1]);
    C.push([match(g.shape[e], g.shape[(e + 1) % m], p, q), g]);
  }
  const b1 = P(8, 2), b2 = P(21, 2), rb = at(turnAt(b1, -2 * Math.PI / 3), b2), p72 = P(7, 2), p252 = P(25, 2), l = cut(b1, rb, P(6, 2), p72), w60 = v => { const c = 0.5, s = -H3; return [c * v[0] - s * v[1], s * v[0] + c * v[1]]; };
  let w = w60(sub(P(6, 2), l)); const oH = [l, b1, add(b1, w), P(14, 2)]; w = w60(w); oH.push(sub(oH[3], w), P(6, 2));
  const oP = [p72, add(p72, sub(b1, l)), b1, l], oF = [b2, P(24, 2), P(25, 0), p252, add(p252, sub(l, b1))], A = oH[2], B = add(oH[1], sub(oH[4], oH[5])), oT = [B, at(turnAt(B, -Math.PI / 3), A), A];
  const mk = (shape, k) => ({ shape, kids: PARTS[k].map(i => C[i]) });
  return { H: mk(oH, 'H'), T: mk(oT, 'T'), P: mk(oP, 'P'), F: mk(oF, 'F') };
}
/* hats of an H cluster after n rounds, as whole numbers on the kite grid: { o: [a, b, c, d], t: [x, y] } in hx coordinates, m = 1 for a mirror image */
function hats(n) {
  let S = hatStart(); for (let i = 0; i < n; i++) S = hatStep(S);
  const list = []; (function go(g, T) { for (const [M, k] of g.kids) { const Q = mm(T, M); if (k === 'hat') list.push(Q); else go(k, Q); } })(S.H, [1, 0, 0, 0, 1, 0]);
  /* put the first hat upright at the origin and scale to unit kites; every other hat then falls on whole numbers */
  const N = inv(list[0]), un = p => [p[0] - p[1] / (2 * H3), p[1] / H3]; let err = 0; const R = x => { const r = Math.round(x); err = Math.max(err, Math.abs(x - r)); return r + 0; };
  const out = list.map(Q => { const T = mm(N, Q), t = un(at(T, [0, 0])), a = un(at(T, hx(1, 0))), b = un(at(T, hx(0, 1))), t0 = [R(t[0]), R(t[1])], o = [R(a[0]) - t0[0], R(b[0]) - t0[0], R(a[1]) - t0[1], R(b[1]) - t0[1]]; return { o, t: t0, m: o[0] * o[3] - o[1] * o[2] < 0 ? 1 : 0 }; });
  /* the cluster's first hat may itself be a mirror image: the rare kind is called the mirror image */
  if (out.filter(x => x.m).length * 2 > out.length) out.forEach(x => { x.m = 1 - x.m; });
  out.err = err; return out;
}
const hatPt = (x, p) => [x.o[0] * p[0] + x.o[1] * p[1] + x.t[0], x.o[2] * p[0] + x.o[3] * p[1] + x.t[1]];
const hatPoly = x => HAT14.map(p => hatPt(x, p));
const hatCount = n => { let v = { H: 1, T: 0, P: 0, F: 0 }; const K = { H: { H: 3, T: 1, P: 3, F: 3 }, T: { H: 1, T: 0, P: 0, F: 0 }, P: { H: 2, T: 0, P: 1, F: 2 }, F: { H: 2, T: 0, P: 1, F: 3 } }; for (let i = 0; i < n; i++) { const u = { H: 0, T: 0, P: 0, F: 0 }; for (const k in v) for (const j in u) u[j] += v[k] * K[k][j]; v = u; } return { all: 4 * v.H + v.T + 2 * v.P + 2 * v.F, mirror: v.H }; };
/* side vectors split by kind: a-sides are 1 long on the hat, b-sides √3 */
const kindOf = v => (Math.abs(v[0] * v[0] + v[0] * v[1] + v[1] * v[1] - 1) < 1e-9 ? 0 : 1);
/* For Tile(a, b): every corner of the patch as a·A + b·B, found by walking along sides from the first hat. */
function hatFamily(list) {
  const pos = new Map(), key = p => p[0] + ',' + p[1], polys = list.map(hatPoly), byPt = new Map(); let bad = 0;
  polys.forEach((P, i) => P.forEach(p => { const k = key(p); if (!byPt.has(k)) byPt.set(k, []); byPt.get(k).push(i); }));
  const done = new Uint8Array(list.length), queue = [0]; done[0] = 1; pos.set(key(polys[0][0]), [0, 0, 0, 0]);
  while (queue.length) {
    const i = queue.shift(), P = polys[i], n = P.length; let s = P.findIndex(p => pos.has(key(p)));
    for (let k = 0; k < n; k++) { const p = P[(s + k) % n], q = P[(s + k + 1) % n], v = sub(q, p), w = pos.get(key(p)), r = kindOf(v) === 0 ? [w[0] + v[0], w[1] + v[1], w[2], w[3]] : [w[0], w[1], w[2] + v[0], w[3] + v[1]], o = pos.get(key(q)); if (!o) pos.set(key(q), r); else if (o.some((x, j) => x !== r[j])) bad++; }
    P.forEach(p => byPt.get(key(p)).forEach(j => { if (!done[j]) { done[j] = 1; queue.push(j); } }));
  }
  return { polys: polys.map(P => P.map(p => pos.get(key(p)))), bad, left: list.length - done.reduce((a, b) => a + b, 0) };
}
/* a: length of the short kind of side, b: of the long kind */
const famXY = (r, a, b) => { const p = hx(r[0], r[1]), q = hx(r[2], r[3]), k = b / Math.sqrt(3); return [a * p[0] + k * q[0], a * p[1] + k * q[1]]; };
/* Try every shift that puts the middle hat on another hat turned the same way. Tiles counted: those within R of the middle; shifts up to R, with R small enough that no shifted tile leaves the patch (tested). */
function shifts(list) {
  const xy = list.map(x => hx(x.t[0], x.t[1])), key = x => x.o.join() + '|' + x.t.join(), have = new Set(list.map(key));
  const c0 = xy.reduce((a, p) => add(a, p), [0, 0]).map(v => v / list.length), far = Math.sqrt(list.length * 8 * Math.sqrt(3) / Math.PI); // radius of a disc of the same area; a hat has area 8√3
  let mid = 0; xy.forEach((p, i) => { if (len(sub(p, c0)) < len(sub(xy[mid], c0))) mid = i; });
  const R = far * 0.38, win = list.filter((x, i) => len(sub(xy[i], xy[mid])) < R), out = [];
  list.forEach((x, i) => { const d = len(sub(xy[i], xy[mid])); if (i === mid || d > R || x.o.join() !== list[mid].o.join()) return; const s = sub(x.t, list[mid].t); out.push({ s, n: win.filter(w => have.has(w.o.join() + '|' + add(w.t, s).join())).length }); });
  out.sort((a, b) => b.n - a.n || len(hx(a.s[0], a.s[1])) - len(hx(b.s[0], b.s[1]))); return { win, all: win.length, mid: list[mid], list: out, R };
}

return { PHI, H3, fmt, sub, add, mulS, cross, dot, len, area, segDist, simple, inside, angles, frac, corner, SETS, TYPES, canon, KIND, walkOK, reach, regular, pentagonFits, halfTurn, quadFloor, CORNERS, BEND, bend, bendCopy, FISH, START,
  GROUPS, NAMES, HEX, cellOf, apply, toXY, toUV, marks, penrose, penroseStep, penroseCount, hx, HAT, HAT14, hats, hatPt, hatPoly, hatCount, hatFamily, famXY, shifts };
});
