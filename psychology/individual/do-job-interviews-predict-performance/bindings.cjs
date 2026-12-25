// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, p = (x, d) => f(x * 100, d || 0), q = o => M.asked(o), h = o => M.hired(o), r = o => M.rooms(o), g = o => M.rounds(o);
  const up = r => p(M.aboveMedian(r, 0.2)), I = { mode: 'indirect' }, R = r(), J = (w, v) => f(M.judge(w, v || 0), 2);
  return {
    'ch1.r2': p(0.42 * 0.42), 'ch1.r2u': p(0.19 * 0.19), 'ch1.pair': p(M.right(0.42)), 'ch1.pairU': p(M.right(0.19)), 'ch1.half': up(0.42), 'ch1.miss': f(100 - 100 * M.aboveMedian(0.42, 0.2), 0),
    'ch2.n': String(10 * Math.round((Math.pow((1.95996 + 0.84162) / Math.atanh(M.hired().seen), 2) + 3) / 10)),
    'ch4.def': f(q().acc, 2), 'ch4.full': f(q({ same: true, scale: true }).acc, 2), 'ch4.ten': f(q({ n: 10 }).acc, 2), 'ch4.cap': f(q().cap, 2), 'ch4.capH': f(q({ h: 0.3 }).cap, 2),
    'ch6.seen': f(h().seen, 2), 'ch6.iseen': f(h(I).seen, 2), 'ch6.ilent': f(h(I).lent, 2), 'ch6.left': p(h().ux), 'ch6.ileft': p(h(I).ux), 'ch6.nleft': p(h({ mode: 'indirect', q: 0.9 }).ux), 'ch6.nseen': f(h({ mode: 'indirect', q: 0.9 }).seen, 2),
    'ch7.p3': f(R.panel(3), 2), 'ch7.a3': f(R.apart(3), 2), 'ch7.cap': f(R.cap, 2), 'ch7.one': f(R.apart(1), 2), 'ch7.need': String(R.need), 'ch7.like': p(R.c / (1 - R.P.t)), 'ch7.worth': f((1 - R.P.t) / R.c, 1),
    'ch8.share': p(g().share), 'ch8.one': f(g({ n: 1 }).ratio, 2), 'ch8.two': f(g().ratio, 2), 'ch8.tight': f(g({ s: 0.1 }).ratio, 2), 'ch8.a': f(g().a[2], 0), 'ch8.b': f(g().b[2], 0),
    'ch9.you': J([5, 3, 8], 0.5), 'ch9.steady': J([5, 3, 8]), 'ch9.equal': J([1, 1, 1]), 'ch9.f100': f(M.fitMean(100), 2), 'ch9.f20': f(M.fitMean(20), 2), 'ch9.f10': f(M.fitMean(10), 2), 'ch9.best': J(M.BEST)
  };
};
