// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, p1 = v => f(v * 100, 1), below = 1 - M.tail(20, 15, M.QUANTUM);
  return {
    'q.rate': p1(M.QUANTUM),
    'q.diff': p1(M.step),
    'ch2.luck20': f(M.tail(20, 17, M.PLAN) * 100, 0),
    'ch2.below20': f(below * 100, 0),
    'ch2.luck500': M.sci(M.tail(500, 427, M.PLAN), 0),
    'ch5.max': p1(M.stepsMax),
    'ch5.real': p1(M.stepsReal),
    'ch5.vmin': p1(M.V_MIN),
    'ch6.s2': f(M.rateOfS(2.697) * 100, 1),
    'ch7.delft': p1(196 / 245),
    'ch7.p': f(M.tail(245, 196, M.PLAN), 3),
    'ch7.t': f(M.SILENT_NEEDED * 100, 0),
    'ch7.eta': p1(M.silent(M.SILENT_NEEDED).partner),
    'ch7.light': f(1280 / 299.792458, 2),
    'ch10.eve': f(Math.sqrt(8 - 2.42 ** 2), 2),
    'ch10.min': f(256 / 0.12 / 60, 0)
  };
};
