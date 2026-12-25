// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, odds = M.crowdOdds({ k: 3, m: 2, d: 0.5 });
  return {
    'ch2.all': f(M.island({ n: 6 }).total), 'ch3.short': f(M.leaveNight(100, 99)),
    'ch5.mean': f(M.mean(0.1)), 'ch5.ten': f(M.through(0.1, 10) * 100), 'ch5.lost': f(M.lostFirst(0.1) * 100), 'ch5.edge': f(1 - 0.1, 1),
    'ch8.all': f(odds.all * 100, 1), 'ch8.wrong': f(odds.wrong * 100, 1)
  };
};
