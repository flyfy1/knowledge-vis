// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral, except where zh counts in 亿 or 万.
module.exports = M => {
  const f = M.fmt, Y = M.YR, y = L => M.solidTime(L) / Y, iki = t => f(M.cool(120, t * Y).crust, 0), size = L => M.avrami(M.solidTime(L)).size * 1000, g = M.grain(3e9, 1e9, 0.6), up = M.zircons({ t: 3e9, t1: 1e9, f: 0.6 }).line.upper;
  const ga = (v, d) => ({ zh: f(v / 1e8, 1), en: f(v / 1e9, d) }), ex = M.ageOf('u238', 0.04), grow = r => f(0.05 / r / Y, 0), rain = M.wet(120, [19.2]), many = M.avrami(M.solidTime(10), 0, 100).size * 1000;
  return {
    'ch2.d130': f(M.cool(15, 130.2 * 86400).crust, 1), 'ch2.alae': f(y(15) * 12, 0), 'ch2.iki': f(y(120), 0), 'ch2.i67': iki(7.6), 'ch2.i75': iki(15.6), 'ch2.i79': iki(19.2), 'ch2.iki110': f(y(110), 0), 'ch2.iki135': f(y(135), 0), 'ch2.alset': f(M.base().set * 15 * 15 / M.HEAT.kappa / Y * 12, 0), 'ch2.w79': f(rain.crust[19.2], 0), 'ch2.wet': f(rain.solid, 0),
    'ch3.s1': f(size(1), 2), 'ch3.s100': f(size(100), 1), 'ch3.s10': f(size(10), 1), 'ch3.n10': f(many, 1), 'ch3.x': f(size(100) / size(1), 0), 'ch3.y1': grow(1e-10), 'ch3.y2': grow(5e-11),
    'ch4.strip': f(5000 / 54, 0),
    'ch5.t10': f(M.tempAt(10, 30), 0), 'ch5.p10': f(M.mpaAt(10), 0), 'ch5.atm': f(Math.round(M.mpaAt(10) / 0.101325 / 100) * 100, 0), 'ch5.t15': f(M.tempAt(15, 30), 0), 'ch5.back': { zh: f(150 / 54, 1), en: f(15000 / 54, 0) },
    'ch6.book': f(M.textbook(0) * 100, 0), 'ch6.half': f(M.textbook(0, 0.5) * 100, 0), 'ch6.dbl': f(M.textbook(0, 2) * 100, 0),
    'ch7.hard': f(M.orders('hard'), 0), 'ch7.all': f([1, 2, 3, 4, 5, 6, 7, 8].reduce((a, b) => a * b), 0),
    'ch8.ex': { zh: f(ex / 1e8, 2), en: f(ex / 1e6, 0) }, 'ch8.r235': f(M.ratio('u235', ex), 3), 'ch8.a238': ga(g.a238, 2), 'ch8.a235': ga(g.a235, 2), 'ch8.up': ga(up, 2),
    'ch9.b25': '251.941', 'ch9.b28': '251.880', 'ch9.gap': { zh: f((251.941 - 251.880) * 100, 0), en: f((251.941 - 251.880) * 1000, 0) }, 'ch9.cam': f(538.8 / 4567 * 365, 0), 'ch9.kpg': f(66 / 4567 * 365, 0),
  };
};
