// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, D = M.DATA, pc = (x, d) => f(x * 100, d || 0);
  // how much one round of the test wobbles for the made-up reader: 600 rounds with a true cost of 200 ms
  const spread = n => { const c = []; for (let i = 0; i < 600; i++) c.push(M.score(M.madeUp(5000 + 17 * i, n, 200), 1).cost); c.sort((a, b) => a - b); return [c[15], c[584]].map(v => f(Math.round(v / 10) * 10)); };
  const s1 = spread(24), s4 = spread(96);
  const share = D.rubin.rep.map((c, i) => 1 - c / D.rubin.alt[i]), W = D.altmann.raw, od = p => p / (1 - p), far = od(W.b2) * Math.pow(od(W.p1) / od(W.b1), W.t2 / W.t1), L = M.lopsided(D.mark05.mean, D.mark05.sd);
  const P = M.prp({}), J = o => M.juggle(o), A = J({}), B = J({ k: 2, w: 10, slice: 1 }), C = J({ lose: 10 }), S = J({ short: true }), H = M.place({});
  const big = M.pairs(Math.tanh(D.parry.test));
  return {
    'ch1.lo': s1[0], 'ch1.hi': s1[1], 'ch1.lo4': s4[0], 'ch1.hi4': s4[1],
    'ch2.s1': pc(share[0]), 'ch2.s2': pc(share[1]), 'ch2.s3': pc(share[2]), 'ch2.thin': pc(0.6 / 180.6, 1),
    'ch3.wait': f(P.wait), 'ch3.rt2': f(P.rt2), 'ch3.alone': f(P.alone), 'ch3.short': f(M.prp({ b1: 100 }).wait), 'ch3.metres': f(100 / 3.6),
    'ch4.raw': pc(far / (1 + far), 1), 'ch4.x': f(H.times, 1), 'ch4.xLo': f(M.place({ p0: 0.05 }).times, 1), 'ch4.xHi': f(M.place({ p0: 0.005 }).times, 1),
    'ch5.med': f(L.median),
    'ch7.turn': f(A.turn.avg), 'ch7.mix': f(A.mix.avg, 2), 'ch7.b1': f(B.turn.avg), 'ch7.b2': f(B.mix.avg, 1), 'ch7.lastC': f(C.mix.last, 1), 'ch7.lostH': f(C.mix.lost / 60, 1),
    'ch7.sTurn': f(S.turn.done[2], 2), 'ch7.sMix': f(S.mix.done[2], 2), 'ch7.sAvgT': f(S.turn.avg, 2), 'ch7.sAvgM': f(S.mix.avg, 2),
    'ch8.pair': pc(big), 'ch8.r2': pc(Math.tanh(D.parry.test) ** 2, 1)
  };
};
