// Numbers in the prose, computed from models.js at build time ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const b = {}, D = M.DEFAULTS, P = M.pct, F = M.fmt;
  /* ch1 */
  b['ch1.spr'] = P(0.02 / 10, 1); b['ch1.low'] = P(0.01 / 3, 2); b['ch1.high'] = P(0.01 / 100, 2);
  /* ch3 */
  const bk = M.newBook(D.book), w = M.submit(bk, { side: 'B', type: 'M', qty: D.book.walk });
  b['ch3.avg'] = M.px(w.avg, 3); b['ch3.over'] = F((w.avg - 1000) / 100 * D.book.walk, 0); b['ch3.newask'] = M.px(bk.asks[0].price); b['ch3.newspr'] = M.px(bk.asks[0].price - bk.bids[0].price);
  /* ch4 */
  const I = D.impact, a = T => M.almgren({ ...I, T }), bp = x => F(x * 1e4);
  b['ch4.s1'] = P(M.sqrtImpact(0.01, 0.02), 1); b['ch4.s4'] = P(M.sqrtImpact(0.04, 0.02), 1);
  b['ch4.c1'] = bp(a(0.1).cost); b['ch4.c2'] = bp(a(0.2).cost); b['ch4.c5'] = bp(a(0.5).cost);
  b['ch4.r1'] = bp(a(0.1).risk); b['ch4.r5'] = bp(a(0.5).risk);
  /* ch5 */
  const A = M.auction(D.auction.buys, D.auction.sells); b['ch5.p'] = M.px(A.price); b['ch5.v'] = F(A.vol); b['ch5.d'] = F(A.D); b['ch5.s'] = F(A.S); b['ch5.left'] = F(A.D - A.S);
  const tie = M.auction([[1002, 500]], [[998, 500]]); b['ch5.tie'] = M.px(tie.price);
  /* ch6 */
  const half = M.gm({ mu: 0.5, H: 1, L: 0 }); b['ch6.bid'] = F(half.bid, 2); b['ch6.ask'] = F(half.ask, 2);
  const G = D.gm, g = M.gm(G), g2 = M.gm({ ...G, p: g.afterBuy }); b['ch6.a'] = F(g.ask, 2); b['ch6.up'] = P(g.afterBuy); b['ch6.a2'] = F(g2.ask, 2); b['ch6.b2'] = F(g2.bid, 2);
  /* ch10 */
  const c = M.cost(D.cost), big = M.cost({ ...D.cost, amt: 50000 }); b['ch10.t'] = F(c.total, 0); b['ch10.s'] = P(c.share, 2); b['ch10.c'] = F(c.commission, 0); b['ch10.x'] = F(c.tax, 0); b['ch10.u'] = F(c.spread, 0); b['ch10.big'] = P(big.share, 2); b['ch10.min'] = F(D.cost.min / D.cost.comm);
  const hk = M.cost({ ...D.cost, market: 'hk', amt: 50000, min: 0, comm: 0, spread: 0 }); b['ch10.hk'] = P(hk.share, 2);
  return b;
};
