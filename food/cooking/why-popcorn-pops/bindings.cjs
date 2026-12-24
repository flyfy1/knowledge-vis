// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, W = M.WU, w2 = W.water[2], psi = x => x * M.PSI, S = M.SETS;
  const gap = M.kernel({ wet: 14, hold: 8.4 }).burst - M.kernel({ wet: 14, hold: 7 }).burst;     // a hull 20 % stronger
  const mean = W.pop[1], fit = M.kernel({ T: mean.T, wet: M.toWet(mean.m) }).across;              // limit that meets the 14.8 % row
  const flake = a => a.reduce((s, x) => s + x, 0) / a.length;                                     // Quinn et al. 2004, Table 1, cm³ per flake
  const vac = flake([3.75, 3.85, 3.62, 3.79, 4.14]) / flake([2.76, 2.41, 1.99, 2.35, 2.48]);
  const imp = [1, 2, 3, 4].map(M.implied), aLo = Math.min(...imp), aHi = Math.max(...imp);        // popcorn at 11 to 21 % water, dry basis, before the pop
  return {
    'ch1.wet': f(M.toWet(w2.m0), 0), 'ch1.lost': f(100 * (w2.before + w2.pop) / (100 + w2.m0), 0),
    'ch2.p170': f(M.psat(170), 0), 'ch2.p180': f(M.psat(180), 0),
    'ch2.lo': f(psi(W.burst.abs[0]), 1), 'ch2.hi': f(psi(W.burst.abs[1]), 1), 'ch2.dlo': f(psi(W.burst.across[0]), 1), 'ch2.dhi': f(psi(W.burst.across[1]), 1),
    'ch2.model': f(M.kernel({ wet: 14, hold: 7 }).burst, 0), 'ch2.fit': f(fit, 1),
    'ch2.alo': f(100 * aLo, 0), 'ch2.ahi': f(100 * aHi, 0), 'ch2.acurve': f(100 * M.kernel({ wet: 14 }).a, 0), 'ch2.tlo': f(M.burstAt(aHi, 7), 0), 'ch2.thi': f(M.burstAt(aLo, 7), 0),
    'ch3.gap': f(gap, 0), 'ch3.diff': f(S.air.mu - S.oven.mu, 0),
    'ch4.stretch': f(M.stretch(8), 0), 'ch4.need': f(100 * M.puff({ row: 2 }).need, 0), 'ch4.hold': f(100 * (W.water[2].ratio - 1) / (M.EST[2][2] - 1), 0), 'ch4.vac': f(vac, 1),
    'ch5.air': f(M.flight(0.01) * 1000, 0),
    'ch7.a': f(M.toWet(13.5), 0), 'ch7.b': f(M.toWet(20), 0), 'ch7.dry': f(M.toWet(W.pop[0].m), 0), 'ch7.mid': f(M.toWet(W.pop[2].m), 0),
    'ch11.add': f(100 * (14 - 10) / (100 - 14), 1),
  };
};
