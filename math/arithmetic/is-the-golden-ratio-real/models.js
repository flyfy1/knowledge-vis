/* Is the golden ratio real? Models with no text. Shared by the page, bindings.cjs, tools/ and tests/. */
(function (root, make) { const M = make(); if (typeof module === 'object' && module.exports) module.exports = M; else root.GoldenModels = M; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const PHI = (1 + Math.sqrt(5)) / 2, TAU = 2 * Math.PI, GOLDEN = 360 * (2 - PHI);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const fmt = (x, d = 0) => { const s = Number(x).toFixed(d).replace(/^-(0(?:\.0+)?)$/, '$1'); const [a, b] = s.split('.'); return a.replace(/\B(?=(\d{3})+(?!\d))/g, ',').replace('-', '−') + (b ? '.' + b : ''); };
const fold = a => { const x = ((a % 360) + 360) % 360; return Math.min(x, 360 - x); };

/* ch2: how closely fractions p/q can hug a number: smallest q² × |x − p/q| for 1 ≤ q ≤ Q */
function closest(x, Q = 1000) { let best = null; for (let q = 1; q <= Q; q++) { const p = Math.round(x * q), s = q * q * Math.abs(x - p / q); if (!best || s < best.s) best = { p, q, s }; } return best; }

/* ch3: add the last two, from any start */
function addup(a, b, n = 12) { const s = [a, b]; while (s.length < n) s.push(s[s.length - 1] + s[s.length - 2]); const r = s.slice(1).map((v, i) => v / s[i]); return { s, r, err: r.map(v => v - PHI) }; }

/* ch5: Vogel's seed head. Seed n sits at radius √n and angle n × turn (degrees) */
function seeds(turn, N) { const P = []; for (let n = 1; n <= N; n++) { const r = Math.sqrt(n), a = n * turn * TAU / 360; P.push([r * Math.cos(a), r * Math.sin(a)]); } return P; }
/* families of spirals: the two index steps m whose seeds lie closest to the outermost seed */
function families(turn, N) {
  const P = seeds(turn, N), top = Math.min(N - 1, 160), D = [];
  for (let m = 1; m <= top; m++) D.push([Math.hypot(P[N - 1][0] - P[N - 1 - m][0], P[N - 1][1] - P[N - 1 - m][1]), m]);
  D.sort((a, b) => a[0] - b[0]);
  return { a: Math.min(D[0][1], D[1][1]), b: Math.max(D[0][1], D[1][1]), near: D[0][0] };
}
/* tightest gap between any two seeds in the outer part (from seed 51 on), in units where the average seed owns an area of π */
function gap(turn, N, from = 51) {
  const P = seeds(turn, N); let m = Infinity;
  for (let i = from - 1; i < N; i++) for (let j = Math.max(from - 1, i - 250); j < i; j++) { const x = P[i][0] - P[j][0], y = P[i][1] - P[j][1], d = x * x + y * y; if (d < m) m = d; }
  return Math.sqrt(m);
}
function simplest(turn, Q = 12, tol = 0.004) { const x = turn / 360; for (let q = 1; q <= Q; q++) { const p = Math.round(x * q); if (p > 0 && Math.abs(x - p / q) < tol / q) return { p, q }; } return null; }

/* ch6: buds on a growing tip, after Douady & Couder. Growth per bud G; each new bud goes on the unit circle where the summed push
   1/d³ of the earlier buds is weakest; older buds move out by e^G. start: slow = G falls from 1; other = from 0.2; sudden = no lead-in.
   For checks only: `force` lays the first n buds at a fixed turn, `hold` keeps G at its first value for that many buds. */
const START = { slow: { G0: 1, tau: 6 }, other: { G0: 0.2, tau: 20 }, sudden: { G0: null, tau: 6 } };
function grow(o) {
  const p = Object.assign({ G: 0.1, start: 'slow', N: 120, cut: 40, pow: 3, hold: 0, force: { n: 0, turn: 0 } }, o), st = p.lead || START[p.start], G0 = st.G0 == null ? p.G : st.G0;
  const th = [0], at = [0], div = []; let S = 0;
  for (let n = 1; n < p.N; n++) {
    S += p.G + (G0 - p.G) * Math.exp(-Math.max(0, n - p.hold) / st.tau);
    if (n < p.force.n) { th.push(th[n - 1] + p.force.turn * TAU / 360); at.push(S); div.push(p.force.turn); continue; }
    const Q = []; for (let k = n - 1; k >= 0; k--) { const r = Math.exp(S - at[k]); if (r > p.cut) break; Q.push([r * Math.cos(th[k]), r * Math.sin(th[k])]); }
    const E = a => { const x = Math.cos(a), y = Math.sin(a); let e = 0; for (const q of Q) { const u = q[0] - x, v = q[1] - y, d2 = u * u + v * v + 1e-9; e += p.pow === 3 ? 1 / (d2 * Math.sqrt(d2)) : Math.pow(d2, -p.pow / 2); } return e; };
    const K = 720; let b = 0, be = Infinity;
    for (let i = 0; i < K; i++) { const a = i * TAU / K + 1e-4, e = E(a); if (e < be) { be = e; b = a; } }
    for (let h = TAU / K, j = 0; j < 40; j++) { const l = E(b - h / 2), r = E(b + h / 2); if (l < be && l <= r) { b -= h / 2; be = l; } else if (r < be) { b += h / 2; be = r; } else h /= 2; }
    let d = ((b - th[n - 1]) * 360 / TAU) % 360; if (d < 0) d += 360;
    th.push(b); at.push(S); div.push(d);
  }
  // left- and right-handed spirals are mirror images: report the hand whose settled angle is below 180°
  const sense = div.slice(-20).reduce((s, x) => s + x, 0) / Math.min(20, div.length) > 180 + 1e-6 ? -1 : 1, turn = div.map(d => (sense < 0 ? 360 - d : d));
  const tail = turn.slice(-20), mean = tail.reduce((s, x) => s + x, 0) / tail.length, spread = Math.max(...tail) - Math.min(...tail);
  return { p, th: th.map(a => sense * a), rad: at.map(s => Math.exp(S - s)), turn, last: mean, spread, steady: spread < 2 };
}
/* the two families of spirals at the edge of the tip, from the nearest earlier buds of the newest one */
function contact(R) {
  const n = R.th.length - 1, P = i => [R.rad[i] * Math.cos(R.th[i]), R.rad[i] * Math.sin(R.th[i])], z = P(n), D = [];
  for (let m = 1; m <= Math.min(n, 60); m++) { const q = P(n - m); D.push([Math.hypot(q[0] - z[0], q[1] - z[1]), m]); }
  D.sort((a, b) => a[0] - b[0]); return [D[0][1], D[1][1]].sort((a, b) => a - b);
}

/* ch7: a spiral that grows by a factor q every quarter turn */
const spiral = q => ({ q, half: q * q, turn: q ** 4, r: a => Math.pow(q, a / (TAU / 4)) });

/* ch8: an invented temple front. All sizes are random; the seed only makes a run repeatable. */
function rng(seed) { let s = (seed >>> 0) || 1; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function temple(seed) {
  const R = rng(seed * 7919 + 13), u = (a, b) => a + (b - a) * R();
  const n = 4 + 2 * Math.floor(R() * 3), top = 100, s = [u(1.5, 3), u(1.5, 3), u(1.5, 3)], sh = [u(1.5, 3), u(1.5, 3), u(1.5, 3)];
  const styl = top - 2 * (s[0] + s[1]), inset = u(0.6, 2.5), face = styl - 2 * inset, col = u(24, 44), cap = u(2, 4), arch = u(4, 7), frieze = u(4, 7), corn = u(1.5, 3), gable = u(8, 17), dia = Math.min(u(4.5, 7.5), face / n * 0.6), over = u(1, 3.5);
  const y = [0]; for (const h of [...sh, col, cap, arch, frieze, corn, gable]) y.push(y[y.length - 1] + h);
  const w = [top, top - 2 * s[0], styl, face, face - dia, styl - 2 * inset + 2 * over];
  return { seed, n, y, w, dia, s, inset, over };
}
/* every box that can be drawn between two horizontal marks and across one width */
function boxes(T) { const B = []; T.w.forEach((w, i) => { for (let a = 0; a < T.y.length; a++) for (let b = a + 1; b < T.y.length; b++) { const h = T.y[b] - T.y[a]; B.push({ i, a, b, w, h, r: Math.max(w, h) / Math.min(w, h) }); } }); return B; }
/* each edge may be misplaced by up to `line` (in % of the whole width); worst case for the ratio */
const slack = (b, line) => b.r * (line / b.w + line / b.h);
const fits = (b, target, line) => Math.abs(b.r - target) <= slack(b, line);
/* the same temples with fewer choices: 3 widths and 5 lines */
const fewer = seed => { const T = temple(seed); return { w: [0, 2, 5].map(i => T.w[i]), y: [0, 3, 5, 8, 9].map(i => T.y[i]) }; };
function share(target, line, N = 1000, make = temple) { let any = 0, sum = 0; for (let s = 1; s <= N; s++) { const k = boxes(make(s)).filter(b => fits(b, target, line)).length; if (k) any++; sum += k; } return { any: any / N, mean: sum / N }; }

/* published sizes used in the prose (sources in BRIEF.md) */
const DATA = {
  parthenon: { len: 69.5, wid: 30.9, high: 13.72, apex: 59 * 0.3048 }, pyramid: { high: 280, base: 440 }, card: [85.60, 53.98], dali: [267, 166.7], a4: Math.SQRT2,
  munster: { A: 20.836, B: 38.690, D: 96.135, E: 155.622 }, calcutta: { A: 22.40, B: 40.34, D: 100.15, E: 162.90 },
  sunflower: { counts: 768, fib: 565, dbl: 25, lucas: 41, f4: 1, less: 49, more: 17, other: 70 }, gerbera: [45, 56],
  fechner: { p15: 20.6, gold: 35.0, p177: 20.0 }, nautilus: 1.31, crusty: 1.356,
};
/* ch9: sets of rectangles for the reader's own test; each set covers another range (my choice) */
const SETS = [[1, 1.2, 1.35, 1.5, 1.618, 1.77, 2, 2.5], [1, 1.08, 1.17, 1.26, 1.36, 1.47, 1.55, 1.618], [1.618, 1.75, 1.9, 2.05, 2.2, 2.4, 2.7, 3], [1.2, 1.3, 1.414, 1.5, 1.618, 1.75, 1.9, 2.05]];
return { PHI, TAU, GOLDEN, clamp, fmt, fold, closest, addup, seeds, families, gap, simplest, START, grow, contact, spiral, rng, temple, boxes, slack, fits, fewer, share, DATA, SETS };
});
