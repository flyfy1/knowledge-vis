// Numbers in the prose, computed from models.js at build time ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const b = {}, f = (x, d) => M.fmt(x, d), P = (x, d) => f(x, d == null ? 1 : d) + '%';
  const signed = (x, d) => (x > 0 ? '+' : '') + f(x, d == null ? 2 : d) + '%';

  /* ch2: Sharpe's arithmetic (US default & A-share preset) */
  const sh = M.sharpe(M.SHARPE_DEFAULT);
  b['ch2.p'] = P(sh.p, 0); b['ch2.pro'] = P(sh.pro, 0); b['ch2.ret'] = P(sh.ret, 0);
  b['ch2.gPro'] = signed(sh.gPro, 2); b['ch2.nPro'] = signed(sh.nPro, 2);
  b['ch2.nP'] = signed(sh.nP, 2); b['ch2.nAct'] = signed(sh.nAct, 2);

  const ash = M.sharpe(M.SHARPE_ASHARE);
  b['ch9.gPro'] = signed(ash.gPro, 2); b['ch9.nPro'] = signed(ash.nPro, 2);
  b['ch9.nP'] = signed(ash.nP, 2); b['ch9.nAct'] = signed(ash.nAct, 2);

  /* ch3: SPIVA facts & fee drag */
  const sp = M.FACTS.spiva;
  b['ch3.sp1'] = P(sp.large[0], 2); b['ch3.sp5'] = P(sp.large[2], 2);
  b['ch3.sp10'] = P(sp.large[3], 2); b['ch3.sp20'] = P(sp.large[5], 2);
  b['ch3.surv'] = P(sp.surv20, 2); b['ch3.n20'] = f(sp.n20, 0);
  b['ch3.sp500'] = P(M.FACTS.spivaRet20.sp500, 2); b['ch3.ew'] = P(M.FACTS.spivaRet20.largeEw, 2);

  const fd = M.feeDrag(M.FEE_DEFAULT);
  b['ch3.w0'] = f(fd.W0, 2); b['ch3.w1'] = f(fd.W1, 2);
  b['ch3.lost'] = P(fd.lost, 1); b['ch3.gainLost'] = P(fd.gainLost, 1);
  b['ch3.qyear'] = f(fd.quarterYear, 0);

  /* ch4: skewness & Bessembinder */
  const sk = M.skew(M.SKEW_DEFAULT), sp10 = M.skewPortfolios(M.SKEW_DEFAULT, 4000, 7);
  b['ch4.idx'] = P(sk.idxAnn, 1); b['ch4.med'] = P(sk.medianAnn, 1);
  b['ch4.below'] = P(sk.below, 1); b['ch4.net4'] = P(sk.netTop4, 1);
  b['ch4.under10'] = P(sp10.under, 1); b['ch4.med10'] = P(sp10.med, 1);
  b['ch4.besBelow'] = P(M.FACTS.bessembinder.belowBills, 1); b['ch4.besTop'] = P(M.FACTS.bessembinder.top, 0);

  /* ch5: 1000 coin-flipping managers & survivorship */
  const ex = M.monkeysExact(M.MONKEY_DEFAULT);
  b['ch5.pBeat'] = P(ex.pBeat, 1); b['ch5.st5ex'] = f(ex.streak5, 1);
  const mk = M.monkeys(M.MONKEY_DEFAULT);
  b['ch5.st5'] = f(mk.streak5, 0); b['ch5.rep'] = P(mk.rep, 1); b['ch5.stay'] = f(mk.stay, 0);
  b['ch5.trailAll'] = P(mk.trailAll, 1); b['ch5.meanAll'] = signed(mk.meanAll, 2);
  const mkS = M.monkeys({ ...M.MONKEY_DEFAULT, close: true });
  b['ch5.alive'] = P(mkS.alive, 1); b['ch5.trailAlive'] = P(mkS.trailAlive, 1);
  b['ch5.meanAlive'] = signed(mkS.meanAlive, 2);

  /* ch6: t-statistic & luck vs skill */
  const ts = M.tstat(M.TSTAT_DEFAULT);
  b['ch6.need'] = f(ts.need, 0); b['ch6.t20'] = f(ts.tNow, 2);
  b['ch6.pow'] = P(ts.power, 1); b['ch6.fp'] = P(ts.falsePos, 1); b['ch6.lucky'] = P(ts.lucky, 1);

  /* ch7: ETF creation-redemption arbitrage band */
  const eb = M.etfBand(M.ETF_DEFAULT);
  b['ch7.band'] = f(eb.bandBps, 0); b['ch7.lo'] = f(eb.lo, 2); b['ch7.hi'] = f(eb.hi, 2);
  b['ch7.mkt'] = f(eb.mkt, 2); b['ch7.excess'] = f(eb.excess, 0);

  /* ch10: top10 concentration */
  b['ch10.top10'] = P(M.FACTS.top10.w25, 1);
  b['ch10.peak2000'] = P(M.FACTS.top10.peak2000, 0);

  return b;
};
