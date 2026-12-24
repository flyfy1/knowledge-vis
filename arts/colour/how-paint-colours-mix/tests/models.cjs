'use strict';
// Model tests for "What Colors Make Brown or Purple?". Usage: node arts/colour/how-paint-colours-mix/tests/models.cjs
// Compares the page's numbers with the measured films (Geldof et al. 2018, CC0), above all with the eleven the fit never saw.
const path = require('path'), DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js')), DATA = require(path.join(DIR, 'data.js')), F = require(path.join(DIR, 'tools', 'films.json')).films;
let n = 0; const fails = [], ok = (c, m) => { n++; if (!c) fails.push(m); }, near = (a, b, t, m) => ok(Math.abs(a - b) <= t, `${m}: ${a} against ${b} ± ${t}`);
const c = m => M.col(M.thick(m));

/* the equations */
near(M.thickR(1, 1), 2 - Math.sqrt(3), 1e-12, 'Kubelka–Munk, K = S');
near(M.layerR(0.3, 2, 0.1, 500), M.thickR(0.3, 2), 1e-9, 'a very thick layer forgets the ground'); near(M.layerR(0.3, 2, 0.1, 0), 0.1, 1e-12, 'no layer shows the ground');
near(M.layerR(1e-9, 1, 0, 1), 0.5, 1e-6, 'a white layer without absorption: SX / (1 + SX)');
for (const R of [0.02, 0.3, 0.8]) near(M.inside(M.outside(R)), R, 1e-9, 'surface correction there and back');
near(M.col(M.WL.map(() => 1)).L, 100, 1e-9, 'a perfect white'); near(M.col(M.WL.map(() => 1)).C, 0, 1e-9, 'white is grey'); near(M.DAY.white[0], 0.9505, 0.004, 'D65 X'); near(M.DAY.white[2], 1.089, 0.01, 'D65 Z'); near(M.BULB.white[0], 1.0985, 0.01, 'illuminant A, X');
near(M.col(M.WL.map(() => 0.1842)).L, 50, 0.02, 'lightness 50 at 18.4% of the light');

/* the films kept out of the fit, on both halves of the card */
const held = Object.entries(F).filter(([id]) => DATA.films.find(f => f.id === id && f.held));
ok(held.length === 11, 'eleven held-out films'); let worst = 0;
for (const [id, f] of held) for (const [k, on] of [['ob', 'black'], ['ow', 'white']]) {
  const m = f[k].map(v => v / 100), R = M.film(f.mix, 100, on), e = M.dE(M.lab(R), M.lab(m)), ps = Object.keys(f.mix), t = ps.reduce((a, p) => a + f.mix[p], 0), one = ps.map(p => M.film({ [p]: 1 }, 100, on));
  const av = M.dE(M.lab(R.map((_, i) => ps.reduce((a, p, j) => a + f.mix[p] / t * one[j][i], 0))), M.lab(m)); worst = Math.max(worst, e);
  ok(e < 10, `${id} ${on}: colour difference ${e.toFixed(1)}`); if (on === 'white') ok(av > 25 && av > 5 * e, `${id}: averaging misses by ${av.toFixed(1)}, the model by ${e.toFixed(1)}`);
}
near(worst, 9.4, 0.3, 'worst held-out film');

/* the claims of the text */
ok(M.word(c({ ChromeYellowOtero: 97, PrussianBlue: 3 })) === 'green', 'lemon and Prussian blue'); ok(M.word(M.col(M.dots({ ChromeYellowOtero: 97, PrussianBlue: 3 }))) === 'yellow', 'their dots');
ok(M.word(c(M.TARGET.purple)) === 'purple' && c({ Vermillion: 10, UltramarineBlue: 10, ZincWhite: 80 }).C < 0.8 * c(M.TARGET.purple).C, 'cochineal beats vermilion for purple');
ok(M.word(c({ Minium: 90, BoneBlack: 10 })) === 'brown' && M.word(c({ Vermillion: 50, EmeraldGreen: 50 })) === 'brown' && M.word(c({ Vermillion: 50, ViridianGreen: 50 })) === 'grey', 'browns and mud');
ok(M.word(c({ ChromeYellowOtero: 90, BoneBlack: 10 })) === 'olive', 'yellow and black');
ok(c({ ZincWhite: 1 }).L - c({ ZincWhite: 99, BoneBlack: 1 }).L > 15 && c({ ZincWhite: 1, BoneBlack: 99 }).L - c({ BoneBlack: 1 }).L < 0.5, 'black in white, white in black');
for (const [p, v] of [['PrussianBlue', 0.4], ['Cochineal', 1.1], ['UltramarineBlue', 4.2], ['Vermillion', 9.4]]) near(M.partsTo(p, 70), v, 0.06, p + ' to lightness 70');
{ const L = M.WL.map((_, i) => 0.5 * M.spot(1).Y); ok(L.length === 31 && M.spot(1).seen === 'brown' && M.spot(0.3).seen === 'orange' && M.spot(0.05).seen === 'glow', 'the same spot, three names'); ok(M.css(M.spot(1).spot) === M.css(M.spot(0.05).spot), 'the spot itself never changes'); }

