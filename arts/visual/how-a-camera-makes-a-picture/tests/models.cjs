'use strict';
// Checks the page's models against calculations that do not use them (rays traced through a lens, Zeiss's printed table, OpenStax's
// example, Martinec's measured noise, stepping a walker through time, sRGB rebuilt from its primaries), pins the prose numbers, and
// verifies copy parity, REGISTRY.json and HTML hygiene. Run: node arts/visual/how-a-camera-makes-a-picture/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);

/* ch1: the least total width found by trying every diameter, and Mielenz's two published radii √(2λr), √(3.6λr) as diameters of 2a */
for (const r of [50, 100, 300]) { let b = [1e9]; for (let d = 0.05; d < 4; d += 0.0005) { const w = d + 2 * 550e-6 * r / d; if (w < b[0]) b = [w, d]; } near(`ch1 best hole at ${r} mm by scanning`, M.pinhole({ r }).best, b[1], 0.001); near(`ch1 blur there`, M.pinhole({ r, d: b[1] }).blur, b[0], 1e-9); }
near('ch1 Rayleigh ÷ Petzval', M.pinhole().rayleigh / M.pinhole().best, Math.sqrt(1.8), 1e-12);

/* ch2: OpenStax, University Physics 3, §2.6: f = 5.00 mm, 50 cm → 5.05 mm, 5 m → 5.005 mm */
near('ch2 OpenStax 50 cm', M.imageDist(5, 500), 5.05, 0.005); near('ch2 OpenStax 5 m', M.imageDist(5, 5000), 5.005, 0.0005);
/* sunny 16: f/16 at 1/100 s equals f/8 at 1/400 s; and it is about EV 15 */
near('ch2 sunny 16 at f/8', M.sunny(8, 100), 1 / 400, 1e-12); near('ch2 sunny 16 as exposure value', Math.log2(256 / M.sunny(16, 100)), 15, 0.4);

/* ch3: trace two edge rays. A thin lens bends a ray at height h by −h/f in slope; no image distance is used. */
const traced = (f, N, s, u) => { const h = f / N / 2, slope = z => h / z - h / f; const at = (z, x) => h + slope(z) * x, x = h / (h / f - h / s); return 2 * Math.abs(at(u, x)); };
for (const [f, N, s] of [[50, 1.4, 2000], [50, 8, 2000], [85, 2.8, 2000], [12.5, 1.4, 2000], [24, 22, 700], [100, 4, 9000]]) {
  const L = M.lens({ f, N, s, k: f === 12.5 ? 0.25 : 1 }); let w = 0; for (const u of [900, 1500, 3000, 5000, 1e4, 1e8]) w = Math.max(w, Math.abs(L.blur(u) - traced(f, N, s, u))); near(`ch3 disc by tracing ${f}/${N}/${s}`, w, 0, 1e-6);
  near(`ch3 near limit ${f}/${N}/${s}`, traced(f, N, s, L.near), L.c, 1e-9); if (isFinite(L.far)) near(`ch3 far limit ${f}/${N}/${s}`, traced(f, N, s, L.far), L.c, 1e-9); else ok('ch3 infinity is sharp', traced(f, N, s, 1e9) <= L.c + 1e-6);
}
/* Zeiss (Nasse 2010), total depth of field in cm of a 50 mm f/2 lens by magnification; printed to 3 figures */
const ZEISS = { 100: [118, 167, 245, 361, 581], 50: [29.5, 41.4, 59.6, 84, 124], 25: [7.5, 10.5, 15.1, 21.2, 30.4], 20: [4.9, 6.8, 9.7, 13.7, 19.6], 10: [1.3, 1.8, 2.5, 3.6, 5.1] };
for (const [m, row] of Object.entries(ZEISS)) row.forEach((v, i) => { const N = [2, 2.8, 4, 5.6, 8][i], got = M.lens({ f: 50, N, s: 50 * (Number(m) + 1) }).total / 10; near(`ch3 Zeiss table 1:${m}, stop ${i}`, got, v, Math.max(0.06, 0.02 * v)); });
{ const q = M.lens({ f: 50, N: 8, s: 3500 }); near('ch3 one third and two thirds at 3.5 m (Zeiss)', (q.far - 3500) / (3500 - q.near), 2, 0.1); }
near('ch3 small sensor f/1.4 equals full frame f/5.6', M.lens({ f: 12.5, N: 1.4, k: 0.25 }).total / M.lens({ N: 5.6 }).total, 1, 0.03);

/* ch4: step a walker along and project each position */
{ const v = M.imageDist(50, 5000), a = 0 * v / 5000, b = 1400 / 30 * v / 5000; near('ch4 streak by two positions', M.streak({ t: 1 / 30 }).len, b - a, 1e-12); near('ch4 half the time, half the smear', M.streak({ t: 1 / 60 }).len * 2, M.streak({ t: 1 / 30 }).len, 1e-12); near('ch4 twice as far, about half the smear', M.streak({ u: 10000 }).len / M.streak().len, 0.5, 0.01); }

