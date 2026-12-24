'use strict';
// Checks every calculation the essay and its labs rest on. Run: node arts/visual/which-shapes-tile-a-floor/tests/models.cjs
const M = require('../models.js');
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const near = (a, b, e, m) => ok(Math.abs(a - b) <= e, `${m}: ${a} vs ${b}`);
let seed = 20261224; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const PHI = M.PHI;

/* ── corners of regular polygons ── */
ok(M.SETS.length === 17, `17 sets, got ${M.SETS.length}`); ok(M.TYPES.length === 21, `21 arrangements, got ${M.TYPES.length}`);
{ // independent count: brute force over angles in floating point, up to 60 sides
  const a = k => 180 - 360 / k; let c = 0; (function go(l, s) { if (Math.abs(s - 360) < 1e-9) { c++; return; } if (s > 360 || l.length > 6) return; for (let k = l.length ? l[l.length - 1] : 3; k <= 60; k++) go(l.concat(k), s + a(k)); })([], 0); ok(c === 17, `brute force finds ${c}`); }
const by = k => M.TYPES.filter(t => M.KIND(t) === k).map(t => t.join('.'));
ok(by('alone').join(' ') === ['3.3.3.3.3.3', '3.3.3.3.6', '3.3.3.4.4', '3.3.4.3.4', '3.4.6.4', '3.6.3.6', '4.4.4.4', '3.12.12', '4.6.12', '4.8.8', '6.6.6'].join(' '), 'alone: ' + by('alone').join(' '));
ok(by('never').sort().join(' ') === ['3.7.42', '3.8.24', '3.9.18', '3.10.15', '4.5.20', '5.5.10'].sort().join(' '), 'never: ' + by('never').join(' '));
ok(by('mixed').sort().join(' ') === ['3.3.4.12', '3.4.3.12', '3.3.6.6', '3.4.4.6'].sort().join(' '), 'mixed: ' + by('mixed').join(' '));
ok(M.pentagonFits() === 0, 'a regular pentagon closes neither a full nor a half turn'); near(M.corner(5), 108, 1e-12, 'corner of a pentagon');
for (const t of M.TYPES) near(t.reduce((s, k) => s + M.corner(k), 0), 360, 1e-9, t.join('.'));
ok(M.reach([5]).length === 2 && M.reach([7]).length === 1 && M.reach([5, 3]).length === 0, 'reach');
ok(M.regular(7, 0.3).every((p, i, P) => Math.abs(M.len(M.sub(P[(i + 1) % 7], p)) - 1) < 1e-9), 'regular polygon has unit sides');

/* ── the 15 corners that are not "never" occur in whole floors: a repeating block is built for each and checked ── */
{ const R = require('./floors.cjs').run(), found = new Set(); for (const k in R) { ok(Array.isArray(R[k]), `floor ${k}: ${R[k]}`); if (Array.isArray(R[k])) R[k].forEach(t => found.add(t)); if (/^\d/.test(k)) ok(R[k].includes(k), `floor ${k} lacks its corner`); }
  by('alone').forEach(t => ok(R[t] && R[t].join() === t, `${t} covers a floor alone`)); ok([...found].sort().join() === by('alone').concat(by('mixed')).sort().join(), 'corners seen in floors: ' + [...found].sort().join(' ')); }

/* ── Figure 4: congruent tiles that satisfy the published conditions and cover the window once; Figure 9: number of corners ── */
{ const P = require('../tools/pentagons.json').rice9, [A, B, C, D, E] = P.angles; near(2 * A + C, 360, 1e-6, '2A + C'); near(D + 2 * E, 360, 1e-6, 'D + 2E'); near(A + B + C + D + E, 540, 1e-6, 'pentagon angles'); ok(P.sides.slice(1).every(x => Math.abs(x - P.sides[1]) < 1e-9), 'four equal sides');
  const want = P.angles.slice().sort((a, b) => a - b); ok(P.tiles.length === 90 && P.tiles.every(t => { const a = M.angles(t).sort((x, y) => x - y), s = t.map((p, i) => M.len(M.sub(t[(i + 1) % 5], p))).sort((x, y) => x - y); return a.every((x, i) => Math.abs(x - want[i]) < 0.05) && Math.abs(s[0] - P.sides[0]) < 1e-3 && s.slice(1).every(x => Math.abs(x - 1) < 1e-3); }), 'Figure 4 tiles are congruent');
  const c = [0, 1].map(i => P.tiles[0].reduce((s, p) => s + p[i], 0) / 5); let bad = 0; for (let k = 0; k < 2500; k++) { const p = [c[0] + (rnd() - 0.5) * 8.2, c[1] + (rnd() - 0.5) * 5.5]; if (P.tiles.filter(t => M.inside(p, t)).length !== 1) bad++; } ok(bad === 0, `Figure 4: ${bad} points of the window not covered once`);
  ok(require('../tools/spots.json').points === new Set(M.penrose(6).flatMap(t => t.slice(1)).filter(p => M.len(p) < 0.93).map(p => p.map(v => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(5)).join())).size, 'Figure 9: number of corners'); }

