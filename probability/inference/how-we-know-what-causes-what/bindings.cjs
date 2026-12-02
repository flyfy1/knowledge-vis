// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d || 0);
  const D = P => M.dag(P);
  const conf = D({}), confXY = D({ xy: 'xy' }), rev = D({ xy: 'yx', z: 'none' }), med = D({ xy: 'none', z: 'med' }), coll = D({ xy: 'none', z: 'coll' });
  const se20 = M.rctSE(20), se2000 = M.rctSE(2000), tau = M.CH2.tau;
  const d0 = M.did({}), d5 = M.did({ delta: 0.5 });
  const iv = pi => M.ivMany(pi), I5 = iv(0.5), I1 = iv(0.1), I02 = iv(0.02), I2 = iv(0.2);
  const R10 = M.rdMany({ h: 10 }), R40 = M.rdMany({ h: 40 }), R3 = M.rdMany({ h: 3 }), RM = M.rdMany({ h: 10, manip: true });
  const S = M.study({}), S300 = M.study({ n: 300 }), S005 = M.study({ alpha: 0.005 });
  const F8 = M.funnel(0.1, 0.8, 0.05), F2 = M.funnel(0.1, 0.2, 0.05);
  return {
    'ch1.naive': f(conf.naive, 1), 'ch1.r': f(conf.r, 1), 'ch1.adj': f(conf.adj, 0),
    'ch1.naiveXY': f(confXY.naive, 1), 'ch1.adjXY': f(confXY.adj, 1), 'ch1.rev': f(rev.naive, 1),
    'ch1.med': f(med.naive, 0), 'ch1.medAdj': f(med.adj, 0), 'ch1.coll': f(coll.naive, 0), 'ch1.collAdj': f(coll.adj, 1),
    'ch2.gap': f(M.selfHGap(), 2), 'ch2.bias': f(M.selfBias(), 2), 'ch2.selfEst': f(tau + M.selfBias(), 2),
    'ch2.gap20': f(2 / Math.sqrt(20), 2), 'ch2.gap2000': f(2 / Math.sqrt(2000), 3),
    'ch2.se20': f(se20, 2), 'ch2.se2000': f(se2000, 2), 'ch2.lo20': f(tau - 1.96 * se20, 1), 'ch2.hi20': f(tau + 1.96 * se20, 1),
    'ch3.bef': f(d0.before, 0), 'ch3.cross': f(d0.cross, 0), 'ch3.did': f(d0.did, 0), 'ch3.did5': f(d5.did, 1), 'ch3.pre5': f(d5.preGapChange, 1),
    'ch3.ck': f(M.ckDid(), 2), 'ch3.ck1': f(M.ckDid(1), 2),
    'dg.ck.pa0': f(M.CK.pa0, 2), 'dg.ck.pa1': f(M.CK.pa1, 2), 'dg.ck.nj0': f(M.CK.nj0, 2), 'dg.ck.nj1': f(M.CK.nj1, 2), 'dg.ck.cf': f(M.CK.nj0 + M.CK.pa1 - M.CK.pa0, 2),
    'ch4.F5': f(I5.fMed, 0), 'ch4.med5': f(I5.med, 2), 'ch4.ols5': f(I5.olsMed, 2),
    'ch4.F1': f(I1.fMed, 1), 'ch4.med1': f(I1.med, 2), 'ch4.q05_1': f(I1.q05, 1), 'ch4.q95_1': f(I1.q95, 1), 'ch4.far1': pc(I1.farShare),
    'ch4.F2': f(I2.fMed, 0), 'ch4.q05_2': f(I2.q05, 1), 'ch4.q95_2': f(I2.q95, 1),
    'ch4.med02': f(I02.med, 2), 'ch4.ols02': f(I02.olsMed, 2),
    'ch5.bias10': f(R10.bias, 2), 'ch5.sd10': f(R10.sd, 2), 'ch5.bias40': f(R40.bias, 1), 'ch5.cf40': f(M.rdBiasCubic({ h: 40 }), 1), 'ch5.sd40': f(R40.sd, 2),
    'ch5.sd3': f(R3.sd, 2), 'ch5.biasM': f(RM.bias, 1),
    'ch6.pow': pc(S.power), 'ch6.ppv': pc(S.ppv), 'ch6.exag': f(S.exag, 1), 'ch6.rep': pc(S.rep),
    'ch6.pow300': pc(S300.power), 'ch6.ppv300': pc(S300.ppv), 'ch6.rep300': pc(S300.rep), 'ch6.exag300': f(S300.exag, 2),
    'ch6.pow005': pc(S005.power), 'ch6.ppv005': pc(S005.ppv), 'ch6.n80': f(M.nFor(0.3, 0.8, 0.05), 0),
    'dg.fun.t8': f(F8.tSig, 0), 'dg.fun.f': f(F8.fSig, 0), 'dg.fun.ppv8': pc(F8.ppv), 'dg.fun.t2': f(F2.tSig, 0), 'dg.fun.ppv2': pc(F2.ppv),
    'dg.fun.s8': f(F8.tSig + F8.fSig, 0), 'dg.fun.s2': f(F2.tSig + F2.fSig, 0),
  };
};
