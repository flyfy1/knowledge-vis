// Numbers in the prose, computed from models.js at build time ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const b = {}, D = M.DEFAULTS, P = M.pct, S = M.spct, H = D.house;
  /* ch1 */
  b['ch1.w2'] = P(1 / 2); b['ch1.w10'] = P(1 / 10); b['ch1.w400'] = P(1 / 400, 2);
  /* ch2 */
  b['ch2.up'] = S(M.house(H).ret); b['ch2.flat'] = S(M.house({ ...H, chg: 0 }).ret); b['ch2.down'] = S(M.house({ ...H, chg: -0.1 }).ret); b['ch2.be'] = P(M.house(H).breakEven);
  /* ch3 */
  const p25 = M.callPrice(16000, 0.5, 0.25), p40 = M.callPrice(16000, 0.5, 0.4);
  b['ch3.p25'] = M.fmt(p25); b['ch3.d25'] = P(1 - p25 / 16000); b['ch3.e25'] = M.fmt(p25 - 8000); b['ch3.p40'] = M.fmt(p40); b['ch3.d40'] = P(1 - p40 / 16000);
  b['ch3.sp'] = M.fmt(M.shortCallPrice(100, 0.5, 0.3), 1); b['ch3.short'] = M.fmt(0.4 * 12000 - 4000); b['ch3.fsell'] = M.fmt(6000 / 0.4); b['ch3.cnloan'] = M.fmt(100 / 0.8); b['ch3.cn25'] = P(1 / (1 - 0.25));
  /* ch4 */
  const T = D.touch, K = M.callPrice(1, T.own, T.m), th = M.touchProb(K, T.sig, 1), K30 = M.callPrice(1, 0.3, T.m);
  b['ch4.touch'] = P(th.touch); b['ch4.below'] = P(th.below); b['ch4.gap30'] = P(1 - K30, 1); b['ch4.touch30'] = P(M.touchProb(K30, T.sig, 1).touch);
  /* ch5 */
  const c = M.crowd(D.crowd), c8 = M.crowd({ ...D.crowd, shock: 0.08 });
  b['ch5.fall'] = P(c.fall, 1); b['ch5.extra'] = M.fmt(c.extra * 100, 1); b['ch5.sold'] = P(c.sold, 1); b['ch5.first'] = P(1 - c.first, 1); b['ch5.s8'] = P(0.08); b['ch5.f8'] = P(c8.fall, 1);
  /* ch6 */
  const R = D.reset, z = L => M.reset(M.route(R), L), up = M.reset(M.route({ ...R, route: 'up' }), 2);
  b['ch6.buy'] = M.fmt(2 * 1 * 0.1 * 100); b['ch6.zig'] = P(1 + z(2).fundRet, 1); b['ch6.zig3'] = P(1 + z(3).fundRet, 1);
  b['ch6.upi'] = P(up.index, 1); b['ch6.upf'] = P(up.fundRet, 1); b['ch6.upt'] = P(up.times, 1); b['ch6.upv'] = P(Math.sqrt(up.v), 1);
  /* ch7 */
  const G = D.grow, G0 = { ...G, J: 0, spread: 0 };
  [1, 2, 3].forEach(L => { b['ch7.n' + L] = P(M.growth(L, G0), 2); b['ch7.g' + L] = P(M.growth(L, G), 2); });
  /* ch8 */
  const O = M.OPTION, o = M.call(O.S, O.K, O.sig, O.r, O.T); b['ch8.opt'] = M.fmt(o.price, 1); b['ch8.el'] = P(o.elastic / 100, 1);
  /* ch9 */
  const h = M.HIST; b['ch9.l28'] = P(1 / h.ltcm.lev97, 1); b['ch9.l0'] = M.fmt(h.ltcm.assets / h.ltcm.cap0); b['ch9.l8'] = M.fmt(h.ltcm.assets / h.ltcm.capAug);
  b['ch9.a1'] = M.fmt(h.arch.peakX / h.arch.peakV, 1); b['ch9.a2'] = M.fmt(h.arch.callX / h.arch.callHi); b['ch9.a3'] = M.fmt(h.arch.callX / h.arch.callLo);
  return b;
};
