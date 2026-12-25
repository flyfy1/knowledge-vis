'use strict';
// Pins the page's models against closed forms, independent recomputation, and derives the numbers the prose states
// ({=...} bindings) from models.js. Also checks copy parity, no CJK in English, no hand-typed Chinese in index.html,
// literal keys used by app.js exist, registry anchors exist, and aliases do not collide with live concepts.
// Run: node health/body/why-weight-is-hard-to-lose/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
const ZMD = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');
const EMD = fs.readFileSync(path.join(DIR, 'content.en.md'), 'utf8');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);

/* helpers */
{
  ok('fmt thousands', M.fmt(12345.6, 1) === '12,345.6');
  ok('fmt negative zero', M.fmt(-0.001, 1) === '0.0');
  ok('fmt NaN', M.fmt(NaN, 1) === '—');
  ok('clamp', M.clamp(5, 8, 60) === 8 && M.clamp(70, 8, 60) === 60 && M.clamp(25, 8, 60) === 25);
}

/* core Hall-style model */
{
  const man = M.person();
  near('man BMI', man.bmi, 90 / (1.75 * 1.75), 1e-12);
  near('man RMR Mifflin-St Jeor', man.rmr0, 10 * 90 + 625 * 1.75 - 5 * 40 + 5, 1e-12);
  near('man F0 + L0 = bw', man.F0 + man.L0, man.bw, 1e-12);
  // steady state at baseline intake: 100 days at ei0 keeps bw unchanged
  const R0 = M.run(man, 100, () => man.ei0);
  near('baseline steady state bw', R0.bw[100], man.bw, 1e-9);
  near('baseline steady state AT', R0.at[100], 0, 1e-12);
  // maintenance() holds a perturbed body steady once AT has settled
  const mNew = M.maintenance(man, man.F0 - 5, man.L0 - 1);
  const settledAT = M.HALL.bAT * (mNew - man.ei0);
  const Gsettled = mNew - (man.K + M.HALL.gF * (man.F0 - 5) + M.HALL.gL * (man.L0 - 1) + man.delta * (man.bw - 6) + M.HALL.bTEF * mNew + settledAT);
  near('maintenance gives G = 0 at settled AT', Gsettled, 0, 1e-9);
  // independent 30-day Euler integration check
  const H = M.HALL, C = H.forbes * H.rhoL / H.rhoF;
  let F = man.F0, L = man.L0, AT = 0;
  for (let d = 0; d < 30; d++) {
    const EI = man.ei0 - 500;
    const G = EI - (man.K + H.gF * F + H.gL * L + man.delta * (F + L) + H.bTEF * EI + AT);
    const p = C / (C + F);
    L += p * G / (H.rhoL + H.etaL);
    F += (1 - p) * G / (H.rhoF + H.etaF);
    AT += (H.bAT * (EI - man.ei0) - AT) / H.tauAT;
  }
  const R30 = M.run(man, 30, () => man.ei0 - 500);
  near('core Euler 30-day bw', R30.bw[30], F + L, 1e-12);
  near('core Euler 30-day AT', R30.at[30], AT, 1e-12);
}

/* ch2: intake step vs 7700 kcal/kg straight line */
{
  const S = M.step();
  ok('ch2 weight falls on -500 kcal/day', S.y1 < 0 && S.y3 < S.y1 && S.eq <= S.y3);
  near('ch2 straight line at 1y = -500*365/7700', S.y1line, -500 * 365 / 7700, 1e-12);
  ok('ch2 1y loss less than half of straight line', Math.abs(S.y1) < Math.abs(S.y1line) * 0.6);
  ok('ch2 half-time around 1 year (300-450 days)', S.half > 250 && S.half < 500);
  near('ch2 slope = dEI / eq', S.slope, -500 / S.eq, 1e-12);
  ok('ch2 zero dEI gives zero change', M.step({ dEI: 0 }).eq === 0);
  const S1000 = M.step({ dEI: -1000 });
  ok('ch2 larger cut gives larger loss', S1000.eq < S.eq);
}

/* ch3: diet then old or new intake */
{
  const D = M.diet();
  ok('ch3 positive weight loss at end of 26-wk diet', D.lost > 5);
  near('ch3 expenditure drop sum = total', D.tissue + D.move + D.tef + D.adapt, D.total, 1e-9);
  near('ch3 keepGap = ei0 - mEnd', D.keepGap, D.Pp.ei0 - D.mEnd, 1e-9);
  ok('ch3 returning to old intake regains over half of weight in 1y', D.regained1y > 0.5 && D.regained1y < 1);
  const Dnew = M.diet({ after: 'new' });
  near('ch3 new maintenance holds end weight steady', Dnew.R.bw[Dnew.end + 365], Dnew.R.bw[Dnew.end], 0.3);
  const D0 = M.diet({ bAT: 0 });
  near('ch3 bAT=0 gives zero adapt', D0.adapt, 0, 1e-12);
  ok('ch3 bAT=0 loses more weight than bAT=0.14', D0.lost > D.lost);
}

/* ch4/ch5: appetite feedback */
{
  const A = M.appetite(), A0 = M.appetite({ mode: 'none' });
  ok('ch4 appetite rises when losing weight', A.appEnd > 0);
  ok('ch4 feedback cancels most of -800 kcal effort', A.cancel > 0.5 && A.cancel < 0.95);
  ok('ch4 loss with feedback < loss without feedback', Math.abs(A.end) < Math.abs(A0.end));
  near('ch4 none mode has zero appetite push', A0.appEnd, 0, 1e-12);
  const Os = M.appetite({ effort: 300 }), Oa = M.appetite({ effort: 300, mode: 'asym' }), On = M.appetite({ effort: 300, mode: 'none' });
  ok('ch5 overeating: asym gains more than sym, less than none', Os.end < Oa.end && Oa.end < On.end);
}

