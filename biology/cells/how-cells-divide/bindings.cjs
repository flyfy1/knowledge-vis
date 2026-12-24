// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d) + '%';
  const G = M.grow({}), S0 = M.search({}, 1), S1 = M.search({ bias: true, move: true, rho: 0.2 }, 1), W = M.wait({}), F = M.familyExact(M.TISSUE.r, 0, 52);
  const out = {
    'ch1.sec': f(Math.round(M.perSecond / 1e5) * 1e5),
    'ch1.max': f(M.vol(G.rStar) / G.V0),
    'ch2.dna': f(M.dnaMetres, 1),
    'ch3.odds': f(M.blindOdds / 1e12),
    'ch4.slow': f(S0.last / 60), 'ch4.six': pc(S1.share(6), 0), 'ch4.thirteen': pc(S1.share(13), 0), 'ch4.last': f(S1.last),
    'ch5.h': f(M.harmonic(92), 1), 'ch5.need': f(W.need(0.001)), 'ch5.cut': f(W.meanCut),
    'ch5.slow': pc(M.wait({ tau: 8 }).earlyAt(Math.round(W.need(0.001))), 0),
    'ch6.share': pc(M.shareGrow(23, 24, 24), 1),
    'ch9.w': pc(M.anyWrong(23, 0.01), 0), 'age.p40': pc(1 - M.morris(40), 0), 'age.p45': pc(1 - M.morris(45), 0),
    'age.ratio': f(M.morris(40) / M.morris(25)),
    'ch10.alive': pc(F.alive, 0), 'ch10.size': f(F.size, 1),
  };
  for (const a of [20, 25, 30, 35, 40, 45]) { const w = Math.round(M.morris(a) * 1e4); out['age.w' + a] = f(w); out['age.n' + a] = f(1e4 - w); }
  return out;
};
