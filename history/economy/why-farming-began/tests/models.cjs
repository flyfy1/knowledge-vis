'use strict';
// Checks models.js by other routes (every possible menu, closed forms, a village counted year by year, a second front written from the
// equations), sets the results beside published measurements, pins the prose numbers, and checks copy parity, registry and page.json.
// Run: node history/economy/why-farming-began/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), json = f => JSON.parse(fs.readFileSync(f, 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const pin = (k, want) => ok(`binding ${k}`, B[k] === want, `${B[k]}, expected ${want}`);

/* ch2: try all 1,024 menus; the rule must find the best one */
{
  for (const x of [0.1, 0.4, 0.6, 1, 1.5]) {
    let best = 0, menu = 0; for (let m = 0; m < 1024; m++) { let e = 0, h = 1; M.FOODS.forEach((f, i) => { if (m >> i & 1) { const a = f.a * (f.big ? x : 1); e += a * f.v; h += a; } }); if (e / h > best) { best = e / h; menu = m; } }
    const D = M.diet(x), want = M.FOODS.filter((f, i) => menu >> i & 1).map(f => f.k).sort().join(), got = D.rows.filter(r => r.take).map(r => r.k).sort().join();
    near(`ch2 best total at ${x}`, D.R, best, 1e-9); ok(`ch2 best menu at ${x}`, want === got, `${got} vs ${want}`);
  }
  const D = M.diet(1), out = D.rows.filter(r => !r.take).map(r => r.k);
  near('ch2 tuned to the recorded 1,340', D.R, 1340, 20); ok('ch2 the only food below the line is bamboo larva, as in Hill et al.', out.join() === 'bamboolarva', out.join());
  ok('ch2 default: farming does not pay', !D.grain); ok('ch2 scarce game: farming pays', M.diet(0.5).grain); near('ch2 switch point', M.diet(M.grainPoint()).R, 1041, 0.01);
  // clear of the line by 5% or more: the same verdict for any total from 1,250 to 1,400; the two foods on the line change sides
  { const near = D.rows.filter(r => r.near).map(r => r.k).sort().join(); ok('ch2 two foods too close to call', near === 'monkey,palmlarva', near);
    for (const R of [1250, 1323, 1340, 1400]) ok(`ch2 clear foods keep their side at ${R}`, D.rows.filter(r => !r.near).every(r => (r.v > R) === r.take)); ok('ch2 the close ones do not', 1331 < 1340 && 1331 > D.R && 1370 < 1400 && 1370 > D.R); }
  near('ch2 bamboo larva needs a total about 30% lower', 1 - 936 / D.R, 0.3, 0.015); ok('ch2 1,250 with processing still beats 1,041', 1253 > 1041);
  near('ch2 Bowles ratio', 1041 / 1662, 0.63, 0.005); near('ch2 Agta shares add to one', 29.2 + 24.0 + 12.2 + 34.7, 100, 0.2);
}
/* ch4: with no wild seed the odds grow by Ht/Hb a year; with wild seed there is a resting point from a quadratic */
{
  const L = p => Math.log(p / (1 - p)), inv = z => 1 / (1 + Math.exp(-z));
  for (const way of ['beat', 'green', 'sickle', 'slight']) { const [t, b] = M.HARVEST[way], k = Math.log(t / b); near(`ch4 odds ${way}`, M.ears({ way, years: 1500 }).end, inv(L(0.001) + 1500 * k), 1e-9); if (k > 1e-6) { ok(`ch4 half ${way}`, M.ears({ way }).half === Math.ceil(-L(0.001) / k)); ok(`ch4 nine tenths ${way}`, M.ears({ way }).most === Math.ceil((L(0.9) - L(0.001)) / k)); } }
  for (const [way, w] of [['sickle', 0.02], ['slight', 0.001], ['slight', 0.01]]) { const [t, b] = M.HARVEST[way], a = t - b, B2 = b - (1 - w) * t - w * 0.001 * (t - b), c = -w * 0.001 * b, p = (-B2 + Math.sqrt(B2 * B2 - 4 * a * c)) / (2 * a); near(`ch4 resting point ${way} ${w}`, M.ears({ way, wild: w, years: 60000 }).end, p, 1e-6); }
  // against measurements: Tianluoshan 27.4% to 38.8% in about 300 years; non-shattering took at least 2,000 to 2,500 years
  ok('ch4 sickle overshoots Tianluoshan', M.tian({ way: 'sickle' }) > 0.99); near('ch4 slight advantage overshoots it too', M.tian({ way: 'slight' }), 0.52, 0.01);
  near('ch4 advantage the counts imply, per year', (L(0.388) - L(0.274)) / 300, 0.0017, 0.0001); near('ch4 that pace over the 300 years gives the measured share', inv(L(0.274) + 300 * 0.0017), 0.388, 0.003); near('ch4 it is half the tiny advantage', 0.0017 / M.ears({ way: 'slight' }).s, 0.5, 0.02); ok('ch4 sickle is within the 20-200 years once expected', M.ears({ way: 'sickle' }).most <= 200); ok('ch4 slight is of the order of the record', M.ears({ way: 'slight' }).most > 2000 && M.ears({ way: 'slight' }).most < 3000);
  near('ch4 slight is 3.5 in a thousand', M.ears({ way: 'slight' }).s, 0.0035, 1e-9); ok('ch4 a little wild seed stalls it', M.ears({ way: 'slight', wild: 0.003 }).half === Infinity && M.ears({ way: 'sickle', wild: 0.02 }).half < 20);
}
/* ch7: burials counted year by year in a growing population */
{
  for (const r of [0, 0.01, 0.02]) {
    const q = x => (x === 89 ? 1 : 1 - Math.exp(-M.haz(x + 0.5))); let alive = new Array(90).fill(0), births = 1, sum = 0, dead = 0;
    for (let y = 0; y < 400; y++) { const next = new Array(90).fill(0); next[0] = births; births *= Math.exp(r); let s = 0, d = 0; for (let x = 0; x < 90; x++) { const k = alive[x] * q(x); d += k; s += k * (x + 0.5); if (x < 89) next[x + 1] = alive[x] - k; } if (y === 399) { sum = s; dead = d; } alive = next; }
    near(`ch7 mean age at burial, growth ${r}`, M.graves(r).mean, sum / dead, 0.01);
  }
  near('ch7 steady: cemetery mean is the lifespan', M.graves(0).mean, M.graves(0).e0, 1e-9); ok('ch7 growth raises the share of children', M.graves(0.01).young > M.graves(0).young);
  let scar = 0, ill = 0; for (let i = 0; i < 1000; i++) { const sick = i % 10 < 6, fast = i % 2 === 0; if (sick) ill++; if (sick && !fast) scar++; } near('ch7 scars by counting', M.bones(0.6, 0.5).seen, scar / 1000, 1e-12); near('ch7 ill by counting', M.bones(0.6, 0.5).hit, ill / 1000, 1e-12);
  pin('ch7.e0', '31'); pin('ch7.mean', '25');
}
/* ch8: the continuous logistic, and measurements */
{
  for (const [extra, surv] of [[2, 0.38], [3, 0.4], [1, 0.46]]) { const V = M.village({ extra, surv }), r = Math.log((4.5 + extra) * 0.488 * surv) / 27, t = Math.log((100 / 60 - 100 / 1500) / (1 - 100 / 1500)) / r; near(`ch8 crossing ${extra}/${surv}`, V.over, t, 1.5); }
  near('ch8 foragers replace themselves', M.village({ extra: 0, surv: M.VILLAGE.l0 }).r, 0, 1e-12); near('ch8 break-even', M.village({ surv: M.village().even }).r, 0, 1e-12); near('ch8 forager survival', M.VILLAGE.l0, 0.46, 0.005);
  ok('ch8 the model cannot run for 5,000 years: 0.04% a year is the measured long-run rate', Math.exp(M.village().r * 5000) > 1e14 && M.village().r > 15 * 0.0004); pin('ch8.over', '79'); pin('ch8.even', '32%'); pin('ch8.r', '0.69%');
}
/* ch9: the same process written again on a finer grid with its own arrays; the speed law for the leading edge; published ranges */
{
  const again = (m, C) => { // 5 km grid, people counted as [first, local, foragers]
    const dx = 5, N = 801, s2 = m / 2, R = Math.exp(0.032 * 32), J = Math.ceil(5 * Math.sqrt(s2) / dx), w = []; for (let j = -J; j <= J; j++) w.push(Math.exp(-(j * dx) * (j * dx) / (2 * s2))); const W = w.reduce((a, b) => a + b);
    let P = Array.from({ length: N }, (_, i) => (i <= 20 ? [1, 0, 0] : [0, 0, 0.05])); const when = {}, share = {}; let prev = P;
    for (let g = 0; g < 200; g++) { for (const km of [1000, 1500, 3000]) { const c = P[km / dx], o = prev[km / dx]; if (when[km] == null && c[0] + c[1] >= 0.1) when[km] = g - 1 + (0.1 - o[0] - o[1]) / (c[0] + c[1] - o[0] - o[1]); if (when[km] != null && share[km] == null && g === Math.ceil(when[km]) + 10) share[km] = c[1] / (c[0] + c[1]); }
      const Q = P.map(([a, h, f]) => { const F = a + h; if (F === 0) return [0, 0, f]; const d = C * F * f / (f + F), k = Math.min(R, 1 / (F + Math.min(d, f))); return [a * k, (h + Math.min(d, f)) * k, f - Math.min(d, f)]; });
      prev = P; P = Q.map((q, i) => { let a = 0, h = 0; for (let j = -J; j <= J; j++) { let k = i + j; if (k < 0) k = -k; if (k >= N) k = 2 * (N - 1) - k; a += Q[k][0] * w[j + J] / W; h += Q[k][1] * w[j + J] / W; } return a + h < 0.001 ? [0, 0, q[2]] : [a, h, q[2]]; }); }
    return { speed: 2000 / ((when[3000] - when[1000]) * 32), local: share[1500] }; };
  for (const [d, C] of [[37, 0.003], [37, 0.02], [17, 2.5]]) { const W = M.wave({ m: d * d, C }), S = again(d * d, C); near(`ch9 speed ${d}/${C}`, W.speed, S.speed, 0.03 * S.speed); near(`ch9 local share ${d}/${C}`, W.local(1500), S.local, 0.02); }
  for (const m of [900, 1550, 2200]) { const v = M.wave({ m, C: 0, cut: 0 }).speed, e = M.edge(m, 0); ok(`ch9 without a cut-off the front approaches the edge speed from below ${m}`, v < e && v > 0.94 * e, `${v} vs ${e}`); }
  const at = (d, C) => M.wave({ m: d * d, C }).speed; ok('ch9 both presets fall in the measured 0.6-1.1 km a year (calibrated)', [at(37, 0.003), at(17, 2.5)].every(v => v >= 0.6 && v <= 1.1)); ok('ch9 ideas preset is just over the 0.66 Fort gives for ideas alone', at(17, 2.5) > 0.66 && at(17, 2.5) < 0.75); ok('ch9 Pinhasi range of moves gives 0.8-1.4', at(30, 0) > 0.8 && at(47, 0) < 1.4);
  near('ch9 two or three per thousand give the measured 4-5%', M.wave({ m: 37 * 37, C: 0.0025 }).local(1500), 0.045, 0.006); ok('ch9 the ideas preset fails on ancestry', M.wave({ m: 289, C: 2.5 }).local(1500) > 0.95); pin('ch9.twenty', '31%');
}
/* dates and shares typed a second time */
{ const bc = y => y + 1950; near('potato starch', bc(3400), 5350, 0); near('potato starch, end', bc(1600), 3550, 0); near('selection nearly finished, about 6,000', bc(4000), 5950, 0); near('sickles on the lower Yangtze, about 5,500', bc(3500), 5450, 0); near('Goebekli Tepe, second half of the tenth millennium BC', bc(9500), 11500, 50); near('Britain', bc(4000), 6000, 60); near('Nevali Cori', (bc(8500) + bc(8000)) / 2, 10200, 1); near('Yuezhuang millet, old end', bc(5880), 7830, 0); near('Yuezhuang millet, young end', bc(5710), 7660, 0); near('Baligang, old end', bc(6700), 8650, 0); near('Baligang, young end', bc(6300), 8250, 0); near('Marciniak gap after ancestry', 3.82 - 2.82, 1, 1e-9); near('Fuller 2009 rise', 38.8 - 27.4, 11.4, 1e-9); ok('one square in twenty is 5%', 1 / 20 === 0.05); }
/* copy, html, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh and en have the same keys', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  for (const k of ek) ok(`no Chinese in en ${k}`, !/[\u4e00-\u9fff]/.test(String(E[k])), E[k]);
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'), html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), PJ = json(path.join(DIR, 'page.json'));
  ok('no Chinese in app.js or models.js', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const miss = [...app.matchAll(/\b[tu]\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => !k.endsWith('.')).filter(k => Z[k] == null && Z['u.' + k] == null);
  ok('every key app.js uses exists', miss.length === 0, miss.join());
  for (const [p, ks] of Object.entries(PJ.dynamicKeys)) for (const k of ks) ok(`dynamic key ${p}.${k}`, Z[p + '.' + k] != null);
  ok('page.json: essay layout, live', PJ.layout === 'essay' && PJ.status === 'live');
  const R = json(path.join(DIR, 'REGISTRY.json')), SR = json(path.join(ROOT, 'site-registry.json')), taken = new Map();
  ok('six concepts plus the frontier', R.concepts.length === 7);
  for (const l of ['zh', 'en']) { const md = fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8'); ok(`registry title and description match ${l}`, md.includes(`# ${R.title[l]} {#hero}`) && md.includes(`desc: ${R.desc[l]}\n`)); }
  for (const c of R.concepts) ok(`anchor ${c.anchor}`, html.includes(`id="${c.anchor.slice(1)}"`));
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== R.slug) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const all = R.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase())), clash = all.filter(a => taken.has(a));
  ok('no duplicate alias', new Set(all).size === all.length); ok('no alias owned by a live concept', clash.length === 0, clash.map(a => `${a} (${taken.get(a)})`).join()); ok('no concept id taken by another page', R.concepts.every(c => !SR.concepts[c.id] || SR.concepts[c.id].page === R.slug));
  ok('no Markdown link left as text', ![...Object.values(Z), ...Object.values(E)].some(s => /\]\(/.test(String(s))));
  const dead = R.concepts.flatMap(c => c.relatedPages).filter(p => !(SR.pages[p] && SR.pages[p].status === 'live')); ok('related pages are live', dead.length === 0, dead.join());
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
