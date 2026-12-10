// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d || 0);
  const S = M.devalue(M.CH1.short), L = M.devalue(M.CH1.long);
  const T60o = M.td(60, { omit: true });
  const SC = M.schedules({}), SC2 = M.schedules({ n: 2 });
  const C0 = M.context({}), C30 = M.context({ days: 30 }), C90 = M.context({ days: 90 });
  const F1 = M.friction({ fA: 0.5 }), F3 = M.friction({ H: 3, fA: 0.5 }), F3b = M.friction({ H: 3, fA: 2 });
  return {
    'ch1.wS': f(S.w, 2), 'ch1.rS': pc(S.ratio), 'ch1.wL': f(L.w, 2), 'ch1.rL': pc(L.ratio), 'ch1.half': f(M.halfPoint(), 0),
    'ch2.cross': f(M.tdCross({}), 0), 'ch2.omit': f(T60o.reward, 2),
    'ch3.sigma': f(M.CH3.sigma, 2), 'ch3.by21': pc(M.shareBy(21)), 'ch3.s21': pc(M.medianStrength(21)),
    'ch3.d90': f(M.dayFor(0.9), 0), 'ch3.by100': pc(M.shareBy(100)),
    'ch4.fr': f(SC.fr, 0), 'ch4.vr': f(SC.vr, 0), 'ch4.ratio': f(SC.ratio, 1), 'ch4.fr2': f(SC2.fr, 0), 'ch4.vr2': f(SC2.vr, 0),
    'ch5.old': pc(C0.old), 'ch5.sOld': pc(C0.shareOld), 'ch5.new': pc(C0.now), 'ch5.sNew': pc(C0.shareNow),
    'ch5.d30': pc(C30.now), 'ch5.d90': pc(C90.now),
    'ch5.half1': f(M.daysToMatch(0.5, {}), 0), 'ch5.half9': f(M.daysToMatch(0.5, { g: 0.9 }), 0),
    'ch6.before': pc(F1.before), 'ch6.after': pc(F1.after), 'ch6.drop': pc(F1.drop),
    'ch6.before3': pc(F3.before), 'ch6.after3': pc(F3.after), 'ch6.drop3': pc(F3.drop), 'ch6.back': pc(F3b.after),
  };
};
