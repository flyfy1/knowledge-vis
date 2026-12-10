// Numbers in the prose, computed from models.js at build time ({=name} in content.*.md). Language-neutral.
// The running example is M.DEFAULTS.bs (an underlying at 500, strike 500, 30 days, sigma 20%, r 3%, no dividend), the
// same settings the labs start from. tests/models.cjs re-derives every value with an independent implementation.
module.exports = M => {
  const b = {}, f = (x, d) => M.fmt(x, d), P = (x, d) => f(x * 100, d == null ? 1 : d) + '%', A = (x, d) => f(Math.abs(x), d);
  const BS = M.DEFAULTS.bs, bs = o => M.bs({ ...BS, ...o }), day = d => d / 365;

  /* ch1: price as a function */
  const c = bs({}), p = bs({ right: 'P' });
  b['ch1.c'] = f(c.price, 2); b['ch1.p'] = f(p.price, 2); b['ch1.cp'] = f(c.price - p.price, 2);
  const c520 = bs({ S: 520 }); b['ch1.c520'] = f(c520.price, 2); b['ch1.tv520'] = f(c520.price - 20, 2);
  b['ch1.c40'] = f(bs({ sigma: 0.4 }).price, 2); b['ch1.rt'] = f(bs({ T: day(120) }).price / c.price, 2);

  /* ch2: the cloud, one year out, K 550 */
  const cl = M.cloud({ S: 500, T: 1, r: 0.03, sigma: 0.2 }), k550 = bs({ K: 550, T: 1 });
  b['ch2.med'] = f(cl.median, 0); b['ch2.mean'] = f(cl.mean, 0); b['ch2.p550'] = P(cl.pAbove(550)); b['ch2.d550'] = P(k550.delta);
  b['ch2.gap'] = f((k550.delta - k550.pItm) * 100, 1);
  const sd30 = 500 * 0.2 * Math.sqrt(day(30)); b['ch2.sd30'] = f(sd30, 1); b['ch2.approx'] = f(0.4 * sd30, 2);
  /* Hull's textbook cases */
  const h = { S: 42, K: 40, T: 0.5, r: 0.1, sigma: 0.2 };
  b['hull.c'] = f(M.bs({ ...h, right: 'C' }).price, 2); b['hull.p'] = f(M.bs({ ...h, right: 'P' }).price, 2);
  const hg = M.bs({ S: 49, K: 50, T: 20 / 52, r: 0.05, sigma: 0.2, right: 'C' });
  b['hullg.c'] = f(hg.price, 2); b['hullg.d'] = f(hg.delta, 3); b['hullg.g'] = f(hg.gamma, 3); b['hullg.th'] = f(hg.theta, 2);
  b['hullg.v'] = f(hg.vega, 1); b['hullg.rho'] = f(hg.rho, 2); b['hullg.sh'] = f(Math.round(hg.delta * 1000) * 100, 0);
  const tot = Math.round(hg.price * 100000 / 1000) * 1000; b['hullg.tot'] = f(tot, 0); b['hullg.edge'] = f(300000 - tot, 0);

  /* ch3: delta */
  b['ch3.dC'] = f(c.delta, 3); b['ch3.pC'] = f(c.pItm, 3); b['ch3.dP'] = f(p.delta, 3);
  const k520 = bs({ K: 520 }); b['ch3.d520'] = f(k520.delta, 3); b['ch3.p520'] = f(k520.pItm, 3);

  /* ch4: gamma and the P&L explain (long one ATM call, +10, one day) */
  const g1 = bs({ T: day(1) });
  b['ch4.g30'] = f(c.gamma, 4); b['ch4.dd10'] = f(c.gamma * 10, 2); b['ch4.g1'] = f(g1.gamma, 4); b['ch4.gratio'] = f(g1.gamma / c.gamma, 1);
  const ex = M.explain(BS, 10, 1, 0, 1);
  b['ch4.full'] = f(ex.full * 100, 0); b['ch4.dl'] = f(ex.delta * 100, 0); b['ch4.gm'] = f(ex.gamma * 100, 0); b['ch4.th'] = f(ex.theta * 100, 0); b['ch4.res'] = f(ex.resid * 100, 1);

  /* ch5: theta per contract per day, ATM and 20 out of the money; the rent and the break-even move */
  for (const d of [90, 30, 7, 1]) b['ch5.th' + d] = A(bs({ T: day(d) }).thetaDay * 100, 1);
  for (const d of [30, 7, 1]) b['ch5.o' + d] = A(bs({ K: 520, T: day(d) }).thetaDay * 100, 1);
  b['ch5.rent30'] = f(0.5 * BS.sigma * BS.sigma * BS.S * BS.S * c.gamma / 365 * 100, 1);
  const be = M.breakeven(BS); b['ch5.be30'] = f(be, 2); b['ch5.bep30'] = P(be / BS.S, 2);

  /* ch6: vega and the earnings model (stock 100, base vol 30%, event sd 6%, 7 days) */
  b['ch6.v30'] = f(c.vegaPt * 100, 1); b['ch6.vrel'] = P(c.vegaPt / c.price); b['ch6.v90'] = f(bs({ T: day(90) }).vegaPt * 100, 1); b['ch6.v7'] = f(bs({ T: day(7) }).vegaPt * 100, 1);
  const E = M.DEFAULTS.event, e0 = M.earnings({ ...E, move: 0 });
  b['ch6.ivpre'] = P(e0.ivPre); b['ch6.iv30'] = P(M.eventIV(E.sigB, E.e, day(30))); b['ch6.iv60'] = P(M.eventIV(E.sigB, E.e, day(60)));
  b['ch6.totsd'] = P(Math.sqrt(E.sigB * E.sigB * day(E.dte) + E.e * E.e));
  b['ch6.strad'] = f(e0.strad0 * 100, 0); b['ch6.imp'] = P(e0.implied); b['ch6.crush'] = A(e0.pnl * 100, 0); b['ch6.crushp'] = P(-e0.pnl / e0.strad0, 0);
  b['ch6.need'] = P(e0.need); b['ch6.pnl4'] = A(M.earnings({ ...E, move: 0.04 }).pnl * 100, 0); b['ch6.pnl8'] = f(M.earnings({ ...E, move: 0.08 }).pnl * 100, 0);

  /* ch7: rho and dividends */
  b['ch7.r30'] = f(c.rhoPt * 100, 1); b['ch7.rp30'] = P(c.rhoPt / c.price);
  for (const d of [365, 730]) { const x = bs({ T: day(d) }); b['ch7.rp' + d] = P(x.rhoPt / x.price); }
  b['ch7.c0'] = f(bs({ T: 1, r: 0 }).price, 2); b['ch7.c5'] = f(bs({ T: 1, r: 0.05 }).price, 2);
  b['ch7.p0'] = f(bs({ T: 1, r: 0, right: 'P' }).price, 2); b['ch7.p5'] = f(bs({ T: 1, r: 0.05, right: 'P' }).price, 2);
  b['ch7.cq0'] = f(bs({ T: 1 }).price, 2); b['ch7.cq'] = f(bs({ T: 1, q: 0.015 }).price, 2);

  /* ch8: position Greeks at the start (500, 30 days, 20%) */
  const G = id => M.book(M.STRATS[id], M.DEFAULTS.book);
  const csp = G('csp'), cc = G('cc'), bp = G('bullput'), st = G('straddle'), ic = G('condor');
  b['ch8.cspD'] = f(csp.delta, 0); b['ch8.cspT'] = f(csp.thetaDay, 1); b['ch8.cspV'] = f(csp.vegaPt, 1);
  b['ch8.ccD'] = f(cc.delta, 0); b['ch8.ccT'] = f(cc.thetaDay, 1); b['ch8.ccV'] = f(cc.vegaPt, 1);
  b['ch8.bpD'] = f(bp.delta, 0); b['ch8.bpT'] = f(bp.thetaDay, 1);
  b['ch8.stD'] = f(st.delta, 0); b['ch8.stT'] = A(st.thetaDay, 1); b['ch8.stV'] = f(st.vegaPt, 1);
  b['ch8.icD'] = f(ic.delta, 0); b['ch8.icT'] = f(ic.thetaDay, 1); b['ch8.icV'] = f(ic.vegaPt, 1);
  const cc500 = M.book([{ kind: 'S', qty: 1 }, { kind: 'C', K: 500, qty: -1 }], M.DEFAULTS.book), csp500 = M.book([{ kind: 'P', K: 500, qty: -1 }], M.DEFAULTS.book);
  b['ch8.int'] = f(cc500.thetaDay - csp500.thetaDay, 2);

  /* ch9: an 8% overnight gap against a hedged short 7-day ATM call */
  const o7 = { ...BS, T: day(7) }, gp = M.gap(o7, -0.08);
  b['ch9.loss8'] = f(gp.loss, 0); b['ch9.gest'] = f(gp.gammaEst, 0); b['ch9.prem7'] = f(M.bs(o7).price * 100, 0);
  return b;
};
