// Numbers in the prose, computed from models.js at build time ({=name} in content.*.md). Language-neutral.
// Simulated figures use the fixed sizes and seeds in M.DEFAULTS, the same ones app.js starts from. tests/models.cjs
// re-derives them.
module.exports = M => {
  const b = {}, D = M.DEFAULTS, f = (x, d) => M.fmt(x, d), P = (x, d) => f(x * 100, d == null ? 1 : d) + '%';

  /* ch1 */
  const L = o => M.lifetime({ ...D.ch1, ...o }).s;
  b['ch1.s2'] = P(L({})); b['ch1.pot2'] = f(M.lifetime(D.ch1).pot, 1); b['ch1.s0'] = P(L({ r: 0 })); b['ch1.s4'] = P(L({ r: 0.04 }));
  b['ch1.sNr35'] = P(L({ Nr: 35 })); b['ch1.sNw35'] = P(L({ Nw: 35 }));

  /* ch2 */
  const Y = (s, r) => f(M.yearsToTarget(s, r, D.ch2.w), 1);
  b['ch2.n20'] = Y(0.2, 0.03); b['ch2.n10'] = Y(0.1, 0.03); b['ch2.n40'] = Y(0.4, 0.03); b['ch2.n50'] = Y(0.5, 0.03);
  b['ch2.r6'] = Y(0.2, 0.06); b['ch2.r0'] = Y(0.2, 0).replace(/\.0$/, '');

  /* ch3 */
  b['ch3.pp30'] = f(100 * M.purchasing(0.03, 30), 1); b['ch3.need30'] = f(100 * M.nominalNeeded(0.03, 30), 1);
  b['ch3.pp2'] = f(100 * M.purchasing(0.02, 30), 1); b['ch3.pp20'] = P(M.purchasing(0.03, 20));
  b['ch3.real23'] = P(M.realRate(0.02, 0.03), 2);

  /* ch4 */
  const d4 = D.ch4, sim = o => M.withdrawSim({ ...d4, ...o });
  b['ch4.d0'] = f(M.depleteYears(25, 0), 0); b['ch4.d2'] = f(M.depleteYears(25, 0.02), 1); b['ch4.d3'] = f(M.depleteYears(25, 0.03), 1);
  b['ch4.rate30'] = P(M.rateFor(0.02, 30), 2); b['ch4.rate0'] = P(M.rateFor(0, 30), 2);
  b['ch4.trials'] = f(d4.trials, 0); b['ch4.p30'] = P(sim({}).pRun(30), 0); b['ch4.geo'] = P(Math.exp(M.lnParams(d4.m, d4.s).mu) - 1, 2);
  b['ch4.p30k20'] = P(sim({ K: 20 }).pRun(30), 0); b['ch4.p30k33'] = P(sim({ K: 100 / 3 }).pRun(30), 0);

  /* ch5 */
  const S = M.SEQ, d5 = D.ch5;
  b['ch5.mean'] = P(M.mean(S), 1); b['ch5.sd'] = P(M.sd(S), 1); b['ch5.geo'] = P(M.geo(S), 2);
  b['ch5.max'] = P(Math.max(...S), 1); b['ch5.min'] = P(Math.min(...S), 1);
  b['ch5.nw'] = f(M.runSeq(S, 1, false).end, 2);
  b['ch5.endOrig'] = f(M.runSeq(S, d5.K, true).end, 1); b['ch5.endBest'] = f(M.runSeq(M.bestFirst(S), d5.K, true).end, 1);
  b['ch5.depWorst'] = String(M.runSeq(M.worstFirst(S), d5.K, true).dep);
  b['ch5.trials'] = f(d5.trials, 0); b['ch5.p30'] = P(M.seqShuffles(S, d5.K, d5.trials, d5.seed).pOut30, 0);
  b['ch5.p30k25'] = P(M.seqShuffles(S, 25, d5.trials, d5.seed).pOut30, 0);
  b['ch5.depWorst25'] = String(M.runSeq(M.worstFirst(S), 25, true).dep);

  /* ch6 */
  const g = D.ch6, sv = a => M.surv(g.x, a - g.x, g.m, g.b);
  b['ch6.med'] = f(g.x + M.medianLife(g.x, g.m, g.b), 1); b['ch6.e65'] = f(M.expLife(g.x, g.m, g.b), 1);
  b['ch6.s90'] = P(sv(90)); b['ch6.s95'] = P(sv(95)); b['ch6.s100'] = P(sv(100), 1);
  b['ch6.dbl'] = f(g.b * Math.LN2, 1);
  b['ch6.a10'] =f(M.ageAtSurv(g.x, 0.1, g.m, g.b), 0);

  /* ch7 */
  const d7 = D.ch7, A = M.annuity(d7), sh = o => P(M.poolSim({ ...d7, ...o }).pShort, 0);
  b['ch7.self'] = P(A.self, 2); b['ch7.ax'] = f(A.aPop, 2); b['ch7.fair'] = P(A.fair, 2); b['ch7.credit'] = f(A.credit * 100, 2);
  b['ch7.sel'] = f(A.aPop / A.aIns, 2); b['ch7.priced'] = P(A.priced, 2); b['ch7.mwr'] = f(A.mwr, 2);
  b['ch7.short1000'] = sh({}); b['ch7.short100'] = sh({ N: 100 }); b['ch7.short10'] = sh({ N: 10 });
  b['ch7.short1000fair'] = sh({ dm: 0, load: 0 });

  /* ch8 */
  const L8 = p => M.lifetime({ ...D.ch8, p }).s;
  b['ch8.s0'] = P(L8(0)); b['ch8.s40'] = P(L8(0.4)); b['ch8.s60'] = P(L8(0.6)); b['ch8.step'] = f((L8(0) - L8(0.1)) * 100, 1);

  /* ch9 */
  const d9 = D.ch9, B = o => M.buffer({ ...d9, ...o });
  b['ch9.step'] = P(Math.exp(-1 / d9.mu), 0);
  b['ch9.p3'] = P(B({ B: 3 }).pOut, 0); b['ch9.p6'] = P(B({ B: 6 }).pOut, 0); b['ch9.p12'] = P(B({ B: 12 }).pOut, 0);
  b['ch9.bs'] = f(B({}).Bstar, 1); b['ch9.bsLo'] = f(B({ k: 0.3 }).Bstar, 0); b['ch9.bsHi'] = f(B({ k: 3 }).Bstar, 1);

  /* ch10 */
  const ac = M.avgCost([10, 5, 10]), r10 = M.lumpVsDca(D.ch10);
  b['ch10.cost'] = f(ac.cost, 1); b['ch10.avg'] = f(ac.avgPrice, 2); b['ch10.trials'] = f(D.ch10.trials, 0);
  b['ch10.p'] = P(r10.pLump, 0); b['ch10.med'] = f(r10.med, 2); b['ch10.lo'] = f(r10.lo, 2); b['ch10.hi'] = f(r10.hi, 2);
  return b;
};
