'use strict';
// Checks the page's models against closed forms, separate integrations and NOAA's published data, derives the prose
// numbers, and verifies copy parity and REGISTRY.json. Run: node earth/astronomy/what-causes-tides/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M), D = M.NOAA;
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);

/* ch1: the field against the gradient of the exact tidal potential, and against 2GMR/d^3 */
{
  const b = M.MOON, d = b.d, R = M.E.R, F = M.field(b, d / R), V = (x, y) => -b.GM / Math.hypot(d - x, y) + b.GM / (d * d) * x, e = 2000;
  for (const p of F.pts) { const x = p.x * R, y = p.y * R; near('tidal force = -grad V', p.dx, -(V(x + e, y) - V(x - e, y)) / (2 * e), 2e-9); near('across', p.dy, -(V(x, y + e) - V(x, y - e)) / (2 * e), 2e-9); }
  near('mean of both ends = 2GMR/d^3', (F.dn - F.df) / 2 / F.cube, 1, 1e-3); near('sides pressed in by half', F.ds / -F.cube, 0.5, 1e-3);
  const H = M.field(b, d / 2 / R); near('half the distance: about 8 times', H.cube / F.cube, 8, 1e-9); near('and 4 times the pull', H.c / F.c, 4, 1e-9);
  near('the sum of all differences is nearly nothing', F.pts.reduce((s, p) => s + p.dy, 0) / F.cube, 0, 1e-9);
}
/* ch2: free fall against the exact fall time and against linear theory */
{
  const g = M.MOON.GM, d = M.MOON.d, T = Math.PI / 2 * Math.sqrt(d ** 3 / (2 * g)), r = M.ring(false), nn = Math.sqrt(g / d ** 3);
  // exact time to fall from rest from d to x: sqrt(d^3/2g) (sqrt(q(1-q)) + acos(sqrt q)), q = x/d
  for (const day of [5, 10, 20, 30]) { const q = r.at(day).dist / d; near(`fall time, day ${day}`, Math.sqrt(d ** 3 / (2 * g)) * (Math.sqrt(q * (1 - q)) + Math.acos(Math.sqrt(q))) / 86400, day, 1e-3); }
  ok('30 days is before the crash', T / 86400 > 40);
  const a = r.at(5), c = Math.cosh(Math.SQRT2 * nn * 5 * 86400); near('early stretch, cosh(sqrt2 n t)', (a.near + a.far) / 2, c, 1e-3); near('early squeeze, cos(n t)', a.side, Math.cos(nn * 5 * 86400), 1e-3);
  const o = M.ring(true); near('sideways: the centre keeps its distance', o.at(30).dist / d, 1, 1e-6); for (const k of [r, o]) ok('two ends either way', k.at(10).near > 1.05 && k.at(10).far > 1.05 && k.at(10).side < 1);
}
/* ch3 and 4: ideal tide against the exact potential in three dimensions */
{
  const b = M.MOON, V = c => b.GM / Math.sqrt(b.d ** 2 + M.E.R ** 2 - 2 * b.d * M.E.R * c) - b.GM * M.E.R * c / b.d ** 2 - b.GM / b.d;
  for (const c of [-1, -0.5, 0, 0.3, 0.8, 1]) near(`potential / g at cos ${c}`, M.ideal(M.EQ.moon, c), V(c) / (M.E.GM / M.E.R ** 2), 0.012);
  let turn = 0; for (const la of [-80, -50, -20, 0, 20, 35, 50, 61, 63, 70, 80]) for (const de of [-28, -10, 0, 10, 28]) {
    const S = M.spin(la, de); let k = 0; const N = 5000, h = i => S.h(i / N * M.LUNAR_DAY); let top = -9, bot = 9;
    for (let i = 0; i < N; i++) { const x = h(i); top = Math.max(top, x); bot = Math.min(bot, x); if (x > h(i - 1) && x >= h(i + 1)) k++; } if (Math.abs(Math.abs(Math.tan(la * M.RAD) * Math.tan(de * M.RAD)) - 1) < 0.05) continue;
    ok(`highs at ${la}, ${de}`, k === (S.two ? 2 : 1), k); near('highest', S.high, top, 1e-6); near('lowest', S.low, bot, 1e-6); turn++; }
  ok('enough cases', turn > 45);
  near('lunar day 24 h 50 min', (M.LUNAR_DAY - 24) * 60, 50, 1); near('half of it', M.LUNAR_DAY / 2, 12 + 25 / 60, 0.01); near('high to low', M.LUNAR_DAY / 4, 6 + 12.5 / 60, 0.01); near('Moon per day', 360 / M.MOON.syn, 12.2, 0.05);
  ok('visit 65 degrees north: one tide a day', !M.spin(65, 28).two); near('spring to spring is half a cycle of phases', M.SPRING, 29.53 / 2, 0.005);
}
/* ch5: both waves put into the equations of motion on a rotating plane, with their own currents, by finite differences */
{
  for (const o of [{}, { lat: -40, depth: 90, r: 0.6 }, { lat: 20, depth: 35, r: 1 }]) {
    const b = M.basin(o), w = M.W_M2, g = M.G9, H = b.depth;
    const zeta = (x, y, t) => b.level(x, y, t / 3600), u = (x, y, t) => Math.sqrt(g / H) * (-Math.exp(b.f / b.c * y) * Math.cos(w * t + b.k * x) + b.r * Math.exp(-b.f / b.c * y) * Math.cos(w * t - b.k * x));
    for (const [x, y, t] of [[1e5, 2e4, 3000], [4e5, -1.8e5, 20000], [7e5, 1.5e5, 31000]]) {
      const e = 200, dt = 5, dd = (f, i) => { const p = [x, y, t], q = [x, y, t], s = i === 2 ? dt : e; p[i] += s; q[i] -= s; return (f(...p) - f(...q)) / (2 * s); };
      near('continuity', dd(zeta, 2) + H * dd(u, 0), 0, 1e-9); near('along', dd(u, 2) + g * dd(zeta, 0), 0, 1e-9); near('across', b.f * u(x, y, t) + g * dd(zeta, 1), 0, 1e-9);
    }
  }
  const N = M.basin({}), [px, py] = N.nodes[0]; near('no rise or fall at the point', N.amp(px, py), 0, 1e-12); ok('north: on the side of the returning wave', py < 0); near('spacing half a wavelength', N.nodes[1][0] - px, N.lam / 2, 1e-6);
  const turn = b => { const [x, y] = b.nodes[0], h = [0, 1, 2, 3].map(i => b.highAt(x + 2e4 * Math.cos(i * Math.PI / 2), y + 2e4 * Math.sin(i * Math.PI / 2))), T = M.LUNAR_DAY / 2; let s = 0; for (let i = 0; i < 4; i++) { let q = h[(i + 1) % 4] - h[i]; q -= T * Math.round(q / T); s += q; } return Math.sign(Math.round(s)); };
  ok('anticlockwise in the north', turn(N) === 1); ok('clockwise in the south', turn(M.basin({ lat: -50 })) === -1);
  { const b = N, [x, y] = [3e5, 1e5], h = b.highAt(x, y); near('high tide is the highest moment', b.level(x, y, h), b.amp(x, y), 1e-9); }
  { const b = M.basin({ lat: 50 }), k = Math.sqrt((Math.PI / b.W) ** 2 - (M.W_M2 ** 2 - b.f ** 2) / b.c ** 2); near('missing short waves fade over about 200 km', 1 / k / 1e3, 200, 15); ok('and are weak at the yellow dot', Math.exp(-k * b.nodes[0][0]) < 0.3); near('two waves alone: the whole end wall at once', b.highAt(0, 2e5), b.highAt(0, -2e5), 1e-9); }
  const flat = M.basin({ lat: 0, r: 1 }); near('no rotation: a line of no tide', flat.amp(flat.lam / 4, 2e5) + flat.amp(flat.lam / 4, -1e5), 0, 1e-12);
}
/* ch7: the bay against a separate time-stepping simulation with linear friction */
function simulate(o) {
  const N = 100, dx = o.L / N, c = Math.sqrt(9.81 * o.h), dt = 0.5 * dx / c, z = new Float64Array(N + 1), q = new Float64Array(N + 1); let t = 0, top = 0; const T = 2 * Math.PI / o.w, stop = Math.max(12 / o.mu, 20 * T);
  while (t < stop) { t += dt; for (let i = 1; i <= N; i++) q[i] = (q[i] * (1 - o.mu * dt / 2) - 9.81 * dt * (z[i] - z[i - 1]) / dx) / (1 + o.mu * dt / 2); for (let i = 1; i < N; i++) z[i] -= o.h * dt * (q[i + 1] - q[i]) / dx; z[0] -= o.h * dt * q[1] / (dx / 2); z[N] = Math.sin(o.w * t) * Math.min(1, t / (4 * T)); if (t > stop - T) top = Math.max(top, Math.abs(z[0])); }
  return top;
}
for (const o of [{ L: 150e3, h: 70, mu: 2e-5, w: M.W_M2 }, { L: 290e3, h: 70, mu: 4e-5, w: M.W_M2 }, { L: 600e3, h: 40, mu: 3e-5, w: M.W_M2 }, { L: 500e3, h: 70, mu: 4e-5, w: M.W_M2 / 2 }]) near(`bay ${o.L / 1e3} km against time stepping`, M.bay(o).gain / simulate(o), 1, 0.02);
near('no friction: 1 / cos(kL)', M.bay({ L: 1e5, mu: 1e-12 }).gain, 1 / Math.cos(M.W_M2 / Math.sqrt(9.81 * 70) * 1e5), 1e-5);
near('quarter-wave length makes the periods equal', M.bay({ L: M.bay({}).quarter }).period, M.LUNAR_DAY / 2, 1e-9);

