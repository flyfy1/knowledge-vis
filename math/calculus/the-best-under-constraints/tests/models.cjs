'use strict';
// Pins the models against independent checks (closed forms, brute-force search, finite differences, strong duality,
// Monte Carlo) and the numbers written into the prose, plus page hygiene (no CJK in code, must-links, scope).
// Run: node math/calculus/the-best-under-constraints/tests/models.cjs
const path = require('path'), fs = require('fs');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const md = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const D = M.DEFAULTS;

/* ch1: gradients and Hessians against finite differences; the convex minimum in closed form; convexity on a grid */
for (const key of ['convex', 'nonconvex']) {
  const S = M.SURF[key], h = 1e-5, R = M.rng(key.length);
  for (let k = 0; k < 20; k++) {
    const [x0, x1, y0, y1] = S.box, x = x0 + (x1 - x0) * R(), y = y0 + (y1 - y0) * R(), g = S.g(x, y), H = S.h(x, y);
    near(`${key} ∂f/∂x`, g[0], (S.f(x + h, y) - S.f(x - h, y)) / (2 * h), 1e-5 * (1 + Math.abs(g[0])));
    near(`${key} ∂f/∂y`, g[1], (S.f(x, y + h) - S.f(x, y - h)) / (2 * h), 1e-5 * (1 + Math.abs(g[1])));
    near(`${key} H00`, H[0][0], (S.g(x + h, y)[0] - S.g(x - h, y)[0]) / (2 * h), 1e-4 * (1 + Math.abs(H[0][0])));
    near(`${key} H01`, H[0][1], (S.g(x, y + h)[0] - S.g(x, y - h)[0]) / (2 * h), 1e-4 * (1 + Math.abs(H[0][1])));
    near(`${key} H11`, H[1][1], (S.g(x, y + h)[1] - S.g(x, y - h)[1]) / (2 * h), 1e-4 * (1 + Math.abs(H[1][1])));
  }
}
{
  const S = M.SURF.convex, fs_ = 2 * Math.SQRT2 * Math.exp(-0.1);
  near('convex f* closed form', S.f(-Math.LN2 / 2, 0), fs_, 1e-12);
  for (const s of [[-2, 1], [1.2, -0.9], [0, 0.5]]) { const r = M.descend(S, s[0], s[1]); near('convex descent x* from ' + s, r.x, -Math.LN2 / 2, 1e-5); near('convex descent f* from ' + s, r.f, fs_, 1e-9); }
  let psd = true; for (let i = 0; i < 30; i++) for (let j = 0; j < 30; j++) { const [x0, x1, y0, y1] = S.box; if (M.eig2(S.h(x0 + (x1 - x0) * i / 29, y0 + (y1 - y0) * j / 29))[0] < 0) psd = false; }
  ok('convex: Hessian PSD on a 30 × 30 grid', psd);
  // Jensen's inequality along random chords
  const R = M.rng(8); let jensen = true; for (let k = 0; k < 200; k++) { const a = [-2 + 3 * R(), -1 + 2 * R()], b = [-2 + 3 * R(), -1 + 2 * R()], th = R(); if (S.f(th * a[0] + (1 - th) * b[0], th * a[1] + (1 - th) * b[1]) > th * S.f(...a) + (1 - th) * S.f(...b) + 1e-12) jensen = false; }
  ok('convex: chords above the graph', jensen);
  const sc = M.scatter(S, 10); ok('convex: 100 starts, one minimum', sc.mins.length === 1 && sc.share === 1);
}
{
  const S = M.SURF.nonconvex, sc = M.scatter(S, 10);
  ok('nonconvex: three minima', sc.mins.length === 3, sc.mins.length);
  sc.mins.forEach((m, i) => { ok('nonconvex min ' + i + ' stationary', Math.hypot(...S.g(m.x, m.y)) < 1e-5); ok('nonconvex min ' + i + ' PD Hessian', M.eig2(S.h(m.x, m.y))[0] > 0); });
  ok('nonconvex: shares add to 100', sc.mins.reduce((s, m) => s + m.n, 0) === 100);
  // the global minimum: a fine grid search does not find anything lower
  let lo = Infinity; for (let i = 0; i <= 300; i++) for (let j = 0; j <= 300; j++) { const [x0, x1, y0, y1] = S.box; lo = Math.min(lo, S.f(x0 + (x1 - x0) * i / 300, y0 + (y1 - y0) * j / 300)); }
  ok('nonconvex: best basin is the global minimum', sc.mins[sc.best].f <= lo + 1e-9, sc.mins[sc.best].f + ' vs ' + lo);
  const r = M.descend(S, ...D.ch1.start); ok('default start ends in a non-global pit', Math.hypot(r.x - sc.mins[sc.best].x, r.y - sc.mins[sc.best].y) > 0.5);
  ok('a saddle exists: some point has eigenvalues of both signs', (() => { for (let i = 0; i < 60; i++) for (let j = 0; j < 60; j++) { const e = M.eig2(S.h(-3 + 6 * i / 59, -2.6 + 5.6 * j / 59)); if (e[0] < -0.05 && e[1] > 0.05) return true; } return false; })());
}
ok('ch1 binds', B['ch1.xs'] === '−0.347' && B['ch1.fs'] === '2.559' && B['ch1.nmin'] === '3' && B['ch1.share'] === '38%' && B['ch1.share2'] === '40%' && B['ch1.share3'] === '22%' && B['ch1.neg'] === '73%', JSON.stringify([B['ch1.share'], B['ch1.share2'], B['ch1.share3'], B['ch1.neg']]));

