// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d || 0) + '%', W = 0.3, G = Object.values(M.RECITE), sum = (i, j) => G.reduce((s, r) => s + M.total(r.slice(i, j)), 0);
  const A = M.ADD, S = M.steps(A.a, A.b), T = M.steps(A.b, A.a), y = m => f(m / 12, 1);
  return {
    'ch1.all': f(sum(0, 5)), 'ch1.not': f(sum(0, 4)),
    'ch3.p816': pc(M.pRight(8, 16, W)), 'ch3.p1632': pc(M.pRight(16, 32, W)), 'ch3.p810': pc(M.pRight(8, 10, W)),
    'ch4.a1lo': y(M.ages(1)[1]), 'ch4.a1hi': y(M.ages(1)[2]), 'ch4.a5lo': y(M.ages(5)[1]), 'ch4.a5hi': y(M.ages(5)[2]),
    'ch6.zh': f(M.pieces(99, 'zh')), 'ch6.en': f(M.pieces(99, 'en')), 'ch6.loose': f(M.pieces(99, 'en', true)),
    'ch8.all': pc(M.clean(S.all, A.slip / 100)), 'ch8.on': pc(M.clean(S.on, A.slip / 100)), 'ch8.swap': pc(M.clean(T.on, A.slip / 100)),
    'ch9.p78': pc(M.pRight(7, 8, M.ADULT_W)), 'ch9.p714': pc(M.pRight(7, 14, M.ADULT_W)),
  };
};
