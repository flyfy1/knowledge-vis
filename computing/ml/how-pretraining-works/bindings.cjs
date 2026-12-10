// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d || 0);
  const R = M.worldRun(), last = R.rows[R.rows.length - 1], at = T => R.rows.find(r => r.T === T), o = (row, k) => row.order[k - 1];
  const F = M.floorBits();
  const early = at(800), mid = at(6400), first = R.rows[0];
  const cross = R.rows.find(r => o(r, 5).bits < o(r, 3).bits);
  const probe = M.probeBits(M.worldModel(M.WORLD.train), 5);
  const nC = M.nqmRun({ kind: 'const' }), nCos = M.nqmRun({ kind: 'cos' }), nW = M.nqmRun({ kind: 'wsd' });
  const S0 = M.bestSplit(M.SCALE.C, 0), SI = M.bestSplit(M.SCALE.C, M.SCALE.I), SU = M.chinUnderServing(M.SCALE.C, M.SCALE.I);
  const cap = n => M.memTrain({ s: 0, avg: 20, n });
  const m0 = M.memTrain({}), m32 = M.memTrain({ d: 32 }), m128 = M.memTrain({ d: 128 });
  const ft = M.addKnowledge({ how: 'ft' }), ft12 = M.addKnowledge({ how: 'ft', passes: 12 }), mx = M.addKnowledge({ how: 'mix' });
  return {
    // ch2, ch3: the toy world
    'w.V': f(M.V), 'w.raw': f(M.RAW_BITS), 'w.floor': f(F.rate, 2), 'w.T': f(M.WORLD.train), 'w.held': f(M.WORLD.held),
    'w.o1': f(o(last, 1).bits, 2), 'w.o3': f(o(last, 3).bits, 2), 'w.o5': f(o(last, 5).bits, 2),
    'w.o3s': f(o(first, 3).bits, 2), 'w.o5s': f(o(first, 5).bits, 2), 'w.T0': f(first.T), 'w.cross': f(cross.T),
    'w.ratio': f(M.RAW_BITS / o(last, 5).bits, 1), 'w.kb0': f(10000 * M.RAW_BITS / 8 / 1000, 1), 'w.kb5': f(10000 * o(last, 5).bits / 8 / 1000, 1),
    'w.f1': f(o(last, 1).fact, 1), 'w.f3': f(o(last, 3).fact, 2), 'w.fc3': f(o(last, 3).factC, 1), 'w.fc5': f(o(last, 5).factC, 2),
    'w.s3': f(o(last, 3).sum, 1), 'w.s5': f(o(last, 5).sum, 2),
    'w.city': f(probe[4], 1), 'w.cityTop': f(probe[0], 1),
    // ch7: the long tail in the same run
    'w.Te': f(early.T), 'w.hiE': f(o(early, 5).factHi, 2), 'w.loE': f(o(early, 5).factLo, 1),
    'w.Tm': f(mid.T), 'w.hiM': f(o(mid, 5).factHi, 2), 'w.loM': f(o(mid, 5).factLo, 2),
    // ch4: noisy quadratic
    'q.const': f(nC.final, 3), 'q.cos': f(nCos.final, 3), 'q.wsd': f(nW.final, 3),
    'q.gain': f(nC.final / nCos.final, 0), 'q.max': f(M.nqmMaxStable(), 0), 'q.floor8': f(M.nqmFloor(1, 8), 3), 'q.floor64': f(M.nqmFloor(1, 64), 3),
    'q.T': f(M.NQM.T), 'q.K': f(M.NQM.K),
    'p.bytes': f(M.ZERO.bytes), 'p.tb': f(M.ZERO.bytes * M.ZERO.N / 1e12, 1), 'p.gpus': f(M.zeroCards()),
    // ch5: scaling with serving
    's.N0': f(S0.N / 1e9, 0), 's.D0': f(S0.D / 1e12, 1), 's.r0': f(S0.r, 0), 's.NI': f(SI.N / 1e9, 0), 's.DI': f(SI.D / 1e12, 1), 's.rI': f(SI.r, 0),
    's.I': f(M.SCALE.I / 1e12, 0), 's.dL': f(SU.L - SI.L, 3), 's.llama': f(M.LLAMA3.D / M.LLAMA3.N, 0),
    // ch6, ch7: the key–value memory
    'm.K': f(M.MEM.K), 'm.chance': pc(1 / M.MEM.K), 'm.n': f(M.MEM.n),
    'm.c64': pc(cap(64).acc), 'm.c128': pc(cap(128).acc), 'm.c256': pc(cap(256).acc),
    'm.top': pc(m0.top), 'm.bot': pc(m0.bottom), 'm.once': pc(m0.once),
    'm.bot32': pc(m32.bottom), 'm.bot128': pc(m128.bottom), 'm.top32': pc(m32.top),
    // ch9: adding facts
    'a.n': f(M.ADD.n), 'a.m': f(M.ADD.m), 'a.p': f(M.ADD.passes),
    'a.old0': pc(ft.before), 'a.ft': pc(ft.after), 'a.ft12': pc(ft12.after), 'a.mx': pc(mx.after), 'a.new': pc(ft.newAfter),
  };
};
