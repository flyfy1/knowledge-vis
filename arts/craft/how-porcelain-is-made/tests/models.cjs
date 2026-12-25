'use strict';
// Model tests for "How Is Porcelain Made?". Usage: node arts/craft/how-porcelain-is-made/tests/models.cjs
const path = require('path'), fs = require('fs'), DIR = path.join(__dirname, '..'), M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
let n = 0; const fails = [], ok = (c, m) => { n++; if (!c) fails.push(m); }, near = (a, b, t, m) => ok(Math.abs(a - b) <= t, m + ': ' + a + ' against ' + b + ' ± ' + t);

/* kiln clock: Burton 1906 prints 13.90% water for kaolinite; two measured kaolins lose less because they are not pure */
near(100 * M.WATER, 13.9, 0.1, 'water in kaolinite'); near(M.KAOLINITE, 258.16, 0.05, 'molar mass'); ok(100 * M.WATER > 12.5 && 100 * M.WATER > 11.88, 'measured kaolins lose less');
near(M.kiln(1000, 0.5).left, 93.02, 0.02, 'half kaolinite'); let last = -1; for (let T = 20; T <= 1450; T += 5) { const k = M.kiln(T, 1); ok(k.gone >= last && k.gone <= k.all + 1e-9, 'water only leaves, at ' + T); last = k.gone; }
near(M.kiln(1000, 0).shrink, 5.5, 0.5, 'shrinkage at 1000 °C, 5–6%'); for (const T of [1250, 1300]) ok(M.kiln(T, 0).shrink >= 12.5 && M.kiln(T, 0).shrink <= 16, 'shrinkage at ' + T);
ok(M.BANDS.some((a, i) => M.BANDS.some((b, j) => i !== j && a[1] < b[2] && b[1] < a[2])), 'bands overlap');

/* shrinking, checked by cutting a disc into thin rings instead of using the formula */
for (const [a, t] of [[12, 12], M.WARE.hard, M.WARE.bone, M.WARE.earthenware]) { const vol = (R, h) => { let v = 0; for (let i = 0; i < 20000; i++) v += 2 * Math.PI * (R * (i + 0.5) / 20000) * (R / 20000) * h; return v; }; near(M.shrink(a, t).lost, 100 * (1 - vol(10 * (1 - a / 100), 1 - t / 100) / vol(10, 1)), 1e-6, 'volume lost, ' + a + '/' + t); near(M.shrink(a, t).make(25) * (1 - a / 100), 25, 1e-9, 'made to size'); }
near(M.shrink(12, 12).lost, 31.9, 0.05, '12% in length');

/* light: the paper gives the loss per mm and the light at 1 mm separately; at 2 mm body A was seen to pass 7.3% */
near(M.light('a', 2), 7.3, 0.05, 'body A at 2 mm'); for (const b of ['a', 'b', 'c']) { near(M.light(b, 1), M.BODY[b].T1, 1e-9, 'at 1 mm'); near(M.light(b, 0.8 + M.halving(b)), M.light(b, 0.8) / 2, 1e-9, 'halving'); ok(M.BODY[b].mix.reduce((x, y) => x + y) === 100, 'mix adds up'); }

/* glaze: solve the balance of forces by bisection and compare with the formula */
for (const [b, g] of [[7, 8], [8.5, 6], [4.75, 4], [5, 5]]) {
  const { E, nu, dT, thin } = M.GLAZE, k = E / (1 - nu), pull = L => 2 * thin * k * (L + g * 1e-6 * dT) + k * (L + b * 1e-6 * dT); let lo = -0.05, hi = 0.05; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (pull(m) > 0) hi = m; else lo = m; }
  near(M.glaze(b, g).stress, k * (lo + g * 1e-6 * dT), 1e-6, 'glaze stress ' + b + '/' + g);
}
for (const b of [4.5, 5]) { const s = -M.glaze(b, 4).stress; ok(s > 20 && s < 52, 'hard porcelain glaze squeezed by ' + s); }
for (let b = 3; b <= 10; b += 0.1) for (let g = 3; g <= 10; g += 0.1) { const s = M.glaze(b, g).stress, k = M.glazeSays(s, 40); if ((k === 'craze' && s <= 40) || (k === 'press' && s >= 0)) ok(false, 'wrong word at ' + b + '/' + g); }

/* kiln air: free energies from the same tables, and rough textbook temperatures from memory (about 1,030 °C and 1,390 °C), a check on the arithmetic and not a source */
near(M.airTemp(M.border.copper1), 1030, 25, 'CuO gives way in air'); near(M.airTemp(M.border.iron), 1390, 20, 'hematite gives way in air');
const R = 8.314462, G = { CO: -243.740, CO2: -396.288 }; near(M.lk('CO2', 1500) - M.lk('CO', 1500), -(G.CO2 - G.CO) * 1000 / (R * 1500 * Math.LN10), 0.003, 'log K from the free energies'); /* kJ/mol at 1500 K */
near(M.oxygen({ co: 1 }, 1500), -10.624, 0.001, 'equal CO and CO2 at 1500 K');
for (let T = 1000; T <= 1350; T += 25) { let p = 9; for (let i = 0; i < M.GAS.length; i++) { const o = M.air('iron', T, i); ok(o.p < p, 'less oxygen step by step at ' + T + '/' + i); p = o.p; } ok(M.air('iron', T, 0).form === 'fe3' && M.air('iron', T, 8).form === 'fe2' && M.air('copper', T, 8).form === 'cu0', 'both ends at ' + T); }

/* the two languages carry the same numbers and bindings */
const txt = l => fs.readFileSync(path.join(DIR, 'content.' + l + '.md'), 'utf8'), binds = l => (txt(l).match(/\{=[\w.]+\}/g) || []).sort().join(); ok(binds('zh') === binds('en'), 'same bindings'); ok(B['ch6.hard'] === '37' && B['ch6.eq'] === '30' && B['ch9.c'] === '1,030' && B['ch8.mm'] === '0.6', 'prose numbers ' + JSON.stringify(B));
for (const v of ['2.93%', '0.15%', '573 °C', '11.3%', '4.5', '1,062']) ok(txt('en').includes(v) && txt('zh').includes(v.replace(',', '')) , 'both languages say ' + v);
if (fails.length) { console.error(fails.map(f => 'FAIL ' + f).join('\n')); process.exit(1); } console.log(n + '/' + n + ' model checks passed');
