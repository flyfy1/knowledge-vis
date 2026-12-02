// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d || 0), lp = x => f(Math.abs(x) * 100, 1);
  const c = M.cd, mo = M.mono, r2 = mo.monopsony(2), r14 = mo.monopsony(14);
  const kp = M.race.end(3, 4, 2, 1.4), k3 = M.race.end(3, 4, 2, 3);
  const B = M.bundle, pk = B.peak(2);
  const T = M.task, G = T.M.good, S = T.M.soso;
  const d5 = T.decompose(0.5, 1, G), Is = T.Istar(1, G), dIs = T.decompose(Is, 1, G);
  const IsS = T.Istar(1, S), dS = T.decompose(IsS, 1, S), dB = T.decompose(0.5, 1.1, G);
  let peakI = 0.4, best = -Infinity; for (let I = 0.4; I <= Is; I += 0.0005) { const v = T.w(I, 1, G); if (v > best) { best = v; peakI = I; } }
  const N = M.neck, Ba = M.baumol, Sh = M.share;
  return {
    'ch1.y': f(c.Y(100, 100) / 100), 'ch1.w': f(c.wage(100, 100)), 'ch1.add': f(c.added(100, 100), 1),
    'ch1.w2L': f(c.wage(100, 200)), 'ch1.w2K': f(c.wage(200, 100)), 'ch1.share': pc(c.share(100, 100)),
    'ch2.cL': f(mo.competitive().L), 'ch2.cw': f(mo.competitive().w), 'ch2.L': f(r2.L, 1), 'ch2.w': f(r2.w, 2), 'ch2.mrp': f(r2.mrp, 2),
    'ch2.md': pc(r2.markdown), 'ch2.md14': pc(r14.markdown, 1), 'ch2.L14': f(r14.L, 1),
    'ch3.E18': f(mo.withMin(18, 2, 'mono').E, 0), 'ch3.E19': f(mo.withMin(19, 2, 'mono').E, 1), 'ch3.E20': f(mo.withMin(20, 2, 'mono').E, 0),
    'ch3.E22': f(mo.withMin(22, 2, 'mono').E, 0), 'ch3.s22': f(mo.withMin(22, 2, 'mono').seekers, 0),
    'ch3.E24': f(mo.withMin(24, 2, 'mono').E, 0), 'ch3.s24': f(mo.withMin(24, 2, 'mono').seekers, 0),
    'ch4.p0': pc(M.race.p0), 'ch4.p20': pc(kp.mid), 'ch4.p45': pc(kp.end), 'ch4.s3mid': pc(k3.mid), 'ch4.s3end': pc(k3.end),
    'ch5.pc': f(Math.pow(10, pk.lc) * 100, 1), 'ch5.pa': pc(B.a(Math.pow(10, pk.lc))), 'ch5.peak': f(pk.E, 2),
    'ch5.full': f(Math.exp(-B.kappa) * 100, 2), 'ch5.Eh': pc(B.E(0.1, 0.5)),
    'ch6.cheap': f(Math.exp(T.marginalSaving(T.I0, T.N0, G))), 'ch6.prod': lp(d5.prod), 'ch6.disp': lp(d5.disp), 'ch6.y': pc(d5.yRel - 1, 0), 'ch6.w': pc(d5.wRel - 1, 1),
    'ch6.peak': f(peakI, 2), 'ch6.Is': f(Is, 2), 'ch6.yIs': pc(dIs.yRel - 1, 0), 'ch6.sIs': pc(dIs.s, 0), 'ch6.wIs': pc(1 - dIs.wRel, 0),
    'ch6.soIs': f(IsS, 3), 'ch6.soY': pc(dS.yRel - 1, 2), 'ch6.soW': pc(1 - dS.wRel, 1),
    'ch6.rein': lp(dB.rein), 'ch6.prodN': lp(dB.prodN), 'ch6.sBal': pc(dB.s, 0), 'ch6.bal': pc(dB.wRel - 1, 0),
    'ch7.y10': f(N.Y(10, 0.5), 2), 'ch7.y1000': f(N.Y(1000, 0.5), 3), 'ch7.cap': f(N.cap(0.5), 1), 'ch7.sh': pc(N.slowShare(1000, 0.5), 2),
    'ch7.w': f(N.wageRel(1000, 0.5), 1), 'ch7.y15': f(N.Y(1000, 1.5), 0), 'ch7.sh15': pc(N.slowShare(1000, 1.5), 1),
    'ch8.p': f(Ba.relPrice(2, 50), 2), 'ch8.g0': f(Ba.growth(2, 0.5, 0), 1), 'ch8.s50': pc(Ba.share(2, 0.5, 50), 1), 'ch8.g50': f(Ba.growth(2, 0.5, 50), 2),
    'ch8.s100': pc(Ba.share(2, 0.5, 100), 1), 'ch8.g100': f(Ba.growth(2, 0.5, 100), 2), 'ch8.g1': f(Ba.growth(2, 1, 50), 1), 'ch8.s15': pc(Ba.share(2, 1.5, 50), 1),
    'ch9.s125': pc(Sh.sL(2, 1.25), 1), 'ch9.w125': pc(Sh.wageRel(2, 1.25) - 1, 1), 'ch9.s06': pc(Sh.sL(2, 0.6), 1), 'ch9.w06': pc(Sh.wageRel(2, 0.6) - 1, 1),
    'ch9.w1': pc(Sh.wageRel(2, 1) - 1, 1)
  };
};
