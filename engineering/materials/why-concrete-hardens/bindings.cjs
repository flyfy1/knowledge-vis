// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = x => f(100 * x), s = w => M.paste(w, 1).S, h28 = wet => { const r = M.hydrate(23, wet); return r.S[M.at(r, 28)] / M.REF28; };
  const L = M.ledger(0.9, 'coal', 0), two = M.beam(20, 'two12');
  return {
    'ch3.h28': f(M.HYD.H * M.degree(28 * 24)), 'ch3.h3': f(M.HYD.H * M.degree(72)), 'ch3.rise3': f(M.rise(3)),
    'ch4.s40': pc(s(0.4)), 'ch4.s50': pc(s(0.5)), 'ch4.s60': pc(s(0.6)), 'ch4.drop': pc(1 - s(0.6) / s(0.5)),
    'ch5.a28': pc(h28(0)), 'ch5.c28': pc(h28(3)), 'ch5.w28': pc(h28(7)),
    'ch6.p12': f(M.loadFor(two.Mu) / M.FIRST, 1),
    'ch8.d25': f(M.depth(M.CARB.dry.k, 25)), 'ch8.d100': f(M.depth(M.CARB.dry.k, 100)),
    'ch10.stone': f(L.stone), 'ch10.fire': f(L.fire), 'ch10.fcut': pc(L.fire / L.all)
  };
};
