// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pct = (x, d) => f(x * 100, d);
  // ch1: the default chain, the default edit (block 2), and the same edit at difficulty 4
  const C = M.CHAIN, chain3 = M.buildChain(C.data, C.k), chain4 = M.buildChain(C.data, 4);
  const edited = (ch) => ch.map((b, i) => Object.assign({}, b, i === C.edit.i ? { data: C.edit.data } : {}));
  const re3 = M.remineFrom(edited(chain3), C.edit.i, C.k).tries, re4 = M.remineFrom(edited(chain4), C.edit.i, 4).tries;
  // ch3
  const T = M.POW.T, yr = M.blocksPerYear(T);
  const r2 = M.retargetRun({ jump: 2 }), r8 = M.retargetRun({ jump: 8 });
  // ch6
  const att = (s, z) => M.attackTime(M.ratioOf(s), z), cost = (s, z) => M.attackCost(M.ratioOf(s), z);
  // ch7
  const alone = M.runOrder(['U']), sand = M.runOrder(['F', 'U', 'S']), rev = M.runOrder(['F', 'U', 'S'], { tol: 0.02 });
  return {
    'ch1.bits': '256', 'ch1.flip': f(M.bitDiff(M.sha256('A→B 5'), M.sha256('A→B 6')), 0), 'ch1.exp': f(M.triesFor(C.k), 0),
    'ch1.tries': f(chain3.reduce((s, b) => s + b.tries, 0), 0), 'ch1.re': f(re3, 0), 'ch1.re4': f(re4, 0),
    'ch2.n8': f(M.proofLen(8), 0), 'ch2.p4k': f(M.proofLen(4000), 0), 'ch2.b4k': f(M.proofLen(4000) * M.HASH_BYTES, 0),
    'ch2.p1m': f(M.proofLen(1e6), 0), 'ch2.b1m': f(M.proofLen(1e6) * M.HASH_BYTES, 0),
    'ch2.hdr': f(M.HEADER_BYTES, 0), 'ch2.yr': f(yr, 0), 'ch2.mb': f(yr * M.HEADER_BYTES / 1e6, 1),
    'ch3.w10': pct(M.pWithin(600, T), 0), 'ch3.w1': pct(M.pWithin(60, T), 1), 'ch3.h60': pct(M.pGapOver(3600, T), 2),
    'ch3.yr': f(yr, 0), 'ch3.n60': f(yr * M.pGapOver(3600, T), 0),
    'ch3.f600': pct(M.forkRate(10, 600), 1), 'ch3.f60': pct(M.forkRate(10, 60), 0), 'ch3.f12': pct(M.forkRate(10, 12), 0),
    'ch3.m1': f(r2[0].mean / 60, 1), 'ch3.d1': f(r2[0].days, 1), 'ch3.x8a': f(r8[0].mean, 0), 'ch3.x8b': f(r8[1].mean, 0),
    'ch4.p1': pct(M.nakamoto(0.1, 1), 1), 'ch4.p5': pct(M.nakamoto(0.1, 5), 3), 'ch4.p6': pct(M.nakamoto(0.1, 6), 3),
    'ch4.q5': pct(M.nakamoto(0.3, 5), 1), 'ch4.q10': pct(M.nakamoto(0.3, 10), 1),
    'ch4.z10': f(M.zFor(0.1, 0.001), 0), 'ch4.z30': f(M.zFor(0.3, 0.001), 0), 'ch4.z40': f(M.zFor(0.4, 0.001), 0), 'ch4.z45': f(M.zFor(0.45, 0.001), 0),
    'ch4.e5': pct(M.exactRace(0.1, 5), 2), 'ch4.ez10': f(M.zFor(0.1, 0.001, M.exactRace), 0), 'ch4.ez30': f(M.zFor(0.3, 0.001, M.exactRace), 0),
    'ch5.maj7': f(M.majority(7), 0), 'ch5.ov7m': f(M.bft(7, M.majority(7), 1).overlap, 0), 'ch5.q7': f(M.twoThirds(7), 0),
    'ch5.ov7': f(M.bft(7, M.twoThirds(7), 2).overlap, 0), 'ch5.f7': f(M.maxFaulty(7), 0), 'ch5.f100': f(M.maxFaulty(100), 0),
    'ch6.th0': pct(M.selfishThreshold(0), 1), 'ch6.th5': pct(M.selfishThreshold(0.5), 1),
    'ch6.r30': pct(M.selfishRevenue(0.3, 0), 1), 'ch6.r40': pct(M.selfishRevenue(0.4, 0), 1), 'ch6.r30h': pct(M.selfishRevenue(0.3, 0.5), 1),
    'ch6.t6': f(att(0.6, 6) * T / 3600, 1), 'ch6.c6': f(cost(0.6, 6), 1), 'ch6.c60': f(cost(0.6, 60), 1),
    'ch7.q': f(alone.st.uB, 2), 'ch7.ub': f(sand.st.uB, 2), 'ch7.fg': f(sand.fGain, 2), 'ch7.fl': f(-rev.fGain, 2)
  };
};
