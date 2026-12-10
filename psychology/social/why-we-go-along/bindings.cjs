// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d || 0);
  const A = M.aschDist(), Al = M.aschDist(M.ASCH.cond.ally);
  const B2 = k => M.groupRight({ k }).p;
  const by = (n, a) => M.bystander({ n, a });
  const S = M.silence({});
  const P = M.polar({});
  const mil = k => { const v = M.MILGRAM[k] / M.MILGRAM.of * 100; return f(v, Number.isInteger(v) ? 0 : 1); };
  return {
    'ch1.mean': pc(M.ASCH.mean, 1), 'ch1.never': pc(A.never), 'ch1.all': pc(A.all), 'ch1.atl1': pc(A.atLeast1),
    'ch1.allyAtl1': pc(Al.atLeast1),
    'dg.size.one': pc(M.ASCH.cond.one, 1), 'dg.size.two': pc(M.ASCH.cond.two, 1), 'dg.size.three': pc(M.ASCH.cond.three, 1),
    'dg.size.seven': pc(M.ASCH.cond.seven, 1), 'dg.size.ally': pc(M.ASCH.cond.ally, 1),
    'ch2.p7': pc(B2(7)), 'ch2.p1': pc(B2(1)), 'ch2.kflip': f(M.kToFlip({}), 0),
    'ch2.asch2': pc(M.groupRight({ qy: 0.99, qo: 0.99, k: 2 }).p),
    'dg.mil.remote': mil('remote'), 'dg.mil.voice': mil('voice'), 'dg.mil.prox': mil('proximity'), 'dg.mil.touch': mil('touch'),
    'dg.mil.phone': mil('phone'), 'dg.mil.office': mil('office'), 'dg.mil.peers': mil('peers'),
    'ch5.p2': pc(by(2, 1).each), 'ch5.p5': pc(by(5, 1).each), 'ch5.a': f(M.fitA().a, 2), 'ch5.some': pc(by(5, 1).someone),
    'ch5.e5h': pc(by(5, 0.5).each), 'ch5.s5h': pc(by(5, 0.5).someone),
    'ch6.quiet': pc(S.quiet, 1), 'ch6.seen': pc(S.seenQuiet, 1), 'ch6.poll': pc(S.poll), 'ch6.tip': pc(M.tipping({})),
    'ch7.before': f(P.before, 1), 'ch7.known': pc(P.known), 'ch7.after': f(P.after, 1), 'ch7.factor': f(P.factor, 1),
    'dg.min.cons': f(M.MOSCOVICI.consistent, 2), 'dg.min.inc': f(M.MOSCOVICI.inconsistent, 2), 'dg.min.ctl': f(M.MOSCOVICI.control, 2),
  };
};
