// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, D = M.duel, B = M.BOTS, top = (...x) => M.drop80(...x)[0].points, tft = (...x) => M.drop80(...x).find(r => r.i === 0).points;
  const L0 = M.league(M.ORDER, { e: 0 }), L1 = M.league(M.ORDER, { e: 0.01 }), at = (L, id) => L.findIndex(r => r.id === id) + 1, ex = D(B.extort, B.allc, 20000, 0);
  const s = d => M.shadow(d), G = M.drift().give, F = M.fines({ pun: 0.8 }), N = M.fines({}), F50 = M.fines({ pun: 0.8, T: 50 }), N50 = M.fines({ T: 50 });
  return {
    'ch2.stay': f(s(0.8).stay), 'ch2.cheat': f(s(0.8).cheat), 'ch2.half': f(s(0.5).stay), 'ch2.lowS': f(s(0.2).stay, 2), 'ch2.lowC': f(s(0.2).cheat, 2),
    'ch3.tft': f(M.drop80()[0].points, 1), 'ch3.gra': f(top('GRA'), 1), 'ch3.graT': f(tft('GRA'), 1), 'ch3.dow': f(top('DOW'), 1),
    'ch4.self': f(D(B.tft, B.tft, 200, 0.01).a, 2), 'ch4.long': f(D(B.tft, B.tft, 20000, 0.01).a, 2), 'ch4.gself': f(D(B.gtft, B.gtft, 200, 0.01).a, 2),
    'ch4.r0': f(at(L0, 'tft')), 'ch4.r1': f(at(L1, 'tft')), 'ch4.exA': f(ex.a, 2), 'ch4.exB': f(ex.b, 2), 'ch4.exS': f(D(B.extort, B.extort, 200, 0).a, 2),
    'ch6.all': f(M.earn(20, 60)), 'ch6.none': f(M.earn(0, 0)), 'ch6.ride': f(M.earn(0, 60)), 'ch6.alone': f(M.earn(20, 0)), 'ch6.a': f(G[0], 1), 'ch6.b': f(G[9], 1),
    'ch7.tip': f(M.tip() * 100, 0), 'ch7.w10': f(F.total, 0), 'ch7.n10': f(N.total, 0), 'ch7.w50': f(F50.total, 0), 'ch7.n50': f(N50.total, 0),
    'ch7.back': f(M.payback({ pun: 0.8 })), 'ch7.backF': f(M.payback({ pun: 0.8, beta: 2 * M.PUN.beta })), 'ch7.backS': f(M.payback({ pun: 0.8, beta: M.PUN.beta / 2 })),
    'ch8.need': f(M.commons().need * 100, 0),
  };
};
