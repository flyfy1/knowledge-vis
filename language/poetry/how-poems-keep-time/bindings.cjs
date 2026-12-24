// Prose numbers computed from models.js and data.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const D = require('./data.js'), f = M.fmt, H = M.HAND, T = M.TANG, S = M.PROSE, pct = (a, b, d) => f(100 * a / b, d);
  const L = M.LINES.find(x => x.id === 'summer'), R = M.readings(L), all = D.poems.flatMap(p => p.lines.flat()), ent = all.filter(x => x[3] === 'R');
  const a = T.a.base + T.a.special + T.a.zzz, one = Math.round(1 / M.chance('zh', 'usual', 0.5, 8) / 1e6);
  return {
    'r.summer': f(R.length), 'r.summerU': f(R.filter(M.usual).length),
    'h.n': f(H.lines), 'h.strict': f(H.strict), 'h.strictP': pct(H.strict, H.lines), 'h.turned': f(H.turned), 'h.turnedP': pct(H.turned, H.lines),
    'h.polyP': pct(H.poly[0], H.poly[1]), 'h.monoP': pct(H.mono[0], H.mono[1]),
    'c.combo8': f(Math.pow(4, 8)),
    't.all': f(T.all), 't.poems': f(T.poems), 't.lone': f(T.B.ZPZZP), 't.loneP': pct(T.B.ZPZZP, T.B.ZPZZP + T.B.PPZZP, 1), 't.resP': pct(T.B.ZPPZP, T.B.ZPPZP + T.B.PPPZP),
    't.specP': pct(T.a.special, a), 't.tail3P': pct(T.b.tail3, T.b.tail2 + T.b.tail3, 1),
    'p.r': f(ent.length), 'p.rl': f(ent.filter(M.LEVELNOW).length),
    'e.aliceU': pct(S.alice.usual, S.alice.n, 1), 'e.aliceS': pct(S.alice.strict, S.alice.n, 1), 'e.sonU': pct(S.sonnets.usual, S.sonnets.n), 'e.cryU': pct(S.cry.usual, S.cry.n),
    'e.modelU': f(100 * M.chance('en', 'usual', 0.4, 1), 1), 'e.modelS': f(100 * M.chance('en', 'strict', 0.4, 1), 2),
    'e.poem8m': f(one),
  };
};
