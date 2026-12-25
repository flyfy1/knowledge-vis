'use strict';
// Pins the page's models against closed forms, brute force and independent recomputation, and the prose numbers
// ({=…} bindings) against values derived here. Also: copy parity, no CJK in English, the literal source numbers the
// prose quotes, registry anchors, dynamic keys, and concept ids / aliases not already taken in the atlas or the registry.
// Run: node psychology/emotion/what-makes-people-happy/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const ZMD = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');
const EMD = fs.readFileSync(path.join(DIR, 'content.en.md'), 'utf8');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (key, want) => ok(`binding ${key}`, B[key] === want, `${key} = ${B[key]}, expected ${want}`);
const has = (name, s) => ok(name, ZMD.includes(s) && EMD.includes(s.en || s), s);
const lg = Math.log2;

/* helpers */
near('Phi(1.96)', M.Phi(1.96), 0.9750021, 2e-7);
near('PhiInv(0.1)', M.PhiInv(0.1), -1.2815516, 1e-6);

/* ch2: log curve */
{
  near('ch2 ladder at $50k = 6', M.ladder(50000), 6, 1e-12);
  for (const y of [12000, 37000, 250000]) near(`ch2 each doubling adds b (y=${y})`, M.ladder(2 * y) - M.ladder(y), 0.5, 1e-12);
  near('ch2 gain 20k+10k = 0.5·log2(1.5)', M.raiseGain(20000, 10000), 0.5 * lg(1.5), 1e-12);
  near('ch2 same gain needs 5× the raise at 5× the income', M.raiseGain(100000, M.sameGainRaise(20000, 10000, 100000)), M.raiseGain(20000, 10000), 1e-12);
  near('ch2 offsetRatio inverts ratioWorth', M.offsetRatio(M.ratioWorth(1.4)), 1.4, 1e-12);
  eq('ch2.b', '0.5'); eq('ch2.l25', '5.5'); eq('ch2.l100', '6.5');
  eq('ch2.g20', (0.5 * lg(1.5)).toFixed(2)); eq('ch2.g100', (0.5 * lg(1.1)).toFixed(2));
  eq('ch2.eq', '50,000'); eq('ch2.ratio', (lg(1.5) / lg(1.1)).toFixed(1));
  eq('ch2.ineq', (6 + 0.25 * (lg(0.4) + lg(3.6))).toFixed(2));
  ok('ch2 inequality lowers the average (Jensen)', Number(B['ch2.ineq']) < Number(B['ch2.l100']));
  eq('ch6.sf', (0.5 * lg(1.4)).toFixed(2));
}

/* ch3: plateau and resolution */
{
  // brute force over quantiles against the closed forms
  const N = 20000, qs = Array.from({ length: N }, (_, i) => (i + 0.5) / N);
  for (const P of [{}, { qU: 0 }, { qU: 0.35, s: 0.4 }, { s: 0.1, uq: 0.05 }]) {
    for (const y of [20000, 60000, 100000, 300000]) {
      const H = qs.map(q => M.hAt(q, y, P)), u = M.PhiInv(Object.assign({}, M.CH3, P).uq);
      near(`ch3 mean by quadrature ${JSON.stringify(P)} y=${y}`, H.reduce((a, b) => a + b, 0) / N, M.meanH(y, P), 2e-3);
      near(`ch3 bad share by counting ${JSON.stringify(P)} y=${y}`, H.filter(h => h < u).length / N, M.badShare(y, P), 2e-4);
    }
  }
  ok('ch3 bad share flat above $100k when qU ≥ uq', Math.abs(M.badShare(120000) - M.badShare(480000)) < 1e-12);
  ok('ch3 bad share keeps falling when qU = 0', M.badShare(400000, { qU: 0 }) < M.badShare(100000, { qU: 0 }) - 0.03);
  near('ch3 mean slope above $100k = s(1 − qU)', M.meanH(200000) - M.meanH(100000), 0.25 * 0.8, 1e-12);
  const pc = x => (x * 100).toFixed(0);
  eq('ch3.b25', pc(M.Phi(M.PhiInv(0.1) + 0.5))); eq('ch3.b50', pc(M.Phi(M.PhiInv(0.1) + 0.25))); eq('ch3.b100', '10'); eq('ch3.b400', '10');
  eq('ch3.m', (0.25 * 2 * 0.8).toFixed(2)); eq('ch3.m0', (0.25 * 2).toFixed(2));
}

