// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, P = M.picture('photo'), raw = P.w * P.h * 3, e2 = M.encode(P, { q: 75, cs: 2 }), full = M.encode(P, { q: 75 }), br = M.encode(P, { q: 75, ys: 2 });
  const same = M.chain(P, 'same'), once = M.chain(P, 'once'), each = M.chain(P, 'each'), O = M.OUTSIDE, d = (k, x) => M.divide(k, x), bits = k => M.bitsOf(M.symbols(d(k, 1).N, 0, 'Y'));
  const J = n => M.encode(M.picture(n), { q: 75, cs: 2 }).size;
  return {
    'ch1.nums': f(M.raw()), 'ch1.mb': f(M.raw() / 1e6), 'ch1.lo': f(M.RAW.w * M.RAW.h * 1.5 / 8e6, 2), 'ch1.hi': f(M.RAW.w * M.RAW.h * 2 / 8e6),
    'ch1.raw': f(raw), 'ch1.jpg': f(e2.size), 'ch1.times': f(raw / e2.size), 'ch1.png': f(M.PNG.photo),
    'ch2.p4': f(M.blockSize('photo', 4), 1), 'ch2.p8': f(M.blockSize('photo', 8), 1), 'ch2.p16': f(M.blockSize('photo', 16), 1), 'ch2.d8': f(M.blockSize('drawing', 8), 1), 'ch2.d32': f(M.blockSize('drawing', 32), 1),
    'ch4.sky': f(d('sky', 1).left), 'ch4.boat': f(d('boat', 1).left), 'ch4.letter': f(d('letter', 1).left), 'ch4.skym': f(d('sky', 1).mean, 1),
    'ch5.full': f(full.size), 'ch5.col': f(e2.size), 'ch5.colp': f((1 - e2.size / full.size) * 100), 'ch5.le1': f(M.lumaError(P, M.rebuild(full.an)), 1), 'ch5.le2': f(M.lumaError(P, M.rebuild(br.an)), 1), 'ch5.mm': f(M.stripe(300), 1),
    'ch6.sky': f(bits('sky')), 'ch6.boat': f(bits('boat')), 'ch6.letter': f(bits('letter')), 'ch6.x': f(512 / bits('sky')),
    'ch8.m1': f(same[0].mean, 1), 'ch8.o2': f(once[1].mean, 1), 'ch8.e30': f(each[29].mean, 1), 'ch8.c1': f(O.chromium.same[0], 1), 'ch8.c30': f(O.chromium.same[2], 1), 'ch8.ce30': f(O.chromium.each[2], 1), 'ch8.t1': f(M.again('text').first, 1), 'ch8.t30': f(M.again('text').mean, 1), 'ch8.tn': f(M.again('text').stop), 'ch8.s1': f(O.sips.same[0], 1), 'ch8.s30': f(O.sips.same[2], 1), 'ch8.j1': f(O.jpegjs.same[0], 1), 'ch8.j30': f(O.jpegjs.same[2], 1),
    'ch9.pp': f(M.PNG.photo), 'ch9.pj': f(J('photo')), 'ch9.dp': f(M.PNG.drawing), 'ch9.dj': f(J('drawing')), 'ch9.tp': f(M.PNG.text), 'ch9.tj': f(J('text')), 'ch9.px': f(M.PNG.photo / J('photo')), 'ch9.dx': f(J('drawing') / M.PNG.drawing, 1), 'ch9.tx': f(J('text') / M.PNG.text, 1)
  };
};
