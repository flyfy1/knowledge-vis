// Numbers in the prose, computed from models.js and data.js at build time ({=name} in content.*.md). Language-neutral.
// Illustrative option numbers use M.DEFAULTS.bs (SPY 500, 30 days, 3%, no dividend), the same settings the labs start
// from; backtest numbers are rebuilt from data.js. tests/models.cjs re-derives them independently.
const path = require('path');
module.exports = M => {
  const D = require(path.join(__dirname, 'data.js')), L = M.load(D);
  const b = {}, f = (x, d) => M.fmt(x, d), P = (x, d) => f(x * 100, d == null ? 1 : d) + '%', PA = (x, d) => P(Math.abs(x), d);
  const BS = M.DEFAULTS.bs, pick = (sigma, right) => M.pickStrike({ ...BS, sigma, right: right || 'P' });
  const ann = p => p.price / p.K * 365 / 30;

  /* the backtest, standard rule, and the benchmarks */
  const R = M.mainRun(D, 'base'), g = R.g, Bm = M.benchmarks(D), F = M.mainRun(D, 'floor');
  const sales = g.trades.filter(t => t.code === 'P' || t.code === 'C');
  b['bt.tot'] = P(R.s.totalReturn); b['bt.cagr'] = P(R.s.cagr, 2); b['bt.mdd'] = PA(R.s.maxDD);
  b['bt.prem'] = f(g.prem.at(-1), 0); b['bt.real'] = f(g.real.at(-1), 0); b['bt.div'] = f(g.divs.at(-1), 0); b['bt.liab'] = f(g.liab.at(-1), 0);
  b['bt.pnl'] = f(R.s.final - D.initial, 0); b['bt.days'] = f(L.dates.length, 0); b['bt.sales'] = String(sales.length);
  b['bt.puts'] = String(sales.filter(t => t.code === 'P').length); b['bt.calls'] = String(sales.filter(t => t.code === 'C').length);
  b['bt.assign'] = String(g.trades.filter(t => t.code === 'p').length);
  b['h.tot'] = P(Bm.s100.totalReturn); b['h.cagr'] = P(Bm.s100.cagr, 2); b['h.mdd'] = PA(Bm.s100.maxDD);
  b['f.tot'] = P(Bm.sFull.totalReturn); b['f.cagr'] = P(Bm.sFull.cagr, 2); b['f.mdd'] = PA(Bm.sFull.maxDD);
  b['expo.w'] = P(R.s.exposure); b['expo.h'] = P(Bm.s100.exposure); b['expo.f'] = P(Bm.sFull.exposure);

  /* ch1: one cash-secured put, SPY 500, sigma 20% */
  const p20 = pick(0.2);
  b['ch1.K'] = String(p20.K); b['ch1.dist'] = P(1 - p20.K / BS.S); b['ch1.prem'] = f(p20.price, 2); b['ch1.premC'] = f(p20.price * 100, 0);
  b['ch1.coll'] = f(p20.K * 100, 0); b['ch1.yield'] = P(p20.price / p20.K, 2); b['ch1.ann'] = P(ann(p20)); b['ch1.be'] = f(p20.K - p20.price, 2);
  b['ch1.pitm'] = P(p20.pItm, 0);
  b['ch1.pl480'] = f(-M.shortPut(480, p20.K, p20.price) * 100, 0); b['ch1.st480'] = f(-M.longStock(480, BS.S) * 100, 0);

  /* ch2: parity at K = 510 */
  const c510 = M.bs({ ...BS, K: 510, right: 'C' }).price, p510 = M.bs({ ...BS, K: 510, right: 'P' }).price;
  b['ch2.C'] = f(c510, 2); b['ch2.P'] = f(p510, 2); b['ch2.cp'] = f(p510 - c510, 2); b['ch2.pv'] = f(510 * Math.exp(-BS.r * BS.T) - BS.S, 2);

  /* ch3: the rule at three volatilities, and the first two trades of the backtest */
  const p10 = pick(0.1), p38 = pick(0.38);
  b['ch3.K10'] = String(p10.K); b['ch3.p10'] = f(p10.price, 2); b['ch3.a10'] = P(ann(p10));
  b['ch3.K38'] = String(p38.K); b['ch3.p38'] = f(p38.price, 2); b['ch3.a38'] = P(ann(p38));
  const iv = t => { const S = L.spot[t.i], T = (t.exp - L.off[t.i]) / 365, mid = M.fillOf(D, t).mid; return { S, mid, iv: M.impliedVol({ S, K: t.K, T, r: D.config.rate, q: 0, right: t.code }, mid) }; };
  const t1 = iv(sales[0]), t2 = iv(sales[1]);
  b['ch3.t1S'] = f(t1.S, 2); b['ch3.t1mid'] = f(t1.mid, 2); b['ch3.t1iv'] = P(t1.iv, 0);
  b['ch3.t2S'] = f(t2.S, 2); b['ch3.t2mid'] = f(t2.mid, 2); b['ch3.t2iv'] = P(t2.iv, 0);

  /* ch4: the first cycle and the worst one */
  const cy = M.cycles(D, 'base'), c1 = cy[0], worst = cy.reduce((a, c) => (c.cash < a.cash ? c : a));
  const part = (c, code) => M.sum(c.items.filter(t => t.code === code).map(t => t.cash));
  b['ch4.c1put'] = f(part(c1, 'P'), 2); b['ch4.c1calls'] = f(part(c1, 'C'), 2); b['ch4.c1div'] = f(part(c1, 'd'), 2);
  b['ch4.c1stock'] = f(part(c1, 'p') + part(c1, 'c'), 0); b['ch4.c1cash'] = f(c1.cash, 2);
  b['ch4.pos'] = String(cy.filter(c => c.cash > 0).length); b['ch4.neg'] = String(cy.filter(c => c.cash < 0).length);
  b['ch4.wCall'] = f(part(worst, 'C'), 2); b['ch4.wStock'] = f(-(part(worst, 'p') + part(worst, 'c')), 0); b['ch4.wCash'] = f(worst.cash, 0);

  /* ch5: the ledger at the end and on 2020-03-23 */
  b['ch5.gap'] = f(g.prem.at(-1) - (R.s.final - D.initial), 0);
  const k = M.at(L, '2020-03-23');
  b['ch5.premC'] = f(g.prem[k], 0); b['ch5.spotC'] = f(L.spot[k], 2); b['ch5.unrealC'] = f(-g.unreal[k], 0);
  b['ch5.pnlC'] = f(g.equity[k] - D.initial, 0); b['ch5.overC'] = f(g.prem[k] - (g.equity[k] - D.initial), 0);

  /* ch6: 2022 and the cash-interest overlay */
  const yr = (a, y) => a.find(x => x.year === y).ret;
  b['ch6.y22w'] = P(yr(R.annual, '2022'), 2); b['ch6.y22h'] = P(yr(Bm.a100, '2022'), 2); b['ch6.y22f'] = P(yr(Bm.aFull, '2022'), 2);
  b['ch6.w2'] = P(M.withInterest(D, 0, g.equity, g.cash, 0.02).at(-1) / D.initial - 1);
  b['ch6.h2'] = P(M.withInterest(D, 0, Bm.h100, Bm.cash100, 0.02).at(-1) / D.initial - 1);

  /* ch7: windows */
  const W = (id, fu) => M.windowCase(D, id, fu);
  const lr = W('long_run', 'reserve'), lm = W('long_run', 'monthly');
  b['ch7.lrRes'] = P(lr.wheel.s.totalReturn); b['ch7.lrMon'] = P(lm.wheel.s.totalReturn); b['ch7.lrDcaExpo'] = P(lm.dca.s.exposure, 0);
  const cr = W('crash_2020', 'reserve'), be = W('bear_2022', 'reserve'), ra = W('rally_2023', 'reserve');
  b['ch7.crWorst'] = f(cr.wheel.s.worstPnl, 0); b['ch7.crW'] = f(cr.wheel.s.netPnl, 0); b['ch7.crF'] = f(cr.floor.s.netPnl, 0); b['ch7.crD'] = f(cr.dca.s.netPnl, 0);
  b['ch7.beW'] = f(be.wheel.s.netPnl, 0); b['ch7.beWdd'] = PA(be.wheel.s.maxDD); b['ch7.beF'] = f(be.floor.s.netPnl, 0); b['ch7.beFdd'] = PA(be.floor.s.maxDD);
  b['ch7.beFexpo'] = P(be.floor.s.exposure, 0); b['ch7.beWexpo'] = P(be.wheel.s.exposure, 0);
  b['ch7.raW'] = f(ra.wheel.s.netPnl, 0); b['ch7.raD'] = f(ra.dca.s.netPnl, 0);

  /* ch8: rule and volatility variants */
  b['fl.tot'] = P(F.s.totalReturn); b['fl.prem'] = f(F.g.prem.at(-1), 0); b['fl.real'] = f(F.g.real.at(-1), 0);
  b['iv.lo'] = P(M.mainRun(D, 'iv080').s.totalReturn); b['iv.hi'] = P(M.mainRun(D, 'iv120').s.totalReturn);

  /* ch9: costs */
  const cost = o => M.stats(D, 0, M.withCosts(D, 'base', o).equity).totalReturn;
  b['ch9.zero'] = P(cost({ h: 0, slip: 0, comm: 0 })); b['ch9.h10'] = P(cost({ ...M.DEFAULTS.costs, h: 0.1 }));

  /* ch10: early exercise */
  b['ch10.nB'] = String(M.exDivCalls(D, 'base').length); b['ch10.nF'] = String(M.exDivCalls(D, 'floor').length);
  b['ch10.tv'] = f(M.earlyCall(M.DEFAULTS.early).timeValue, 2);
  return b;
};
