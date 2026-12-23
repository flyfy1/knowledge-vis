// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d || 0), out = {};
  const a = M.loopStats(), b = M.loopStats({ tau: M.LOOP.slow }), q = M.partition(), b36 = M.binomRange(36, M.P88[1]);
  for (const k of M.COUNTRIES) { const c = M.country(k), n = M.size(c); ['a', 'b', 'c'].forEach((j, i) => { out[`ch4.${k}.${j}`] = pc(c[i] / n); }); }
  const g = M.groups(M.R.sens, M.WORLD.secure, 'half'), gq = M.groups(M.R.sens, M.WORLD.secure, 'quarter');
  const oe = M.outcome(M.D.ext, 0.1), os = M.outcome(M.D.extSSP, 0.1), P = M.POWER;
  const b14 = M.binomRange(P.n, P.base);
  return Object.assign(out, {
    'ch2.fast': pc(a.share), 'ch2.slow': pc(b.share), 'ch2.back': f(a.back, 1),
    'ch4.total': f(q.total, 1), 'ch4.bet': f(q.between, 1), 'ch4.wit': f(q.within, 1), 'ch4.ratio': f(q.within / q.between, 1), 'ch4.us': pc(q.us / q.within), 'ch4.times': f(q.total / q.df, 0),
    'ch4.lo36': pc(b36.lo / 36), 'ch4.hi36': pc(b36.hi / 36),
    'ch5.hi': pc(g.hi), 'ch5.lo': pc(g.lo), 'ch5.qhi': pc(gq.hi), 'ch5.qlo': pc(gq.lo), 'ch5.var': pc(g.var),
    'ch6.ins': pc(oe.ins), 'ch6.rest': pc(1 - oe.ins), 'ch6.was': pc(oe.wasSecure), 'ch6.guess': pc(oe.guess), 'ch6.ins18': pc(os.ins), 'ch6.guess18': pc(os.guess),
    'ch7.chain': f(M.chain(17), 2), 'ch7.root': f(M.rooted(17), 2),
    'ch9.p14': pc(M.power(P.base, P.base - P.diff, P.n, P.n)), 'ch9.miss14': pc(1 - M.power(P.base, P.base - P.diff, P.n, P.n)), 'ch9.lo14': pc(b14.lo / P.n), 'ch9.hi14': pc(b14.hi / P.n), 'ch9.need': f(M.needed(P.base, P.base - P.diff)), 'ch9.need10': f(M.needed(P.base, P.base - 0.1)),
  });
};