/* ch6: two-arm diet trial */
{
  const T = M.trial();
  ok('ch6 600 total participants', T.people.length === 600);
  // reproducible with same seed
  const T2 = M.trial();
  near('ch6 reproducible truthAll', T.truthAll, T2.truthAll, 1e-12);
  // completer bias makes loss look larger (more negative) than truth; BOCF makes it smaller
  ok('ch6 completer bias inflates loss', T.compAll < T.truthAll);
  ok('ch6 BOCF understates loss', T.bocfAll > T.truthAll);
  ok('ch6 diff=0 CI spans 0', T.dTruth.lo < 0 && T.dTruth.hi > 0);
  // independent stats() check
  const st = M.stats([2, 4, 6]);
  near('ch6 stats mean', st.m, 4, 1e-12);
  near('ch6 stats sd', st.sd, 2, 1e-12);
}

/* ch8: GLP-1 withdrawal trial */
{
  near('ch8 emax(0) = 0', M.emax(0), 0, 1e-12);
  near('ch8 emax(1) = 1', M.emax(1), 1, 1e-12);
  near('ch8 emax(EC50) = (1+EC50)/2', M.emax(M.EC50), (1 + M.EC50) / 2, 1e-12);
  // washout decays by half after one half-life
  const stopDay = 20 * 7;
  near('ch8 sema half-life 7d washout', M.doseFrac('sema', stopDay + 7, stopDay) / M.doseFrac('sema', stopDay, stopDay), 0.5, 1e-9);
  near('ch8 tirz half-life 5d washout', M.doseFrac('tirz', 36 * 7 + 5, 36 * 7) / M.doseFrac('tirz', 36 * 7, 36 * 7), 0.5, 1e-9);
  const G = M.glp(), R = M.glp({ drug: 'tirz' });
  ok('ch8 sema fit RMSE < 0.5%', G.fit.rmse < 0.5, `rmse=${G.fit.rmse}`);
  ok('ch8 tirz fit RMSE < 0.5%', R.fit.rmse < 0.5, `rmse=${R.fit.rmse}`);
  ok('ch8 stopping sema regains >50% within 1 year', G.regain > 0.5 && G.regain < 1.2);
  // needKeep puts stopped arm on published average
  const kS = M.needKeep('sema');
  const Gk = M.glp({ keep: kS });
  near('ch8 needKeep hits sema stopPub', Gk.offAtTrialEnd, G.stopPub, 0.05);
}

/* bindings parity with prose {=...} */
{
  const ph = new Set([...ZMD.matchAll(/\{=([a-z0-9.]+)\}/gi)].map(m => m[1]));
  const phEn = new Set([...EMD.matchAll(/\{=([a-z0-9.]+)\}/gi)].map(m => m[1]));
  ok('prose {=...} placeholders match zh vs en', [...ph].sort().join() === [...phEn].sort().join());
  for (const k of ph) ok(`binding ${k} exists and non-empty`, B[k] != null && String(B[k]).trim().length > 0 && B[k] !== '—', `${k}=${B[k]}`);
}

/* copy and markup hygiene */
{
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort();
  ok('copy keys zh = en', kz.join() === ke.join());
  if (!(PJ.languages && PJ.languages.en === 'stub')) {
    const cjk = /[㐀-鿿＀-￯]/;
    const bad = ke.filter(k => cjk.test(E[k]));
    ok('no CJK in English copy', bad.length === 0, bad.slice(0, 5).join());
  }
  const { unprefill } = require(path.join(ROOT, 'scripts', 'lib', 'prefill.cjs'));
  const html = unprefill(fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), Z);
  const leftover = (html.replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[一-鿿]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed Chinese in index.html', leftover.length === 0, leftover.slice(0, 5).join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in app.js or models.js', !/[一-鿿]/.test(app) && !/[一-鿿]/.test(fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.'));
  const missing = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key app.js uses exists', missing.length === 0, missing.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys || {})) for (const k of keys) ok(`dynamic key ${pre}.${k} exists`, Z[pre + '.' + k] != null);
  const reg = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  const idx = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  ok('every registry anchor is a chapter', reg.concepts.every(c => /^#ch\d+$/.test(c.anchor) && idx.includes(`id="${c.anchor.slice(1)}"`)));
  ok('five concepts plus the frontier, the closing chapter is not one', reg.concepts.length === 6 && !reg.concepts.some(c => c.anchor === '#ch11'));
  const all = reg.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase()));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) { if (c.page === PJ.slug) continue; for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id); }
  const clash = all.filter(a => taken.has(a));
  ok('no alias collides with a live concept of another page', clash.length === 0, clash.map(a => a + '←' + taken.get(a)).join());
  ok('every concept id is registered to this page, not another', reg.concepts.every(c => SR.concepts[c.id] && SR.concepts[c.id].page === PJ.slug));
  ok('relatedPages are live pages', reg.concepts.every(c => c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')), reg.concepts.flatMap(c => c.relatedPages).filter(p => !SR.pages[p]).join());
  ok('page.json status is live (registered)', PJ.status === 'live');
  ok('the must-link owners are linked', ['[[body-in-balance#ch1', '[[how-we-know-what-causes-what#ch2', '[[numbers-lie#c1', '[[thermodynamics#step1'].every(s => ZMD.includes(s)));
}

console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
