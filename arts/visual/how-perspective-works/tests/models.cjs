'use strict';
// Checks the page's models against calculations that do not use them (ray–plane intersection, limits, collinearity,
// cross-ratios, rotation by matrix, a published figure), pins the prose numbers, and verifies copy parity,
// REGISTRY.json and HTML hygiene. Run: node arts/visual/how-perspective-works/tests/models.cjs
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

/* ── the independent tool: a line in space meets a plane in space, all in world coordinates, by dot products ── */
const sub = (a, b) => a.map((x, i) => x - b[i]), dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0), add = (a, b, k) => a.map((x, i) => x + k * b[i]);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = v => v.map(x => x / Math.hypot(...v));
function hit(eye, target, planePoint, normal) { const v = sub(target, eye); return add(eye, v, dot(sub(planePoint, eye), normal) / dot(v, normal)); }
// picture coordinates: components of (hit point − foot of the perpendicular) along the picture's own right and up
function seen(eye, target, fwd, d) {
  const f = unit(fwd), right = unit(cross([0, 1, 0], f)), up = cross(f, right), c = add(eye, f, d), q = sub(hit(eye, target, c, f), c);
  return [dot(q, right), dot(q, up)];
}

/* ch1: every post end against the ray–plane intersection */
for (const P of [{}, { d: 2 }, { s: 10 }, { h: 4.2, ex: -1.3, s: 7, d: 0.6 }]) {
  const W = M.win(P), p = W.p, eye = [p.ex, p.h, 0]; let worst = 0;
  W.posts.forEach((q, k) => { for (const [s, X] of [['L', -p.side], ['R', p.side]]) [0, p.post].forEach((Y, j) => { const g = seen(eye, [X, Y, p.s + k * p.gap], [0, 0, 1], p.d); worst = Math.max(worst, Math.hypot(g[0] - q[s][j][0], g[1] - q[s][j][1])); }); });
  near(`ch1 posts by ray and plane ${JSON.stringify(P)}`, worst, 0, 1e-12);
  const a = W.posts[0], b = W.posts[7]; near(`ch1 drawn height is the gap between the ends ${JSON.stringify(P)}`, a.L[1][1] - a.L[0][1], W.near, 1e-12); near('ch1 ratio', (a.R[1][1] - a.R[0][1]) / (b.R[1][1] - b.R[0][1]), W.ratio, 1e-12);
}
near('ch1 the glass does not change the ratio', M.win({ d: 0.5 }).ratio, M.win({ d: 2 }).ratio, 1e-12);
ok('ch1 the eye does', Math.abs(M.win({ s: 10 }).ratio - M.win().ratio) > 3);
near('ch1 a point at eye height is on the horizon', M.win({ h: 1.6 }).see(3, 1.6, 27)[1], 0, 1e-15);
{ const W = M.win(), eye = [0, 1.6, 0], x = X => seen(eye, [X, 0, 50], [0, 0, 1], 1)[0]; near('ch2 rail gap by rays', x(1.435 / 2) - x(-1.435 / 2), W.railGap(50), 1e-12); }

/* ch3: the cube rebuilt in world coordinates with a tilted camera, not by the model's rotation */
for (const [yaw, pitch] of [[35, 0], [35, 30], [70, -25], [10, 44], [0, 20], [0, 0]]) {
  const Q = M.box({ yaw, pitch }), y = yaw * Math.PI / 180, p = pitch * Math.PI / 180, fwd = [0, -Math.sin(p), Math.cos(p)], eye = [0, 0, 0];
  const dirs = [[Math.cos(y), 0, Math.sin(y)], [-Math.sin(y), 0, Math.cos(y)], [0, 1, 0]], ctr = add(eye, fwd, Q.p.D); let worst = 0;
  Q.corners.forEach(c => { let w = ctr; c.s.forEach((s, i) => { w = add(w, dirs[i], s * Q.p.half); }); const g = seen(eye, w, fwd, 1); worst = Math.max(worst, Math.hypot(g[0] - c.q[0], g[1] - c.q[1])); });
  near(`ch3 corners by rays, yaw ${yaw} pitch ${pitch}`, worst, 0, 1e-12);
  Q.vps.forEach((v, i) => {
    const along = Math.abs(dot(dirs[i], fwd)); ok(`ch3 a point exists only for edges not parallel to the picture (${yaw}, ${pitch}, ${i})`, (v != null) === (along > 1e-9));
    if (!v) return; const s = Math.sign(dot(dirs[i], fwd)), g = seen(eye, add([0.7, -0.4, 5], dirs[i], s * 1e8), fwd, 1); // very far along a line that is not an edge of the cube
    near(`ch3 far end of a parallel line reaches the vanishing point (${yaw}, ${pitch}, ${i})`, Math.hypot(g[0] - v[0], g[1] - v[1]) / (1 + Math.hypot(...v)), 0, 1e-5);
  });
  if (Q.count > 1) near(`ch3 distance recovered (${yaw}, ${pitch})`, Q.back, 1, 1e-9);
  if (Q.count === 3) { // the centre of the picture is the orthocentre of the triangle of vanishing points
    const [a, b, c] = Q.vps; near(`ch3 orthocentre (${yaw}, ${pitch})`, Math.abs(dot(a, sub(b, c))) + Math.abs(dot(b, sub(c, a))), 0, 1e-9);
  }
}
{ const Q = M.box(); near('ch3 left × right = 1', -Q.vps[0][0] * Q.vps[1][0], 1, 1e-12); near('ch3 level edges on the horizon', Math.abs(Q.vps[0][1]) + Math.abs(Q.vps[1][1]), 0, 1e-12); }

