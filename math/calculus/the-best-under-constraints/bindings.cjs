// Numbers in the prose, computed from models.js at build time ({=name} in content.*.md). Language-neutral.
// Every lab starts from M.DEFAULTS, the same values used here, so an untouched lab shows the numbers in the prose.
// tests/models.cjs re-derives them independently.
module.exports = M => {
  const b = {}, D = M.DEFAULTS, f = (x, d) => M.fmt(x, d), P = (x, d) => f(x * 100, d == null ? 0 : d) + '%';
  const sig = x => String(+x.toPrecision(3));

  /* ch1 */
  const nc = M.scatter(M.SURF.nonconvex, D.ch1.grid), others = nc.mins.filter((_, i) => i !== nc.best).sort((p, q) => q.n - p.n);
  b['ch1.xs'] = f(-Math.LN2 / 2, 3); b['ch1.fs'] = f(2 * Math.SQRT2 * Math.exp(-0.1), 3);
  b['ch1.nmin'] = String(nc.mins.length); b['ch1.share'] = P(nc.share); b['ch1.share2'] = P(others[0].n / nc.n); b['ch1.share3'] = P(others[1].n / nc.n);
  { const B = M.SURF.nonconvex.box, k = 60; let neg = 0; for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) { const x = B[0] + (B[1] - B[0]) * (i + 0.5) / k, y = B[2] + (B[3] - B[2]) * (j + 0.5) / k; if (M.eig2(M.SURF.nonconvex.h(x, y))[0] < 0) neg++; } b['ch1.neg'] = P(neg / (k * k)); }

  /* ch2 */
  const p = D.ch2, o = M.budgetOpt(p), o1 = M.budgetOpt(Object.assign({}, p, { I: p.I + 1 })), s4 = M.budgetAt(p, 0.4);
  b['ch2.I'] = f(p.I, 0); b['ch2.px'] = f(p.px, 0); b['ch2.py'] = f(p.py, 0); b['ch2.I1'] = f(p.I + 1, 0);
  b['ch2.x'] = f(o.x, 0); b['ch2.y'] = f(o.y, 0); b['ch2.Q'] = f(o.Q, 0); b['ch2.lam'] = f(o.lam, 1); b['ch2.mc'] = f(o.mc, 0);
  b['ch2.dQ'] = f(o1.Q - o.Q, 1); b['ch2.Q4'] = f(s4.Q, 1); b['ch2.r4'] = f(s4.ratio, 2);

  /* ch3 */
  const q = M.capOpt(Object.assign({}, p, D.ch3)), qxy = M.capOpt(Object.assign({}, p, { X: 10, Y: D.ch3.Y }));
  b['ch3.x'] = f(q.x, 1); b['ch3.Q'] = f(q.Q, 1); b['ch3.loss'] = f(o.Q - q.Q, 1); b['ch3.lam'] = f(q.lam, 3); b['ch3.mc'] = f(1 / q.lam, 1); b['ch3.my'] = f(q.my, 2);
  b['ch3.Qxy'] = f(qxy.Q, 1); b['ch3.slack'] = f(qxy.slack.B, 0); b['ch3.myxy'] = f(qxy.my, 2); b['ch3.mxxy'] = f(qxy.mx, 2);

  /* ch4 */
  const c = D.ch4.c, r = M.bakery(c), V = M.polygon().filter(v => v[0] > 1e-9 || v[1] > 1e-9).sort((u, v) => v[0] - u[0]);
  V.forEach((v, i) => { b['ch4.v' + (i + 1)] = f(c[0] * v[0] + c[1] * v[1], 0); });
  b['ch4.x'] = f(r.x[0], 0); b['ch4.y'] = f(r.x[1], 0); b['ch4.obj'] = f(r.obj, 0); b['ch4.piv'] = String(r.pivots);
  b['ch4.flour'] = f(M.BAKERY[0].b - (2 * r.x[0] + r.x[1]), 0);
  const h = M.bakery([60, 40]); b['ch4.hx'] = f(h.x[0], 0); b['ch4.hy'] = f(h.x[1], 0);

  /* ch5 */
  const du = M.bakeryDual(c);
  b['ch5.y1'] = f(du.y[0], 0); b['ch5.y2'] = f(du.y[1], 0); b['ch5.y3'] = f(du.y[2], 0); b['ch5.dobj'] = f(du.obj, 0);
  const d0 = M.dispatch(D.ch5.D, null), d1 = M.dispatch(D.ch5.D, D.ch5.E), rg = M.priceRange(28, null);
  b['ch5.D'] = f(D.ch5.D, 0); b['ch5.g3'] = f(d0.g[2], 0); b['ch5.p0'] = f(d0.price, 0); b['ch5.cost0'] = f(d0.cost / 1000, 2);
  b['ch5.lo28'] = f(rg[0], 0); b['ch5.hi28'] = f(rg[1], 0); b['ch5.co20'] = f(d0.co2, 1);
  b['ch5.gc'] = f(d1.g[1], 1); b['ch5.gg'] = f(d1.g[2], 1); b['ch5.dcost'] = f((d1.cost - d0.cost) / 1000, 2); b['ch5.tau'] = f(d1.carbon, 0); b['ch5.p1'] = f(d1.price, 0);

  /* ch6 */
  const o6 = D.ch6, Dt = M.sgdData(o6), bc = M.batchCurve(Dt, o6.maxSteps), at = B => bc.find(z => z.B === B), ev = M.eig2(Dt.H);
  b['ch6.N'] = f(o6.N, 0); b['ch6.kappa'] = f(ev[1] / ev[0], 0); b['ch6.tgt'] = String(o6.target);
  b['ch6.s1'] = f(at(1).steps, 0); b['ch6.s32'] = f(at(32).steps, 0); b['ch6.s512'] = f(at(512).steps, 0);
  b['ch6.e1'] = f(at(1).examples, 0); b['ch6.e32'] = f(at(32).examples, 0); b['ch6.e512'] = f(at(512).examples, 0); b['ch6.ratio'] = f(at(512).examples / at(1).examples, 1);
  b['ch6.f8a'] = sig(M.sgdFloorExact(Dt, 8, 0.1)); b['ch6.f8b'] = sig(M.sgdFloorExact(Dt, 8, 0.2)); b['ch6.f64'] = sig(M.sgdFloorExact(Dt, 64, 0.1));

  /* ch7 */
  const o7 = D.ch7, K = M.items(o7.n, o7.kind, o7.seed), bb = M.bnb(K), l = M.lpKnap(K), Kc = M.items(o7.nc, 'corr', o7.seed);
  b['ch7.cap'] = f(K.cap, 0); b['ch7.n'] = String(o7.n); b['ch7.all'] = f(Math.pow(2, o7.n), 0); b['ch7.best'] = f(bb.best, 0); b['ch7.lp'] = f(l.val, 1);
  b['ch7.nodes'] = f(bb.nodes, 0); b['ch7.down'] = f(l.down, 0); b['ch7.nc'] = String(o7.nc); b['ch7.nodesc'] = f(M.bnb(Kc).nodes, 0);

  /* ch8 */
  const o8 = D.ch8, tMax = o8.t0 * Math.pow(o8.mu, o8.kMax), cp = M.centralPath(c, o8.t0, o8.mu, tMax), t1 = o8.t0 * Math.pow(o8.mu, o8.k);
  const pt = cp.P.find(z => Math.abs(z.t - t1) < 1e-12);
  b['ch8.t0'] = String(o8.t0); b['ch8.tmax'] = String(+tMax.toPrecision(6)); b['ch8.t1'] = String(+t1.toPrecision(6)); b['ch8.g1'] = f(5 / t1, 1);
  b['ch8.d1'] = f(r.obj - (c[0] * pt.x[0] + c[1] * pt.x[1]), 1); b['ch8.newt'] = String(cp.total);
  return b;
};
