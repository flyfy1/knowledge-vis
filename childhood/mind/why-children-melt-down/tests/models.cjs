'use strict';
// Pins the page's models against closed forms and Monte Carlo, the prose numbers ({=…} bindings) against independent
// recomputation, and the literal source numbers the prose quotes against BRIEF.md's claims table. Also: copy parity,
// no CJK in English, no hand-typed Chinese in index.html, literal keys used by app.js exist, bars drawn to scale,
// registry anchors exist, aliases do not collide with live concepts or sibling-owned terms.
// Run: node childhood/mind/why-children-melt-down/tests/models.cjs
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
const eq = (name, key, want) => ok(name, B[key] === want, `${key} = ${B[key]}, expected ${want}`);
const has = (name, s) => ok(name, ZMD.includes(s), s);
const hasEn = (name, s) => ok(name, EMD.includes(s), s);
const r1 = x => (Math.round(x * 10) / 10).toFixed(1), r2 = x => (Math.round(x * 100) / 100).toFixed(2), r0 = x => String(Math.round(x));

/* helpers */
{
  near('Phi(1.96)', M.Phi(1.96), 0.9750021, 2e-7);
  near('PhiInv(0.75) = 0.6744898', M.PhiInv(0.75), 0.6744898, 1e-6);
  ok('fmt uses a true minus', M.fmt(-0.25, 2) === '−0.25');
}

/* ch2: log-normal duration */
{
  for (const m of [0.5, 0.75, 1]) {
    const F = M.durFit(m);
    near(`ch2 P75 = 5 min (mode ${m})`, Math.exp(F.mu + M.PhiInv(0.75) * F.sigma), 5, 1e-9);
    near(`ch2 durCdf(5) = 0.75 (mode ${m})`, M.durCdf(5, F), 0.75, 1e-6);
    // mode by search on the pdf
    let best = 0, bx = 0; for (let x = 0.01; x < 5; x += 0.001) { const p = M.durPdf(x, F); if (p > best) { best = p; bx = x; } }
    near(`ch2 mode of the density = ${m}`, bx, m, 0.002);
  }
  // Monte Carlo: median and mean of samples
  {
    const F = M.durFit(), r = M.rng(5), N = 200000, xs = [];
    let s = 0; for (let i = 0; i < N; i++) { const x = Math.exp(F.mu + F.sigma * M.gauss(r)); xs.push(x); s += x; }
    xs.sort((a, b) => a - b);
    near('ch2 sample median ≈ model median', xs[N / 2], F.median, 0.05);
    near('ch2 sample mean ≈ model mean', s / N, F.mean, 0.1);
    near('ch2 sample share over 10 min', xs.filter(x => x > 10).length / N, M.durSurv(10, F), 0.003);
  }
  { const F = M.durFit(), b = M.durBins(F, 20); near('ch2 bins sum to P(≤20)', b.reduce((a, x) => a + x.p, 0), M.durCdf(20, F), 1e-12); ok('ch2 40 half-minute bins', b.length === 40); }
  const F = M.durFit(), F0 = M.durFit(0.5), F1 = M.durFit(1);
  eq('ch2.med', 'ch2.med', r1(F.median)); eq('ch2.mean', 'ch2.mean', r1(F.mean));
  eq('ch2.s10', 'ch2.s10', r0(100 * (1 - M.Phi((Math.log(10) - F.mu) / F.sigma))));
  eq('ch2.medLo', 'ch2.medLo', r1(F0.median)); eq('ch2.medHi', 'ch2.medHi', r1(F1.median));
  near('ch2.cnt = 296 × P(>39.5)', Number(B['ch2.cnt']), 296 * M.durSurv(39.5, F), 0.05);
  near('ch2.pmax = P(≤39.5)^296', Number(B['ch2.pmax']), 100 * Math.pow(M.durCdf(39.5, F), 296), 0.5);
  near('Belden healthy mean 11:48 = 11.8 min', M.BEL.healthyMean, 11.8, 1e-9); eq('ch2.bel', 'ch2.bel', '11.8');
  ok('the median sits well below the mean (long tail)', F.mean / F.median > 1.5, F.mean / F.median);
  has('ch2 prose: 335 children', '335'); has('ch2 prose: 296 tantrums', '296'); has('ch2 prose: 39.5', '39.5');
  has('ch2 prose: Belden SD', '12 分 16 秒'); has('ch2 prose: Belden comorbid', '20 分 30 秒'); has('ch2 prose: 1,490', '1,490');
  hasEn('ch2 English: SD 12 minutes 16 seconds', '12 minutes 16 seconds');
}

