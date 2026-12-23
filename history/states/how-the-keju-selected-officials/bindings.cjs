// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, L = M.DATA.ladder, K = M.DATA.capital, A = M.attempts(), pc = (a, b) => f(100 * a / b, 1);
  const hit = (rel, k) => f(M.select({ rel, k }).hit * 100), P = M.regions(), F = M.regions({ policy: 'fixed' }), H = M.regions({ policy: 'fixed', south: 0.5 });
  const odds = (dyn, w) => f(M.families({ dyn, w }).odds), kin = rho => f(M.kin({ rho, k: 10 }).now * 100);
  return {
    'ch2.ent': pc(L.shengyuan, L.tongsheng), 'ch2.m91': pc(...K.y1691), 'ch2.m50': pc(...K.y1850), 'ch2.ever': f(A.ever * 100), 'ch2.sit': f(A.sittings, 1),
    'ch2.ten': f(M.attempts({ p: L.shengyuan / L.tongsheng, r: 1, A: 10 }).ever * 100),
    'ch5.one': hit(0.7, 1), 'ch5.many': hit(0.7, 3), 'ch5.lone': hit(0.5, 1), 'ch5.lmany': hit(0.5, 3),
    'ch6.ps': f(P.rate.south * 100, 1), 'ch6.pn': f(P.rate.north * 100, 1), 'ch6.fs': f(F.rate.south * 100, 1), 'ch6.fn': f(F.rate.north * 100, 1), 'ch6.mv': f(F.moved * 100), 'ch6.fs50': f(H.rate.south * 100, 1), 'ch6.fn50': f(H.rate.north * 100, 1),
    'ch9.mx': odds('ming', 0.02), 'ch9.qx': odds('qing', 0.02), 'ch9.mx10': odds('ming', 0.1), 'ch9.qx10': odds('qing', 0.1), 'ch9.khi': kin(0.9), 'ch9.klo': kin(0.1),
  };
};