/* ch2: the tangency against brute force along the budget line; λ against a finite difference of the optimum */
const p2 = D.ch2;
{
  const o = M.budgetOpt(p2); let best = 0, bs = 0; for (let s = 0.001; s < 1; s += 0.0005) { const q = M.budgetAt(p2, s).Q; if (q > best) { best = q; bs = s; } }
  near('budget optimum = brute force Q', o.Q, best, 1e-4); near('optimal labour share = a', bs, p2.a, 1e-3);
  near('λ = dQ*/dI (central difference)', o.lam, (M.budgetOpt(Object.assign({}, p2, { I: p2.I + 0.01 })).Q - M.budgetOpt(Object.assign({}, p2, { I: p2.I - 0.01 })).Q) / 0.02, 1e-9);
  near('both inputs give the same λ', o.lam, o.lam2, 1e-12); near('mc = 1/λ', o.mc, 1 / o.lam, 1e-12);
  for (const [I, px] of [[450, 15], [900, 55], [300, 40]]) { const q = Object.assign({}, p2, { I, px }), a = M.budgetOpt(q); near(`λ = Q*/I with constant returns (${I}, ${px})`, a.lam, a.Q / I, 1e-12); }
  const g = M.prodGrad(p2, 7, 9), h = 1e-6; near('∂Q/∂x', g[0], (M.prod(p2, 7 + h, 9) - M.prod(p2, 7 - h, 9)) / (2 * h), 1e-6); near('∂Q/∂y', g[1], (M.prod(p2, 7, 9 + h) - M.prod(p2, 7, 9 - h)) / (2 * h), 1e-6);
  ok('s = 0.4 sends too little to labour (ratio > 1)', M.budgetAt(p2, 0.4).ratio > 1 && M.budgetAt(p2, 0.8).ratio < 1);
}
ok('ch2 binds', B['ch2.x'] === '12' && B['ch2.y'] === '12' && B['ch2.Q'] === '60' && B['ch2.lam'] === '0.1' && B['ch2.mc'] === '10' && B['ch2.dQ'] === '0.1' && B['ch2.Q4'] === '55.3' && B['ch2.r4'] === '2.25');

/* ch3: KKT against brute force over the feasible region; stationarity, sign and complementary slackness; μ by finite difference */
for (const [I, X, Y] of [[600, 20, 8], [600, 20, 30], [600, 10, 8], [600, 8, 30], [900, 12, 6], [300, 30, 20], [450, 9, 14]]) {
  const p = Object.assign({}, p2, { I, X, Y }), r = M.capOpt(p);
  let best = 0; for (let x = 0.01; x <= X; x += X / 600) { const yb = Math.min(Y, (I - p.px * x) / p.py); if (yb > 0) best = Math.max(best, M.prod(p, x, yb)); }
  near(`capOpt = brute force (${I},${X},${Y})`, r.Q, best, 2e-3 * best);
  const g = M.prodGrad(p, r.x, r.y);
  near(`stationarity x (${I},${X},${Y})`, g[0], r.lam * p.px + r.mx, 1e-9); near(`stationarity y (${I},${X},${Y})`, g[1], r.lam * p.py + r.my, 1e-9);
  ok(`multipliers ≥ 0 (${I},${X},${Y})`, r.lam >= 0 && r.mx >= 0 && r.my >= 0);
  ok(`complementary slackness (${I},${X},${Y})`, Math.abs(r.lam * r.slack.B) < 1e-9 && Math.abs(r.mx * r.slack.X) < 1e-9 && Math.abs(r.my * r.slack.Y) < 1e-9);
  const h = 1e-4, up = (k, v) => M.capOpt(Object.assign({}, p, { [k]: p[k] + v })).Q;
  if (r.my > 1e-6) near(`μy = dQ*/dY (${I},${X},${Y})`, r.my, (up('Y', h) - up('Y', -h)) / (2 * h), 1e-5);
  if (r.mx > 1e-6) near(`μx = dQ*/dX (${I},${X},${Y})`, r.mx, (up('X', h) - up('X', -h)) / (2 * h), 1e-5);
  near(`λ = dQ*/dI (${I},${X},${Y})`, r.lam, (up('I', h) - up('I', -h)) / (2 * h), 1e-5);
}
{ const r = M.capOpt(Object.assign({}, p2, D.ch3)); ok('default: machine cap binds, staff cap slack', r.act === 'BY' && r.slack.X > 0); ok('default prose: staff cap 20, machine 8', D.ch3.X === 20 && D.ch3.Y === 8 && md.includes('最多排 20 个小时班') && md.includes('咖啡机一天只有 8 小时空闲')); }
ok('both caps: budget slack, λ = 0', M.capOpt(Object.assign({}, p2, { X: 10, Y: 8 })).act === 'XY' && md.includes('把店员上限调到 10 小时'));
ok('ch3 binds', B['ch3.x'] === '14.7' && B['ch3.Q'] === '57.5' && B['ch3.loss'] === '2.5' && B['ch3.lam'] === '0.078' && B['ch3.mc'] === '12.7' && B['ch3.my'] === '1.31' && B['ch3.Qxy'] === '45.7' && B['ch3.slack'] === '140' && B['ch3.myxy'] === '2.29' && B['ch3.mxxy'] === '2.74');

