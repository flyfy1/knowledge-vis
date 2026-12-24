'use strict';
/* Added in review. Shows that 15 of the 21 corners really occur in whole floors, by building for each a finite block that repeats:
   polygons whose copies under two shifts cover the plane once, edge to edge, with every corner listed.
   Two hand-made families (strips, and a dodecagon cut into a hexagon, squares and triangles) give the four "mixed" corners;
   the eleven others are grown corner by corner from one type and the two shifts are then looked for in the patch. */
const M = require('../models.js');
const TAU = 2 * Math.PI, S3 = Math.sqrt(3), EPS = 1e-7;
const poly = (n, p, t) => M.regular(n, t).map(q => M.add(q, p)); // unit sides, corner at p, first side along t
const mid = P => M.mulS(P.reduce((a, p) => M.add(a, p), [0, 0]), 1 / P.length);
const areaOf = n => n / (4 * Math.tan(Math.PI / n));
const key = p => p.map(v => (Math.abs(v) < 5e-6 ? 0 : v).toFixed(5)).join();

/* Checks one block. Returns the sorted list of corner types, or a string that says what is wrong. */
function census(block, u, v) {
  const D = M.cross(u, v), total = block.reduce((s, P) => s + areaOf(P.length), 0);
  if (Math.abs(total - Math.abs(D)) > 1e-6) return `area ${total} against ${Math.abs(D)}`;
  const all = []; for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) { const t = M.add(M.mulS(u, i), M.mulS(v, j)); block.forEach(P => all.push(P.map(p => M.add(p, t)))); }
  for (let i = 0; i < 17; i++) for (let j = 0; j < 17; j++) { const p = M.add(M.mulS(u, (i + 0.3137) / 17), M.mulS(v, (j + 0.7291) / 17)); if (all.filter(P => M.inside(p, P)).length !== 1) return 'a point is not covered once'; }
  const types = new Set();
  for (const P of block) for (const p of P) { // every corner of the block, with all polygons that have a corner there
    const at = []; for (const Q of all) { const k = Q.findIndex(q => M.len(M.sub(q, p)) < EPS); if (k >= 0) { const d = M.sub(Q[(k + 1) % Q.length], Q[k]); at.push([((Math.atan2(d[1], d[0]) % TAU) + TAU + 1e-6) % TAU, Q.length]); } }
    if (Math.abs(at.reduce((s, x) => s + M.corner(x[1]), 0) - 360) > 1e-6) return 'a corner meets a side';
    types.add(M.canon(at.sort((a, b) => a[0] - b[0]).map(x => x[1])).join('.'));
  }
  return [...types].sort();
}

