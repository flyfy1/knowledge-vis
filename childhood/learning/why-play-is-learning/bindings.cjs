// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral; the percent signs are in the text.
module.exports = M => {
  const f = M.fmt, pc = x => f(x * 100, 0), T = M.explore(1, true, 0.1, 6), A = M.explore(1, false, 0.1, 6), N = M.explore(0, false, 0.1, 6), a = M.trap(0, 2, 60).total, b = M.trap(0.3, 2, 60).total;
  return {
    'ch2.r3': pc(M.settled(3)), 'ch2.r5': pc(M.settled(5)),
    'ch3.t': f(T.found, 2), 'ch3.a': f(A.found, 2), 'ch3.n': f(N.known, 1),
    'ch4.p1': pc(M.odd(0.05, 0.1, 'pair', 1)), 'ch4.p2': pc(M.odd(0.05, 0.1, 'pair', 2)), 'ch4.o1': pc(M.odd(0.5, 0.1, 'pair', 1)),
    'ch5.x': f(M.crossing(0.3, 2, 400), 0), 'ch5.g': f(b - a, 1),
  };
};
