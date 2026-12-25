'use strict';
// Model and drawing tests for "Knitting vs Weaving". Usage: node arts/craft/how-knitting-and-weaving-work/tests/models.cjs
// The crossing tests do not ask the drawing code which thread is on top: they find where the drawn yarns meet, look at what was painted last there, and compare with rules written down here.
const path = require('path'), fs = require('fs'), DIR = path.join(__dirname, '..'), M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
let n = 0; const fails = [], ok = (c, m) => { n++; if (!c) fails.push(m); }, near = (a, b, t, m) => ok(Math.abs(a - b) <= t, `${m}: ${a} against ${b} ± ${t}`);

/* ── reading a picture back ── paint = [{ id or null for a dark edge, w, pts }] in the order in which it is painted */
const fromStrokes = S => S.flatMap(s => [{ id: null, own: s.id, w: s.w + 2 * s.gap, pts: s.edge }, { id: s.id, own: s.id, w: s.w, pts: s.pts }]);
function fromSvg(file, pic) {
  const html = fs.readFileSync(path.join(DIR, 'figures', file), 'utf8'), g = html.match(new RegExp(`<g data-pic="${pic}">(.*?)</g>`))[1], out = [];
  for (const m of g.matchAll(/<polyline points="([^"]+)"[^>]*stroke-width="([\d.]+)"([^>]*)>/g)) { const y = m[3].match(/data-y="(\w+)"/); out.push({ id: y ? y[1] : null, w: Number(m[2]), pts: m[1].split(' ').map(p => p.split(',').map(Number)) }); }
  for (let i = 0; i < out.length; i += 2) out[i].own = out[i + 1].id;
  return out;
}
const distance = ([x, y], P) => { let best = Infinity; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, d] = P[i], L = (c - a) ** 2 + (d - b) ** 2, t = L ? Math.max(0, Math.min(1, ((x - a) * (c - a) + (y - b) * (d - b)) / L)) : 0; best = Math.min(best, Math.hypot(x - a - t * (c - a), y - b - t * (d - b))); } return best; };
const onTop = (paint, p) => { let top = null; for (const s of paint) if (distance(p, s.pts) <= s.w / 2 - 0.05) top = s; return top && top.id; };
const whole = (paint, id) => { const all = paint.filter(s => s.id === id); return all.reduce((a, b) => (b.pts.length > a.pts.length ? b : a)); };
function meets(P, Q) { /* crossings of two centre lines, in order along P */
  const out = [];
  for (let i = 1; i < P.length; i++) for (let j = 1; j < Q.length; j++) {
    const [a, b] = P[i - 1], [c, d] = P[i], [e, f] = Q[j - 1], [g, h] = Q[j], D = (c - a) * (h - f) - (d - b) * (g - e); if (Math.abs(D) < 1e-12) continue;
    const s = ((e - a) * (h - f) - (f - b) * (g - e)) / D, k = ((e - a) * (d - b) - (f - b) * (c - a)) / D; if (s >= 0 && s < 1 && k >= 0 && k < 1) out.push({ s: i + s, p: [a + s * (c - a), b + s * (d - b)] });
  }
  return out.sort((x, y) => x.s - y.s);
}
/* what the reader sees along each row of loops: O = this row is on top of the row above it, U = under */
const along = (paint, rows) => Array.from({ length: rows - 1 }, (_, r) => meets(whole(paint, 'y' + r).pts, whole(paint, 'y' + (r + 1)).pts).map(x => (onTop(paint, x.p) === 'y' + r ? 'O' : onTop(paint, x.p) === 'y' + (r + 1) ? 'U' : '?')).join(''));
/* Singal et al. 2024, fig. 1a: in a knit stitch the old loop's legs lie over the new yarn's feet and its head lies under the new loop's legs; a purl stitch is the same seen from behind */
const KNIT = 'OUUO', PURL = 'UOOU', want = row => [...row].map(k => (k === 'K' ? KNIT : PURL)).join('');
const same = (got, exp, m) => ok(JSON.stringify(got) === JSON.stringify(exp), `${m}: ${got.join(' ')} against ${exp.join(' ')}`);

same(along(fromSvg('dg-two.html', 'knit'), 4), Array(3).fill(want('KKKKK')), 'figure 1, jersey');
same(along(fromSvg('dg-faces.html', 'knit'), 3), Array(2).fill(want('KKKKK')), 'figure 4, knit face');
same(along(fromSvg('dg-faces.html', 'purl'), 3), Array(2).fill(want('PPPPP')), 'figure 4, purl face');
same(along(fromSvg('dg-rib.html', 'rib'), 3), Array(2).fill(want('KPKPK')), 'figure 5, rib');

