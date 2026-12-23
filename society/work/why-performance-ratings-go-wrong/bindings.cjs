// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, p = (x, d) => f(x * 100, d || 0), D = M.DATA;
  const l = o => M.lenient(o), s = o => M.shares(o), y = o => M.yank(o), q = o => M.quota(o), T = r => M.twoYears(r, 0.1), Z = D.sturman, sup = M.lagged(Z.split, 1), all = M.lagged(Z.all, 1), obj = M.lagged(Z.split, 1, true), W = o => M.year(o);
  const L = l(), S = s(), Y = y(), Q = q(), cs = M.promote({ carry: 1 }).gain, rule = M.promote({ carry: 'cs' }).gain, ph = M.promote({ carry: 0 }).gain;
  const plus = x => (x > 0 ? '+' : '\u2212') + f(Math.abs(x), 1);
  return {
    'ch1.raw': p(L.rawRight), 'ch1.cen': p(L.cenRight), 'ch1.raw12': p(l({ lam: 1.2 }).rawRight), 'ch1.rawT': p(l({ tau: 1 }).rawRight), 'ch1.cenT': p(l({ tau: 1 }).cenRight),
    'ch3.wrong': p(1 - S.right), 'ch3.wrong65': p(1 - s({ p: 0.65 }).right), 'ch3.k2': f(s({ k: 2 }).rel, 2), 'ch3.k3': f(s({ k: 3 }).rel, 2), 'ch3.k5': f(s({ k: 5 }).rel, 2), 'ch3.wrong3': p(1 - s({ k: 3 }).right),
    'ch4.now': f(T(sup).mean, 2), 'ch4.next': f(T(sup).next, 2), 'ch4.lo': p(T(obj).stay), 'ch4.mid': p(T(all).stay), 'ch4.hi': p(T(sup).stay),
    'ch5.w1': p(W({ kind: 'wins', k: 1 }).top5), 'ch5.w12': p(W({ kind: 'wins', k: 12 }).top5), 'ch5.w50': f(W({ kind: 'wins', k: 50 }).top5 * 100, 1), 'ch5.j1': p(W({ kind: 'jackpot', k: 1 }).top5), 'ch5.j12': p(W({ kind: 'jackpot', k: 12 }).top5), 'ch5.thin': p(M.paretoTop(2.5, 0.05)), 'ch5.fat': p(M.paretoTop(1.5, 0.05)),
    'ch6.none': p(Q.none), 'ch6.hit': p(Q.hit), 'ch6.miss': p(1 - Q.hit), 'ch6.perfect': p(q({ r: 0.9999 }).hit), 'ch6.hit45': p(q({ r: 0.45 }).hit), 'ch6.hitT': p(q({ tau: 0.4 }).hit), 'ch6.aboveT': p(q({ tau: 0.4 }).above), 'ch6.n50': p(q({ n: 50, k: 5 }).hit),
    'ch7.one': f(Y.first, 2), 'ch7.five': f(Y.five, 2), 'ch7.last': f(Y.last, 2), 'ch7.share': p(Y.share5), 'ch7.wrong': p(Y.wrong), 'ch7.v2': f(y({ v: 0.2 }).last, 2), 'ch7.f5': f(y({ f: 0.05 }).last, 2), 'ch7.even': String(y({ m: -0.3 }).net.findIndex((v, i) => i && v > 0)),
    'ch8.roth': p(M.above(D.gender.roth)), 'ch8.joshi': p(M.above(D.gender.joshi)), 'ch8.race': p(M.above(D.race)),
    'ch9.csB': plus(cs.best), 'ch9.csW': plus(cs.worst), 'ch9.csB2': plus(rule.best), 'ch9.csW2': plus(rule.worst), 'ch9.phB': plus(ph.best), 'ch9.phW': plus(ph.worst), 'ch9.phR': plus(ph.random), 'ch9.phF': f(ph.fit, 0)
  };
};
