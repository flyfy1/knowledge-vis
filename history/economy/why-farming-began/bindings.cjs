// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, g0 = M.graves(0), g1 = M.graves(0.01), V = M.village();
  return {
    'ch7.e0': f(g0.e0), 'ch7.mean': f(g1.mean),
    'ch8.over': f(V.over), 'ch8.even': f(100 * V.even) + '%', 'ch8.r': f(100 * V.r, 2) + '%',
    'ch9.twenty': f(100 * M.wave({ m: 37 * 37, C: 0.02 }).local(1500)) + '%'
  };
};
