// Prose numbers computed from models.js ({=name} in content.*.md). Large counts are per language { zh, en }: 万/亿 in Chinese.
module.exports = M => {
  const f = M.fmt, r = (x, n) => f(Number(x.toPrecision(n)), 0);
  const w = (x, n) => String(Number(x.toPrecision(n)));                      // Chinese edition: counts in 万 and 亿, no commas
  const F2 = M.core({ f: 2, span: 200 }).last, W = M.dwarfOf(1.018), W6 = M.dwarfOf(0.6), vol = q => 4 / 3 * Math.PI * Math.pow(q, 3);
  return {
    'ch1.mc': f(M.cloud().Mcrit, 1),
    'ch1.mc30': f(M.cloud({ T: 30 }).Mcrit, 0),
    'ch2.tc': { zh: w(M.Tcentre(1, 1, 0.6) / 1e4, 2), en: f(M.Tcentre(1, 1, 0.6) / 1e6, 0) },
    'ch2.tau': { zh: w(M.TAU * 100, 2), en: f(M.TAU, 0) },
    'ch2.dr': f((F2.R - 1) * 100, 0),
    'ch2.dt': f((1 - F2.T) * 100, 0),
    'ch3.simple': { zh: w(M.fuelLife(1, 1, 0.1, M.gain.eH) * 10, 2), en: f(M.fuelLife(1, 1, 0.1, M.gain.eH), 0) },
    'ch3.lratio': r(M.Lz(10) / M.Lz(1), 1),
    'ch3.cube': f(1000, 0),
    'ch3.t1': { zh: w(M.tMS(1) / 100, 2), en: f(M.tMS(1) / 1000, 0) },
    'ch3.t10': { zh: w(M.tMS(10) * 100, 2), en: f(M.tMS(10), 0) },
    'ch4.m110': f(M.turnoff(110).M, 1),
    'ch4.m800': f(M.turnoff(800).M, 1),
    'ch4.m3500': f(M.turnoff(3500).M, 1),
    'ch6.sir': r(W.R, 3),
    'ch6.sirobs': r(0.008098 * 695700, 3),
    'ch6.sirnr': r(M.dwarfOf(1.018, false).R, 3),
    'ch6.mch': f(M.MCH, 2),
    'ch6.cube': r(0.6 * M.SUN.M / vol(W6.R * 1e3) / 1e6, 1),
    'ch7.eH': f(M.gain.eH * 100, 1),
    'ch7.eHe': f(M.gain.eHe * 100, 3),
    'ch7.ratio': f(M.gain.eH / M.gain.eHe, 0),
    'ch7.eRest': f(M.gain.eRest * 100, 2),
    'ch8.earths': r(0.07 * M.SUN.M / 5.972e24, 2),
    'ch8.ns': { zh: w(2.08 * M.SUN.M / vol(12.39e3) / 1e6 / 1e3 / 1e8, 1), en: r(2.08 * M.SUN.M / vol(12.39e3) / 1e6 / 1e9, 1) },
  };
};
