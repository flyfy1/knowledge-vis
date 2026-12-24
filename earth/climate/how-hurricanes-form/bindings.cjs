// Prose numbers computed from models.js ({=name} in content.*.md).
module.exports = M => {
  const f = M.fmt, e = M.engine(), q = M.stir({ layer: 40, speed: 5.5 }), pub = t => M.PUBLISHED.find(r => r[0] === t)[2], r5 = h => f(Math.round(M.radius(h) / 5) * 5, 0), d = depth => f(M.surge({ depth }).push, 1);
  return {
    'ch1.k': f(M.K10, 2), 'ch1.ten': f(60 * M.K10, 0),
    'ch4.free': f(M.ring({ lat: 15 }).v, 0), 'ch4.drag': f(M.ring({ lat: 15, drag: true }).v, 0), 'ch4.five': f(M.ring({ lat: 5 }).v, 0),
    'ch6.V28': f(e.V, 0), 'ch6.V86': f(e.V86, 0), 'ch6.p28': f(pub(28), 0), 'ch6.V24': f(M.engine({ sst: 24 }).V, 0), 'ch6.p24': f(pub(24), 0),
    'ch7.cool': f(q.cool, 1), 'ch7.drink': f(q.drink, 1),
    'ch8.r24': r5(24), 'ch8.r72': r5(72), 'ch8.r120': r5(120),
    'ch9.d100': d(100), 'ch9.d20': d(20), 'ch9.d10': d(10)
  };
};
