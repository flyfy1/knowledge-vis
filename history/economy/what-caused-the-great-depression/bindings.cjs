// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, G = M.GDP, drop = (a, i, j) => 100 * (1 - a[j] / a[i]);
  const a = M.ratios(1929), b = M.ratios(1933), chg = o => 100 * (M.money({ ...a, ...o }).M / a.M - 1);
  const banks = [1930, 1931, 1932, 1933].reduce((s, y) => s + M.BANKS.n[M.BANKS.year.indexOf(y)], 0);
  const infl = M.CPI[3] / M.CPI[2], back = 104 / infl;
  const g0 = M.gold(), g5 = M.gold({ extra: 0.05 }), W8 = M.GOLD[1928], W2 = M.GOLD[1932], world = W2.world / W8.world;
  const E = (year, cut) => M.exits({ year, cut }), S = M.silver(), T = M.tariff(), h = M.hole(), h2 = M.hole({ setback: true }), Y = M.CHINA.yeh, sh = M.CHINA.shanghai;
  return {
    'ch1.gdp': f(drop(G, 0, 4), 1), 'ch1.cpi': f(drop(M.CPI, 0, 4), 1), 'ch1.ip': f(drop(M.IP, 6, 42), 0),
    'ch2.ip0': f(drop(M.IP, 6, 9), 1), 'ch2.d30': f(drop(M.REAL.dur, 0, 1), 0), 'ch2.c30': f(drop(M.REAL.cons, 0, 1), 1),
    'ch3.banks': f(banks),
    'ch3.fall': f(100 * (1 - b.M / a.M), 1), 'ch3.Hup': f(100 * (b.H / a.H - 1), 0), 'ch3.c29': f(100 * a.c, 1), 'ch3.c33': f(100 * b.c, 1), 'ch3.r29': f(100 * a.r, 1), 'ch3.r33': f(100 * b.r, 1),
    'ch3.onlyC': f(-chg({ c: b.c }), 0), 'ch3.onlyR': f(-chg({ r: b.r }), 0), 'ch3.need': f(100 * (M.baseFor(a.M, b.c, b.r) / a.H - 1), 0),
    'ch4.inv': f(drop(M.REAL.inv, 0, 4), 0), 'ch4.infl': f(100 * (1 - infl), 1), 'ch4.back': f(back, 0), 'ch4.real': f(back - 100, 0),
    'ch5.world': f(100 * (world - 1), 0), 'ch5.two28': f(100 * (W8.us + W8.fr) / W8.world, 0), 'ch5.two32': f(100 * (W2.us + W2.fr) / W2.world, 0), 'ch5.rest': f(100 * (1 - (W2.world - W2.us - W2.fr) / (W8.world - W8.us - W8.fr)), 0),
    'ch5.p': f(100 * (1 - g0.at(16).Po), 0), 'ch5.sh': f(100 * g0.share1, 0), 'ch5.net': f(100 * (world / Math.pow(1.03, 4) - 1), 0), 'ch5.pnet': f(100 * (1 - g5.at(16).Po), 0),
    'ch7.n': f(M.DATED.length), 'ch7.e31': f(E(1931, 1933).early, 0), 'ch7.l31': f(E(1931, 1933).late, 0), 'ch7.e35': f(E(1935, 1933).early, 0), 'ch7.l35': f(E(1935, 1933).late, 0), 'ch7.all': f(E(1935, 1933).all), 'ch7.p': f(100 * E(1935, 1933).p, 1), 'ch7.p31': f(100 * E(1935, 1931).p, 1), 'ch7.p2': f(100 * E(1935, 1933).p2, 1), 'ch7.p312': f(100 * E(1935, 1931).p2, 1), 'ch7.de32': f(M.idx('germany', 1932), 0), 'ch7.de': f(M.idx('germany', 1935), 0),
    'ch8.up': f(100 * (sh[2] / sh[0] - 1), 0), 'ch8.usdown': f(drop(M.WPI, 0, 2), 0), 'ch8.rule': f(S.at(1931).rule, 0), 'ch8.down': f(drop(sh, 2, 6), 0), 'ch8.miss2': f(100 * M.mean(M.SHANGHAI2.map((g, i, a) => Math.abs(S.rows[i + 1].rule / a.slice(0, i + 1).reduce((p, x) => p * (1 + x / 100), sh[0]) - 1))), 0), 'ch8.yeh': f(100 * (1 - Y[1934] / Y[1933]), 1),
    'ch9.t29': f(M.DUTY[1929], 1), 'ch9.t32': f(M.DUTY[1932], 1), 'ch9.fall': f(drop(M.WPI, 0, 3), 0), 'ch9.rate': f(T.rate, 0), 'ch9.hi': f(M.tariff({ law: 0.18 }).rate, 0), 'ch9.gov': f(100 * (M.REAL.gov[2] / M.REAL.gov[0] - 1), 0),
    'ch10.pace': f(100 * M.usPace, 1), 'ch10.need': f(100 * h.need, 0), 'ch10.peak': f(h.peak, 1), 'ch10.back': f(h.back, 1), 'ch10.back2': f(h2.back, 1), 'ch10.y40': f(100 * (G[11] / G[0] - 1), 0),
    'ch12.cpiNew': f(M.LATER.cpi12.new, 1), 'ch12.cpiOld': f(M.LATER.cpi12.old, 1),
  };
};
