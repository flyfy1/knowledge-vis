// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, F = M.face(), J = M.joint({ d: 20, pump: 1 }), J4 = M.joint({ d: 40, pump: 1 }), fl = M.floats('h');
  const q = P => M.inflow(P).lps, T = M.trough(), T2 = M.trough({ z: 40 }), L = (w, c, hw = 30) => f(M.route({ w, hw, c }).L / 1000, 1);
  const seikan = 20 / 60;   // m³/s, JR Hokkaido and the ministry
  return {
    'ch1.p40': f(M.water(40), 0), 'ch1.t40': f(M.water(40) / M.g, 0),
    'ch4.lo': f(F.lo, 0), 'ch4.hi': f(F.hi, 0), 'ch4.room': f(F.room, 0), 'ch4.room5': f(M.face({ c: 5 }).room, 0), 'ch4.per': f(M.GSAT - M.GW, 0), 'ch4.shift': f(M.water(10), 0),
    'ch5.disp': f(Math.round(fl.displaced / 1000) * 1000, 0), 'ch5.spare': f(100 * fl.spare, 0),
    'ch6.p20': f(J.out, 0), 'ch6.area': f(J.A, 0), 'ch6.push': f(J.push / 1000, 0), 'ch6.t': f(Math.round(J.tonnes / 100) * 100, 0), 'ch6.push40': f(J4.push / 1000, 0),
    'ch7.q': f(q({}), 0), 'ch7.q8': f(q({ K: 1e-8 }), 1), 'ch7.grout': f(q({ grout: true }), 1), 'ch7.lim': f(M.LIMIT, 0), 'ch7.best': f(M.bestCover(50), 0), 'ch7.deep': f(q({ z: 100 }), 0),
    'ch7.day': f(seikan * 86400, 0), 'ch7.kw': f(Math.round(M.SEA * M.g * seikan * 240 / 1e4) * 10, 0), 'ch7.burst': f(70 / 20, 1),
    'ch8.S': f(T.S * 1000, 0), 'ch8.i': f(T.i, 0), 'ch8.S40': f(T2.S * 1000, 0), 'ch8.tilt': f(1 / T.steep, 0), 'ch8.lost': f(T.V, 1),
    'ch9.add': f(10 / 0.0125, 0), 'ch9.s3': L(3000, M.WAYS.sink), 'ch9.b3': L(3000, M.WAYS.bore), 'ch9.r3': L(3000, M.WAYS.rock), 'ch9.s18': L(18000, M.WAYS.sink), 'ch9.r18': L(18000, M.WAYS.rock),
  };
};
