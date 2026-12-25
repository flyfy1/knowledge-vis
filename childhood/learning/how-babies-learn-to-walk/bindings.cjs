// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt;
  return {
    'ch1.per': f(M.perFall(M.HOUR.steps, M.HOUR.falls)), 'ch1.len': f(M.stepLength * 100), 'ch1.day': f(M.HOUR.steps * 6 / 1000),
    'ch3.vc': f(M.vc * 100), 'ch3.vw': f(M.vw * 100), 'ch3.x3': f(M.crossover('time', 3, 1), 1), 'ch3.e': f(M.crossover('effort', 3, 0.8), 1),
    'ch4.c': f(M.fallsCrawling(0.2)), 'ch4.w0': f(M.fallsWalking(0.2, 0)), 'ch4.w9': f(M.fallsWalking(0.2, 0.9)),
    'ch5.t35': f(M.swing(35), 2), 'ch5.t85': f(M.swing(85), 2), 'ch5.n10': f(M.outOfStep(0.1)), 'ch5.n3': f(M.outOfStep(0.03)), 'ch5.p10': f((M.stretch(0.1) - 1) * 100, 1),
  };
};
