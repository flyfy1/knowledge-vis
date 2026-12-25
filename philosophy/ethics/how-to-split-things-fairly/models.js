/* How to split things fairly: the page's models. Cakes use exact fractions, so a tie is a tie. Loaded by the page and by tests/models.cjs. */
(function (root) {
'use strict';
const fmt = (x, d = 0) => { const s = Number(x).toFixed(d); return /^-0(\.0+)?$/.test(s) ? s.slice(1) : s; };

/* ───────── exact fractions ───────── */
const gcd = (a, b) => { while (b) { [a, b] = [b, a % b]; } return a < 0n ? -a : a; };
const Q = (n, d = 1) => { n = BigInt(n); d = BigInt(d); if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; return { n: n / g, d: d / g }; };
const add = (a, b) => Q(a.n * b.d + b.n * a.d, a.d * b.d), sub = (a, b) => Q(a.n * b.d - b.n * a.d, a.d * b.d);
const mul = (a, b) => Q(a.n * b.n, a.d * b.d), div = (a, b) => Q(a.n * b.d, a.d * b.n);
const cmp = (a, b) => { const x = a.n * b.d - b.n * a.d; return x > 0n ? 1 : x < 0n ? -1 : 0; };
const num = a => Number(a.n) / Number(a.d), min = (a, b) => (cmp(a, b) <= 0 ? a : b), max = (a, b) => (cmp(a, b) >= 0 ? a : b), ZERO = Q(0);

/* ───────── a cake is the line from 0 to k; a taste is k whole numbers, one per slice; a piece is a list of [from, to] ───────── */
const whole = t => [[ZERO, Q(t.length)]];
const total = t => t.reduce((s, w) => s + w, 0);
function value(t, piece) {                                            // in the taste's own points
  let s = ZERO;
  for (const [a, b] of piece) for (let i = 0; i < t.length; i++) { const l = max(a, Q(i)), r = min(b, Q(i + 1)); if (t[i] && cmp(r, l) > 0) s = add(s, mul(Q(t[i]), sub(r, l))); }
  return s;
}
function cut(t, piece, want) {                                        // [left part worth `want` to t, the rest]
  const left = [], right = []; let need = want;
  for (const [a, b] of piece) {
    let x = a;
    for (let i = 0; i < t.length && cmp(need, ZERO) > 0; i++) {
      const r = min(b, Q(i + 1)); if (cmp(r, x) <= 0) continue;
      const v = mul(Q(t[i]), sub(r, x));
      if (cmp(v, need) <= 0) { need = sub(need, v); x = r; } else { x = add(x, div(need, Q(t[i]))); need = ZERO; }
    }
    if (cmp(x, a) > 0) left.push([a, x]); if (cmp(b, x) > 0) right.push([x, b]);
  }
  return [left, right];
}
const share = (t, piece) => div(value(t, piece), Q(total(t)));
const table = (tastes, pieces) => tastes.map(t => pieces.map(p => share(t, p)));      // row: whose measure; column: whose piece
const envies = m => { const out = []; m.forEach((r, i) => r.forEach((x, j) => { if (cmp(x, r[i]) > 0) out.push([i, j]); })); return out; };
const best = (t, ps, idx) => idx.reduce((b, i) => (cmp(value(t, ps[i]), value(t, ps[b])) > 0 ? i : b), idx[0]);

/* Banach and Knaster's last diminisher for three. Every step records who holds what so far. */
function lastDiminisher(ts) {
  const steps = [], own = [[], [], []], snap = (k, who, extra) => steps.push({ k, who, own: own.map(p => p.slice()), ...extra });
  const third = i => Q(total(ts[i]), 3); let [p] = cut(ts[0], whole(ts[0]), third(0)), last = 0, cuts = 1;
  snap('cut', 0, { on: p });
  for (const i of [1, 2]) { if (cmp(value(ts[i], p), third(i)) > 0) { [p] = cut(ts[i], p, third(i)); last = i; cuts++; snap('trim', i, { on: p }); } else snap('pass', i, { on: p }); }
  own[last] = p; snap('take', last, { on: p });
  const end = p.length ? p[p.length - 1][1] : ZERO, rest = [[end, Q(ts[0].length)]], [a, b] = [0, 1, 2].filter(i => i !== last);
  const h = cut(ts[a], rest, div(value(ts[a], rest), Q(2))); cuts++; snap('halve', a, { parts: h });
  const c = best(ts[b], h, [0, 1]); own[b] = h[c]; own[a] = h[1 - c]; snap('choose', b, { other: a });
  return { steps, pieces: own, cuts, table: table(ts, own) };
}

/* Selfridge and Conway, three people, as printed in Brams and Taylor (1995). */
function selfridgeConway(ts) {
  const steps = [], own = [[], [], []], snap = (k, who, extra) => steps.push({ k, who, own: own.map(p => p.slice()), ...extra });
  const thirds = (t, piece) => { const v = value(t, piece), a = cut(t, piece, div(v, Q(3))), b = cut(t, a[1], div(v, Q(3))); return [a[0], b[0], b[1]]; };
  const ps = thirds(ts[0], whole(ts[0])); let cuts = 2, left = null, trimmed = -1; snap('three', 0, { parts: ps.slice() });
  const v = ps.map(p => value(ts[1], p)), o = [0, 1, 2].sort((a, b) => cmp(v[b], v[a]) || a - b);
  if (cmp(v[o[0]], v[o[1]]) > 0) { trimmed = o[0]; const c = cut(ts[1], ps[trimmed], v[o[1]]); ps[trimmed] = c[0]; left = c[1]; cuts++; snap('level', 1, { parts: ps.slice(), left }); } else snap('tie', 1, { parts: ps.slice() });
  let free = [0, 1, 2]; const take = (i, j) => { own[i] = own[i].concat(ps[j]); free = free.filter(x => x !== j); };
  const c3 = best(ts[2], ps, free); take(2, c3); const c2 = trimmed >= 0 && free.includes(trimmed) ? trimmed : best(ts[1], ps, free); take(1, c2); take(0, free[0]); snap('pick', 2, { left });
  if (left) {
    const T = c3 === trimmed ? 2 : 1, U = 3 - T, ls = thirds(ts[U], left); cuts += 2; snap('crumbs', U, { parts: ls, left });
    let f = [0, 1, 2]; for (const i of [T, 0, U]) { const j = best(ts[i], ls, f); f = f.filter(x => x !== j); own[i] = own[i].concat(ls[j]); } snap('last', T, { third: U });
  }
  return { steps, pieces: own, cuts, table: table(ts, own) };
}
const TASTES = { mixed: [[1, 1, 1, 1, 1, 1], [3, 3, 1, 1, 2, 2], [1, 1, 2, 4, 3, 1]], same: [[1, 2, 3, 3, 2, 1], [1, 2, 3, 3, 2, 1], [1, 2, 3, 3, 2, 1]], apart: [[4, 4, 1, 1, 1, 1], [1, 1, 4, 4, 1, 1], [1, 1, 1, 1, 4, 4]] };

/* ───────── lab 1: a cake of four quarters, 100 units long, tastes in per cent ───────── */
const YOU = [50, 25, 15, 10], OTHERS = { same: [50, 25, 15, 10], choc: [10, 10, 60, 20], nuts: [10, 15, 25, 50] };
const leftOf = (w, x) => { let s = 0; w.forEach((p, i) => { s += p * Math.max(0, Math.min(25, x - 25 * i)); }); return s / 25; };     // per cent of the cake's value left of x
const halfAt = w => { let s = 0; for (let i = 0; i < w.length; i++) { if (s + w[i] >= 50) return 25 * i + 25 * (50 - s) / w[i]; s += w[i]; } return 100; };
function cutChoose(x, other) {
  const w = OTHERS[other], a = leftOf(YOU, x), b = leftOf(w, x), tie = Math.abs(b - 50) < 1e-9, takesLeft = b > 50, worst = Math.min(a, 100 - a);
  return { left: a, theirLeft: b, tie, takesLeft, you: tie ? worst : takesLeft ? 100 - a : a, they: Math.max(b, 100 - b), worst };
}

/* ───────── lab 3: things that cannot be cut ───────── */
const all = (n, m) => { const out = []; for (let k = 0; k < n ** m; k++) { const a = []; let x = k; for (let j = 0; j < m; j++) { a.push(x % n); x = Math.floor(x / n); } out.push(a.reverse()); } return out; };
function judge(V, list = all(V.length, V[0].length)) {                // V[person][thing]; list of who gets each thing
  const n = V.length, sum = V.map(total), got = list.map(a => { const g = V.map(() => new Array(n).fill(0)); a.forEach((o, j) => { for (let i = 0; i < n; i++) g[i][o] += V[i][j]; }); return g; });
  const own = got.map(g => g.map((r, i) => r[i])), uniq = [...new Map(own.map(u => [u.join(), u])).values()], bad = new Set(uniq.filter(u => uniq.some(w => w !== u && w.every((x, i) => x >= u[i]))).map(u => u.join()));
  return list.map((a, k) => ({ a, got: got[k], own: own[k], enough: own[k].every((x, i) => x * n >= sum[i]), noenvy: got[k].every((r, i) => r.every(x => x <= r[i])), equal: own[k].every((x, i) => x * sum[0] === own[k][0] * sum[i]), nowaste: !bad.has(own[k].join()) }));
}
const NOTIONS = ['enough', 'noenvy', 'equal', 'nowaste'];
const HOUSES = { h1: [[1, 1, 4, 4], [1, 1, 4, 4], [2, 2, 3, 3]], h2: [[1, 1, 3, 5], [1, 1, 4, 4], [2, 2, 3, 3]], h3: [[1, 1, 3, 5], [1, 3, 4, 2], [1, 3, 4, 2]], h4: [[1, 1, 4, 4], [1, 1, 4, 4], [2, 2, 1, 5]], h5: [[1, 1, 1, 7], [1, 1, 1, 7], [1, 1, 1, 7]] };      // bicycle, lamp, sofa, piano: ten points each

/* ───────── rent: what a room is worth minus its price (quasi-linear), whole euros ───────── */
const PERMS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
const likes = (V, p) => V.map(r => { const g = r.map((v, j) => v - p[j]), m = Math.max(...g); return g.map((x, j) => (x === m ? j : -1)).filter(j => j >= 0); });
const settle = (V, p) => { const L = likes(V, p); return PERMS.find(s => s.every((room, i) => L[i].includes(room))) || null; };                        // room of each person, or null
const RENT = 3000, FLATS = { differ: [[1500, 900, 600], [1100, 1200, 700], [1200, 800, 1000]], big: [[1800, 700, 500], [1400, 1000, 600], [1300, 800, 900]], alike: [[1400, 900, 700], [1400, 900, 700], [1400, 900, 700]] };
/* two rooms: the one who values the first room more gets it; every price between the two values leaves no envy; the page's rule takes the middle */
function twoRooms(a, b, rent = 1000) { const lo = Math.min(a, b), hi = Math.max(a, b), price = (lo + hi) / 2; return { lo, hi, price, aFirst: a >= b, aPays: a >= b ? price : rent - price }; }
const lieGain = (say, a = 700, b = 600, rent = 1000) => { const net = r => (r.aFirst ? a : rent - a) - r.aPays; return net(twoRooms(say, b, rent)) - net(twoRooms(a, b, rent)); };

/* ───────── shared costs and shared credit ───────── */
const perms = n => { if (n === 1) return [[0]]; const out = []; for (const p of perms(n - 1)) for (let i = 0; i <= p.length; i++) out.push([...p.slice(0, i), n - 1, ...p.slice(i)]); return out; };
function shapley(v, n) {                                              // v takes a bit mask
  const all = perms(n), rows = all.map(o => { let m = 0; const add = new Array(n).fill(0); for (const i of o) { add[i] = v(m | 1 << i) - v(m); m |= 1 << i; } return { o, add }; });
  return { rows, value: rows.reduce((s, r) => s.map((x, i) => x + r.add[i] / rows.length), new Array(n).fill(0)) };
}
const ride = c => m => c.reduce((s, x, i) => (m >> i & 1 ? Math.max(s, x) : s), 0);
const legs = c => c.map((_, i) => { let s = 0; for (let k = 0; k <= i; k++) s += (c[k] - (k ? c[k - 1] : 0)) / (c.length - k); return s; });       // c in rising order: each leg shared by those still aboard
function fare(c, rule) {
  const t = c[c.length - 1], sum = total(c), pay = rule === 'even' ? c.map(() => t / c.length) : rule === 'far' ? c.map(x => t * x / sum) : legs(c);
  const v = ride(c), over = []; for (let m = 1; m < (1 << c.length) - 1; m++) { const p = pay.reduce((s, x, i) => (m >> i & 1 ? s + x : s), 0); if (p > v(m) + 1e-9) over.push(m); }
  return { pay, total: t, over };                                     // over: groups that would pay less in a taxi of their own
}

/* ───────── too little to go round ───────── */
const equalUpTo = (E, caps) => { const out = caps.map(() => 0); let left = E, on = caps.map((_, i) => i).filter(i => caps[i] > 0); while (left > 1e-9 && on.length) { const step = Math.min(left / on.length, ...on.map(i => caps[i] - out[i])); on.forEach(i => { out[i] += step; }); left -= step * on.length; on = on.filter(i => caps[i] - out[i] > 1e-9); } return out; };
const garment = (E, a, b) => { const ca = Math.max(0, E - b), cb = Math.max(0, E - a), mid = (E - ca - cb) / 2; return [ca + mid, cb + mid]; };
function claims(E, d, rule) {
  const D = total(d); if (rule === 'share') return d.map(x => E * x / D); if (rule === 'heads') return equalUpTo(E, d);
  return E <= D / 2 ? equalUpTo(E, d.map(x => x / 2)) : equalUpTo(D - E, d.map(x => x / 2)).map((l, i) => d[i] - l);
}

/* results of the full enumerations in tests/models.cjs, which recomputes them on every run */
const COUNTS = { cakes: 117649, cakesWithEnvy: 108893, homes: 102340, homesNotEnough: 24786, homesAllFour: 6012 };

const api = { COUNTS,  fmt, Q, cmp, num, value, share, cut, table, envies, lastDiminisher, selfridgeConway, TASTES, YOU, OTHERS, leftOf, halfAt, cutChoose, all, judge, NOTIONS, HOUSES, likes, settle, PERMS, RENT, FLATS, twoRooms, lieGain, perms, shapley, ride, legs, fare, garment, claims, total };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.FairModels = api;
})(typeof window !== 'undefined' ? window : globalThis);
