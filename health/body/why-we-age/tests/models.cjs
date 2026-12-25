'use strict';
// Pins the page's models against closed forms and independent recomputation, derives every {=…} prose number from
// models.js, and verifies copy parity, no CJK in English, no hand-typed Chinese in index.html, and REGISTRY.json.
// Run: node health/body/why-we-age/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (name, key, want) => ok(name, B[key] === want, `${key} = ${B[key]}, expected ${want}`);

/* helpers */
{
  ok('fmt thousands', M.fmt(12345.6, 1) === '12,345.6');
  ok('fmt negative zero', M.fmt(-0.001, 1) === '0.0');
  near('crossDown bisection', M.crossDown(x => Math.exp(-0.1 * x), 0.5, 0, 50), Math.log(2) / 0.1, 1e-9);
}

/* ch1: Gompertz–Makeham */
{
  const G = M.gm();
  near('ch1 h(30) = A + g30', G.h30, 0.0008, 1e-12);
  near('ch1 h(80)', G.h80, 0.0002 + 0.0006 * Math.pow(2, 50 / 8), 1e-12);
  near('ch1 S(median) = 0.5', G.S(G.median), 0.5, 1e-9);
  near('ch1 S(p1) = 0.01', G.S(G.p1), 0.01, 1e-9);
  const Ga0 = M.gm({ A: 0 }), Ga0h = M.gm({ A: 0, g30: M.GM.g30 / 2 });
  near('ch1 halving g30 with A=0 shifts median by nearly D', Ga0h.median - Ga0.median, 8, 0.1);
  near('ch1 ageAtHazard inverse', G.h(M.ageAtHazard({}, 0.05)), 0.05, 1e-9);
  eq('ch1.h30', 'ch1.h30', M.fmt(G.h30 * 100, 2));
  eq('ch1.h50', 'ch1.h50', M.fmt(G.h(50) * 100, 2));
  eq('ch1.h80', 'ch1.h80', M.fmt(G.h80 * 100, 1));
  eq('ch1.med', 'ch1.med', M.fmt(G.median, 1));
  eq('ch1.mean', 'ch1.mean', M.fmt(G.mean, 1));
  eq('ch1.mode', 'ch1.mode', M.fmt(G.mode, 1));
  eq('ch1.s80', 'ch1.s80', M.fmt(G.s80 * 100, 0));
  eq('ch1.s100', 'ch1.s100', M.fmt(G.s100 * 100, 1));
  eq('ch1.p1', 'ch1.p1', M.fmt(G.p1, 1));
  eq('ch1.medHalf', 'ch1.medHalf', M.fmt(Ga0h.median - Ga0.median, 1));
}

/* ch2: Hamilton force of selection */
{
  const S = M.sel();
  near('ch2 s(10) = 1 before maturity', S.s(10), 1, 1e-12);
  near('ch2 s(20) = exp(-0.05*5)', S.s20, Math.exp(-0.25), 1e-12);
  near('ch2 s(60) = exp(-0.05*45)', S.sa, Math.exp(-2.25), 1e-12);
  near('ch2 q/q20 = s20/s60', S.ratio, Math.exp(2.0), 1e-12);
  near('ch2 s(blind) = mu', S.s(S.blind), M.SEL.mu, 1e-12);
  const Se10 = M.sel({ ext: 0.1, age: 40 });
  eq('ch2.s20', 'ch2.s20', M.fmt(S.s20 * 100, 0));
  eq('ch2.s60', 'ch2.s60', M.fmt(S.sa * 100, 1));
  eq('ch2.ratio', 'ch2.ratio', M.fmt(S.ratio, 1));
  eq('ch2.alive', 'ch2.alive', M.fmt(S.alive * 100, 1));
  eq('ch2.blind', 'ch2.blind', M.fmt(S.blind, 0));
  eq('ch2.s40e10', 'ch2.s40e10', M.fmt(Se10.sa * 100, 1));
}

/* ch3: Antagonistic pleiotropy */
{
  const AP = M.ap(), AP40 = M.ap({ late: 40 });
  ok('ch3 default allele has positive selection w > 1', AP.w > 1.03);
  ok('ch3 allele crosses 50% by generation 122', AP.traj[AP.half] >= 0.5 && AP.traj[AP.half - 1] < 0.5);
  ok('ch3 zero cost gives zero lost years', Math.abs(M.ap({ c: 0 }).lost) < 1e-12);
  eq('ch3.wpct', 'ch3.wpct', M.fmt((AP.w - 1) * 100, 1));
  eq('ch3.half', 'ch3.half', String(AP.half));
  eq('ch3.lost', 'ch3.lost', M.fmt(AP.lost, 1));
  eq('ch3.w40pct', 'ch3.w40pct', M.fmt((AP40.w - 1) * 100, 1));
  eq('ch3.lost40', 'ch3.lost40', M.fmt(AP40.lost, 1));
}

