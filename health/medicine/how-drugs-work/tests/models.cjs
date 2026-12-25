'use strict';
// Pins the page's models against closed forms and independent recomputation, derives prose bindings,
// checks copy parity, no CJK in English, no hand-typed Chinese in index.html, and REGISTRY.json anchors.
// Run: node health/medicine/how-drugs-work/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs'));

let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (name, key, want) => ok(name, B[key] === want, `${key} = ${B[key]}, expected ${want}`);

/* helpers */
{
  ok('fmt thousands', M.fmt(12345.6, 1) === '12,345.6');
  ok('sig 2 figs', M.sig(32.258, 2) === '32');
  near('Phi(0) = 0.5', M.Phi(0), 0.5, 1e-7);
  near('PhiInv(Phi(1.3))', M.PhiInv(M.Phi(1.3)), 1.3, 1e-6);
}

/* ch1: tablet */
{
  const T = M.tablet();
  const mol = 10 / 1000 / 300;
  near('ch1 mol', T.mol, mol, 1e-12);
  near('ch1 n', T.n, mol * M.NA, 1e10);
  near('ch1 uM', T.uM, mol / 42 * 1e6, 1e-9);
  eq('ch1.n19', 'ch1.n19', '2.0');
  eq('ch1.uM', 'ch1.uM', '0.79');
}

/* ch2: occupancy */
{
  near('ch2 occ at Kd = 50%', M.occupancy({ C: 10, Kd: 10, B: 0 }).occ, 0.5, 1e-12);
  near('ch2 occ at 3*Kd = 75%', M.occupancy({ C: 30, Kd: 10, B: 0 }).occ, 0.75, 1e-12);
  const Oant = M.occupancy({ C: 30, Kd: 10, B: 9, KB: 1 });
  near('ch2 DR = 10', Oant.dr, 10, 1e-12);
  near('ch2 occ with antagonist = 3/13', Oant.occ, 3 / 13, 1e-12);
  near('ch2 Schild slope 1', M.occupancy({ B: 10, KB: 1 }).schild, 1, 1e-12);
  eq('ch2.occ10', 'ch2.occ10', '50');
  eq('ch2.occ30', 'ch2.occ30', '75');
  eq('ch2.occ90', 'ch2.occ90', '90');
  eq('ch2.dr', 'ch2.dr', '10');
}

/* ch3: operational model */
{
  const A = M.agonist();
  near('ch3 full agonist max = 30/31', A.A.max, 30 / 31, 1e-12);
  near('ch3 partial agonist max = 0.5', A.B.max, 0.5, 1e-12);
  near('ch3 partial agonist EC50 = 5 nM', A.B.ec50, 5, 1e-12);
  ok('ch3 partial agonist lowers full agonist', A.withB < A.aloneMix);
  eq('ch3.bMax', 'ch3.bMax', '50');
  eq('ch3.bEc50', 'ch3.bEc50', '5.0');
}

/* ch4: selectivity */
{
  const S = M.selectivity();
  near('ch4 TI = 20', S.TI, 20, 1e-12);
  ok('ch4 window open by default', S.open);
  ok('ch4 window closes above sdClose', !M.selectivity({ sd: S.sdClose + 0.05 }).open);
  ok('ch4 window open below sdClose', M.selectivity({ sd: S.sdClose - 0.05 }).open);
  eq('ch4.ti', 'ch4.ti', '20');
}

/* ch5: oral Bateman */
{
  const P = M.oral();
  near('ch5 F = 0.45', P.F, 0.45, 1e-12);
  near('ch5 tmax = ln(ka/k)/(ka-k)', P.tmax, Math.log(1 / (Math.LN2 / 8)) / (1 - Math.LN2 / 8), 1e-12);
  near('ch5 auc1 = F*D/CL', P.auc1, 0.45 * 100 / P.CL, 1e-9);
  ok('ch5 steady peak > steady trough', P.cmaxSS > P.cminSS);
  const Pd = M.oral({ miss: 6, double: true });
  let peak = 0; for (let t = 48; t <= 64; t += 0.05) peak = Math.max(peak, Pd.conc(t));
  ok('ch5 doubling missed dose exceeds steady peak', peak > P.cmaxSS);
  eq('ch5.F', 'ch5.F', '45');
}

/* ch6: enzyme interactions */
{
  const I = M.interaction();
  near('ch6 FG2 = 1/(1 + 0.2*(1/0.3 - 1))', I.FG2, 1 / (1 + 0.2 * (1 / 0.3 - 1)), 1e-12);
  near('ch6 auc = FG2/FG', I.auc, I.FG2 / 0.3, 1e-12);
  const Ip = M.interaction({ aG: 1, aH: 0.1, prodrug: true });
  ok('ch6 prodrug active drops on inhibition', Ip.active < 1);
}

/* ch8: regression to the mean */
{
  const R = M.rtm();
  ok('ch8 drug > placebo > none > drop', R.drug > R.placebo && R.placebo > R.none && R.none > R.drop);
  const samp = M.rtmSample({}, 4000, 7).filter(p => p.x0 >= M.CH8.c);
  const empDrop = samp.reduce((s, p) => s + (p.x0 - p.x1), 0) / samp.length;
  near('ch8 sample RTM matches closed form', empDrop, R.drop, 0.8);
}

/* ch9: attrition */
{
  const A = M.attrition();
  near('ch9 LOA = product', A.loa, 0.632 * 0.307 * 0.581 * 0.853, 1e-12);
  near('ch9 per = 1/LOA', A.per, 1 / A.loa, 1e-12);
}

/* copy parity, CJK check, prefill check, registry check */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en key parity', JSON.stringify(zk) === JSON.stringify(ek), `zh=${zk.length} en=${ek.length}`);
  for (const k of ek) {
    if (/[一-鿿]/.test(String(E[k]))) { ok(`no CJK in en[${k}]`, false, E[k]); break; }
  }
  const html = unprefill(fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), Z);
  const cleaned = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '');
  const leftCjk = (cleaned.match(/[一-鿿]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', leftCjk.length === 0, leftCjk.slice(0, 3).join(','));
  ok('page.json status is live (registered)', PJ.status === 'live');
  ok('REGISTRY has <= 6 concepts', REG.concepts.length <= 6);
  const rawHtml = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  for (const c of REG.concepts) {
    const id = c.anchor.replace(/^#/, '');
    ok(`anchor ${c.anchor} exists`, rawHtml.includes(`id="${id}"`));
  }
}

console.log(`${n - fails}/${n} checks passed`);
if (fails > 0) process.exit(1);
