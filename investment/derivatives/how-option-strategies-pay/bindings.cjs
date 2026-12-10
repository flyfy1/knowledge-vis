// Numbers in the prose, computed from models.js at build time ({=name} in content.*.md). Language-neutral.
// Running example: M.DEFAULTS (S 500, 30 days, sigma 20%, r 3%, q 0). tests/models.cjs re-derives every value.
module.exports = M => {
  const b = {}, f = (x, d) => M.fmt(x, d), P = (x, d) => f(x * 100, d == null ? 1 : d) + '%', A = (x, d) => f(Math.abs(x), d);
  const O = { ...M.DEFAULTS }, S = M.STRATS;

  /* ch1: four building blocks */
  const cSum = M.summary(S.longcall, O, false), pSum = M.summary(S.longput, O, false), spSum = M.summary(S.shortput, O, false);
  b['ch1.cPx'] = f(cSum.cost / 100, 2); b['ch1.cCost'] = f(cSum.cost, 0); b['ch1.cBe'] = f(cSum.breakevens[0], 2);
  b['ch1.pPx'] = f(pSum.cost / 100, 2); b['ch1.pCost'] = f(pSum.cost, 0); b['ch1.pBe'] = f(pSum.breakevens[0], 2);
  b['ch1.spCred'] = f(-spSum.cost, 0); b['ch1.spBe'] = f(spSum.breakevens[0], 2); b['ch1.spMaxL'] = f(-spSum.maxLoss, 0);

  /* ch2: synthetic equivalence */
  b['ch2.synCost'] = f(M.cost(S.synth, O), 0);
  b['ch2.syn550'] = f(M.pnl(S.synth, O, 550, 30), 0);
  b['ch2.stk550'] = f(M.pnl(S.stock, O, 550, 30), 0);
  const qChk = M.synthCheck(M.TARGETS.stock, { stock: 0, call: 1, put: -1, bond: 1 }, { ...O, K: 500, q: 0.02 });
  b['ch2.qDiff'] = f(Math.abs(qChk.diff), 0);

  /* ch3: vertical spreads and collars */
  const bcSum = M.summary(S.bullcall, O, false), bpSum = M.summary(S.bullput, O, false);
  b['ch3.bcCost'] = f(bcSum.cost, 0); b['ch3.bcSave'] = f(cSum.cost - bcSum.cost, 0);
  b['ch3.bcPct'] = P(1 - bcSum.cost / cSum.cost, 0); b['ch3.bcMaxP'] = f(bcSum.maxProfit, 0);
  b['ch3.bcBe'] = f(bcSum.breakevens[0], 2);
  b['ch3.bpCred'] = f(-bpSum.cost, 0); b['ch3.bpMaxL'] = f(-bpSum.maxLoss, 0); b['ch3.bpBe'] = f(bpSum.breakevens[0], 2);
  const ppSum = M.summary(S.protput, O, false), colSum = M.summary(S.collar, O, false);
  b['ch3.ppCost'] = f(ppSum.cost - 50000, 0); b['ch3.colNet'] = f(colSum.cost - 50000, 0);
  b['ch3.colMaxL'] = f(-colSum.maxLoss, 0); b['ch3.colMaxP'] = f(colSum.maxProfit, 0);

  /* ch4: straddles, strangles, iron condors, butterflies, ratio spreads */
  const stSum = M.summary(S.straddle, O, false), sgSum = M.summary(S.strangle, O, false);
  const icSum = M.summary(S.condor, O, false), flySum = M.summary(S.fly, O, false), ratSum = M.summary(S.ratio, O, false);
  b['ch4.stCost'] = f(stSum.cost, 0); b['ch4.stLo'] = f(stSum.breakevens[0], 2); b['ch4.stHi'] = f(stSum.breakevens[1], 2);
  b['ch4.stPct'] = P((stSum.breakevens[1] - 500) / 500, 1);
  b['ch4.sgCost'] = f(sgSum.cost, 0); b['ch4.sgLo'] = f(sgSum.breakevens[0], 2); b['ch4.sgHi'] = f(sgSum.breakevens[1], 2);
  b['ch4.icCred'] = f(-icSum.cost, 0); b['ch4.icMaxL'] = f(-icSum.maxLoss, 0);
  b['ch4.icLo'] = f(icSum.breakevens[0], 2); b['ch4.icHi'] = f(icSum.breakevens[1], 2);
  b['ch4.flyCost'] = f(flySum.cost, 0); b['ch4.flyMaxP'] = f(flySum.maxProfit, 0);
  b['ch4.ratCost'] = f(ratSum.cost, 0); b['ch4.ratMaxP'] = f(ratSum.maxProfit, 0); b['ch4.ratBeHi'] = f(ratSum.breakevens[1], 2);

  /* ch5: calendar and diagonal spreads */
  b['ch5.calCost'] = f(M.cost(S.calendar, O), 0);
  b['ch5.calPeak'] = f(M.pnl(S.calendar, O, 500, 30), 0);
  b['ch5.cal460'] = f(M.pnl(S.calendar, O, 460, 30), 0);
  b['ch5.cal540'] = f(M.pnl(S.calendar, O, 540, 30), 0);
  const calDrop = [M.L('C', 500, -1, 30, { iv: 0.2 }), M.L('C', 500, 1, 60, { iv: 0.16 })];
  b['ch5.calDrop'] = f(M.value(calDrop, O, 500, 30) - M.cost(S.calendar, O), 0);
  b['ch5.diagCost'] = f(M.cost(S.diagonal, O), 0);
  b['ch5.diag520'] = f(M.pnl(S.diagonal, O, 520, 30), 0);

  /* ch6: probability of profit vs expected value */
  b['ch6.lcPop'] = P(M.brokerPop(S.longcall, O), 1);
  b['ch6.spPop'] = P(M.brokerPop(S.shortput, O), 1);
  b['ch6.icPop'] = P(M.brokerPop(S.condor, O), 1);
  b['ch6.bcPop'] = P(M.brokerPop(S.bullcall, O), 1);
  const W = { mu: 0.08, s: 0.17 };
  const icO = M.odds(S.condor, O, W, 1), lcO = M.odds(S.longcall, O, W, 1), spO = M.odds(S.shortput, O, W, 1);
  b['ch6.icRealPop'] = P(icO.pop, 1); b['ch6.icWin'] = f(icO.avgWin, 0); b['ch6.icLoss'] = f(-icO.avgLoss, 0); b['ch6.icEv'] = f(icO.ev, 0);
  b['ch6.lcRealPop'] = P(lcO.pop, 1); b['ch6.lcEv'] = f(lcO.ev, 0);
  b['ch6.spRealPop'] = P(spO.pop, 1); b['ch6.spEv'] = f(spO.ev, 0);

  /* ch7: margin and buying power */
  b['ch7.spCash'] = f(M.margin(S.shortput, O, 'cash'), 0);
  b['ch7.spMarg'] = f(M.margin(S.shortput, O, 'margin'), 0);
  b['ch7.bpMarg'] = f(M.margin(S.bullput, O, 'margin'), 0);
  b['ch7.icMarg'] = f(M.margin(S.condor, O, 'margin'), 0);
  b['ch7.ssMarg'] = f(M.margin(S.shortstrangle, O, 'margin'), 0);
  b['ch7.ccCash'] = f(M.margin(S.cc, O, 'cash'), 0);
  b['ch7.ccMarg'] = f(M.margin(S.cc, O, 'margin'), 0);

  /* ch8: before expiry */
  b['ch8.ic15'] = f(M.pnl(S.condor, O, 500, 15), 0);
  b['ch8.ic525d15'] = f(M.pnl(S.condor, O, 525, 15), 0);
  b['ch8.ic525d30'] = f(M.pnl(S.condor, O, 525, 30), 0);
  const stVdrop = [M.L('C', 500, 1, 30, { iv: 0.15 }), M.L('P', 500, 1, 30, { iv: 0.15 })];
  b['ch8.stVdrop'] = f(M.value(stVdrop, O, 500, 15) - M.cost(S.straddle, O), 0);

  /* ch9: ex-dividend early exercise */
  const ecO = { S: 540, K: 500, dte: 10, sigma: 0.2, r: 0.03, D: 2.0 };
  const ec = M.earlyCall(ecO);
  b['ch9.ex'] = f(ec.ex, 2); b['ch9.hold'] = f(ec.hold, 2); b['ch9.tv'] = f(ec.tv, 2);
  b['ch9.put'] = f(ec.put, 2); b['ch9.int'] = f(ec.interest, 2);
  b['ch9.crit'] = f(M.criticalS({ K: 500, dte: 10, sigma: 0.2, r: 0.03, D: 2.0 }), 2);

  return b;
};