/* ── any quadrilateral: every random point is covered exactly once ── */
{ let concave = 0, tested = 0, bad = 0;
  while (tested < 160) {
    const P = [0, 1, 2, 3].map(() => [rnd() * 2 - 1, rnd() * 2 - 1]); if (!M.simple(P, 0.06) || Math.abs(M.area(P)) < 0.2) continue; tested++;
    const A = M.angles(P); near(A.reduce((a, b) => a + b, 0), 360, 1e-6, 'angles of a quadrilateral'); if (A.some(x => x > 180)) concave++;
    const u = M.sub(P[2], P[0]), v = M.sub(P[3], P[1]); near(Math.abs(M.cross(u, v)), 2 * Math.abs(M.area(P)), 1e-9, 'one step holds two tiles');
    const F = M.quadFloor(P, 12); for (let k = 0; k < 25; k++) { const s = rnd() - 0.5, t = rnd() - 0.5, p = M.add(M.mulS(u, s), M.mulS(v, t)); const c = F.filter(x => M.inside(p, x.P)).length; if (c !== 1) bad++; }
  }
  ok(bad === 0, `${bad} points not covered exactly once`); ok(concave > 20, `${concave} concave shapes among the quadrilaterals`); }

/* ── bent sides ── */
{ const zero = { slide: [[[.3, 0], [.7, 0]], [[.3, 0], [.7, 0]]], half: [0, 1, 2, 3].map(() => [[.25, 0]]), quarter: [[[.3, 0], [.7, 0]], [[.3, 0], [.7, 0]]] };
  for (const rule of ['slide', 'half', 'quarter']) {
    near(M.area(M.bend(rule, zero[rule])), 1, 1e-12, rule + ' straight'); let kept = 0, bad = 0, crossed = 0;
    for (let k = 0; k < 400; k++) {
      const pts = zero[rule].map(s => s.map(([t]) => [Math.min(rule === 'half' ? 0.48 : 0.95, Math.max(0.05, t + (rnd() - 0.5) * 0.4)), (rnd() - 0.5) * 0.9])), P = M.bend(rule, pts); near(M.area(P), 1, 1e-9, rule + ' area');
      if (!M.simple(P, 0.01)) { crossed++; continue; } kept++; const F = []; for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) F.push(M.bendCopy(rule, P, i, j));
      for (let q = 0; q < 12; q++) { const p = [rnd() * 2 - 0.5, rnd() * 2 - 0.5]; if (F.filter(Q => M.inside(p, Q)).length !== 1) bad++; }
    }
    ok(kept > 100 && crossed > 10, `${rule}: ${kept} kept, ${crossed} crossed`); ok(bad === 0, `${rule}: ${bad} points not covered once`); ok(M.simple(M.bend(rule, M.START[rule]), 0.01), rule + ' start'); }
  ok(M.simple(M.bend('slide', M.FISH), 0.01), 'the fish does not cross itself'); }

