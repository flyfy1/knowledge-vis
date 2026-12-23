// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, p = x => f(x * 100, 0), S = M.STATS;
  const dT = M.thirds('c'), rT = M.thirds('r'), cut = M.cutAll(120, 420), six = M.at(360);
  const w = M.watch({ w: 45, light: 245, c: 95, r: 95 }, 'apple'), n80 = (() => { let n = 2; while (M.power(0.277, n) < 0.8) n++; return n; })();
  const d4 = M.debt({ bed: 4 }), d6 = M.debt({ bed: 6 }), d8 = M.debt({ bed: 8 }), u = M.ucurve(), ub = M.ucurve({ beta: 0.05 });
  return {
    'ch1.n': f(S.n), 'ch1.ppl': f(S.people), 'ch1.a': p(S.share.a), 'ch1.b': p(S.share.b), 'ch1.c': p(S.share.c), 'ch1.r': p(S.share.r),
    'ch1.d1': p(dT[0]), 'ch1.r1': p(rT[0]), 'ch1.chain': p(M.CHAIN[0]),
    'ch1.cn': f(cut.n), 'ch1.cs': p(cut.sleep), 'ch1.cd': p(cut.c), 'ch1.cr': p(cut.r),
    'ch2.n': f(S.cyc.n), 'ch2.med': f(S.cyc.med), 'ch2.lo': f(S.cyc.p10), 'ch2.hi': f(S.cyc.p90), 'ch2.near': p(S.cyc.near),
    'ch2.six': f(six.n), 'ch2.sl': p((six.a + six.b) / six.n), 'ch2.sr': p(six.r / six.n), 'ch2.sd': p(six.c / six.n),
    'ch4.avg': f(w.avg.c), 'ch4.lo': f(w.lo.c), 'ch4.hi': f(w.hi.c), 'ch4.prec': p(w.precise),
    'ch5.pow': p(M.power(0.277, 20)), 'ch5.n80': f(n80),
    'ch7.s6': f(d6.slept, 1), 'ch7.t6': f(d6.total), 'ch7.l6': f(d6.end), 'ch7.l4': f(d4.end), 'ch7.l8': f(d8.end),
    'ch8.med': f(M.quant(S.deep, 0.5)), 'ch8.min': f(Math.min(...S.deep)), 'ch8.max': f(Math.max(...S.deep)), 'ch8.p10': f(M.quant(S.deep, 0.1)), 'ch8.p90': f(M.quant(S.deep, 0.9)),
    'ch8.out': f(S.deep.filter((d, i) => d / S.sleep[i] < 0.13 || d / S.sleep[i] > 0.23).length),
    'ch9.a5': f(u.at(5), 2), 'ch9.a9': f(u.at(9), 2), 'ch9.y5': f(M.yin(5), 2), 'ch9.y9': f(M.yin(9), 2), 'ch9.i7': p(u.ill7), 'ch9.i9': p(u.ill9), 'ch9.b5': f(ub.at(5), 2), 'ch9.t5': f(ub.real5, 2),
  };
};