/* weaves against patterns typed out by hand, bottom row first; # = the upright warp is on top */
const HAND = { plain: ['#.#.#.#.#.', '.#.#.#.#.#', '#.#.#.#.#.', '.#.#.#.#.#', '#.#.#.#.#.'], twill: ['###.###.##', '.###.###.#', '#.###.###.', '##.###.###', '###.###.##'], satin: ['####.####.', '#.####.###', '###.####.#', '.####.####', '##.####.##'] };
function woven(paint, rows, cols, m) {
  const seen = [];
  for (let r = 0; r < rows; r++) { let s = ''; for (let c = 0; c < cols; c++) { const W = paint.find(p => p.id === 'w' + c), F = paint.find(p => p.id === 'f' + r), p = [W.pts[0][0], F.pts[0][1]], top = onTop(paint, p); s += top === 'w' + c ? '#' : top === 'f' + r ? '.' : '?'; } seen.push(s); }
  return seen;
}
for (const k of Object.keys(HAND)) same(woven(fromSvg('dg-weaves.html', k), 5, 10), HAND[k], 'figure 3, ' + k);
same(woven(fromSvg('dg-two.html', 'denim'), 5, 9), HAND.twill.map(s => s.slice(0, 9)), 'figure 1, denim');

/* figure 2: the weft must lie between the reed and the finished cloth, and the reed beyond both frames; figure 5: seen from above, a knit column's middle is furthest forward (down the page) and a purl column's furthest back */
{
  const h = fs.readFileSync(path.join(DIR, 'figures', 'dg-loom.html'), 'utf8'), weft = Number(h.match(/<ellipse cx="([\d.]+)"/)[1]), reed = Number(h.match(/<line x1="([\d.]+)" y1="66"/)[1]), cloth = Math.min(...[...h.matchAll(/<circle cx="([\d.]+)" cy="[\d.]+" r="3.6"/g)].map(m => Number(m[1])));
  ok(166 < reed && reed < weft && weft < cloth, `loom from the side: frame 166, reed ${reed}, weft ${weft}, cloth ${cloth}`);
  const waves = [...fs.readFileSync(path.join(DIR, 'figures', 'dg-rib.html'), 'utf8').split('</g>').pop().matchAll(/<polyline points="([^"]+)"/g)].map(m => m[1].split(' ').map(p => Number(p.split(',')[1])));
  ok(waves.length === 2, 'two edges of rib'); for (const Y of waves) for (let c = 0; c < 5; c++) { const mid = Y[c * 40 + 20], side = [Y[c * 40], Y[c * 40 + 40]]; ok(side.every(v => (c % 2 ? mid < v : mid > v)), `rib from above, column ${c}`); }
}
/* the labs draw from the same lists: every setting of the weave lab */
for (let o = 1; o <= 5; o++) for (let u = 1; u <= 4; u++) for (let s = 0; s <= 5; s++) {
  const N = o + u, exp = Array.from({ length: 8 }, (_, r) => Array.from({ length: 10 }, (_, c) => ((((c - r * s) % N) + N) % N < o ? '#' : '.')).join(''));
  same(woven(fromStrokes(M.weavePicture(M.weave(o, u, s, 8, 10), 0, 0, 30, 23.4, 1.8)), 8, 10), exp, `weave ${o}/${u} step ${s}`);
}
/* every setting of the loop lab, both directions, with the yarn width used there */
for (const d of ['x', 'y']) for (let N = 0; N <= 10; N += 0.5) { const g = M.loopUnder(d, N / M.STRIP), k = 160, w = 0.036 * k; near(g.length, 1, 1e-9, 'length of yarn in a loop'); ok(g.a > 0.01, `the loop still hooks, ${d} ${N}`); same(along(fromStrokes(M.knitPicture({ g, rows: 3, cols: 4, sign: () => 1, x0: 0, y0: 0, H: 300, k, w, gap: 1.6 })), 3), Array(2).fill(want('KKKK')), `loop lab ${d} ${N} N`); }
/* garter and seed use the same routine */
const G = { W: 1, p: 0.84, h: 0.70, a: 0.20 }, pic = sign => fromStrokes(M.knitPicture({ g: G, rows: 4, cols: 4, sign, x0: 0, y0: 0, H: 300, k: 68, w: 9.5 }));
same(along(pic(r => (r % 2 ? 1 : -1)), 4), [want('KKKK'), want('PPPP'), want('KKKK')], 'garter'); same(along(pic((r, c) => ((r + c) % 2 ? 1 : -1)), 4), [want('KPKP'), want('PKPK'), want('KPKP')], 'seed');
/* a page turned over: left and right change places, over becomes under */
const back = L => L.map(s => [...s].reverse().map(c => (c === 'O' ? 'U' : 'O')).join('')); same(back(along(pic(() => 1), 4)), along(pic(() => -1), 4), 'the back of knit is purl');
/* the test itself must be able to fail: paint the rows with no crossings redrawn and it has to complain */
const bare = fromStrokes(M.knitPicture({ g: G, rows: 4, cols: 4, sign: () => 1, x0: 0, y0: 0, H: 300, k: 68, w: 9.5 }).slice(0, 4)); ok(along(bare, 4)[0] !== want('KKKK'), 'a picture without crossings must fail');

