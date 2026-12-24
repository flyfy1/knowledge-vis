// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d = 0) => f(100 * x, d) + '%', err = k => Math.abs(M.project(k).end / M.PEW[k].n1 - 1), E = Object.keys(M.PEW).map(err);
  return {
    'ch3.fill': f(M.fills(1000, 0.4)), 'ch3.low': pc(M.rateFor(1000, 2e6, 260)), 'ch3.high': pc(M.rateFor(1000, 6.3e6, 260)),
    'ch4.open': f(M.tiesMean(1, 0.0005).end), 'ch4.shut': f(M.tiesMean(0, 0.0005).end), 'ch4.none': f(M.tiesMean(0, 0).end),
    'ch5.town': f(M.arrive({}).last), 'ch5.land': pc(M.arrive({}).at(M.arrive({}).last).land), 'ch5.creep': f(M.arrive({ use: 'land' }).town[5]),
    'ch7.egypt': pc(M.steadyFor(0.07, 1897 - 641), 1), 'ch7.half': f(M.shift({}).half), 'ch7.most': f(M.shift({}).most),
    'ch9.min': pc(Math.min(...E)), 'ch9.max': pc(Math.max(...E)), 'ch9.old': pc(1 - M.project('muslim', { age: 37 }).end / M.project('muslim').end),
    'ch10.c': f(M.need(0.85), 1), 'ch10.n': f(M.need(0.92), 1), 'ch10.m': f(M.need(0.99), 1), 'ch10.join': pc(M.generations({ stay: 0.92, births: 1.3 }).mult)
  };
};
