// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, best = M.pinhole().best, P = M.pinhole({ d: best });
  const L14 = M.lens({ N: 1.4 }), L8 = M.lens({ N: 8 }), Ls = M.lens({ f: 12.5, N: 1.4, k: 0.25 }), S = t => M.streak({ t });
  const A = M.sensor(100), B = M.sensor(1600), dark = B.grey / 16;
  const a = M.expose({ n: 0, t: 0, i: 0 }), b = M.expose({ n: 7, t: 7, i: 0 }), c = M.expose({ n: 7, t: 2, i: 5 });
  const dim = { n: 0, t: 0, i: 0, ev: 6 }, rt = M.balance(dim, 't'), ri = M.balance(dim, 'i');
  const card = o => { const T = M.testCard(o), m = M.mosaic(T, M.TILE.w, M.TILE.h); return x => 100 * M.falseColour(M.rebuild(m, M.TILE.w, M.TILE.h, x)); };
  const fine = card({}), W = M.lampWhite(M.LAMP.A).gain, C = M.scene(), Z = M.smallLens();
  return {
    'ch1.best': f(best, 2), 'ch1.blur': f(P.blur, 2), 'ch1.N': f(P.N), 'ch1.time': f(P.time, 1), 'ch1.ray': f(P.rayleigh, 2),
    'ch2.times': f(Math.round((P.N / 2) ** 2 / 1000) * 1000), 'ch2.t': f(1 / M.sunny(2, 100)), 'ch2.v5': f(M.imageDist(50, 5000), 1), 'ch2.v2': f(M.imageDist(50, 2000), 1),
    'ch3.c': f(L14.c, 3), 'ch3.cum': f(L14.c * 1000), 'ch3.n14': f(L14.near / 1000, 2), 'ch3.f14': f(L14.far / 1000, 2), 'ch3.t14': f(L14.total / 10), 'ch3.n8': f(L8.near / 1000, 2), 'ch3.f8': f(L8.far / 1000, 2), 'ch3.t8': f(L8.total / 10), 'ch3.ts': f(Ls.total / 10),
    'ch4.rate': f(S(1).rate), 'ch4.w30': f(S(1 / 30).inC), 'ch4.still': f(1 / S(1).still),
    'ch5.one': f(100 * M.pixels().one), 'ch5.same': f(100 * M.pixels().same), 'ch5.sameR': f(100 * M.pixels({ read: 3 }).same),
    'ch6.r100': f(A.read), 'ch6.r1600': f(B.read), 'ch6.g1600': f(B.grey), 'ch6.dark': f(dark), 'ch6.s100': f(M.snr(dark, 100), 1), 'ch6.s1600': f(M.snr(dark, 1600), 1), 'ch6.sg100': f(M.snr(B.grey, 100)), 'ch6.sg1600': f(M.snr(B.grey, 1600)), 'ch6.sat100': f(Math.round(A.sat / 1000) * 1000), 'ch6.sat1600': f(B.sat),
    'ch7.a0': f(a.L.near / 1000, 1), 'ch7.a1': f(a.L.far / 1000, 1), 'ch7.b0': f(b.L.near / 1000, 1), 'ch7.b1': f(b.L.far / 1000), 'ch7.bm': f(b.S.inC), 'ch7.ag': f(100 / a.snr), 'ch7.cg': f(100 / c.snr), 'ch7.rt': M.DIAL.t[rt], 'ch7.rm': f(M.expose({ n: 0, t: rt, i: 0, ev: 6 }).S.inC), 'ch7.ri': f(M.DIAL.iso[ri]),
    'ch8.plain': f(fine(false)), 'ch8.better': f(fine(true)), 'ch8.coarse': f(card({ period: 12 })(false)), 'ch8.blue': f(W[2], 1), 'ch8.red': f(W[0], 2),
    'ch9.range': f(A.range, 1), 'ch9.apart': f(C.apart), 'ch9.each': f(C.each), 'ch9.all': f(C.all), 'ch9.read': f(M.burst().read / M.burst().one, 1), 'ch9.big': f(Z.big.A), 'ch9.small': f(Z.small.A), 'ch9.sb': f(100 * Z.bigShare, 1), 'ch9.ss': f(100 * Z.smallShare, 1), 'ch9.eq': f(Z.equal, 1),
  };
};
