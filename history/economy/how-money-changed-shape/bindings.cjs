// Prose numbers computed from models.js ({=name} in content.*.md).
module.exports = M => {
  const f = M.fmt, F = M.fair({ n: 8, seed: 2, lean: 0 }), d0 = M.debase({ x: 0.1, theta: 0 }), d1 = M.debase({ x: 0.1, theta: 1 });
  const song = M.notes({ g: 36, tau: 0.3, R: 36 }), war = M.notes({ g: 120, tau: 0.3, R: 36 }), H = M.hume(), K = M.hume({ mode: 'hide' });
  return {
    'ch1.gross': f(F.gross), 'ch1.pair': f(F.pair), 'ch1.all': f(F.all), 'ch1.saved': f(100 * F.saved),
    'ch4.half0': f(d0.half), 'ch4.f0': f(100 * d0.end.f), 'ch4.f1': f(100 * d1.end.f),
    'ch5.none': f(98), 'ch5.few': f(100 * M.gresham({ b: 0.98, c: 0.1 }).hold),
    'ch6.res': f(100 * 360000 / 1256340, 1),
    'ch7.jump': f(M.yuan(1276) / M.yuan(1273)), 'ch7.safe': { zh: f(Math.floor(song.safe)), en: f(Math.floor(song.safe) * 10) + ',000' }, 'ch7.shut': { zh: `第 ${war.shut} 年`, en: `year ${war.shut}` }, 'ch7.v': f(100 * war.end.v),
    'ch9.close': f(H.close), 'ch9.out': f(K.out)
  };
};
