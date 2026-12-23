// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const p = (x, d) => M.fmt(x * 100, d || 0), D = M.DATA, L = o => M.ledger(o), sch = h => p(L({ school: h }).schoolOnly);
  const U = M.threshold(), T = M.table(), G = M.line(), H = M.line({ inside: 0.5 }), R = M.rival(), W = M.W3, S = D.sg, q = a => a[0] / a[1], chi = 1 - D.alba.chi[0] / 100;
  return {
    'l.school': p(L().schoolOnly), 'l.after': p(L().after), 'l.half': p(L({ home: 0.5 }).after), 'l.low': p(L({ home: 0.5, other: 3 }).after), 'l.s3': sch(3), 'l.s10': sch(10),
    'c.lo': p(U.lo), 'c.hi': p(U.hi), 't.four': p(T.group), 't.relax': p(T.relaxed),
    'a.chi2': M.fmt(D.alba.chi[0]), 'a.chi3': M.fmt(D.alba.chi[1]), 'a.only2': M.fmt(D.albaChiOnly[0]), 'a.only3': M.fmt(D.albaChiOnly[1]), 'a.chiHome': p(chi), 'a.chiThird': M.fmt(100 - D.alba.chi[1]),
    'g.child': p(G.child), 'g.grand': p(G.grand), 'g.great': p(G.great), 'g.halfGrand': p(H.grand), 'g.floor': p(Math.pow(chi, 3)), 'g.together': p((W.t2 + W.t0) / 2), 'g.apart': p(W.t1), 'g.together4': p((M.W4.t2 + M.W4.t0) / 2), 'g.apart4': p(M.W4.t1),
    's.old': p(q(S.a85)), 's.young': p(q(S.a5), 1), 's.young2': p(q(S.a5two), 1), 's.m10': p(q(D.sg10.man), 1), 's.m20': p(q(S.man), 1), 's.d10': p(q(D.sg10.all), 1), 's.d20': p(q(S.all), 1), 's.e10': p(q(D.sg10.eng), 1), 's.e20': p(q(S.eng), 1), 'y.gz': p(q(D.gd.gz)), 'y.zq': p(q(D.gd.zq)), 'i.day': p(D.irish.day / D.irish.can),
    'm.err': p(M.WELSH.e, 1), 'm.now': p(R.at2021), 'm.lo': p(Math.min(...M.NEARBY)), 'm.hi': p(Math.max(...M.NEARBY))
  };
};
