// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, G = M.G, mm = (x, d) => f(x * 1000, d), kmh = (x, d) => f(x * 3.6, d);
  const L20 = M.klingel(), hz = v => v / 3.6 / L20, H = M.heat(30), P = 8000 * M.g / 1.5e-4, c15 = M.curve({ R: 1500 });
  const crit = k => M.critical({ k, cx: 1.5e6, cy: 1.5e6 }), n10 = x => f(Math.round(x / 10) * 10, 0);
  return {
    'ch1.p': n10(P / 1e6), 'ch1.atm': f(Math.round(P / 101325 / 100) * 100, 0),
    'ch2.w20': f(L20, 1), 'ch2.w40': f(M.klingel({ k: 1 / 40 }), 1),
    'ch3.ex': mm(c15.extra, 1), 'ch3.y': mm(c15.y, 1), 'ch3.dr': mm(c15.dr, 2), 'ch3.min': n10(c15.Rmin), 'ch3.min10': n10(M.curve({ k: 0.1 }).Rmin),
    'ch4.n300': mm(M.bank({ v: 300 / 3.6 }).need, 0), 'ch4.n350': mm(M.bank({ v: 350 / 3.6 }).need, 0), 'ch4.six': mm(G * Math.sin(Math.PI / 30), 0),
    'ch4.tip': f(G / 2 / M.CG / M.COMFORT, 1),
    'ch5.f100': f(hz(100), 1), 'ch5.f300': f(hz(300), 1), 'ch5.a300': f((2 * Math.PI * hz(300)) ** 2 * 0.003 / M.g, 1),
    'ch5.crit': kmh(crit(0.2), 0), 'ch5.hit': f(M.sway({ v: 220 / 3.6, T: 6 }).hit, 1), 'ch5.k4': kmh(crit(0.4), 0), 'ch5.k05': kmh(crit(0.05), 0),
    'ch6.n70': f(M.nadal(70, 0.3), 2), 'ch6.n60': f(M.nadal(60, 0.5), 2), 'ch6.n62': f(M.nadal(62, 0.55), 2), 'ch6.oil': f(M.nadal(62, 0.12), 2), 'ch6.drop': f(100 * (1 - M.nadal(62, 0.55) / M.nadal(70, 0.55)), 0), 'ch6.ratio': f((106 / 50) ** 2, 1),
    'ch7.gap': f(M.STEEL.a * 40 * 25 * 1000, 1), 'ch7.s': f(H.stress / 1e6, 0), 'ch7.area': f(H.area * 1e4, 0), 'ch7.f': n10(H.force / 1000), 'ch7.t': f(H.force / M.g / 1000, 0), 'ch7.km': f(H.perKm * 100, 0),
    'ch9.dbl': f(Math.LN2 / M.escape(0.01) * 1000, 0),
    'ch10.drag': f((400 / 350) ** 2, 1), 'ch10.pow': f((400 / 350) ** 3, 1),
  };
};