/* ch4: Alberti's side construction by intersecting lines, his diagonal check, and the cross-ratio */
for (const D of [1, 4, 8, 13.5]) {
  const F = M.floor({ D }); let worst = 0;
  F.T.forEach((y, k) => { const g = hit([0, 3, 0], [0, 0, D + k], [0, 0, D], [0, 0, 1]); worst = Math.max(worst, Math.abs(g[1] - y)); }); near(`ch4 strips from the side, D = ${D}`, worst, 0, 1e-12);
  const c = F.T.map((y, k) => { const g = hit([0, 3, 0], [k - 4, 0, D + k], [0, 0, D], [0, 0, 1]); return [g[0], g[1]]; }); // corners of successive tiles
  let bend = 0; for (let i = 1; i < 8; i++) bend = Math.max(bend, Math.abs((c[8][0] - c[0][0]) * (c[i][1] - c[0][1]) - (c[8][1] - c[0][1]) * (c[i][0] - c[0][0]))); near(`ch4 true diagonal is straight, D = ${D}`, bend, 0, 1e-12); near('ch4 model says so too', F.bendT, 0, 1e-9);
  F.diag(F.T).forEach((q, i) => near(`ch4 diagonal corner ${i}, D = ${D}`, Math.hypot(q[0] - c[i][0], q[1] - c[i][1]), 0, 1e-12));
  const cr = (a, b, x, y) => (x - a) * (y - b) / ((x - b) * (y - a)); near(`ch4 cross-ratio of four tile lines survives, D = ${D}`, cr(F.T[0], F.T[1], F.T[2], F.T[3]), cr(0, 1, 2, 3), 1e-9);
  ok(`ch4 the two-thirds floor breaks the cross-ratio, D = ${D}`, Math.abs(cr(F.R[0], F.R[1], F.R[2], F.R[3]) - cr(0, 1, 2, 3)) > 0.01);
}
{
  const F = M.floor(); ok('ch4 the two-thirds floor bends the diagonal', F.bendR > 2, F.bendR); near('ch4 first two rows agree', F.R[2], F.T[2], 1e-12); ok('ch4 the third does not', F.T[3] - F.R[3] > 0.01);
  let y = 0, s = F.T[1]; for (let i = 0; i < 500; i++) { y += s; s *= 2 / 3; } near('ch4 the endless two-thirds floor, summed strip by strip', y, F.limit, 1e-12); near('ch4 its real depth', 4 * y / (3 - y), 6, 1e-9);
}

