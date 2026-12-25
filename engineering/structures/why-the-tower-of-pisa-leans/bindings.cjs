// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, q = M.rest(5.5), p = M.press(327);
  return {
    'a.now': f(5.5 - 1997 / 3600, 1), 'a.turn': f(1997 / 3600, 2),
    'g.tip': f(M.TIP), 'g.lift': f(M.LIFT, 1), 'g.e': f(q.e, 1), 'g.avg': f(M.AVG), 'g.low': f(p.low), 'g.high': f(p.high),
    'k.fs': f(M.hold(M.EGROUND, 1), 2), 'k.more': f(Math.ceil(100 * M.lean(M.EGROUND, 1, 0.1).top) - 100), 'k.sixty': f(M.lean(M.EGROUND, 0.6, 0.1).end / 0.1, 1),
    'r.edge': f(1800 / 3600 * Math.PI / 180 * M.D * 100),
  };
};
