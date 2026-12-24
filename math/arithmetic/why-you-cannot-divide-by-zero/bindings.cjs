// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, tiny = 0.01;
  return {
    'ch3.k10': f(M.race({ k: 10 }).right, 0), 'ch3.k10l': f(M.race({ k: 10 }).left, 0),
    'ch4.best': f(Math.min(...[-4, -1, 0, 0.5, 1, 4].flatMap(v => [0, 1].map(prod => M.invent({ v, prod }).broken))), 0),
    'ch9.ten': f(M.nines({ d: 1, e: 6, b: 10 }).n, 0), 'ch9.two': f(M.nines({ d: 1, e: 6, b: 2 }).n, 0),
    'ch10.tried': f(M.signs('plus').tried, 0), 'ch10.minus': f(M.signs('minus').bad, 0), 'ch10.none': f(M.signs('none').bad, 0),
    'ch10.xx': f(tiny ** tiny, 3), 'ch10.e': f((10 ** (-1 / tiny)) ** tiny, 1)
  };
};
