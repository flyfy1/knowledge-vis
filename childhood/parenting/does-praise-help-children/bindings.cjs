// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral; the percent signs are in the text.
module.exports = M => {
  const f = M.fmt, pc = x => f(x * 100, 0), P = M.between(M.FIG.first.effort, M.FIG.first.ability), top = Math.max(...M.FIG.redo.map(([, d, a, b]) => M.ci(d, a, b).hi)), R = M.REVIEWS.mb, S = M.spread(R.mu, R.tau, 500);
  return {
    'ch2.any': pc(M.anyOf(9)), 'ch2.first': f(P.d, 2), 'ch2.flo': f(P.lo, 2), 'ch2.top': f(top, 2),
    'ch2.p2': pc(M.again(0.2, 95).one), 'ch2.t2': pc(M.again(0.2, 95).oneOfThree), 'ch2.t0': pc(M.again(0, 95).oneOfThree),
    'ch3.h2': f(M.choose(6, 1, 2).hard, 0),
    'ch5.p': pc(M.rise(0.11, 100)), 'ch5.n': f(Math.round(M.perGroup(0.11) / 100) * 100, 0),
    'ch6.avg': f(M.mix(0.10, 0.01, 0.5), 3), 'ch6.pow': pc(M.gapPower(0.10, 0.01, 0.5, 12490)), 'ch6.pow1': pc(M.gapPower(0.10, 0.01, 0.5, 1000)), 'ch6.luck': f(M.luck(1000, 0.5), 2),
    'ch8.real': pc(S.real), 'ch8.pos': pc(S.pos),
  };
};
