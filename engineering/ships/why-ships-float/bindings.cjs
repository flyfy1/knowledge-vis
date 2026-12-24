// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, b = r => M.load('box', 10000, r).T, F = M.FERRY, V = F.L * F.B * F.T, W = M.WILD;
  const S = M.titanic('built'); let two = Infinity; for (let i = 0; i < 15; i++) { const w = M.along(S, M.TIT.names.map((_, j) => j === i || j === i + 1)); for (let j = 0; j < 15; j++) two = Math.min(two, S.top[j] - w.at(S.ends[j])); }
  return {
    'ch1.edge': f(M.LUMP.edge * 100),
    'ch1.push': f(M.LUMP.push * 1000),
    'ch1.plate': f(M.LUMP.plate * 1000),
    'ch1.T': f(M.LUMP.T * 100),
    'ch2.sea': f(b(M.SEA), 2),
    'ch2.river': f(b(M.RIVER), 2),
    'ch2.diff': f((b(M.RIVER) - b(M.SEA)) * 100),
    'ch2.wedge': f(M.load('wedge', 0, M.SEA).max / M.load('box', 0, M.SEA).max * 100, 1),
    'ch3.km': f(M.kmBox(20, 6), 1),
    'ch4.loll': f(M.rest(M.hull(20, 9), 90)),
    'ch4.gm20': f(M.gm(M.hull(20, 7)), 1),
    'ch4.gm26': f(M.gm(M.hull(26, 7)), 1),
    'ch5.t1': f(M.period(30, 1)),
    'ch5.t4': f(M.period(30, 4)),
    'ch6.f1': f(M.fsc(F.L, F.B, 1, 1, V), 1),
    'ch6.f3': f(3 * M.fsc(F.L, F.B / 3, 1, 1, V), 1),
    'ch6.gm': f(M.gm(M.ferry(0, 1)), 1),
    'ch6.rain': f(M.LCU.w),
    'ch6.lcu1': f(M.LCU.GM1),
    'ch8.area': f(W.A, 1),
    'ch8.rate': f(W.perHour),
    'ch8.pumps': f(5 * 250 + 3 * 150),
    'ch8.tons': f(Math.round(M.titanicRun(5, 'built').tons / 100) * 100),
    'ch8.two': f(two, 1),
    'ch8.m4': f(M.titanicRun(4, 'built').marg, 1),
    'ch8.m5': f(-M.titanicRun(5, 'built').marg, 1),
  };
};