/* ch5: random counts have variance = mean; the pixel formula against simulated photons */
for (const m of [4, 16, 64, 611]) { const R = M.rng(3 + m), N = 60000; let s = 0, q = 0; for (let i = 0; i < N; i++) { const v = M.poisson(R, m); s += v; q += v * v; } s /= N; near(`ch5 mean of ${m}`, s / m, 1, 0.01); near(`ch5 variance of ${m}`, (q / N - s * s) / m, 1, 0.03); }
for (const read of [0, 3]) { const R = M.rng(8), N = 20000; let a = 0, b = 0, c = 0, d = 0; for (let i = 0; i < N; i++) { let t = 0; for (let j = 0; j < 16; j++) { const v = M.poisson(R, 6.25) + read * M.gauss(R); t += v; a += v; b += v * v; } c += t; d += t * t; } a /= N * 16; b = Math.sqrt(b / N / 16 - a * a) / a; c /= N; d = Math.sqrt(d / N - c * c) / c; const Q = M.pixels({ read }); near(`ch5 one small pixel, read ${read}`, Q.one / b, 1, 0.02); near(`ch5 sixteen together, read ${read}`, Q.same / d, 1, 0.02); }

/* ch5: the lab's measured readout (2,400 large pixels, the app's seed) stays close to √(light + n·read²) ÷ light, written out here */
for (const light of [4, 100, 4000]) for (const split of [1, 2, 4]) for (const read of [0, 3]) near(`ch5 measured card ${light}/${split}/${read}`, M.cardSpread({ light, split, read }, 2400, 24) / (Math.sqrt(light + split * split * read * read) / light), 1, 0.05);

/* ch6: Martinec's measured read noise (raw units) and his electron figures */
near('ch6 read noise ISO 100', M.readRaw(100), 4.8, 0.1); near('ch6 read noise ISO 1600', M.readRaw(1600), 13.4, 0.8); near('ch6 read noise ISO 3200', M.readRaw(3200), 26.2, 1.1);
near('ch6 electrons at ISO 100', M.readE(100), 24, 0.3); near('ch6 electrons at ISO 1600', M.readE(1600), 4.2, 0.3); near('ch6 range at ISO 100, about 11.7 stops', M.sensor(100).range, 11.7, 0.2);
near('ch6 grey card at 12.7% of full', M.SENSOR.grey, 0.127, 0.0005); ok('ch6 lamp just fits at ISO 1600, not at 3200', M.greyE(1600) * 1.25 / 0.18 < M.satE(1600) && M.greyE(1600) * 1.25 / 0.18 > M.satE(3200));

/* ch7: A, B and C, exposure by area × time; the balance buttons */
{ const S = [[0, 0, 0], [7, 7, 0], [7, 2, 5]].map(([n0, t, i]) => M.expose({ n: n0, t, i })), light = S.map(q => q.t / q.N / q.N); S.forEach((q, i) => near(`ch7 setting ${'ABC'[i]} balanced`, q.off, 0, 1e-9)); near('ch7 A and B same light', light[0], light[1], 1e-12); near('ch7 C has 1/32', light[2] / light[0], 1 / 32, 1e-12); }
for (const d of ['n', 't', 'i']) { const o = { n: 3, t: 5, i: 3, ev: 9 }, v = M.balance(o, d); ok(`ch7 balance by ${d}`, v != null && Math.round(M.expose(Object.assign({}, o, { [d]: v })).off) === 0, v); }
ok('ch7 in the room, the aperture of A is already fully open', M.balance({ n: 0, t: 0, i: 0, ev: 6 }, 'n') == null);

/* pictures: blur moves light about but keeps the total */
{ const w = 60, h = 40, s = new Float32Array(w * h); s[20 * w + 30] = 1; for (const [k, o] of [['disc', M.discBlur(s, w, h, 1, 6)], ['streak', M.streakBlur(s, w, h, 1, 9)]]) near(`light kept: ${k}`, o.reduce((a, b) => a + b, 0), 1, 1e-4); near('streak width', M.streakBlur(s, w, h, 1, 9).filter(v => v > 0).length, 10, 1); near('disc area', M.discBlur(s, w, h, 1, 6).filter(v => v > 0).length, Math.PI * 36, 14); }

