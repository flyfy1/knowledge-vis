'use strict';
// Checks the models against published figures, a second method (enumeration, integrals) and separate simulations; then copy
// and registry hygiene. Run: node economics/markets/will-anyone-want-it/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const read = f => fs.readFileSync(path.join(DIR, f), 'utf8');
const load = l => { const c = { window: {} }; vm.runInNewContext(read(`copy.${l}.js`), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(read('page.json'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, g, w, tol) => ok(name, Math.abs(g - w) <= tol, `got ${g}, expected ${w} ± ${tol}`);
let s0 = 12345, s1 = 67890; const rnd = () => { s0 = (36969 * (s0 & 65535) + (s0 >>> 16)) >>> 0; s1 = (18000 * (s1 & 65535) + (s1 >>> 16)) >>> 0; return ((((s0 << 16) + s1) >>> 0) + 0.5) / 4294967296; };
const gauss = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());
const simpson = (f, a, b, m = 2000) => { const h = (b - a) / m; let s = f(a) + f(b); for (let i = 1; i < m; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; };
/* binomial distribution by adding one person at a time, not from factorials */
const dist = (N, p) => { let d = [1]; for (let i = 0; i < N; i++) { const e = new Array(d.length + 1).fill(0); d.forEach((v, k) => { e[k] += v * (1 - p); e[k + 1] += v * p; }); d = e; } return d; };
const sum = a => a.reduce((x, y) => x + y, 0);

/* normal distribution against its integral */
for (const z of [-4, -2.5, -1.959964, -0.3, 0, 1, 2.99, 3.01, 5]) near('Phi ' + z, M.Phi(z), 0.5 + simpson(x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI), 0, z), 1e-9);

/* ch1: best survey price by hand for an even bias; a crowd of simulated people for uneven ones */
{
  for (const m of [1, 1.1, 1.21, 1.35, 1.8]) { const g = M.gap({ m }), at = (100 * m + 20) / 2; near(`even bias ${m}: survey price`, g.at, at, 0.26); near(`even bias ${m}: real profit`, g.real, 100 * (g.at - 20) * Math.max(0, 1 - g.at / 100), 1e-9); ok(`even bias ${m}: true best is 60, 1,600`, g.trueAt === 60 && Math.abs(g.trueBest - 1600) < 1e-9); }
  near('the skewed setting has the 2005 mean', 1.35 * Math.exp(M.SKEW ** 2 / 2), 2.60, 1e-9); near('the slider reaches it', 1.35 * Math.exp(1.15 ** 2 / 2), 2.60, 0.03);
  for (const [m, s] of [[1.35, 1.15], [1.35, 0.5], [1.21, 0.3], [1.21, 0]]) {
    const N = 300000, w = new Float64Array(N); for (let i = 0; i < N; i++) w[i] = 100 * rnd() * m * Math.exp(s * gauss()); w.sort();
    const share = x => { let a = 0, b = N; while (a < b) { const q = (a + b) >> 1; if (w[q] < x) a = q + 1; else b = q; } return 1 - a / N; };
    const g = M.gap({ m, s }); for (const x of [30, 60, 100, 200]) near(`people ${m}/${s}: say yes at ${x}`, g.S(x), share(x), 0.004);
    let best = 0; for (let x = 20; x <= 500; x++) best = Math.max(best, 100 * (x - 20) * share(x)); near(`people ${m}/${s}: promised profit`, g.hoped, best, best * 0.012);
  }
  ok('wild answers: nobody buys at the recommended price', M.gap({ m: 1.35, s: 1.15 }).real === 0);
  ok('an even bias misjudges profit more than price', [1.1, 1.21, 1.35, 1.5].every(m => { const g = M.gap({ m }); return g.over - 1 > g.lost && g.over - 1 > g.at / 60 - 1; }));
}
/* ch3: Clopper-Pearson limits against integrals of the beta density; rule of three; chances by enumeration */
{
  for (const [k, N] of [[0, 20], [0, 30], [1, 30], [3, 30], [3, 5], [5, 5], [10, 200]]) {
    const L = M.limits(k, N), B2 = (a, b, x) => { const f = u => u ** (a - 1) * (1 - u) ** (b - 1); return simpson(f, 0, x, 4000) / simpson(f, 0, 1, 4000); };
    if (k > 0) near(`${k}/${N}: lower limit`, B2(k, N - k + 1, L.lo), 0.025, 2e-4); else ok(`${k}/${N}: lower limit is 0`, L.lo === 0);
    if (k < N) near(`${k}/${N}: upper limit`, B2(k + 1, N - k, L.hi), 0.975, 2e-4); else ok(`${k}/${N}: upper limit is 1`, L.hi === 1);
  }
  for (const N of [20, 30, 50, 100, 500]) { near(`0 of ${N}: 5% left at the limit`, dist(N, M.zeroTop(N))[0], 0.05, 1e-9); const q = 3 / N / M.zeroTop(N); ok(`3/n is close and a little high for ${N}`, q > 0.99 && q < 1.09, q); }
  near('no sale in 30 at 5%', M.few({ n: 30, k: 0, r: 0.05 }).soFew, 0.95 ** 30, 1e-12);
  for (const [k, N, p] of [[2, 30, 0.1], [7, 200, 0.05], [90, 500, 0.2]]) { const d = dist(N, p); near(`at most ${k} of ${N}`, M.atMost(k, N, p), sum(d.slice(0, k + 1)), 1e-10); near(`at least ${k} of ${N}`, M.atLeast(k, N, p), sum(d.slice(k)), 1e-10); }
  for (const p of [0.05, 0.1, 0.2, 0.5]) near('heard at least once ' + p, M.heard(p, 5), 1 - dist(5, p)[0], 1e-12);
  near('Nielsen: 31% each, five people, about 85%', M.heard(0.31, 5), 0.85, 0.01);
}
/* ch5: counting, and 200,000 ideas put through the test */
{
  for (const o of [{}, { k: 6 }, { b: 0.02 }, { b: 0.3 }, { n: 60, k: 2 }, { n: 1000, k: 19 }]) {
    const r = M.sieve(o), h = sum(dist(r.p.n, 0.03).slice(r.p.k)), s = sum(dist(r.p.n, 0.01).slice(r.p.k)); near('good ideas pass ' + JSON.stringify(o), r.hit, h, 1e-9); near('bad ideas pass ' + JSON.stringify(o), r.slip, s, 1e-9);
    near('wanted given a pass ' + JSON.stringify(o), r.ifPass, r.p.b * h / (r.p.b * h + (1 - r.p.b) * s), 1e-9); near('wanted given a fail', r.ifFail, r.p.b * (1 - h) / (r.p.b * (1 - h) + (1 - r.p.b) * (1 - s)), 1e-9);
  }
  let pass = 0, real = 0; for (let i = 0; i < 100000; i++) { const g = rnd() < 0.1; let c = 0; for (let j = 0; j < 200; j++) if (rnd() < (g ? 0.03 : 0.01)) c++; if (c >= 4) { pass++; if (g) real++; } } near('simulated ideas', real / pass, M.sieve().ifPass, 0.012);
  const r = M.sieve(); ok('dg-tree counts 85, 128, 213, 40%', Math.round(1000 * r.good) === 85 && Math.round(1000 * r.bad) === 128 && Math.round(1000 * r.pass) === 213 && Math.round(100 * r.ifPass) === 40);
}
/* ch6: false alarms: simulated Gaussian walks, McPherson's ten looks, and the nominal level that restores 5% */
const walk = (L, d, bound, N) => { let c = 0; for (let i = 0; i < N; i++) { let s = 0; for (let k = 1; k <= L; k++) { s += d + gauss(); if (Math.abs(s) > bound * Math.sqrt(k)) { c++; break; } } } return c / N; };
{
  near('one look: 5%', M.crossing(1, 0).any, 0.05, 1e-9); for (const L of [2, 5, 10, 20, 40]) near(`${L} looks: simulated walks`, M.crossing(L, 0).any, walk(L, 0, M.Z, 100000), 0.005);
  const ten = M.crossing(10, 0).any; ok('ten looks: "nearly 20%" (McPherson 1974)', ten > 0.18 && ten < 0.2, ten);
  let z = 2; while (2 * (1 - M.Phi(z)) > 0.0107) z += 1e-4; near('ten looks at 1.07% each: 5% (McPherson 1974)', walk(10, 0, z, 200000), 0.05, 0.0025);
  near('with a real difference', M.crossing(20, 0.6).any, walk(20, 0.6, M.Z, 100000), 0.005);
  ok('sample size 2.0% to 2.5% is about 13,800', Math.abs(M.need(0.02, 0.025) - 13800) < 30, M.need(0.02, 0.025));
  const bin = (N, p) => { let c = 0, i = 0; for (;;) { i += Math.floor(Math.log(rnd()) / Math.log(1 - p)) + 1; if (i > N) return c; c++; } };
  const test = (a, b, N, L) => { let x = 0, y = 0; for (let k = 1; k <= L; k++) { x += bin(N / L, a); y += bin(N / L, b); const m = N * k / L, q = (x + y) / 2 / m, v = (y - x) / m / Math.sqrt(2 * q * (1 - q) / m); if (Math.abs(v) > 1.959964) return { hit: 1, d: (y - x) / m }; } return { hit: 0 }; };
  let hit = 0, hit4 = 0, f20 = 0; const R = 5000; for (let i = 0; i < R; i++) { hit += test(0.02, 0.025, 13807, 1).hit; hit4 += test(0.02, 0.04, 1139, 1).hit; f20 += test(0.02, 0.02, 14000, 20).hit; }
  near('80% power with real visitors, 2.5%', hit / R, 0.8, 0.02); near('80% power, 4.0%', hit4 / R, 0.8, 0.025); near('twenty looks with real visitors', f20 / R, M.crossing(20, 0).any, 0.02);
  let over = 0, cnt = 0; for (let i = 0; i < 3000; i++) { const r = test(0.02, 0.025, 14000, 20); if (r.hit && r.d > 0) { over += r.d; cnt++; } } ok('stopping at the first win exaggerates a real difference', over / cnt > 0.005 * 1.15, over / cnt);
  const runs = M.runs({}, 3000, 4); near('the drawn lines cross as often as the formula says', runs.filter(r => r.stop >= 0).length / 3000, M.crossing(20, 0).any, 0.025);
}
/* ch7: simulated ideas. The best cut-off is found by trying them all, not from the prior. Then the direction at many settings */
{
  const t3 = () => gauss() / Math.sqrt((gauss() ** 2 + gauss() ** 2 + gauss() ** 2) / 3), N = 400000;
  for (const [a, k] of [[0, 10], [0, 50], [3, 10], [3, 100]]) {
    const se = 100 * Math.sqrt(2 * 0.05 * 0.95 / (20000 / k / 2)), all = []; for (let i = 0; i < N; i++) { const d = -0.2 + 0.5 * (a ? t3() : gauss()); all.push([d + se * gauss(), d]); }
    all.sort((x, y) => y[0] - x[0]); let s = 0, best = 0; for (const x of all) { s += x[1]; if (s > best) best = s; } const g = M.gain(20000 / k, a); near(`tail ${a}, ${k} ideas: gain`, g, best / N, Math.max(0.004, g * 0.04));
  }
  let dir = true, big = true; for (const v of [5000, 10000, 20000]) for (const w of [0.3, 0.5, 0.7]) for (const mid of [-0.1, -0.2, -0.4]) { const b = a => M.split({ v, a, w, mid }).top.k; if (!(b(0) <= b(5) && b(5) <= b(3) && b(0) < b(3))) dir = false; if (M.split({ v: 5000, a: 0, w, mid }).top.k > M.split({ v: 20000, a: 0, w, mid }).top.k) big = false; }
  ok('fatter tails favour more ideas at all 27 settings (direction of Azevedo et al.)', dir); ok('fewer visitors favour fewer ideas', big);
  ok('same standard deviation: the fat tail still favours more', [5000, 10000].every(v => M.split({ v, a: 3 }).top.k > M.split({ v, a: 0, w: 0.5 * Math.sqrt(3) }).top.k));
  ok('at Bing\'s estimated tail (1.31), one idea is far from best', M.split({ a: 1.31 }).curve[0].y / M.split({ a: 1.31 }).top.y < 0.05);
  ok('text: if the average idea is not bad, more is better', M.split({ mid: 0 }).top.k === 200);
  /* the thin-tail optimum at other middles, by its own integral: E[max(m, 0)] with m normal(mid, s) */
  const own = mid => { let b = [0, -1]; for (const k of M.KS) { const se = 100 * Math.sqrt(4 * 0.05 * 0.95 * k / 20000), s = 0.25 / Math.sqrt(0.25 + se * se), g = k * simpson(x => Math.max(0, x) * Math.exp(-(((x - mid) / s) ** 2) / 2) / s / Math.sqrt(2 * Math.PI), mid - 9 * s, mid + 9 * s, 6000); if (g > b[1]) b = [k, g]; } return b[0]; };
  for (const [key, mid] of [['ch7.a4', -0.4], ['ch7.k0', -0.2], ['ch7.a1', -0.1], ['ch7.a0', 0]]) ok(`text: best number when the average idea is ${mid}`, String(own(mid)) === B[key], own(mid) + ' / ' + B[key]);
  ok('text: fat-tail counts at three averages (checked in review with a separate program)', B['ch7.f4'] === '50' && B['ch7.k3'] === '100' && B['ch7.f1'] === '200');
  /* rough intervals worked back from the published p values */
  const back = (e, p) => { const z = -[...Array(60)].reduce(([a, b]) => { const m = (a + b) / 2; return M.Phi(m) < p / 2 ? [m, b] : [a, m]; }, [-9, 0])[0]; return [e - 1.96 * e / z, e + 1.96 * e / z]; };
  const c1 = back(9.8, 0.001), c2 = back(6999, 0.03); ok('trial intervals 4 to 16 points, 700 to 13,300 euros', Math.round(c1[0]) === 4 && Math.round(c1[1]) === 16 && Math.round(c2[0] / 100) === 7 && Math.round(c2[1] / 100) === 133, [c1, c2].join());
}
/* published counts */
{
  const c = M.PUB.car; near('car: 44%', c.yesBought / c.yes, 0.44, 0.005); near('car: 1%', c.noBought / c.no, 0.01, 0.001); near('car: 95 said yes, 51 bought, nearly double', c.yes / (c.yesBought + c.noBought), 1.86, 0.01);
  const L = [628840, 500434, 433559, 385941, 347723, 318339, 293400, 269048, 250803, 236663, 218254]; ok('BLS percentages follow from BLS counts', L.every((v, i) => Math.abs(100 * v / L[0] - M.PUB.bls[i]) < 0.06));
  near('Murphy: 10 at 10.3 and 73 at 1.54 give 2.60', (10 * 10.3 + 73 * 1.54) / 83, 2.60, 0.02); ok('trials: 116 + 250 + 132 + 261 = 759', 116 + 250 + 132 + 261 === 759);
  near('card: a good idea turned away', M.atMost(2, 60, 0.1), sum(dist(60, 0.1).slice(0, 3)), 1e-10); near('card: a weak idea slips through', M.atLeast(3, 60, 0.02), sum(dist(60, 0.02).slice(3)), 1e-10);
}
/* diagrams to scale */
{
  const bars = f => [...read(`figures/dg-${f}.html`).matchAll(/<rect x="[\d.]+" y="[\d.]+" width="([\d.]+)" height="([\d.]+)"[^>]*data-v="([\d.]+)"/g)].map(m => [+m[1], +m[2], +m[3]]);
  for (const [f, i, k, cnt] of [['stated', 0, 1.15, 4], ['heard', 0, 2.9, 4], ['looks', 0, 9, 5], ['bls', 1, 1.5, 11], ['trial', 0, 18, 5]]) { const b = bars(f); ok(`dg-${f} bars to scale`, b.length === cnt && b.every(x => Math.abs(x[i] - x[2] * k) < 0.12), JSON.stringify(b)); }
  const dots = read('figures/dg-car.html').match(/<circle[^>]*>/g); ok('dg-car: 95 dots, 42 gold', dots.length === 95 && dots.filter(d => d.includes('#e9b949')).length === 42);
}
/* numbers typed by hand in aria texts and captions */
{
  for (const [k, list] of [['dg.heard.aria', [0.05, 0.1, 0.2, 0.5].map(p => M.heard(p, 5))], ['dg.looks.aria', [1, 5, 10, 20, 40].map(L => M.crossing(L, 0).any)]]) for (const C of [Z, E]) ok(k, list.every(v => C[k].includes(Math.round(100 * v) + '%')), C[k]);
  ok('bindings', B['ch3.z20'] === '13.9' && B['ch3.z30'] === '9.5' && B['ch6.need'] === '13,800' && B['ch6.l10'] === '19' && B['ch6.l20'] === '25' && B['ch5.pass'] === '40', JSON.stringify(B));
}
/* copy and registry */
{
  const CJK = /[\u4e00-\u9fff]/;
  ok('same keys', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
  for (const k of Object.keys(E)) if (CJK.test(String(E[k]))) ok('no Chinese in en ' + k, false);
  ok('no Chinese in scripts', !CJK.test(read('app.js') + read('models.js')));
  const tags = s => (String(s).match(/<[^>]+>/g) || []).filter(x => !/lang|href/.test(x)).sort().join(), odd = Object.keys(Z).filter(k => tags(Z[k]) !== tags(E[k])); ok('same markup in both editions', !odd.length, odd.join());
  const vars = s => [...new Set(String(s).match(/\{\w+\}/g) || [])].sort().join(), oddv = Object.keys(Z).filter(k => vars(Z[k]) !== vars(E[k])); ok('same variables', !oddv.length, oddv.join());
  const used = [...read('app.js').matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.')); ok('keys used by app.js exist', used.every(k => Z[k] != null), used.filter(k => Z[k] == null).join());
  for (const [p, ks] of Object.entries(PJ.dynamicKeys)) for (const k of ks) ok(`dynamic key ${p}.${k}`, Z[p + '.' + k] != null);
  ok('page is live', PJ.status === 'live'); ok('en description under 160', E['doc.desc'].length <= 160, E['doc.desc'].length);
  const REG = JSON.parse(read('REGISTRY.json')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), html = read('index.html');
  ok('at most 6 concepts and a frontier', REG.concepts.length <= 7); ok('registry description matches the page', REG.desc.en === E['doc.desc'] && REG.desc.zh === Z['doc.desc']);
  const taken = new Map(); for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== REG.slug) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase()));
  ok('aliases free', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).map(a => a + ' > ' + taken.get(a)).join()); ok('aliases distinct', new Set(all).size === all.length);
  for (const c of REG.concepts) { ok('anchor ' + c.anchor, html.includes(`id="${c.anchor.slice(1)}"`)); ok('id free ' + c.id, !SR.concepts[c.id] || SR.concepts[c.id].page === REG.slug); ok('related live ' + c.id, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live'), c.relatedPages.join()); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
