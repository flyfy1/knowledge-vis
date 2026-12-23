'use strict';
// Model, prose and copy checks. Run: node earth/astronomy/what-causes-the-northern-lights/tests/models.cjs
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
const load = l => { const w = {}; new Function('window', fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'))(w); return w.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, c, got) => { n++; if (!c) { fails++; console.error('FAIL', name, got === undefined ? '' : got); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `${a} vs ${b}`);

/* ch2: peaks printed by the published pyeppaurora code (fang2010_mono) in the full MSIS profile; energy balance; Whiter et al. 2023; NOAA */
{
  const peak = e => { let b = [0, 0]; for (let z = 80; z <= 500; z += 0.5) { const q = M.ions(e, z); if (q > b[1]) b = [z, q]; } return b[0]; };
  for (const [e, z] of [[0.1, 275], [0.3, 218], [0.5, 191.5], [1, 157.5], [2, 131.5], [3, 120.5], [5, 112.5], [10, 105], [20, 98], [30, 94]]) near(`${e} keV stops at`, peak(e), z, 2.5);
  for (const e of [0.3, 1, 3, 10, 30]) { let s = 0; for (let z = 80; z < 500; z += 0.25) s += M.ions(e, z + 0.125) * 0.25e5 * 0.035; near(`${e} keV: energy in the air equals energy sent`, s, 1, 0.07); }
  near('4 keV: green where 58,000 image pairs put it', M.glow(4).green.peak, 114.84, 1.5); near('4 keV: blue within a few km of 116.55', M.glow(4).blue.peak, 116.55, 3);
  ok('red: half survive only near or above 300 km (NOAA)', M.shine(270).red < 0.5 && M.shine(300).red > 0.5); near('red wait, seconds', M.LIFE.red, 107.5, 0.1); near('red wait with the second set of rates', M.RED2, 133.8, 0.1); ok('NOAA says longer: the text gives both', M.LIFE.red < 150);
  ok('a few red atoms in ten thousand at 115 km', M.shine(115).red > 2e-4 && M.shine(115).red < 9e-4, M.shine(115).red); ok('green is not cut off by theft at 100 km', M.shine(100).green > 0.9);
  ok('purple outlasts green below the peak for fast electrons', (g => g.blue.lo < g.green.lo)(M.glow(20))); const r = z => { const a = M.glow(10).rows.find(q => q.z === z); return a.blue / a.green; }; ok('ratio of purple to green grows downwards', r(95) > 1.5 * r(110), [r(95), r(110)]);
  ok('air table falls steadily', M.AIR.every((a, i) => !i || a[1] < M.AIR[i - 1][1]));
}
/* ch4: closed form, full Lorentz equation in a dipole, guiding centre with the push */
{
  const L = M.shell(67), s2 = 1 / M.along(L, M.lamAt(L, 1)).k; near('loss cone at the ground, sin2 = 1/sqrt(4L^6-3L^5)', s2, 1 / Math.sqrt(4 * L ** 6 - 3 * L ** 5), 1e-9);
  // a proton in the model dipole (metres, seconds): the magnetic moment holds and it turns where the model says
  const RE = 6.371e6, m = 1.6726e-27, q = 1.602e-19, L4 = 4, pitch = 25, keV = 20, v0 = Math.sqrt(2 * keV * 1e3 * q / m), k = M.B0 * RE ** 3;
  const Bf = p => { const r2 = p[0] ** 2 + p[1] ** 2 + p[2] ** 2, r5 = r2 ** 2.5; return [-3 * k * p[0] * p[2] / r5, -3 * k * p[1] * p[2] / r5, -k * (3 * p[2] ** 2 - r2) / r5]; };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  let p = [L4 * RE, 0, 0], v = [v0 * Math.sin(pitch * Math.PI / 180), 0, v0 * Math.cos(pitch * Math.PI / 180)]; const E0 = v0; let top = 0, dt = 2 * Math.PI * m / (q * M.B0) / 60;
  for (let i = 0; i < 4e6; i++) { const b = Bf(p), t = b.map(x => q * x / m * dt / 2), t2 = t[0] ** 2 + t[1] ** 2 + t[2] ** 2, a = cross(v, t), vp = v.map((x, j) => x + a[j]), s = t.map(x => 2 * x / (1 + t2)), c = cross(vp, s); v = v.map((x, j) => x + c[j]); p = p.map((x, j) => x + v[j] * dt); const lam = Math.atan2(p[2], Math.hypot(p[0], p[1])); if (lam > top) top = lam; if (top > 0.2 && lam < top - 0.1) break; }
  near('full motion keeps its speed', Math.hypot(...v) / E0, 1, 1e-6); let lo = 0, hi = 1.4; const want = 1 / Math.sin(pitch * Math.PI / 180) ** 2; for (let i = 0; i < 60; i++) { const c = (lo + hi) / 2; if (M.along(L4, c).k < want) lo = c; else hi = c; } near('full motion turns at the mirror latitude (rad)', top, lo, 0.02);
  // guiding centre with a 5 kV step at 2.5 Earth radii
  const ride = (deg, volt) => { const kv = 1, s = Math.sin(deg * Math.PI / 180) ** 2; for (let lam = 0; lam < M.lamAt(L, M.TOP); lam += 1e-4) { const w = M.along(L, lam); if (kv + (w.r <= M.PUSH_R ? volt : 0) - kv * s * w.k <= 0) return false; } return true; };
  for (const [d, V] of [[2, 0], [3, 0], [5, 5], [6, 5], [6.6, 5], [8, 10], [9, 10]]) ok(`${d} deg, ${V} kV`, ride(d, V) === M.mirror({ pitch: d, volt: V }).hit);
  let hits = 0; const U = M.rng(7), N = 400000, sc = Math.sin(M.mirror({ volt: 5 }).cone * Math.PI / 180) ** 2; for (let i = 0; i < N; i++) { const mu = 2 * U() - 1; if (1 - mu * mu <= sc) hits++; } near('share of random directions inside the cone', hits / N, M.mirror({ volt: 5 }).share, 3e-4);
  const a = M.mirror({ pitch: 45 }), T = 4 * L * 6371 / M.speed(1) * (1.30 - 0.56 * Math.sin(Math.PI / 4)); near('bounce time against the usual textbook fit', a.bounce, T, 0.35);
  ok('mirror height falls with angle', M.mirror({ pitch: 10 }).alt < M.mirror({ pitch: 20 }).alt);
}
/* ch5: Morley et al. 2007: D is the period for a constant input; W = A D P */
{
  const a = M.tail({ south: 5 }), b = M.tail({ south: 15 }); near('steady wind: gap = D', a.wait, 2.69, 0.02); near('stronger field, same gap', b.wait, a.wait, 0.02); near('release = A D P', a.W, M.D * M.power(5, 400), 1); near('three times the field, nine times the release', b.W / a.W, 9, 1e-6); near('older length scale of 7 Earth radii halves the power', 4 * Math.PI * (7 * 6.371e6) ** 2 / M.AEFF, 0.5, 0.02);
  ok('north: nothing', M.tail({ south: -5 }).on.length === 0 && M.power(-5, 800) === 0); near('input by hand', M.power(5, 400), 4 * Math.PI * (10 * 6.371e6) ** 2 * 4e5 * 25e-18 / (4e-7 * Math.PI), 1e6);
  for (const s of [1, 2, 3]) { const r = M.tail({ south: 5, gusty: true, seed: s, hours: 240 }); let inn = 0; for (let i = 1; i < r.rows.length; i++) inn += r.rows[i - 1].p * (r.rows[i].h - r.rows[i - 1].h) * 3600; const out = r.on.reduce((x, o) => x + o.W, 0), d = r.rows[r.rows.length - 1].E - r.start; near('gusty: in - out = stored', (inn - out - d) / inn, 0, 0.02); }
  const g = []; for (let s = 1; s < 200; s++) g.push(...M.tail({ south: 5, gusty: true, seed: s }).gaps); g.sort((x, y) => x - y); ok('gusty gaps spread from under 2 h to over 6 h', g[g.length * 0.1 | 0] < 2 && g[g.length * 0.9 | 0] > 6);
}
/* ch6: NOAA's end points and range; sight lines by geometry; magnetic latitudes against the BGS pole */
{
  ok('66 at Kp 0, 48 at Kp 9', M.edge(0) === 66 && M.edge(9) === 48); near('100 km light: about 1,000 km (NOAA)', M.horizon(100) * Math.PI / 180 * 6371, 1000, 150);
  for (const [d, h] of [[3, 115], [8, 115], [12, 250]]) { const a = d * Math.PI / 180, x = (6371 + h) * Math.sin(a), y = (6371 + h) * Math.cos(a) - 6371; near(`elevation ${d} deg`, M.rise(d, h), Math.atan2(y, x) * 180 / Math.PI, 1e-9); } near('at the horizon distance the light sits on the horizon', M.rise(M.horizon(250), 250), 0, 1e-6);
  for (const c of M.CITIES) near(`${c.id}: dipole within 6 deg`, M.dipoleLat(c.lat, c.lon), c.mag, 6.0);
  // published AACGM latitudes of nearby magnetic observatories (SuperMAG station list, IGRF 2000): the field has drifted since, by up to about 1.5 deg
  for (const [id, m] of [['beijing', 34.70], ['tromso', 66.55], ['hobart', -53.89], ['yellowknife', 69.53], ['fairbanks', 65.29], ['paris', 44.12]]) near(`${id}: published station latitude`, M.CITIES.find(c => c.id === id).mag, m, 1.6);
  near('Mohe: 48.6 in a 2026 paper on auroras in China', M.CITIES.find(c => c.id === 'mohe').mag, 48.6, 0.6);
  ok('needKp is the first third of Kp with light above the horizon', M.CITIES.every(c => { const k = M.needKp(c.mag, M.GREEN); return k > 9 || (M.view(c.mag, k).green >= 0 && (k < 0.01 || M.view(c.mag, k - 1 / 3).green < 1e-6)); }));
  ok('Beijing: red only', M.needKp(35.6, M.GREEN) > 9 && M.needKp(35.6, M.RED) < 9);
}
/* ch7: Calogovic et al. 2021, Table 1: CMEs launched within 12 deg of the centre line; a step-by-step solution; real transits */
{
  for (const [v, t] of [[850, 53.14], [1000, 48.25], [1100, 44.27], [748, 59.77], [740, 58.01], [884, 53.20], [1384, 38.05]]) near(`published run, ${v} km/s`, M.fly(v).fromR0, t, 1.5);
  for (const [v0, w] of [[2000, 400], [400, 600]]) { let r = M.R0, v = v0, t = 0; const dt = 20, a = u => -M.GAMMA * (u - w) * Math.abs(u - w); while (r < M.AU) { const k = a(v), u = v + k * dt; r += (v + u) / 2 * dt; v += (k + a(u)) / 2 * dt; t += dt; } near(`stepped solution ${v0}`, t / 3600, M.fly(v0, w).fromR0, 0.05); near('arrival speed', v, M.fly(v0, w).v, 1); }
  // two storms the setting was not fitted to (Gopalswamy et al. 2005, Table 3): speed near the Sun, hours to the shock at Earth
  { const G = M.GAMMA, real = [[2459, 18.9], [2029, 19.7]], ord = real.map(([v, t]) => M.fly(v).hours - t), fit = real.map(([v, t]) => M.fly(v, 500, G / 2).hours - t);
    ok('October 2003: the ordinary road is 6 to 11 h late', ord.every(x => x > 6 && x < 11), ord); ok('fitted setting: first within 2 h, second still over 4 h late, as the text says', Math.abs(fit[0]) < 2 && fit[0] > 1 && fit[1] > 4 && fit[1] < 5, fit); }
  near('error bar in the lab: mean absolute error of Kay et al. 2024', M.MISS, 13.2, 0.5);
  near('17 h needs a cleared road', M.fly(3000, 500, M.GAMMA / 2).hours, 17, 0.6); ok('ordinary road is slower than NOAA\'s record 15 to 18 h, as the text says', M.fly(3000).hours > 18); ok('warning spans about 15 to 60 minutes', M.fly(3000, 800, M.GAMMA / 2).warn > 10 && M.fly(3000, 800, M.GAMMA / 2).warn < 20 && M.fly(480).warn >= 55 && M.fly(480).warn <= 65);
}
/* ch8: diffusion of a changing field into uniform ground, solved on a grid */
{
  const mu = 4e-7 * Math.PI, rho = 100, T = 120, rate = 100e-9 / 60, dz = 150, N = 1200, D = rho / mu, dt = 0.4 * dz * dz / D; let b = new Float64Array(N), t = 0;
  while (t < T) { const c = new Float64Array(N); c[0] = rate * (t + dt); for (let i = 1; i < N - 1; i++) c[i] = b[i] + D * dt / dz / dz * (b[i + 1] - 2 * b[i] + b[i - 1]); b = c; t += dt; }
  const E1 = rho / mu * -(-3 * b[0] + 4 * b[1] - b[2]) / (2 * dz); near('field at the surface, V/km', M.efield(100, rho), E1 * 1000, 0.004);
  near('ten times the resistivity, root ten times the field', M.efield(100, 1000) / M.efield(100, 100), Math.sqrt(10), 1e-9); near('loop by hand', M.current(1, 100), 100 / (100 * 2.13 / 41 + 1.2), 1e-9); ok('levels off', M.current(1, 500) < 1.12 * M.current(1, 200) && M.current(1, 5000) < 41 / 2.13);
}
/* figures drawn to scale */
{
  const svg = k => fs.readFileSync(path.join(DIR, `figures/dg-${k}.html`), 'utf8'); const odds = [...svg('odds').matchAll(/<circle cx="([\d.]+)"[^>]* r="6"/g)].map(q => (Number(q[1]) - 18) / 16); [12, 10.3, 3, 0.92].forEach((v, i) => near(`Fig. 8 dot ${i}`, odds[i], v, 0.01));
  const bars = [...svg('odds').matchAll(/x1="([\d.]+)" y1="(\d+)" x2="([\d.]+)" y2="\2" stroke="#63c7e6"/g)].map(q => [(q[1] - 18) / 16, (q[3] - 18) / 16]); [[0.9, 18.7], [0.6, 9], [0.46, 1.88]].forEach((r, i) => { near(`Fig. 8 range ${i} low`, bars[i][0], r[0], 0.01); near(`Fig. 8 range ${i} high`, bars[i][1], r[1], 0.01); });
}
/* prose numbers */
const want = {"ch1.chicago":"51","ch1.beijing":"36","ch1.mohe":"49","ch1.beijing2":"31","ch2.life":"108","ch2.hits115":"21","ch2.half":"286","ch2.life2":"134","ch2.half2":"295","ch2.g100":"93","ch2.peak4":"115","ch4.cone":"2.6","ch4.share":"0.1","ch4.share5":"0.6","ch4.gain":"6","ch5.d":"2.7","ch5.p":{"zh":"4.1","en":"406"},"ch5.w":{"zh":"11","en":"1.1"},"ch6.hg":"10.8","ch6.kmg":"1,200","ch6.hr":"15.8","ch6.london":"4.0","ch6.mohe":"3.3","ch6.beijing":"7.3","ch7.t3000":"22","ch7.clear":"17","ch7.oct28":"25.8","ch7.oct29":"30.0","ch7.oct28c":"20.3","ch7.oct29c":"24.0"};
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, JSON.stringify(B[k]) === JSON.stringify(v), `${JSON.stringify(B[k])} vs ${JSON.stringify(v)}`);
ok('every bound number is pinned', Object.keys(B).every(k => k in want));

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
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, no status while a draft (flip at registration)', PJ.layout === 'essay' && PJ.status == null);
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== 'what-causes-the-northern-lights') for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === 'what-causes-the-northern-lights'); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