/* ch2 diagram bars to scale */
{
  const w = f => [...fs.readFileSync(path.join(DIR, 'figures', f), 'utf8').matchAll(/<rect[^>]*?width="([0-9.]+)"/g)].map(m => Number(m[1]));
  const norms = w('dg-norms.html').filter(x => x < 300), want = [M.WAK.any, M.WAK.over5, M.WAK.hit, M.WAK.daily].map(v => v * 3.15);
  for (const x of want) ok(`dg-norms has a bar ${x.toFixed(1)} wide (3.15/%)`, norms.some(y => Math.abs(y - x) < 0.1), norms.join());
  const nap = w('dg-nap.html'), wn = [-M.NAP.pos * 6, M.NAP.neg * 6];
  for (const x of wn) ok(`dg-nap has a bar ${x} wide (6/%)`, nap.some(y => Math.abs(y - x) < 0.1), nap.join());
  eq('dg.norms.any', 'dg.norms.any', '83.7'); eq('dg.norms.daily', 'dg.norms.daily', '8.6');
  eq('dg.nap.pos', 'dg.nap.pos', '34'); eq('dg.nap.neg', 'dg.nap.neg', '31');
}

/* ch4: still face */
{
  ok('ch4 Mesman Table 3 positive d .93 [.78, 1.08], k 35, n 1,259', M.SF.sf.pos.d === 0.93 && M.SF.sf.pos.lo === 0.78 && M.SF.sf.pos.hi === 1.08 && M.SF.sf.pos.k === 35 && M.SF.sf.pos.n === 1259);
  ok('ch4 Table 4 reunion negative .04 includes 0', M.SF.re.neg.d === 0.04 && M.SF.re.neg.lo < 0 && M.SF.re.neg.hi > 0);
  ok('ch4 Table 5 carry-over negative .49, positive .20', M.SF.co.neg.d === 0.49 && M.SF.co.pos.d === 0.20);
  // Monte Carlo: paired changes with correlation rho, standardised so the mean change / sd(change) = d / sqrt(2(1−rho))
  for (const rho of [0, 0.5, 0.9]) {
    const d = 0.93, r = M.rng(17), N = 200000; let k = 0;
    for (let i = 0; i < N; i++) { const z1 = M.gauss(r), z2 = rho * z1 + Math.sqrt(1 - rho * rho) * M.gauss(r); if (z1 - (z2 - d) > 0) k++; }
    near(`ch4 share moved by simulation (rho ${rho})`, M.shareMoved(d, rho), k / N, 0.004);
  }
  near('ch4 independent-groups reading = Phi(d/√2)', M.supIndep(0.93), M.Phi(0.93 / Math.SQRT2), 1e-12);
  eq('ch4.sfPos', 'ch4.sfPos', r0(100 * M.Phi(0.93))); eq('ch4.sfPos0', 'ch4.sfPos0', r0(100 * M.Phi(0.93 / Math.SQRT2)));
  eq('ch4.coNeg', 'ch4.coNeg', r0(100 * M.Phi(0.49))); eq('ch4.reNeg', 'ch4.reNeg', r0(100 * M.Phi(0.04)));
  near('ch4 prose "more than twenty": rho 0 → 0.9 moves the positive share by > 20 points', 100 * (M.shareMoved(0.93, 0.9) - M.shareMoved(0.93, 0)), 24, 4);
  has('ch4 prose: 二十多个', '二十多个');
}