/* ch4: relative income */
{
  for (const g of [0, 0.3, 0.5, 1]) {
    const P = { g };
    near(`ch4 only me doubling adds b (g=${g})`, M.relU(2, 1, P) - M.relU(1, 1, P), 0.5, 1e-12);
    near(`ch4 everyone doubling adds b(1−g) (g=${g})`, M.relU(2, 2, P) - M.relU(1, 1, P), 0.5 * (1 - g), 1e-12);
    near(`ch4 period gain over ×4 (g=${g})`, M.relSlopes(P).period, M.relU(4, 4, P) - M.relU(1, 1, P), 1e-12);
  }
  ok('ch4 world reference keeps the cross-country slope at b', M.relSlopes({ g: 1, ref: 'world' }).across === 0.5);
  eq('ch4.own', '0.50'); eq('ch4.all', '0.25'); eq('ch4.per', '0.50'); eq('ch4.per1', '0.00'); eq('ch4.per0', '1.00');
}

/* ch5: adaptation */
{
  const S = M.adaptStats({});
  for (const t of [0, 1, 12, 24, 60]) near(`ch5 step response closed form t=${t}`, S.H[t], 0.3 + 0.7 * Math.exp(-t / 12), 1e-12);
  near('ch5 half-life = τ ln 2', S.half, 12 * Math.LN2, 1e-12);
  const D = M.adaptStats({ pattern: 'down', lam: 2 });
  near('ch5 loss with λ = 2 starts at −(ρ + (1 − ρ)λ)', D.now, -(0.3 + 0.7 * 2), 1e-12);
  near('ch5 loss decays like the gain (λ = 2)', D.H[24] / D.H[0], 1 - (1 - (0.3 + 1.4 * Math.exp(-2)) / 1.7), 1e-12);
  // raises: superposition of four quarter-steps at 0, 12, 24, 36 months
  const R = M.adaptStats({ pattern: 'raises', rho: 0 });
  near('ch5 raises with ρ = 0 at month 60 by superposition', R.H[60], 0.25 * [60, 48, 36, 24].reduce((a, t) => a + Math.exp(-t / 12), 0), 1e-12);
  eq('ch5.y1', (100 * (0.3 + 0.7 * Math.exp(-1))).toFixed(0)); eq('ch5.y2', (100 * (0.3 + 0.7 * Math.exp(-2))).toFixed(0));
  eq('ch5.half', (12 * Math.LN2).toFixed(1)); eq('ch5.down', '−1.7');
  eq('ch5.end0', Math.exp(-5).toFixed(2)); eq('ch5.end', (0.3 + 0.7 * Math.exp(-5)).toFixed(2));
  eq('ch5.r60', (0.25 * [60, 48, 36, 24].reduce((a, t) => a + Math.exp(-t / 12), 0)).toFixed(2));
}