/* LP solver: against vertex enumeration on the bakery and on random 2-D LPs; strong duality; duals by finite difference;
   complementary slackness; infeasible and unbounded detection; an LP that makes Dantzig's rule cycle (Beale 1955, in
   Chvátal's form) */
{
  const R = M.rng(42);
  for (let k = 0; k < 60; k++) {
    const c = [5 + Math.round(75 * R()), 5 + Math.round(75 * R())], r = M.bakery(c), bv = M.bestVertex(c), du = M.bakeryDual(c);
    near('simplex = best vertex ' + c, r.obj, bv.val, 1e-7); near('strong duality ' + c, du.obj, r.obj, 1e-7);
    if (bv.ties === 1) for (let i = 0; i < 3; i++) {
      near(`dual ${i} = simplex dual ${c}`, r.y[i], du.y[i], 1e-7);
      const rows = M.BAKERY.map((q, j) => Object.assign({}, q, { b: q.b + (i === j ? 0.01 : 0) }));
      near(`dual ${i} = d(obj)/db ${c}`, r.y[i], (M.bakery(c, rows).obj - r.obj) / 0.01, 1e-6);
      const sl = M.BAKERY[i].b - (M.BAKERY[i].a[0] * r.x[0] + M.BAKERY[i].a[1] * r.x[1]); ok(`complementary slackness ${i} ${c}`, Math.abs(sl * r.y[i]) < 1e-7);
    }
  }
  for (let k = 0; k < 40; k++) {
    const rows = Array.from({ length: 2 + Math.floor(3 * R()) }, () => ({ a: [0.2 + 3 * R(), 0.2 + 3 * R()], op: '<=', b: 10 + 50 * R() })), c = [R() * 10 - 2, R() * 10 - 2];
    const r = M.lp(c, rows), bv = M.bestVertex(c, rows); near('random LP = vertex enumeration #' + k, r.obj, Math.max(0, bv.val), 1e-7);
  }
  // ≥ and = rows, negative right-hand side
  { const r = M.lp([-1, -1], [{ a: [1, 2], op: '>=', b: 4 }, { a: [3, 1], op: '>=', b: 6 }]); near('min x + y s.t. x + 2y ≥ 4, 3x + y ≥ 6', -r.obj, 2.8, 1e-9); near('…dual of row 1', -r.y[0], 0.4, 1e-9); near('…dual of row 2', -r.y[1], 0.2, 1e-9); }
  { const r = M.lp([1, 1], [{ a: [-1, 1], op: '<=', b: -1 }, { a: [1, 1], op: '=', b: 3 }]); near('row with negative b', r.obj, 3, 1e-9); ok('…x − y ≥ 1 holds', r.x[0] - r.x[1] >= 1 - 1e-9); }
  ok('infeasible detected', M.lp([1, 1], [{ a: [1, 1], op: '<=', b: 1 }, { a: [1, 1], op: '>=', b: 2 }]).status === 'inf');
  ok('unbounded detected', M.lp([1, 1], [{ a: [1, -1], op: '<=', b: 1 }]).status === 'unb');
  const beale = M.lp([0.75, -150, 0.02, -6], [{ a: [0.25, -60, -0.04, 9], op: '<=', b: 0 }, { a: [0.5, -90, -0.02, 3], op: '<=', b: 0 }, { a: [0, 0, 1, 0], op: '<=', b: 1 }]);
  ok('Beale cycling example solved', beale.status === 'opt'); near('…optimum 1/20', beale.obj, 0.05, 1e-9);
  { const r = M.bakery([30, 30]); ok('tie c = (30, 30): two best corners, value 1,800', M.bestVertex([30, 30]).ties === 2 && Math.abs(r.obj - 1800) < 1e-9); }
}
{
  const r = M.bakery(D.ch4.c); ok('default simplex path (0,0) → (0,50) → (15,45)', r.path.length === 3 && Math.hypot(r.path[1][0], r.path[1][1] - 50) < 1e-9 && Math.hypot(r.path[2][0] - 15, r.path[2][1] - 45) < 1e-9 && md.includes('(0, 50)，再沿人手那条边换到 (15, 45)'));
  ok('five corners', M.polygon().length === 5); ok('ch4 prose constraints', md.includes('2x + y ≤ 100') && md.includes('x + y ≤ 60') && md.includes('x + 3y ≤ 150') && md.includes('每份面包赚 30 元，每份蛋糕赚 40 元'));
  const h = M.bakery([60, 40]); ok('bread at 60: flour and oven bind, hands slack', Math.abs(2 * h.x[0] + h.x[1] - 100) < 1e-9 && Math.abs(h.x[0] + h.x[1] - 60) < 1e-9 && h.x[0] + 3 * h.x[1] < 150 - 1);
}
ok('ch4 binds', B['ch4.v1'] === '1,500' && B['ch4.v2'] === '2,000' && B['ch4.v3'] === '2,250' && B['ch4.v4'] === '2,000' && B['ch4.x'] === '15' && B['ch4.y'] === '45' && B['ch4.obj'] === '2,250' && B['ch4.piv'] === '2' && B['ch4.flour'] === '25' && B['ch4.hx'] === '40' && B['ch4.hy'] === '20');