/* the recipe search */
for (const k in M.TARGET) { const u = Object.keys(M.TARGET[k]).length; ok(M.recipe(M.thick(M.TARGET[k]), u, M.IDS).miss < 0.1, 'known recipe found: ' + k); let last = 1e9; for (let i = 1; i <= 4; i++) { const r = M.recipe(M.thick(M.TARGET[k]), i, M.IDS); ok(r.miss <= last + 1e-9 && Object.keys(r.mix).length <= i, `${k}: more paints never hurt`); last = r.miss; } }

/* reach: a different, finer sample of blends must stay inside the outline */
{
  let q = 1; const rnd = () => (q = q * 48271 % 2147483647) / 2147483647;
  for (const r of ['Vermillion', 'Minium', 'Cochineal']) for (const y of ['ChromeYellow', 'ChromeYellowOtero']) for (const b of ['UltramarineBlue', 'CobaltBlue', 'PrussianBlue']) for (const w of [true, false]) {
    const ids = [r, y, b], R = M.reach(ids, w); let out = 0;
    for (let k = 0; k < 20000; k++) { const m = {}; ids.forEach(p => { m[p] = Math.pow(10, -4 * rnd()); }); if (w) m.ZincWhite = Math.pow(10, 5 * rnd() - 2); const v = c(m); out = Math.max(out, v.C - R.at(v.h)); }
    const saved = M.outline(require(path.join(DIR, 'reach.js'))[[...ids, w ? 1 : 0].join()]); ok(R.r.every((v, i) => Math.abs(v - saved.r[i]) < 0.006), ids.join('+') + ': reach.js is current');
    ok(out < 5, `${ids.join('+')}${w ? ' with white' : ''}: a blend lies ${out.toFixed(1)} outside`);
  }
}
/* hiding */
for (const p of M.IDS) { const h = M.hides({ [p]: 1 }, 2); near(M.contrast({ [p]: 1 }, h), 2, 0.01, p + ' at its hiding thickness'); ok(M.contrast({ [p]: 1 }, h / 3) > 2, p + ' thinner shows the ground'); }
/* ultramarine: the paint the model fits worst. The text says so, and says which claims survive another fit. */
{
  const u = F['11A'], lab = k => M.lab(u[k].map(v => v / 100)); ok(M.dE(lab('ow'), lab('ob')) > 30 && M.hides({ UltramarineBlue: 1 }, 2) < 100, 'ultramarine: the measured film shows the ground where the model hides it');
  const KS = DATA.KS.UltramarineBlue, keep = { K: KS.K.slice(), S: KS.S.slice() }, vio = r => { let v = 0; for (let h = 292.5; h < 320; h += 5) v = Math.max(v, r.at(h)); return v; }, pur = r => { let v = 0; for (let h = 322.5; h < 345; h += 5) v = Math.max(v, r.at(h)); return v; }, area = [], base = vio(M.reach(['Vermillion', 'ChromeYellow', 'UltramarineBlue'], true));
  const set = M.reach(['Cochineal', 'ChromeYellow', 'PrussianBlue'], true);
  for (const ids of [['11B', '11C'], ['11A', '11D'], ['11A', '11B', '11C', '11D', '11E']]) {
    for (let i = 0; i < 31; i++) {
      const cost = x => { let e = 0; KS.K[i] = Math.exp(x[0]); KS.S[i] = Math.exp(x[1]); x.forEach(v => { e += 1e-3 * (Math.max(0, v - 7) ** 2 + Math.max(0, -9 - v) ** 2); }); for (const id of ids) for (const [k, s] of [['ow', 'white'], ['ob', 'black']]) { const q = M.ks(F[id].mix, i); e += (M.outside(M.layerR(q[0], q[1], M.inside(M.SUB[s][i]), 1)) - F[id][k][i] / 100) ** 2; } return e; };
      let b = null; for (const p of [-4, -2, 0, 2]) for (const q of [-4, -2, 0, 2]) { const r = M.simplexMin(cost, [p, q], 0.8, 600); if (!b || r.f < b.f) b = r; } KS.K[i] = Math.exp(b.x[0]); KS.S[i] = Math.exp(b.x[1]);
    }
    const old = M.reach(['Vermillion', 'ChromeYellow', 'UltramarineBlue'], true), lemon = M.reach(['Vermillion', 'ChromeYellowOtero', 'UltramarineBlue'], true); area.push(set.area / old.area);
    ok(vio(old) > base && vio(old) > 2 * vio(set) && pur(set) > 1.4 * pur(old) && lemon.at(142.5) > 1.5 * old.at(142.5), 'ch8 directions hold with ultramarine fitted to ' + ids);
  }
  near(Math.min(...area), 1.14, 0.01, 'ch8 lowest area under another ultramarine fit'); ok(Math.max(...area) < 1.26, 'ch8 page fit gives the largest area'); KS.K = keep.K; KS.S = keep.S;
}
if (fails.length) { console.error(fails.map(f => 'FAIL ' + f).join('\n')); console.log(`${n - fails.length}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