/* ch8: against NOAA. Speeds from astronomical constants, and 744 published hourly predictions for each port */
for (const k of M.ALL) near(`speed of ${k}`, M.speed(k), D.speeds[k], 2e-6);
{
  const lim = { boston: 0.10, sf: 0.05, pensacola: 0.02 }; for (const p in lim) { ok(`${p}: 744 hours`, D.ports[p].pred.length === 744); const s = M.score(p, M.ALL); ok(`${p}: rms under ${lim[p]} m`, s.rms < lim[p], s.rms);
    const P = D.ports[p].pred, day = P.map(x => x / 1000), mean = day.reduce((a, b) => a + b) / 744, sd = Math.sqrt(day.reduce((a, b) => a + (b - mean) ** 2, 0) / 744); ok(`${p}: explains over 98% of the variance`, 1 - (s.rms / sd) ** 2 > 0.98, 1 - (s.rms / sd) ** 2); }
  // phases of the Moon in January 2027: new on the 7th at 20:24 UTC, full on the 22nd at 12:17 UTC (mean longitudes differ by up to about 8 degrees)
  const el = t => { const a = M.astro(t); return (((a.s - a.h + 180) % 360) + 360) % 360 - 180; }; near('new Moon', el(Date.UTC(2027, 0, 7, 20, 24)), 0, 9); ok('full Moon', Math.abs(Math.abs(el(Date.UTC(2027, 0, 22, 12, 17))) - 180) < 9);
  const rg = d => { const s = D.ports.boston.pred.slice(d * 24, d * 24 + 25); return Math.max(...s) - Math.min(...s); }; let best = 14; for (let d = 14; d < 30; d++) if (rg(d) > rg(best)) best = d;
  ok('NOAA: the largest range at Boston comes within three days after the full Moon of the 22nd', best + 1 >= 22 && best + 1 <= 25, best + 1);
  const peaks = (p, hrs) => { const P = D.ports[p].pred; let k = 0; for (let i = 1; i < hrs; i++) if (P[i] > P[i - 1] && P[i] >= P[i + 1]) k++; return k; };
  near('Boston: about two a day', peaks('boston', 743) / 31, 1.93, 0.05); ok('Pensacola: about one', peaks('pensacola', 743) / 31 < 1.35, peaks('pensacola', 743) / 31); ok('first three days as drawn', peaks('boston', 72) >= 5 && peaks('boston', 72) <= 6 && peaks('pensacola', 72) <= 4 && peaks('pensacola', 72) >= 2, [peaks('boston', 72), peaks('pensacola', 72)]);
}
{ const o = ['sandiego', 'losangeles', 'monterey', 'arena', 'crescent', 'southbeach', 'lapush', 'sitka', 'kodiak'].map(k => D.m2[k][1] / D.speeds.M2); ok('high water runs north', o.every((x, i) => !i || x > o[i - 1])); near('first', o[0], 4.9, 0.06); near('last', o[8], 10.6, 0.06); near('almost six hours', o[8] - o[0], 5.7, 0.1); }
/* Fig. 4: seen from the north, the Moon goes anticlockwise from new (towards the Sun, left) to first quarter (below); neap water still leans to the Moon */
{ const g = fs.readFileSync(path.join(DIR, 'figures/dg-spring.html'), 'utf8'), el = [...g.matchAll(/<ellipse[^>]*>/g)].map(m => m[0]), at = (e, k) => Number(e.match(new RegExp(' ' + k + '="([^"]+)"'))[1]);
  const moon = [...g.matchAll(/<circle[^>]*r="5.5"[^>]*>/g)].map(m => m[0]); if (el.length === 4 && moon.length === 4) { ok('new Moon towards the Sun', at(moon[0], 'cx') < 300); ok('first quarter below', at(moon[1], 'cy') > at(el[1], 'cy')); ok('last quarter above', at(moon[3], 'cy') < at(el[3], 'cy')); ok('neap water leans to the Moon', at(el[1], 'ry') > at(el[1], 'rx')); } else ok('Fig. 4 has four Moons and four oceans', false, [el.length, moon.length]); }
