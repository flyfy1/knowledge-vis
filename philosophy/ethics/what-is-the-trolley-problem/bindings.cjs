// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d = 0) => f(x * 100, d), [s, l, p] = M.MEANS, both = M.limits([1, null, 0]), G = M.agree(0.61, 0.41), cmp = k => M.compare(M.PAIRS[k].a, M.PAIRS[k].b);
  const lang = cmp('lang'), at50 = M.road({ kmh: 50 }), at30 = M.road({ kmh: 30 });
  return {
    'ch2.even': pc(M.town({}).even), 'ch2.lost': f(M.town({}).lost),
    'ch5.ms': pc(s), 'ch5.ml': pc(l), 'ch5.mf': pc(p), 'ch5.gap': pc(s - p), 'ch5.lo': pc(both.lo), 'ch5.hi': pc(both.hi),
    'ch6.gap': pc(G.gap), 'ch6.same': pc(G.same), 'ch6.diff': pc(G.diff),
    'ch7.lo': pc(lang.lo), 'ch7.hi': pc(lang.hi), 'ch7.pw': pc(M.power(lang.p1, lang.p2, 80)),
    'ch8.stop50': f(at50.stop), 'ch8.stop30': f(at30.stop), 'ch8.cross': f(at50.cross)
  };
};
