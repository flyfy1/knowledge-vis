// Numbers in the prose, computed from models.js at build time ({=name} in content.*.md). Language-neutral.
// Every simulation uses the fixed seeds in M.DEFAULTS, the same settings the labs start from; tests/models.cjs
// re-derives the formula values independently and checks the simulated ones against their theoretical targets.
module.exports = M => {
  const b = {}, f = (x, d) => M.fmt(x, d), P = (x, d) => f(x * 100, d == null ? 1 : d) + '%', A = x => Math.abs(x);
  const D = M.DEFAULTS, s252 = Math.sqrt(M.DAYS);

  /* ch1: measuring volatility (sigma 20%, 21-day window) */
  b['ch1.d1'] = f(20 / s252, 2);
  const ct = M.theory.ccSpread(21), pt = M.theory.pkSpread(21);
  b['ch1.cct'] = P(ct); b['ch1.lo'] = P(0.2 * (1 - ct)); b['ch1.hi'] = P(0.2 * (1 + ct)); b['ch1.pkt'] = P(pt);
  b['ch1.eff'] = f(M.theory.pkEfficiency, 1);
  b['ch1.n5'] = String(Math.ceil(1 + 1 / (2 * 0.05 * 0.05)));
  b['ch1.pk5'] = String(Math.ceil(M.theory.pkEfficiency ? (2 / M.theory.pkEfficiency) / (4 * 0.05 * 0.05) : NaN));
  const e = M.estimators(D.est);
  b['ch1.cc'] = P(e.ccMean); b['ch1.ccs'] = '±' + P(e.ccSpread); b['ch1.pk'] = P(e.pkMean); b['ch1.pks'] = '±' + P(e.pkSpread);
  b['ch1.gapb'] = P(1 - Math.sqrt(0.7));
  /* discreteness bias of the range estimate: 4,000 simulated days, no gap */
  const long = M.simDays({ ...D.est, days: 4000 });
  b['ch1.bias'] = P(1 - M.pkVol(long.H, long.L, 4000, 4000) / D.est.sigma);

  /* ch2: the square-root rule */
  b['ch2.k'] = f(s252, 2); b['ch2.vm'] = f(20 * Math.sqrt(21 / 252), 2); b['ch2.a1'] = f(s252, 1);
  b['ch2.vrp'] = P(Math.sqrt(M.varianceRatio(20, 0.1)) - 1, 0); b['ch2.vrn'] = P(1 - Math.sqrt(M.varianceRatio(20, -0.1)), 0);

  /* ch3: GARCH(1,1), alpha 0.09, beta 0.89, long-run 16%, ten years, seed 11 */
  const th = M.garchTheory(D.garch), g = M.garchSample(D.garch);
  b['g.p'] = f(th.p, 2); b['g.hl'] = f(th.halfLife, 0); b['g.kt'] = f(th.kurt, 1); b['g.ac'] = f(th.acf1, 2);
  b['g.ks'] = f(g.kurt, 1); b['g.acs'] = f(g.acf1, 2); b['g.acr'] = f(g.acfR, 2); b['g.n4'] = String(g.n4); b['g.e4'] = f(g.normal4, 2);
  b['g.max'] = P(g.maxVol, 0); b['g.min'] = P(g.minVol, 0);
  const T = M.tailCounts(40), tl = v => (v >= 10 ? f(v, 0) : v >= 1 ? f(v, 1) : v >= 0.1 ? f(v, 2) : f(v, 4));
  b['t.3n'] = tl(T.normal[0]); b['t.3g'] = tl(T.garch[0]); b['t.4n'] = tl(T.normal[1]); b['t.4g'] = tl(T.garch[1]);
  b['t.5n'] = tl(T.normal[2]); b['t.5g'] = tl(T.garch[2]); b['t.4r'] = f(T.garch[1] / T.normal[1], 0);
  b['t.s87'] = f(20.5 / (16 / s252), 0);

  /* ch4: the VIX formula on the default strip */
  const s = M.strip(D.strip);
  b['s.ix'] = P(s.index); b['s.gap'] = f((s.index - s.atmIv) * 100, 1);
  b['s.ps'] = P(s.putShare, 0); b['s.far'] = P(s.farShare, 0);
  b['s.flat'] = P(M.strip({ ...D.strip, skew: 0, curv: 0, range: 0.6, dK: 0.5 }).index, 2);
  b['s.r10'] = P(M.strip({ ...D.strip, range: 0.1 }).index);

  /* ch5: the monthly short-straddle book (premium 3 points, one crash a decade of −20%, seed 5) */
  const K = 20; b['ins.max'] = f(K / 2, 0); b['ins.loss40'] = f(A((K * K - 1600) / (2 * K)), 0);
  const v = M.vrpBook(D.vrp), v0 = M.vrpBook({ ...D.vrp, premium: 0 });
  b['v.imp'] = P(v.avgImp); b['v.rv'] = P(v.avgSig); b['v.win'] = P(v.wins, 0); b['v.avg'] = f(v.avg, 2); b['v.prem'] = f(v.avgPrem, 2);
  b['v.tot'] = f(v.total, 0); b['v.worst'] = f(A(v.worst), 2); b['v.k'] = f(v.worstInWins, 1); b['v.dd'] = f(A(v.maxDD), 0); b['v.n'] = String(v.crashCount);
  b['v.zero'] = f(v0.avg, 2); b['v.zwin'] = P(v0.wins, 0);
  b['v.fair'] = f(M.vrpBook({ ...D.vrp, premium: 0, crashes: 0, months: 20000 }).avg, 2);
  let lo = 0, hi = 0.1; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (M.vrpBook({ ...D.vrp, premium: m, months: 20000 }).avg > 0) hi = m; else lo = m; }
  b['v.be'] = f(hi * 100, 1);

  /* ch6: term structure, roll, shock */
  const c = M.termModel(D.curve), h = M.termModel({ ...D.curve, v0: 0.4 });
  b['c.vix'] = P(c.a.vix); b['c.f1'] = P(c.a.f1); b['c.f2'] = P(c.a.f2); b['c.roll'] = P(c.roll); b['c.ry'] = P(c.rollYear, 0);
  b['c.vb'] = P(c.b.vix); b['c.vm'] = P(c.vixMove, 0); b['c.fm'] = P(c.futMove, 0);
  b['c.hvix'] = P(h.a.vix); b['c.hf1'] = P(h.a.f1); b['c.hroll'] = P(-h.roll);
  let wl = 1, wh = 10; for (let i = 0; i < 60; i++) { const m = (wl + wh) / 2; if (M.termModel({ ...D.curve, shock: m }).futMove >= 1) wh = m; else wl = m; }
  b['c.wipe'] = f(wh, 1);

  /* ch7: path dependence of a daily −1x product */
  const two = M.inversePath([0.5, -1 / 3]);
  b['x.two'] = P(two[2]); b['x.drop'] = P(1 - two[2]);

  /* ch8: leverage and drag (mu 8%, r 3%, sigma 25%, GARCH path seed 6) */
  const dr = D.drag, d = M.dragRun(dr);
  b['d.f1'] = P(M.logGrowth(dr, 1), 2); b['d.f3'] = P(M.logGrowth(dr, 3), 2); b['d.ar3'] = P(dr.r + 3 * (dr.mu - dr.r), 0);
  b['d.c1'] = P(d.cagr1); b['d.c3'] = P(d.cagrL); b['d.w'] = P(d.wL, 0); b['d.mu'] = P(d.muHat); b['d.rv'] = P(d.realised);
  b['d.pl3'] = P(d.pathL, 2); b['d.log3'] = P(d.logL, 2); b['d.best'] = f(M.bestL(dr), 1); b['d.gbest'] = P(M.logGrowth(dr, M.bestL(dr)), 1);
  return b;
};
