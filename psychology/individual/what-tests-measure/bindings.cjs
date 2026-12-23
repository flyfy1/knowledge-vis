// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d = 0) => f(x * 100, d), P = M.PUB;
  const S = M.one(P.spearman.R), K = M.skills(), L = M.one(K.R), g = M.pred({ r: 0.54, q: 0.84 }), j = M.pred({ r: 0.22 });
  const a = M.types({ r: P.mbti[0] }), b = M.types({ r: P.mbti[1] });
  return {
    'ch1.two': pc(M.Phi(1) - M.Phi(-1)), 'ch1.p130': pc(1 - M.Phi(2)),
    'ch1.easyTop': f(M.norm({ hard: -2 }).scale[60]), 'ch1.strong': f(M.norm({ group: 1 }).scale[30]), 'ch1.old': f(M.norm({ group: M.oldGroup(30) }).scale[30]),
    'ch2.rel': f(M.relFromSem(P.sem4), 2), 'ch2.ten': pc(M.band({ r: P.wisc.r }).ten), 'ch2.best130': f(M.band({ x: 130, r: 0.82 }).best),
    'ch4.miss': f(S.miss, 2), 'ch4.share': pc(S.share), 'ch4.lo': f(K.lo, 2), 'ch4.hi': f(K.hi, 2), 'ch4.lshare': pc(L.share), 'ch4.lmiss': f(Math.ceil(L.miss * 100) / 100, 2),
    'ch4.pool100': f(M.poolWorst(100), 2), 'ch4.pool20000': f(Math.ceil(M.poolWorst(20000) * 100) / 100, 2),
    'ch6.retest': f(P.retest * 15, 1),
    'ch7.lo': pc(g.lo), 'ch7.hi': pc(g.hi), 'ch7.pair54': pc(g.pair), 'ch7.pair22': pc(j.pair), 'ch7.pair44': pc(M.same(0.44)), 'ch7.pair16': pc(M.same(0.16)), 'ch7.top22': pc(j.top),
    'ch8.pair28': pc(M.same(0.28)),
    'ch9.s81': pc(a.same), 'ch9.s86': pc(b.same), 'ch9.f81': pc(a.four), 'ch9.f86': pc(b.four), 'ch9.hump': pc(M.HUMP ** 2), 'ch9.blur': pc(M.BLUR ** 2),
  };
};
