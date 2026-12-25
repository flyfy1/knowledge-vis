// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt;
  return {
    'g.corner': f(M.CORNER, 1), 'g.flats': f(M.FLATS, 1), 'g.arc': f(M.ARC, 1), 'g.br': f(M.BRACCIO, 2),
    'g.z30': f(30 * M.BRACCIO, 1), 'g.lean30': f(M.lean(30 * M.BRACCIO)), 'g.grip': f(M.grip(0.6)), 'g.slip': f(M.heightOf(M.grip(0.6))), 'g.top': f(M.lean(32)),
    'h.turn': f(M.TURN, 1),
  };
};
