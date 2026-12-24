// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
// Bailey et al. 1977: muon lifetime at rest 2.1948 µs, γ = 29.33.
module.exports = M => {
  const f = M.fmt, W = M.worm({ b: 0.8, L: 10, d: 2, v: 1 }), g = 29.33, tau = 2.1948;
  return {
    'ch2.mu0': f(tau, 2),
    'ch2.mu': f(tau * g, 1),
    'ch2.muv': f(M.speedFor(g) * 100, 2),
    'ch2.kon': f(M.station(1111) * 1000, 0),
    'ch2.v10': f(M.speedFor(10) * 100, 1),
    'ch2.v100': f(M.speedFor(100) * 100, 3),
    'ch2.e': M.sci(M.kinetic(70, 100), 1),
    'ch3.crit': f(M.R_CRIT, 2),
    'ch3.vmin': f(100 / Math.SQRT2, 1),
    'ch3.ren': f(M.godel().radius / 1e9, 0),
    'ch3.trip': f(M.cheapestLap().own * M.godel().radius / M.R_CRIT / 1e9, 0),
    'ch4.lag': f(W.lag, 0),
    'ch4.gain': f(W.gain, 0),
    'ch4.out': f(W.firstOut, 0),
    'ch9.two': '85',
    'ch9.three': '49'
  };
};
