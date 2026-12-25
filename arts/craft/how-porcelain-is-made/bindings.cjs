// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, comma = x => String(Math.round(x)).replace(/(\d)(\d{3})$/, '$1,$2'), hard = M.WARE.hard;
  return {
    'ch4.w': f(100 * M.WATER, 1),
    'ch6.q20': f(M.shrink(20, 20).lost), 'ch6.q30': f(M.shrink(30, 30).lost), 'ch6.eq': f(M.shrink(hard[0], hard[0]).lost), 'ch6.hard': f(M.shrink(...hard).lost),
    'ch7.a2': f(M.light('a', 2), 1), 'ch7.c2': f(M.light('c', 2), 1),
    'ch8.mm': f(M.GLAZE.dT * 1e-6 * 1000, 1),
    'ch9.c': comma(Math.round(M.airTemp(M.border.copper1) / 10) * 10),
  };
};
