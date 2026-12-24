// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, A = M.outbreak(3, 0), B = M.outbreak(3, 0.6), F = M.feed(), H = M.feed({ fallow: 0.5 });
  const after = M.PERIODS.filter(p => Number(p[0].slice(0, 4)) > 1700).reduce((s, p) => s + p[1], 0);
  const one = M.varieties(1, 0.4, 0), eight = M.varieties(8, 0.4, 0);
  return {
    'ch3.a': f(100 * A.total), 'ch3.apk': f(100 * A.peak), 'ch3.b': f(100 * B.total), 'ch3.bpk': f(100 * B.peak, 1),
    'ch4.s80': f(M.before(6, 0.8)), 'ch4.s90': f(M.before(6, 0.9)), 'ch4.s95': f(M.before(6, 0.95)),
    'ch6.after': f(100 * after / M.EMBARKED), 'ch6.central': f(100 * M.COASTS.central / M.EMBARKED),
    'ch7.pot': f(F.by.potato), 'ch7.best': f(F.best), 'ch7.wheat': f(F.by.wheat), 'ch7.ratio': f(F.ratio, 1), 'ch7.even': f(100 / F.ratio), 'ch7.half': f(H.ratio, 1),
    'ch9.one': f(100 * one.heavy), 'ch9.eight': f(100 * eight.heavy), 'ch9.mean': f(100 * eight.mean)
  };
};
