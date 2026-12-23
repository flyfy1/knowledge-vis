// Prose numbers computed from models.js ({=name} in content.*.md). Large counts are per language { zh, en }.
module.exports = M => {
  const f = M.fmt, mag = id => f(M.CITIES.find(c => c.id === id).mag, 0), need = (id, h) => f(M.needKp(M.CITIES.find(c => c.id === id).mag, h), 1);
  const halfAt = life => { let z = 200; while (1 / (1 + M.shine(z).hitsRed * life) < 0.5) z++; return z; }, bj = M.CITIES.find(c => c.id === 'beijing'), half = halfAt(M.LIFE.red);
  const m0 = M.mirror({ pitch: 20 }), m5 = M.mirror({ pitch: 20, volt: 5 }), P = M.power(5, 400);
  return {
    'ch1.chicago': mag('chicago'), 'ch1.beijing': mag('beijing'), 'ch1.mohe': mag('mohe'), 'ch1.beijing2': f(M.dipoleLat(bj.lat, bj.lon), 0),
    'ch2.life': f(M.LIFE.red, 0), 'ch2.hits115': f(M.shine(115).hitsRed, 0), 'ch2.half': f(half, 0), 'ch2.life2': f(M.RED2, 0), 'ch2.half2': f(halfAt(M.RED2), 0), 'ch2.g100': f(M.shine(100).green * 100, 0), 'ch2.peak4': f(M.glow(4).green.peak, 0),
    'ch4.cone': f(m0.cone0, 1), 'ch4.share': f(m0.share0 * 100, 1), 'ch4.share5': f(m5.share * 100, 1), 'ch4.gain': f(m5.share / m5.share0, 0),
    'ch5.d': f(M.D / 3600, 1), 'ch5.p': { zh: f(P / 1e11, 1), en: f(P / 1e9, 0) }, 'ch5.w': { zh: f(P * M.D / 3.6e14, 0), en: f(P * M.D / 3.6e15, 1) },
    'ch6.hg': f(M.horizon(M.GREEN), 1), 'ch6.kmg': f(Math.round(M.horizon(M.GREEN) * Math.PI / 180 * M.RE / 100) * 100, 0), 'ch6.hr': f(M.horizon(M.RED), 1),
    'ch6.london': need('london', M.GREEN), 'ch6.mohe': need('mohe', M.GREEN), 'ch6.beijing': need('beijing', M.RED),
    'ch7.t3000': f(M.fly(3000).hours, 0), 'ch7.clear': f(M.fly(3000, 500, M.GAMMA / 2).hours, 0),
    'ch7.oct28': f(M.fly(2459).hours, 1), 'ch7.oct29': f(M.fly(2029).hours, 1), 'ch7.oct28c': f(M.fly(2459, 500, M.GAMMA / 2).hours, 1), 'ch7.oct29c': f(M.fly(2029, 500, M.GAMMA / 2).hours, 1),
  };
};