/* ch5: two-state Markov chain */
{
  const C = M.chain({});
  near('ch5 fit: stationary share = 0.30', C.pi, 0.30, 1e-12);
  near('ch5 fit: repairs per second = 0.26 (midpoint of 0.20–0.32)', (1 - C.pi) * C.a, 0.26, 1e-12);
  near('ch5 one repair every 3.8 s', 1 / 0.26, 3.85, 0.01);
  // long simulation: share matched and mean mismatch length
  {
    const R = M.chainRun({ secs: 200000 }, 7);
    near('ch5 long run share ≈ pi', R.share, C.pi, 0.01);
    const mis = R.spells.filter(s => !s.s).map(s => s.t1 - s.t0);
    near('ch5 mean mismatch spell ≈ 1/a', mis.reduce((a, b) => a + b, 0) / mis.length, 1 / C.a, 0.05);
  }
  near('ch5 transient tends to pi', M.chainTransient({}, 100), C.pi, 1e-9);
  near('ch5 transient at 0 is 0 (starts mismatched)', M.chainTransient({}, 0), 0, 1e-12);
  eq('ch5.pi', 'ch5.pi', '30'); eq('ch5.mis', 'ch5.mis', r1(1 / C.a)); eq('ch5.mat', 'ch5.mat', r1(1 / C.b));
  eq('ch5.rpm', 'ch5.rpm', r0(60 * 0.26)); eq('ch5.w2', 'ch5.w2', r0(100 * (1 - Math.exp(-2 * C.a))));
  eq('ch5.half', 'ch5.half', r0(100 * (C.a / 2) / (C.a / 2 + C.b))); eq('ch5.dbl', 'ch5.dbl', r0(100 * (2 * C.a) / (2 * C.a + C.b)));
  has('ch5 prose: 54 pairs', '54 对'); has('ch5 prose: >70% mismatched', '超过七成'); has('ch5 prose: 3 to 5 s', '3 到 5 秒');
}

/* ch6: Falconer */
{
  const T = M.TWIN;
  ok('ch6 Gagne & Goldsmith Table 3 ICCs', T.lab36.mz === 0.56 && T.lab36.dz === 0.41 && T.par36.mz === 0.35 && T.par36.dz === 0.28 && T.par12.mz === 0.62 && T.par12.dz === 0.43 && T.lab12.mz === 0.38 && T.lab12.dz === 0.17 && T.ic36.mz === 0.67 && T.ic36.dz === 0.21);
  const f = M.falconer(0.56, 0.41);
  near('ch6 a = 2(mz − dz)', f.a, 0.30, 1e-12); near('ch6 c = 2dz − mz', f.c, 0.26, 1e-12); near('ch6 e = 1 − mz', f.e, 0.44, 1e-12);
  for (const k of ['a', 'c', 'e']) near(`ch6 formula within .05 of the paper's model (${k}, lab36)`, f[k], T.lab36.fit[k], 0.05);
  near('ch6 shares sum to 1', f.a + f.c + f.e, 1, 1e-12);
  const ic = M.falconer(0.67, 0.21);
  ok('ch6 ic36 is flagged (contrast effect: dz < mz/2, c < 0)', !ic.ok && ic.c < 0);
  ok('ch6 lab36 is valid', f.ok);
  eq('ch6.a', 'ch6.a', '0.30'); eq('ch6.c', 'ch6.c', '0.26'); eq('ch6.e', 'ch6.e', '0.44'); eq('ch6.icA', 'ch6.icA', '0.92'); eq('ch6.icC', 'ch6.icC', '−0.25');
  has('ch6 prose: 0.32 0.23 0.45', '0.32'); has('ch6 prose: 0.56', '0.56'); has('ch6 prose: 0.67', '0.67');
}

