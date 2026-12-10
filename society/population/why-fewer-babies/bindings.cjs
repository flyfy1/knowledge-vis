// Prose numbers computed from models.js at build time ({=name} in content.*.md). Language-neutral.
// tests/models.cjs pins every value against an independent recomputation.
module.exports = M => {
  const b = {};
  const f = (x, d) => M.fmt(x, d || 0);
  const pc = (x, d) => M.fmt(x * 100, d || 0);

  /* ch1 the projector with its defaults */
  const p = M.project({});
  b['ch1.med0'] = f(p.at(0).med, 0); b['ch1.s014'] = pc(p.at(0).s014); b['ch1.s65'] = pc(p.at(0).s65, 1);
  b['ch1.tpeak'] = f(p.tPeak); b['ch1.peak'] = f(p.peak.total, 1); b['ch1.y100'] = f(p.at(100).total);
  b['ch1.b1'] = pc(p.at(1).births / p.at(0).births); b['ch1.b40'] = pc(p.at(40).births / p.at(0).births); b['ch1.med50'] = f(p.at(50).med, 0); b['ch1.s65_50'] = pc(p.at(50).s65);

  /* ch2 NRR and replacement */
  const n = M.nrr({ tfr: 1.0, e0: 80 }), nk = M.nrr({ tfr: 0.72, e0: 80 });
  b['ch2.r0'] = f(n.R0, 2); b['ch2.d1'] = f(100 * n.R0); b['ch2.d2'] = f(100 * n.R0 * n.R0); b['ch2.rep'] = f(n.rep, 2);
  b['ch2.r0k'] = f(nk.R0, 2); b['ch2.d2k'] = f(100 * nk.R0 * nk.R0); b['ch2.halfk'] = f(nk.halve);
  b['ch2.rep35'] = f(M.nrr({ tfr: 1, e0: 35 }).rep, 1); b['ch2.repsrb'] = f(M.nrr({ tfr: 1, e0: 80, srb: 1.15 }).rep, 2);

  /* ch3 tempo */
  const t = M.tempo({});
  b['ch3.cf'] = f(M.CH3.cf, 1); b['ch3.low'] = f(t.at(10).tfr, 2); b['ch3.bf'] = f(t.at(10).bf, 2); b['ch3.lostyr'] = f(t.lost / M.CH3.cf, 0);

  /* ch4 momentum */
  const m = M.momentum({}), mn = M.momentum({ tfr0: 1.3 });
  b['ch4.u15'] = pc(m.under15); b['ch4.rep'] = f(m.rep, 2); b['ch4.m'] = f(m.M, 2); b['ch4.t90'] = f(m.t90);
  b['ch4.kf'] = f(m.keyfitz, 2); b['ch4.mneg'] = f(mn.M, 2);

  /* ch5 transition, with the ch2 model */
  const n70 = M.nrr({ tfr: 6, e0: 70 });
  b['ch5.rep30'] = f(M.nrr({ tfr: 1, e0: 30 }).rep, 1); b['ch5.g70'] = f((n70.lam - 1) * 100, 1); b['ch5.dbl70'] = f(Math.log(2) / Math.log(n70.lam));

  /* ch7 policy, with the ch3 model */
  const po = M.policy({});
  b['ch7.hi'] = f(po.hi.tfr, 2); b['ch7.up'] = f(po.hi.tfr - M.CH7.cf, 2); b['ch7.plat'] = f(po.plateau.tfr, 2); b['ch7.lo'] = f(po.lo.tfr, 2);
  b['ch7.best'] = f(po.best, 3); b['ch7.ratio'] = f((po.hi.tfr - M.CH7.cf) / po.best);

  /* ch8 dependency, with the ch1 projector */
  const d = M.dependency({}), d67 = M.dependency({ R: 67 });
  b['ch8.o0'] = f(100 * d.at(0).old); b['ch8.o50'] = f(100 * d.at(50).old); b['ch8.w0'] = f(1 / d.at(0).old, 1); b['ch8.w50'] = f(1 / d.at(50).old, 1);
  b['ch8.c0'] = pc(d.at(0).rate, 1); b['ch8.c50'] = pc(d.at(50).rate, 1); b['ch8.o67'] = f(100 * d67.at(50).old); b['ch8.rneed'] = f(d.Rneed);

  /* ch9 projections, with the ch1 projector */
  b['ch9.y13'] = f(M.project({ tfr: 1.3 }).at(75).total); b['ch9.y16'] = f(M.project({ tfr: 1.6 }).at(75).total);
  b['ch9.mig'] = f(M.project({ mig: 5 }).at(100).total);

  /* ch10 readings put into the models */
  const n83 = M.nrr({ tfr: M.READINGS.korea2023, e0: 83 });
  b['ch10.r0k'] = f(n83.R0, 2); b['ch10.halfk'] = f(n83.halve); b['ch10.mneg'] = f(mn.M, 2);
  return b;
};