/* ch5: the scroll, corner by corner, by rays */
{
  const S = M.scroll(), p = S.p, eye = [0, p.eyeH, 0]; let worst = 0;
  for (const X of S.xs) for (const sx of [-2, 2]) for (const dz of [0, 4, 20, 24]) { const g = seen(eye, [X + sx, 3, 20 + dz], [0, 0, 1], 40), q = S.at(X + sx, 3, dz); worst = Math.max(worst, Math.hypot(g[0] - q[0], g[1] - q[1])); }
  near('ch5 house corners by rays', worst, 0, 1e-9); ok('ch5 every house fits on the scroll', S.xs.every(X => 2 * (Math.abs(X) + 2) <= 264)); near('ch5 the last house is 125 m along', S.end, 125, 0);
  const a = seen(eye, [123, 0, 20], [0, 0, 1], 40), b = seen(eye, [123, 0, 24], [0, 0, 1], 40), w = seen(eye, [127, 0, 20], [0, 0, 1], 40)[0] - a[0]; near('ch5 side wall ÷ front at the end', Math.hypot(a[0] - b[0], a[1] - b[1]) / w, S.side(125), 1e-9);
  // seen from the intended place, drawing and real house send light along the same directions
  const real = unit(sub([123, 0, 24], eye)), drawn = unit([b[0], b[1], 40]); near('ch5 correct from the middle', Math.hypot(...sub(real, drawn)), 0, 1e-12);
  const O = M.scroll({ mode: 'par' }); near('ch5 parallel: every house alike', Math.max(...O.xs.map(X => Math.abs(O.side(X) - 0.5))), 0, 1e-12); near('ch5 parallel: back row no smaller', O.backRatio, 1, 1e-12);
}

/* ch6, ch7: the camera, and a published figure */
for (const P of [{}, { f: 100 }, { D: 2, f: 20 }, { D: 20, f: 200 }]) {
  const R = M.shot(P), p = R.p, eye = [0, p.camH, 0], tall = (H, Zz) => seen(eye, [0, H, Zz], [0, 0, 1], p.f)[1] - seen(eye, [0, 0, Zz], [0, 0, 1], p.f)[1];
  near(`ch6 person by rays ${JSON.stringify(P)}`, tall(1.7, p.D), R.person, 1e-9); near(`ch6 cottage by rays ${JSON.stringify(P)}`, tall(4, p.D + 20), R.house, 1e-9);
}
near('ch6 the lens does not change the ratio', M.shot({ f: 23 }).ratio, M.shot({ f: 180 }).ratio, 1e-12);
for (const D of [2, 3.7, 11, 20]) { const R = M.shot({ D, f: D * M.SHOT.lock }); near(`ch7 dolly zoom holds the person, D = ${D}`, R.person, 17, 1e-9); near(`ch7 distance × tan(half angle) is constant, D = ${D}`, D * Math.tan(R.fov / 2 * Math.PI / 180), 1.8, 1e-9); }
near('ch6 50 mm lens: 39.6° across (published angle-of-view table)', M.shot({ f: 50 }).fov, 39.6, 0.05); near('ch6 200 mm: 10.3°', M.shot({ f: 200 }).fov, 10.3, 0.05);
{ // Ward et al. 2018, Table 1 (mm): nose protrusion and half head length. With 12 in counted from the tip of the nose, all three printed results come back.
  const cam = 304.8, up = (nose, half, c) => 100 * ((c + nose + half) / (c + nose) - 1);
  near('ch6 selfie, men: the paper prints 30%', up(21.1, 98.7, cam), 30, 0.5); near('ch6 selfie, women: the paper prints 29%', up(19.8, 93.8, cam), 29, 0.5);
  near('ch6 selfie, nose tip against nostrils: the paper prints 7%', 100 * ((cam + 21.1) / cam - 1), 7, 0.5);
  for (const c of [cam, 1524]) near(`ch6 the page uses the same ratio at ${c} mm`, 100 * (M.nose(c + 21.1 + 98.7, 98.7) - 1), up(21.1, 98.7, c), 1e-9);
}
{ // a small ball 45° off the axis: trace its outline cone onto the picture plane and measure the ellipse
  const u0 = unit([1, 0, 1]), a = unit(cross(u0, [0, 1, 0])), b = [0, 1, 0], e = 1e-4, q = (i, j) => { const v = add(add(u0, a, i * e), b, j * e); return [v[0] / v[2], v[1] / v[2]]; };
  near('ch6 ball at 45°', (Math.abs(q(1, 0)[0] - q(-1, 0)[0])) / Math.abs(q(0, 1)[1] - q(0, -1)[1]), M.edgeStretch(45), 1e-6);
}
{ const half = 36 / 2 / 50, print = 18 / half; near('ch6 viewing distance: print and scene fill the same angle', M.viewDist(50, 36), print, 1e-9); }

/* ch8 */
near('ch8 2% is left at the visibility distance', M.haze(10, 10), 0.02, 1e-4); near('ch8 equal steps, equal fractions', M.haze(5, 10) / M.haze(4, 10), M.haze(2, 10) / M.haze(1, 10), 1e-12);
{ const ang = z => { const l = [0.0315, 0, z], r = [-0.0315, 0, z]; return Math.acos(dot(unit(l), unit(r))) * 180 / Math.PI * 60; }; near('ch8 disparity from the two sight lines', ang(2) - ang(2.5), M.stereo(2, 2.5, 0.063), 1e-6); near('ch8 far disparity', ang(100) - ang(125), M.stereo(100, 125, 0.063), 1e-5); }

