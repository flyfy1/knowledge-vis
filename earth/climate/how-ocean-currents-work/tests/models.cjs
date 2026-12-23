'use strict';
// Checks the page's models against published observations, published check values and separate calculations, derives the
// prose numbers, and verifies copy parity and REGISTRY.json. Run: node earth/climate/how-ocean-currents-work/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M), D = M.ENSO;
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const cx = { mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], div: (a, b) => { const d = b[0] ** 2 + b[1] ** 2; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }, sub: (a, b) => [a[0] - b[0], a[1] - b[1]] };

/* ch1: the turning table. A straight path seen from space, turned into the table's frame, gives an acceleration 2 Omega v at the start */
{
  const v = 1, W = M.OMEGA, side = t => v * t * Math.sin(W * t); for (const t of [60, 600, 1800]) near(`sideways shift after ${t} s`, side(t) / (0.5 * 2 * W * v * t * t), 1, 0.005);
  near('same f as the weather essay at 45 degrees (1.03e-4)', M.cor(45) * 1e4, 1.03, 0.005); ok('zero at the equator, opposite in the south', M.cor(0) === 0 && M.cor(-30) === -M.cor(30));
  near('one circle at 35 degrees takes 2 pi / f', 2 * Math.PI / M.cor(35) / 3600, 23.9345 / (2 * Math.sin(35 * M.RAD)), 0.01);
}
/* ch1: Ekman's closed form against a separate finite-difference column with 0.5 m layers, solved as a complex tridiagonal system */
function column({ wind, lat, A }) {                                        // w = u + i v, wind towards +y: A w'' = i f w, A w'(0) = -i tau/rho (z down)
  const f = M.cor(lat), dz = 0.5, N = Math.round(6 * Math.PI * Math.sqrt(2 * A / Math.abs(f)) / dz), a = A / dz ** 2, tau = M.stress(wind) / M.RHO, c = [], d = [];
  for (let i = 0; i < N; i++) { const diag = [i === 0 ? -a : -2 * a, -f], rhs = i === 0 ? [0, -tau / dz] : [0, 0]; if (i === 0) { c.push(cx.div([a, 0], diag)); d.push(cx.div(rhs, diag)); } else { const m = cx.sub(diag, cx.mul([a, 0], c[i - 1])); c.push(cx.div([a, 0], m)); d.push(cx.div(cx.sub(rhs, cx.mul([a, 0], d[i - 1])), m)); } }
  const w = Array(N); w[N - 1] = d[N - 1]; for (let i = N - 2; i >= 0; i--) w[i] = cx.sub(d[i], cx.mul(c[i], w[i + 1])); return { w, dz, sum: w.reduce((s, q) => [s[0] + q[0] * dz, s[1] + q[1] * dz], [0, 0]) };
}
for (const o of [{ wind: 8, lat: 35, A: 0.02 }, { wind: 14, lat: -20, A: 0.06 }, { wind: 5, lat: 60, A: 0.01 }]) {
  const K = column(o), S = M.ekman(o); for (const k of [0, 20, 60]) { const p = S.at((k + 0.5) * K.dz); near(`column u, layer ${k}, ${o.lat}`, K.w[k][0], p[0], 0.02 * S.V0); near(`column v, layer ${k}, ${o.lat}`, K.w[k][1], p[1], 0.02 * S.V0); }
  near('transport across the wind', K.sum[0] / (S.side * S.transport), 1, 0.005); near('none along the wind', K.sum[1] / S.transport, 0, 0.005);
}
{ const S = M.ekman({}), p0 = S.at(0), pr = S.at(S.reverse); near('45 degrees at the surface', Math.atan2(p0[0], p0[1]) / M.RAD, 45, 1e-9); ok('reversed at that depth and weak', pr[0] < 0 && pr[1] < 0 && Math.hypot(...pr) / S.V0 < 0.05); near('mixing leaves the total alone', M.ekman({ A: 0.08 }).transport, M.ekman({ A: 0.005 }).transport, 1e-12); }

/* ch2: slope of the hill, by balancing gravity down the slope against the turning force */
near('Kuroshio: gravity down the slope = f v', M.G9 * M.slopeAcross(30, 1, 1e5) / 1e5, 2 * 7.2921e-5 * 0.5, 1e-7);

