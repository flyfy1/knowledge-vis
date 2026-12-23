// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, odds = p => p / (1 - p), back = o => o / (1 + o), two = x => f(Number(x.toPrecision(2)));
  const v = o => f(M.virality(M.shape({ n: 100, ...o }).parent).v, 1), uneven = M.tail(0.23, 0.01, 101), alt = M.tail(0.23, 0.0016, 1001), a = M.foresee({}), k = M.foresee({ k: 0.1 }), p = x => f(x * 100);
  return {
    'ch2.m8': f(M.mean(0.8)), 'ch2.m9': f(M.mean(0.9)), 'ch2.m95': f(M.mean(0.95)), 'ch2.back': f(M.fromMean(M.TWITTER.mean), 2), 'ch2.back2': f(M.fromMean(1.14), 2),
    'ch3.c23': two(1 / uneven[100]), 'ch3.none': p(1 - uneven[2]), 'ch3.one': p(M.nearRoot(0.23)), 'ch3.alt': two(1 / alt[100]), 'ch3.altk': two(1 / alt[1000]), 'ch3.altnone': p(1 - alt[2]), 'ch3.d11': p(M.dies(1.1, M.ALIKE)),
    'ch4.v80': v({ b: 0.8, c: 2 }), 'ch4.v0': v({ b: 0, c: 2 }),
    'ch5.win': p(M.songs({}).win), 'ch6.p': p(back(odds(0.2) * 1.34)),
    'ch9.acc': p(a.account), 'ch9.con': p(a.content), 'ch9.both': p(a.both), 'ch9.bothk': p(k.both),
    'ch11.any': p(M.recipe({}).any), 'ch11.three': f(M.recipe({ h: 3 }).expect, 1)
  };
};