/* ch5: dispatch against the merit order (no cap) and against brute force (with a cap); price and carbon by finite difference */
{
  const P = M.PLANTS, merit = Dm => { let left = Dm, cost = 0, price = 0; for (const q of P.slice().sort((a, b) => a.cost - b.cost)) { const g = Math.min(q.cap, left); if (g > 0) { cost += g * q.cost; price = q.cost; left -= g; } } return { cost, price, ok: left <= 1e-9 }; };
  for (const Dm of [5, 12.5, 20, 30, 34, 39, 43, 45.5]) { const r = M.dispatch(Dm, null), m = merit(Dm); near('dispatch cost = merit order D=' + Dm, r.cost, m.cost, 1e-6); near('price = marginal plant cost D=' + Dm, r.price, m.price, 1e-6); const rg = M.priceRange(Dm, null); near('price = dCost/dD D=' + Dm, rg[1], r.price, 1e-3); }
  ok('D above 46 is infeasible', M.dispatch(47, null).status === 'inf'); ok('cap 12 at D 34 is infeasible', M.dispatch(34, 12).status === 'inf');
  const rg = M.priceRange(28, null); ok('D = 28 sits on a step: 300 to 450', Math.abs(rg[0] - 300) < 1e-3 && Math.abs(rg[1] - 450) < 1e-3);
  for (const [Dm, E] of [[34, 18], [30, 17], [40, 22], [36, 19.5]]) {
    const r = M.dispatch(Dm, E); let best = Infinity;
    for (let c = 0; c <= 20 + 1e-9; c += 0.05) for (let pk = 0; pk <= 6 + 1e-9; pk += 0.05) { const g = Dm - 8 - c - pk; if (g < -1e-9 || g > 12 + 1e-9) continue; if (0.9 * c + 0.4 * g + 0.55 * pk > E + 1e-9) continue; best = Math.min(best, 8 * 40 + 300 * c + 450 * g + 700 * pk); }
    ok(`capped dispatch ≤ grid search (${Dm}, ${E})`, r.cost <= best + 1e-6 && r.cost >= best - 30, r.cost + ' vs ' + best);
    const h = 1e-3; near(`carbon = −dCost/dE (${Dm}, ${E})`, r.carbon, (M.dispatch(Dm, E - h).cost - M.dispatch(Dm, E + h).cost) / (2 * h), 1e-3);
    near(`price = dCost/dD (${Dm}, ${E})`, r.price, (M.dispatch(Dm + h, E).cost - M.dispatch(Dm - h, E).cost) / (2 * h), 1e-3);
    near(`emissions at the cap (${Dm}, ${E})`, r.co2, E, 1e-7);
  }
  const r = M.dispatch(34, 18); near('both marginal plants price the same', 300 + 0.9 * r.carbon, 450 + 0.4 * r.carbon, 1e-6); near('… and equal the price', r.price, 450 + 0.4 * r.carbon, 1e-6);
  near('average abatement cost = carbon price (one regime)', (r.cost - M.dispatch(34, null).cost) / (M.dispatch(34, null).co2 - 18), r.carbon, 1e-6);
  ok('ch5 prose plant numbers', md.includes('每小时 18 千吨') && D.ch5.E === 18 && D.ch5.D === 34 && md.includes('需求正好是 28 吉瓦的时候'));
}
ok('ch5 binds', B['ch5.y1'] === '0' && B['ch5.y2'] === '25' && B['ch5.y3'] === '5' && B['ch5.dobj'] === '2,250' && B['ch5.p0'] === '450' && B['ch5.cost0'] === '9.02' && B['ch5.lo28'] === '300' && B['ch5.hi28'] === '450' && B['ch5.co20'] === '20.4' && B['ch5.gc'] === '15.2' && B['ch5.gg'] === '10.8' && B['ch5.dcost'] === '0.72' && B['ch5.tau'] === '300' && B['ch5.p1'] === '570' && B['ch5.g3'] === '6');

