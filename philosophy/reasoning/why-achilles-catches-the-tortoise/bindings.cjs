// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, R = M.chase(), B = M.ball(), H = M.heap(), c = M.chain(0.99, 100), s = k => M.speed('slow', k);
  return {
    'ch2.T': f(R.T, 0), 'ch2.X': f(R.X, 0), 'ch2.d1': f(R.stages[0].dt, 1), 'ch2.d2': f(R.stages[1].dt, 2), 'ch2.d3': f(R.stages[2].dt, 3), 'ch2.used': f(R.used, 3), 'ch2.gap': f(R.gap * 1000, 0),
    'ch3.d10': f(1e3 / 2 ** 10, 2), 'ch3.d20': f(1e6 / 2 ** 20, 2),
    'ch4.end': f(B.end, 2), 'ch4.t1': f(B.t1, 2),
    'ch5.v': f(M.MOTION.slow.v, 1), 'ch5.a0': f(s(0).after, 1), 'ch5.b0': f(s(0).before, 1), 'ch5.a10': f(s(10).after, 2), 'ch5.b10': f(s(10).before, 2),
    'ch6.deg': f(H.degree, 2), 'ch6.lo': f(H.lo, 0), 'ch6.lo1': f(H.lo - 1, 0), 'ch6.hi': f(H.hi, 0), 'ch6.luk': f(c.luk, 0), 'ch6.prod': f(c.prod, 2)
  };
};
