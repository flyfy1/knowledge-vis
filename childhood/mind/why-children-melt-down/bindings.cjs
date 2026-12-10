// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d || 0);
  const F = M.durFit(), F0 = M.durFit(M.POT.modeLo), F1 = M.durFit(M.POT.modeHi);
  const S = (ep, m, rho) => M.shareMoved(M.SF[ep][m].d, rho == null ? M.CH4.rho : rho);
  const C = M.chain({}), Ch = M.chain({ a: M.CH5.a / 2 }), Cd = M.chain({ a: M.CH5.a * 2 });
  const T = M.TWIN.lab36, Tf = M.falconer(T.mz, T.dz), I = M.TWIN.ic36, If = M.falconer(I.mz, I.dz);
  const R = M.corrs({}), R0 = M.corrs({ beta: 0 });
  const d2 = x => f(x, 2);
  return {
    'ch2.med': f(F.median, 1), 'ch2.mean': f(F.mean, 1),
    'ch2.s10': f(100 * M.durSurv(10, F), 0), 'ch2.s25': f(100 * M.durSurv(25, F), 1),
    'ch2.medLo': f(F0.median, 1), 'ch2.medHi': f(F1.median, 1),
    'ch2.s25Lo': f(100 * M.durSurv(25, F1), 1), 'ch2.s25Hi': f(100 * M.durSurv(25, F0), 1),
    'ch2.cnt': f(M.countAbove(M.QIU.max, M.QIU.n, F), 1), 'ch2.pmax': pc(M.maxBelow(M.QIU.max, M.QIU.n, F)),
    'ch2.bel': f(M.BEL.healthyMean, 1), 'ch2.sBel': f(100 * M.durSurv(M.BEL.healthyMean, F), 0),
    'dg.norms.any': f(M.WAK.any, 1), 'dg.norms.daily': f(M.WAK.daily, 1), 'dg.norms.over5': f(M.WAK.over5, 1), 'dg.norms.hit': f(M.WAK.hit, 1),
    'dg.sf.sfPos': d2(M.SF.sf.pos.d), 'dg.sf.sfGaze': d2(M.SF.sf.gaze.d), 'dg.sf.sfNeg': d2(M.SF.sf.neg.d),
    'dg.sf.rePos': d2(M.SF.re.pos.d), 'dg.sf.reGaze': d2(M.SF.re.gaze.d), 'dg.sf.reNeg': d2(M.SF.re.neg.d),
    'dg.sf.coPos': d2(M.SF.co.pos.d), 'dg.sf.coNeg': d2(M.SF.co.neg.d),
    'ch4.sfPos': pc(S('sf', 'pos')), 'ch4.sfPos0': pc(S('sf', 'pos', 0)), 'ch4.coNeg': pc(S('co', 'neg')), 'ch4.reNeg': pc(S('re', 'neg')),
    'dg.repair.mat': f(C.matchMean, 1), 'dg.repair.mis': f(C.mismatchMean, 1),
    'ch5.mis': f(C.mismatchMean, 1), 'ch5.mat': f(C.matchMean, 1), 'ch5.pi': pc(C.pi), 'ch5.rpm': f(C.repairsPerMin, 0),
    'ch5.w2': pc(C.within2), 'ch5.half': pc(Ch.pi), 'ch5.dbl': pc(Cd.pi),
    'ch6.a': d2(Tf.a), 'ch6.c': d2(Tf.c), 'ch6.e': d2(Tf.e), 'ch6.icA': d2(If.a), 'ch6.icC': d2(If.c),
    'dg.resp.non': d2(M.META.nonsupInt), 'dg.resp.sup': d2(M.META.supInt),
    'ch7.raw': d2(R.rHO), 'ch7.part': d2(R.partial), 'ch7.share': pc(R.share), 'ch7.raw0': d2(R0.rHO),
    'dg.nap.pos': f(-M.NAP.pos, 0), 'dg.nap.neg': f(M.NAP.neg, 0),
    'ch10.irrInt': d2(M.META.irrInt), 'ch10.irrExt': d2(M.META.irrExt),
  };
};
