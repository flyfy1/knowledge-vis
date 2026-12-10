// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, P = M.PUB;
  const man = M.person();
  const S = M.step(), S100 = M.step({ dEI: -100 }), S1000 = M.step({ dEI: -1000 });
  const D = M.diet(), D0 = M.diet({ bAT: 0 });
  const A = M.appetite(), A0 = M.appetite({ mode: 'none' });
  const Os = M.appetite({ effort: 300 }), Oa = M.appetite({ effort: 300, mode: 'asym' }), On = M.appetite({ effort: 300, mode: 'none' });
  const U = M.step({ dEI: P.upf.extra });
  const T = M.trial();
  const ex = 300, exNet = ex * (1 - P.careau / 100), X = M.step({ dEI: -exNet });
  const G = M.glp(), G68 = M.glp({ stopWk: 68 }), R = M.glp({ drug: 'tirz' });
  const pct = x => f(x * 100, 0);
  const tef0 = 0.1 * man.ei0, act0 = man.ei0 - man.rmr0 - tef0;
  return {
    // published averages the prose quotes (models.js PUB; from memory, BRIEF.md)
    'pub.bw0': f(P.bl.bw0, 0), 'pub.lost30': f(P.bl.lost30, 0), 'pub.net6y': f(P.bl.net6y, 0), 'pub.drop30': f(P.bl.drop30, 0),
    'pub.drop6y': f(P.bl.drop6y, 0), 'pub.ma30': f(P.bl.ma30, 0), 'pub.ma6y': f(P.bl.ma6y, 0),
    'pub.polidori': f(P.polidori, 0), 'pub.upfGain': f(P.upf.gain, 1), 'pub.upfLoss': f(P.upf.loss, 1), 'pub.careau': f(P.careau, 0),
    'pub.lf': f(P.dietfits.lf, 1), 'pub.lc': f(P.dietfits.lc, 1), 'pub.dfn': f(P.dietfits.n, 0),
    'pub.s1': f(P.step1.sema, 1), 'pub.s1p': f(P.step1.pbo, 1), 'pub.s1x': f(P.step1ext.lost, 1), 'pub.s1xr': f(P.step1ext.regained, 1),
    'pub.s4run': f(P.step4.run, 1), 'pub.s4c': f(P.step4.cont, 1), 'pub.s4s': f(P.step4.stop, 1),
    'pub.t15': f(P.surm1.t15, 1), 'pub.t10': f(P.surm1.t10, 1), 'pub.t5': f(P.surm1.t5, 1), 'pub.tp': f(P.surm1.pbo, 1),
    'pub.m4run': f(P.surm4.run, 1), 'pub.m4c': f(P.surm4.cont, 1), 'pub.m4s': f(P.surm4.stop, 1),
    'ch1.ei0': f(man.ei0, 0), 'ch1.rmr': f(man.rmr0, 0), 'ch1.rmrPct': pct(man.rmr0 / man.ei0), 'ch1.tef': f(tef0, 0),
    'ch1.act': f(act0, 0), 'ch1.fat': f(man.fatPct, 0), 'ch1.fatKg': f(man.F0, 0),
    'ch2.y1': f(-S.y1, 1), 'ch2.y1line': f(-S.y1line, 1), 'ch2.y3': f(-S.y3, 1), 'ch2.y3line': f(-S.y3line, 1),
    'ch2.eq': f(-S.eq, 1), 'ch2.half': f(S.half / 30.4, 0), 'ch2.slope': f(S.slope, 0), 'ch2.fatShare': pct(S.fatShare),
    'ch2.wk4': f(-S.wk4, 1), 'ch2.wk4line': f(-S.wk4line, 1), 'ch2.slope100': f(S100.slope, 0), 'ch2.eq100': f(-S100.eq, 1),
    'ch2.slope1000': f(S1000.slope, 0), 'ch2.eq1000': f(-S1000.eq, 0), 'ch2.y1ratio': pct(S.y1 / S.y1line),
    'ch3.lost': f(D.lost, 1), 'ch3.tissue': f(D.tissue, 0), 'ch3.move': f(D.move, 0), 'ch3.tef': f(D.tef, 0), 'ch3.adapt': f(D.adapt, 0),
    'ch3.total': f(D.total, 0), 'ch3.lean': pct(D.leanShare), 'ch3.keep': f(D.keepGap, 0), 'ch3.keepKg': f(D.keepGap / D.lost, 0),
    'ch3.reg1': pct(D.regained1y), 'ch3.lost0': f(D0.lost, 1),
    'ch4.m6': f(-A.m6, 1), 'ch4.end': f(-A.end, 1), 'ch4.none': f(-A0.end, 1), 'ch4.cancel': pct(A.cancel), 'ch4.app': f(A.appEnd, 0),
    'ch4.k': f(M.CH4.k, 0),
    'ch5.sym': f(Os.end, 1), 'ch5.asym': f(Oa.end, 1), 'ch5.none': f(On.end, 1),
    'ch5.upf': f(P.upf.extra, 0), 'ch5.upf14': f(U.dw(14), 1), 'ch5.upfY1': f(U.y1, 1),
    'ch6.truth': f(-T.truthAll, 1), 'ch6.comp': f(-T.compAll, 1), 'ch6.bocf': f(-T.bocfAll, 1), 'ch6.drop': pct(T.dropped),
    'ch6.d': f(T.dTruth.d, 1), 'ch6.lo': f(T.dTruth.lo, 1), 'ch6.hi': f(T.dTruth.hi, 1), 'ch6.n': f(M.CH6.n, 0), 'ch6.sd': f(M.CH6.sd, 1),
    'ch7.ex': f(ex, 0), 'ch7.net': f(exNet, 0), 'ch7.eq': f(-X.eq, 1), 'ch7.y1': f(-X.y1, 1),
    'ch8.D': f(G.fit.D, 0), 'ch8.k': f(G.fit.k, 0), 'ch8.cut': f(G.intakeCut, 0), 'ch8.cutEnd': f(G.intakeCutEnd, 0),
    'ch8.off': f(G.offAtTrialEnd, 1), 'ch8.pubOff': f(G.stopPub, 1), 'ch8.keep': f(M.needKeep('sema'), 0),
    'ch8.reg68': pct(G68.regain), 'ch8.pubReg': pct(P.step1ext.regained / P.step1ext.lost),
    'ch8.tk': f(R.fit.k, 0), 'ch8.tD': f(R.fit.D, 0), 'ch8.toff': f(R.offAtTrialEnd, 1), 'ch8.tpubOff': f(R.stopPub, 1),
    'ch8.tkeep': f(M.needKeep('tirz'), 0),
  };
};