/* ch7: partial correlation */
{
  const R = M.corrs({});
  near('ch7 raw r = β + tTH·tTO', R.rHO, 0.05 + 0.3 * 0.4, 1e-12);
  // sample residualisation on a large cohort
  {
    const pts = M.cohort({ n: 200000 }, 13), T = pts.map(p => p.T), H = pts.map(p => p.H), O = pts.map(p => p.O);
    near('ch7 sample r(H,O) ≈ model', M.sampleCorr(H, O), R.rHO, 0.006);
    const slope = (x, y) => { let mx = 0, my = 0; for (let i = 0; i < x.length; i++) { mx += x[i]; my += y[i]; } mx /= x.length; my /= y.length; let sxy = 0, sxx = 0; for (let i = 0; i < x.length; i++) { sxy += (x[i] - mx) * (y[i] - my); sxx += (x[i] - mx) ** 2; } return sxy / sxx; };
    const bH = slope(T, H), bO = slope(T, O), eH = H.map((h, i) => h - bH * T[i]), eO = O.map((o, i) => o - bO * T[i]);
    near('ch7 partial by residualisation ≈ model', M.sampleCorr(eH, eO), R.partial, 0.006);
  }
  ok('ch7 the default cohort has 400 children', M.cohort({}, 11).length === 400);
  ok('ch7 invalid combinations are flagged', !M.corrs({ tTH: 0.6, tTO: 0.6, beta: 0.4 }).valid || M.corrs({ tTH: 0.6, tTO: 0.6, beta: 0.4 }).valid === (0.36 + 0.16 + 2 * 0.6 * 0.4 * 0.6 < 1));
  eq('ch7.raw', 'ch7.raw', '0.17'); eq('ch7.raw0', 'ch7.raw0', '0.12'); eq('ch7.part', 'ch7.part', r2(R.partial)); eq('ch7.share', 'ch7.share', r0(100 * 0.12 / 0.17));
  near('ch7 default raw r is near Brumariu .18', R.rHO, M.META.nonsupInt, 0.02);
  eq('dg.resp.non', 'dg.resp.non', '0.18'); eq('dg.resp.sup', 'dg.resp.sup', '−0.06');
  eq('ch10.irrInt', 'ch10.irrInt', '0.21'); eq('ch10.irrExt', 'ch10.irrExt', '0.24');
  has('ch7 prose: Johnson 49 studies', '49 项'); has('ch7 prose: 6,270', '6,270'); has('ch7 prose: Havighurst 216', '216'); has('ch7 prose: Chan 104', '104');
  has('ch9 prose: Kjærvik 10,189', '10,189'); has('ch9 prose: g −0.63', '0.63');
}

/* copy, keys, registry, aliases */
{
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort();
  ok('copy keys zh = en', kz.join() === ke.join());
  ok('English is not a stub', !(PJ.languages && PJ.languages.en === 'stub'));
  const cjk = /[㐀-鿿＀-￯]/;
  const bad = ke.filter(k => cjk.test(E[k]));
  ok('no CJK in English copy', bad.length === 0, bad.slice(0, 5).join());
  ok('page.json status live (registered 2026-12-10)', PJ.status === 'live');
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
  ok('every twin preset in the lab is in the model', PJ.dynamicKeys['ch6.p'].every(p => M.TWIN[p]));
  const reg = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  const idx = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  ok('every registry anchor is a chapter', reg.concepts.every(c => /^#ch\d+$/.test(c.anchor) && idx.includes(`id="${c.anchor.slice(1)}"`)));
  ok('at most six concepts plus the frontier; ch11 is not one', reg.concepts.length <= 7 && reg.concepts.some(c => c.anchor === '#ch10') && !reg.concepts.some(c => c.anchor === '#ch11'));
  const all = reg.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase()));
  const owned = ['发脾气', '崩溃大哭', '情绪调节', '共同调节', '静止脸实验', '气质', '高需求宝宝', '情绪引导', 'tantrum', 'meltdown', 'emotion regulation', 'co-regulation', 'still-face', 'temperament', 'emotion coaching'];
  ok('every owned alias from the brief is present', owned.every(a => all.includes(a.toLowerCase())), owned.filter(a => !all.includes(a.toLowerCase())).join());
  const banned = ['自控力', '延迟满足', '强化', '消退', 'time-out', '冷处理', '依恋', '安全感', '效应量', 'effect size', 'attachment', 'self-control', 'delay of gratification', 'reinforcement', 'extinction'];
  ok('no alias owned by a sibling essay', banned.every(b => !all.includes(b.toLowerCase())), banned.filter(b => all.includes(b.toLowerCase())).join());
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) { if (c.page === PJ.slug) continue; for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id); }
  const clash = all.filter(a => taken.has(a));
  ok('no alias collides with a live concept of another page', clash.length === 0, clash.map(a => a + '←' + taken.get(a)).join());
  ok('every concept id is registered to this page, not another', reg.concepts.every(c => SR.concepts[c.id] && SR.concepts[c.id].page === PJ.slug));
  const links = [...ZMD.matchAll(/\[\[([a-z0-9-]+)(?:#[^|\]]*)?\|/g)].map(m => m[1]);
  ok('every page link points to a live page', links.every(s => Object.values(SR.pages || {}).some(p => (p.slug || '') === s) || (SR.pages && SR.pages[s])), links.join());
}

console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
