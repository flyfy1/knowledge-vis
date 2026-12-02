// Numbers in the prose, computed from models.js at build time ({=name} in content.*.md). Language-neutral.
// Simulated figures use the fixed seeds of M.DEFAULTS, the same ones app.js uses for the default state.
// tests/models.cjs re-derives them independently.
module.exports = M => {
  const b = {}, D = M.DEFAULTS, f = (x, d) => M.fmt(x, d), P = (x, d) => f(x * 100, d == null ? 1 : d) + '%', deg = x => f(x, 1) + '°';

  /* ch1 */
  const s = M.svd2(D.ch1.a, D.ch1.b, D.ch1.c, D.ch1.d), sh = M.svd2(1, 1, 0, 1);
  b['ch1.angV'] = deg(s.angV); b['ch1.s1'] = f(s.s1, 3); b['ch1.s2'] = f(s.s2, 3); b['ch1.det'] = f(s.s1 * s.s2, 0); b['ch1.cond'] = f(s.cond, 2);
  b['ch1.shear1'] = f(sh.s1, 3); b['ch1.shear2'] = f(sh.s2, 3);

  /* ch2 */
  const S = M.imageSVD('img'), N = M.imageSVD('noise', D.ch2.noiseSeed), mn = M.IMG_W * M.IMG_H;
  b['ch2.s1'] = f(S.s[0], 0); b['ch2.s10'] = f(S.s[9], 0); b['ch2.e10'] = P(M.tailErr(S.s, 10));
  b['ch2.st10'] = f(M.storage(M.IMG_H, M.IMG_W, 10), 0); b['ch2.sh10'] = P(M.storage(M.IMG_H, M.IMG_W, 10) / mn, 0);
  b['ch2.k10'] = String(M.kFor(S.s, 0.1)); b['ch2.k5'] = String(M.kFor(S.s, 0.05));
  b['ch2.ne10'] = P(M.tailErr(N.s, 10)); b['ch2.ns2'] = f(N.s[1], 0); b['ch2.nsl'] = f(N.s[N.s.length - 1], 0);
b['ch2.nk10'] = String(M.kFor(N.s, 0.1));
  b['ch2.eff'] = f(M.effRank(S.s), 1); b['ch2.neff'] = f(M.effRank(N.s), 1);

  /* ch3 */
  const C = M.cloud(D.ch3), q0 = M.pca2(C), qx = M.pca2(M.unitPts(C, 'x10')), qs = M.pca2(M.unitPts(C, 'std'));
  b['ch3.ang'] = deg(q0.ang); b['ch3.sh'] = P(q0.share); b['ch3.angx'] = deg(qx.ang); b['ch3.shx'] = P(qx.share); b['ch3.angs'] = deg(qs.ang); b['ch3.shs'] = P(qs.share);

  /* ch4 */
  const L = D.ch4, F = M.lineFit(M.lsPoints(L, L.mx, L.my)), Fm = M.lineFit(M.lsPoints(L, 5.5, L.my)), F9 = M.lineFit(L.base);
  b['ch4.b9'] = f(F9.b, 3); b['ch4.b'] = f(F.b, 3); b['ch4.bm'] = f(Fm.b, 3); b['ch4.lev'] = f(F.lev[9], 2); b['ch4.levm'] = f(Fm.lev[9], 2);
  const Ac = [[1, 1], [1, 1.01]], sc = M.svd(Ac).s, j = M.lstsq(Ac, [2, 2.02]), r = M.ridge(Ac, [2, 2.02], 0.01);
  b['ch4.cs1'] = f(sc[0], 3); b['ch4.cs2'] = f(sc[1], 4); b['ch4.cond'] = f(sc[0] / sc[1], 0);
  b['ch4.j1'] = f(j[0], 2); b['ch4.j2'] = f(j[1], 2); b['ch4.r1'] = f(r[0], 3); b['ch4.r2'] = f(r[1], 3);

  /* ch5: Netflix Prize data (Wikipedia, checked 2026-12-02) and the 20 × 16 model */
  const nfR = 100480507, nfU = 480189, nfM = 17770, cine = 0.9525, win = 0.8567;
  // zh counts in 亿 / 万, en in million / thousand
  b['ch5.nfR'] = { zh: f(nfR / 1e8, 2), en: f(nfR / 1e6, 0) }; b['ch5.nfU'] = { zh: f(nfU / 1e4, 0), en: f(nfU / 1e3, 0) }; b['ch5.nfM'] = f(nfM, 0); b['ch5.nfFill'] = P(nfR / (nfU * nfM), 2);
  b['ch5.nfWin'] = f(win, 4); b['ch5.nfCine'] = f(cine, 4); b['ch5.nfImp'] = P((cine - win) / cine, 2);
  const o = D.ch5, c50 = M.completion(o, o.frac, o.k, o.lam), c20 = M.completion(o, 0.2, o.k, o.lam);
  b['ch5.obs'] = String(c50.obs); b['ch5.e50'] = f(c50.rmse, 2); b['ch5.b50'] = f(c50.base, 2); b['ch5.n50'] = f(c50.naive, 2);
  b['ch5.e20'] = f(c20.rmse, 2); b['ch5.b20'] = f(c20.base, 2); b['ch5.obs20'] = String(c20.obs); b['ch5.dof'] = String(M.dof(o.m, o.n, o.k));

  /* ch6 */
  const g = D.ch6.p / D.ch6.n, e1 = M.mpEdges(g), sp = M.spikedSample(D.ch6.n, D.ch6.p, D.ch6.th, D.ch6.seed), th = M.spike(D.ch6.th, g), lo = M.spikedSample(D.ch6.n, D.ch6.p, 0.3, D.ch6.seed), eS = M.mpEdges(500 / 1000);
  b['ch6.g1'] = f(g, 2); b['ch6.lo1'] = f(e1[0], 2); b['ch6.hi1'] = f(e1[1], 2);
  b['ch6.top'] = f(sp.top, 2); b['ch6.pred'] = f(th.lam, 2); b['ch6.ov'] = f(sp.ov, 2); b['ch6.opred'] = f(th.ov, 2);
  b['ch6.tlow'] = f(lo.top, 2); b['ch6.olow'] = f(lo.ov, 2);
  b['ch6.gS'] = f(0.5, 1); b['ch6.loS'] = f(eS[0], 3); b['ch6.hiS'] = f(eS[1], 2);

  /* ch7 */
  const A = M.image(), d7 = D.ch7, opt = M.tailErr(S.s, d7.k);
  b['ch7.r1'] = f(M.rsvd(A, d7.k, d7.p, d7.q, d7.seed).err / opt, 3);
  b['ch7.r0'] = f(M.rsvd(A, d7.k, d7.p, 0, d7.seed).err / opt, 2);
  return b;
};
