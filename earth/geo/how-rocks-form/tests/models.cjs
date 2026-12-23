'use strict';
// Checks the page's models against closed forms, separate calculations and published figures, derives the prose numbers,
// and verifies copy parity and REGISTRY.json. Run: node earth/geo/how-rocks-form/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M), Y = M.YR;
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);

/* ch2: cooling */
{
  // With almost all heat of freezing at one temperature, the early crust must follow Neumann's exact solution x = 2λ√(κt)
  const H = M.HEAT, opt = { Ts: 1064, T0: 1070, crust: 1067 }, S = M.sheet(120, opt), lam = M.neumann(1067, 1070, H.cold, H.L, H.c);
  for (const tau of [0.01, 0.02, 0.03]) { const r = S.crust.reduce((a, b) => Math.abs(b[0] - tau) < Math.abs(a[0] - tau) ? b : a); near(`crust against Neumann at ${tau}`, r[1] / (2 * lam * Math.sqrt(r[0])), 1, 0.03); }
  near('grid twice as fine: same freezing time', M.sheet(120).solid / M.base().solid, 1, 0.005);
  near('without freezing heat and between two cold walls would be faster', M.sheet(60, { L: 1 }).solid < M.base().solid ? 1 : 0, 1, 0);
  near('Alae, day 130: 15.25 ft of crust, Peck 1978 table 3 (rate set from this)', M.cool(15, 130.2 * 86400).crust, 15.25 * 0.3048, 0.1);
  near('19 ft after 6 months, second-hand, not used on the page', M.cool(100, 0.5 * Y).crust, 19 * 0.3048, 0.2);
  const alae = M.solidTime(15) / Y * 12; ok('Alae: predicted months within 25% of the observed 13', Math.abs(alae / 13 - 1) < 0.25, alae);
  near('twice as thick, four times as long', M.solidTime(30) / M.solidTime(15), 4, 1e-9); ok('Kīlauea Iki: the model is more than twice too slow', M.solidTime(120) / Y > 70);
  // drilled base of the upper crust: 26.5 m (1967), 44.2 m (1975), 52.7 m (1979), Helz 1980; the shortfall must grow
  { const gap = [[7.6, 26.5], [15.6, 44.2], [19.2, 52.7]].map(([t, z]) => z - M.cool(120, t * Y).crust); ok('and its crust is too thin, more so later', gap[0] > 3 && gap[1] > 10 && gap[2] > 15 && gap[0] < gap[1] && gap[1] < gap[2], gap.join()); }
  // rain: wet() is a separate solver; without water it must repeat the scaled sheet, with water it must come close to what was drilled (not used in it)
  { const dry = M.wet(120, [7.6, 19.2], true), wet = M.wet(120, [7.6, 15.6, 19.2]); near('second solver, no rain: same freezing time', dry.solid / (M.solidTime(120) / Y), 1, 0.01); near('second solver, no rain: same crust', dry.crust[19.2], M.cool(120, 19.2 * Y).crust, 0.4); near('with rain: crust of 1975', wet.crust[15.6], 44.2, 4); near('with rain: crust of 1979', wet.crust[19.2], 52.7, 4); near('with rain: solid near the estimate of 35 years', wet.solid, 35, 4);
    for (const [y, z] of M.WET) near(`depth of the wet zone at ${y} years`, M.wetDepth(y), z, 1e-9); ok('with rain, any published thickness freezes in under half the dry time', [110, 135].every(L => M.wet(L).solid < 0.5 * M.solidTime(L) / Y)); }
  // Alae with the constants Peck gives in the report (0.006 cm²/s; 72 cal/g, the heat released after 13% of crystals and 7% of glass), not fitted to anything here
  { const o = { kappa: 6e-7, L: 72 * 4184, c: 1200 }, S = M.sheet(60, o), mon = x => x * 14.9 * 14.9 / o.kappa / Y * 12; near('Peck’s own constants: solid after about 13 months', mon(S.solid), 13, 1.5); near('and below 1,067 °C after about ten and a half', mon(S.set), 10.4, 1); }
  near('worked example: 30 m', 13 * 4 / 12, 4.33, 0.01); near('worked example: 60 m', 13 * 16 / 12, 17.3, 0.05);
}
/* ch3: the picture against the Avrami integral, over many sets of seeds, and against a separate pixel-by-pixel growth */
{
  for (const L of [0.3, 1, 10, 1000]) { const t = M.solidTime(L), A = M.avrami(t); let s = 0, c = 0; const K = 24; for (let k = 1; k <= K; k++) { const G = M.grow(t, k * 101); s += G.solid / K; c += G.list.length / G.W / G.W / K; } near(`solid share at ${L} m`, s, A.solid, 0.04); near(`crystals per area at ${L} m`, c / A.count, 1, 0.06); }
  near('finer steps, same size', M.avrami(1e9, 6400).size / M.avrami(1e9).size, 1, 0.01);
  { const G = M.grow(M.solidTime(10), 3), P = G.P, w = G.W; let bad = 0; for (let j = 0; j < P; j += 7) for (let i = 0; i < P; i += 7) { let best = 1e9, own = -1; G.list.forEach((q, k) => { for (const ox of [-w, 0, w]) for (const oy of [-w, 0, w]) { const d = q.s + Math.hypot(q.x + ox - (i + 0.5) / P * w, q.y + oy - (j + 0.5) / P * w); if (d < best) { best = d; own = k; } } }); if (own !== G.own[j * P + i]) bad++; } ok('each spot belongs to the crystal that reaches it first', bad === 0, bad); }
  { const s = q => M.avrami(M.solidTime(10), 0, q).size, G = M.grow(M.solidTime(10), 5, 110, 100); ok('more seeds, smaller crystals', s(0.01) > s(1) && s(1) > s(100)); near('the picture follows the seed control', G.size / s(100), 1, 0.15); for (const q of [0.01, 1, 100]) { let p = 0; for (let e = 0; e <= 4; e++) { const v = M.avrami(M.solidTime(10 ** e), 0, q).size; ok(`slower means larger whatever the setting (${q}, ${e})`, v > p); p = v; } } }
  let last = 0; for (let e = 0; e <= 4; e += 0.5) { const s = M.avrami(M.solidTime(10 ** e)).size; ok(`larger body, larger crystals (${e})`, s > last); last = s; }
  ok('10 cm: glass', M.avrami(M.solidTime(0.1)).solid < 0.02); const mix = M.avrami(M.solidTime(0.3)).solid; ok('30 cm: part glass', mix > 0.3 && mix < 0.9, mix); near('10,000 times the time', M.solidTime(100) / M.solidTime(1), 1e4, 1e-6);
}
/* ch4, ch5 */
{
  near('strip 5 km at 54 m per million years', 5000 / 54, 92.6, 0.1); near('0.05 mm a year', 54 * 1000 / 1e6, 0.054, 1e-9);
  const b = M.bury({ z: 15, grad: 30, rate: 54, p: 1 }); ok('back at the surface, cold, and still schist', b.now === 0 && b.T === 15 && b.grade === 2); ok('halfway down only slate', M.bury({ z: 15, grad: 30, rate: 54, p: 0.25 }).grade === 1);
  { let p = 0; for (let i = 0; i < 1000; i++) p += 2700 * 9.81 * 10 / 1e6; near('pressure by adding up the layers', M.mpaAt(10), p, 1e-6); } ok('grades as in the course page', M.gradeOf(449) === 1 && M.gradeOf(451) === 2 && M.gradeOf(701) === 3 && M.gradeOf(199) === 0);
}
/* ch6: simulation against matrix powers, and the textbook share against a long run */
{
  for (const k of [-0.6, 0, 0.6]) {
    const P = M.chances(k); P.forEach((r, i) => { near(`chances add to 1 (${k}, ${i})`, r.reduce((a, b) => a + b, 0), 1, 1e-12); ok('none negative', r.every(x => x >= 0)); });
    const Q = M.advance(M.parcels(20000, 11), k, 40), e = M.expected(k, 40); e.forEach((x, i) => near(`share in state ${i} after 400 million years (${k})`, Q.list.filter(p => p.s === i).length / 20000, x, 0.015));
    near('share never changed', Q.list.filter(p => !p.moved).length / 20000, M.untouched(k, 40), 0.006);
    const R = M.advance(M.parcels(4000, 3), k, 1500); near(`textbook share over ${R.laps} trips (${k})`, R.book / R.laps, M.textbook(k), 0.012);
  }
  for (const k of [-0.6, 0, 0.6]) { near(`no short cuts: only the circle (${k})`, M.textbook(k, 0), 1, 1e-12); ok('more short cuts, fewer circles', M.textbook(k, 0.5) > M.textbook(k, 1) && M.textbook(k, 1) > M.textbook(k, 2)); for (const x of [0, 3]) M.chances(k, x).forEach(r => { ok('chances stay between 0 and 1', r.every(v => v >= 0 && v <= 1)); near('and add to 1', r.reduce((a, b) => a + b, 0), 1, 1e-12); }); const S = M.advance(M.parcels(4000, 9), k, 1500, 2); near(`share round the circle with twice the short cuts (${k})`, S.book / S.laps, M.textbook(k, 2), 0.012); }
  near('by hand: 0.5 × 1 × 10/23 × 25/60', M.textbook(0), 0.035 / 0.07 * (0.1 / 0.23) * (0.025 / 0.06), 1e-12);
}
/* ch7: every permutation tried */
{
  const perm = (a, f, p = []) => { if (!a.length) return f(p); a.forEach((x, i) => perm([...a.slice(0, i), ...a.slice(i + 1)], f, [...p, x])); };
  for (const id of ['easy', 'hard']) { let good = 0, all = 0; perm(M.CLIFF[id].ev, p => { all++; if (p.every((e, i) => !M.broken(id, p.slice(0, i), e))) good++; }); ok(`${id}: count of valid orders`, good === M.orders(id), `${good} vs ${M.orders(id)}`); if (id === 'hard') ok('8 events, 40,320 orders', all === 40320); else ok('one order only', good === 1); }
  const seq = ['sand', 'mud', 'lime', 'dykeA', 'fault']; ok('blue dyke still open after the fault, even after the ash', M.orders('hard', seq) === 3 && !M.broken('hard', [...seq, 'erode', 'ash'], 'dykeB') && !M.broken('hard', seq, 'dykeB') && !M.broken('hard', ['sand', 'mud'], 'dykeB'));
}
/* ch7, the drawing: in a column through the first cliff the layers must lie in the order the rules say (read from app.js) */
{
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'), e = 0.4, s = Number(app.match(/const e = 0\.4, s = (-?[\d.]+)/)[1]), bands = [...app.matchAll(/band\((-?[\d.]+), ([\d.]+), '(\w+)'\)/g)].map(m => [Number(m[1]), Number(m[2]), m[3]]);
  const at = (x, y) => { const q = x - s * (y - e) / (1.02 - e); return bands.find(b => q >= b[0] && q < b[1])[2]; }, col = []; for (let y = e; y < 1; y += 0.01) { const k = at(0.3, y); if (col[col.length - 1] !== k) col.push(k); } for (let y = e; y < 1; y += 0.01) { const k = at(0.7, y); if (y === e) col.push('|'); if (col[col.length - 1] !== k) col.push(k); }
  ok('first cliff: limestone over mud, mud over sand', col.join() === 'lime,mud,|,mud,sand', col.join());
}
/* ch7, the second drawing: every rule must be visible, and the blue dyke must touch only sand and mud (numbers read from app.js) */
{
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'), get = re => { const m = app.match(re); ok(`drawing source found: ${re.source.slice(0, 24)}`, !!m); return m ? m.slice(1).map(Number) : []; };
  const [e, x0, , tilt, dr] = get(/const e = (0\.3), fx = y => ([\d.]+) - \((y) - e\) \* ([\d.]+), dr = ([\d.]+)/), [y1, y2] = get(/y1 = ([\d.]+) \+ off, y2 = ([\d.]+) \+ off/), [bx, top, half, lean] = get(/dyke\(([\d.]+), ([\d.]+), ([\d.]+), ([\d.]+), C\.cyan\)/), fx = y => x0 - (y - e) * tilt;
  ok('layers: limestone, then mud, then sand going down', e < y1 && y1 < y2 && y2 < 1); ok('blue dyke ends inside the mud, below the limestone', top > y1 + 0.03 && top < y2 - 0.03); ok('blue dyke stays clear of the fault and of the red dyke', bx + half + lean < 0.42 && bx + half + lean < fx(1.03));
  ok('red dyke is cut off at the worn surface', app.includes('poly([[0.42, e], [0.52, e], [fx(0.428), 0.428], [fx(0.508), 0.508]], C.red)')); ok('its other half is moved by the same amount as the layers', app.includes('[fx(0.428 + dr), 0.428 + dr]') && app.includes('[fx(0.508 + dr), 0.508 + dr]') && app.includes('side(true, 0); side(false, dr)') && dr > 0.05);
  ok('red dyke cuts the limestone and the mud', 0.508 > y1 && e < y1); ok('the fault stops at the worn surface and the ash is unbroken', app.includes('c.moveTo(X(fx(e)), Y(e)); c.lineTo(X(fx(1.03)), Y(1.03))') && app.includes("poly([[0, 0.12], [1, 0.12], [1, e], [0, e]], 'ash')"));
}
/* ch8: half-lives as on the live page, decay stepped forward in time, and lead loss undone by the line */
{
  const src = fs.readFileSync(path.join(ROOT, 'physics/modern/how-a-reactor-stays-critical/models.js'), 'utf8'), H = src.match(/HALF = \{ u238: ([\d.e]+), u235: ([\d.e]+)/); ok('same half-lives as how-a-reactor-stays-critical', H && Number(H[1]) === M.HALF.u238 && Number(H[2]) === M.HALF.u235, H && H[0]);
  const step = (iso, t, t1, f) => { let U = 1, P = 0; const N = 60000, dt = t / N, l = M.LAM[iso]; let hit = false; for (let i = 0; i < N; i++) { const k = U * -Math.expm1(-l * dt); U -= k; P += k; if (!hit && (i + 1) * dt >= t - t1 - dt / 2) { P *= 1 - f; hit = true; } } return P / U; };
  for (const [t, t1, f] of [[3e9, 1e9, 0.6], [1e9, 2e8, 0.3], [4.4e9, 3e9, 0.9]]) { const g = M.grain(t, t1, f); near('207/235 step by step', g.x / step('u235', t, t1, f), 1, 1e-3); near('206/238 step by step', g.y / step('u238', t, t1, f), 1, 1e-3); const Zr = M.zircons({ t, t1, f }); near('line gives the age', Zr.line.upper / t, 1, 1e-6); near('and the time of the leak', Zr.line.lower / t1, 1, 1e-6); ok('both clocks too young, and the slow one more so', Zr.worst.a238 < Zr.worst.a235 && Zr.worst.a235 < t); }
  ok('no loss: clocks agree', Math.abs(M.grain(2e9, 5e8, 0).a238 / M.grain(2e9, 5e8, 0).a235 - 1) < 1e-9); const m = M.zircons({ t: 3e9, t1: 1e9, f: 0.6, mess: true }); ok('uneven loss: the leak is dated wrongly by over 200 million years', Math.abs(m.line.lower - 1e9) > 2e8, m.line.lower); ok('and the points scatter', m.line.rms > 1e-3);
  { const a = 1.55125e-10, b = 9.8485e-10, g = M.grain(3e9, 1e9, 0.6); near('238 half-life from the constant of Jaffey and others, 1971', Math.LN2 / a / M.HALF.u238, 1, 2e-4); near('235 half-life likewise', Math.LN2 / b / M.HALF.u235, 1, 4e-4); near('worked example from the published constant', Math.log1p(0.04) / a / 1e6, 253, 0.5); near('worst grain, 238 clock', Math.log1p(g.y) / a / 1e9, 1.88, 0.006); near('worst grain, 235 clock', Math.log1p(g.x) / b / 1e9, 2.26, 0.006); }
  near('worked example by the calculator steps', 4.468e9 / 0.693 * 0.0392, M.ageOf('u238', 0.04), 1e6); near('without the logarithm', 0.04 * 4.468e9 / 0.693, 2.58e8, 1e6); near('second clock in the example', M.ageOf('u235', 0.283) / M.ageOf('u238', 0.04), 1, 0.002); near('potassium-40: 5.5305e-10 a year in all', Math.LN2 / 5.5305e-10 / 1e9, 1.3, 0.05);
}
/* ch9 */
near('gap between the ash beds, thousand years', (251.941 - 251.880) * 1000, 61, 1e-6); near('error of the gap', Math.hypot(0.037, 0.031) * 1000, 48, 0.5); near('missing at Siccar Point', 440 - 375, 65, 0); near('shells and bones: 12%', 538.8 / 4567 * 100, 12, 0.3);

const want = { 'ch2.d130': '4.7', 'ch2.alae': '15', 'ch2.iki': '80', 'ch2.i67': '22', 'ch2.i75': '31', 'ch2.i79': '35', 'ch2.iki110': '67', 'ch2.iki135': '102', 'ch2.alset': '11', 'ch2.w79': '50', 'ch2.wet': '37', 'ch3.s10': '0.3', 'ch3.n10': '0.1', 'ch6.half': '24', 'ch6.dbl': '2', 'ch3.s1': '0.07', 'ch3.s100': '1.2', 'ch3.x': '16', 'ch3.y1': '16', 'ch3.y2': '32', 'ch4.strip': '93', 'ch5.t10': '315', 'ch5.p10': '265', 'ch5.atm': '2,600', 'ch5.t15': '465', 'ch5.back': { zh: '2.8', en: '278' }, 'ch6.book': '9', 'ch7.hard': '6', 'ch7.all': '40,320', 'ch8.ex': { zh: '2.53', en: '253' }, 'ch8.r235': '0.283', 'ch8.a238': { zh: '18.8', en: '1.88' }, 'ch8.a235': { zh: '22.6', en: '2.26' }, 'ch8.up': { zh: '30.0', en: '3.00' }, 'ch9.b25': '251.941', 'ch9.b28': '251.880', 'ch9.gap': { zh: '6', en: '61' }, 'ch9.cam': '43', 'ch9.kpg': '5' };
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, JSON.stringify(B[k]) === JSON.stringify(v), `${JSON.stringify(B[k])} vs ${JSON.stringify(v)}`);
ok('every bound number is pinned', Object.keys(B).every(k => want[k] != null));

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs')), raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'); ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null); ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, no status while a draft (flip at registration)', PJ.layout === 'essay' && PJ.status == null);
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), me = 'how-rocks-form';
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map(); for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== me) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq)); ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join()); ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === me); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
