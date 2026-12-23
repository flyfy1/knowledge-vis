'use strict';
// Checks the page's models against calculations that share no code with models.js, pins the numbers the prose states, and
// verifies copy parity, English without Chinese, and REGISTRY.json.
// Run: node society/work/why-projects-run-late/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const say = (key, want) => ok(`prose ${key}`, B[key] === want, `${B[key]}, expected ${want}`);

/* an independent sampler: another generator (xorshift128) and the polar method for normals */
let x = 123456789, y = 362436069, z = 521288629, w = 88675123;
const U = () => { const t = x ^ (x << 11); x = y; y = z; z = w; w = (w ^ (w >>> 19) ^ t ^ (t >>> 8)) >>> 0; return (w + 0.5) / 4294967296; };
let spare = null;
const G = () => { if (spare != null) { const v = spare; spare = null; return v; } let a, b, s; do { a = 2 * U() - 1; b = 2 * U() - 1; s = a * a + b * b; } while (s >= 1 || s === 0); const m = Math.sqrt(-2 * Math.log(s) / s); spare = b * m; return a * m; };
const NS = 200000, se = p => Math.sqrt(Math.max(p * (1 - p), 1e-4) / NS), TOL = 4.5;
const mc = (name, draw, model) => { const v = []; for (let i = 0; i < NS; i++) v.push(draw()); const hit = v.filter(q => q <= model.at).length / NS; near(name + ' on time', model.on, hit, TOL * se(hit) + 0.001); if (model.p80) { const F = v.filter(q => q <= model.p80).length / NS; near(name + ' 80% date', F, 0.8, TOL * se(0.8) + 0.002); } if (model.mean) near(name + ' mean', v.reduce((a, b) => a + b, 0) / NS, model.mean, 0.004 * model.mean); };

/* special functions against known values */
near('normal 1.96', M.Phi(1.96), 0.9750021, 1e-6);
near('normal 80%', M.Z80, 0.8416212, 1e-6);
near('gamma(1, x) is exponential', M.gammaP(1, 2), 1 - Math.exp(-2), 1e-12);

