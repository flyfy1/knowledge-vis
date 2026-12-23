// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(100 * x, d), g = M.gap(), s = M.sieve(), s6 = M.sieve({ k: 6 }), t3 = M.few({ n: 30, k: 3 }), L = n => pc(M.crossing(n, 0).any);
  const thin = M.split({ k: 100 }), fat = M.split({ k: 10, a: 3 }), best = (a, mid) => f(M.split({ a, mid }).top.k);
  return {
    'ch1.at': f(g.at, 2), 'ch1.best': f(g.trueAt), 'ch1.lost': pc(g.lost), 'ch1.over': pc(g.over - 1),
    'ch3.z20': pc(M.zeroTop(20), 1), 'ch3.z30': pc(M.zeroTop(30), 1), 'ch3.miss': pc(M.few({ n: 30, k: 0, r: 0.05 }).soFew), 'ch3.lo': pc(t3.lo), 'ch3.hi': pc(t3.hi),
    'ch3.h12': pc(M.heard(0.1, 12)), 'ch3.five': pc(M.limits(5, 5).lo),
    'ch5.hit': pc(s.hit), 'ch5.slip': pc(s.slip), 'ch5.pass': pc(s.ifPass), 'ch5.pass6': pc(s6.ifPass), 'ch5.hit6': pc(s6.hit),
    'ch6.need': f(Math.round(M.need(0.02, 0.025) / 100) * 100), 'ch6.need4': f(Math.round(M.need(0.02, 0.04) / 10) * 10), 'ch6.l10': L(10), 'ch6.l20': L(20),
    'ch7.k0': f(thin.top.k), 'ch7.over': pc(thin.share), 'ch7.k3': f(fat.top.k), 'ch7.under': pc(fat.share),
    'ch7.a4': best(0, -0.4), 'ch7.a1': best(0, -0.1), 'ch7.a0': best(0, 0), 'ch7.f4': best(3, -0.4), 'ch7.f1': best(3, -0.1),
    'ch11.miss': pc(M.atMost(2, 60, 0.1)), 'ch11.slip': pc(M.atLeast(3, 60, 0.02))
  };
};
