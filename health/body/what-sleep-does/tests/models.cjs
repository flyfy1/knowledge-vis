'use strict';
// Checks the page's calculations against PUBLISHED figures and independent recomputation, pins every {=…} prose number, and
// verifies copy parity, language hygiene and REGISTRY.json. Run: node health/body/what-sleep-does/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const DATA = require(path.join(DIR, 'data.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const pin = o => { for (const [k, v] of Object.entries(o)) ok(`prose number ${k}`, B[k] === v, `${B[k]}, expected ${v}`); };

/* the recordings */
{
  ok('39 nights of 20 people aged 25 to 34', M.NIGHTS.length === 39 && M.STATS.people === 20 && M.NIGHTS.every(x => x.age >= 25 && x.age <= 34));
  ok('nights start and end asleep', M.NIGHTS.every(x => /^[abcr]/.test(x.s) && /[abcr]$/.test(x.s)));
  ok('no gap of 60 min awake inside a night', M.NIGHTS.every(x => !/w{120}/.test(x.s)));
  // recount from the raw run-length strings, without models.js
  const tot = { w: 0, a: 0, b: 0, c: 0, r: 0 }; for (const [, , , runs] of DATA.NIGHTS) for (const [, q, k] of runs.matchAll(/([wabcr])(\d*)/g)) tot[q] += Number(k || 1);
  const all = tot.a + tot.b + tot.c + tot.r;
  for (const q of 'abcr') near(`share of ${q}`, M.STATS.share[q], tot[q] / all, 1e-9);
  // published: N2 about half of sleep (StatPearls); cycles: median 96 min of 6,064 (Cajochen 2024); 80-100 min, 4-6 a night (NHLBI)
  near('N2 is about half of sleep', M.STATS.share.b, 0.5, 0.05);
  near('median cycle against 96 min (Cajochen 2024)', M.STATS.cyc.med, 96, 5);
  ok('median cycle inside 80-100 min (NHLBI)', M.STATS.cyc.med >= 80 && M.STATS.cyc.med <= 100); ok('median of 4 complete cycles a night', M.STATS.cyc.per === 4);
  ok('deep sleep is early and REM is late (NHLBI)', M.thirds('c')[0] > 0.5 && M.thirds('r')[2] > M.thirds('r')[0]);
  ok('cycles do not overlap and stay inside the night', M.CYC.every((c, k) => c.every((x, i) => x.end <= M.NIGHTS[k].s.length / 2 && x.rem - x.start >= 15 && (!i || x.start === c[i - 1].end))));
  ok('histogram covers every cycle', M.HIST.reduce((p, q) => p + q, 0) === M.STATS.cyc.n);
  near('memoryless chain spreads deep sleep evenly', M.CHAIN[0], 1 / 3, 0.02);
  const c = M.cut(1, 0); ok('no alarm, no loss', c.lost.sleep === 0 && c.lost.r === 0);
  pin({ 'ch1.n': '39', 'ch1.ppl': '20', 'ch1.a': '8', 'ch1.b': '52', 'ch1.c': '17', 'ch1.r': '23', 'ch1.d1': '62', 'ch1.r1': '17', 'ch1.chain': '33', 'ch1.cn': '27', 'ch1.cs': '24', 'ch1.cd': '7', 'ch1.cr': '33' });
  pin({ 'ch2.n': '159', 'ch2.med': '97', 'ch2.lo': '71', 'ch2.hi': '149', 'ch2.near': '15', 'ch2.six': '37', 'ch2.sl': '54', 'ch2.sr': '38', 'ch2.sd': '8' });
  // nights outside the 13-23% range given at the 2026 press conference, recounted from the raw strings
  ok('nights outside 13-23% deep sleep', Number(B['ch8.out']) === DATA.NIGHTS.filter(([, , , runs]) => { const o = { a: 0, b: 0, c: 0, r: 0, w: 0 }; for (const [, q, k] of runs.matchAll(/([wabcr])(\d*)/g)) o[q] += Number(k || 1); const p = o.c / (o.a + o.b + o.c + o.r); return p < 0.13 || p > 0.23; }).length, B['ch8.out']);
  pin({ 'ch8.med': '65', 'ch8.min': '3', 'ch8.max': '175' });
}

