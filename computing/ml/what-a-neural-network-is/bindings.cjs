// Prose numbers computed from models.js and the training report in weights.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, R = require('./weights.js').report, D = M.DIG;
  const pc = (x, d = 1) => f(x * 100, d);
  const size = n => R.sizes.find(s => s[0] === n);
  const P = M.percRun(M.NEURON, M.MELONS), w = P.P, hit = M.MELONS[10];
  const fit = N => f(M.fitNet(N, M.targetArr('wave')).run(M.FIT.steps).rmse(), 3);
  const S = M.SOFT, p = M.softmax(S.z);
  const cv = R.curve, last = cv[cv.length - 1];
  const odd = M.netFwd(M.unpack(require('./weights.js').digits), D.hidden, M.render(M.NOTDIGIT));
  return {
    'd.train': f(D.train), 'd.test': f(D.test),
    'd.acc': pc(R.main.test), 'd.wrong': f(R.main.wrong), 'd.start': pc(R.main.start, 0),
    'd.n10': pc(size(10)[2], 0), 'd.n100': pc(size(100)[2], 0), 'd.n1000': pc(size(1000)[2], 0), 'd.tr10': pc(size(10)[1], 0),
    'd.linear': pc(R.linear), 'd.linErr': pc(1 - R.linear), 'd.err': pc(1 - R.main.test), 'd.frozen': pc(R.frozen, 0),
    'd.params': f(M.dims(D.hidden)), 'd.first': f(M.layerParams(196, D.hidden)), 'd.second': f(M.layerParams(D.hidden, 10)),
    'd.mults': f(196 * D.hidden + D.hidden * 10), 'd.steps': f(D.steps), 'd.lossEnd': f(last[2], 2), 'd.lossTrain': f(last[1], 2),
    'ch2.start': String(M.score(M.NEURON, M.MELONS)), 'ch2.n': String(P.n),
    'ch2.w1': f(w.w1, 2), 'ch2.w2': f(w.w2, 2), 'ch2.b': f(-w.b, 0),
    'ch2.x1': f(hit[0], 1), 'ch2.x2': f(hit[1], 1), 'ch2.sum': f(M.sumOf(w, hit[0], hit[1]), 1),
    'ch3.rate': String(M.xorRate(200)), 'ch3.ln2': f(M.xorTrain({ gate: false }).loss, 3),
    'ch4.e2': fit(2), 'ch4.e4': fit(4), 'ch4.e8': fit(8), 'ch4.e32': fit(32), 'ch4.stair': f(M.stair(2, 1, 100), 2),
    'ch5.p0': pc(p[0], 0), 'ch5.p1': pc(p[1], 0), 'ch5.p2': pc(p[2], 0), 'ch5.p3': pc(p[3], 0),
    'ch5.l0': f(M.xent(p, 0), 2), 'ch5.l3': f(M.xent(p, 3), 2), 'ch5.half': f(Math.log(2), 2), 'ch5.one': f(Math.log(100), 2),
    'ch5.cold': pc(M.softmax(S.z, 0.5)[0], 0), 'ch5.hot': pc(M.softmax(S.z, 3)[0], 0), 'ch5.r': f(Math.exp(1.5), 1),
    'ch7.odd': pc(Math.max(...odd.p), 0), 'ch7.oddd': String(M.argmax(odd.p)),
    'ch10.times': { zh: f(Math.round(M.SCALE[3][2] / M.dims(D.hidden) / 1e6) * 100) + ' 万', en: f(M.SCALE[3][2] / M.dims(D.hidden) / 1e6) + ' million' }
  };
};
