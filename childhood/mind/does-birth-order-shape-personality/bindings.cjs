// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, p = x => f(x * 100), F = M.IQ.fam;
  return {
    'ch2.all': p(M.fitChance(4, 'all')), 'ch2.half': p(M.fitChance(4, 'half')), 'ch2.one': p(M.fitChance(4, 'one')),
    'ch3.kid': p(M.siblings(12, 3).chance), 'ch3.old': p(M.siblings(42, 3).chance),
    'ch4.pool': f(M.village(6, 0).pooled, 1), 'ch4.raw': f(M.IQGAP.raw, 1), 'ch4.same': f(M.IQGAP.same, 1),
    'ch4.f2': f(F[2][0][1], 1), 'ch4.f3': f(F[3][0][1], 1), 'ch4.f4': f(F[4][0][1], 1),
    'ch5.r02': p(M.pairChance(M.D.usa)), 'ch5.same': p(M.pairChance(M.D.same)), 'ch5.only': p(M.pairChance(M.D.only)), 'ch5.six': p(M.pairChance(M.D.six)), 'ch5.swe': p(M.pairChance(M.D.sweden)),
    'ch5.b10': p(M.best(M.D.same)), 'ch5.b36': p(M.best(M.D.six)),
    'ch6.ov': p(M.overlap(M.IQGAP.two / M.IQ.sd)), 'ch6.gap': f(M.IQGAP.two, 1), 'ch6.str': p(M.elderHigher(M.IQGAP.two, 0)),
    'ch6.sib': p(M.elderHigher(1.5, 0.5)), 'ch6.pgap': f(M.PAIRS.gap, 1), 'ch6.pair': p(M.PAIRS.elder),
  };
};
