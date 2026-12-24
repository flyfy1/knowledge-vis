// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, big = M.rise({ r: 50 }), small = M.rise({ r: 3 }), F = M.flat(), B = M.BENZ;
  const D = M.drops({ oil: 100, r: 3 }), ballR = Math.cbrt(100 * 3 / (4 * Math.PI));          // cm
  const Y = M.YOLK, cover = Y.g * Y.protein * 0.5 / 0.002;                                    // m² at 2 mg/m², half the protein
  const grain = Math.PI * (50e-9) ** 2 * M.GAMMA * 1e-3 / (1.380649e-23 * 298.15);            // 100 nm grain, contact angle 90°
  return {
    'ch1.bigUm': f(50), 'ch1.bigMin': f(big.time / 60, 0), 'ch1.smallUm': f(3), 'ch1.smallH': f(small.time / 3600, 0),
    'ch1.over': f(M.stokesExcess(100) * 100, 0),
    'ch2.flatG': f(F.dG, 0), 'ch2.flatH': f(F.dH, 0), 'ch2.flatS': f(-F.dS, 0),
    'ch2.min': f(B.Tm - 273.15, 0), 'ch2.cross': f(M.crossOver(), 0), 'ch2.h25': f(M.dissolve(25).dH, 0),
    'ch3.ball': f(4 * Math.PI * ballR ** 2, 0), 'ch3.area': f(D.area, 0), 'ch3.j': f(D.energy, 1), 'ch3.lap': f(D.lap, 0),
    'ch5.prot': f(Y.g * Y.protein, 1), 'ch5.cov': f(Math.round(cover / 10) * 10), 'ch5.oil': f(Math.round(cover / 3 * 3 / 10) * 10), 'ch5.water': f(Y.g * Y.water, 0),
    'ch5.r64': f(M.holds(M.PACK.random, 1), 1), 'ch5.r74': f(M.holds(0.74, 1), 1),
    'ch7.g': f(M.SDS.cmc * M.SDS.M / 1000, 1),
    'ch8.ratio': f(M.rise({ r: 2 }).v / M.rise({ r: 0.75 }).v, 0),
    'ch10.pick': f(Math.round(grain / 1e4) * 1e4),
  };
};