/* ── wallpaper groups: closure, and a classifier that never looks at the name ── */
const same = (a, b) => a.every((x, i) => { const d = x - b[i]; return i < 4 ? Math.abs(d) < 1e-9 : Math.abs(d - Math.round(d)) < 1e-9; });
const comp = (p, q) => [p[0] * q[0] + p[1] * q[2], p[0] * q[1] + p[1] * q[3], p[2] * q[0] + p[3] * q[2], p[2] * q[1] + p[3] * q[3], p[0] * q[4] + p[1] * q[5] + p[4], p[2] * q[4] + p[3] * q[5] + p[5]];
function classify(cell, ops) { // the usual decision tree, working in x and y only
  const isos = []; const inv = q => M.toUV(cell, q);
  for (const o of ops) for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const f = q => M.toXY(cell, M.add(M.apply(o, inv(q)), [i, j])); const z = f([0, 0]), e = M.sub(f([1, 0]), z), g = M.sub(f([0, 1]), z); if (Math.abs(M.len(e) - 1) > 1e-9 || Math.abs(M.len(g) - 1) > 1e-9 || Math.abs(M.dot(e, g)) > 1e-9) return 'not rigid'; isos.push({ f, z, e, det: M.cross(e, g) }); }
  let order = 1; const centres = [], mir = [], gl = [];
  for (const t of isos) {
    if (t.det > 0) { const ang = Math.atan2(t.e[1], t.e[0]); if (Math.abs(ang) < 1e-9) continue; const k = Math.round(2 * Math.PI / Math.abs(ang)); if (Math.abs(2 * Math.PI / Math.abs(ang) - k) > 1e-6) continue; order = Math.max(order, k); const c = Math.cos(ang), s = Math.sin(ang), D = (1 - c) * (1 - c) + s * s; centres.push({ k, p: [((1 - c) * t.z[0] - s * t.z[1]) / D, (s * t.z[0] + (1 - c) * t.z[1]) / D] }); }
    else { const h = Math.atan2(t.e[1], t.e[0]) / 2, d = [Math.cos(h), Math.sin(h)], along = M.dot(t.z, d), ax = { d, p: M.mulS(t.z, 0.5) }; (Math.abs(along) < 1e-9 ? mir : gl).push(ax); }
  }
  const on = (p, a) => Math.abs(M.cross(M.sub(p, a.p), a.d)) < 1e-6, lines = l => l.length > 0, freeGlide = gl.some(g => !mir.some(m => Math.abs(M.cross(m.d, g.d)) < 1e-6 && on(g.p, m))), dirs = new Set(mir.map(m => ((Math.atan2(m.d[1], m.d[0]) * 180 / Math.PI + 360.0001) % 180).toFixed(1))).size;
  if (order === 6) return lines(mir) ? 'p6m' : 'p6';
  if (order === 4) return !lines(mir) ? 'p4' : centres.filter(c => c.k === 4).every(c => mir.some(m => on(c.p, m))) ? 'p4m' : 'p4g';
  if (order === 3) return !lines(mir) ? 'p3' : centres.filter(c => c.k === 3).every(c => mir.some(m => on(c.p, m))) ? 'p3m1' : 'p31m';
  if (order === 2) return !lines(mir) ? (lines(gl) ? 'pgg' : 'p2') : dirs === 1 ? 'pmg' : centres.every(c => mir.some(m => on(c.p, m))) ? 'pmm' : 'cmm';
  return lines(mir) ? (freeGlide ? 'cm' : 'pm') : lines(gl) ? 'pg' : 'p1';
}
ok(M.NAMES.length === 17 && new Set(M.NAMES).size === 17, '17 names');
const size = { p1: 1, p2: 2, pm: 2, pg: 2, cm: 4, pmm: 4, pmg: 4, pgg: 4, cmm: 8, p4: 4, p4m: 8, p4g: 8, p3: 3, p3m1: 6, p31m: 6, p6: 6, p6m: 12 }, seen = new Set();
for (const g of M.NAMES) {
  const G = M.GROUPS[g]; ok(G.length === size[g], `${g}: ${G.length} operations`); ok(G.every((a, i) => G.every((b, j) => i === j || !same(a, b))), g + ': repeated operation'); ok(G.every(a => G.every(b => G.some(c => same(comp(a, b), c)))), g + ': not closed');
  const c = classify(M.cellOf(g), G); ok(c === g, `${g} classified as ${c}`); seen.add(c);
  const m = M.marks(g), top = Math.max(1, ...m.centres.map(x => x.k ? x.n : 1)); ok(top === Number((g.match(/[2346]/) || [/^(pmm|pmg|pgg|cmm)$/.test(g) ? 2 : 1])[0]), `${g}: turning order ${top}`); ok((m.mirrors.length > 0) === /m|p4g/.test(g), g + ': mirrors'); ok((m.glides.length > 0) === /^(pg|cm|pmg|pgg|cmm|p4m|p4g|p3m1|p31m|p6m)$/.test(g), `${g}: glides ${m.glides.length}`);
}
ok(seen.size === 17, 'all 17 told apart');
{ const turns = {}; M.NAMES.forEach(g => { const k = Math.max(1, ...M.marks(g).centres.map(x => x.n)); turns[k] = (turns[k] || 0) + 1; }); ok(JSON.stringify(turns) === '{"1":4,"2":5,"3":3,"4":3,"6":2}', '4 + 5 + 3 + 3 + 2: ' + JSON.stringify(turns)); }

