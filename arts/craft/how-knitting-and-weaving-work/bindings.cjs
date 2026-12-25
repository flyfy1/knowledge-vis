// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, at = (k, d) => f(100 * M.stretch(k, d, 0.1).e);
  return {
    'ch4.max': f(100 * (M.bias(45, 0).long - 1)), 'ch4.half': f(100 * (1 - M.bias(45, 60).wide)), 'ch4.halfl': f(100 * (M.bias(45, 60).long - 1)),
    'ch6.x': at('stockinette', 'x'), 'ch6.y': at('stockinette', 'y'), 'ch6.rx': at('rib', 'x'), 'ch6.gy': at('garter', 'y'),
    'ch9.n': String(2 ** 8),
  };
};
