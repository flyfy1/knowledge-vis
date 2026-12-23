// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, p = (x, d) => f(x * 100, d || 0);
  const U = M.ultimatum(), U15 = M.ultimatum({ m: 15, s: 6 }), O = M.opening(), O2 = M.opening({ A: 90, O: 110 }), H = M.hidden(), H1 = M.hidden({ kb: 1, ks: 0 }), H0 = M.hidden({ kb: 0, ks: 0 });
  return {
    'ch3.nash': f(M.nash(30, 0), 0), 'ch3.turns': f(M.turns(30, 0, 0.95), 0), 'ch3.nash60': f(M.nash(60, 0), 0), 'ch3.turns60': f(M.turns(60, 0, 0.95), 0), 'ch3.risk': f(M.nash(30, 0, 0.5), 0),
    'ch4.no': p(1 - U.yes), 'ch4.no20': p(1 - M.accept(20, 25, 12)), 'ch4.best': f(U.best, 0), 'ch4.take': f(U.bestTake, 0), 'ch4.take10': f(U.curve(10), 0), 'ch4.best15': f(U15.best, 0),
    'ch5.mine': f(O.mine.price, 0), 'ch5.theirs': f(O.theirs.price, 0), 'ch5.deal': p(O.mine.deal), 'ch5.ask': f(M.bestAsk().A, 0), 'ch5.deal170': p(M.opening({ A: 170 }).mine.deal), 'ch5.lose': f(O2.mine.price, 0), 'ch5.wait': f(O2.theirs.price, 0),
    'ch6.count': String(M.PACK.length), 'ch6.edge': String(M.PACK.filter(q => q.edge).length), 'ch6.up': String(M.pack([2, 2, 2, 2]).up),
    'ch7.done': f(H.done * 100, 0), 'ch7.cut': f(100 - H.kept * 100, 0), 'ch7.kept': f(H.kept * 100, 0), 'ch7.more': p(H1.buy / H0.buy - 1), 'ch7.done1': f(H1.done * 100, 0)
  };
};
