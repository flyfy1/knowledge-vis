'use strict';
// Checks the page's models against published values and separate calculations written here, then the prose numbers,
// the figures drawn to scale, copy parity and REGISTRY.json.
// Run: node food/drinks/why-soda-fizzes/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `got ${a}, expected ${b} ± ${tol}`);
const text = l => Object.values(l).join('\n');

/* Henry's law: values not used to build the model */
{
  for (const [T, v] of [[0, 1.60], [5, 1.37], [10, 1.17], [15, 1.01]]) near(`Florida table 2, ${T} °C, 1 atm`, M.hold(T) / M.VOL, v, 0.02);
  for (const [T, v] of [[0, 5.96], [5, 5.09], [10, 4.37], [15, 3.77]]) near(`Florida table 2, ${T} °C, 40 psi`, M.kH(T) * 3.72 * M.ATM / M.VOL, v, 0.06);
  near('Liger-Belair 2021, water at 20 °C', M.kH(20), 1.7, 0.05);
  // Lange's handbook, g per litre at 1 atm (measured values, unlike the Florida table, which is itself Henry's law): 3 % low at 4 °C, as the text says
  for (const [T, v, d] of [[4, 2.871, 0.035], [10, 2.318, 0.02], [20, 1.688, 0.035], [25, 1.449, 0.05]]) near(`Lange, ${T} °C`, M.hold(T) / v, 1, d);
  near('Lange, 4 against 20 °C', 2.871 / 1.688, 1.7, 0.01); ok('text: 3 % low at 4 °C', Math.round(100 * (2.871 / M.hold(4) - 1)) === 3); near('Kuntzleman 2021, mol/(L bar) at 25 °C', M.kH(25) / 44.01, 0.0336, 0.0006);
  // the review's 1.9 g/(L atm) at 12 °C is for a drink with alcohol: ours, for water, is higher
  ok('water keeps more than champagne', M.kH(12) * M.ATM > 1.9);
}
/* ch2: the gas is shared so that nothing is lost and Henry's law holds */
{
  let w = 0, bad = 0; const seen = new Set();
  for (let v = 0; v <= 4.5; v += 0.5) for (let T = 0; T <= 30; T++) {
    const b = M.bottle(v, T); seen.add(b.kind); w = Math.max(w, Math.abs(b.inDrink + 0.05 * b.P * 44.01 / (0.0831446 * (T + 273.15)) - v * 1.96), Math.abs(b.inDrink - M.kH(T) * b.P));
    if (T && v && b.P <= M.bottle(v, T - 1).P) bad++; if (b.kind === 'push' && !(b.P > M.ATM && b.inDrink > M.hold(T))) bad++; if (b.kind === 'quiet' && b.inDrink > M.hold(T)) bad++;
  }
  ok('gas conserved', w < 1e-9, w); ok('warmer is higher; the sentence fits', bad === 0, bad); ok('all outcomes', seen.size === 3);
  const psi = 14.504, lo = (M.bottle(3.5, 20).P - M.ATM) * psi, hi = (M.bottle(4, 20).P - M.ATM) * psi; ok('Missouri can, opening 50 psi: model within 20 %', hi > 40 && hi < 60 && lo > 40, [lo, hi].join());
  near('Missouri can, one night in the fridge 24 psi', (M.bottle(4, 20).P - M.bottle(4, 4).P) * psi, 24, 3);
  near('50 psi', 50 / psi, 3.4, 0.06); near('24 psi', 24 / psi, 1.7, 0.06); near('3.5 psi', 3.5 / psi, 0.24, 0.005); near('fourteen times', 50 / 3.5, 14, 0.5);
}
/* ch4: critical radius against published ones; the sentence at every setting */
{
  const rc = (sig, c, k) => 2 * sig / ((c / k - 1) * 1e5) * 1e6;
  near('Liger-Belair 2021, lager 6 °C (his inputs, this formula)', rc(0.043, 5.2, 2.4), 0.7, 0.05); near('Kuntzleman 2021, 6 g/L at 25 °C', M.survive(1, 25, 6).rc, 0.5, 0.05); near('skin, 1 µm', M.lap(1), 1.44, 1e-9); near('skin, 0.1 µm', M.lap(0.1), 14.4, 1e-9);
  near('Kuntzleman: Mentos fall silent at 3.2 ± 0.4 g/L', M.stops(1.9, 20), 3.2, 0.4);
  let bad = 0; const seen = new Set();
  for (let e = -20; e <= 20; e++) for (let T = 0; T <= 30; T += 2) for (let c = 1; c <= 8; c += 0.5) {
    const r = Math.pow(10, e / 20), q = M.survive(r, T, c); seen.add(q.kind);
    if (q.kind === 'grow' && !(q.have > q.need)) bad++; if (q.kind === 'shrink' && !(q.have < q.need && q.have > M.ATM)) bad++; if (q.kind === 'flat' && q.have > M.ATM) bad++; if (q.kind !== 'edge' && !(q.ms > 0 && isFinite(q.ms))) bad++; if (q.rc < Infinity && Math.abs(M.stops(q.rc, T) - c) > 1e-9) bad++;
  }
  ok('sentence fits', bad === 0, bad); ok('all outcomes', seen.size === 4, [...seen].join());
  // a pit of 2 µm in fresh cola is alive cold or warm (ch8)
  ok('Mentos pit lives, 0 to 30 °C', Array.from({ length: 31 }, (_, T) => M.survive(2, T, 6.5).kind).every(k => k === 'grow'));
  // doubling time of a large bubble by the textbook law r² = r0² + 2·D·x·t (no skin): 100 µm would take 3·r0²/(2·D·x)
  { const c = 6.5, T = 20, x = (c - M.hold(T)) / (M.gas(T) * M.ATM); near('slow growth law', M.survive(100, T, c).ms / 1000, 3 * 1e-8 / (2 * M.D * x), 0.03 * 3 * 1e-8 / (2 * M.D * x)); }
}
/* ch5: against published counts and rates, and a separate derivation */
{
  const V = (c, T, h) => 4 / 3 * Math.PI * Math.pow(M.rise(c, T, h).r, 3);
  near('beer to champagne, bubble volume (Liger-Belair 2021: about 0.4)', V(5.2, 6, 10) / V(8, 10, 10), 0.4, 0.06);
  const N = 100 * (8 - M.hold(10)) / (M.gas(10) * M.ATM) * 1000 / V(8, 10, 7.4); ok('champagne flute, about a million bubbles', N > 0.8e6 && N < 1.6e6, N);
  // own derivation: Stokes rise and a thin layer around the bubble give dR/dt = 0.991·D^(2/3)·(g/18ν)^(1/3)·x
  const own = (c, T, h, nu) => { const x = (c - M.hold(T)) / (M.gas(T) * M.ATM), k = 0.991 * Math.pow(2e-9, 2 / 3) * Math.cbrt(9.81 / (18 * nu)) * x, a = 2 * 9.81 / (9 * nu); return Math.cbrt(3 * k * h / 100 / a) * 1000; };
  near('own derivation, champagne', own(8, 10, 7.4, 1.6e-6) / M.rise(8, 10, 7.4).r, 1, 0.15);
  near('volume in step with distance', V(6.5, 4, 20) / V(6.5, 4, 10), 2, 1e-9); near('26 % wider', Math.cbrt(2), 1.26, 0.001); near('10 cm of water is 1 %', M.rise(6.5, 4, 10).lift, 1, 0.05);
}
/* ch6: gas is conserved, more bubbles means more foam, waiting means less; time step halved */
{
  let bad = 0; const seen = new Set();
  for (let w = 0; w <= 10; w++) for (let e = 2; e <= 7; e++) { const o = M.opened(Math.pow(10, e), w); seen.add(o.kind); if (e > 2 && o.peak < M.opened(Math.pow(10, e - 1), w).peak - 1e-9) bad++; if (w && o.peak > M.opened(Math.pow(10, e), w - 1).peak + 1e-9) bad++; if (o.pct5 > 100.0001 || o.pct5 < 0) bad++; if (Math.abs(o.P - M.bottle(3.5, 20).P) > 1e-12) bad++; if ((o.kind === 'spill') !== (o.peak > 25)) bad++; }
  ok('order and sentence', bad === 0, bad); ok('all outcomes', seen.size === 3, [...seen].join());
  const most = M.opened(1e7, 0), full = most.excess / (M.gas(20) * M.ATM) * 1000; ok('foam never exceeds the gas there is', most.peak <= full + 1e-6, [most.peak, full].join());
  near('small bubbles rise by Stokes', M.speed(10e-6), 2 * 9.81 * 1e-10 / 9e-6, 1e-6); ok('large ones are slower than Stokes', M.speed(300e-6) < 0.5 * 2 * 9.81 * 9e-8 / 9e-6);
}
/* ch11: the 1994 champagne test, not used to build the model */
{
  near('champagne, 500 mL left: 4 atm', Number(B['ch11.ch500']), 4, 0.25); near('champagne, 250 mL left: 2 atm', Number(B['ch11.ch250']), 2, 0.25);
  let bad = 0; const seen = new Set();
  for (let l = 10; l <= 90; l += 10) for (let T = 0; T <= 30; T += 2) for (let k = 0; k <= 6; k++) { const q = M.flat(l, T, k); seen.add(q.kind); if (q.bars.some((x, i) => i && x >= q.bars[i - 1])) bad++; if (Math.abs(q.keep / 100 - Math.pow(q.each / 100, k)) > 1e-9) bad++; if (q.kind === 'flat' && q.c > q.floor + 1e-9) bad++; if (q.kind !== 'flat' && q.c <= q.floor) bad++; if (l > 10 && k && q.c <= M.flat(l - 10, T, k).c) bad++; }
  ok('order and sentence', bad === 0, bad); ok('all outcomes', seen.size === 3);
}
/* the trial's arithmetic; figures drawn to scale */
{
  ok('almost seven times', 3.45 / 0.51 > 6.5 && 3.45 / 0.51 < 7);
  const fig = f => fs.readFileSync(path.join(DIR, 'figures', f), 'utf8');
  for (const f of ['dg-measure.html', 'dg-tap.html']) { const r = [...fig(f).matchAll(/width="([\d.]+)"[^>]*data-v="([\d.]+)"/g)]; ok(f + ' bars', r.length >= 2 && r.every(m => Math.abs(m[1] - 96 * m[2]) < 0.06), r.map(m => m[1]).join()); }
  { const s = fig('dg-hiss.html'), w = k => Number(s.match(new RegExp(`width="([\\d.]+)"[^>]*data-k="${k}"`))[1]), q = M.bottle(3.5, 20); near('dg-hiss, space', w('out') / 340, q.share, 0.001); near('dg-hiss, can stay', w('keep') / (w('keep') + w('extra')), M.hold(20) / q.inDrink, 0.001); near('dg-hiss, same drink', w('in'), w('keep') + w('extra'), 0.11); }
  { const r = [...fig('dg-pits.html').matchAll(/r="([\d.]+)" data-r/g)].map(m => m[1] / 22); ok('dg-pits circles', r.length === 3 && Math.abs(r[0] - 0.52) < 0.01 && Math.abs(r[1] - 1.07) < 0.01 && Math.abs(r[2] - 1.9) < 0.01, r.join()); }
  for (const [k, v] of Object.entries(B)) ok('binding ' + k, /^−?[\d.,]+$/.test(v), v);
}
/* copy parity, wording, links, REGISTRY */
{
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort(); ok('same keys', JSON.stringify(kz) === JSON.stringify(ke), kz.filter(k => !ke.includes(k)).concat(ke.filter(k => !kz.includes(k))).join());
  const vars = s => (s.match(/\{\w+\}/g) || []).sort().join(); for (const k of kz) if (E[k] != null) ok('same placeholders ' + k, vars(Z[k]) === vars(E[k]), k);
  ok('never cap it, in both', /never put the cap back on/.test(text(E)) && /瓶口绝不能再盖上/.test(text(Z)));
  const src = ['zh', 'en'].map(l => fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8')).join('\n'); ok('no link to held pages', !/how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad|how-kidneys-clean-blood|how-digestion-works/.test(src));
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), P = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8')), html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  ok('slugs agree', R.slug === P.slug && R.path === P.path); for (const c of R.concepts) ok('anchor exists ' + c.id, html.includes(`id="${c.anchor.slice(1)}"`)); for (const [l, T] of [['zh', Z], ['en', E]]) { ok('REGISTRY desc = front matter, ' + l, R.desc[l] === T['doc.desc'], T['doc.desc']); ok('REGISTRY title is the heading, ' + l, Object.values(T).includes(R.title[l])); }
  ok('English description at most 160 characters', R.desc.en.length <= 160, R.desc.en.length);
}
console.log(`${n - fails}/${n} model checks passed`);
process.exit(fails ? 1 : 0);
