// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, p = x => f(x * 100, 0);
  const v = M.vigour(), v1 = M.vigour({ rate: 1 });
  const d = o => M.deadline(o), d1 = d({}), felt = d({ parts: 3 }), weak = d({ parts: 3, real: 0.3, strict: true }), none = d({ parts: 3, real: 0 });
  const m = k => M.middle({ parts: k }), b = M.bestSplit({}), K = M.cards();
  const fast = M.recover({}), deep = M.recover({ drop: -M.PUB.delay.now[1], late: 8 });
  const g = M.goals({}), G = M.bestGoal({}), g22 = M.goals({ goal: 20 });
  return {
    'ch2.t': f(v.t, 1), 'ch2.t1': f(v1.t, 1), 'ch2.dt': f(v.dullTip, 1), 'ch2.tip': f(v.tip, 1),
    'ch3.half': f(d1.half, 0), 'ch3.fin': p(d1.fin), 'ch3.last': p(d1.last), 'ch3.felt': p(felt.fin), 'ch3.feltLast': p(felt.last), 'ch3.none': p(none.fin), 'ch3.weak': p(weak.fin),
    'ch4.one': f(m(1).time), 'ch4.four': f(m(4).time), 'ch4.best': f(b.k), 'ch4.bt': f(b.time), 'ch4.many': f(m(16).time),
    'ch4.plain': f(M.PUB.cards.plain, 1), 'ch4.bonus': f(M.PUB.cards.bonus, 1), 'ch4.seen': p(K.seen), 'ch4.fit': p(K.fitted), 'ch4.hiDays': f(K.highDays),
    'ch6.fast': f(fast.pts[2].m, 2), 'ch6.floor': f(deep.least),
    'ch7.lift': f(g.lift * 100, 1), 'ch7.bestG': f(G.goal, 0), 'ch7.bestL': f(G.lift * 100, 1), 'ch7.bestD': f(G.d, 2), 'ch7.own': p(g.own), 'ch7.drop20': p(g22.drop), 'ch7.lift20': f(g22.lift * 100, 1)
  };
};