/* grow a patch in which every corner within r of the start has this one type */
function grow(type, r) {
  const words = []; for (const w of [type, type.slice().reverse()]) for (let i = 0; i < w.length; i++) { const x = w.slice(i).concat(w.slice(0, i)); if (!words.some(y => y.join() === x.join())) words.push(x); }
  const tiles = []; let work = 0;
  const around = p => tiles.filter(T => T.some(q => M.len(M.sub(q, p)) < EPS)).map(T => { const k = T.findIndex(q => M.len(M.sub(q, p)) < EPS), d = M.sub(T[(k + 1) % T.length], T[k]); return [Math.atan2(d[1], d[0]), T.length]; });
  const same = (a, b) => { const d = Math.abs(a - b) % TAU; return Math.min(d, TAU - d) < 1e-5; };
  const hits = (P, Q) => { const a = mid(P), b = mid(Q), d = M.len(M.sub(a, b)), R = n => 0.5 / Math.tan(Math.PI / n); if (d < R(P.length) + R(Q.length) - 1e-6) return true; for (const [X, Y] of [[P, Q], [Q, P]]) for (let i = 0; i < X.length; i++) { const e = M.sub(X[(i + 1) % X.length], X[i]); if (Y.every(y => M.cross(e, M.sub(y, X[i])) < 1e-6)) return false; } return true; };
  function rec() {
    if (++work > 40000) return false; let best = null; const seen = new Set();
    for (const T of tiles) for (const p of T) { const d = M.len(p); if (d > r || (best && d >= best.d - 1e-9) || seen.has(key(p))) continue; seen.add(key(p)); const a = around(p); if (a.reduce((s, x) => s + M.corner(x[1]), 0) < 360 - 1e-6) best = { d, p, a }; }
    if (!best) return true;
    for (const w of words) { // lay the whole ring w round p so that the polygons already there fit into it
      let t = best.a[0][0]; const ring = w.map(n => { const x = [t, n]; t += M.corner(n) * Math.PI / 180; return x; }); if (!best.a.every(x => ring.some(y => y[1] === x[1] && same(y[0], x[0])))) continue;
      const add = ring.filter(y => !best.a.some(x => same(y[0], x[0]))).map(y => poly(y[1], best.p, y[0])); if (add.some(P => tiles.some(Q => hits(P, Q)))) continue;
      tiles.push(...add); if (rec()) return true; tiles.length -= add.length;
    }
    return false;
  }
  tiles.push(poly(type[0], [0, 0], 0)); return rec() ? tiles : null;
}
/* two shifts that carry the patch to itself, and one tile of every kind they leave */
function fold(tiles) {
  const c = tiles.map(mid), big = tiles.map((T, i) => i).sort((a, b) => tiles[b].length - tiles[a].length || M.len(c[a]) - M.len(c[b]))[0], look = new Map(tiles.map((T, i) => [T.length + '|' + key(c[i]), T]));
  const isSame = (A, B, t) => A.every(p => B.some(q => M.len(M.sub(M.add(p, t), q)) < 1e-5));
  const moves = tiles.map((T, i) => M.sub(c[i], c[big])).filter((t, i) => i !== big && tiles[i].length === tiles[big].length && isSame(tiles[big], tiles[i], t)).filter(t => tiles.every((T, i) => { const to = M.add(c[i], t); if (M.len(to) > 3.2 || M.len(c[i]) > 3.2) return true; const Q = look.get(T.length + '|' + key(to)); return Q && isSame(T, Q, t); })).sort((a, b) => M.len(a) - M.len(b));
  const u = moves[0], v = moves.find(t => Math.abs(M.cross(u, t)) > 1e-3); if (!v) return null; const D = M.cross(u, v), kinds = new Map();
  tiles.map((T, i) => i).filter(i => M.len(c[i]) < (tiles[big].length > 7 ? 7 : 4)).sort((a, b) => M.len(c[a]) - M.len(c[b])).forEach(i => { const f = [M.cross(c[i], v) / D, M.cross(u, c[i]) / D].map(x => { const y = x - Math.floor(x + 1e-5); return (Math.abs(y) < 1e-4 ? 0 : y).toFixed(3); }), k = tiles[i].length + '|' + f; if (!kinds.has(k)) kinds.set(k, tiles[i]); });
  return { block: [...kinds.values()], u, v };
}

function run() {
  const out = {};
  for (const t of M.TYPES.filter(w => M.KIND(w) === 'alone')) { const G = grow(t, Math.max(...t) > 7 ? 9 : 6), f = G && fold(G); out[t.join('.')] = f ? census(f.block, f.u, f.v) : 'no block found'; }
  /* a strip of hexagons and triangles between two lines, stacked straight on itself, then with a row of squares between */
  const strip = [poly(6, [-0.5, 0], 0), poly(3, [0.5, 0], 0), poly(3, [1.5, S3], Math.PI)];
  out['3.3.6.6'] = census(strip, [2, 0], [0, S3]);
  out['3.4.4.6'] = census(strip.concat([poly(4, [-0.5, S3], 0), poly(4, [0.5, S3], 0)]), [2, 0], [0, S3 + 1]);
  /* dodecagons and triangles (3.12.12), with each dodecagon cut into a hexagon, six squares and six triangles or left whole: a cell of two */
  const w = 2 + S3, dod = q => { const c = q, r = 0.5 / Math.sin(Math.PI / 12); return Array.from({ length: 12 }, (_, k) => [c[0] + r * Math.cos((k + 0.5) * Math.PI / 6), c[1] + r * Math.sin((k + 0.5) * Math.PI / 6)]); };
  const cut = (q, turn) => { const o = [poly(6, M.add(q, [Math.cos(turn), Math.sin(turn)]), turn + 2 * Math.PI / 3)]; for (let k = 0; k < 6; k++) { const a = turn + k * Math.PI / 3, p = M.add(q, [Math.cos(a), Math.sin(a)]); o.push(poly(4, p, a + Math.PI / 6), poly(3, p, a - Math.PI / 6)); } return o; };
  const e1 = [w, 0], e2 = [w / 2, w * S3 / 2], gaps = q => [[M.mulS(M.add(e1, e2), 1 / 3), -1], [M.mulS(M.add(M.sub(e2, e1), e2), 1 / 3), 1]].map(([c, up]) => [0, 1, 2].map(k => [q[0] + c[0] + Math.cos(up * Math.PI / 2 + k * TAU / 3) / S3, q[1] + c[1] + Math.sin(up * Math.PI / 2 + k * TAU / 3) / S3])); // the two triangles between dodecagons
  for (const [name, turn] of [['cut one way', 0], ['cut the other way', Math.PI / 6]]) out[name] = census([...cut([0, 0], turn), ...gaps([0, 0]), dod(e1), ...gaps(e1)], [2 * w, 0], e2);
  return out;
}
module.exports = { run };
if (require.main === module) console.log(run());
