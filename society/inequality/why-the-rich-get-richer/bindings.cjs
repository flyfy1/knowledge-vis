// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, p = (x, d) => f(x * 100, d || 0), q = M.byPairs(M.EX), area = M.areaUnder(M.lorenz(M.EX));
  const Y = M.yard(), YM = M.yardMean({}, 20), K = M.couples(), W = M.wealth(), A = M.mobility({ from: 0 }), Z = M.mobility({ from: 4 });
  return {
    'ch1.sum': f(q.sum, 0), 'ch1.gap': f(q.gap, 1), 'ch1.g': f(q.gini, 2),
    'ch2.area': f(area, 2), 'ch2.A': f(0.5 - area, 2), 'ch2.one': f(M.gini([0, 0, 0, 0, 1]), 1),
    'ch3.us': f(M.country('USA').g100, 1), 'ch3.usMine': f(M.country('USA').mine * 100, 1),
    'ch4.saver': f(M.saverGini(45), 2),
    'ch5.g': f(Y.gini, 2), 'ch5.top': p(Y.top10), 'ch5.below': f(Y.below, 0), 'ch5.lo': f(YM.min, 2), 'ch5.hi': f(YM.max, 2), 'ch5.top1000': p(M.yardMean({ rounds: 1000 }, 20).top10),
    'ch5.mean': f(YM.gini, 2), 'ch5.chi1': f(M.yardMean({ chi: 0.01 }, 20).gini, 2), 'ch5.chi5': f(M.yardMean({ chi: 0.05 }, 20).gini, 2),
    'ch6.top': p(W.top1), 'ch6.top55': p(M.wealth({ r: 0.055 }).top1), 'ch6.topS': p(M.wealth({ sigma: 0.1 }).top1), 'ch6.half': f(W.half, 0),
    'ch7.own': f(K.own, 2), 'ch7.rand': f(K.gini, 2),
    'ch8.up': p(A.now[4], 1), 'ch8.stay': p(Z.now[4], 1), 'ch8.fade': f(A.fade, 0),
    'ch9.after': f(M.gini(M.taxShare(M.EX, 0.25)), 2),
  };
};
