// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, m = M.matrices(), [vw, vc] = M.ranges(m)[0], D = M.DEG, k = v => v * 3.6;
  const dbl = v => Math.LN2 / M.mode(m, v / 3.6).rate, trail = c => M.ranges(M.altered({ spin: 1, c, xH: 0.9 }))[0].map(v => f(k(v), 1));
  // steering that just holds a lean of one degree, from the lean equation of the benchmark bicycle at rest in lean and steer
  const hold = v => -M.G * m.K0[0][0] / (M.G * m.K0[0][1] + (v / 3.6) ** 2 * m.K2[0][1]), g1 = M.gear(), a = M.gear({ slope: 0.06, v: 2.5 }), b = M.gear({ ring: 22, cog: 28, slope: 0.06, v: 2.5 });
  const S = o => M.speedFor(o), kmh = o => f(k(S(o).v), 0), c = S({});
  const kona = (() => { const v = 12.5; return 0.5 * 1.226 * 0.21 * v ** 3 + 82 * M.G * 0.004 * v; })();
  return {
    'ch1.vw': f(k(vw), 0), 'ch1.vc': f(k(vc), 0), 'ch1.mw': f(vw, 1), 'ch1.mc': f(vc, 1), 'ch1.head': f(M.roll({ v: 5, dphi0: 15 * D }).heading / D, 0),
    'ch2.tms': f(k(2.3), 0),
    'ch3.r8': trail(0.08).join('–'), 'ch3.r12': trail(0.12).join('–'),
    'ch4.lean': f(M.leanFor(25 / 3.6, 25) / D, 0), 'ch4.wrong': f(M.turn({ v: 25 / 3.6 }).wrong * 100, 0), 'ch4.steer': f(M.turn({ v: 25 / 3.6 }).wrongSteer / D, 1),
    'ch5.d2': f(dbl(7), 1), 'ch5.d8': f(dbl(29), 0),
    'ch6.s2': f(hold(7), 1), 'ch6.s6': f(hold(22), 1),
    'ch7.ratio': f(g1.ratio, 1), 'ch7.dev': f(g1.dev, 1), 'ch7.low': f(b.dev, 1), 'ch7.hr': f(a.rpm, 0), 'ch7.hf': f(a.pedal, 0), 'ch7.lr': f(b.rpm, 0), 'ch7.lf': f(b.pedal, 0), 'ch7.p': f(a.power, 0),
    'ch8.v100': kmh({}), 'ch8.air': f(c.air, 0), 'ch8.v200': kmh({ P: 200 }), 'ch8.hill': kmh({ slope: 0.05 }), 'ch8.wind': kmh({ wind: 5 }), 'ch8.race': kmh({ who: M.SPORT }), 'ch8.kona0': f(kona, 0), 'ch8.kona': f(kona / M.DRIVE, 0),
    'ch9.over': f(M.TYPICAL.l / M.TYPICAL.H, 2), 'ch9.rear': f(M.rearOnly(), 2), 'ch9.times': f(M.TYPICAL.l / M.TYPICAL.H / M.rearOnly(), 1),
  };
};
