// Prose numbers computed from models.js ({=name} in content.*.md). Large counts are per language { zh, en }.
module.exports = M => {
  const f = M.fmt, r = (x, n) => f(Number(x.toPrecision(n)), 0), k = M.clues;
  const c = M.cloud(), day = c.period * M.YR * Math.pow(M.SUN.R / (c.p.R0 * M.AU), 2), m = M.many({ seed: 1 }, 100), lo = M.many({ seed: 1, stir: 0.14 }, 100), hi = M.many({ seed: 1, stir: 0.25 }, 100), x3 = M.many({ seed: 1, sig: 30 }, 100), P = M.LEAD, two = (P[0].y - P[4].y) / (P[0].x - P[4].x);
  const slow = { mdot: 1e-9 }, ga = x => ({ zh: f(x / 1e8, 1), en: f(x / 1e9, 2) });
  return {
    'ch1.mass': f(k.massSun * 100, 1), 'ch1.spin': f(k.spinSun * 100, 1), 'ch1.jup': f(k.spinJup * 100, 0),
    'ch2.tff': { zh: f(c.last.t * c.tff / 1e4, 0), en: r(c.last.t * c.tff, 2) }, 'ch2.a': f(c.last.a * 100, 0), 'ch2.w': f(1 / c.last.a ** 2, 0), 'ch2.edge': f(c.edge, 0),
    'ch2.sec': f(day, 0), 'ch2.brk': f(2 * Math.PI * Math.sqrt(M.SUN.R ** 3 / (M.G * M.SUN.M)) / 3600, 1),
    'ch3.gain': f((M.MASS.rock + M.MASS.water) / M.MASS.rock, 1), 'ch3.t1': f(M.sunlit(1), 0), 'ch3.t5': f(M.sunlit(M.PLANETS[4].d / 149.6), 0),
    'ch3.snow': f(M.lineAt(M.LINE.water, slow), 1), 'ch3.early': f(M.lineAt(M.LINE.water, { mdot: 1e-7 }), 1), 'ch3.v883': f(M.lineAt(M.LINE.water, { L: 200, mdot: 1e-9 }), 0),
    'ch3.need': r(200 * (80 / M.lineAt(M.LINE.water, { L: 200, mdot: 1e-9 })) ** 2, 1), 'ch3.warm': f(M.lineAt(182, slow), 1), 'ch3.cold': f(M.lineAt(145, slow), 1),
    'ch3.lo': f(M.lineAt(M.LINE.water, { mdot: 1e-7, alpha: 0.1, kappa: 0.1 }), 0), 'ch3.hi': f(M.lineAt(M.LINE.water, { mdot: 1e-7, alpha: 0.001, kappa: 1 }), 0),
    'ch4.wind': f(M.gas(1).wind, 0), 'ch4.t40': r(M.fall(0.4, 1), 2),
    'ch5.n0': String(m.runs[0].start.length), 'ch5.n': f(m.n, 1), 'ch5.m1': f(m.m1, 1), 'ch5.m2': f(m.m2, 1),
    'ch5.nlo': f(lo.n, 1), 'ch5.nhi': f(hi.n, 1), 'ch5.mlo': f(lo.m1, 1), 'ch5.mhi': f(hi.m1, 1), 'ch5.n3': f(x3.n, 1), 'ch5.m3': f(x3.m1, 1), 'ch5.s3': f(x3.m2, 1),
    'ch6.start': f(M.startFor(M.PLUTO.e), 0), 'ch6.pluto': f(M.RES * M.startFor(M.PLUTO.e), 0),
    'ch8.slope': f(two, 3), 'ch8.g5': f(M.grown(4.5e9, M.HALF.u235), 0), 'ch8.g8': f(M.grown(4.5e9, M.HALF.u238), 2), 'ch8.s45': f(M.slope(4.5e9), 3),
    'ch8.fit': ga(M.ageOf(M.fit.b)), 'ch8.fit56': ga(M.ageOf(M.fit.b, M.HALF56)),
    'ch8.h8': ga(M.HALF56.u238), 'ch8.h5': { zh: f(M.HALF56.u235 / 1e8, 2), en: f(M.HALF56.u235 / 1e9, 3) },
    'ch10.count': f(6488, 0),
  };
};