/* ch4: Reliability theory */
{
  const R = M.rel(), Rf = M.rel({ mode: 'full' });
  near('ch4 plateau = n * k', R.plateau, 1000 * 0.01, 1e-12);
  near('ch4 hazard at t=1000 approaches plateau', R.h(1000), R.plateau, 0.01);
  ok('ch4 defects 40-80 doubling time near human 8 yr', R.dbl4080 > 7 && R.dbl4080 < 10);
  ok('ch4 deceleration in late life: dbl80100 > dbl4080', R.dbl80100 > R.dbl4080);
  ok('ch4 full build has higher median than defect build', Rf.median > R.median);
  eq('ch4.h30', 'ch4.h30', M.fmt(R.h30 * 100, 2));
  eq('ch4.dbl4080', 'ch4.dbl4080', M.fmt(R.dbl4080, 1));
  eq('ch4.dbl80100', 'ch4.dbl80100', M.fmt(R.dbl80100, 1));
  eq('ch4.med', 'ch4.med', M.fmt(R.median, 1));
  eq('ch4.plat', 'ch4.plat', M.fmt(R.plateau, 0));
  eq('ch4.fmed', 'ch4.fmed', M.fmt(Rf.median, 1));
}

/* ch8: Period life table */
{
  const LH = M.life(M.LT.high), LL = M.life(M.LT.low);
  ok('ch8 modern e0 > 75 and high e0 < 50', LL.e0 > 75 && LH.e0 < 50);
  ok('ch8 e15 > e0 under high infant mortality', LH.e15 > LH.e0);
  near('ch8 sum of d(x) = 1', LH.d.reduce((a, b) => a + b, 0), 1, 1e-9);
  eq('ch8.e0H', 'ch8.e0H', M.fmt(LH.e0, 1));
  eq('ch8.e15H', 'ch8.e15H', M.fmt(LH.e15, 1));
  eq('ch8.e65H', 'ch8.e65H', M.fmt(LH.e65, 1));
  eq('ch8.u5H', 'ch8.u5H', M.fmt(LH.under5 * 100, 0));
  eq('ch8.p1H', 'ch8.p1H', M.fmt(LH.p1, 0));
  eq('ch8.e0L', 'ch8.e0L', M.fmt(LL.e0, 1));
  eq('ch8.e15L', 'ch8.e15L', M.fmt(LL.e15, 1));
  eq('ch8.e65L', 'ch8.e65L', M.fmt(LL.e65, 1));
  eq('ch8.u5L', 'ch8.u5L', M.fmt(LL.under5 * 100, 1));
  eq('ch8.p1L', 'ch8.p1L', M.fmt(LL.p1, 0));
}

/* ch9: Slowing ageing vs curing one cause */
{
  const SL = M.slow(), SLc = M.slow({ X: 0, f: 0.3 });
  near('ch9 eqDelay = D*log2(1/(1-f))', SLc.eqDelay, 8 * Math.log2(1 / 0.7), 1e-9);
  ok('ch9 slowing 20% beats curing 30% of one cause on gain', M.slow({ X: 0.2 }).gain > SLc.gain);
  eq('ch9.baseE', 'ch9.baseE', M.fmt(SL.base.e, 1));
  eq('ch9.nowE', 'ch9.nowE', M.fmt(SL.now.e, 1));
  eq('ch9.gain', 'ch9.gain', M.fmt(SL.gain, 1));
  eq('ch9.s100B', 'ch9.s100B', M.fmt(SL.base.s100 * 100, 1));
  eq('ch9.s100N', 'ch9.s100N', M.fmt(SL.now.s100 * 100, 1));
  eq('ch9.cureGain', 'ch9.cureGain', M.fmt(SLc.gain, 1));
  eq('ch9.cureDelay', 'ch9.cureDelay', M.fmt(SLc.eqDelay, 1));
}

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy key count matches', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  for (const k of ek) ok(`en no CJK in ${k}`, !/[\u4e00-\u9fff]/.test(String(E[k])), E[k]);
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs'));
  const rawHtml = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const html = unprefill(rawHtml, Z);
  const leftover = (html.replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', leftover.length === 0, leftover.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in app.js or models.js', !/[\u4e00-\u9fff]/.test(app) && !/[\u4e00-\u9fff]/.test(fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.'));
  const missing = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key app.js uses exists', missing.length === 0, missing.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys || {})) for (const k of keys) ok(`dynamic key ${pre}.${k} exists`, Z[pre + '.' + k] != null);
  ok('page.json layout is essay', PJ.layout === 'essay');
  ok('page.json status is live (registered)', PJ.status === 'live');
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  ok('REGISTRY has <= 6 concepts (5 + 1 frontier)', REG.concepts.length <= 6);
  for (const c of REG.concepts) ok(`anchor ${c.anchor} exists in index.html`, rawHtml.includes(`id="${c.anchor.slice(1)}"`));
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase()));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) { if (c.page === PJ.slug) continue; for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id); }
  const clash = all.filter(a => taken.has(a));
  ok('no alias collides with a live concept of another page', clash.length === 0, clash.map(a => a + '<-' + taken.get(a)).join());
  ok('every concept id is registered to this page, not another', REG.concepts.every(c => SR.concepts[c.id] && SR.concepts[c.id].page === PJ.slug));
  ok('relatedPages are live pages', REG.concepts.every(c => c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')));
}

if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
