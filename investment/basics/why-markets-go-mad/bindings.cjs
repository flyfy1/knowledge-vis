// Prose numbers computed from models.js at build time ({=name} in content.*.md).
// Language-neutral; tests/models.cjs pins every value.
module.exports = M => {
  const b = {};
  const f = (x, d) => M.fmt(x, d, 'en');

  /* ch1 rational bubble (same setting as what-a-stock-is-worth #ch10) */
  const rb = M.rationalBubble({ r: 8, p: 10 });
  b['ch1.grow'] = f(rb.grow, 0); b['ch1.life'] = f(rb.life, 0); b['ch1.surv10'] = f(rb.surv10, 1); b['ch1.size10'] = f(rb.size10, 1);

  /* ch2 Harrison–Kreps */
  const h = M.harrisonKreps({}), hh = M.harrisonKreps({ delta: 0.5 });
  b['ch2.a0'] = f(h.pa[0], 2); b['ch2.a1'] = f(h.pa[1], 2); b['ch2.b0'] = f(h.pb[0], 2); b['ch2.b1'] = f(h.pb[1], 2);
  b['ch2.p0'] = f(h.p[0], 2); b['ch2.p1'] = f(h.p[1], 2); b['ch2.prem0'] = f(h.premiumPct[0], 1); b['ch2.prem1'] = f(h.premiumPct[1], 1);
  b['ch2.half0'] = f(hh.premiumPct[0], 1);

  /* ch3 limits to arbitrage */
  const a = M.arbRuin({});
  b['ch3.d'] = f(a.dstar, 0); b['ch3.out'] = f(a.pOut, 0); b['ch3.gain'] = f(a.gainIfWin, 0);
  b['ch3.outA0'] = f(M.arbRuin({ a: 0 }).pOut, 1); b['ch3.outL2'] = f(M.arbRuin({ L: 2 }).pOut, 1); b['ch3.outL10'] = f(M.arbRuin({ L: 10 }).pOut, 1);
  b['ch3.out1'] = f(M.arbRuin({ L: 1, a: 0 }).pOut, 1);
  b['ch3.outLam'] = f(M.arbRuin({ lam: 0.5 }).pOut, 1); b['ch3.outLamL2'] = f(M.arbRuin({ lam: 0.5, L: 2 }).pOut, 1);

  /* ch4 squeeze */
  const s = M.squeeze({}), s60 = M.squeeze({ S: 60 });
  b['ch4.g'] = f(s.g, 1); b['ch4.R'] = f(s.R, 0); b['ch4.amp'] = f(s.amp, 1); b['ch4.g60'] = f(s60.g, 1); b['ch4.R60'] = f(s60.R, 0);

  /* ch5 cascades */
  b['ch5.w70'] = f(M.cascadeExact(70).wrong, 1); b['ch5.w60'] = f(M.cascadeExact(60).wrong, 1); b['ch5.w55'] = f(M.cascadeExact(55).wrong, 1);
  b['ch5.none10'] = f(M.cascadeExact(70, 10).none, 1); b['ch5.maj60'] = f(M.cascadeExact(60, 20).majority, 1);

  /* ch6 prospect theory */
  const p = M.ptMixed({ G: 150 });
  b['ch6.wg'] = f(p.wg, 2); b['ch6.wl'] = f(p.wl, 2); b['ch6.star'] = f(p.Gstar, 0); b['ch6.ratio'] = f(p.ratio, 2);
  b['ch6.ratioNoW'] = f(Math.pow(M.PT_DEFAULT.lambda, 1 / M.PT_DEFAULT.alpha), 2); b['ch6.v150'] = f(p.V, 1);
  b['ch6.ce1'] = f(M.ptCE(1000, 0.01), 0); b['ch6.ce95'] = f(M.ptCE(1000, 0.95), 0);
  b['ch6.ceL1'] = f(-M.ptCE(-1000, 0.01), 0); b['ch6.ceL95'] = f(-M.ptCE(-1000, 0.95), 0);

  /* ch7 disposition and trading costs */
  const d = M.dispositionScan({});
  b['ch7.cut'] = f(d.cut, 1); b['ch7.lossPct'] = f(100 - d.cut, 1);
  b['ch7.odeanRatio'] = f(M.FACTS.odean1998.pgr / M.FACTS.odean1998.plr, 2);
  b['ch7.drag'] = f(M.tradingDrag(250, 1), 1); b['ch7.drag75'] = f(M.tradingDrag(75, 1), 2);

  /* ch8 laboratory market */
  const ss = M.sswSessions({}, 3);
  b['ch8.maxT'] = f(ss[0].maxT, 0); b['ch8.max'] = f(ss[0].maxP, 2); b['ch8.fvAtMax'] = f(M.sswFV(ss[0].maxT), 2);
  b['ch8.rad1'] = f(ss[0].rad, 0); b['ch8.rad2'] = f(ss[1].rad, 0); b['ch8.rad3'] = f(ss[2].rad, 0);

  /* ch9 issuance */
  const i1 = M.issuance({}), i2 = M.issuance({ ratio: 0.5 });
  b['ch9.f2'] = f(i1.F2, 1); b['ch9.chg'] = f(i1.change, 1); b['ch9.gapAfter'] = f(i1.gapAfter, 0); b['ch9.down'] = f(i2.F2, 1);

  /* ch11 demonstrations */
  b['ch11.star195'] = f(M.ptMixed({ lambda: 1.95 }).Gstar, 0);
  return b;
};
