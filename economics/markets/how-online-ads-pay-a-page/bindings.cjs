// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, m = M.market(), p1 = M.position(), n2 = M.floor({ n: 2, r: 5 }), n6 = M.floor({ n: 6, r: 5 }), v = M.views(), r = M.range();
  return {
    'ch3.e': f(M.perClick().e),
    'ch4.b': f(m.before, 1), 'ch4.j': f(m.jump, 1), 'ch4.a': f(m.after, 1),
    'ch5.p1': f(p1.truth.profit), 'ch5.p2': f(p1.best.profit), 'ch5.turn': f(p1.turn),
    'ch6.n0': f(n2.none, 2), 'ch6.n1': f(n2.rev, 2), 'ch6.g6': f(n6.gain * 100, 1),
    'ch7.g': f((1 - M.GOOGLE.buy) * M.GOOGLE.sell, 2),
    'ch8.top': f(v.top * 100),
    'ch11.lo': f(r.lo), 'ch11.hi': f(r.hi), 'ch11.k': f(r.hi / r.lo)
  };
};
