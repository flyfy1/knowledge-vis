// Numbers in the prose ({=name} in content.*.md), computed from models.js at build time. Language-neutral.
// tests/models.cjs re-derives each of them by an independent route.
module.exports = M => {
  const f = M.fmt, b = {}, P = M.PRESETS, K = M.KMAPS, g = (n, on, dc) => String(M.cost(M.minimise(n, on, dc)).gates), s = (n, on) => String(M.cost(M.sop(n, on)).gates);
  const sup = e => String(e).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
  /* ch2 */
  b['c2.f3'] = f(Math.pow(2, 8)); b['c2.f4'] = f(Math.pow(2, 16));
  b['c2.majS'] = s(3, P.maj.on); b['c2.majM'] = g(3, P.maj.on); b['c2.xor'] = g(3, P.xor.on);
  b['c2.rows'] = f(Math.pow(2, 64) / 1e19, 1) + ' × 10' + sup(19);
  /* ch3 */
  const best = M.minimise(4, K.trap.on), big = M.primes(4, K.trap.on).find(t => M.pop(t.m) === 2), c = M.census3();
  b['c3.trap'] = String(M.cost(best).gates); b['c3.trapBig'] = String(M.cost(best.concat(big)).gates);
  b['c3.five'] = g(4, K.five.on, K.five.dc); b['c3.fiveNo'] = g(4, K.five.on);
  b['c3.avgS'] = f(c.sop, 1); b['c3.avgM'] = f(c.min, 1); b['c3.same'] = String(c.same); b['c3.worst'] = String(c.worst);
  /* ch4 */
  b['c4.lut6'] = String(1 << 6); b['c4.tab'] = f((1 << 17) * 9); b['c4.add'] = String(M.adder(8, 'ripple').gates);
  /* ch5 */
  for (const n of [8, 32, 64]) { b['c5.r' + n] = String(M.adder(n, 'ripple').depth); b['c5.f' + n] = String(M.adder(n, 'fast').depth); }
  b['c5.gr64'] = f(M.adder(64, 'ripple').gates); b['c5.gf64'] = f(M.adder(64, 'fast').gates);
  /* ch6 */
  const m = M.arrayMultiplier(8); b['c6.a'] = '13'; b['c6.b'] = '11'; b['c6.p'] = String(M.shiftAdd(13, 11).product);
  b['c6.mg'] = f(m.gates); b['c6.md'] = String(m.depth);
  /* ch7 */
  const r = M.aluNet('ripple'), q = M.aluNet('fast');
  b['c7.gr'] = String(r.gates); b['c7.dr'] = String(r.depth); b['c7.gf'] = String(q.gates); b['c7.df'] = String(q.depth);
  b['c7.add'] = String(r.part.flip + r.part.add); b['c7.mux'] = String(r.part.mux);
  b['c7.trap'] = f(M.signedTrap()); b['c7.all'] = f(8 * 65536); b['c7.bias'] = String(M.biasedCompareErrors());
  b['c7.nand'] = String(r.N.nands()); b['c7.addNand'] = String(M.adder(8, 'ripple').N.nands());
  b['c7.stc'] = '281'; // the live essay's ALU; tests/models.cjs counts it in that essay's own models.js
  /* ch8, ch10 */
  b['c8.w32'] = String(M.wallaceLevels(32)); b['c10.rule'] = M.exprText(3, M.minimise(3, P.rule.on));
  return b;
};
