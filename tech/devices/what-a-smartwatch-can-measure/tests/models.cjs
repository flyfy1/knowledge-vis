'use strict';
// Checks the page's calculations against PUBLISHED figures, hand calculations and independent recomputation, pins every {=…} prose
// number, and verifies copy parity, language hygiene and REGISTRY.json. Run: node tech/devices/what-a-smartwatch-can-measure/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), D = require(path.join(DIR, 'data.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0; const pinned = new Set();
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const pin = o => { for (const [k, v] of Object.entries(o)) { pinned.add(k); ok(`prose number ${k}`, B[k] === v, `${B[k]}, expected ${v}`); } };

/* ch3: known injected heart rate, over many settings, and the real excerpts */
{
  let still = 0, far = 0, sub = 0, close = 0, c = 0, k = 0;
  for (let hr = 55; hr <= 175; hr += 10) for (let arm = 70; arm <= 170; arm += 10) for (const seed of [1, 2, 3]) {
    const a = M.pulse({ hr, arm, seed, swing: 0.4 }), b = M.pulse({ hr, arm, seed, swing: 2 }), d = Math.abs(hr - arm);
    if (d >= 25 && Math.abs(hr - 2 * arm) >= 15) { c++; still += Math.abs(M.rhythm(a.ppg, a.acc, 0).rate - hr) <= 2; far += Math.abs(M.rhythm(b.ppg, b.acc, 0).rate - arm) <= 2; sub += Math.abs(M.rhythm(b.ppg, b.acc, 1).rate - hr) <= 5; }
    if (d === 5) { k++; close += Math.abs(M.rhythm(b.ppg, b.acc, 1).rate - hr) <= 3; }
  }
  ok('weak swing: the injected heart rate is found at every setting', still === c, still + '/' + c); ok('strong swing: locks on to the arm at every setting', far === c, far + '/' + c);
  ok('subtraction rescues most well-separated cases', sub / c > 0.75, sub + '/' + c); ok('subtraction does much worse when the rhythms are 5 apart', close / k < sub / c - 0.3, close + '/' + k);
  // the peak of the spectrum against an independent estimate: autocorrelation
  const ac = x => { const m = M.mean(x), y = x.map(v => v - m); let best = [-Infinity, 0]; for (let L = 10; L <= 48; L++) { let s = 0; for (let i = L; i < y.length; i++) s += y[i] * y[i - L]; s /= y.length - L; if (s > best[0]) best = [s, L]; } return 60 * M.FS / best[1]; };
  const X = Object.fromEntries(D.EX.map(e => [e.k, e])), R = (k, s) => M.rhythm(X[k].ppg, X[k].acc, s);
  near('sitting excerpt, autocorrelation agrees with the spectrum', ac(X.sit.ppg), R('sit', 0).rate, 3); near('sitting excerpt against the ECG', R('sit', 0).rate, X.sit.hr, 2); near('walking excerpt against the ECG', R('walk', 0).rate, X.walk.hr, 5);
  for (const k of ['lock', 'fail']) ok(`stairs excerpt ${k} locks on to the arm`, Math.abs(R(k, 0).rate - R(k, 0).cadence) <= 5 && Math.abs(R(k, 0).rate - X[k].hr) > 10);
  ok('excerpts are 8 s long', D.EX.every(e => e.ppg.length === 256 && e.acc.length === 256));
  pin({ 'ch3.sit': '95', 'ch3.stairs': '25', 'ch3.lock': '41', 'ch3.lockOne': '23', 'ch3.stairsSub': '34', 'ch3.walk': '78', 'ch3.walkSub': '75' });
  const dg = fs.readFileSync(path.join(DIR, 'figures/dg-share.html'), 'utf8'), v = [...dg.matchAll(/>(\d+)%</g)].map(m => +m[1]);
  ok('figure 3 shows the table', JSON.stringify(v) === JSON.stringify('sit lunch work drive walk stairs soccer cycle'.split(' ').map(k => Math.round(100 * D.ACT[k][1] / D.ACT[k][0]))), v.join());
}