/* ch9 and hand-written claims */
{
  const ms = M.recession(3.8).msPerCentury; ok('Moon’s share is below the total 2.3 of Stephenson et al.', ms > 1.9 && ms < 2.3, ms); near('1,800 years by summing days', (() => { let s = 0, L = 0; const N = Math.round(1800 * 365.25); for (let i = 0; i < N; i++) { L += 1.8e-3 / 36525; s += L; } return s / 3600; })(), M.clockHours(1800), 1e-3);
  { let a = 1, t = 0; const h = 1e5, r0 = 0.038 / M.MOON.d; while (a > 0.05) { const da = r0 * a ** -5.5 * h; const step = Math.min(1, 0.001 * a / da); a -= da * step; t += h * step; } near('stepping back with friction of fixed strength', t / M.fixedFrictionYears(), 1, 0.01); ok('a fixed 3.8 cm a year would give about 10 billion years instead', Math.abs(M.MOON.d / 0.038 / 1e10 - 1) < 0.05); }
  near('1 hPa is about 1 cm of water', 100 / (1025 * 9.81) * 100, 1, 0.01); near('middle two hours of six: half the rise', (Math.cos(Math.PI / 3) - Math.cos(2 * Math.PI / 3)) / 2, 0.5, 1e-12); near('centre of mass inside the Earth', 7.346e22 / (5.972e24 + 7.346e22) * 384400, 4700, 50);
  const km = (a, b, c, d) => 6371 * Math.acos(Math.sin(a * M.RAD) * Math.sin(c * M.RAD) + Math.cos(a * M.RAD) * Math.cos(c * M.RAD) * Math.cos((b - d) * M.RAD)); near('Boston to Woods Hole', km(42.354, -71.050, 41.524, -70.671), 100, 6);
}
const want = {"ch1.near":"3.4","ch1.far":"3.2","ch1.mg":"8","ch1.sunpull":"179","ch1.suntide":"46","ch2.n10":"6.8","ch2.f10":"6.5","ch2.on10":"6.6","ch2.of10":"6.3","ch2.range":"0.5","ch4.spring":"0.8","ch4.neap":"0.3","ch4.ratio":"2.7","ch4.beat":"14.8","ch4.peri":"1.4","ch4.lag":"36","ch5.need":"1,613","ch5.have":"684","ch5.depth":"20","ch5.wh":"6","ch6.fb":"0.16","ch6.fs":"0.84","ch6.fp":"11.2","ch6.pm":"1.7","ch6.pk":"12.5","ch6.trop":"13.7","ch7.quarter":"293","ch7.green":"9.0","ch7.v3":"20","ch7.v6":"28","ch8.b1":"35","ch8.b5":"12","ch8.b10":"9","ch8.s5":"10","ch8.p10":"1.5","ch9.lod":"2.1","ch9.clock":"3","ch9.back":{"zh":"16","en":"1.6"}};
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, JSON.stringify(B[k]) === JSON.stringify(v), `${JSON.stringify(B[k])} vs ${JSON.stringify(v)}`);
ok('every bound number is pinned', Object.keys(B).every(k => want[k] != null));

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
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== 'what-causes-tides') for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === 'what-causes-tides'); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
