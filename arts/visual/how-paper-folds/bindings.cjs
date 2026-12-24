// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, t = 1e-4;
  return {
    'p.s7': f(M.strip(t, 7), 2), 'p.s8': f(M.strip(t, 8), 1), 'p.s12': f(M.strip(t, 12)), 'p.s13': f(M.strip(t, 13)),
    'p.q7': f(100 * M.square(t, 7)),
    'p.last': f(100 * M.turn(t, 7) / M.strip(t, 7)),
    'm.10': f(100 * t * 1024), 'm.20': f(t * Math.pow(2, 20)), 'm.27': f(t * Math.pow(2, 27) / 1000, 1), 'm.41': f(t * Math.pow(2, 41) / 1000), 'm.42': f(t * Math.pow(2, 42) / 1000),
    'c.sq': f(M.ways([90, 90, 90, 90])), 'c.gen': f(M.ways([60, 90, 120, 90])),
    's.4': f(M.stamps(4)), 's.7': f(M.stamps(7)),
    'k.off': f(100 * (M.ratio(M.LAND - 0.5 / 150) / Math.cbrt(2) - 1), 1),
  };
};