/* ch3: Stommel's formula against a relaxation solver on a grid that never sees it */
function relax({ beta, r, L = 6e6, B: H = 3e6, tau = 0.1 }) {
  const nx = 240, ny = 60, dx = L / nx, dy = H / ny, b = beta * M.betaAt(30), P = Array.from({ length: nx + 1 }, () => new Float64Array(ny + 1)), w = 1.9, e = r / dx ** 2, s = r / dy ** 2, ce = e + b / (2 * dx), cw = e - b / (2 * dx), cc = 2 * e + 2 * s;
  for (let it = 0; it < 4000; it++) { let mx = 0, top = 0; for (let i = 1; i < nx; i++) for (let j = 1; j < ny; j++) { const G = tau * Math.PI / H / 1025 * Math.sin(Math.PI * j / ny), z = (ce * P[i + 1][j] + cw * P[i - 1][j] + s * (P[i][j + 1] + P[i][j - 1]) + G) / cc - P[i][j]; P[i][j] += (cw < 0 ? 1 : w) * z; mx = Math.max(mx, Math.abs(z)); top = Math.max(top, P[i][j]); } if (mx < 1e-8 * top) break; }
  let top = 0, at = 0; for (let i = 0; i <= nx; i++) if (P[i][ny / 2] > top) { top = P[i][ny / 2]; at = i * dx; } return { top, at, P, dx };
}
for (const o of [{ beta: 0, r: 2e-6 }, { beta: 0.5, r: 3e-6 }, { beta: 1, r: 4e-6 }]) { const R = relax(o), G = M.gyre(o); near(`gyre flow, beta ${o.beta}`, R.top / G.max, 1, 0.02); near(`gyre centre, beta ${o.beta}`, R.at / 1e3, G.xm / 1e3, 60); near('mid-ocean', R.P[160][30] / G.X(160 * R.dx), 1, 0.02); }
{
  const F = M.gyre({ beta: 0 }), G = M.gyre(); near('beta off: symmetric', F.west / F.east, 1, 1e-9); near('and centred', F.xm, 3e6, 1); ok('beta on: west at least 50 times faster', G.west / G.east > 50, G.west / G.east);
  const S = M.gyre({ r: 1e-7 }); near('with little friction the interior follows Sverdrup’s balance beta v = curl', S.v(3e6, 1.5e6) * S.H * S.b * M.RHO / (-0.1 * Math.PI / 3e6), 1, 0.03);
  // published flows: Florida Current about 32 Sv (NOAA AOML); Kuroshio in the East China Sea 19 to 24 Sv. Only the order of size is claimed.
  ok('flow of the order observed', G.max / 1e6 > 32 / 2 && G.max / 1e6 < 32 * 2, G.max / 1e6); ok('jet speed of the order observed (over 2 m/s at the fastest, 1.8 m/s mean for the Gulf Stream)', G.west > 0.5 && G.west < 2.5);
}
/* ch4: density against the check values printed in UNESCO Technical Papers in Marine Science 44 */
for (const [S, T, v] of [[0, 5, 999.96675], [0, 25, 997.04796], [35, 5, 1027.67547], [35, 25, 1023.34306]]) near(`density S=${S} T=${T}`, M.density(S, T), v, 1e-5);
ok('North Pacific surface water cannot sink, North Atlantic water can', M.density(32.8, -1.8) < M.density(34.6, 2) - 1 && M.density(34.9, 3) > M.density(34.6, 2));
/* ch5: the whole ocean through 16.9 Sv */
near('flushing time by hand', 1.335e18 / 16.9e6 / 86400 / 365.25, M.flushYears(1.335e9, 16.9), 1); ok('longer than the published 1,000 years, since other places sink too', M.flushYears(1.335e9, 16.9) > 1000);
/* ch6: directions, worked out from the rule "right in the north, left in the south", and the unit of NOAA's index */
{
  const rule = (wind, lat, sea) => { const right = wind > 0 ? 'east' : 'west', left = wind > 0 ? 'west' : 'east'; return (lat > 0 ? right : left) === sea; };
  for (const w of [-9, 6]) for (const la of [-30, -12, 19, 36]) for (const s of ['west', 'east']) ok(`coast ${w} ${la} ${s}`, (M.coast({ wind: w, lat: la, sea: s }).off > 0) === rule(w, la, s));
  near('same flow as chapter 1', M.coast({ wind: -8, lat: 35, sea: 'west' }).off, M.ekman({ wind: 8, lat: 35 }).transport * 100, 1e-9);
  // NOAA PFEL (Bakun) index at 36N 122W, June mean 1946-2026: 255 m3/s per 100 m. The wind it needs here must be an ordinary sea breeze.
  let w = 0; while (M.coast({ wind: -w, lat: 36, sea: 'west' }).off < 255) w += 0.1; ok('June at 36 N needs an ordinary wind', w > 7 && w < 14, w);
}
/* ch7: half a metre of height against the tilt below, by weighing two columns; and the wind stress it needs */
{ const a = M.density(34.8, 28), b = M.density(34.8, 14), H = 0.5 / ((b - a) / M.RHO); near('both columns weigh the same', a * (0.5 + H), b * H, 1.5); const tau = M.G9 * 0.5 / 1.5e7 * M.RHO * 150; ok('trade winds can hold it: 0.03 to 0.1 N/m2', tau > 0.03 && tau < 0.1, tau); }
/* ch8: Jin's oscillator against his published critical point and frequency, and against linear theory */
{
  const J = M.JIN, mat = mu => { const b = J.b0 * mu, R = J.gamma * b - J.c; return { g: (R - J.r) / 2, w2: J.gamma * J.alpha * b - (R + J.r) ** 2 / 4 }; };
  near('critical coupling 2/3: no growth', mat(2 / 3).g, 0, 1e-12); near('frequency squared 3/32', mat(2 / 3).w2, 3 / 32, 1e-12);
  const T = 2 * Math.PI / Math.sqrt(3 / 32) * 2 / 12; near('published period about 3.4 years', T, 3.42, 0.02); near('integrator agrees', M.oscStats(M.recharge({ mu: 2 / 3, years: 300 })).period, T, 0.06);
  { const A = M.recharge({ mu: 0.6 * 1, h0: 0.001, years: 20 }), m = mat(0.6), P = Math.PI * 2 / Math.sqrt(m.w2) * 2; let i = 0; const pk = M.warmPeaks(A.T, 0); ok('weak feedback dies', A.T[pk[1]] < A.T[pk[0]]); near('at the predicted rate', Math.log(A.T[pk[1]] / A.T[pk[0]]), m.g * (pk[1] - pk[0]) / 2, 0.1); near('and period', pk[1] - pk[0], P, 2); }
  ok('strong feedback keeps going', M.oscStats(M.recharge({ mu: 0.8, years: 100 })).sd > 1);
  // observation: NOAA warm water volume against Nino-3.4, 1980-2025. Meinen & McPhaden (2000): warm water leads by several months
  const o = M.leadOf(D.wwv, D.n34), m = M.oscStats(M.recharge({ mu: 2 / 3, years: 300 })).lead; ok('observed lead is several months', o.months >= 4 && o.months <= 9, o.months); ok('correlation is moderate', o.r > 0.4 && o.r < 0.7, o.r); near('model lead is within three months of the observed one', m, o.months, 3);
  const th = Math.atan2(Math.sqrt(3 / 32), J.r), lag = (() => { const w = Math.sqrt(3 / 32), b = J.b0 * 2 / 3, q = J.alpha * b / (J.r ** 2 + w ** 2), re = -q * J.r + b / 2, im = q * w; return Math.atan2(im, re) / w * 2; })(); near('model lead from linear theory', m, lag, 1); ok('phase is sensible', th > 0);
  const ev = M.runs(D.roni, 0.5, 5, 1).map(r => r[0] / 12), gap = (ev[ev.length - 1] - ev[0]) / (ev.length - 1); ok('NOAA record: one every two to seven years on average', gap > 2 && gap < 7, gap);
  ok('552 months of data', D.wwv.length === 552 && D.n34.length === 552);
}
/* ch9: closed-form states against time stepping with another method, and hysteresis */
{
  const X = M.box, step = (y, F) => { for (let i = 0; i < 4e5; i++) y += 0.005 * (F - Math.abs(1 - y) * y); return y; };
  for (const F of [0.05, 0.15, 0.22]) { near(`strong at ${F}`, 1 - step(0, F), X.strong(F), 1e-6); near(`weak at ${F}`, 1 - step(1.5, F), X.weak(F), 1e-6); near('the middle one is a balance', X.dy(1 - X.middle(F), F), 0, 1e-12); ok('but not a stable one', X.dy(1 - X.middle(F) + 0.01, F) > 0); }
  let y = 0, drop = null, back = null; for (let F = 0; F <= 0.4001; F += 0.01) { y = X.settle(y, F); if (drop === null && y > 1) drop = F; } for (let k = 40; k >= -6; k--) { const F = k / 100; y = X.settle(y, F); if (back === null && y < 1) back = F; }
  { let lo = 0, hi = 1; for (let i = 0; i < 60; i++) { const a = lo + (hi - lo) / 3, b = hi - (hi - lo) / 3; if (a * (1 - a) < b * (1 - b)) lo = a; else hi = b; } near('the largest fresh water a strong flow can balance, F = q (1 - q), is at half the flow', lo, 0.5, 1e-6); near('and there F = 1/4', lo * (1 - lo), X.FOLD, 1e-9); }
  near('falls just past 1/4', drop, 0.26, 0.011); ok('comes back only below zero', back !== null && back < 0 && back >= -0.02, back);
}
/* ch11: our counting rule against NOAA's own marking of the same tables, season by season */
for (const k of ['oni', 'roni']) {
  const s = D[k], mark = Array(s.length).fill('.'); for (const [g, c] of [[1, 'w'], [-1, 'c']]) for (const [a, b] of M.runs(s, 0.5, 5, g)) for (let i = a; i <= b; i++) mark[i] = c;
  const cut = s.length - 4; ok(`${k}: ${cut} seasons marked as NOAA marks them`, mark.slice(0, cut).join('') === D[k + 'Class'].slice(0, cut)); ok(`${k}: 916 seasons, nothing after April 2026`, s.length === 916 && D[k + 'Class'].length === 916);
}
{
  const o = M.tally('oni', 0.5, 5), r = M.tally('roni', 0.5, 5), dif = (a, b) => a.filter(x => !b.includes(x)).join(); ok('El Nino winters lost', dif(o.warm, r.warm) === '2019', dif(o.warm, r.warm)); ok('and gained', dif(r.warm, o.warm) === '1958,1992', dif(r.warm, o.warm));
  // NOAA's older version 5 tables give the list in its Climate Services circular (1958, 2014, 2019 out, 1992 in); the version 6 tables used here must not
  ok('version 6 keeps 1958 and 2014 as relative El Nino winters', r.warm.includes(1958) && r.warm.includes(2014));
  ok('76 winters', o.warm.length + o.cold.length + o.none.length === 76); for (const Y of [1972, 1982, 1997, 2015]) ok(`${Y} counts by every rule`, r.warm.includes(Y) && o.warm.includes(Y) && M.winter('rel', 0.8, 3, Y).kind === 'warm');
}
{ const g = fs.readFileSync(path.join(DIR, 'figures/dg-odds.html'), 'utf8'), c = k => (g.match(new RegExp(`fill="${k}"`, 'g')) || []).length; ok('Fig. 10 shows 33 and 50', c('#e9b949') === 33 && c('#f07a6d') === 50, [c('#e9b949'), c('#f07a6d')]); }
{ const L = JSON.parse(fs.readFileSync(path.join(DIR, 'tools/land.json'), 'utf8')); ok('maps hold coastlines only', Object.keys(L).join() === 'source,world,wpac'); }

const want = {"ch1.acc":"17","ch1.per":"21","ch1.v0":"8","ch1.rev":"69","ch2.hill":"0.7","ch3.west":"1.0","ch3.sv":"25","ch3.flat":"0.2","ch4.np":"1026.4","ch4.deep":"1027.7","ch5.flush":"2,500","ch7.drho":"0.37","ch7.tilt":"140","ch8.per":"3.4","ch8.leadM":"4","ch8.leadO":"6","ch8.r":"0.5","ch9.fold":"50","ch11.po":"2.0","ch11.pr":"1.4","ch11.ow":"27","ch11.oc":"25","ch11.rw":"28","ch11.rc":"24","ch11.bw":"17"};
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
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== 'how-ocean-currents-work') for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === 'how-ocean-currents-work'); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
