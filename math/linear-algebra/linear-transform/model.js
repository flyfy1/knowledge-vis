'use strict';
// Maths of the three labs restored on 2026-12-24 (rules to test, swinging Ae₂, nearly singular).
// Ported from the retired Claude edition. A matrix {a, b, c, d} means [[a, b], [c, d]].
(function (root) {
  const M = (a, b, c, d) => ({ a, b, c, d });
  const apply = (A, [x, y]) => [A.a * x + A.b * y, A.c * x + A.d * y];
  const det = A => A.a * A.d - A.b * A.c;
  const mul = (A, B) => M(A.a * B.a + A.b * B.c, A.a * B.b + A.b * B.d, A.c * B.a + A.d * B.c, A.c * B.b + A.d * B.d);
  const inverse = A => { const D = det(A); return Math.abs(D) < 1e-12 ? null : M(A.d / D, -A.b / D, -A.c / D, A.a / D); };
  const same = (A, B) => ['a', 'b', 'c', 'd'].every(k => Math.abs(A[k] - B[k]) < 1e-9);
  // Signed area of a polygon, counterclockwise positive.
  const area = P => P.reduce((s, [x, y], i) => { const [u, v] = P[(i + 1) % P.length]; return s + x * v - u * y; }, 0) / 2;
  // Smallest factor by which A changes a length (its smaller singular value).
  function minStretch(A) {
    const h = (A.a * A.a + A.b * A.b + A.c * A.c + A.d * A.d) / 2, D = det(A);
    return Math.sqrt(Math.max(0, h - Math.sqrt(Math.max(0, h * h - D * D))));
  }
  const F = [[0, 0], [.3, 0], [.3, .6], [.8, .6], [.8, .9], [.3, .9], [.3, 1.2], [1, 1.2], [1, 1.5], [0, 1.5]];
  const SQUARE = [[0, 0], [1, 0], [1, 1], [0, 1]];

  // Three rules to test: a matrix, the matrix and a shift, the matrix and a bend.
  const RULE = { A: M(1.2, .5, -.3, 1), shift: [.8, .5], u: [1, .5], v: [.5, 1] };
  const RULES = {
    matrix: p => apply(RULE.A, p),
    shift: p => { const q = apply(RULE.A, p); return [q[0] + RULE.shift[0], q[1] + RULE.shift[1]]; },
    bend: p => { const q = apply(RULE.A, p); return [q[0] + .25 * q[1] * q[1], q[1] + .2 * q[0] * q[0]]; }
  };
  function test(name, k) {
    const T = RULES[name], { u, v } = RULE, Tu = T(u), Tv = T(v);
    const r = { Tu, Tv, O: T([0, 0]), Tsum: T([u[0] + v[0], u[1] + v[1]]), sumT: [Tu[0] + Tv[0], Tu[1] + Tv[1]], Tk: T([k * u[0], k * u[1]]), kT: [k * Tu[0], k * Tu[1]] };
    r.gapSum = Math.hypot(r.Tsum[0] - r.sumT[0], r.Tsum[1] - r.sumT[1]);
    r.gapK = Math.hypot(r.Tk[0] - r.kT[0], r.Tk[1] - r.kT[1]);
    return r;
  }

  // Ae₁ is fixed (length 1.4 at 30°); Ae₂ (length 1.2) points at θ degrees.
  const swing = th => { const p = Math.PI / 6, q = th * Math.PI / 180; return M(1.4 * Math.cos(p), 1.2 * Math.cos(q), 1.4 * Math.sin(p), 1.2 * Math.sin(q)); };

  // A family whose determinant 1 − 0.5s is 0 at s = 2, a point p and an error of at most ERR in Ap.
  const near = s => M(1, s, .5, 1), P = [.4, .3], ERR = .1;
  const reach = s => { const m = minStretch(near(s)); return m < 1e-9 ? Infinity : ERR / m; };
  const nullDir = A => { const n = Math.hypot(A.a, A.b); return [-A.b / n, A.a / n]; };

  const api = { M, apply, det, mul, inverse, same, area, minStretch, F, SQUARE, RULE, RULES, test, swing, near, P, ERR, reach, nullDir };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.LT_MODEL = api;
})(typeof window !== 'undefined' ? window : globalThis);