/* ch9: chalk marks by ray and ground plane; from the spot they line up with the upright square */
{
  const A = M.ana(), eye = [0, 1.6, 0]; let worst = 0, line = 0;
  for (const x of [-0.5, -0.2, 0.5]) for (const y of [0, 0.3, 1]) { const g = hit(eye, [x, y, 2.5], [0, 0, 0], [0, 1, 0]), m = A.ground(x, y); worst = Math.max(worst, Math.hypot(g[0] - m[0], g[2] - m[1])); line = Math.max(line, Math.hypot(...sub(unit(sub([m[0], 0, m[1]], eye)), unit(sub([x, y, 2.5], eye))))); }
  near('ch9 chalk marks by ray and ground', worst, 0, 1e-12); near('ch9 same directions from the spot', line, 0, 1e-12); near('ch9 looks square', Math.abs(A.tallWide - 1) + Math.abs(A.topBottom - 1) + Math.abs(A.lean), 0, 1e-9);
  const Q = M.ana({ ex: 1.5, ez: -1, h: 1.3 }), e2 = [1.5, 1.3, -1], c = [[-0.5, 0], [0.5, 0], [0.5, 1], [-0.5, 1]].map(([x, y]) => { const g = hit(eye, [x, y, 2.5], [0, 0, 0], [0, 1, 0]); return seen(e2, g, [0, 0, 1], 1); });
  near('ch9 seen from elsewhere', Math.max(...c.map((q, i) => Math.hypot(q[0] - Q.corners[i][0], q[1] - Q.corners[i][1]))), 0, 1e-12); ok('ch9 and it is no longer square', Math.abs(Q.lean) > 10);
}

/* ch11 */
{ const a = seen([0, 1.6, 0], [2, 0, 9], [0, 0, 1], 1), b = seen([0, 1.6, 0], [2, 2, 9], [0, 0, 1], 1); near('ch11 horizon as ruler, on a 2 m pole', M.byHorizon(1.6, b[1] - a[1], -a[1]), 2, 1e-12); near('ch11 four-fifths of the way up', -a[1] / (b[1] - a[1]), 0.8, 1e-12); }
{ const d = 38, th = Math.atan(48 / d), other = d * Math.tan(Math.PI / 2 - th); near('ch11 stand at √(ab)', M.standAt(48, other), d, 1e-9); }

/* prose numbers and the hand-written claims next to them */
const want = { 'ch1.near': '60', 'ch1.far': '7.5', 'ch1.ratio': '8.0', 'ch1.near2': '120', 'ch1.far2': '15', 'ch1.ratio2': '8.0', 'ch1.ratioB': '4.5', 'ch2.g5': '28.7', 'ch2.g50': '2.9', 'ch2.g500': '0.29', 'ch3.left': '0.70', 'ch3.right': '1.43', 'ch4.y1': '20', 'ch4.y2': '33', 'ch4.y4': '50', 'ch4.s1': '0.67', 'ch4.s8': '0.83', 'ch4.lim': '60', 'ch4.limD': '6', 'ch4.s1far': '0.80', 'ch5.angle': '81', 'ch5.dist': '2.7', 'ch5.end': '5.1', 'ch5.mid': '0.24', 'ch6.person': '17', 'ch6.house': '8', 'ch6.r': '0.47', 'ch6.rStep': '0.78', 'ch6.selfie': '30', 'ch6.selfie5': '6', 'ch6.edge': '41', 'ch6.v50': '50', 'ch6.v200': '2', 'ch6.v24': '24', 'ch7.fNear': '20', 'ch7.fFar': '200', 'ch7.hNear': '3.6', 'ch7.hFar': '20', 'ch7.times': '5.5', 'ch7.fovNear': '84', 'ch7.fovFar': '10', 'ch8.c1': '68', 'ch8.c3': '31', 'ch8.c5': '14', 'ch8.st2': '22', 'ch8.st100': '0.4', 'ch8.stR': '50', 'ch9.len': '4.2', 'ch9.wide': '2.7', 'ch11.door': '2.0', 'ch11.stand': '38' };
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
  const SLUG = 'how-perspective-works', sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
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
