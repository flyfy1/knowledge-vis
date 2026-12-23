// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt;
  const R = M.race(), F = R.F, FL = M.LINER, T = M.tube(), T2 = M.tube({ AR: FL.AR * 4 });
  const A = M.air(FL.h), P = M.polar(), Pl = M.polar({ V: 160 }), P0 = M.polar({ h: 0 }), P50 = M.polar({ m: 50000 }), P20 = M.polar({ AR: 20 });
  const Lg = M.polar(M.PLANES.light), Gl = M.polar(M.GLIDER);
  const L = M.level(), L30 = M.level({ V: 30 }), L60 = M.level({ bank: 60 }), L3 = M.level({ h: 3000 });
  const need = P.now.cl, S0 = M.flow({ kap: 0, alpha: 0 });
  const J1 = M.jet(P.now.D, 80), J2 = M.jet(P.now.D, 400);
  const B1 = M.range(), B2 = M.range({ frac: 0.4 }), B3 = M.range({ mode: 'batt', frac: 0.3 }), B4 = M.range({ ld: 17 * 1.1 });
  const sq = M.box({ X: 2, H: 2 }), tall = M.box({ X: 1, H: 10 }), wide = M.box({ X: 10, H: 1 });
  return {
    'ch1.pathPct': f((R.eq.ratio - 1) * 100, 1),
    'ch1.clEq': f(R.eq.cl, 2),
    'ch1.clNeed': f(need, 2),
    'ch1.short': f(need / R.eq.cl, 0),
    'ch1.up': f(R.up, 2),
    'ch1.lo': f(R.lo, 2),
    'ch1.behind': f(R.behind * 100, 0),
    'ch2.press': f(T.L / FL.S / 1000, 1),
    'ch2.sea': f(T.L / FL.S / 101325 * 100, 0),
    'ch2.air': f(T.mdot / 1000, 0),
    'ch2.w': f(T.wFar, 1),
    'ch2.tall': f(tall.mom * 100, 0),
    'ch2.wide': f(wide.prs * 100, 0),
    'ch3.cl': f(F.cl, 2),
    'ch3.cl0': f(M.flow({ alpha: 0 }).cl, 2),
    'ch3.sym0': f(S0.cl, 0),
    'ch4.aMax': f(M.CURVE.aMax, 0),
    'ch4.cMax': f(M.CURVE.cMax, 2),
    'ch4.a50': f(L.alpha, 1),
    'ch4.a30': f(L30.alpha, 1),
    'ch4.vs': f(L.vs, 0),
    'ch4.vsk': f(L.vs * 3.6, 0),
    'ch4.vs60': f(L60.vs, 0),
    'ch4.vs3': f(L3.vs, 0),
    'ch5.dp': f(P.now.Dp / 1000, 0),
    'ch5.di': f(P.now.Di / 1000, 0),
    'ch5.d': f(P.now.D / 1000, 0),
    'ch5.w': f(P.W / 1000, 0),
    'ch5.ld': f(P.now.ld, 1),
    'ch5.vBest': f(P.vBest, 0),
    'ch5.ldMax': f(P.ldMax, 1),
    'ch5.d160': f(Pl.now.D / 1000, 0),
    'ch6.b': f(T.b, 0),
    'ch6.diHalf': f(T.Di / 1000, 1),
    'ch6.diDouble': f(T2.Di / 1000, 1),
    'ch6.ld20': f(P20.ldMax, 1),
    'ch7.liner': f(P.ldMax * 11, 0),
    'ch7.sink': f(P.vBest / P.ldMax, 0),
    'ch7.sink0': f(P0.vBest / P0.ldMax, 0),
    'ch7.v70': f(P.vBest, 0),
    'ch7.v50': f(P50.vBest, 0),
    'ch7.light': f(Lg.ldMax, 0),
    'ch7.glider': f(Gl.ldMax, 0),
    'ch7.gliderKm': f(Gl.ldMax * 1.5, 0),
    'ch8.dv1': f(J1.dv, 0),
    'ch8.dv2': f(J2.dv, 0),
    'ch8.eff1': f(J1.eff * 100, 0),
    'ch8.eff2': f(J2.eff * 100, 0),
    'ch8.waste': f(J1.waste / J2.waste, 0),
    'ch8.sound': f(FL.V / A.a, 2),
    'ch9.r25': f(B1.R / 1000, 0),
    'ch9.r40': f(B2.R / 1000, 0),
    'ch9.last': f(B1.last / B1.first * 100, 0),
    'ch9.batt': f(B3.R / 1000, 0),
    'ch9.dens': f(M.KERO / M.BATT, 0),
    'ch9.r10': f((B4.R - B1.R) / 1000, 0),
    'ch10.span': f((1 - M.tube({ AR: FL.AR * 1.44 }).Di / T.Di) * 100, 0),
  };
};