/* ── which turns can repeat ── */
{ const allowed = []; for (let k = 1; k <= 60; k++) { const tr = 2 * Math.cos(2 * Math.PI / k); if (Math.abs(tr - Math.round(tr)) < 1e-9) allowed.push(k); } ok(allowed.join() === '1,2,3,4,6', 'turns with a whole-number trace: ' + allowed);
  near(1 - 2 * Math.cos(72 * Math.PI / 180), 0.382, 0.001, 'five-fold centres come closer: 0.382 of the distance'); }

/* ── Penrose ── */
for (let k = 0; k <= 7; k++) { const T = M.penrose(k), t = T.filter(x => x[0] === 0).length; const [a, b] = M.penroseCount(k); ok(t === a && T.length - t === b, `Penrose round ${k}: ${t}, ${T.length - t}`); let s = 0; T.forEach(x => { s += Math.abs(M.area(x.slice(1))); }); near(s, 5 * Math.sin(Math.PI / 5), 1e-9, 'Penrose area kept'); }
{ const [a, b] = M.penroseCount(7); ok(a === 2330 && b === 3770, `round 7: ${a}, ${b}`); near(b / a, PHI, 1e-5, 'ratio near φ');
  const T = M.penrose(5), L = Math.pow(PHI, -5); ok(T.every(x => { const [k, p, q, r] = x, e = [M.len(M.sub(p, q)), M.len(M.sub(p, r)), M.len(M.sub(q, r))].map(v => v / L); return Math.abs(e[0] - 1) < 1e-9 && Math.abs(e[1] - 1) < 1e-9 && Math.abs(e[2] - (k ? PHI : 1 / PHI)) < 1e-9; }), 'halves have the right sides');
  const F = M.penrose(4); let bad = 0; for (let i = 0; i < 1500; i++) { const r = Math.sqrt(rnd()) * 0.9, w = rnd() * 2 * Math.PI, p = [r * Math.cos(w), r * Math.sin(w)]; if (F.filter(x => M.inside(p, x.slice(1))).length !== 1) bad++; } ok(bad === 0, `Penrose: ${bad} points not covered once`); }

