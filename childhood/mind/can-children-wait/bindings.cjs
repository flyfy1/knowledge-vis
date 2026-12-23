// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d || 0), d2 = x => f(x, 2), W = M.WATTS, A = M.AGE26, W0 = { within: 0.29 }; // the lab's default, .286 rounded to the slider step
  const R0 = W0.within, small = M.rRange(R0, 35), big = M.rRange(R0, 550), back = M.rRange(M.SHODA.hi, M.SHODA.n);
  const B = M.background({}), cap = M.capFactor(W.ceilFocal);
  return {
    'ch1.c60': f(M.COHORT[0].s / 60, 1), 'ch1.c80': f(M.COHORT[1].s / 60, 1), 'ch1.c00': f(M.COHORT[2].s / 60, 1),
    'ch2.shLo': d2(M.SHODA.lo), 'ch2.shHi': d2(M.SHODA.hi), 'ch2.lo': d2(small.lo), 'ch2.hi': d2(small.hi), 'ch2.bLo': d2(big.lo), 'ch2.bHi': d2(big.hi),
    'ch2.p42': pc(M.rAbove(R0, 35, 0.42)), 'ch2.p57': pc(M.rAbove(R0, 35, 0.57)), 'ch2.ciLo': d2(back.lo), 'ch2.ciHi': d2(back.hi),
    'ch3.raw': d2(W.raw), 'ch3.bg': d2(W.bg), 'ch3.within': d2(W.within), 'ch3.falk': d2(W.falk), 'ch3.all': d2(W.all), 'ch3.e1': d2(A.eduRaw), 'ch3.e2': d2(A.eduAdj), 'ch3.bmi': d2(A.bmiRaw), 'ch3.math': d2(W.corrMath),
    'ch3.mRaw': d2(B.raw), 'ch3.mAdj': d2(B.adj), 'ch3.mShare': pc(B.share), 'ch3.cap': pc(1 - cap), 'ch3.uncap': d2(W.within / cap),
    'ch4.b5': f(M.remaining(5, { belief: 'bell' }), 1), 'ch4.b10': f(M.remaining(10, { belief: 'bell' }), 1),
    'ch4.r5': f(M.remaining(5, {}), 1), 'ch4.r10': f(M.remaining(10, {}), 1),
    'ch4.lim': f(M.patience({}), 1), 'ch4.quit': f(M.quitTime({}), 1), 'ch4.quit2': f(M.quitTime({ m: 2 }), 1), 'ch4.quitk': f(M.quitTime({ k: 0.4 }), 1),
    'ch6.a42': pc(M.passAll(42)), 'ch6.a54': pc(M.passAll(54)), 'ch6.p48': pc(M.passSort(48)), 'ch6.l48': pc(M.passSort(48, true)), 'ch6.months': f(M.labelMonths, 0),
    'ch7.nso': pc(M.CULT.nso), 'ch7.ger': pc(M.CULT.ger),
    'ch8.s': pc(M.CH8.s), 'ch8.psFar': pc(M.superiority(M.KASSAI.far)), 'ch8.ovl': pc(M.overlap(M.KASSAI.far)),
    'ch8.nNear': f(M.perGroup(M.KASSAI.near), 0), 'ch8.nFar': f(Math.ceil(M.perGroup(M.KASSAI.far) / 100) * 100, 0), 'ch8.ciLo': d2(M.KASSAI.ciLo), 'ch8.ciHi': d2(M.KASSAI.ciHi),
  };
};
