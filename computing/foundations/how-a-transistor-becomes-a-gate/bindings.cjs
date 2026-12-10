// Numbers in the prose ({=name} in content.*.md), computed from models.js at build time. Language-neutral.
// tests/models.cjs re-derives each of them by an independent route (closed forms, brute force, a second integrator).
module.exports = M => {
  const f = M.fmt, P = M.P;
  const pct = (x, d) => f(x * 100, d || 0) + '%';
  const sci = (x, d) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e); const sup = String(e).replace('-', '⁻').split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c] || c).join(''); return f(m, d == null ? 1 : d) + ' × 10' + sup; };
  const b = {};

  /* ch2 */
  const nUp = M.passTransient({ dev: 'n', task: 'up' }), nDn = M.passTransient({ dev: 'n', task: 'down' }), pDn = M.passTransient({ dev: 'p', task: 'down' });
  b['c2.vdd'] = f(P.VDD, 1); b['c2.vt'] = f(P.VTN, 1); b['c2.T'] = '200';
  b['c2.lim'] = f(nUp.limit, 2); b['c2.n200'] = f(nUp.final, 2); b['c2.t90'] = f(nDn.t90, 0); b['c2.pd'] = f(pDn.final, 2);
  b['c2.ion'] = f(nUp.ion, 0);

  /* ch3 */
  const s2 = M.inverterStats({}), s1 = M.inverterStats({ WP: 1 }), s4 = M.inverterStats({ WP: 4 });
  b['c3.wp'] = f(P.WP, 0); b['c3.vm'] = f(s2.VM, 2); b['c3.vm1'] = f(s1.VM, 2); b['c3.vm4'] = f(s4.VM, 2);
  b['c3.vtsum'] = f(P.VTN + P.VTP, 1);
  b['c3.gain'] = f(s2.gain, 0); b['c3.ipk'] = f(s2.Ipeak, 1);

  /* ch4 */
  const tol = M.tolerableNoise('inv').noise, lo = Math.floor(tol * 100 - 0.5) / 100, hi = Math.ceil(tol * 100 + 0.5) / 100;
  b['c4.nml'] = f(s2.NML, 2); b['c4.tol'] = f(tol, 2); b['c4.wLo'] = f(lo, 2); b['c4.wHi'] = f(hi, 2);
  b['c4.wDie'] = f(M.relay({ mode: 'inv', kind: 'worst', noise: hi, N: 1000 }).firstErr, 0);
  b['c4.lin9'] = f(M.relay({ mode: 'lin', a: 0.9, kind: 'random', noise: 0.05, N: 1000 }).wrong, 0);
  b['c4.lin15'] = f(M.tolerableNoise('lin', 1.5).noise, 2);

  /* ch5: every pull-up × pull-down pair of the bench, PMOS above and NMOS below */
  let good = 0; for (const u of M.NET_KEYS) for (const d of M.NET_KEYS) if (M.describe({ pu: M.NETS[u], pd: M.NETS[d], puType: 'p', pdType: 'n' }).complementary) good++;
  b['c5.good'] = String(good);

  /* ch6: the ring, simulated */
  const r = o => M.ring(Object.assign({ N: 11, F: 1, VDD: 1 }, o));
  const R11 = r({}), R5 = r({ N: 5 }), R21 = r({ N: 21 }), F2 = r({ F: 2 }), F4 = r({ F: 4 }), V08 = r({ VDD: 0.8 }), V06 = r({ VDD: 0.6 }), V12 = r({ VDD: 1.2 });
  const ghz = x => f(x * 1000, 2);
  b['c6.c1'] = f(M.stageCap(1), 1); b['c6.c4'] = f(M.stageCap(4), 1);
  b['c6.cin'] = f(P.CIN, 0); b['c6.cpar'] = f(P.CPAR, 1);
  b['c6.isat'] = f(M.satCurrent(P.VDD, M.kN(1)), 0); b['c6.tp0'] = f(M.tpFirstOrder(1), 0);
  b['c6.tp'] = f(R11.tp, 0); b['c6.f11'] = ghz(R11.f); b['c6.f5'] = ghz(R5.f); b['c6.f21'] = ghz(R21.f);
  b['c6.tpF2'] = f(F2.tp, 0); b['c6.tpF4'] = f(F4.tp, 0); b['c6.f08'] = ghz(V08.f); b['c6.f06'] = ghz(V06.f);

  /* ch7 */
  const ch = M.charge({ kind: 'R', R: 10 });
  b['c7.c'] = f(P.CNODE, 0);
  b['c7.es'] = f(ch.Es, 1); b['c7.st'] = f(ch.stored, 1); b['c7.ht'] = f(ch.heat, 1);
  const p1 = M.dynPower(1e-9, 1, 3e9), p2 = M.dynPower(1e-9, 0.8, 2e9);
  b['c7.exP'] = f(p1, 0); b['c7.exP2'] = f(p2, 2); b['c7.exR'] = pct(p2 / p1);
  b['c7.ring'] = f(R11.Psim * 1000, 0); b['c7.sc'] = pct(R11.Psim / R11.Pcv2f - 1, 1);

  /* ch9: Landauer vs one switching event of the toy ring stage */
  const land = M.landauer(300), esw = R11.Esw * 1e-15;
  b['c9.land'] = sci(land, 1); b['c9.esw'] = f(R11.Esw, 1); b['c9.eswJ'] = sci(esw, 1); b['c9.ratio'] = sci(esw / land, 1);

  /* ch10: the same ring at 0.8 V and 1.2 V */
  b['c10.f08'] = pct(1 - V08.f / R11.f); b['c10.e08'] = pct(1 - V08.Esw / R11.Esw); b['c10.p08'] = pct(1 - V08.Psim / R11.Psim);
  b['c10.f12'] = pct(V12.f / R11.f - 1); b['c10.p12'] = pct(V12.Psim / R11.Psim - 1);
  return b;
};