/* ch6: the exact excess loss; the moment recursion against Monte Carlo; floors scale with η/B; the batch curve */
{
  const o = D.ch6, Dt = M.sgdData(o), R = M.rng(3);
  for (let k = 0; k < 5; k++) { const w = [4 * R() - 1, 4 * R() - 3]; near('excess = loss − L*', Dt.excess(w), Dt.loss(w) - Dt.Ls, 1e-9); }
  for (const [Bt, eta, T] of [[1, 0.1, 40], [4, 0.2, 30], [16, 0.5, 15], [2, 0.05, 120]]) {
    const ex = M.sgdExpected(Dt, Bt, eta, T).curve[T]; let s = 0; const K = 600;
    for (let k = 0; k < K; k++) s += M.sgdPath(Dt, Bt, eta, T, 7000 + k)[T];
    near(`E[excess] recursion = Monte Carlo mean (B=${Bt}, η=${eta}, ${T} steps)`, s / K, ex, 0.06 * ex);
  }
  const f8a = M.sgdFloorExact(Dt, 8, 0.1), f8b = M.sgdFloorExact(Dt, 8, 0.2), f64 = M.sgdFloorExact(Dt, 64, 0.1);
  ok('floor roughly doubles with η', f8b / f8a > 1.8 && f8b / f8a < 2.4, f8b / f8a); ok('floor roughly /8 with B ×8', f8a / f64 > 7 && f8a / f64 < 9, f8a / f64);
  near('floor B=8 η=0.1 vs long simulation', M.sgdFloor(Dt, 8, 0.1, 20000, 4), f8a, 0.1 * f8a);
  const bc = M.batchCurve(Dt, o.maxSteps), at = Bt => bc.find(z => z.B === Bt);
  for (let i = 1; i <= 5; i++) ok(`steps fall when B doubles below 32 (B=${bc[i].B})`, bc[i].steps < bc[i - 1].steps * 0.75, bc[i].steps + ' vs ' + bc[i - 1].steps);
  ok('above 128 doubling saves under a third of the steps', at(256).steps > 0.66 * at(128).steps && at(512).steps > 0.66 * at(256).steps);
  ok('examples grow fast above the critical batch', at(512).examples > 4 * at(32).examples);
  ok('defaults: B=8, η = best for B=8', M.BATCHES[o.Bi] === 8 && M.ETAS[o.ei] === at(8).eta);
  near('κ ≈ 10', M.eig2(Dt.H)[1] / M.eig2(Dt.H)[0], 10.2, 0.5);
  ok('prose literals: 0.1 and 0.2 at B 8, 64', md.includes('批量 8、步长 0.1') && md.includes('加倍到 0.2') && md.includes('批量加到 64、步长仍是 0.1') && md.includes('16 个候选值') && M.ETAS.length === 16);
  ok('ETAS ascending, factor 1.5', M.ETAS.every((e, i) => i === 0 || Math.abs(e / M.ETAS[i - 1] - 1.5) < 0.01));
}
ok('ch6 binds', B['ch6.s1'] === '1,161' && B['ch6.s32'] === '48' && B['ch6.s512'] === '14' && B['ch6.e1'] === '1,161' && B['ch6.e32'] === '1,536' && B['ch6.e512'] === '7,168' && B['ch6.ratio'] === '6.2' && B['ch6.f8a'] === '0.00104' && B['ch6.f8b'] === '0.00223' && B['ch6.f64'] === '0.000128' && B['ch6.kappa'] === '10' && B['ch6.N'] === '1,000');

/* ch7: branch and bound against brute force; the LP bound and the rounded LP */
for (const kind of ['unc', 'corr']) for (const seed of [1, 2, 3, 4]) for (const nn of [8, 14, 18]) {
  const K = M.items(nn, kind, seed), b = M.bnb(K), bf = M.brute(K), l = M.lpKnap(K);
  ok(`bnb = brute force (${kind}, n=${nn}, seed ${seed})`, b.best === bf, b.best + ' vs ' + bf);
  ok(`LP bound ≥ best ≥ rounded LP (${kind}, ${nn}, ${seed})`, l.val >= bf - 1e-9 && bf >= l.down);
  ok(`bnb set feasible and worth best (${kind}, ${nn}, ${seed})`, b.set.reduce((s, i) => s + K.it[i].w, 0) <= K.cap && b.set.reduce((s, i) => s + K.it[i].v, 0) === b.best);
}
{
  const K = M.items(20, 'unc', D.ch7.seed); ok('default instance: brute force = bnb at n = 20', M.brute(K) === M.bnb(K).best);
  const tr = M.bnbTree(M.items(D.ch7.tree.n, 'unc', D.ch7.tree.seed)); ok('tree best = brute force', tr.best === M.brute(M.items(D.ch7.tree.n, 'unc', D.ch7.tree.seed))); ok('tree has pruned nodes', tr.T.some(q => q.kind === 'pruned'));
  ok('correlated items: value = weight + 10', M.items(10, 'corr', 1).it.every(q => q.v === q.w + 10) && md.includes('价值总比重量多 10'));
  ok('corr needs far more nodes than unc at 34', M.bnb(M.items(34, 'corr', D.ch7.seed)).nodes > 100 * M.bnb(M.items(34, 'unc', D.ch7.seed)).nodes);
}
ok('ch7 binds', B['ch7.cap'] === '583' && B['ch7.best'] === '763' && B['ch7.lp'] === '773.3' && B['ch7.nodes'] === '41' && B['ch7.down'] === '710' && B['ch7.all'] === '1,048,576' && B['ch7.nodesc'] === '85,774');