/* ch4: scoring rule and trackers */
{
  ok('twelve epochs of 30 s', M.EPOCHS.length === 12 && M.EPOCHS.every(e => e.eeg.length === 1500 && e.eog.length === 750));
  const s = M.EPOCHS.map(e => [e.k, M.slowTime(e.eeg)]);
  ok('the 20% rule picks out N3 among the sleep epochs', s.every(([k, v]) => k === 'w' || (k === 'c') === (v >= 0.2)), JSON.stringify(s));
  ok('eye movements fool it in one wake epoch, as the page says', s.some(([k, v]) => k === 'w' && v > 0.2));
  ok('chin muscles quietest in REM', Math.max(...M.EPOCHS.filter(e => e.k === 'r').map(e => e.emg)) < Math.min(...M.EPOCHS.filter(e => e.k !== 'r').map(e => e.emg)));
  // synthetic check: a 1 Hz sine of 100 microvolts bottom to top is all slow wave, one of 60 is none, 10 Hz is none
  const sine = (hz, pp) => Array.from({ length: 1500 }, (_, i) => pp / 2 * Math.sin(2 * Math.PI * hz * i / 50 + 0.3));
  ok('detector on sines', M.slowTime(sine(1, 100)) > 0.95 && M.slowTime(sine(1, 60)) === 0 && M.slowTime(sine(10, 200)) === 0);
  for (const [d, t] of Object.entries(M.DEV)) for (let j = 0; j < 4; j++) near(`${d} column ${j} adds to 100%`, M.ROWS.reduce((p, q) => p + t[q][j][0], 0), 100, 0.3);
  // consistency: applied to the default night (picked for this), the table gives back the biases the paper reports elsewhere
  const m = { w: 45, light: 245, c: 95, r: 95 }, W = d => M.watch(m, d);
  const a = W('apple'), f = W('fitbit'), o = W('oura');
  near('Apple deep bias, published -43 min', a.avg.c - m.c, -43, 5); near('Apple light bias, published +45', a.avg.light - m.light, 45, 5); near('Apple wake bias, published -7', a.avg.w - m.w, -7, 5);
  near('Fitbit deep bias, published -15', f.avg.c - m.c, -15, 5); near('Fitbit light bias, published +18', f.avg.light - m.light, 18, 6);
  near('Oura deep bias, published not significant', o.avg.c - m.c, 0, 6);
  ok('range contains the average', [a, f, o].every(x => M.ROWS.every(q => x.lo[q] < x.avg[q] && x.hi[q] > x.avg[q])));
  pin({ 'ch4.avg': '54', 'ch4.lo': '29', 'ch4.hi': '82', 'ch4.prec': '89' });
}

/* ch5: power, against a simulation */
{
  let s = 11, hit = 0; const U = () => (s = (s * 48271) % 2147483647) / 2147483647, G = () => Math.sqrt(-2 * Math.log(U())) * Math.cos(2 * Math.PI * U()), N = 20000;
  for (let i = 0; i < N; i++) { let a = 0, b = 0; for (let j = 0; j < 20; j++) { a += G() + 0.277; b += G(); } if (Math.abs(a - b) / 20 / Math.sqrt(2 / 20) > 1.959964) hit++; }
  near('power with 20 per group by simulation', M.power(0.277, 20), hit / N, 0.012); pin({ 'ch5.pow': '14', 'ch5.n80': '205' });
}

/* ch7: against the published figure and constants */
{
  let ss = 0; for (const h of [4, 6, 8]) M.VD.obs[h].forEach((v, i) => { ss += (v - M.debt({ bed: h }).y[i + 1]) ** 2; });
  ok('typical distance from the published group averages is about one lapse', Math.sqrt(ss / 42) < 1.3, Math.sqrt(ss / 42));
  // hold out the 6 h group: slope from the 4 h and 8 h groups only must predict it
  let xy = 0, xx = 0, e6 = 0; for (const h of [4, 8]) M.VD.obs[h].forEach((v, i) => { const x = (8.2 - M.slept(h)) * (i + 1); xy += x * v; xx += x * x; });
  M.VD.obs[6].forEach((v, i) => { e6 += (v - xy / xx * (8.2 - M.slept(6)) * (i + 1)) ** 2; });
  ok('the 6 h group is predicted from the other two within about one lapse', Math.sqrt(e6 / 14) < 1.3, Math.sqrt(e6 / 14));
  ok('orders the groups as published', M.debt({ bed: 4 }).end > M.debt({ bed: 6 }).end && M.debt({ bed: 6 }).end > M.debt({ bed: 8 }).end);
  near('sleep at 6 h in bed (91%)', M.slept(6), 5.46, 1e-9); near('sleep at 8 h in bed (84%)', M.slept(8), 6.72, 1e-9);
  near('last-day value at 4 h against the figure', M.debt({ bed: 4 }).end, 13.9, 2.5); near('at 6 h', M.debt({ bed: 6 }).end, 11.2, 2.5); near('at 8 h', M.debt({ bed: 8 }).end, 4.2, 2.5);
  pin({ 'ch7.s6': '5.5', 'ch7.t6': '38', 'ch7.l6': '10', 'ch7.l4': '16', 'ch7.l8': '5' });
}

