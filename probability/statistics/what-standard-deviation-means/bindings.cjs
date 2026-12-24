// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, p = (x, d) => f(x * 100, d);
  const A = M.stats(M.BUS_A), B = M.stats(M.BUS_B), F = M.stats(M.FIVE), T = M.stats(M.TYPO), K = M.stats(M.CLEAN), L = M.stats(M.LIGHT);
  const four = M.four(), at = (s, k) => M.share(s, k), poll = M.poll(1067, 0.5, 0.5), se = L.sdS / Math.sqrt(L.n);
  let auto = 0; for (let i = 1; i < L.n; i++) auto += L.dev[i] * L.dev[i - 1];
  // average of s ÷ σ for bell-shaped data: √(2/(n − 1)) Γ(n/2) ÷ Γ((n − 1)/2)
  const G = x => (x === 1 ? 1 : x === 0.5 ? Math.sqrt(Math.PI) : (x - 1) * G(x - 1)), low = n => 1 - Math.sqrt(2 / (n - 1)) * G(n / 2) / G((n - 1) / 2);
  const q = 0.6744898, ratioMad = Math.sqrt(2 / Math.PI);
  return {
    'ch1.a': f(A.sdS, 1), 'ch1.b': f(B.sdS, 1), 'ch1.ratio': f(B.sdS / A.sdS, 1),
    'ch2.ss': f(F.ss), 'ch2.vs': f(F.varS), 'ch2.vp': f(F.varP), 'ch2.ss1': f(F.sdS, 2), 'ch2.sp': f(F.sdP),
    'ch2.gap100': p(Math.sqrt(100 / 99) - 1, 1),
    'ch3.aad': f(F.aad, 1), 'ch3.ssMean': f(M.centre(4).ss), 'ch3.saMed': f(M.centre(3).sa), 'ch3.topSq': p(M.centre(4).topSq), 'ch3.topAb': p(M.centre(4).topAb), 'ch3.ratio': p(ratioMad) + '%',
    'ch4.sdMin': f(F.sdS * 60), 'ch4.varMin': f(F.varS * 3600),
    'ch5.fourS': f(four.reduce((a, r) => a + r.s, 0) / 4, 2),
    'ch5.low5': p(low(5)), 'ch5.low10': p(low(10)),
    'ch6.b1': p(at('bell', 1).in, 2), 'ch6.b2': p(at('bell', 2).in, 2), 'ch6.b3': p(at('bell', 3).in, 2),
    'ch6.w2': p(at('wait', 2).in, 1), 'ch6.b3out': p(1 - at('bell', 3).in, 2), 'ch6.t3out': p(1 - at('tail', 3).in, 1), 'ch6.t3times': f((1 - at('tail', 3).in) / (1 - at('bell', 3).in)),
    'ch6.lsd': f(L.sdS, 1), 'ch6.l1': p(at('light', 1).in), 'ch6.l2': p(at('light', 2).in), 'ch6.ppm3': f(Math.round(1e6 * (1 - at('bell', 3).in) / 100) * 100),
    'ch7.zm': f((82 - 78) / 8, 1), 'ch7.zp': f((75 - 65) / 5), 'ch7.pm': p(M.Phi(0.5)), 'ch7.pp': p(M.Phi(2)),
    'ch8.lse': f(se, 1), 'ch8.miss': f(L.mean - M.LIGHT_TRUE, 1), 'ch8.missSe': f((L.mean - M.LIGHT_TRUE) / se), 'ch8.auto': f(auto / L.ss, 2),
    'ch9.ten': f(M.combine({ a: 10, b: 1 }).sd, 2), 'ch9.stack': f(Math.sqrt(10) * 0.1, 2), 'ch9.one': p(poll.one), 'ch9.lead': p(poll.lead), 'ch9.two': p(poll.twoPolls, 1), 'ch9.year': f(Math.sqrt(252)),
    'ch10.clean': f(K.sdS, 2), 'ch10.typo': f(T.sdS, 2), 'ch10.times': f(T.sdS / K.sdS), 'ch10.z': f(T.maxZ, 2), 'ch10.maxz': f(9 / Math.sqrt(10), 2), 'ch10.mz': f(T.maxM, 1),
    'ch10.eff': f(1 / (16 * M.pdf(q) ** 2 * q * q) / 0.5, 1),
    'ch11.rel': f(100 / Math.sqrt(2 * 49)),
  };
};
