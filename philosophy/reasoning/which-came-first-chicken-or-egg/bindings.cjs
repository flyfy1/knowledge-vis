// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, r = x => f(M.sig(x, 2), 0), L = M.clock({ egg: 'land' }), S = M.clock({ egg: 'shell' }), P = M.population(), E = M.settle(1, 1), W = M.settle(0.3, 2);
  return {
    'ch2.ratio': r(L.ratio), 'ch2.shell': r(S.ratio),
    'ch2.min': r(M.EGGS.land.lo / M.SPLIT.hi), 'ch2.max': r(M.EGGS.land.hi / M.BONES.lo), 'ch2.metres': r(L.metres),
    'ch4.first': f(P.first, 0), 'ch4.last': f(P.last, 0), 'ch4.span': f(P.span, 0), 'ch4.step': f(P.step, 3), 'ch4.near': f(P.near, 1), 'ch4.times': f(M.sig(P.near / P.step, 1), 0), 'ch4.gone': f(P.gone, 0),
    'ch4.bird': f(P.bird.x, 2), 'ch4.next': f(P.bird.next, 2), 'ch4.zero': f(P.zero, 0), 'ch4.pa': f(P.bird.a, 1), 'ch4.pb': f(P.bird.b, 1),
    'ch8.end': f(E.a * 100, 0), 'ch8.wa': f(W.a * 100, 0), 'ch8.wb': f(W.b * 100, 0), 'ch8.need': f(M.FADE * M.FADE, 2)
  };
};
