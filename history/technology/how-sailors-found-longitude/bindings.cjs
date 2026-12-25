// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, x = M.example(), F = M.fleet(30, 10, 5, true), P = 60 * M.secToDeg(4) * M.MONTH, sun = 271 + M.eqt(43);
  return {
    'ch1.knot': f(47.25 * 0.3048 / 28 * 3600 / 1852, 2),
    'ch2.fast': f(M.eqt(307)), 'ch2.slow': f(-M.eqt(43)), 'ch2.k0': f(M.kmPerDeg(0), 1), 'ch2.k45': f(M.kmPerDeg(45), 1), 'ch2.k60': f(M.kmPerDeg(60), 1), 'ch2.kmin': f(M.secToKm(60)), 'ch2.ksec': f(M.secToKm(1), 2),
    'ch3.ew': f(M.rms(F.map(q => q[0]))), 'ch3.ns': f(M.rms(F.map(q => q[1]))),
    'ch5.sec': f(M.PRIZE[0].sec), 'ch5.rate': f(Math.floor(1200 / 42) / 10, 1),
    'ch6.gmin': f(M.lostByGravity(48.85, 4.9) / 60, 1), 'ch6.steel': f(M.lostByHeat(10, M.STEEL), 1), 'ch6.brass': f(M.lostByHeat(10, M.BRASS), 1),
    'ch7.jam': f(M.secToDeg(113.5), 2), 'ch7.bar': f(M.secToDeg(39.2), 2),
    'ch8.month': f(M.MONTH, 1), 'ch8.rate': f(M.MOON, 2), 'ch8.per': f(P / 60, 2), 'ch8.ratio': f(P, 1), 'ch8.par': f(M.NEAR * 60), 'ch8.big': f(M.NEAR * M.MONTH),
    'ch8.xd': M.dm(x.d), 'ch8.xg': M.hm(x.g), 'ch8.xh': f(Math.floor(-4 * x.lon / 60)), 'ch8.xm': f(Math.round(-4 * x.lon) % 60), 'ch8.xl': f(-x.lon, 1), 'ch8.xn': M.hm(x.naive * 60), 'ch8.xb': f((x.h - x.naive) * 15, 1),
    'ch9.adv': f(M.paid(1737, 1760)), 'ch9.half': f(M.paid(1762, 1765)), 'ch9.last': f(M.paid(1773, 1773)), 'ch9.all': f(M.paid(1737, 1773)),
    'ch11.eq': f(-M.eqt(43), 1), 'ch11.sun': M.hm(sun), 'ch11.early': f(720 - sun), 'ch11.lon': f(M.lonFrom(271, 43), 1), 'ch11.raw': f(M.lonFrom(271, 43, false), 1),
  };
};