/* ── the hat ── */
{ // one kite of the grid has sides 1, 1, √3, √3 and area √3
  near(Math.abs(M.area(M.HAT.map(p => M.hx(...p)))), 8 * Math.sqrt(3), 1e-9, 'the hat is eight kites');
  const el = M.HAT14.map((p, i) => M.len(M.hx(...M.sub(M.HAT14[(i + 1) % 14], p)))); ok(el.filter(x => Math.abs(x - 1) < 1e-9).length === 8 && el.filter(x => Math.abs(x - Math.sqrt(3)) < 1e-9).length === 6, 'eight sides of 1 and six of √3: ' + el.map(x => x.toFixed(2)));
  for (const [k, want] of [[0, 4], [1, 25], [2, 169], [3, 1156]]) {
    const L = M.hats(k), c = M.hatCount(k); ok(L.length === c.all, `hats after ${k}: ${L.length} / ${c.all}`); ok(L.filter(x => x.m).length === c.mirror, `mirror hats after ${k}: ${L.filter(x => x.m).length} / ${c.mirror}`); ok(L.err < 1e-6, `grid error ${L.err}`); if (k < 3) ok(L.length === want, `count ${L.length} for ${k}`);
    // exact overlap test: every hat is cut into 48 triangles of the common refinement; no triangle may be used twice
    const cell = new Set(); let dup = 0; L.forEach(x => kites(x).forEach(s => { if (cell.has(s)) dup++; cell.add(s); })); ok(dup === 0, `round ${k}: ${dup} overlaps`);
  }
  // growth: φ⁴ per round, and mirror images 1 in 1 + φ⁴
  const a = M.hatCount(12), b = M.hatCount(13); near(b.all / a.all, PHI ** 4, 1e-6, 'growth φ⁴'); near(b.all / b.mirror - 1, PHI ** 4, 1e-6, 'unreflected to reflected');
  // the other rule in the paper: a pair (mirror image + neighbour) gives a pair and 5 hats, a hat gives a pair and 6 hats
  let p = 1, h = 0; for (let i = 0; i < 25; i++) [p, h] = [p + h, 5 * p + 6 * h]; near((p + h) / p, PHI ** 4, 1e-9, 'H7/H8 rule gives the same share'); near(1 / (1 + PHI ** 4), 0.1273, 0.0001, '12.7%');
  // the lab searches only the largest patch
  for (const k of [3]) { const L = M.hats(k), s = M.shifts(L), all = new Set(); L.forEach(x => kites(x).forEach(c => all.add(c))); let out = 0, hole = 0; s.win.forEach(w => { if (!kites(w).every(c => all.has(c))) hole++; }); s.list.forEach(x => s.win.forEach(w => { if (!kites({ o: w.o, t: M.add(w.t, x.s) }).every(c => all.has(c))) out++; })); ok(out === 0 && hole === 0, `round ${k}: ${out} shifted hats reach past the edge of the patch`); console.log(`round ${k}: window ${s.all}, shifts ${s.list.length}, best ${s.list[0].n}, next ${s.list[1].n}`); ok(s.list.every(x => x.n < s.all), 'no shift matches everything'); }
  const L = M.hats(3), s = M.shifts(L); ok(s.list.length > 12, `${s.list.length} shifts`); ok(s.list.every(x => x.n < s.all), 'no shift matches all'); console.log(`hats ${L.length}, mirror ${L.filter(x => x.m).length}; window ${s.all}, shifts ${s.list.length}, best ${s.list[0].n}`);
  const F = M.hatFamily(M.hats(2)); ok(F.bad === 0, `family: ${F.bad} corners disagree`); ok(F.left === 0, `${F.left} hats not reached`);
  for (const [a1, b1] of [[1, Math.sqrt(3)], [Math.sqrt(3), 1], [1, 1], [1.4, 0.6], [0.5, 1.6]]) { const P = F.polys.map(q => q.map(r => M.famXY(r, a1, b1))), A = P.map(q => Math.abs(M.area(q))); ok(A.every(x => Math.abs(x - A[0]) < 1e-9), 'all family tiles have one area'); let bad = 0, c = P[0][0]; const box = 8; for (let i = 0; i < 300; i++) { const p0 = M.add(P[Math.floor(P.length / 2)][0], [(rnd() - 0.5) * box, (rnd() - 0.5) * box]); if (P.filter(q => M.inside(p0, q)).length > 1) bad++; } ok(bad === 0, `Tile(${a1.toFixed(2)}, ${b1.toFixed(2)}): ${bad} overlaps`); }
}
/* the triangles of the kite grid inside one hat: centroids of a fine triangle grid tested once on the upright hat, then moved by whole numbers */
function kites(x) {
  if (!kites.base) { // six points per triangle of the grid, none on a mirror line of the grid: each stands for one of the six right triangles a kite is made of
    const P = M.HAT.map(p => M.hx(...p)), out = [], six = [[2, 3], [3, 2], [2, 5], [5, 2], [3, 5], [5, 3]]; for (let i = -6; i < 9; i++) for (let j = -6; j < 9; j++) for (const [u, v] of six.concat(six.map(([a, b]) => [10 - a, 10 - b]))) { const c = [(10 * i + u) / 10, (10 * j + v) / 10]; if (M.inside(M.hx(...c), P)) out.push([10 * i + u, 10 * j + v]); } kites.base = out; ok(out.length === 192, `${out.length} sample points in a hat`); }
  return kites.base.map(([p, q]) => (x.o[0] * p + x.o[1] * q + 10 * x.t[0]) + ',' + (x.o[2] * p + x.o[3] * q + 10 * x.t[1]));
}

if (fails.length) console.error(fails.slice(0, 40).map(f => 'FAIL ' + f).join('\n'));
console.log(`${n - fails.length}/${n} model checks passed`);
process.exit(fails.length ? 1 : 0);