/* ── weaves ── */
/* does the cloth hold? checked again by trying every group of threads: none may lie wholly above the rest */
const bruteHolds = m => { const R = m.length, C = m[0].length, N = R + C; for (let s = 1; s < 2 ** N - 1; s++) { let free = true; for (let r = 0; free && r < R; r++) for (let c = 0; free && c < C; c++) { const w = s >> c & 1, f = s >> (C + r) & 1; if (w !== f && (m[r][c] ? !w : !f)) free = false; } if (free) return false; } return true; };
for (let o = 1; o <= 5; o++) for (let u = 1; u <= 3 && o + u <= 6; u++) for (let s = 0; s < o + u; s++) ok(bruteHolds(M.weave(o, u, s, o + u, o + u)) === M.weaveInfo(o, u, s).ok, `holds together ${o}/${u} step ${s}`);
for (const [a, kind, float, sh] of [[[1, 1, 1], 'plain', 1, 2], [[2, 2, 1], 'twill', 2, 4], [[3, 1, 1], 'twill', 3, 4], [[4, 1, 2], 'satin', 4, 5], [[4, 1, 3], 'satin', 4, 5], [[3, 1, 0], 'loose', Infinity, 2], [[3, 1, 2], 'loose', Infinity, 3]]) { const i = M.weaveInfo(...a); ok(i.kind === kind && i.float === float && i.shafts === sh, `${a}: ${i.kind} ${i.float} ${i.shafts}`); }
ok(![1, 2, 3].some(o => [0, 1, 2, 3].some(s => o < 4 && M.weaveInfo(o, 4 - o, s).kind === 'satin')), 'no satin on four threads'); ok(!M.gcd(6, 0) || [0, 1, 2, 3, 4, 5].every(s => M.weaveInfo(5, 1, s).kind !== 'satin'), 'no satin on six');

/* ── pulling on the bias ── checked by laying out one thread cell with coordinates */
for (const q of [0, 10, 30, 45]) for (const a of [90, 70, 40]) { const m = M.biasMap(q, a), Q = q * Math.PI / 180, p = m(1, 0), o = M.bias(q, a); near(p[0], 0, 1e-12, 'the pull stays upright'); near(p[1], o.long, 1e-12, 'length'); const w = m(Math.cos(Q), -Math.sin(Q)), f = m(Math.sin(Q), Math.cos(Q)); near(Math.hypot(...w), 1, 1e-12, 'warp keeps its length'); near(Math.hypot(...f), 1, 1e-12, 'weft keeps its length'); near(Math.acos(w[0] * f[0] + w[1] * f[1]) * 180 / Math.PI, a, 1e-6, 'angle between them'); }
near(M.bias(45, 0).long, Math.SQRT2, 1e-12, 'limit on the diagonal'); near(M.bias(0, 40).long, 1, 1e-12, 'along the warp nothing is gained'); near(M.bias(45, 55).wide, Math.sqrt(1 - Math.cos(55 * Math.PI / 180)), 1e-12, 'width on the diagonal');

/* ── the measured law ── stiffness at the start must come out as the authors' separately printed Young's moduli and Poisson ratios (table 12) */
for (const [k, Yx, Yy, nyx, nxy] of [['stockinette', 0.122, 0.545, 0.420, 0.412], ['garter', 0.051, 0.028, 0.561, 0.177], ['rib', 0.003, 0.046, 0.205, 0.289], ['seed', 0.035, 0.041, 0.435, 0.165]]) {
  const e = 1e-5, x = M.pulled(k, 'x', e), y = M.pulled(k, 'y', e); near(x.stress / e, Yx, 0.0012, k + ' stiffness along the rows'); near(y.stress / e, Yy, 0.0012, k + ' stiffness along the columns');
}
for (const k of Object.keys(M.COTTON)) for (const d of ['x', 'y']) { let last = -1; for (let s = 0; s <= M.TESTED + 1e-9; s += 0.01) { const e = M.stretch(k, d, s); ok(e.e > last && e.side <= 0, `${k} ${d} grows with force`); last = e.e; if (s) near(M.pulled(k, d, e.e).stress, s, 1e-9, 'solver'); } }
ok(['garter', 'seed', 'stockinette'].every(k => M.stretch('rib', 'x', 0.1).e > M.stretch(k, 'x', 0.1).e), 'rib gives most along the rows'); near(M.harder('stockinette', 'x', 0), 1, 1e-6, 'stiffening starts at one'); ok(M.harder('stockinette', 'x', 0.2) > 5, 'stiffens');