/* ch1: chain. One task by hand, then the sum by simulation, for three shapes of task */
{
  const s = 0.6;
  near('mode', M.taskShape(s).mode, 5 * Math.exp(-0.36), 1e-9); near('mean', M.taskShape(s).mean, 5 * Math.exp(0.18), 1e-9);
  near('one task at its median is even odds', M.chain({ n: 1 }).on, 0.5, 0.002);
  const T = (r, q) => 5 * Math.exp(s * (Math.sqrt(r) * q + Math.sqrt(1 - r) * G()));
  const chainDraw = (k, r) => () => { const q = G(); let t = 0; for (let i = 0; i < k; i++) t += T(r, q); return t; };
  for (const [o, k, r] of [[{}, 10, 0], [{ n: 5 }, 5, 0], [{ n: 20 }, 20, 0], [{ r: 0.5 }, 10, 0.5], [{ est: 'mean' }, 10, 0], [{ est: 'mean', n: 20 }, 20, 0], [{ est: 'mode' }, 10, 0]]) { const c = M.chain(o); mc('chain ' + JSON.stringify(o), chainDraw(k, r), { at: c.plan, on: c.on, p80: c.p80, mean: c.exactMean }); near('grid keeps the mean ' + JSON.stringify(o), c.mean, c.exactMean, 0.01 * c.exactMean); }
  // booked start days, simulated on the calendar: start = later of the previous finish and the planned day
  const booked = (k, r, E) => () => { const q = G(); let f = 0; for (let i = 0; i < k; i++) f = Math.max(f, i * E) + T(r, q); return f; };
  for (const o of [{ booked: true }, { booked: true, est: 'mean' }, { booked: true, est: 'mean', r: 0.3 }, { booked: true, est: 'p80' }]) { const c = M.chain(o); mc('booked ' + JSON.stringify(o), booked(10, o.r || 0, c.E), { at: c.plan, on: c.on, p80: c.p80 }); }
  // lesson does not hang on the log-normal: gamma (sum of n gammas is a gamma, so exact by another route), and a triangle
  const cv2 = Math.exp(0.36) - 1, k = 1 / cv2, th = 5 / M.solve(v => M.gammaP(k, v), 0.5, 0, 50);
  near('gamma chain against the closed form', Number(B['ch1.gam']) / 100, M.gammaP(10 * k, 50 / th), 0.006);
  const tri = () => { const a = 3, b = 15, c = 4, u = U(), fc = (c - a) / (b - a); return u < fc ? a + Math.sqrt(u * (b - a) * (c - a)) : b - Math.sqrt((1 - u) * (b - a) * (b - c)); }, med = 15 - Math.sqrt(0.5 * 12 * 11);
  let hit = 0; for (let i = 0; i < 50000; i++) { let t = 0; for (let j = 0; j < 10; j++) t += tri(); if (t <= 10 * med) hit++; } ok('triangular tasks: medians added up are usually missed', hit / 50000 < 0.45, hit / 50000);
  near('triangular tasks in the prose', Number(B['ch1.tri']) / 100, hit / 50000, 0.012);
  { const a = 10 * Math.log(2); let t = 1, q = 0; for (let j = 0; j < 10; j++) { q += t; t *= a / (j + 1); } near('exponential tasks against the Poisson sum', Number(B['ch1.expo']) / 100, 1 - Math.exp(-a) * q, 0.006); }
  // one cause behind everything: ten tasks are one task ten times as long
  { const v = []; for (let i = 0; i < NS; i++) v.push(50 * Math.exp(s * G())); v.sort((a, b) => a - b); near('all in common: even odds at 50 days', v.filter(q => q <= 50).length / NS, 0.5, 0.006); near('all in common: 80% date', Number(B['ch1.p80All']), v[Math.floor(0.8 * NS)], 1); }
  for (const sp of [0.3, 0.6, 1]) for (const r of [0, 0.3, 0.6, 0.9]) { const c = M.chain({ s: sp, r }); ok(`plan of middles stays well short of the 80% date, spread ${sp}, common ${r}`, c.on < 0.5 && c.p80 > 1.1 * c.plan); }
  // and a symmetric task gives no lateness: adding up middles is then fair
  hit = 0; for (let i = 0; i < 50000; i++) { let t = 0; for (let j = 0; j < 10; j++) t += 3 + 4 * U(); if (t <= 50) hit++; } near('symmetric tasks: even odds', hit / 50000, 0.5, 0.012);
  for (const sp of [0.2, 0.4, 0.6, 0.8, 1]) { const a = M.chain({ s: sp, n: 5 }).on, b = M.chain({ s: sp, n: 10 }).on, c = M.chain({ s: sp, n: 20 }).on; ok(`longer chains are later, spread ${sp}`, a > b && b > c && a < 0.5); ok(`means are about fair, spread ${sp}`, Math.abs(M.chain({ s: sp, est: 'mean' }).on - 0.55) < 0.05); }
}

/* ch2 */
{ let s = 0; for (let m = 0; m < 32; m++) { let q = 1; for (let j = 0; j < 5; j++) q *= (m >> j) & 1 ? 0.8 : 0.2; if (m === 31) s = q; } near('five at 80%, listed out', M.allOn(0.8, 5), s, 1e-12); say('ch2.all5', '32.8'); say('ch2.need', '96'); near('need', Math.pow(0.956352, 5), 0.8, 1e-4); }

/* ch3: a tiny project with whole-day tasks, every case listed, against the page's convolution and product rule */
{
  const pa = [0, 0.5, 0.3, 0.2], pb = [0, 0.2, 0.5, 0.3], pc = [0, 0.4, 0.1, 0.5], L = 12, pad = p => Float64Array.from({ length: L }, (_, i) => p[i] || 0);
  const direct = new Float64Array(L); for (let a = 1; a < 4; a++) for (let b = 1; b < 4; b++) for (let c = 1; c < 4; c++) for (let e = 1; e < 4; e++) direct[a + Math.max(b, c) + e] += pa[a] * pb[b] * pc[c] * pa[e];
  const cb = M.cum(pad(pb)), cc = M.cum(pad(pc)), mx = cb.map((v, i) => v * cc[i] - (i ? cb[i - 1] * cc[i - 1] : 0)), got = M.conv(M.conv(pad(pa), mx), pad(pa));
  for (let i = 0; i < L; i++) near('tiny network day ' + i, got[i], direct[i], 1e-12);
  const P = M.NET;
  for (const o of [{}, { b: 8 }, { r: 0.5 }, { c: 1, d: 1 }, { s: 0.2 }]) {
    const q = Object.assign({}, P, o), net = M.network(o), win = [0, 0, 0], T = (m, g) => m * Math.exp(q.s * (Math.sqrt(q.r) * g + Math.sqrt(1 - q.r) * G()));
    mc('network ' + JSON.stringify(o), () => { const g = G(), br = [T(q.b, g), T(q.c, g), T(q.d, g)], m = Math.max(...br); win[br.indexOf(m)]++; return T(q.a, g) + m + T(q.e, g); }, { at: net.plan, on: net.on, p80: net.p80 });
    for (let j = 0; j < 3; j++) near(`share of runs on path ${j} ${JSON.stringify(o)}`, net.crit[j], win[j] / NS, 0.006);
  }
  // shared causes make joins kinder and late finishes later, whatever the spread
  for (const s of [0.2, 0.4, 0.6]) { const a = M.network({ s }), b = M.network({ s, r: 0.8 }); ok('shared cause: more often on time, spread ' + s, b.on > a.on); const c = M.chain({ s }), d = M.chain({ s, r: 0.5 }); ok('shared cause: later 80% date, spread ' + s, d.on > c.on && d.p80 > c.p80); }
  const dr = M.netDraws({}, 20000, 7); near('the lab\'s own draws', dr.filter(v => v <= 19).length / 20000, M.network({}).on, 0.013);
}

