// Prose numbers computed from models.js ({=name} in content.*.md). Large counts are per language { zh, en }.
module.exports = M => {
  const f = M.fmt, paper = M.spread({ paper: true, fi: [-3, 0], L: [2, 10] }), f7 = M.spread({ fl: [-7, 0], fi: [-3, 0], L: [2, 10] }), hop = M.settle(0.01, 10, 1000, false), slow = M.GAL / 1e-4;
  const A = 0.2, B = 3, T = 5.5, base = M.oneCase(A, B, 0.01, 'cond');
  return {
    'ch2.eg': f(3 * 1 * 0.2 * 0.1 * 0.01 * 0.1 * 1e4, 1),
    'ch3.count': f(6488, 0),
    'ch4.mean': { zh: f(Math.round(paper.mean / 1e5) * 10, 0) + ' 万', en: f(paper.mean / 1e6, 0) + ' million' }, 'ch4.med': f(paper.median, 2), 'ch4.p': f(paper.below * 100, 0), 'ch4.f7': f(f7.below * 100, 0),
    'ch5.def': { zh: f(hop.cross / 1e4, 0), en: f(hop.cross / 1e6, 0) }, 'ch5.slow': { zh: f(slow / 1e8, 0), en: f(slow / 1e9, 0) },
    'ch6.cube': f(Math.cbrt(8), 0), 'ch6.sea': f(Math.round(Math.cbrt(1.335e18) / 1e5) * 100, 0),
    'ch8.a': { zh: f(A * 10, 0) + ' 亿', en: f(A * 1000, 0) }, 'ch8.b': { zh: f(B * 10, 0) + ' 亿', en: f(B, 0) }, 'ch8.r': f(base.lr, 0), 'ch8.r2': f(M.oneCase(0.01, 3, 0.5, 'cond').lr, 0), 'ch8.r3': f(M.oneCase(0.8, 0.9, 0.5, 'cond').lr, 1), 'ch8.post': f(base.post * 100, 0),
    'ch8.t': { zh: f(T * 10, 0) + ' 亿', en: f(T, 1) }, 'ch8.t1': { zh: f(M.kth(1, 1, T) * 10, 1) + ' 亿', en: f(M.kth(1, 1, T), 2) }, 'ch8.t4': { zh: f(M.kth(4, 4, T) * 10, 0) + ' 亿', en: f(M.kth(4, 4, T), 1) }, 'ch8.r4': f(1 / M.firstBy(4, A, T), 0),
  };
};