/* ch8: the central path: gap m/t, dual feasibility, suboptimality bound, convergence to the simplex vertex */
{
  const c = D.ch4.c, A = M.barrierRows(), lp = M.bakery(c);
  for (const tt of [0.001, 0.01, 0.064, 0.5, 4, 16]) {
    const r = M.centralPoint(c, tt, [10, 10]);
    near('Aᵀλ = c, x (t=' + tt + ')', A.reduce((s, q, i) => s + q.a[0] * r.lam[i], 0), c[0], 1e-6 * c[0]); near('Aᵀλ = c, y (t=' + tt + ')', A.reduce((s, q, i) => s + q.a[1] * r.lam[i], 0), c[1], 1e-6 * c[1]);
    near('duality gap = m/t (t=' + tt + ')', A.reduce((s, q, i) => s + q.b * r.lam[i], 0) - r.obj, 5 / tt, 1e-6 * (5 / tt));
    ok('suboptimality ≤ m/t (t=' + tt + ')', lp.obj - r.obj <= 5 / tt + 1e-9 && lp.obj - r.obj >= 0);
    ok('strictly inside (t=' + tt + ')', A.every(q => q.b - q.a[0] * r.x[0] - q.a[1] * r.x[1] > 0));
  }
  const o = D.ch8, cp = M.centralPath(c, o.t0, o.mu, o.t0 * Math.pow(o.mu, o.kMax)), last = cp.P[cp.P.length - 1];
  ok('path has kMax + 2 points', cp.P.length === o.kMax + 2); near('path ends at the simplex vertex', Math.hypot(last.x[0] - lp.x[0], last.x[1] - lp.x[1]), 0, 0.01);
  ok('ch8 slider partial matches DEFAULTS', /id="c8T" min="0" max="14" step="1" value="6"/.test(fs.readFileSync(path.join(DIR, 'figures', 'ch8-model.html'), 'utf8')) && o.kMax === 14 && o.k === 6);
  ok('m = 5 in prose', md.includes('共 5 条'));
}
ok('ch8 binds', B['ch8.t1'] === '0.064' && B['ch8.g1'] === '78.1' && B['ch8.d1'] === '31.4' && B['ch8.t0'] === '0.001' && B['ch8.tmax'] === '16.384' && B['ch8.newt'] === '58', B['ch8.newt']);

