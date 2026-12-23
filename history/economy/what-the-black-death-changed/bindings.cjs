// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, lice = M.town('lice'), rats = M.town('rats'), S = M.spread(), L0 = M.spread({ ships: false }), miss = k => Math.abs(S.rows.find(r => r.k === k).miss);
  const E = M.land(), real = M.REAL.find(r => r.y === 1455).w, w = p => 100 * (M.land({ path: p }).at(1450).w - 1), m = E.at(1450).w, C = M.ceiling({ m: Math.round(m * 100) / 100 }), W = M.lords(), X = M.lords({ t: 0.2, p: 0.5 });
  const B = [0.095, 0.058, 0.034, 0.074]; // Borsch, Table 3: hectolitres of grain per day's pay
  return {
    'ch2.liceD': f(100 * lice.dead), 'ch2.liceP': f(lice.peak), 'ch2.ratsD': f(100 * rats.dead), 'ch2.ratsP': f(rats.peak),
    'ch3.n': f(S.n), 'ch3.hit': f(S.hits), 'ch3.vienna': f(miss('vienna')), 'ch3.stock': f(miss('stockholm')), 'ch3.tunis': f(Math.floor(miss('tunis'))), 'ch3.reach': f(L0.reached),
    'ch4.mix': f(M.count().dead), 'ch4.eng': f(100 * (1 - 2.60 / 4.81)),
    'ch6.w': f(100 * (m - 1)), 'ch6.real': f(100 * (real - 1)), 'ch6.phi': f(Math.log(real) / -Math.log(E.at(1450).l), 2), 'ch6.once': f(w('once')), 'ch6.again': f(w('again')),
    'ch7.m': f(m, 2), 'ch7.out': f(100 * C.out),
    'ch8.tipW': f(100 * W.tip), 'ch8.tipE': f(100 * X.tip), 'ch8.calm': f(100 * W.calm),
    'ch10.b0': f(100 * B[0], 1), 'ch10.b7': f(100 * B[3], 1), 'ch10.b1': f(100 * B[1], 1), 'ch10.b2': f(100 * B[2], 1)
  };
};
