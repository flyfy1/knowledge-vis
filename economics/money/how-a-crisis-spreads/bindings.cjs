// Prose numbers computed from models.js at build time ({=name} in content.*.md).
// Language-neutral; tests/models.cjs pins every value.
module.exports = M => {
  const b = {};
  const f = (x, d) => M.fmt(x, d, 'en');

  /* ch2 repo */
  const r2 = M.repo(100, 2);
  b['ch2.cash2'] = f(r2.cash, 0); b['ch2.own2'] = f(r2.own, 0);
  b['ch2.lev2'] = f(r2.maxLev, 0); b['ch2.lev4'] = f(M.repo(100, 4).maxLev, 0); b['ch2.lev50'] = f(M.repo(100, 50).maxLev, 0);

  /* ch3 haircut spiral */
  const s = M.spiral({}), sm = M.spiral({ mu: 1 });
  b['ch3.naive'] = f(s.naive, 0); b['ch3.sold'] = f(s.S, 1); b['ch3.mult'] = f(s.mult, 2);
  b['ch3.drop'] = f(s.priceDrop, 2); b['ch3.eq'] = f(s.E, 2);
  b['ch3.soldMu'] = f(sm.S, 1); b['ch3.hEndMu'] = f(sm.hEnd, 1);
  b['ch3.crit'] = f(M.spiralCritical(4, 0), 1);

  /* ch4 leverage targeting */
  const c = M.levCompare({});
  b['ch4.vup'] = f(c.vUp, 2); b['ch4.vfall'] = f(c.vFall, 2);
  b['ch4.up'] = f(c.target.upPct, 2); b['ch4.fall'] = f(c.target.fallPct, 2);
  b['ch4.rup'] = f(c.rebal.upPct, 2); b['ch4.rfall'] = f(c.rebal.fallPct, 2);
  b['ch4.g'] = f(c.gain, 2); b['ch4.amp'] = f(c.amp, 2);

  /* ch5 common holdings */
  const h0 = M.commonHoldings({ omega: 0 }), h5 = M.commonHoldings({ omega: 50 });
  b['ch5.e0iso'] = f(h0.E[0], 2); b['ch5.salesIso'] = f(h0.totalSales, 1);
  b['ch5.e0half'] = f(h5.E[0], 2); b['ch5.byHalf'] = f(h5.bystanderLoss, 1); b['ch5.eByHalf'] = f(h5.E[1], 2);
  b['ch5.salesHalf'] = f(h5.totalSales, 1); b['ch5.salesRatio'] = f(h5.totalSales / h0.totalSales, 1);

  /* ch6 LDI */
  const l = M.ldi({}), lr = M.ldi({ rho: 50 }), lc = M.ldi({ cb: true, cap: 10 });
  b['ch6.tot'] = f(l.total, 0); b['ch6.amp'] = f(l.amp, 1); b['ch6.g'] = f(l.gain, 2);
  b['ch6.totRho'] = f(lr.total, 0); b['ch6.totCb'] = f(lc.total, 0);
  const bpLoss = M.LDI_DEFAULT.L * 20 / 1e4 * 100;      // % of NAV per bp: L × duration × 1bp
  b['ch6.bpLoss'] = f(bpLoss, 1); b['ch6.bpCap'] = f(100 / bpLoss, 0);
  b['ch6.Lneed'] = f(1 / (20 * M.FACTS.boe.resil / 1e4), 0);   // L·Dur·Δy = 100% of NAV

  /* ch7 Eisenberg–Noe */
  const E = (net, sv) => M.eisenbergNoe({ net, s: sv }).nDef;
  b['ch7.sSmall'] = f(6, 0); b['ch7.sBig'] = f(12, 0);
  b['ch7.cSmall'] = f(E('complete', 6), 0); b['ch7.rSmall'] = f(E('ring', 6), 0); b['ch7.kSmall'] = f(E('clusters', 6), 0);
  b['ch7.cBig'] = f(E('complete', 12), 0); b['ch7.rBig'] = f(E('ring', 12), 0); b['ch7.kBig'] = f(E('clusters', 12), 0);
  const thr = (net, k) => { let lo = 0, hi = 30; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (M.eisenbergNoe({ net, s: m }).nDef >= k) hi = m; else lo = m; } return hi; };
  b['ch7.cThr'] = f(thr('complete', 2), 0); b['ch7.kThr'] = f(thr('clusters', 2), 1);

  /* ch8 Minsky + VaR haircuts */
  const m = M.minsky({}), m6 = M.minsky({ r: 6 }), m0 = M.minsky({ n: 0 });
  b['ch8.h'] = f(m.hedge, 1); b['ch8.s'] = f(m.spec, 1); b['ch8.p'] = f(m.ponzi, 1);
  b['ch8.h6'] = f(m6.hedge, 1); b['ch8.p6'] = f(m6.ponzi, 1); b['ch8.pRatio'] = f(m6.ponzi / m.ponzi, 0); b['ch8.h0'] = f(m0.hedge, 1);
  const v5 = M.varHaircut(5), v20 = M.varHaircut(20);
  b['ch8.h5'] = f(v5.h, 1); b['ch8.l5'] = f(v5.maxLev, 0); b['ch8.h20'] = f(v20.h, 1); b['ch8.l20'] = f(v20.maxLev, 0);

  /* ch9 tranches */
  const t10 = M.tranches({ rho: 10 }), t30 = M.tranches({ rho: 30 });
  b['ch9.mean'] = f(t10.mean, 1);
  b['ch9.eq10'] = f(t10.el[0], 1); b['ch9.mz10'] = f(t10.el[1], 2); b['ch9.sn10'] = f(t10.pHit[2], 4);
  b['ch9.eq30'] = f(t30.el[0], 1); b['ch9.mz30'] = f(t30.el[1], 2); b['ch9.sn30'] = f(t30.pHit[2], 2);
  b['ch9.snRatio'] = f(t30.pHit[2] / t10.pHit[2], 0);
  return b;
};