/* worked examples written out in the text (2026-12-25): recomputed here, and the printed result must stand in both languages */
{
  const en = fs.readFileSync(path.join(DIR, 'content.en.md'), 'utf8'), f = (x, d) => M.fmt(x, d);
  const both = (name, ...ss) => ss.forEach(s => ok(name + ' printed: ' + s, md.includes(s) && en.includes(s)));
  // ch1: the chord inequality for x²; the Hessian of x² + 3y²; the bowl's height
  for (const [th, gap] of [[0.5, 1], [0.75, 0.75]]) { const x = th + 3 * (1 - th); near('chord − graph for x², θ=' + th, th + 9 * (1 - th) - x * x, gap, 1e-12); near('= θ(1−θ)(a−b)²', th * (1 - th) * 4, gap, 1e-12); }
  { const e = M.eig2([[2, 0], [0, 6]]); ok('Hessian eigenvalues 2 and 6', e[0] === 2 && e[1] === 6); near('½hᵀHh = f(h) = 13', (2 * 1 + 6 * 4) / 2, 1 + 3 * 4, 1e-12); }
  near('bowl height by hand', (2 * Math.SQRT1_2 + Math.SQRT2) * Math.exp(-0.1), M.SURF.convex.f(-Math.LN2 / 2, 0), 1e-12); both('bowl', '0.693', '2.828 × 0.905 = 2.559');
  // ch2: output at three input pairs, marginal cups per yuan at two splits, one extra yuan
  near('60 cups', M.prod(p2, 12, 12), 60, 1e-9); near('120 cups', M.prod(p2, 24, 24), 120, 1e-9); ok('about 91 cups', f(M.prod(p2, 24, 12), 0) === '91'); both('2^0.6', f(2 ** 0.6, 3));
  { const g6 = M.prodGrad(p2, 12, 12), s4 = M.budgetAt(p2, 0.4), g4 = M.prodGrad(p2, s4.x, s4.y); near('∂Q/∂x = 3', g6[0], 3, 1e-9); near('∂Q/∂y = 2', g6[1], 2, 1e-9); ok('split 0.4 is (8, 18)', Math.abs(s4.x - 8) < 1e-9 && Math.abs(s4.y - 18) < 1e-9); both('cups per yuan at 0.4', f(g4[0] / 30, 3), f(g4[1] / 20, 3), f(g4[0] / 30 - g4[1] / 20, 3)); }
  { const o1 = M.budgetOpt(Object.assign({}, p2, { I: 601 })); near('601 yuan: x = y = 12.02', Math.hypot(o1.x - 12.02, o1.y - 12.02), 0, 1e-9); both('601', '12.02 = ' + f(o1.Q, 1)); }
  // ch3: the three conditions at the default optimum, the failing point, one whole machine hour
  { const p = Object.assign({}, p2, D.ch3), r = M.capOpt(p), g = M.prodGrad(p, r.x, r.y);
    both('KKT', f(r.x, 3), f(r.Q, 2), f(g[0], 3) + ' = λ × 30', 'λ = ' + f(r.lam, 5), f(g[1], 3) + ' = λ × 20 + μ = ' + f(20 * r.lam, 3), 'μ = ' + f(r.my, 3)); near('2.877 − 1.569 = 1.308', 2.877 - 1.569, r.my, 5e-4); near('staff slack 5.33', r.slack.X, 5.33, 5e-3);
    near('nothing balances 2.74', M.prodGrad(p, 10, 8)[0], 2.74, 5e-3); const r9 = M.capOpt(Object.assign({}, p, { Y: 9 })); near('x = 14 at 9 machine hours', r9.x, 14, 1e-9); both('one more hour', f(r9.Q, 2)); near('gain 1.12', r9.Q - r.Q, 1.12, 5e-3); }
  // ch5: plant table, cost and emissions, abatement
  { const P = M.PLANTS; ok('plant table', JSON.stringify(P.map(q => [q.cap, q.cost, q.co2])) === '[[8,40,0],[20,300,0.9],[12,450,0.4],[6,700,0.55]]'); near('9,020', 8 * 40 + 20 * 300 + 6 * 450, M.dispatch(34, null).cost, 1e-9); near('20.4', 20 * 0.9 + 6 * 0.4, M.dispatch(34, null).co2, 1e-9);
    near('4.8 GW move', (20.4 - 18) / 0.5, 20 - M.dispatch(34, 18).g[1], 1e-9); near('720', 4.8 * 150, M.dispatch(34, 18).cost - M.dispatch(34, null).cost, 1e-6); near('300 yuan/t', 150 / 0.5, M.dispatch(34, 18).carbon, 1e-6); }
  // ch6: Σ1/t², jitter ratios
  near('Σ 1/t² ≈ 1.645', Math.PI ** 2 / 6, 1.645, 5e-4); { const Dt = M.sgdData(D.ch6), F = (b, e) => M.sgdFloorExact(Dt, b, e); both('jitter', f(F(8, 0.2) / F(8, 0.1), 1), '1/' + f(F(8, 0.1) / F(64, 0.1), 1)); near('0.0015625', 0.1 / 64, 0.0015625, 1e-15); }
  // ch7: the three-item truck by brute force; growth of 2ⁿ
  { const it = [[6, 60], [5, 45], [5, 44]]; let best = 0, with1 = 0; for (let b = 0; b < 8; b++) { const pick = it.filter((_, i) => b >> i & 1), w = pick.reduce((s, q) => s + q[0], 0), v = pick.reduce((s, q) => s + q[1], 0); if (w <= 10) { best = Math.max(best, v); if (b & 1) with1 = Math.max(with1, v); } } ok('truck: best 89, with A 60, bound 96', best === 89 && with1 === 60 && 60 + 45 * 4 / 5 === 96); }
  ok('2^20 and 2^40', 2 ** 20 > 1e6 && 2 ** 40 > 1e12);
  // ch8: the barrier penalty, multiplier × slack = 1/t, the gap after 14 doublings; the log term is ADDED to a profit
  near('−72', Math.log(0.01) / 0.064, -72, 0.1); near('−108', Math.log(0.001) / 0.064, -108, 0.1); near('36 per factor 10', Math.log(10) / 0.064, 36, 0.05); near('7.2', -Math.log(0.01) / 0.64, 7.2, 0.01); near('10.8', -Math.log(0.001) / 0.64, 10.8, 0.01);
  { const r = M.centralPoint(D.ch4.c, 0.064, [10, 10]), A = M.barrierRows(); A.forEach((q, i) => near('multiplier × slack = 1/t, row ' + i, r.lam[i] * (q.b - q.a[0] * r.x[0] - q.a[1] * r.x[1]), 1 / 0.064, 1e-6)); both('gaps', f(5 / 0.064, 1), f(5 / 0.128, 1)); near('0.3 yuan', 5 / 16.384, 0.3, 0.01); }
  // stationarity of c·x + Σ log(slack)/t, with the plus sign, at every t of the lab; the wrong sign is far off
  { const A = M.barrierRows(), cc = D.ch4.c; for (const t of [0.001, 0.064, 0.64, 16.384]) { const x = M.centralPoint(cc, t, [10, 10]).x, s = [0, 1].map(j => A.reduce((u, q) => u - q.a[j] / (t * (q.b - q.a[0] * x[0] - q.a[1] * x[1])), 0)); near('gradient of profit + barrier is 0, t = ' + t, Math.hypot(cc[0] + s[0], cc[1] + s[1]), 0, 1e-5); ok('with a minus sign it is not, t = ' + t, Math.hypot(cc[0] - s[0], cc[1] - s[1]) > 50);
    const lam = A.map(q => 1 / (t * (q.b - q.a[0] * x[0] - q.a[1] * x[1]))); near('price of the resources − profit = 5/t, t = ' + t, A.reduce((u, q, i) => u + lam[i] * q.b, 0) - cc[0] * x[0] - cc[1] * x[1], 5 / t, 1e-4 / t); } }
  ok('barrier is added to the profit', md.includes('在利润上加上 Σ log') && en.includes('add Σ log(distance to each boundary) / t to the profit'));
}