/* ── ladders ── the same thing worked out from the picture: a loop stays only while the yarn that crosses its head is there */
const ids = f => f.free.map(x => `${x.r},${x.x}`).sort().join(' ');
ok(ids(M.run(7, 5, { r: 3, c0: 2, c1: 2 }, 3)) === '0,2 1,2 2,2', 'one loop missing: only the loops below fall'); ok(ids(M.run(7, 5, { r: 3, c0: 2, c1: 3 }, 1)) === '2,2 2,3 4,2.5', 'two loops missing: the arc above falls too'); ok(M.run(7, 5, { r: 3, c0: 2, c1: 2 }, 0).free.length === 0, 'nothing has fallen yet');

/* the damaged pictures, read back column by column (rows bottom to top, columns 2 and 3 hold the damage). OO: a straight rung lies behind both legs, so the loop can slip off it; -: nothing crosses there any more */
const LADDER = {
  '2 0': ['OUUO OUUO', 'OUUO OUUO', 'OO OUUO', '- OUUO', 'OUUO OUUO', 'OUUO OUUO'], '2 1': ['OUUO OUUO', 'OO OUUO', '- OUUO', '- OUUO', 'OUUO OUUO', 'OUUO OUUO'], '2 2': ['OO OUUO', '- OUUO', '- OUUO', '- OUUO', 'OUUO OUUO', 'OUUO OUUO'], '2 3': ['- OUUO', '- OUUO', '- OUUO', '- OUUO', 'OUUO OUUO', 'OUUO OUUO'],
  '3 0': ['OUUO OUUO', 'OUUO OUUO', 'O O', '- -', 'OUUO OUUO', 'OUUO OUUO'], '3 1': ['OUUO OUUO', 'OO OO', '- -', '- -', 'OUU UUO', 'OUUO OUUO'], '3 2': ['OO OO', '- -', '- -', '- -', 'OU UO', 'OUU UUO'], '3 3': ['- -', '- -', '- -', '- -', 'OU UO', 'OU UO'],
};
for (const [key, exp] of Object.entries(LADDER)) {
  const [c1, step] = key.split(' ').map(Number), cut = { r: 3, c0: 2, c1 }, S = M.knitPicture({ g: G, rows: 7, cols: 5, sign: () => 1, x0: 0, y0: 0, H: 500, k: 60, w: 8.4, gap: 1.8, ...M.damage(cut, M.run(7, 5, cut, step).free) }), base = S.filter(s => s.edge === s.pts), paint = fromStrokes(S);
  const col = (r, c) => base.filter(s => s.id === 'y' + r).flatMap(A => base.filter(s => s.id === 'y' + (r + 1)).flatMap(B => meets(A.pts, B.pts))).filter(x => Math.floor(x.p[0] / 60) === c).sort((a, b) => a.p[0] - b.p[0]).map(x => (onTop(paint, x.p) === 'y' + r ? 'O' : 'U')).join('') || '-';
  same([0, 1, 2, 3, 4, 5].map(r => col(r, 2) + ' ' + col(r, 3)), exp, 'ladder, ' + key); for (const c of [0, 1, 4]) ok([0, 1, 2, 3, 4, 5].every(r => col(r, c) === KNIT), `ladder ${key}: column ${c} is untouched`);
}

/* ── cards ── */
ok(M.BOAT.length === 8 && M.BOAT.every(r => r.length === 8), 'eight cards of eight'); ok(M.holds(M.BOAT), 'the motif holds together'); const big = M.tile(M.BOAT, 16, 16); ok(big.every((r, i) => r.every((v, j) => v === M.BOAT[i % 8][j % 8])), 'cloth repeats the cards'); same(woven(fromStrokes(M.weavePicture(big, 0, 0, 12, 9.6, 0.7)), 16, 16), big.map(r => r.map(v => (v ? '#' : '.')).join('')), 'cloth is the cards');

ok(Object.values(B).every(v => typeof v === 'string' && !/NaN|undefined/.test(v)), 'prose numbers');
console.log(fails.length ? fails.map(f => 'FAIL ' + f).join('\n') : `${n}/${n} model checks passed`); process.exitCode = fails.length ? 1 : 0;
