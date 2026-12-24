// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const DATA = require('./data.js');
  const f = M.fmt, c = m => M.col(M.thick(m)), at = (m, nm) => f(100 * M.thick(m)[(nm - 400) / 10]);
  const G = { ChromeYellowOtero: 97, PrussianBlue: 3 }, H = { ChromeYellowOtero: 80, CobaltBlue: 20 };
  const err = x => M.dE(M.lab(M.film(x.mix, 100, 'white')), M.lab(x.ow));
  const avg = x => { const t = Object.values(x.mix).reduce((a, b) => a + b), ps = Object.keys(x.mix), one = ps.map(p => M.film({ [p]: 1 }, 100, 'white')); return M.dE(M.lab(M.WL.map((_, i) => ps.reduce((a, p, k) => a + x.mix[p] / t * one[k][i], 0))), M.lab(x.ow)); };
  const held = DATA.films.filter(x => x.held), E = held.map(err), A = held.map(avg), film = id => DATA.films.find(x => x.id === id);
  const RB = { Vermillion: 10, UltramarineBlue: 10, ZincWhite: 80 }, NORED = M.IDS.filter(p => !['Vermillion', 'Cochineal', 'Minium'].includes(p));
  const old = M.reach(['Vermillion', 'ChromeYellow', 'UltramarineBlue'], true), pick = (ids, w = true) => M.reach(ids, w), best = (r, a, b) => { let v = 0; for (let h = a + 2.5; h < b; h += 5) v = Math.max(v, r.at(h)); return f(v); };
  const set = pick(['Cochineal', 'ChromeYellow', 'PrussianBlue']), lemon = pick(['Vermillion', 'ChromeYellowOtero', 'UltramarineBlue']), um = p => f(Math.round(M.hides({ [p]: 1 }, 2)));
  const sum = (a, b) => f(100 * a.area / b.area);
  return {
    'ch1.g': f(c(G).L), 'ch1.d': f(M.col(M.dots(G)).L), 'ch1.y530': at({ ChromeYellowOtero: 1 }, 530), 'ch1.b530': at({ CobaltBlue: 1 }, 530), 'ch1.m530': at(H, 530), 'ch1.m450': at(H, 450), 'ch1.m600': at(H, 600),
    'ch2.lo': f(Math.min(...E), 1), 'ch2.hi': f(Math.max(...E), 1), 'ch2.alo': f(Math.min(...A)), 'ch2.ahi': f(Math.max(...A)), 'ch2.g2': f(err(film('13G')), 1), 'ch2.ultra': f(err(film('11A'))),
    'ch3.no': f(M.recipe(M.thick(M.TARGET.purple), 3, NORED).miss), 'ch3.vC': f(c(RB).C), 'ch3.pC': f(c(M.TARGET.purple).C), 'ch3.tint': f(err(film('11B')), 1),
    'ch4.o': f(c({ Minium: 1 }).L), 'ch4.b': f(c({ Minium: 90, BoneBlack: 10 }).L),
    'ch5.e': f(c({ Vermillion: 50, EmeraldGreen: 50 }).L), 'ch5.v': f(c({ Vermillion: 50, ViridianGreen: 50 }).L),
    'ch6.pru': f(M.partsTo('PrussianBlue', 70), 1), 'ch6.coc': f(M.partsTo('Cochineal', 70), 1), 'ch6.ult': f(M.partsTo('UltramarineBlue', 70), 1), 'ch6.ver': f(M.partsTo('Vermillion', 70), 1),
    'ch6.x': f(M.partsTo('Vermillion', 70) / M.partsTo('PrussianBlue', 70)), 'ch6.w0': f(c({ ZincWhite: 1 }).L), 'ch6.w1': f(c({ ZincWhite: 99, BoneBlack: 1 }).L), 'ch6.k1': f(c({ ZincWhite: 1, BoneBlack: 99 }).L, 1), 'ch6.k0': f(c({ BoneBlack: 1 }).L, 1),
    'ch7.c0': f(c({ Cochineal: 1 }).L), 'ch7.c2': f(c({ Cochineal: 2, ZincWhite: 98 }).L),
    'ch8.set': sum(set, old), 'ch8.g0': best(old, 120, 170), 'ch8.g1': best(lemon, 120, 170), 'ch8.v0': best(old, 290, 320), 'ch8.v1': best(set, 290, 320), 'ch8.p0': best(old, 320, 345), 'ch8.p1': best(set, 320, 345),
    'ch8.nw': f(100 * M.reach(['Cochineal', 'ChromeYellow', 'PrussianBlue'], false).area / set.area),
    'ch9.zinc': um('ZincWhite'), 'ch9.em': um('EmeraldGreen'), 'ch9.ver': um('Vermillion'), 'ch9.pru': um('PrussianBlue'), 'ch9.ult': um('UltramarineBlue'), 'ch9.um': f(M.dE(M.lab(film('11A').ow), M.lab(film('11A').ob))), 'ch9.co': f(M.dE(M.lab(film('12A').ow), M.lab(film('12A').ob))), 'ch9.ratio': f(M.hides({ EmeraldGreen: 1 }, 2) / M.hides({ PrussianBlue: 1 }, 2)),
  };
};
