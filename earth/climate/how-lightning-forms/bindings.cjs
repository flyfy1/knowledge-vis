// Prose numbers computed from models.js ({=name} in content.*.md).
module.exports = M => {
  const f = M.fmt, L = M.layers();
  return {
    'ch1.g0': f(M.groundField(L, 0), 1), 'ch1.mid': f(Math.abs(M.axisField(L, 8)), 0),
    'ch5.up': f(M.thunder({ shape: 'up' }).dur, 0), 'ch5.away': f(M.thunder({ shape: 'away' }).dur, 0),
    'ch6.k1': f(M.lag(1), 1),
    'ch7.kwhC': f(9.5e8 / M.KWH, 0), 'ch7.w': f(M.harvest().watts, 0), 'ch7.pv': f(M.PV, 0),
    'ch8.r3': f(M.radius(3), 0), 'ch8.r5': f(M.radius(5), 0), 'ch8.r10': f(M.radius(10), 0), 'ch8.r16': f(M.radius(16), 0)
  };
};