/* ch6: intermittent burden, independent recomputation */
{
  ok('ch6 on-days share is exactly d over a period', [0.1, 0.3, 0.5, 0.7, 0.9].every(d => { let k = 0; for (let t = 0; t < 10; t++) if (M.isOn(t, d)) k++; return k === Math.round(10 * d); }));
  const sim = (P) => { // my own loop, written apart from models.js
    const a = 1 - Math.exp(-1 / P.tau); let ri = 0, rc = 0; const Hi = [], Hc = [];
    for (let t = 0; t <= 730; t++) {
      const on = Math.floor(((t % 10) + 1) * P.d + 1e-9) > Math.floor((t % 10) * P.d + 1e-9), xi = on ? -1 : 0, xc = -P.d;
      const di = xi - ri, dc = xc - rc;
      Hi.push(P.rho * xi + (1 - P.rho) * (di >= 0 ? di : P.lam * di)); Hc.push(P.rho * xc + (1 - P.rho) * (dc >= 0 ? dc : P.lam * dc));
      ri += di * a; rc += dc * a;
    }
    const avg = h => h.slice(631).reduce((s, v) => s + v, 0) / 100;
    return { i: avg(Hi), c: avg(Hc) };
  };
  for (const P of [{ rho: 0.3, tau: 30, lam: 2, d: 0.3 }, { rho: 0, tau: 60, lam: 1.5, d: 0.6 }]) {
    const mine = sim(P), theirs = M.burden(P);
    near(`ch6 intermittent average ${JSON.stringify(P)}`, theirs.avgI, mine.i, 1e-12);
    near(`ch6 constant average ${JSON.stringify(P)}`, theirs.avgC, mine.c, 1e-12);
  }
  // λ = 1: in periodic steady state the deviations sum to zero, so both averages are ρ × mean burden
  near('ch6 λ = 1: intermittent average = ρ × mean', M.burden({ lam: 1 }).avgI, -0.3 * 0.3, 1e-6);
  near('ch6 constant average = ρ × mean', M.burden({}).avgC, -0.3 * 0.3, 1e-9);
  const Bd = M.burden({});
  eq('ch6.c', '−0.09'); eq('ch6.i', M.fmt(sim({ rho: 0.3, tau: 30, lam: 2, d: 0.3 }).i, 2)); eq('ch6.i1', '−0.09');
  eq('ch6.x', M.fmt(Bd.avgI / Bd.avgC, 1)); eq('ch6.bad', M.fmt(Bd.badDay, 2));
  ok('ch6 λ > 1 makes the intermittent burden worse', Bd.avgI < Bd.avgC - 0.1);
}

/* ch8: peak–end */
{
  const P0 = M.peakEnd({}), P1 = M.peakEnd({ tail: 3 });
  near('ch8 base area by trapezoids', P0.area, 3 * 3.5 + 3 * 6.5 + 2 * 7.5, 1e-12);
  // a fine Riemann sum of the piecewise-linear curve
  const interp = (k, x) => { for (let i = 1; i < k.length; i++) if (x <= k[i][0]) { const [x0, y0] = k[i - 1], [x1, y1] = k[i]; return y0 + (y1 - y0) * (x - x0) / (x1 - x0); } return k[k.length - 1][1]; };
  let s = 0; const N = 110000; for (let i = 0; i < N; i++) s += interp(P1.k, (i + 0.5) * 11 / N) * 11 / N;
  near('ch8 tail area by Riemann sum', P1.area, s, 1e-6);
  ok('ch8 longer and more painful, remembered as better', P1.area > P0.area && P1.mem < P0.mem);
  near('ch8 w = 0 gives the time average', M.peakEnd({ tail: 3, w: 0 }).mem, P1.area / 11, 1e-12);
  eq('ch8.a0', '45'); eq('ch8.a1', '58.5'); eq('ch8.pe0', '7.5'); eq('ch8.pe1', '5.0'); eq('ch8.up', '30');
  eq('ch8.avg0', (45 / 8).toFixed(1)); eq('ch8.avg1', (58.5 / 11).toFixed(1));
}

/* diagram numbers and literal source numbers in the prose */
{
  eq('dg.lottery.a', '4.00'); eq('dg.lottery.b', '3.82'); eq('dg.lottery.c', '2.96');
  const svg = fs.readFileSync(path.join(DIR, 'figures', 'dg-lottery.html'), 'utf8');
  const widths = [...svg.matchAll(/<rect x="96" y="\d+" width="([\d.]+)"/g)].map(m => Number(m[1]));
  ok('dg-lottery bars to scale (50 units per point)', widths.length === 3 && [M.BCJ.winners, M.BCJ.controls, M.BCJ.victims].every((v, i) => Math.abs(widths[i] - v * 50) < 0.6), widths.join(','));
  const pie = fs.readFileSync(path.join(DIR, 'figures', 'dg-pie.html'), 'utf8');
  const a = 126 * Math.PI / 180; // 50% + 10% of the circle from the top
  ok('dg-pie 10% slice ends at 216° from the top', pie.includes(`${(100 + 80 * Math.cos(a)).toFixed(2)} ${(120 + 80 * Math.sin(a)).toFixed(2)}`));
  for (const s of ['7.5 万美元', '四十五万', '22 位', '29 位', '2.9013', '40%', '1978', '2023']) ok(`zh prose quotes ${s}`, ZMD.includes(s));
  for (const s of ['$75,000', '450,000', '33,000', '22 major winners', '29 people paralysed', '2.9013', '1.7 million']) ok(`en prose quotes ${s}`, EMD.includes(s));
  ok('model constants match the quoted sources', M.KD.plateau === 75000 && M.CH3.k === 100000 && M.CH3.qU === 0.2 && M.SF.ratio === 1.4 && M.COLD.long - M.COLD.short === 30);
}

