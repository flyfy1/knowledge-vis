// Prose numbers computed from models.js and data.js ({=name} in content.*.md). Language-neutral.
const D = require('./data.js');
module.exports = M => {
  const f = M.fmt, share = (k, i) => f(100 * D.ACT[k][i] / D.ACT[k][0], 0);
  const five = D.RR.slice(0, 300), a = M.hrv(five, 0, false), b = M.hrv(five, 1, false), c = M.hrv(five, 1, true);
  const e = M.energy(), q = M.cuffless(), P = M.PRE, ppv = p => f(100 * M.bayes(p.prev, p.se, p.sp).ppv, 0);
  const [lo, hi] = M.exact(2, 292), at = fp => f(100 * M.bayes(P.af60.prev, P.af60.se, 1 - fp).ppv, 0);
  return {
    'ch3.sit': share('sit', 1), 'ch3.stairs': share('stairs', 1), 'ch3.lock': share('stairs', 2), 'ch3.lockOne': share('stairs', 4), 'ch3.stairsSub': share('stairs', 3),
    'ch3.walk': share('walk', 1), 'ch3.walkSub': share('walk', 3),
    'ch4.h': f(a.hrShown, 1), 'ch4.h1': f(b.hrShown, 1), 'ch4.t': f(a.truth, 0), 'ch4.s1': f(b.shown, 0), 'ch4.f1': f(c.shown, 0),
    'ch4.j46': f(M.jitter(46, 10), 0), 'ch4.j20': f(M.jitter(20, 10), 0),
    'ch6.w': f(e.watch, 0), 'ch6.lo': f(e.lo, 0), 'ch6.hi': f(e.hi, 0), 'ch6.e': f(e.med, 0),
    'ch8.t': f(q.tru, 0), 'ch8.s': f(q.est, 0), 'ch8.sd0': f(M.cuffless({ k: 0, err: 2 }).sd, 1),
    'ch8.cuffLo': f(M.cuffNoise(1), 0), 'ch8.cuffHi': f(M.cuffNoise(3), 0),
    'ch9.n30': f(100 * M.bayes(P.bp30.prev, P.bp30.se, P.bp30.sp).missedIf, 0), 'ch9.n60': f(100 * M.bayes(P.bp60.prev, P.bp60.se, P.bp60.sp).missedIf, 0),
    'ch9.b30': ppv(P.bp30), 'ch9.b60': ppv(P.bp60), 'ch9.a60': ppv(P.af60), 'ch9.a65': ppv(P.af65), 'ch9.lo': at(hi), 'ch9.hi': at(lo),
    'ch9.r6': f(100 * M.repeat(P.bp.sp, 6), 0),
    'ch11.one': f(M.band(1, 6, 3), 1), 'ch11.week': f(M.band(7, 6, 3), 1), 'ch11.month': f(M.band(30, 6, 3), 1)
  };
};
