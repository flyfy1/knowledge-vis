// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, F = M.field(M.MOON, M.MOON.d / M.E.R), r = M.ring(false).at(10), o = M.ring(true).at(10), P = M.NOAA.ports, m2 = M.NOAA.m2;
  const pct = x => f((x - 1) * 100, 1), rms = (p, n) => f(M.score(p, n).rms * 100, p === 'pensacola' ? 1 : 0), FIVE = ['M2', 'S2', 'N2', 'K1', 'O1'];
  const need = 40075 / M.LUNAR_DAY, sum = M.EQ.moon + M.EQ.sun, dif = M.EQ.moon - M.EQ.sun, wave = h => Math.sqrt(M.G9 * h) * 3.6;
  return {
    'ch1.near': f((F.near / F.c - 1) * 100, 1), 'ch1.far': f((1 - F.far / F.c) * 100, 1), 'ch1.mg': f(F.dn / M.G9 * 70e6, 0),
    'ch1.sunpull': f(M.pull(M.SUN.GM, M.SUN.d, 0, 0)[0] / F.c, 0), 'ch1.suntide': f(M.EQ.sun / M.EQ.moon * 100, 0),
    'ch2.n10': pct(r.near), 'ch2.f10': pct(r.far), 'ch2.on10': pct(o.near), 'ch2.of10': pct(o.far), 'ch2.range': f(1.5 * M.EQ.moon, 1),
    'ch4.spring': f(1.5 * sum, 1), 'ch4.neap': f(1.5 * dif, 1), 'ch4.ratio': f(sum / dif, 1), 'ch4.beat': f(M.SPRING, 1), 'ch4.peri': f((M.MOON.apo / M.MOON.per) ** 3, 1),
    'ch4.lag': f((P.boston.con.S2[1] - P.boston.con.M2[1]) / (M.speed('S2') - M.speed('M2')), 0),
    'ch5.need': f(need, 0), 'ch5.have': f(wave(3682), 0), 'ch5.depth': f((need / 3.6) ** 2 / M.G9 / 1000, 0), 'ch5.wh': f(m2.boston[0] / m2.woodshole[0], 0),
    'ch6.fb': f(M.form('boston'), 2), 'ch6.fs': f(M.form('sf'), 2), 'ch6.fp': f(M.form('pensacola'), 1), 'ch6.pm': f(P.pensacola.con.M2[0] * 100, 1), 'ch6.pk': f(P.pensacola.con.K1[0] * 100, 1),
    'ch6.trop': f(360 / (M.speed('K1') - M.speed('O1')) / 24, 1),
    'ch7.quarter': f(M.bay({ h: 70 }).quarter / 1000, 0), 'ch7.green': f(3.2 * Math.sqrt(100 / 18) * Math.pow(10 / 5, 0.25), 1), 'ch7.v3': f(wave(3), 0), 'ch7.v6': f(wave(6), 0),
    'ch8.b1': rms('boston', ['M2']), 'ch8.b5': rms('boston', FIVE), 'ch8.b10': rms('boston', M.ALL), 'ch8.s5': rms('sf', FIVE), 'ch8.p10': rms('pensacola', M.ALL),
    'ch9.lod': f(M.recession(3.8).msPerCentury, 1), 'ch9.clock': f(M.clockHours(1800), 0), 'ch9.back': { zh: f(M.fixedFrictionYears() / 1e8, 0), en: f(M.fixedFrictionYears() / 1e9, 1) },
  };
};