/* lab partial defaults match DEFAULTS */
{
  const part = f => fs.readFileSync(path.join(DIR, 'figures', f), 'utf8'), v = (html, id) => +(html.match(new RegExp('id="' + id + '"[^>]*value="([^"]+)"')) || [])[1];
  const p2h = part('ch2-model.html'), p3 = part('ch3-model.html'), p4 = part('ch4-model.html'), p5 = part('ch5-model.html'), p6 = part('ch6-model.html'), p7 = part('ch7-model.html');
  ok('partial ch1 default surface', /name="c1S" value="nonconvex" checked/.test(part('ch1-model.html')) && D.ch1.surf === 'nonconvex');
  ok('partial ch2 = DEFAULTS', v(p2h, 'c2I') === D.ch2.I && v(p2h, 'c2Px') === D.ch2.px && v(p2h, 'c2S') === D.ch2.s);
  ok('partial ch3 = DEFAULTS', v(p3, 'c3I') === D.ch2.I && v(p3, 'c3Y') === D.ch3.Y && v(p3, 'c3X') === D.ch3.X);
  ok('partial ch4 = DEFAULTS', v(p4, 'c4Cx') === D.ch4.c[0] && v(p4, 'c4Cy') === D.ch4.c[1]);
  ok('partial ch5 = DEFAULTS', v(p5, 'c5D') === D.ch5.D && v(p5, 'c5E') === D.ch5.Eoff && +(p5.match(/id="c5E" min="([^"]+)"/) || [])[1] === D.ch5.Emin);
  ok('partial ch6 = DEFAULTS', v(p6, 'c6B') === D.ch6.Bi && v(p6, 'c6E') === D.ch6.ei);
  ok('partial ch7 = DEFAULTS', v(p7, 'c7N') === D.ch7.n && /name="c7K" value="unc" checked/.test(p7) && /min="5" max="34"/.test(p7) && D.ch7.nMin === 5 && D.ch7.nMax === 34);
}

/* page hygiene: no CJK in code; every must-link of the brief is present; C3 stays out of C16's and C2's territory */
for (const f of ['models.js', 'app.js', 'bindings.cjs']) ok('no CJK in ' + f, !/[㐀-鿿]/.test(fs.readFileSync(path.join(DIR, f), 'utf8').replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '')));
for (const f of fs.readdirSync(path.join(DIR, 'figures'))) ok('no CJK in figures/' + f, !/[㐀-鿿]/.test(fs.readFileSync(path.join(DIR, 'figures', f), 'utf8')));
const MUST = ['gradient-descent#step0', 'gradient-descent#step4', 'gradient-descent#step5', 'newton-method#step2', 'contour-lines#step1', 'taylor-series#step7',
  'scarcity-moves#c2', 'scarcity-moves#c1', 'supply-demand#step0', 'how-electricity-is-priced#ch2', 'how-electricity-is-priced#ch7', 'how-electricity-is-priced#ch4',
  'how-much-risk-is-worth-taking#ch2', 'how-much-risk-is-worth-taking#ch3', 'how-much-risk-is-worth-taking#ch9', 'why-a-few-firms-win#ch1',
  'how-a-chatbot-writes#ch7', 'backpropagation#step2', 'overfitting#step1', 'shortest-path#step1', 'how-postgresql-runs-a-query#ch2', 'how-llvm-compiles-your-code#ch8',
  'sorting#step4', 'auction-basics#step1', 'mechanism-design', 'where-taxes-fall#ch8', 'derivative#step2', 'linear-functions#step2', 'inequalities#step1',
  'simultaneous-equations#step1', 'simultaneous-equations#step2', 'eigenvectors#step1', 'regression-correlation#step1'];
for (const m of MUST) ok('must-link ' + m, md.includes('[[' + m));
ok('no Bellman / dynamic programming (C16 owns them)', !/贝尔曼|动态规划|Bellman|dynamic programming/i.test(md));
ok('C2 linked at its ch4 (live since w2)', md.includes('[[how-much-is-in-a-table#ch4|') && !md.replace(/\[\[[^\]]*\]\]/g, '').includes('一张大表里到底有多少信息'));
ok('REGISTRY relatedPages avoid C2', !JSON.stringify(JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')).concepts.map(c => c.relatedPages)).includes('how-much-is-in-a-table'));
const used = new Set((md.match(/\{=([\w.]+)\}/g) || []).map(s => s.slice(2, -1)));
for (const u of used) ok('binding exists ' + u, B[u] != null); for (const k of Object.keys(B)) ok('binding used ' + k, used.has(k));

console.log(`${n - fails}/${n} checks passed`);
process.exit(fails ? 1 : 0);
