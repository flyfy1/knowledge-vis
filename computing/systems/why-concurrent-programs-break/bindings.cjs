// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt;
  const c1 = M.interleave('counter', 1), c2 = M.interleave('counter', 2), l1 = M.interleave('lock', 1), s = M.interleave('stale', 1), tk = M.interleave('ticket', 1), x = M.interleave('cross', 1);
  const p = M.failProb('counter', 1, 1e-6);
  const phi = M.philo(5, 'naive'), ab = M.aba('plain');
  /* round to three significant figures: the exact tick means nothing at this size */
  const sig3 = v => { const k = Math.pow(10, Math.floor(Math.log10(v)) - 2); return f(Math.round(v / k) * k); };
  return {
    'ch1.free3': f(M.choose(6, 3)),
    'ch1.free5': f(l1.free),
    'ch1.free9': f(M.choose(18, 9)),
    'ch1.free15': f(M.choose(30, 15)),
    'ch1.c1total': f(c1.total), 'ch1.c1bad': f(c1.bad),
    'ch1.c2total': f(c2.total), 'ch1.c2bad': f(c2.bad),
    'ch1.l1total': f(l1.total),
    'ch1.s.total': f(s.total), 'ch1.s.bad': f(s.bad),
    'ch1.ppm': f(p * 1e6),
    'ch1.runs': sig3(M.runsFor95(p)),
    'ch2.states': f(M.protocol('peterson').states),
    'ch2.bypass': f(M.petersonBypass()),
    'ch2.swapSteps': f(M.protocol('swapped').trace.length),
    'ch2.bufBoth': f(M.protocol('buffer').nBoth),
    'ch3.errSteps': f(M.buffer({}).trace.length),
    'ch4.x.total': f(x.total), 'ch4.x.jam': f(x.jam),
    'ch4.states': f(phi.states), 'ch4.dead': f(phi.nDead),
    'ch4.half': f(M.philoCurve(5, 'naive', 1).half),
    'ch4.halfLow': sig3(M.philoCurve(5, 'naive', 0.05).half),
    'ch4.last': f(phi.N - 1),
    'ch5.total': f(ab.total), 'ch5.bad': f(ab.bad), 'ch5.uaf': f(M.aba('tag').uaf),
    'ch7.t.total': f(tk.total), 'ch7.t.bad': f(tk.bad),
    'ch8.a5n16': f(M.amdahl(0.05, 16), 1), 'ch8.a5n64': f(M.amdahl(0.05, 64), 1), 'ch8.a1n64': f(M.amdahl(0.01, 64), 0),
  };
};
