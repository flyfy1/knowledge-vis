// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, c = M.cup(), S = T => M.soak({ T, roast: 'medium' }), pct = h => f(M.day({ half: h }).level(23) * 100, 0);
  const RINSE = ['black', 'green'].flatMap(kind => [80, 100].map(T => M.steeps({ kind, T, first: 0.5 }).share[0] * 100));
  return {
    'ch1.drip': f(c.drip, 1),
    'ch1.soak': f(c.soak, 1),
    'ch2.k94': f(S(94).k * 60, 2),
    'ch2.t94': f(S(94).reach() / 60, 0),
    'ch2.t22': f(S(22).reach() / 3600, 0),
    'ch2.t4': f(S(4).reach() / 3600, 0),
    'ch2.e94': f(S(94).end, 0),
    'ch2.e22': f(S(22).end, 0),
    'ch2.e4': f(S(4).end, 0),
    'ch2.m15': f(S(94).at15(1e9), 2),
    'ch3.depth': f(M.DEPTH * 1e6, 0),
    'ch3.k360': f(M.grain({ size: 360 }).k * 60, 1),
    'ch3.k1160': f(M.grain({ size: 1160 }).k * 60, 2),
    'ch3.k1319': f(M.grain({ size: 1319 }).k * 60, 2),
    'ch3.eq': f(M.eqYield, 1),
    'ch6.kx': f(S(94).k / S(22).k, 0),
    'ch8.rinse': f(M.steeps({ kind: 'black', T: 80, first: 0.5 }).share[0] * 100, 0),
    'ch8.rlow': f(Math.min(...RINSE), 0),
    'ch8.rhigh': f(Math.max(...RINSE), 0),
    'ch9.h2': pct(2),
    'ch9.h4': pct(4),
    'ch9.h8': pct(8),
  };
};
