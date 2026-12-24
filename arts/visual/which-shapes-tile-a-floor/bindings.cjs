// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, by = k => M.TYPES.filter(t => M.KIND(t) === k).length, p4 = Math.pow(M.PHI, 4), hat = M.hatCount(3), S = M.shifts(M.hats(3));
  return {
    'c.sets': f(M.SETS.length), 'c.types': f(M.TYPES.length), 'c.alone': f(by('alone')), 'c.mixed': f(by('mixed')), 'c.never': f(by('never')),
    'g.n': f(M.NAMES.length), 'p.phi': f(M.PHI, 3), 'p.close': f(1 - 2 * Math.cos(72 * Math.PI / 180), 2),
    'h.all': f(hat.all), 'h.mir': f(hat.mirror), 'h.share': f(100 / (1 + p4), 1), 'h.win': f(S.all), 'h.best': f(S.list[0].n), 'h.tried': f(S.list.length),
  };
};
