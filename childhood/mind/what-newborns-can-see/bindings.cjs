// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, best = M.stripeAt(M.NB.f0, 30), one = M.poolAt(1);
  return {
    'ch1.p15': f(100 * M.atLeast(15, 20)),
    'ch2.a': f(0.783, 2), 'ch2.b': f(1.204, 2), 'ch2.wa': f(10 * M.stripeAt(1.204, 30), 1), 'ch2.wb': f(10 * M.stripeAt(0.783, 30), 1), 'ch2.sa': f(M.snellen(0.783)), 'ch2.sb': f(M.snellen(1.204)),
    'ch3.t': f(100 / M.NB.S) + '%', 'ch3.best': f(best, 1) + ' cm',
    'ch9.sp': f(one.hi / one.lo, 1),
  };
};
