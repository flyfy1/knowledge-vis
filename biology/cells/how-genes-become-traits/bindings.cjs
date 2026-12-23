// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, C = M.census(), q = M.sites(), R2 = M.fitR2(M.CAD.K, M.CAD.top), RL = M.fitLow(M.CAD.K, M.CAD.low), tw = o => f(M.twins(o).h2 * 100);
  return {
    'ch1.silent': f(C.silent), 'ch1.swap': f(C.swap), 'ch1.stop': f(C.stop), 'ch1.start': f(C.start),
    'ch3.n2': f(M.needed(2)), 'ch3.n3': f(M.needed(3), 1), 'ch3.iptg': f(M.iptgFlip() * 1e6),
    'ch5.g1': f(M.crowd(1, 0.2).gap * 100), 'ch5.g5': f(M.crowd(5, 0.2).gap * 100, 1), 'ch5.fam': f(M.familySpread * 100),
    'ch6.fake': f(M.expect(q, 1e4, 0.05).fake), 'ch6.h1': f(M.expect(q, 1e4, 5e-6).hit), 'ch6.h2': f(M.expect(q, 1e5, 5e-6).hit),
    'ch7.h': tw({}), 'ch7.low': tw({ e: 6 }), 'ch7.bias': f(M.twins({ extra: 0.05 }).est * 100),
    'ch9.r': f(R2 * 100), 'ch9.med': f(M.caseMedian(R2, M.CAD.K) * 100), 'ch9.low': f(M.overBand(R2, M.CAD.K, 0, 0.01) * 100, 1), 'ch9.top': f(M.overBand(R2, M.CAD.K, 0.9, 1) * 0.1 / M.CAD.K * 100),
    'ch9.rlow': f(RL * 100), 'ch9.toplow': f(M.overBand(RL, M.CAD.K, 0.99, 1) * 100, 1), 'ch9.tenthlow': f(M.overBand(RL, M.CAD.K, 0.9, 1) * 0.1 / M.CAD.K * 100),
  };
};