/* ch4: ten beats by hand */
{
  const ten = [1000, 1040, 980, 1010, 990, 1030, 1000, 960, 1000, 1020];
  // differences 40 -60 30 -20 40 -30 -40 40 20: squares 1600 3600 900 400 1600 900 1600 1600 400 = 12600; /9 = 1400; root = 37.417
  near('RMSSD of ten gaps by hand', M.rmssd(ten), Math.sqrt(1400), 1e-9);
  // miss the beat between gaps 5 and 6: 1000 1040 980 1010 [2020] 1000 960 1000 1020; squares 1600 3600 900 1020100 1040400 1600 1600 400 = 2070200; /8 = 258775
  const x = M.missed(ten, [5]); ok('two gaps merge into one', x.length === 9 && x[4] === 2020 && x.reduce((p, q) => p + q) === ten.reduce((p, q) => p + q));
  near('RMSSD with one beat missed by hand', M.rmssd(x), Math.sqrt(258775), 1e-9);
  // dropping the gap of 2020 leaves squares 1600 3600 900 and 1600 1600 400 = 9700; /6
  near('RMSSD after the filter by hand', M.rmssd(x, M.near20(x)), Math.sqrt(9700 / 6), 1e-9);
  // jitter rule 6 j^2 against simulation
  const g = M.normals(200001, 5), h = M.normals(200001, 6), T = [0]; for (let i = 0; i < 200000; i++) T.push(T[i] + 1000 + 30 * h[i]);
  const O = T.map((v, i) => v + 10 * g[i]), gaps = a => a.slice(1).map((v, i) => v - a[i]); near('timing noise adds 6 j^2', M.rmssd(gaps(O)), M.jitter(M.rmssd(gaps(T)), 10), 0.4);
  for (const N of [10, 60, 300]) { const r = M.hrv(D.RR.slice(0, N), 1, false); ok(`one missed beat at least doubles HRV over ${N} beats`, r.shown / r.truth > 2); ok('and moves heart rate by at most 10%', Math.abs(r.hrShown / r.hrTrue - 1) < 0.11); }
  pin({ 'ch4.h': '61.7', 'ch4.h1': '61.5', 'ch4.t': '46', 'ch4.s1': '98', 'ch4.f1': '46', 'ch4.j46': '52', 'ch4.j20': '32' });
}

/* ch6: heart rate to energy */
{
  near('at maximum heart rate everybody uses VO2max: 5 x 80 x 52.8 / 1000', M.kcalMin(180, 52.8, 180, 65, 80), 21.12, 1e-9); near('at rest 3.5 ml/kg/min', M.kcalMin(65, 52.8, 180, 65, 80), 1.4, 1e-9);
  // with one source of spread the median error follows from the normal quartile 0.6745
  const e = M.energy({ maxSd: 0 }), f = (135 - 65) / (180 - 65), rate = 3.5 + f * (52.8 - 3.5); near('median error, analytic', e.med, 100 * 0.6745 * 8.48 * f / rate, 0.5);
  const all = [90, 110, 135, 160].flatMap(hr => [10, 16, 25].map(v => M.energy({ hr, vo2cv: v }))); ok('perfect heart rate still leaves a median error above 6% at every setting', all.every(x => x.med > 6), all.map(x => x.med.toFixed(1)).join());
  ok('real devices do worse than the model (Shcherbina 2017: 27.4 to 92.6%)', M.energy().med < M.EEPUB.lo); ok('no spread, no error', M.energy({ vo2cv: 0, maxSd: 0 }).med < 1e-9);
  // Keytel 2005: knowing VO2max explains more (83.3% against 73.4% of variance)
  ok('knowing VO2max helps', M.energy({ knows: true }).med < M.energy().med);
  pin({ 'ch6.w': '603', 'ch6.lo': '435', 'ch6.hi': '784', 'ch6.e': '11' });
}

/* ch8 */
{
  near('Walzel 2026: 3.4 off at 10 from calibration', M.cuffless({ change: 10 }).miss, 3.4, 1e-9); near('diastolic: 5.1 off', M.cuffless({ change: 10, k: M.BP.kd }).miss, 5.1, 1e-9);
  const g = M.normals(100000, 3), h = M.normals(100000, 4), s = g.map((v, i) => 0.34 * 7 * v + 5 * h[i]); near('spread in a test against simulation', Math.sqrt(M.mean(s.map(v => v * v))), M.cuffless().sd, 0.05);
  ok('a watch that measures nothing passes when pressure hardly varies, fails when it does', M.cuffless({ k: 0, err: 2, day: 7 }).pass && !M.cuffless({ k: 0, err: 2, day: 12 }).pass);
  ok('the loophole holds for any small variation', [3, 4, 5, 6, 7].every(day => M.cuffless({ k: 0, err: 2, day }).pass));
  pin({ 'ch8.t': '142', 'ch8.s': '134', 'ch8.sd0': '7.3', 'ch8.cuffLo': '4', 'ch8.cuffHi': '5' });
  // a PERFECT watch against a noisy cuff, simulated person by person: the published slope 0.34 appears although the watch follows everything
  for (const m of [1, 3]) {
    const e = M.cuffNoise(m), sx = 0.43 * 8.10 / 0.34, st = Math.sqrt(sx * sx - e * e * (1 + 1 / m)), G = [31, 32, 33].map(k => M.normals(200000, k + m)); let xx = 0, xy = 0;
    for (let i = 0; i < 200000; i++) { const moved = st * G[0][i], cal = e / Math.sqrt(m) * G[1][i], cuff = moved + e * G[2][i], watch = moved + cal; xx += (cuff - cal) ** 2; xy += (cuff - cal) * (cuff - watch); }
    near(`a perfect watch shows the slope 0.34 when the cuff is off by ${e.toFixed(1)}`, xy / xx, 0.34, 0.005);
  }
}

