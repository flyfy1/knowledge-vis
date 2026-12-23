// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, p = (x, d) => f(x * 100, d || 0), g = M.perDoubling, E = M.EL, S = M.scaling(0), mil = i => f(M.METRO[i].p / 1e6, 1), ny = M.METRO[0].p / 1e6;
  const G = M.growRange(0.2, 20), L3 = M.road({ lanes: 3 }), T2 = M.road({ toll: 2 }), R = M.ring({}), R20 = M.ring({ N: 20 }), D = M.DETROIT;
  return {
    'ch2.p10': p(M.fitChance(10, 0.02)), 'ch2.p100': p(M.fitChance(100, 0.02)),
    'ch3.lo': p(g(E.rawLo), 0), 'ch3.hi': p(g(E.rawHi), 0), 'ch3.fix': p(g(E.fixed), 1), 'ch3.sp': p(g(E.spain), 1), 'ch3.sp7': p(g(E.spain7), 1), 'ch3.ten': p(g(E.fixed, 10), 0), 'ch3.ten7': p(g(E.spain7, 10), 0),
    'ch4.b': f(S.beta, 2), 'ch4.pc': p(S.pc, 1), 'ch4.r2': p(S.r2), 'ch4.r2pc': p(S.r2pc), 'ch4.lo': f(S.lo / 1000, 0), 'ch4.hi': f(S.hi / 1000, 0), 'ch4.b500': f(M.scaling(5e5).beta, 2), 'ch4.b3m': f(M.scaling(3e6).beta, 2), 'ch4.cilo': f(S.ci[0], 2), 'ch4.cihi': f(S.ci[1], 2), 'ch4.b3lo': f(M.scaling(3e6).ci[0], 2), 'ch4.b3hi': f(M.scaling(3e6).ci[1], 2),
    'ch5.ny': mil(0), 'ch5.half': f(ny / 2, 1), 'ch5.third': f(ny / 3, 1), 'ch5.la': mil(1), 'ch5.chi': mil(2), 'ch5.z50': f(M.rankFit(50).z, 2), 'ch5.z387': f(M.rankFit(387).z, 2),
    'ch5.raw135': f(M.rankFit(135, 0).z, 2), 'ch5.z135': f(M.rankFit(135).z, 2), 'ch5.e50': f(M.rankFit(50).se, 2), 'ch5.e135': f(M.rankFit(135).se, 2), 'ch5.e387': f(M.rankFit(387).se, 2), 'ch5.step': f(M.stepExponent(0.2, M.GROW.sd), 2),
    'ch5.lim': f(1 / (1 - 0.2), 2), 'ch5.lo': f(G.lo, 2), 'ch5.hi': f(G.hi, 2), 'ch5.mean': f(G.mean, 2),
    'ch6.day': f(362 * 60 / 366, 0),
    'ch7.a': f(M.braess(6, false).t, 0), 'ch7.b': f(M.braess(6, true).t, 0), 'ch7.lo': f(M.BR_HARM[0], 1), 'ch7.hi': f(M.BR_HARM[1], 1),
    'ch8.b': f(L3.base, 1), 'ch8.p': f(L3.fixed, 1), 'ch8.t3': f(L3.t, 1), 'ch8.lost': p(L3.lost), 'ch8.dv': p(1 - T2.V / T2.p.v0), 'ch8.t2': f(T2.t, 1),
    'ch9.w': f(Math.abs(R.wave), 0), 'ch9.fast': f(R.fast, 0), 'ch9.n': f(R.stopped, 0), 'ch9.at': f(R.stopAt, 0), 'ch9.even': f(R.even, 0), 'ch9.f20': f(R20.flow, 0), 'ch9.f22': f(R.flow, 0),
    'ch9.v25': f(M.ring({ N: 25, L: 314 }).mean, 0), 'ch9.v28': f(M.ring({ N: 28, L: 314 }).mean, 0), 'ch9.v34': f(M.ring({ N: 34, L: 314 }).mean, 0),
    'ch8.g1': p(1 - M.GBG[1] / M.GBG[0]), 'ch8.g2': p(1 - M.GBG[2] / M.GBG[0]),
    'ch10.metro': f(Math.round(M.METRO.find(m => m.p === 4377045).p / 1e4) * 1e4, 0),
    'ch10.drop': p(1 - D[D.length - 1][1] / D[0][1]),
  };
};
