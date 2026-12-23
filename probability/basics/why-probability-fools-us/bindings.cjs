// Prose numbers computed from models.js and births.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const B = require('./births.js'), PP = require('./people.cjs'), f = M.fmt, p = (x, d = 1) => f(x * 100, d), E = M.equal(365), D3 = M.equal(1000);
  const tot = B.all.reduce((a, b) => a + b, 0), daily = tot / (15 * 365 + 4), full = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const month = m => { const i = full.slice(0, m - 1).reduce((a, b) => a + b, 0), d = full[m - 1]; return B.all.slice(i, i + d).reduce((a, b) => a + b, 0) / (15 * d) / daily - 1; };
  const either = n => 1 - (1 - M.same(E, n)) * (1 - M.same(D3, n)), H = M.look(M.HAND);
  const who = q => PP[q].map(s => M.look([...s])), share = (q, f) => p(who(q).filter(f).length / PP[q].length, 0), palt = who('coin').reduce((a, x) => a + x.rate, 0) / PP.coin.length;
  return {
    'ch1.ten': p(M.doors(10).swap, 0), 'ch1.twenty': p(M.doors(20).swap, 0),
    'ch6.p22': p(M.same(E, 22)), 'ch6.p23': p(M.same(E, 23)), 'ch6.p30': p(M.same(E, 30)), 'ch6.p57': p(M.same(E, 57)),
    'ch6.mine23': p(M.mine(E, 23)), 'ch6.mine253': p(M.mine(E, 253), 2), 'ch6.mine254': p(M.mine(E, 254), 2), 'ch6.exact': p(M.same(E, 23), 2),
    'ch7.all': p(M.same(B.all, 23), 2), 'ch7.one': p(M.same(B.y2014, 23), 2), 'ch7.one22': p(M.same(B.y2014, 22), 2), 'ch7.sep': p(month(9)), 'ch7.jan': p(-month(1)), 'ch7.xmas': p(1 - B.all[359] / 15 / daily, 0),
    'ch8.day': p(M.atLeast(1e-6, 1e6)), 'ch8.life': p(M.atLeast(1e-6, 80 * 365)), 'ch8.year': f(M.atLeast(1e-6, 365) * 100, 3),
    'ch8.near': p(M.near(14)), 'ch8.either': p(either(20)),
    'ch9.best6': p(M.runAtLeast(50, 6)), 'ch9.best7': p(M.runAtLeast(100, 7)), 'ch9.best5': p(M.runAtLeast(50, 5)), 'ch9.hand': p(1 - M.runAtLeast(50, H.best + 1)), 'ch9.alt': p(H.rate, 0),
    'ch9.p3': share('coin', x => x.best <= 3), 'ch9.p6': share('coin', x => x.best >= 6), 'ch9.r6': share('random', x => x.best >= 6), 'ch9.palt': p(palt, 0),
    'ch10.hhhh': p(M.never('HHHH', 20)), 'ch10.hhht': p(M.never('HHHT', 20)),
  };
};