/* ch5: four queues in tandem, simulated customer by customer */
{
  const k = 4, sim = (rho, N) => { const free = [0, 0, 0, 0]; let t = 0, sum = 0, cnt = 0, over = 0; const p80 = M.handoff({ rho }).p80; for (let i = 0; i < N; i++) { t += -Math.log(U()) / rho; let v = t; for (let j = 0; j < k; j++) { v = Math.max(v, free[j]) - Math.log(U()); free[j] = v; } if (i > N / 20) { sum += v - t; cnt++; if (v - t > p80) over++; } } return [sum / cnt, over / cnt]; };
  const a = sim(0.5, 400000), b = sim(0.8, 3000000);
  near('tandem queues at 50%', a[0], M.handoff({ rho: 0.5 }).mean, 0.1); near('tandem queues at 80%', b[0], M.handoff({}).mean, 0.6); near('one in five waits longer', b[1], 0.2, 0.015);
  // constant job length, one team at 80%: mean time in system 1 + 0.8 / (2 * 0.2) = 3
  let wt = 0, sm = 0; const N = 1500000; for (let i = 0; i < N; i++) { sm += wt + 1; wt = Math.max(0, wt + 1 + Math.log(U()) / 0.8); } near('one team, equal jobs', sm / N, M.handoff({ k: 1 }).same, 0.06);
  // two people per team: closed form h / (1 - rho^2); any number of people: Little's law on the birth-death chain
  for (const rho of [0.5, 0.8, 0.95]) near('two people per team, busy ' + rho, M.pooled({ c: 2, rho }), 1 / (1 - rho * rho), 1e-9);
  for (const c of [1, 2, 3, 5]) { const lam = c * 0.8; let p = 1, S = 0, L = 0; for (let j = 0; j < 3000; j++) { S += p; L += j * p; p *= lam / Math.min(j + 1, c); } near('people per team ' + c, M.pooled({ c }), L / S / lam, 1e-8); }
  say('ch5.two', '11');
  ok('teams multiply the wait', M.handoff({ k: 4 }).mean === 4 * M.handoff({ k: 1 }).mean);
}

/* ch8: closed form for the ramp (output is a quadratic until day T) and a day-by-day sum by hand */
{
  for (const o of [{}, { W: 400 }, { W: 100, T: 5, m: 0.1 }, { c: 0 }]) {
    const P = Object.assign({}, M.BROOKS, o), r = M.brooks(o), e0 = 1 - P.c * (P.n0 - 1), N = P.n0 + P.a, e1 = 1 - P.c * (N - 1);
    near('no one added ' + JSON.stringify(o), r.keep.days, P.W / (P.n0 * e0), 1e-9);
    const base = P.n0 * e1 - P.a * P.m, atT = base * P.T + P.a * e1 * P.T / 2; let t;
    if (atT >= P.W) { const A = P.a * e1 / (2 * P.T); t = (-base + Math.sqrt(base * base + 4 * A * P.W)) / (2 * A); } else t = P.T + (P.W - atT) / (N * e1);
    near('people added ' + JSON.stringify(o), r.add.days, t, 0.12);
  }
  const d = M.brooks({}); ok('default: adding is later', d.add.days > d.keep.days); ok('big job: adding is sooner', M.brooks({ W: 400 }).gain > 10);
  near('break-even is where the two finish together', M.brooks({ W: d.even }).gain, 0, 0.25);
  let pairs = 0; for (let i = 0; i < 10; i++) for (let j = i + 1; j < 10; j++) pairs++; ok('links among ten', d.links1 === pairs && d.links0 === 15);
  // both outcomes exist for other settings too
  for (const T of [10, 30, 60]) for (const m of [0.1, 0.3, 0.5]) { ok(`large jobs gain, ramp ${T}, teaching ${m}`, M.brooks({ T, m, W: 1500 }).gain > 0); if (m >= 0.3) ok(`small jobs lose, ramp ${T}, teaching ${m}`, M.brooks({ T, m, W: 20 }).gain < 0); }
}

