// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, b = M.bestOne(), menu = p => M.menu({ prices: p }).income, mix = M.bestMenu('mixed', 0), worse = M.bestMenu('mixed', 4), sc = M.bestMenu('scaled', 0);
  const S = M.STIGLER, low = i => 2 * Math.min(S.a[i], S.b[i]), u = o => { const x = M.bundle(o); return { s: f(x.sep.profit * 100), b: f(x.bun.profit * 100) }; }, b0 = u({}), b4 = u({ c: 4 });
  const s = M.seats(), g1 = M.meanPrice(M.seats({ g: 1 })), gain = x => f((x.dyn / x.fixed - 1) * 100, 1), d = M.digit(), w = n => f(M.test({ n }).now.win * 100), drop = M.lost(2.62, 0.1);
  const Phi = z => { let t = 0; const h = z / 1000; for (let i = 0; i < 1000; i++) t += Math.exp(-(((i + 0.5) * h) ** 2) / 2) * h; return 0.5 + t / Math.sqrt(2 * Math.PI); };
  return {
    'ch1.p': f(b.p), 'ch1.n': f(b.n), 'ch1.best': f(b.profit), 'ch1.near': f(M.one(10).profit), 'ch1.s0': f(M.SURVEY[0][1]), 'ch1.s1': f(M.SURVEY[1][1]), 'ch1.s2': f(M.SURVEY[2][1]),
    'ch2.lost': f(drop * 100), 'ch2.m': f((0.1 / drop - 0.1) * 100),
    'ch3.naive': f(menu([10, 24, 60])), 'ch3.best': f(mix[3].income), 'ch3.one': f(mix[1].income), 'ch3.worse': f(worse[3].income),
    'ch3.f1': f(mix[3].income - mix[2].income), 'ch3.f2': f(mix[2].income - mix[1].income), 'ch3.s1': f(sc[1].income), 'ch3.s2': f(sc[2].income), 'ch3.s3': f(sc[3].income), 'ch3.c1': f(M.bestCostly('scaled', [0, 4, 12])[1]), 'ch3.c2': f(M.bestCostly('scaled', [0, 4, 12])[2]),
    'ch5.sep': f(low(0) + low(1)), 'ch5.bun': f(2 * Math.min(S.a[0] + S.a[1], S.b[0] + S.b[1])), 'ch5.s0': b0.s, 'ch5.b0': b0.b, 'ch5.b1': u({ r: -1 }).b, 'ch5.sc': b4.s, 'ch5.bc': b4.b,
    'ch7.dyn': f(s.dyn), 'ch7.fix': f(s.fixed), 'ch7.fp': f(s.fixedPrice), 'ch7.gain': gain(s), 'ch7.g0': f(g1[0][1]), 'ch7.g1': f(Math.max(...g1.map(x => x[1]))), 'ch7.a20': gain(M.seats({ n: 20 })), 'ch7.b20': gain(M.seats({ n: 20, g: 1.5 })),
    'ch8.g': f(Phi(0.13 / Math.SQRT2) * 100), 'ch8.cent': f(d.cent), 'ch8.best': f(d.best, 2), 'ch8.plain': f(d.plain, 2),
    'ch11.w200': f(M.test().now.win * 100), 'ch11.w1000': w(1000), 'ch11.need': f(Math.round(M.test().need / 100) * 100)
  };
};
