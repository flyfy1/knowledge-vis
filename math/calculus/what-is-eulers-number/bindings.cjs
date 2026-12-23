// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, e = M.E, T = M.TEA, C = M.CAF, I = M.IOD;
  const k = Math.log((T.hot - T.room) / (T.then - T.room)) / T.at, end = n => M.steps(0, Math.PI, n)[n], len = p => Math.hypot(p[0], p[1]);
  const S = (b, h) => M.slope(b, 0, h), term = (re, m) => { let s = 0, t = 1; for (let i = 0; i <= m; i++) { if (i) t *= Math.PI / i; const c = i % 4; if (re && c === 0) s += t; if (re && c === 2) s -= t; if (!re && c === 1) s += t; if (!re && c === 3) s -= t; } return s; };
  return {
    'e3': f(e, 3), 'e5': f(e, 5), 'inv': f(1 / e, 3), 'inv4': f(1 / e, 4), 'ln2': f(Math.LN2, 3),
    'ch1.yeast': f(Math.exp(1.2), 2), 'ch1.yeast100': f(100 * Math.exp(1.2), 0), 'ch1.simple': f(220, 0), 
    'ch2.n1': f(M.compound(1), 0), 'ch2.n2': f(M.compound(2), 2), 'ch2.n4': f(M.compound(4), 4), 'ch2.n12': f(M.compound(12), 4), 'ch2.n365': f(M.compound(365), 4), 'ch2.gap365': f(e - M.compound(365), 4), 'ch2.half365': f(e / 730, 4), 'ch2.nsec': f(M.compound(31536000), 7), 
    'ch2.d12': f(M.compoundOn(1e12), 4), 'ch2.d15': f(M.compoundOn(1e15), 3), 'ch2.d16': f(M.compoundOn(1e16), 0), 'ch2.r5': f(Math.exp(0.05), 4), 'ch2.m5': f(Math.pow(1 + 0.05 / 12, 12), 4),
    'ch3.s2': f(S(2, 0.001), 4), 'ch3.s3': f(S(3, 0.001), 4), 'ch3.s27': f(S(2.7, 0.001), 4), 'ch3.s28': f(S(2.8, 0.001), 4), 'ch3.se': f(S(2.718, 0.001), 4), 'ch3.q2': f(Math.pow(2, 0.001), 7),
    'ch4.ln3': f(Math.log(3), 3), 'ch4.lnhalf': f(-Math.LN2, 3), 'ch4.chk': f(Math.exp(0.693), 4), 'ch4.dbl5': f(Math.LN2 / 0.05, 1),
    'ch5.p5': f(M.partial(5), 4), 'ch5.p10': f(M.partial(10), 7), 'ch5.inv5': f(M.noMatch(5), 4), 'ch5.inv5d': f(1 / e, 5), 'ch5.dig20': String(M.agree(M.sumDigits(20, 40), M.sumDigits(60, 40))), 'ch5.need': f(e / 2 / 5e-8 / 1e6, 0),
    'ch6.m10': f(Math.pow(0.9, 10), 4), 'ch6.m100': f(Math.pow(0.99, 100), 4), 'ch6.m1000': f(Math.pow(0.999, 1000), 4), 'ch6.d4': f(M.noMatch(4), 3), 'ch6.d5': f(M.noMatch(5), 4), 'ch6.d10': f(M.noMatch(10), 6), 'ch6.e6': f(1 / e, 6),
    'ch6.w2': f(Math.exp(-2), 3), 'ch6.b100': String(M.bestLook(100)), 'ch6.p100': f(100 * M.pick(100, M.bestLook(100)), 1), 'ch6.p100x': f(100 * M.pick(100, 50), 1), 'ch6.p100y': f(100 * M.pick(100, 20), 1),
    'ch6.x3': f(-0.3 * Math.log(0.3), 3), 'ch6.xe': f(1 / e, 3), 'ch6.x45': f(-0.45 * Math.log(0.45), 3),
    'ch7.k': f(k, 4), 'ch7.tea': f(T.room + (T.hot - T.room) * Math.exp(-k * T.ask), 1), 'ch7.caf': f(100 * Math.pow(2, -C.wait / C.mean), 0), 'ch7.cafLo': f(100 * Math.pow(2, -C.wait / C.lo), 0), 'ch7.cafHi': f(100 * Math.pow(2, -C.wait / C.hi), 0), 'ch7.cafk': f(Math.LN2 / C.mean, 3), 'ch7.iod': f(100 * Math.pow(2, -I.wait / I.half), 1), 'ch7.iodk': f(Math.LN2 / I.half, 4), 'ch7.life': f(1 / Math.LN2, 2), 'ch7.e2': f(100 * Math.exp(-2), 0), 'ch7.e3': f(100 * Math.exp(-3), 0),
    'ch7.still': f(100 * M.left(1.25, 0.7, 6), 1), 'ch7.pred': f(100 * M.left(1, 0.7, 6), 1), 'ch7.zero': f(1 / 0.3, 1),
    'ch8.a10': f(end(10)[0], 3), 'ch8.b10': f(end(10)[1], 3), 'ch8.a100': f(end(100)[0], 3), 'ch8.b100': f(end(100)[1], 3), 'ch8.a1000': f(end(1000)[0], 3), 'ch8.len10': f(len(end(10)), 2), 'ch8.re4': f(term(true, 4), 3), 'ch8.re2': f(term(true, 2), 3), 'ch8.re6': f(term(true, 6), 3), 'ch8.re8': f(term(true, 8), 3), 'ch8.re10': f(term(true, 10), 3), 'ch8.re12': f(term(true, 12), 4), 
    'ch9.r': f(M.heads(100, 60) / M.heads(100, 50), 4), 'ch9.e2': f(Math.exp(-2), 4), 'ch9.f1': f(50 / 51, 4), 'ch9.f10': f(41 / 60, 4), 'ch9.top': f(100 * M.heads(100, 50), 2), 'ch9.topn': f(100 / 5 / Math.sqrt(2 * Math.PI), 2),
    'ch10.sum': f(e + Math.PI, 4), 'ch10.prod': f(e * Math.PI, 4),
  };
};
