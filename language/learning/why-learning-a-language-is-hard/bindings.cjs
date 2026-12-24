// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const p = (x, d) => M.fmt(x * 100, d || 0), f = M.fmt, F = M.FSI, h = x => f(Math.round(x / 100) * 100), W = M.W, N = W.need, fr = M.total(F.weeks.one[1]), zh = M.total(F.weeks.four), A = M.age(), one = M.train({ voices: 1 }), many = M.train(), g = k => f(M.read({ known: k - 1 }).gain * 100, 1), R = M.read();
  return {
    'h.fr': f(fr), 'h.zh': f(zh), 'y.fr': f(M.yearsAt(fr, 1), 1), 'y.zh': f(M.yearsAt(zh, 1), 1), 'h.prod': f(F.weeks.four * F.inClass), 'h.kid': f(10 * 365 * 5),
    'e.hit': p(M.ear().hit), 'e.low': p(M.ear({ use: 0.1 }).hit), 'v.one': p(one.end), 'v.many': p(many.end), 'a.near': f(A.near), 'a.gap': p(A.gap),
    'w.lo95': h(N['0.95'][1]), 'w.hi95': h(N['0.95'][2]), 'w.lo98': h(N['0.98'][1]), 'w.hi98': h(N['0.98'][2]),
    'w.odd': p(W.unclassified, 1), 'g.two': g(2), 'g.five': g(5), 'g.nine': g(9), 'r.three': f(Math.round(R.words / 1e4) * 1e4), 'r.months': f(R.days / 30.4), 'ai.es': f(0.576, 2)
  };
};