/* ch9: against Yin 2017 and Cappuccio 2010 */
{
  const u = M.ucurve();
  for (const h of [5, 6, 8, 9]) near(`observed curve at ${h} h against Yin 2017`, u.at(h), h < 7 ? 1.06 ** (7 - h) : 1.13 ** (h - 7), 0.08);
  ok('short and long arms inside or near Cappuccio 2010 (1.06-1.18 and 1.22-1.38)', u.at(5) > 1.06 && u.at(5) < 1.18 && u.at(9) > 1.22 && u.at(9) < 1.38);
  ok('no true effect by default', u.real.every(x => x === 1)); ok('recording all illness removes the curve', M.ucurve({ seen: 1 }).rr.every(x => Math.abs(x - 1) < 1e-9)); ok('no illness, no curve', M.ucurve({ q: 0 }).rr.every(x => Math.abs(x - 1) < 1e-9));
  // independent: simulate people and count
  let s = 5; const U = () => (s = (s * 48271) % 2147483647) / 2147483647, G = () => Math.sqrt(-2 * Math.log(U())) * Math.cos(2 * Math.PI * U()), c = {}; const P = M.UC;
  for (let i = 0; i < 600000; i++) { const ill = U() < P.q, h = Math.round((ill ? P.mi + P.si * G() : P.mh + P.sh * G()) * 2) / 2; (c[h] = c[h] || [0, 0]); c[h][0]++; c[h][1] += ill ? P.m : 1; }
  const r = h => c[h][1] / c[h][0]; near('risk at 9 h by simulation', u.at(9), r(9) / r(7), 0.05); near('risk at 5 h by simulation', u.at(5), r(5) / r(7), 0.06);
  pin({ 'ch9.a5': '1.13', 'ch9.a9': '1.27', 'ch9.y5': '1.12', 'ch9.y9': '1.28', 'ch9.i7': '12', 'ch9.i9': '29', 'ch9.b5': '1.24', 'ch9.t5': '1.10' });
}
ok('every bound number is finite', Object.values(B).every(v => /^-?[\d.]+$/.test(v)), JSON.stringify(B));

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  for (const k of ek) ok(`en no CJK in ${k}`, !/[\u4e00-\u9fff]/.test(String(E[k])), E[k]);
  const ph = s => (String(s).match(/\{\w+\}/g) || []).sort().join(); for (const k of ek) ok(`same placeholders in ${k}`, ph(Z[k]) === ph(E[k]), ph(Z[k]) + ' / ' + ph(E[k]));
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs'));
  const rawHtml = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), html = unprefill(rawHtml, Z);
  const leftover = (html.replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', leftover.length === 0, leftover.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8') + fs.readFileSync(path.join(DIR, 'data.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.')), missing = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key app.js uses exists', missing.length === 0, missing.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k} exists`, Z[pre + '.' + k] != null);
  ok('page.json layout is essay', PJ.layout === 'essay'); ok('page.json has no status while a draft', PJ.status == null);
  ok('the page does not link to the held draft', !/why-we-get-sleepy/.test(rawHtml + JSON.stringify(Z) + JSON.stringify(E)));
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  for (const [l, T] of [['zh', Z], ['en', E]]) ok(`REGISTRY ${l} title and description match the page`, T['doc.title'].startsWith(REG.title[l]) && T['doc.desc'] === REG.desc[l], T['doc.title']);
  ok('REGISTRY has <= 7 concepts (6 + 1 frontier)', REG.concepts.length <= 7);
  for (const c of REG.concepts) ok(`anchor ${c.anchor} exists in index.html`, rawHtml.includes(`id="${c.anchor.slice(1)}"`));
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase()));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), taken = new Map(), ids = new Set(REG.concepts.map(c => c.id));
  for (const [id, c] of Object.entries(SR.concepts)) if (!ids.has(id)) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const clash = all.filter(a => taken.has(a)); ok('no alias collides with a live concept', clash.length === 0, clash.map(a => a + '<-' + taken.get(a)).join());
  if (!SR.pages[REG.slug]) ok('no concept id already in the atlas', REG.concepts.every(c => !SR.concepts[c.id]));
  ok('relatedPages are live pages', REG.concepts.every(c => c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')), REG.concepts.flatMap(c => c.relatedPages).filter(p => !SR.pages[p] || SR.pages[p].status !== 'live').join());
  const held = path.join(ROOT, 'biology/body/why-we-get-sleepy/REGISTRY.json');
  if (fs.existsSync(held)) {
    const H = JSON.parse(fs.readFileSync(held, 'utf8')), hs = new Set(H.concepts.flatMap(c => [c.id, ...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase()))), both = [...all, ...ids].filter(a => hs.has(a));
    ok('nothing shared with the held draft on sleepiness', both.length === 0, both.join());
  }
}

if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
