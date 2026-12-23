// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d);
  const K = M.CELLS;
  const D = M.dis();
  const thr = 1 - (D.q.d1 - D.q.d2); // with part 1 whole and part 2 gone, h1 − h2 = 1 − sharing, which must exceed d1 − d2
  const S = M.som(), Sc = M.som({ cut: true }), Sp = M.som({ cut: true, post: 4000 }), S3 = M.som({ use: 3 });
  const weak = R => R.cells.filter(c => c.s < 0.9).length;
  const T = M.spl(), To = M.spl({ other: 0.9 });
  const one = M.bld({ n: 1, dur: 1, amp: 2 }), two = M.bld({ n: 1, dur: 2 }), B3 = M.bld({ gap: 3 });
  let gap = 1; while (M.bld({ gap }).pk.length < 2) gap += 0.05;
  const N = M.noi(), Nb = M.noi({ p: 0.05 / 8064 }), P = M.noi({ spot: 4 }), Pb = M.noi({ spot: 4, p: 0.05 / 8064 });
  const R = M.rev(), Rb = M.rev({ prior: M.RATE.base });
  const on = M.POL.langOn + M.POL.otherOn;
  return {
    'ch1.cxG': f(82), 'ch1.cxN': pc(K.cortex.n / K.total.n), 'ch1.cbG': pc(K.cereb.g / K.total.g), 'ch1.cbN': pc(K.cereb.n / K.total.n),
    'ch3.p1': pc(D.p1), 'ch3.p2': pc(D.p2), 'ch3.thr': pc(thr), 'ch3.half': pc(M.disRange(0.5).lead1),
    'ch5.mid': f(S.share[2]), 'ch5.idx': f(S.share[1]), 'ch5.idxC': f(Sc.share[1]), 'ch5.ringC': f(Sc.share[3]), 'ch5.minC': pc(Math.min(...Sc.cells.map(c => c.s))),
    'ch5.weakC': f(weak(Sc)), 'ch5.weakP': f(weak(Sp)), 'ch5.idx3': f(S3.share[1]),
    'ch7.chance': pc(T.say), 'ch7.other': pc(To.say, 0),
    'ch8.peak': f(M.HPK.at, 0), 'ch8.gap': f(gap, 1), 'ch8.one': f(B3.pk[0] - 1, 1), 'ch8.dTop': pc(one.top / two.top - 1, 1), 'ch8.dT': f(two.pk[0] - one.pk[0], 1),
    'ch8.voxel': f(Math.round(K.cortex.n * 1e9 / K.cortex.g * 0.027 / 1e4) * 1e4), // a 27 mm³ voxel at about 1 g per mL
    'ch8.exp': f(N.expect, 0), 'ch8.any': pc(N.any, 2), 'ch8.exp05': f(M.noi({ p: 0.05 }).expect, 0), 'ch8.anyB': pc(Nb.any, 0),
    'ch8.spot': f(P.spotN), 'ch8.hit': f(P.hit), 'ch8.hitB': f(Pb.hit),
    'ch10.fly': f(Math.round(86e9 / 139255 / 1e4) * 1e4),
    'ch11.hit': pc(M.RATE.hit), 'ch11.fa': pc(M.RATE.fa, 1), 'ch11.post': pc(R.post), 'ch11.bf': f(R.bf, 1), 'ch11.base': pc(M.RATE.base), 'ch11.postB': pc(Rb.post, 1), 'ch11.on': f(on),
  };
};
