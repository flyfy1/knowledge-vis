// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const p = (x, d) => M.fmt(x * 100, d || 0), D = M.DATA, F = M.table(D.hs.fit), N = M.table(D.hs.cv);
  const Z = M.fit(), Z40 = M.fit({ p: 40 }), Z300 = M.fit({ n: 300 }), S = M.fit(M.SIZE01), B = M.base(), B8 = M.base({ sens: 0.8, spec: 0.8 }), N16 = M.table(D.hs.at16), S5 = M.fit(Object.assign({}, M.SIZE01, { p: 50 })), press = o => p(M.press(o).all);
  const L = M.panel({ mode: 'both', g: D.lavner.nToS, n: D.lavner.n }), L2 = M.panel({ mode: 'both', g: D.lavner.sToN, n: D.lavner.n }), P = M.panel(), T = M.panel({ mode: 'third' }), W = M.press(), W0 = M.press({ v: 0, q: 0.5 }), E = M.effect(), E7 = M.effect({ d: D.effects.our });
  return {
    'hs.a': p(F.acc), 'hs.b': p(N.acc), 'hs.none': p(N.none), 'hs.pa': p(F.ppv), 'hs.pb': p(N.ppv), 'hs.flag': String(D.hs.cv.tp + D.hs.cv.fp),
    'ch3.r2': p(M.FIT.p / (M.FIT.n - 1)), 'ch3.old': p(Z.old.acc), 'ch3.new': p(Z.fresh.acc), 'ch3.old40': p(Z40.old.acc), 'ch3.new40': p(Z40.fresh.acc), 'ch3.old300': p(Z300.old.acc), 'ch3.sa': p(S.old.acc), 'ch3.sb': p(S.fresh.acc), 'ch3.spa': p(S.old.ppv), 'ch3.spb': p(S.fresh.ppv),
    'ch4.ppv': p(B.ppv), 'ch4.tp': M.fmt(B.tp), 'ch4.fp': M.fmt(B.fp), 'ch4.none': p(B.none), 'ch4.ppv8': p(B8.ppv), 'ch4.ppvN': p(N16.ppv), 'ch3.s5a': p(S5.old.acc), 'ch3.s5b': p(S5.fresh.acc),
    'ch5.new': p(M.fit({ d: 1, n: 300 }).fresh.acc), 'ch5.ppv': p(M.fit({ d: 1, n: 300 }).fresh.ppv), 'ch5.aware': p(M.fit({ d: 1, n: 300, aware: true }).fresh.acc),
    'ch6.lh': p(L.found.hToS), 'ch6.ls': p(L2.found.sToH), 'ch6.ph': p(D.lavner.hitN / D.lavner.lags), 'ch6.ps': p(D.lavner.hitS / D.lavner.lags), 'ch6.miss': p(1 - P.found.hToS), 'ch6.th': p(T.found.hToS), 'ch6.ts': p(T.found.sToH),
    'ch7.a': p(W.onA), 'ch7.b': p(W.onB), 'ch7.all': p(W.all), 'ch7.pure': p(W0.onB), 'ch7.none': press({ v: 0 }), 'ch7.other': press({ side: 'a' }), 'ch7.both': press({ side: 'both' }),
    'ch9.beats': p(E.beats), 'ch9.beats7': p(E7.beats)
  };
};