/* copy parity, English hygiene, keys */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('copy parity: same keys in zh and en', zk.join('|') === ek.join('|'), zk.filter(k => !(k in E)).concat(ek.filter(k => !(k in Z))).join(', '));
  const cjk = ek.filter(k => /[㐀-鿿　-〿＀-￯]/.test(E[k]));
  ok('no CJK in English copy', cjk.length === 0, cjk.slice(0, 5).join(', '));
  const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  for (const [p, vs] of Object.entries(PJ.dynamicKeys)) for (const v of vs) ok(`dynamic key ${p}.${v}`, Z[`${p}.${v}`] != null && E[`${p}.${v}`] != null);
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  for (const m of app.matchAll(/\bt\('([a-z0-9]+\.[a-z0-9.]*[a-z0-9])'/g)) ok(`app.js key ${m[1]} exists`, Z[m[1]] != null && E[m[1]] != null);
  for (const m of app.matchAll(/#(c\d[A-Za-z0-9]+)/g)) ok(`app.js id ${m[1]} exists in a figure`, fs.readdirSync(path.join(DIR, 'figures')).some(f => fs.readFileSync(path.join(DIR, 'figures', f), 'utf8').includes(`id="${m[1]}"`)));
}

/* registry: anchors exist, ids and aliases are new */
{
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  ok('at most 5 concepts plus a frontier', R.concepts.length <= 6 && /frontier/.test(R.concepts[R.concepts.length - 1].id));
  for (const c of R.concepts) ok(`anchor ${c.anchor} is a chapter`, ZMD.includes(`{${c.anchor}}`) && EMD.includes(`{${c.anchor}}`));
  ok('title = hero heading', ZMD.includes(`# ${R.title.zh} {#hero}`) && EMD.includes(`# ${R.title.en} {#hero}`));
  const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'atlas', 'data.js'), 'utf8'), ctx);
  const nodes = ctx.window.ATLAS.nodes, taken = new Map();
  const SLUG = path.basename(DIR), own = nd => String(nd.source).startsWith('../' + path.relative(ROOT, DIR) + '/');
  for (const nd of nodes.filter(nd => !own(nd))) for (const a of [...((nd.aliases || {}).zh || []), ...((nd.aliases || {}).en || [])]) taken.set(a.toLowerCase(), nd.id);
  const siteConcepts = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')).concepts;
  for (const [id, sc] of Object.entries(siteConcepts)) if (sc.page !== SLUG) for (const a of [...((sc.aliases || {}).zh || []), ...((sc.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const titles = ['zh', 'en'].map(l => { const p = path.join(ROOT, 'atlas', 'details', `titles.${l}.js`); return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : ''; }).join('\n');
  for (const c of R.concepts) {
    ok(`concept id ${c.id} is held by no other page in the atlas`, nodes.filter(nd => nd.id === c.id).every(own));
    ok(`concept id ${c.id} is not in titles.*.js`, !titles.includes(`"${c.id}"`) && !titles.includes(`'${c.id}'`));
    ok(`concept id ${c.id} is registered to this page in site-registry.json`, (siteConcepts[c.id] || {}).page === SLUG);
    for (const a of [...c.aliases.zh, ...c.aliases.en]) ok(`alias "${a}" not taken`, !taken.has(a.toLowerCase()), taken.get(a.toLowerCase()));
  }
  for (const id of ['prospect-theory-loss-aversion', 'exp-log', 'regression-correlation', 'mean-vs-median-long-tail', 'behavioural-replication-record']) ok(`linked atlas id ${id} exists`, nodes.some(nd => nd.id === id));
}

console.log(`${n - fails}/${n} model checks passed`);
if (fails) process.exit(1);