/* ch9: exact Bayes against published predictive values */
{
  const P = M.PRE, b = k => M.bayes(P[k].prev, P[k].se, P[k].sp);
  near('FDA K250507: PPV 70.9% at prevalence 31.4%', 100 * b('bp').ppv, 70.9, 0.2);
  near('Cohen 2026, under 30: 47%', 100 * b('bp30').ppv, 47, 1); near('no alert, under 30: 10%', 100 * b('bp30').missedIf, 10, 1); near('60 and over: 81%', 100 * b('bp60').ppv, 81, 1); near('no alert, 60 and over: 34%', 100 * b('bp60').missedIf, 34, 1);
  // counting people one by one
  let tp = 0, fp = 0; const u = M.rng(9); for (let i = 0; i < 400000; i++) { const ill = u() < 0.14, a = u() < (ill ? 0.412 : 1 - 0.923); if (a) ill ? tp++ : fp++; } near('against counting', tp / (tp + fp), b('bp30').ppv, 0.01);
  ok('counts add up', Math.abs(b('af60').tp + b('af60').fp + b('af60').fn + b('af60').tn - 10000) < 1e-6);
  const [lo, hi] = M.exact(2, 292); near('interval, lower (0.08%)', 100 * lo, 0.08, 0.005); near('interval, upper (2.5%)', 100 * hi, 2.45, 0.02); near('0 of 10: upper limit 1 - 0.025^(1/10)', M.exact(0, 10)[1], 1 - Math.pow(0.025, 0.1), 1e-6);
  ok('false alarms cluster: measured 13.6% after six windows is far below the independent figure', 100 * M.repeat(0.923, 6) > 30);
  near('Apple Heart Study share alerted', 100 * 2161 / 419297, 0.52, 0.005);
  pin({ 'ch9.b30': '47', 'ch9.b60': '81', 'ch9.n30': '9', 'ch9.n60': '34', 'ch9.a60': '31', 'ch9.a65': '65', 'ch9.lo': '11', 'ch9.hi': '78', 'ch9.r6': '38' });
}

/* ch11 */
near('average of 7, sum of variances', M.band(7, 6, 3) ** 2, 36 / 7 + 9, 1e-9); pin({ 'ch11.one': '6.7', 'ch11.week': '3.8', 'ch11.month': '3.2' });
ok('every bound number is pinned', Object.keys(B).every(k => pinned.has(k)), Object.keys(B).filter(k => !pinned.has(k)).join());
ok('every bound number is finite', Object.values(B).every(v => /^-?[\d.,]+$/.test(v)), JSON.stringify(B));

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  for (const k of ek) ok(`en no CJK in ${k}`, !/[\u4e00-\u9fff]/.test(String(E[k])), E[k]);
  const ph = s => (String(s).match(/\{\w+\}/g) || []).sort().join(); for (const k of ek) ok(`same placeholders in ${k}`, ph(Z[k]) === ph(E[k]), ph(Z[k]) + ' / ' + ph(E[k]));
  const raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8') + fs.readFileSync(path.join(DIR, 'data.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.')), missing = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key app.js uses exists', missing.length === 0, missing.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k} exists`, Z[pre + '.' + k] != null);
  ok('page.json layout is essay, no status while a draft', PJ.layout === 'essay' && PJ.status == null);
  ok('data licence is stated on the page', /CC BY|知识共享署名 4.0/.test(JSON.stringify(Z) + raw) && /Creative Commons Attribution 4.0/.test(JSON.stringify(E)));
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  for (const [l, T] of [['zh', Z], ['en', E]]) ok(`REGISTRY ${l} title and description match the page`, T['doc.title'].startsWith(REG.title[l]) && T['doc.desc'] === REG.desc[l], T['doc.title']);
  ok('REGISTRY has <= 7 concepts (6 + 1 frontier)', REG.concepts.length <= 7);
  for (const c of REG.concepts) ok(`anchor ${c.anchor} exists in index.html`, raw.includes(`id="${c.anchor.slice(1)}"`));
  const all = REG.concepts.flatMap(c => [...new Set([...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase()))]); ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), taken = new Map(), ids = new Set(REG.concepts.map(c => c.id));
  for (const [id, c] of Object.entries(SR.concepts)) if (!ids.has(id)) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const clash = all.filter(a => taken.has(a)); ok('no alias collides with a live concept', clash.length === 0, clash.map(a => a + '<-' + taken.get(a)).join());
  if (!SR.pages[REG.slug]) ok('no concept id already in the atlas', REG.concepts.every(c => !SR.concepts[c.id]));
  const dead = REG.concepts.flatMap(c => c.relatedPages).filter(p => !SR.pages[p] || SR.pages[p].status !== 'live'); ok('relatedPages are live pages', dead.length === 0, dead.join());
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
