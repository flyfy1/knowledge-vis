'use strict';
// Re-derives the essay's numbers independently of models.js where possible (closed forms, a separate simulation loop),
// checks that the models agree, that the built copy states the bound values, that lab slider defaults match the
// "default" numbers in the prose, and that no Chinese sits in the scripts.
// Run: node history/economy/why-the-industrial-revolution-started-in-britain/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const dir = path.join(__dirname, '..');
const M = require(path.join(dir, 'models.js'));
const B = require(path.join(dir, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(dir, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const { unprefill } = require(path.join(dir, '../../../scripts/lib/prefill.cjs'));
const html = unprefill(fs.readFileSync(path.join(dir, 'index.html'), 'utf8'), Z);

let n = 0, fails = 0;
const near = (a, b, tol) => Math.abs(a - b) <= tol;
function ok(name, cond) { n++; if (!cond) { fails++; console.error('FAIL ' + name); } }
function eq(name, got, want) { n++; if (got !== want) { fails++; console.error(`FAIL ${name}: got ${got}, want ${want}`); } }
function says(C, key, phrase) { n++; if (!C[key] || !C[key].includes(phrase)) { fails++; console.error(`FAIL prose ${key} should contain "${phrase}"`); } }
const slider = id => { const m = html.match(new RegExp(`id="${id}" min="([^"]+)" max="([^"]+)" step="([^"]+)" value="([^"]+)"`)); if (!m) throw new Error('no slider ' + id); return { min: +m[1], max: +m[2], step: +m[3], value: +m[4] }; };
const fx = (x, d) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(d);

/* ── ch1: Malthus. A separate loop with the same rules, plus closed forms ── */
{
  const beta = 0.4, eta = 0.05, nMax = 1.5;
  ['c1J', 'c1G', 'c1E'].forEach((id, i) => eq('ch1 slider default ' + id, slider(id).value, [50, 0.05, 0.05][i]));
  function sim(jump, gA) {
    const nStar = 100 * (Math.pow(1 + gA / 100, 1 / beta) - 1);
    let lnA = (nStar / 100) / eta, lnL = 0; const ys = [], Ls = [];
    for (let t = 0; t <= 300; t++) {
      if (t === 20) lnA += Math.log(1 + jump / 100);
      const lnY = lnA - beta * lnL; ys.push(Math.exp(lnY)); Ls.push(Math.exp(lnL));
      const nn = Math.max(-3, Math.min(nMax, 100 * eta * lnY));
      lnA += Math.log(1 + gA / 100); lnL += Math.log(1 + nn / 100);
    }
    return { ys, Ls };
  }
  const s = sim(50, 0.05), base = s.ys[19];
  const half = s.ys.findIndex((y, t) => t >= 20 && Math.log(y / base) <= Math.log(s.ys[20] / base) / 2) - 20;
  eq('ch1 peak', B['ch1.peak'], (100 * (s.ys[20] / base - 1)).toFixed(0));
  eq('ch1 half-life', B['ch1.half'], String(half));
  eq('ch1 end above subsistence', B['ch1.end'], (100 * (s.ys[300] - 1)).toFixed(1));
  eq('ch1 population ×', B['ch1.pop'], s.Ls[300].toFixed(1));
  eq('ch1 pure jump population', B['ch1.popJ'], Math.pow(1.5, 1 / beta).toFixed(1));
  eq('ch1 escape threshold closed form', B['ch1.thr'], (100 * (Math.pow(1 + nMax / 100, beta) - 1)).toFixed(2));
  // linearised half-life ln2/(βη) ≈ 35 years: the discrete model should be in that neighbourhood
  ok('ch1 half-life near linearised value', near(half, Math.log(2) / (beta * eta), 8));
  const z = M.malthusSummary({ jump: 50, gA: 0 });
  ok('ch1 gA = 0 ends at subsistence', z.endPct < 1);
  ok('ch1 above threshold escapes, below does not', M.malthusSummary({ jump: 0, gA: 0.65 }).escape && !M.malthusSummary({ jump: 0, gA: 0.55 }).escape);
  ok('ch1 pre-industrial progress (0.05–0.15%) far below threshold', 0.15 < M.escapeThreshold() / 3);
  says(Z, 'ch1.p4', '2.8 倍'); says(E, 'ch1.p4', '2.8 times');
}

/* ── ch2: Maddison ratio ── */
eq('ch2 ratio 1820', B['f.ratio1820'], (1706 / 600).toFixed(1));
ok('ch2 "two or three times"', 1706 / 600 > 2 && 1706 / 600 < 3);

/* ── ch3: machine calculator, closed forms with the machine definitions ── */
{
  const ret = (S, E, K, w, pK, pE) => 100 * (w * S - pE * E) / (pK * K) - 10;
  eq('ch3 jenny England', B['ch3.jEn'], ret(40, 0, 100, 1, 1, 1).toFixed(0));
  eq('ch3 engine England', B['ch3.eEn'], ret(60, 25, 150, 1, 1, 1).toFixed(1));
  eq('ch3 jenny France', B['ch3.jFr'], ret(40, 0, 100, 0.45, 1.25, 2.5).toFixed(1));
  eq('ch3 engine France', B['ch3.eFr'], fx(ret(60, 25, 150, 0.45, 1.25, 2.5), 0));
  eq('ch3 jenny Jiangnan', B['ch3.jCn'], fx(ret(40, 0, 100, 0.25, 1.2, 3.5), 1));
  eq('ch3 engine Jiangnan', B['ch3.eCn'], fx(ret(60, 25, 150, 0.25, 1.2, 3.5), 0));
  eq('ch3 break-even wage', B['ch3.beEn'], ((150 * 0.15 + 25) / 60).toFixed(2));
  ok('ch3 break-even really breaks even', near(M.machineReturn('engine', M.breakEvenWage('engine', 1, 1), 1, 1), M.RATE, 1e-9));
  ok('ch3 France jenny just below the rate', M.machineReturn('jenny', 0.45, 1.25, 2.5) < M.RATE && M.machineReturn('jenny', 0.45, 1.25, 2.5) > M.RATE - 1);
  ok('ch3 only ratios matter', near(M.machineReturn('engine', 2, 2, 2), M.machineReturn('engine', 1, 1, 1), 1e-9));
  ['c3W', 'c3K', 'c3E'].forEach((id, i) => eq('ch3 slider default = England ' + id, slider(id).value, [1, 1, 1][i]));
  says(Z, 'ch3.p5', '略低于利率');
}

/* ── ch7: engines ── */
{
  const J = 1.3558179, kg = 84 * 0.45359237, heat = kg * 30e6;
  const eff = duty => 100 * duty * 1e6 * J / heat;
  const lb = duty => 84 * 1.98e6 / (duty * 1e6);
  const tons = duty => lb(duty) * 10 * 8760 / 2240;
  eq('ch7 Newcomen efficiency', B['ch7.effN'], eff(5.6).toFixed(2));
  eq('ch7 Watt efficiency', B['ch7.effW'], eff(21).toFixed(1));
  eq('ch7 Cornish 1840s efficiency', B['ch7.eff44'], eff(60).toFixed(0));
  eq('ch7 Newcomen lb/hp-h', B['ch7.lbN'], lb(5.6).toFixed(0));
  eq('ch7 Newcomen tons', B['ch7.tonN'], (Math.round(tons(5.6) / 10) * 10).toLocaleString('en-US'));
  eq('ch7 Watt tons', B['ch7.tonW'], String(Math.round(tons(21) / 10) * 10));
  eq('ch7 saving vs Newcomen at £0.5', B['ch7.saved'], ((tons(5.6) - tons(21)) * 0.5).toFixed(0));
  eq('ch7 royalty = a third', B['ch7.roy'], ((tons(5.6) - tons(21)) * 0.5 / 3).toFixed(0));
  eq('ch7 Carnot at 100 °C / 40 °C', B['ch7.carN'], (100 * (1 - 313.15 / 373.15)).toFixed(0));
  eq('ch7 Carnot at 140 °C', B['ch7.car44'], (100 * (1 - 313.15 / 413.15)).toFixed(0));
  eq('ch7 Cornish improvement 1814–1844', B['ch7.imp14'], (100 * (Math.pow(60 / 20, 1 / 30) - 1)).toFixed(1));
  eq('ch7 improvement 1769–1844', B['ch7.impAll'], (100 * (Math.pow(60 / 5.6, 1 / 75) - 1)).toFixed(1));
  ok('ch7 law "more than tenfold"', 60 / 5.6 > 10);
  ok('ch7 Newcomen "under 1%"', eff(5.6) < 1);
  ok('ch7 Watt "about four times" Newcomen', 21 / 5.6 > 3.4 && 21 / 5.6 < 4.4);
  ok('ch7 Cornish 1814→1840s "roughly tripled"', 60 / 20 === 3);
  ok('ch7 every engine below its Carnot ceiling', M.ENGINES.every(e => M.efficiency(e.duty) < M.carnot(e.steam)));
  eq('ch7 coal price slider default', slider('c7P').value, 0.5);
  eq('ch7 price prose', B['ch7.price'], '0.5');
}

/* ── ch8: two-sector, a separate loop ── */
{
  const o = { s: 10, gM: 4, gT: 0.6, n: 0.8 };
  ['c8S', 'c8M', 'c8T', 'c8N'].forEach((id, i) => eq('ch8 slider default ' + id, slider(id).value, [o.s, o.gM, o.gT, o.n][i]));
  const gpc = t => {
    const Mt = 0.1 * Math.pow(1.04, t), Tt = 0.9 * Math.pow(1.006, t), sh = Mt / (Mt + Tt);
    return { g: 100 * ((1 + (sh * 4 + (1 - sh) * 0.6) / 100) / 1.008 - 1), sh: 100 * sh };
  };
  eq('ch8 g 1760', B['ch8.g0'], gpc(0).g.toFixed(2));
  eq('ch8 g 1800', B['ch8.g40'], gpc(40).g.toFixed(1));
  eq('ch8 g 1830', B['ch8.g70'], gpc(70).g.toFixed(1));
  eq('ch8 share 1830', B['ch8.sh70'], gpc(70).sh.toFixed(0));
  let cross = 0; while (gpc(cross).g < 1) cross++;
  eq('ch8 first year above 1%', B['ch8.cross'], String(1760 + cross));
  ok('ch8 "barely visible for forty years"', gpc(40).g < 1);
}

/* ── ch9: Engels' pause accounting ── */
eq('ch9 share ratio', B['ch9.ratio'], (1.12 / 1.46).toFixed(2));
eq('ch9 share fall', B['ch9.fall'], (100 * (1 - 1.12 / 1.46)).toFixed(0));
{
  // the diagram is drawn to scale: y = 170 − 2.8·(index − 100)
  const svg = fs.readFileSync(path.join(dir, 'figures/dg-engels.html'), 'utf8');
  ok('ch9 diagram output end at 146', svg.includes('L300,' + (170 - 2.8 * 46).toFixed(1)));
  ok('ch9 diagram wage end at 112', svg.includes('L300,' + (170 - 2.8 * 12).toFixed(1)));
}

/* ── hygiene ── */
for (const f of ['app.js', 'models.js', 'bindings.cjs']) ok(`no Chinese in ${f}`, !/[一-鿿]/.test(fs.readFileSync(path.join(dir, f), 'utf8')));
ok('en has no Chinese', !Object.values(E).some(v => /[一-鿿]/.test(v)));
ok('same keys zh/en', Object.keys(Z).length === Object.keys(E).length && Object.keys(Z).every(k => k in E));

console.log(fails ? `${fails} of ${n} checks failed` : `models OK: ${n} checks`);
process.exit(fails ? 1 : 0);
