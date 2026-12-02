/* The best you can do under constraints: pure models (UMD: page and node).
   Sources for each model: Boyd & Vandenberghe, Convex Optimization (2004), §9.2–9.3 for gradient descent with
   backtracking line search and the convex test function exp(x+3y−0.1)+exp(x−3y−0.1)+exp(−x−0.1) (their example
   9.3.2), §5.5 for the KKT conditions and §11.2–11.3 for the log-barrier method and its central path; Lagrange (1788)
   for multipliers; Dantzig (1947) simplex method with the largest-coefficient entering rule and Bland's (1977) rule
   as the anti-cycling fallback; LP duality (von Neumann 1947, Gale–Kuhn–Tucker 1951); Robbins–Monro (1951)
   stochastic approximation for SGD; branch and bound (Land & Doig 1960) with the fractional-knapsack bound
   (Dantzig 1957; Kolesar 1967). Each model is small; app.js draws them, tests/models.cjs pins them. */
(function (root, factory) {
  const M = factory();
  if (typeof module === 'object' && module.exports) module.exports = M; else root.OptModels = M;
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const sqrt = Math.sqrt, abs = Math.abs, exp = Math.exp, ln = Math.log;

  /* ───── helpers ───── */
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function gauss(R) { let u = 0, v = 0; while (u === 0) u = R(); while (v === 0) v = R(); return sqrt(-2 * ln(u)) * Math.cos(2 * Math.PI * v); }
  function fmt(x, d) {
    if (!isFinite(x)) return x > 0 ? '∞' : x < 0 ? '−∞' : '—';
    d = d == null ? 0 : d; let s = abs(x).toFixed(d);
    if (+s === 0) return s;
    const [i, f] = s.split('.'); s = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
    return (x < 0 ? '−' : '') + s;
  }
  const sum = a => a.reduce((s, x) => s + x, 0);

  /* ═════ ch1: landscapes, gradient descent with backtracking, curvature ═════ */
  // convex: Boyd & Vandenberghe's log-sum-exp-like example; minimum at (−ln2/2, 0), value 2√2·e^−0.1
  const convex = {
    f: (x, y) => exp(x + 3 * y - 0.1) + exp(x - 3 * y - 0.1) + exp(-x - 0.1),
    g: (x, y) => { const a = exp(x + 3 * y - 0.1), b = exp(x - 3 * y - 0.1), c = exp(-x - 0.1); return [a + b - c, 3 * a - 3 * b]; },
    h: (x, y) => { const a = exp(x + 3 * y - 0.1), b = exp(x - 3 * y - 0.1), c = exp(-x - 0.1); return [[a + b + c, 3 * a - 3 * b], [3 * a - 3 * b, 9 * a + 9 * b]]; },
    box: [-2.2, 1.4, -1.1, 1.1], xstar: [-Math.LN2 / 2, 0]
  };
  // non-convex: a shallow bowl with three Gaussian wells of different depths
  const WELLS = [[-1.5, 1.0, 1.15, 0.75], [1.4, -0.7, 1.5, 0.7], [0.6, 1.7, 0.85, 0.6]]; // cx, cy, depth, width
  const nonconvex = {
    f: (x, y) => { let s = 0.06 * (x * x + y * y); for (const [cx, cy, d, w] of WELLS) s -= d * exp(-((x - cx) ** 2 + (y - cy) ** 2) / (2 * w * w)); return s; },
    g: (x, y) => { let gx = 0.12 * x, gy = 0.12 * y; for (const [cx, cy, d, w] of WELLS) { const e = d * exp(-((x - cx) ** 2 + (y - cy) ** 2) / (2 * w * w)) / (w * w); gx += e * (x - cx); gy += e * (y - cy); } return [gx, gy]; },
    h: (x, y) => { let a = 0.12, b = 0, c = 0.12; for (const [cx, cy, d, w] of WELLS) { const w2 = w * w, e = d * exp(-((x - cx) ** 2 + (y - cy) ** 2) / (2 * w2)) / w2, dx = x - cx, dy = y - cy; a += e * (1 - dx * dx / w2); c += e * (1 - dy * dy / w2); b += -e * dx * dy / w2; } return [[a, b], [b, c]]; },
    box: [-3, 3, -2.6, 3]
  };
  const SURF = { convex, nonconvex };
  // eigenvalues of a symmetric 2 × 2
  function eig2(H) { const a = H[0][0], b = H[0][1], c = H[1][1], m = (a + c) / 2, r = sqrt(((a - c) / 2) ** 2 + b * b); return [m - r, m + r]; }
  // gradient descent with backtracking line search (Armijo α = 0.3, β = 0.5); returns the path
  function descend(S, x0, y0, opt) {
    opt = opt || {}; const tol = opt.tol || 1e-6, maxIt = opt.maxIt || 400, P = [[x0, y0]];
    let x = x0, y = y0, fx = S.f(x, y), it = 0;
    for (; it < maxIt; it++) {
      const [gx, gy] = S.g(x, y), g2 = gx * gx + gy * gy;
      if (sqrt(g2) < tol) break;
      let t = 1;
      while (S.f(x - t * gx, y - t * gy) > fx - 0.3 * t * g2 && t > 1e-12) t *= 0.5;
      x -= t * gx; y -= t * gy; fx = S.f(x, y); P.push([x, y]);
    }
    return { path: P, x, y, f: fx, it, g: sqrt(S.g(x, y).reduce((s, v) => s + v * v, 0)) };
  }
  // scatter a k × k grid of starts over the box, descend from each, cluster the end points
  function scatter(S, k) {
    const [x0, x1, y0, y1] = S.box, ends = [], mins = [];
    for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) {
      const sx = x0 + (x1 - x0) * (i + 0.5) / k, sy = y0 + (y1 - y0) * (j + 0.5) / k, r = descend(S, sx, sy, { maxIt: 1000, tol: 1e-7 });
      let m = mins.findIndex(q => Math.hypot(q.x - r.x, q.y - r.y) < 0.05);
      if (m < 0) { mins.push({ x: r.x, y: r.y, f: r.f, n: 0 }); m = mins.length - 1; }
      mins[m].n++; ends.push({ sx, sy, m });
    }
    const best = mins.reduce((b, q, i) => (q.f < mins[b].f ? i : b), 0);
    return { ends, mins, best, share: mins[best].n / (k * k), n: k * k };
  }

  /* ═════ ch2–ch3: a budget split between two inputs (Cobb–Douglas output) ═════ */
  // Q = A·x^a·y^(1−a) cups from x labour hours (price px) and y machine hours (price py); budget I
  const prod = (p, x, y) => p.A * Math.pow(Math.max(x, 0), p.a) * Math.pow(Math.max(y, 0), 1 - p.a);
  const prodGrad = (p, x, y) => { const q = prod(p, x, y); return [p.a * q / x, (1 - p.a) * q / y]; };
  // the tangency optimum and its multiplier λ = ∂Q*/∂I (cups per extra yuan); with constant returns λ = Q*/I
  function budgetOpt(p) {
    const x = p.a * p.I / p.px, y = (1 - p.a) * p.I / p.py, Q = prod(p, x, y), g = prodGrad(p, x, y);
    return { x, y, Q, lam: g[0] / p.px, lam2: g[1] / p.py, mc: p.px / g[0] };
  }
  // a point on the budget line with a share s of the money on labour
  function budgetAt(p, s) { const x = s * p.I / p.px, y = (1 - s) * p.I / p.py, g = prodGrad(p, x, y); return { x, y, Q: prod(p, x, y), ratio: (g[0] / p.px) / (g[1] / p.py) }; }
  // ch3: add caps x ≤ X (staff hours) and y ≤ Y (machine hours). Enumerate the active sets; keep the one that is
  // feasible with non-negative multipliers. Returns the point, the multipliers and which constraints are active.
  function capOpt(p) {
    const C = [], tol = 1e-9;
    const push = (x, y, act) => {
      if (!(x > 0 && y > 0)) return;
      if (p.px * x + p.py * y > p.I * (1 + 1e-12) || x > p.X * (1 + 1e-12) || y > p.Y * (1 + 1e-12)) return;
      const [qx, qy] = prodGrad(p, x, y); let lam = 0, mx = 0, my = 0;
      if (act === 'B') { lam = qx / p.px; if (abs(qy - lam * p.py) > 1e-7 * qy) return; }
      else if (act === 'BX') { lam = qy / p.py; mx = qx - lam * p.px; }
      else if (act === 'BY') { lam = qx / p.px; my = qy - lam * p.py; }
      else if (act === 'XY') { mx = qx; my = qy; }
      if (lam < -tol || mx < -tol || my < -tol) return;
      C.push({ x, y, Q: prod(p, x, y), lam, mx, my, act });
    };
    push(p.a * p.I / p.px, (1 - p.a) * p.I / p.py, 'B');
    push(p.X, (p.I - p.px * p.X) / p.py, 'BX');
    push((p.I - p.py * p.Y) / p.px, p.Y, 'BY');
    if (p.px * p.X + p.py * p.Y <= p.I) push(p.X, p.Y, 'XY');
    C.sort((u, v) => v.Q - u.Q);
    const r = C[0];
    r.slack = { B: p.I - p.px * r.x - p.py * r.y, X: p.X - r.x, Y: p.Y - r.y };
    return r;
  }

  /* ═════ a small dense LP solver: two-phase simplex with duals ═════ */
  // maximise c·x subject to rows {a, op: '<=' | '>=' | '=', b}, x ≥ 0.
  // Entering rule: largest reduced cost (Dantzig), switching to Bland's rule after a run of degenerate pivots.
  // Returns { status: 'opt' | 'inf' | 'unb', x, obj, y (∂obj/∂bᵢ for each row), path (x after each phase-2 pivot), pivots }.
  function lp(c, rows, opt) {
    opt = opt || {}; const eps = 1e-10, n = c.length, m = rows.length;
    // standard form with b ≥ 0
    const R = rows.map(r => { const f = r.b < 0 ? -1 : 1; return { a: r.a.map(v => v * f), b: r.b * f, op: f < 0 ? (r.op === '<=' ? '>=' : r.op === '>=' ? '<=' : '=') : r.op, f }; });
    let nc = n; const slackCol = [], idCol = [];
    R.forEach((r, i) => { if (r.op !== '=') { slackCol[i] = nc++; } });
    const artCol = [];
    R.forEach((r, i) => { if (r.op === '<=') idCol[i] = slackCol[i]; else { artCol[i] = nc++; idCol[i] = artCol[i]; } });
    const W = nc + 1, T = R.map((r, i) => { const row = new Array(W).fill(0); r.a.forEach((v, j) => { row[j] = v; }); if (slackCol[i] != null) row[slackCol[i]] = r.op === '<=' ? 1 : -1; if (artCol[i] != null) row[artCol[i]] = 1; row[nc] = r.b; return row; });
    const basis = idCol.slice(), isArt = new Array(nc).fill(false); artCol.forEach(j => { if (j != null) isArt[j] = true; });
    let pivots = 0;
    function pivot(r, s) {
      const pr = T[r], pv = pr[s]; for (let j = 0; j < W; j++) pr[j] /= pv;
      for (let i = 0; i < m; i++) if (i !== r) { const f = T[i][s]; if (f !== 0) { const Ti = T[i]; for (let j = 0; j < W; j++) Ti[j] -= f * pr[j]; } }
      basis[r] = s; pivots++;
    }
    function run(cost, allow, onPivot) {
      let degen = 0;
      for (let guard = 0; guard < 500; guard++) {
        // reduced costs d_j = cost_j − c_B · column_j (we maximise: enter when d_j > 0)
        let s = -1, best = eps;
        for (let j = 0; j < nc; j++) {
          if (!allow(j) || basis.includes(j)) continue;
          let d = cost[j]; for (let i = 0; i < m; i++) d -= cost[basis[i]] * T[i][j];
          if (degen > 20) { if (d > eps) { s = j; break; } } else if (d > best) { best = d; s = j; }
        }
        if (s < 0) return 'opt';
        let r = -1, rat = Infinity;
        for (let i = 0; i < m; i++) if (T[i][s] > eps) { const q = T[i][nc] / T[i][s]; if (q < rat - eps || (abs(q - rat) <= eps && basis[i] < basis[r])) { rat = q; r = i; } }
        if (r < 0) return 'unb';
        degen = rat < eps ? degen + 1 : 0;
        pivot(r, s); if (onPivot) onPivot();
      }
      return 'opt';
    }
    // phase 1: maximise −Σ artificials
    if (artCol.some(j => j != null)) {
      const c1 = new Array(nc).fill(0); artCol.forEach(j => { if (j != null) c1[j] = -1; });
      run(c1, () => true);
      let art = 0; for (let i = 0; i < m; i++) if (isArt[basis[i]]) art += T[i][nc];
      if (art > 1e-8) return { status: 'inf' };
      // drive zero-level artificials out of the basis
      for (let i = 0; i < m; i++) if (isArt[basis[i]]) { for (let j = 0; j < nc; j++) if (!isArt[j] && abs(T[i][j]) > 1e-9) { pivot(i, j); break; } }
    }
    const c2 = new Array(nc).fill(0); c.forEach((v, j) => { c2[j] = v; });
    const cur = () => { const x = new Array(n).fill(0); for (let i = 0; i < m; i++) if (basis[i] < n) x[basis[i]] = T[i][nc]; return x; };
    const path = [cur()], p0 = pivots;
    const st = run(c2, j => !isArt[j], () => path.push(cur()));
    if (st === 'unb') return { status: 'unb' };
    const x = cur(), obj = c.reduce((s, v, j) => s + v * x[j], 0);
    // duals: y' = c_B B⁻¹; B⁻¹ sits in the identity columns of the final tableau. Undo the row sign flips.
    const y = R.map((r, k) => { let s = 0; for (let i = 0; i < m; i++) s += c2[basis[i]] * T[i][idCol[k]]; return s * r.f; });
    return { status: 'opt', x, obj, y, path, pivots: pivots - p0 };
  }

  /* ═════ ch4–ch5, ch8: a bakery making bread (x) and cakes (y) ═════ */
  const BAKERY = [
    { key: 'flour', a: [2, 1], op: '<=', b: 100 },  // flour, kg
    { key: 'oven', a: [1, 1], op: '<=', b: 60 },    // oven slots
    { key: 'hands', a: [1, 3], op: '<=', b: 150 }   // staff hours
  ];
  const bakeryRows = rows => (rows || BAKERY).map(r => ({ a: r.a, op: r.op, b: r.b }));
  function bakery(c, rows) { return lp(c, bakeryRows(rows)); }
  // the corners of the feasible polygon (all pairs of boundary lines, kept if feasible), in order around it
  function polygon(rows) {
    rows = (rows || BAKERY).concat([{ a: [-1, 0], b: 0 }, { a: [0, -1], b: 0 }]);
    const V = [];
    for (let i = 0; i < rows.length; i++) for (let j = i + 1; j < rows.length; j++) {
      const [a1, b1] = rows[i].a, [a2, b2] = rows[j].a, d = a1 * b2 - a2 * b1; if (abs(d) < 1e-12) continue;
      const x = (rows[i].b * b2 - rows[j].b * b1) / d, y = (a1 * rows[j].b - a2 * rows[i].b) / d;
      if (rows.every(r => r.a[0] * x + r.a[1] * y <= r.b + 1e-9) && !V.some(v => abs(v[0] - x) < 1e-9 && abs(v[1] - y) < 1e-9)) V.push([x, y, i, j]);
    }
    const cx = sum(V.map(v => v[0])) / V.length, cy = sum(V.map(v => v[1])) / V.length;
    return V.sort((p, q) => Math.atan2(p[1] - cy, p[0] - cx) - Math.atan2(q[1] - cy, q[0] - cx));
  }
  // the best vertex by enumeration (independent of the simplex code), and whether the objective ties along an edge
  function bestVertex(c, rows) {
    const V = polygon(rows), val = V.map(v => c[0] * v[0] + c[1] * v[1]), top = Math.max(...val);
    const at = V.filter((v, i) => val[i] > top - 1e-9);
    return { v: at[0], val: top, ties: at.length };
  }
  // the dual LP of the bakery: minimise b·y s.t. Aᵀy ≥ c, y ≥ 0 (solved with the same simplex as a max of −b·y)
  function bakeryDual(c, rows) {
    rows = rows || BAKERY;
    const r = lp(rows.map(q => -q.b), [0, 1].map(j => ({ a: rows.map(q => q.a[j]), op: '>=', b: c[j] })));
    return { y: r.x, obj: -r.obj };
  }

  /* ═════ ch5: four-plant economic dispatch, with an optional carbon cap ═════ */
  const PLANTS = [
    { key: 'nuc', cap: 8, cost: 40, co2: 0 },
    { key: 'coal', cap: 20, cost: 300, co2: 0.9 },
    { key: 'ccgt', cap: 12, cost: 450, co2: 0.4 },
    { key: 'peak', cap: 6, cost: 700, co2: 0.55 }
  ];
  // GW, yuan/MWh, t/MWh. Minimise Σ costᵢ·gᵢ (thousand yuan per hour) s.t. Σ gᵢ = D, gᵢ ≤ capᵢ, Σ co2ᵢ·gᵢ ≤ E (kt/h).
  // price = ∂cost/∂D (yuan/MWh); carbon = −∂cost/∂E (yuan/t).
  function dispatch(D, E, plants) {
    plants = plants || PLANTS;
    const rows = [{ a: plants.map(() => 1), op: '=', b: D }].concat(plants.map((p, i) => ({ a: plants.map((_, j) => (i === j ? 1 : 0)), op: '<=', b: p.cap })));
    const capped = E != null && isFinite(E);
    if (capped) rows.push({ a: plants.map(p => p.co2), op: '<=', b: E });
    const r = lp(plants.map(p => -p.cost), rows);
    if (r.status !== 'opt') return { status: r.status };
    const g = r.x, cost = sum(plants.map((p, i) => p.cost * g[i]));
    return { status: 'opt', g, cost, price: -r.y[0], carbon: capped ? r.y[rows.length - 1] : 0, co2: sum(plants.map((p, i) => p.co2 * g[i])), capDuals: plants.map((_, i) => -r.y[i + 1]) };
  }
  // the price range at D: left and right derivatives of the cost (a range means D sits on a step of the stack)
  function priceRange(D, E, plants) {
    const h = 1e-4, a = dispatch(D - h, E, plants), b = dispatch(D, E, plants), c = dispatch(D + h, E, plants);
    const lo = a.status === 'opt' && b.status === 'opt' ? (b.cost - a.cost) / h : NaN, hi = c.status === 'opt' && b.status === 'opt' ? (c.cost - b.cost) / h : Infinity;
    return [lo, hi];
  }

  // the carbon-price range at E: right and left derivatives of −cost in the cap (a range means the cap is exactly
  // tight: loosening it gains nothing, tightening it costs something, and every price in between is a valid dual)
  function carbonRange(D, E, plants) {
    const h = 1e-4, a = dispatch(D, E - h, plants), b = dispatch(D, E, plants), c = dispatch(D, E + h, plants);
    if (b.status !== 'opt') return [NaN, NaN];
    return [c.status === 'opt' ? (b.cost - c.cost) / h : 0, a.status === 'opt' ? (a.cost - b.cost) / h : Infinity];
  }

  /* ═════ ch6: SGD on a least-squares problem ═════ */
  // N points x ∈ R², features with variances 1 and 0.1, y = w·x + noise(σ); loss L(w) = (1/2N)Σ(w·x − y)²
  function sgdData(o) {
    const R = rng(o.seed), X = [], Y = [];
    for (let i = 0; i < o.N; i++) { const x = [gauss(R), gauss(R) * sqrt(o.v2)]; X.push(x); Y.push(o.w[0] * x[0] + o.w[1] * x[1] + o.sig * gauss(R)); }
    // exact least squares (2 × 2 normal equations) and the Hessian for the loss
    let a = 0, b = 0, c = 0, p = 0, q = 0;
    for (let i = 0; i < o.N; i++) { const [u, v] = X[i]; a += u * u; b += u * v; c += v * v; p += u * Y[i]; q += v * Y[i]; }
    const det = a * c - b * b, ws = [(c * p - b * q) / det, (a * q - b * p) / det];
    const loss = w => { let s = 0; for (let i = 0; i < o.N; i++) { const e = w[0] * X[i][0] + w[1] * X[i][1] - Y[i]; s += e * e; } return s / (2 * o.N); };
    const H = [[a / o.N, b / o.N], [b / o.N, c / o.N]];
    // for least squares the excess loss is exactly ½(w − w*)ᵀH(w − w*) (tests check it against loss(w) − L*)
    const excess = w => { const d0 = w[0] - ws[0], d1 = w[1] - ws[1]; return 0.5 * (H[0][0] * d0 * d0 + 2 * H[0][1] * d0 * d1 + H[1][1] * d1 * d1); };
    return { X, Y, ws, Ls: loss(ws), loss, H, excess, target: o.target };
  }
  // one sampled run (with replacement, as the moment recursion assumes): excess loss after each step
  function sgdPath(Dt, B, eta, steps, seed) {
    const N = Dt.X.length, R = rng(seed); let w = [0, 0]; const out = [Dt.excess(w)];
    for (let t = 0; t < steps; t++) {
      let g0 = 0, g1 = 0;
      for (let b = 0; b < B; b++) { const i = Math.floor(R() * N), x = Dt.X[i], e = w[0] * x[0] + w[1] * x[1] - Dt.Y[i]; g0 += e * x[0]; g1 += e * x[1]; }
      w = [w[0] - eta * g0 / B, w[1] - eta * g1 / B];
      const e = Dt.excess(w); out.push(e); if (!isFinite(e) || e > 1e6) break;
    }
    return out;
  }
  // the stationary jitter: mean excess loss over the second half of a long run
  function sgdFloor(Dt, B, eta, steps, seeds) {
    let s = 0;
    for (let k = 0; k < seeds; k++) {
      const N = Dt.X.length, R = rng(1000 + k); let w = Dt.ws.slice(), acc = 0, cnt = 0;
      for (let t = 0; t < steps; t++) {
        let g0 = 0, g1 = 0;
        for (let b = 0; b < B; b++) { const i = Math.floor(R() * N), x = Dt.X[i], e = w[0] * x[0] + w[1] * x[1] - Dt.Y[i]; g0 += e * x[0]; g1 += e * x[1]; }
        w = [w[0] - eta * g0 / B, w[1] - eta * g1 / B];
        if (t >= steps / 2) { acc += Dt.excess(w); cnt++; }
      }
      s += acc / cnt;
    }
    return s / seeds;
  }
  // steps to reach the target excess loss with the best step from a grid, median over seeds (sampling with replacement)
  // The EXPECTED excess loss of minibatch SGD (B samples drawn with replacement), computed exactly from the data's
  // moments rather than by averaging runs. With δ = w − w*, rᵢ = yᵢ − xᵢ·w* and gᵢ = xᵢ(xᵢ·δ − rᵢ):
  //   m' = (I − ηH)m,   P' = P − η(HP + PH) + η²[HPH + (S(P, m) − HPH)/B],
  //   S(P, m) = E[xxᵀPxxᵀ] − E[r(x·m)xxᵀ] − (same)ᵀ + E[r²xxᵀ],   E[excess] = ½ tr(HP).
  // tests/models.cjs checks it against the mean of many simulated runs.
  function sgdMoments(Dt) {
    if (Dt._mom) return Dt._mom;
    const N = Dt.X.length, m4 = [0, 0, 0, 0, 0], t3 = [0, 0, 0, 0], s2 = [0, 0, 0];
    for (let i = 0; i < N; i++) {
      const [u, v] = Dt.X[i], r = Dt.Y[i] - (Dt.ws[0] * u + Dt.ws[1] * v);
      m4[0] += u ** 4; m4[1] += u ** 3 * v; m4[2] += u * u * v * v; m4[3] += u * v ** 3; m4[4] += v ** 4;
      t3[0] += r * u ** 3; t3[1] += r * u * u * v; t3[2] += r * u * v * v; t3[3] += r * v ** 3;
      s2[0] += r * r * u * u; s2[1] += r * r * u * v; s2[2] += r * r * v * v;
    }
    Dt._mom = { m4: m4.map(x => x / N), t3: t3.map(x => x / N), s2: s2.map(x => x / N) };
    return Dt._mom;
  }
  function sgdExpected(Dt, B, eta, maxSteps, stopAt) {
    const { m4, t3, s2 } = sgdMoments(Dt), H = Dt.H, h00 = H[0][0], h01 = H[0][1], h11 = H[1][1];
    let m0 = -Dt.ws[0], m1 = -Dt.ws[1], p00 = m0 * m0, p01 = m0 * m1, p11 = m1 * m1; // start at w = 0, so δ = −w*
    const ex = () => 0.5 * (h00 * p00 + 2 * h01 * p01 + h11 * p11), curve = [ex()];
    for (let t = 0; t < maxSteps; t++) {
      // HP, HPH
      const a00 = h00 * p00 + h01 * p01, a01 = h00 * p01 + h01 * p11, a10 = h01 * p00 + h11 * p01, a11 = h01 * p01 + h11 * p11;
      const q00 = a00 * h00 + a01 * h01, q01 = a00 * h01 + a01 * h11, q11 = a10 * h01 + a11 * h11;
      // E[xxᵀPxxᵀ]: (xᵀPx)·xxᵀ
      const f00 = p00 * m4[0] + 2 * p01 * m4[1] + p11 * m4[2], f01 = p00 * m4[1] + 2 * p01 * m4[2] + p11 * m4[3], f11 = p00 * m4[2] + 2 * p01 * m4[3] + p11 * m4[4];
      // E[r(x·m)xxᵀ]
      const c00 = m0 * t3[0] + m1 * t3[1], c01 = m0 * t3[1] + m1 * t3[2], c11 = m0 * t3[2] + m1 * t3[3];
      const S00 = f00 - 2 * c00 + s2[0], S01 = f01 - 2 * c01 + s2[1], S11 = f11 - 2 * c11 + s2[2];
      const e2 = eta * eta;
      p00 = p00 - eta * 2 * a00 + e2 * (q00 + (S00 - q00) / B);
      p01 = p01 - eta * (a01 + a10) + e2 * (q01 + (S01 - q01) / B);
      p11 = p11 - eta * 2 * a11 + e2 * (q11 + (S11 - q11) / B);
      const n0 = m0 - eta * (h00 * m0 + h01 * m1), n1 = m1 - eta * (h01 * m0 + h11 * m1); m0 = n0; m1 = n1;
      const e = ex(); curve.push(e);
      if (!isFinite(e) || e > 1e6) return { curve, steps: Infinity, diverged: true };
      if (stopAt != null && e <= stopAt) return { curve, steps: t + 1 };
    }
    return { curve, steps: stopAt != null ? Infinity : maxSteps };
  }
  const stepsToTarget = (Dt, B, eta, maxSteps) => sgdExpected(Dt, B, eta, maxSteps, Dt.target).steps;
  // the stationary expected excess (the floor) at (B, η): run the moment recursion long enough to settle
  const sgdFloorExact = (Dt, B, eta, steps) => { const c = sgdExpected(Dt, B, eta, steps || 20000).curve; return c[c.length - 1]; };
  const ETAS = Array.from({ length: 16 }, (_, k) => +(0.004 * Math.pow(1.5, k)).toPrecision(3)); // 0.004 … 1.75
  const BATCHES = [1, 2, 4, 8, 16, 32, 64, 128, 256, 512];
  function batchCurve(Dt, maxSteps) {
    return BATCHES.map(B => {
      let best = Infinity, be = null;
      for (const e of ETAS) { const s = stepsToTarget(Dt, B, e, maxSteps); if (s < best) { best = s; be = e; } }
      return { B, steps: best, eta: be, examples: best * B };
    });
  }

  /* ═════ ch7: 0-1 knapsack by branch and bound with the LP (fractional) bound ═════ */
  function items(n, kind, seed) {
    const R = rng(seed), it = [];
    for (let i = 0; i < n; i++) { const w = 10 + Math.floor(R() * 91), v = kind === 'corr' ? w + 10 : 10 + Math.floor(R() * 91); it.push({ w, v, id: i }); }
    const cap = Math.floor(sum(it.map(q => q.w)) / 2);
    return { it, cap };
  }
  // the LP relaxation: take items by value/weight, the last one in part (Dantzig 1957)
  function lpKnap(K) {
    const s = K.it.slice().sort((a, b) => b.v / b.w - a.v / a.w || a.id - b.id); let room = K.cap, val = 0; const frac = {};
    for (const q of s) { if (q.w <= room) { room -= q.w; val += q.v; frac[q.id] = 1; } else { frac[q.id] = room / q.w; val += q.v * room / q.w; room = 0; break; } }
    let down = 0; for (const id in frac) if (frac[id] === 1) down += K.it[id].v;
    return { val, frac, down };
  }
  // depth-first branch and bound, "take it" branch first; counts the nodes visited (each node is one partial choice)
  function bnb(K, limit) {
    limit = limit || 5e6;
    const s = K.it.slice().sort((a, b) => b.v / b.w - a.v / a.w || a.id - b.id), n = s.length;
    let best = 0, bestSet = [], nodes = 0, pruned = 0; const take = new Array(n).fill(0);
    function bound(i, room, val) { for (let k = i; k < n; k++) { if (s[k].w <= room) { room -= s[k].w; val += s[k].v; } else return val + s[k].v * room / s[k].w; } return val; }
    function go(i, room, val) {
      nodes++; if (nodes > limit) return;
      if (val > best) { best = val; bestSet = s.filter((_, k) => k < i && take[k]).map(q => q.id); }
      if (i === n) return;
      if (bound(i, room, val) <= best + 1e-9) { pruned++; return; }
      if (s[i].w <= room) { take[i] = 1; go(i + 1, room - s[i].w, val + s[i].v); take[i] = 0; }
      go(i + 1, room, val);
    }
    go(0, K.cap, 0);
    return { best, set: bestSet.sort((a, b) => a - b), nodes, pruned, capped: nodes > limit };
  }
  // brute force over all 2^n subsets (tests only, n ≤ 22)
  function brute(K) {
    const n = K.it.length; let best = 0;
    for (let m = 0; m < (1 << n); m++) { let w = 0, v = 0; for (let i = 0; i < n; i++) if (m >> i & 1) { w += K.it[i].w; v += K.it[i].v; } if (w <= K.cap && v > best) best = v; }
    return best;
  }
  // the search tree of a small instance, for the diagram: nodes with depth, decision and whether pruned
  function bnbTree(K) {
    const s = K.it.slice().sort((a, b) => b.v / b.w - a.v / a.w || a.id - b.id), n = s.length, T = [];
    let best = 0;
    function bound(i, room, val) { for (let k = i; k < n; k++) { if (s[k].w <= room) { room -= s[k].w; val += s[k].v; } else return val + s[k].v * room / s[k].w; } return val; }
    function go(i, room, val, parent, dec) {
      const id = T.length, bd = bound(i, room, val); T.push({ id, parent, depth: i, dec, val, bound: bd, kind: 'open' });
      if (val > best) best = val;
      if (i === n) { T[id].kind = 'leaf'; return; }
      if (bd <= best + 1e-9) { T[id].kind = 'pruned'; return; }
      if (s[i].w <= room) go(i + 1, room - s[i].w, val + s[i].v, id, 1); else T.push({ id: T.length, parent: id, depth: i + 1, dec: 1, kind: 'full' });
      go(i + 1, room, val, id, 0);
    }
    go(0, K.cap, 0, -1, null);
    return { T, best, order: s };
  }

  /* ═════ ch8: the log-barrier method on the bakery LP (central path) ═════ */
  // maximise c·x subject to Ax ≤ b (nonnegativity included as rows). For each t, x(t) minimises
  // −t·c·x − Σ log(bᵢ − aᵢ·x), found by Newton's method with backtracking. On the central path the duality gap is m/t.
  function barrierRows(rows) { return (rows || BAKERY).map(r => ({ a: r.a, b: r.b })).concat([{ a: [-1, 0], b: 0 }, { a: [0, -1], b: 0 }]); }
  function centralPoint(c, t, x0, rows) {
    const A = barrierRows(rows), m = A.length;
    let x = x0 ? x0.slice() : [1, 1], newton = 0, lastDec = Infinity;
    const phi = z => { let s = -t * (c[0] * z[0] + c[1] * z[1]); for (const r of A) { const sl = r.b - r.a[0] * z[0] - r.a[1] * z[1]; if (sl <= 0) return Infinity; s -= ln(sl); } return s; };
    for (let it = 0; it < 100; it++) {
      let g0 = -t * c[0], g1 = -t * c[1], h00 = 0, h01 = 0, h11 = 0;
      for (const r of A) { const sl = r.b - r.a[0] * x[0] - r.a[1] * x[1], d = 1 / sl; g0 += r.a[0] * d; g1 += r.a[1] * d; h00 += r.a[0] * r.a[0] * d * d; h01 += r.a[0] * r.a[1] * d * d; h11 += r.a[1] * r.a[1] * d * d; }
      const det = h00 * h11 - h01 * h01, dx = [-(h11 * g0 - h01 * g1) / det, -(h00 * g1 - h01 * g0) / det], dec = -(g0 * dx[0] + g1 * dx[1]);
      if (dec < 1e-22) break;
      // damped phase with backtracking; once the Newton decrement is below 1/4 the full step stays inside the region
      // (self-concordance) and converges quadratically, so take it without a line search
      let s = 1; const f0 = phi(x);
      if (dec > 0.25) while (phi([x[0] + s * dx[0], x[1] + s * dx[1]]) > f0 - 0.25 * s * dec && s > 1e-14) s *= 0.5;
      if (dec <= 0.25 && newton > 0 && dec > lastDec * 0.9) break; // rounding floor reached
      lastDec = dec;
      x = [x[0] + s * dx[0], x[1] + s * dx[1]]; newton++;
    }
    const lam = A.map(r => 1 / (t * (r.b - r.a[0] * x[0] - r.a[1] * x[1])));
    return { x, newton, gap: m / t, m, lam, obj: c[0] * x[0] + c[1] * x[1] };
  }
  // the whole path: t multiplied by μ each outer step, starting from the analytic centre (t → 0)
  function centralPath(c, t0, mu, tMax, rows) {
    let x = centralPoint([0, 0], 1, [1, 1], rows).x; const P = [{ t: 0, x: x.slice(), newton: 0 }];
    let total = 0;
    for (let t = t0; t <= tMax * (1 + 1e-9); t *= mu) { const r = centralPoint(c, t, x, rows); x = r.x; total += r.newton; P.push({ t, x: x.slice(), newton: r.newton, gap: r.gap }); }
    return { P, total };
  }

  /* ───── defaults: one source for app.js and bindings.cjs ───── */
  const DEFAULTS = {
    ch1: { grid: 10, surf: 'nonconvex', start: [-2.4, -2.0] },
    ch2: { A: 5, a: 0.6, I: 600, px: 30, py: 20, s: 0.6 },
    ch3: { X: 20, Y: 8 },
    ch4: { c: [30, 40] },
    ch5: { D: 34, E: 18, Eoff: 27, Emin: 14 },
    ch6: { N: 1000, seed: 7, v2: 0.1, w: [2, -1], sig: 0.5, target: 0.002, Bi: 3, ei: 9, maxSteps: 60000, runSeed: 1 },
    ch7: { n: 20, kind: 'unc', seed: 3, nMin: 5, nMax: 34, nc: 34, tree: { n: 5, seed: 15 } },
    ch8: { t0: 0.001, mu: 2, k: 6, kMax: 14 }
  };

  return { rng, gauss, fmt, sum,
    SURF, eig2, descend, scatter,
    prod, prodGrad, budgetOpt, budgetAt, capOpt,
    lp, BAKERY, bakery, polygon, bestVertex, bakeryDual,
    PLANTS, dispatch, priceRange, carbonRange,
    sgdData, sgdPath, sgdFloor, sgdMoments, sgdExpected, stepsToTarget, sgdFloorExact, ETAS, BATCHES, batchCurve,
    items, lpKnap, bnb, brute, bnbTree,
    barrierRows, centralPoint, centralPath, DEFAULTS };
}));
