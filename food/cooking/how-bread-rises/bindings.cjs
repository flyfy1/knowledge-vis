// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, loaf = M.rise({ yeast: 1, T: 26, hyd: 65 }), S = M.spring();
  const pup = M.bake({ D: 7.5, Toven: 215, T0: 30, minutes: 20 }), beW = 161.1 / M.RISE.dough;           // Belgian dough: 100 g flour, 57 water, 2 sugar, 1.5 salt, 0.6 yeast
  const be = M.spring({ gas: (400 - M.solubML(30) * 0.057) / beW, V0: beW, water: 57 });
  const L = M.bake({ D: 10, Toven: 220, minutes: 40 }), B = M.bake({ mode: 'steam', shape: 2, sv: 2, D: 6, minutes: 20 });
  return {
    'ch3.salt': f(M.dough({ flour: 500, water: 300, starter: 100, salt: 10, yeast: 0 }).salt, 1),
    'ch4.gas': f(loaf.gas(loaf.t) * 5 / 1000, 1),
    'ch4.sugar': f(loaf.sugarT * 5, 1),
    'ch5.purlis': f(M.rise({ yeast: 1.2, T: 25, hyd: 54.1, salt: 1.6 }).mult(90), 1),
    'ch5.lo': f(M.rise({ yeast: 1, T: 30, hyd: 65 }).t, 0),
    'ch5.hi': f(loaf.t, 0),
    'ch6.ty24': f(M.sour({ T: 24 }).ty, 1),
    'ch6.ty32': f(M.sour({ T: 32 }).ty, 1),
    'ch7.heat': f((S.g.heat - 1) * 100, 0),
    'ch7.all': f(S.g.all, 1),
    'ch7.rise': f(S.rise * 100, 0),
    'ch7.be': f(be.rise * 100, 0),
    'ch7.hs': f(S.share.heat * 100, 0),
    'ch7.vs': f(S.share.vap * 100, 0),
    'ch9.loaf': f(L.reach(96), 0),
    'ch9.bun': f(B.reach(92), 0),
    'ch9.bun9': f(B.at('core', 9), 0),
    'ch9.pup10': f(pup.at('core', 10), 0),
    'ch9.pup13': f(pup.at('core', 13), 0),
    'ch9.loss': f(L.at('loss', 30) * 100, 0),
  };
};