/* ch9: coverage by brute force, for each shape */
{
  const draw = { even: () => 1.2 * Math.exp(0.3 * G()), tail: () => (U() < 0.8 ? 1.05 * Math.exp(0.2 * G()) : 1.3 * Math.pow(U(), -1 / 1.3)), two: () => (U() < 0.6 ? 1.05 * Math.exp(0.12 * G()) : 1.9 * Math.exp(0.2 * G())) };
  for (const shape of Object.keys(draw)) for (const [nn, off] of [[19, 1], [4, 1], [49, 1], [19, 1.3]]) {
    const r = M.outside({ shape, n: nn, off }); let hit = 0, inn = 0; const N = 40000;
    for (let i = 0; i < N; i++) { const a = []; for (let j = 0; j < nn; j++) a.push(draw[shape]()); a.sort((p, q) => p - q); const v = draw[shape]() * off; if (v <= a[Math.ceil(0.8 * (nn + 1) - 1e-9) - 1]) hit++; if (v <= 1.15) inn++; }
    near(`${shape} n=${nn} off=${off}: past projects`, r.cov, hit / N, 0.011); near(`${shape} off=${off}: add 15%`, r.inside, inn / N, 0.011);
    if (off === 1) near(`${shape} n=${nn}: k/(n+1)`, r.cov, r.theory, 0.003);
  }
  near('beta by hand, k = n = 4', M.betaCdf(4, 4, 0.7), Math.pow(0.7, 4), 1e-12);
}

/* arithmetic on published figures */
near('four builders used more labour', 111.5 / 72.39 - 1, 0.54, 0.001); ok('but less clock time', 111.5 / 4 < 72.39 / 2);
near('first experiment', 52.64 / 36.33 - 1, 0.45, 0.002); ok('less clock time there too', 52.64 / 4 < 36.33 / 2); say('ch8.more1', '45'); say('ch8.more', '54');
near('distributed changes, A', 12.7 / 5, 2.54, 1e-9); near('distributed changes, B', 18 / 7, 2.57, 0.01);

/* copy, HTML, registry */
if (fs.existsSync(path.join(DIR, 'copy.en.js'))) {
  const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
  const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  for (const k of ek) ok(`en no CJK in ${k}`, !/[\u4e00-\u9fff]/.test(String(E[k])), E[k]);
  // every computed number stands in both languages
  for (const l of ['zh', 'en']) { const src = fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8'), used = new Set([...src.matchAll(/\{=([\w.]+)\}/g)].map(m => m[1])); for (const k of used) ok(`${l} binding ${k}`, B[k] != null); for (const k of Object.keys(B)) ok(`${l} uses ${k}`, used.has(k)); }
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs')), raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed Chinese in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'); ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const miss = [...new Set([...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.') && Z[k] == null))]; ok('keys used by app.js exist', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys || {})) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page is live', PJ.status === 'live');
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')); ok('six concepts and the frontier', R.concepts.length <= 7);
  for (const c of R.concepts) ok(`anchor ${c.anchor}`, raw.includes(`id="${c.anchor.slice(1)}"`));
  const all = R.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase())); ok('no duplicate alias', new Set(all).size === all.length);
  const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), taken = new Map(); for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== R.slug) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const clash = all.filter(a => taken.has(a)); ok('no alias clash', clash.length === 0, clash.join()); ok('new concept ids', R.concepts.every(c => !SR.concepts[c.id] || SR.concepts[c.id].page === R.slug));
  ok('related pages are live', R.concepts.every(c => c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')));
}

if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
