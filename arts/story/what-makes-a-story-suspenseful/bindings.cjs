// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral. Beliefs and swings in points.
module.exports = M => {
  const f = M.fmt, p = (x, d) => f(x * 100, d), T = 7, tot = k => M.totals(k, T, 0.5), H = t => 0.5 + M.radius(t, T, 0.5);
  const jump = t => H(t - 1) - (1 - H(t)), twist = t => (H(t) - H(t - 1)) / (2 * H(t) - 1); // chance and size of a twist in scene t
  const fork = M.fork(0.5, 0.4, 0.1), told = M.cat(0.08, 0), un = M.cat(0.08, M.CAT.minutes), cut = M.cuts(M.serial(1), 4, 2);
  return {
    'ch2.u': p(fork.a), 'ch2.d': p(fork.b), 'ch2.s': p(fork.suspense),
    'ch4.half': p(Math.sqrt(M.budget(0.5))), 'ch4.ten': p(Math.sqrt(M.budget(0.1))),
    'ch5.one': p(tot('first').suspense), 'ch5.clues': p(tot('clues').suspense), 'ch5.even': p(tot('even').suspense),
    'ch5.t2': p(twist(2)), 'ch5.j2': p(jump(2)), 'ch5.t6': p(twist(6)), 'ch5.j6': p(jump(6)),
    'ch6.k90': p(M.leak(0.5, 0.9).keep), 'ch6.k70': p(M.leak(0.5, 0.7).keep),
    'ch7.told': p(told.suspense), 'ch7.toldj': p(told.jolt), 'ch7.un': p(un.suspense), 'ch7.unj': p(un.jolt), 'ch7.best': p(M.bestNotice(0)),
    'ch8.a': p(cut.atEven), 'ch8.b': p(cut.atMoved), 'ch8.all': p(cut.all),
  };
};