/* ch8: filter shares, exact on flat and sloping fields, order of the two methods; white from sRGB primaries */
{ const q = [0, 0, 0]; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) q[M.cfa(x, y)]++; ok('ch8 half green', q.join() === '16,32,16', q.join());
  const w = 24, h = 16, f = new Float32Array(w * h * 3); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let c = 0; c < 3; c++) f[(y * w + x) * 3 + c] = 0.2 + 0.01 * x + 0.02 * y + 0.05 * c;
  for (const b of [false, true]) { const g = M.rebuild(M.mosaic(f, w, h), w, h, b); let e = 0; for (let y = 3; y < h - 3; y++) for (let x = 3; x < w - 3; x++) for (let c = 0; c < 3; c++) e = Math.max(e, Math.abs(g[(y * w + x) * 3 + c] - f[(y * w + x) * 3 + c])); near(`ch8 slope rebuilt exactly, ${b ? 'better' : 'plain'}`, e, 0, 1e-5); }
  for (const P of [{}, { period: 3, angle: 20 }, { period: 12 }]) { const T = M.testCard(P), m = M.mosaic(T, 96, 64), a = M.rebuild(m, 96, 64, false), b = M.rebuild(m, 96, 64, true); near('ch8 original has no false colour', M.falseColour(T), 0, 1e-6); ok(`ch8 better beats plain ${JSON.stringify(P)}`, M.falseColour(b) < M.falseColour(a) && M.psnr(T, b) > M.psnr(T, a)); } }
{ // linear sRGB from its primaries (0.64, 0.33), (0.30, 0.60), (0.15, 0.06) and white D65, solved by Cramer's rule
  const xyz = ([x, y]) => [x / y, 1, (1 - x - y) / y], P = [[0.64, 0.33], [0.3, 0.6], [0.15, 0.06]].map(xyz), det = (a, b, c) => a[0] * (b[1] * c[2] - b[2] * c[1]) - b[0] * (a[1] * c[2] - a[2] * c[1]) + c[0] * (a[1] * b[2] - a[2] * b[1]), D = det(...P);
  const mix = v => [det(v, P[1], P[2]) / D, det(P[0], v, P[2]) / D, det(P[0], P[1], v) / D], W = mix(xyz([0.31272, 0.32903])), A = mix(xyz([0.44758, 0.40745])).map((v, i) => v / W[i]);
  M.lampWhite(M.LAMP.A).rgb.forEach((v, i) => near(`ch8 tungsten white ${'rgb'[i]}`, v, A[i], 0.01)); }

/* ch9 */
near('ch9 eight frames at 1/8 give one full exposure', M.burst().share, 1, 1e-12); near('ch9 read noise × √8', M.burst().read / M.burst().one, Math.sqrt(8), 1e-12);
near('ch9 discs shrink about fourfold', M.smallLens().ratio, 4, 0.15); near('ch9 opening 50 ÷ 1.8', M.smallLens().big.A, 27.78, 0.01); near('ch9 nine stops is 512 times', Math.pow(2, M.scene().apart), 512, 1e-9);

/* prose numbers and the hand-written claims next to them */
const want = { 'ch1.best': '0.33', 'ch1.blur': '0.66', 'ch1.N': '302', 'ch1.time': '3.6', 'ch1.ray': '0.44', 'ch2.times': '23,000', 'ch2.t': '6,400', 'ch2.v5': '50.5', 'ch2.v2': '51.3', 'ch3.c': '0.029', 'ch3.cum': '29', 'ch3.n14': '1.94', 'ch3.f14': '2.07', 'ch3.t14': '13', 'ch3.n8': '1.69', 'ch3.f8': '2.44', 'ch3.t8': '74', 'ch3.ts': '52', 'ch4.rate': '14', 'ch4.w30': '16', 'ch4.still': '490', 'ch5.one': '40', 'ch5.same': '10', 'ch5.sameR': '16', 'ch6.r100': '24', 'ch6.r1600': '4', 'ch6.g1600': '611', 'ch6.dark': '38', 'ch6.s100': '1.5', 'ch6.s1600': '5.1', 'ch6.sg100': '18', 'ch6.sg1600': '24', 'ch6.sat100': '77,000', 'ch6.sat1600': '4,800', 'ch7.a0': '4.6', 'ch7.a1': '5.4', 'ch7.b0': '2.6', 'ch7.b1': '58', 'ch7.bm': '31', 'ch7.ag': '1', 'ch7.cg': '6', 'ch7.rt': '1/30', 'ch7.rm': '15', 'ch7.ri': '6,400', 'ch8.plain': '40', 'ch8.better': '32', 'ch8.coarse': '9', 'ch8.blue': '3.5', 'ch8.red': '0.45', 'ch9.range': '11.6', 'ch9.apart': '9', 'ch9.each': '5', 'ch9.all': '14', 'ch9.read': '2.8', 'ch9.big': '28', 'ch9.small': '7', 'ch9.sb': '2.0', 'ch9.ss': '0.5', 'ch9.eq': '7.2' };
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
ok('every binding is pinned', Object.keys(B).every(k => want[k] != null), Object.keys(B).filter(k => want[k] == null).join());

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs'));
  const raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/\bt\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, no status while a draft (flip at registration)', PJ.layout === 'essay' && PJ.status == null);
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const SLUG = 'how-a-camera-makes-a-picture', sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== SLUG) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'atlas/data.js'), 'utf8'), ctx);
  const own = new Set(REG.concepts.map(c => c.id));
  for (const x of (ctx.window.ATLAS.nodes || [])) if (!own.has(x.id)) for (const l of ['zh', 'en']) for (const a of [...((x.aliases || {})[l] || []), (x.title || {})[l] || '']) if (a) taken.set(sq(a), x.id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).map(a => a + '<-' + taken.get(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === SLUG); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
