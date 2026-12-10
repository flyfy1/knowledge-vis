// Prose numbers computed from models.js at build time ({=name} in content.*.md).
// Language-neutral; tests/models.cjs re-derives the important ones independently.
module.exports = M => {
  const b = {};
  const f = (x, d) => M.fmt(x, d);
  const F = M.FACTS;

  /* ch1: Malthusian model, defaults jump 50%, gA 0.05%/yr, η 0.05 */
  const m1 = M.malthusSummary({ jump: 50, gA: 0.05 });
  b['ch1.beta'] = f(M.MALTHUS.beta, 1); b['ch1.nmax'] = f(M.MALTHUS.nMax, 1);
  b['ch1.j'] = f(50, 0); b['ch1.peak'] = f(m1.peakPct, 0); b['ch1.half'] = f(m1.half, 0);
  b['ch1.end'] = f(m1.endPct, 1); b['ch1.pop'] = f(m1.popX, 1);
  b['ch1.popJ'] = f(M.popAfterJump(50), 1); b['ch1.thr'] = f(m1.thr, 2);

  /* ch2: Maddison 1820 */
  b['f.uk1820'] = f(F.madUK1820, 0); b['f.cn1820'] = f(F.madCN1820, 0); b['f.ratio1820'] = f(F.madUK1820 / F.madCN1820, 1);

  /* ch3: machine calculator at the three illustrative price points */
  const R = (m, p) => { const P = M.PRESETS[p]; return M.machineReturn(m, P.w, P.pK, P.pE); };
  b['ch3.rate'] = f(M.RATE, 0);
  b['ch3.jEn'] = f(R('jenny', 'en'), 0); b['ch3.eEn'] = f(R('engine', 'en'), 1);
  b['ch3.jFr'] = f(R('jenny', 'fr'), 1); b['ch3.eFr'] = f(R('engine', 'fr'), 0);
  b['ch3.jCn'] = f(R('jenny', 'cn'), 1); b['ch3.eCn'] = f(R('engine', 'cn'), 0);
  b['ch3.beEn'] = f(M.breakEvenWage('engine', 1, 1), 2);

  /* ch7: engines at the default coal price */
  const P7 = 0.5, rN = M.engineReport('newcomen', P7), rW = M.engineReport('watt', P7), r44 = M.engineReport('corn1844', P7);
  const d = id => f(M.engine(id).duty, M.engine(id).duty % 1 ? 1 : 0);
  b['ch7.mj'] = f(M.COAL_MJKG, 0);
  b['ch7.dN'] = d('newcomen'); b['ch7.dS'] = d('smeaton'); b['ch7.dW'] = d('watt');
  b['ch7.d14'] = d('corn1814'); b['ch7.d44'] = d('corn1844'); b['ch7.dB'] = d('best');
  b['ch7.effN'] = f(rN.eff, 2); b['ch7.lbN'] = f(rN.lb, 0); b['ch7.tonN'] = f(Math.round(rN.tons / 10) * 10, 0);
  b['ch7.effW'] = f(rW.eff, 1); b['ch7.lbW'] = f(rW.lb, 0); b['ch7.tonW'] = f(Math.round(rW.tons / 10) * 10, 0);
  b['ch7.price'] = f(P7, 1); b['ch7.saved'] = f(rW.saved, 0); b['ch7.roy'] = f(rW.royalty, 0);
  b['ch7.imp14'] = f(M.annualImprovement('corn1814', 'corn1844'), 1); b['ch7.impAll'] = f(M.annualImprovement('newcomen', 'corn1844'), 1);
  b['ch7.carN'] = f(rN.carnot, 0); b['ch7.car44'] = f(r44.carnot, 0); b['ch7.eff44'] = f(r44.eff, 0);

  /* ch8: two-sector defaults */
  const o8 = { s: 10, gM: 4, gT: 0.6, n: 0.8 }, s8 = M.twoSectorSummary(o8);
  b['ch8.s'] = f(o8.s, 0); b['ch8.gM'] = f(o8.gM, 0); b['ch8.gT'] = f(o8.gT, 1); b['ch8.n'] = f(o8.n, 1);
  b['ch8.g0'] = f(s8.g0, 2); b['ch8.g40'] = f(s8.g40, 1); b['ch8.g70'] = f(s8.g70, 1); b['ch8.sh70'] = f(s8.share70, 0);
  b['ch8.cross'] = String(1760 + s8.cross);

  /* ch9: Engels' pause accounting on Allen's rounded numbers */
  const ratio = M.impliedShareRatio(F.allenY, F.allenW);
  b['ch9.y'] = f(F.allenY, 0); b['ch9.w'] = f(F.allenW, 0);
  b['ch9.yIdx'] = f(100 + F.allenY, 0); b['ch9.wIdx'] = f(100 + F.allenW, 0);
  b['ch9.ratio'] = f(ratio, 2); b['ch9.fall'] = f(100 * (1 - ratio), 0);
  return b;
};
