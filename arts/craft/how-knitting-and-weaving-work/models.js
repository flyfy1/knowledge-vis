/* How knitting and weaving work: the page's models, used by the labs, the prose numbers, the figures and the tests.
   Measured input: Singal et al. 2024, supplementary tables 11 and 12 (cotton yarn), arXiv 2302.13467. Everything else is geometry. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.TextileModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const fmt = (x, d = 0) => { const s = Number(x).toFixed(d); return (/^-0(\.0+)?$/.test(s) ? s.slice(1) : s).replace('-', '−'); };
  const mod = (a, n) => ((a % n) + n) % n;
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const range = n => Array.from({ length: n }, (_, i) => i);

  /* ── weaves ── a matrix of rows (wefts, row 0 at the bottom, first woven) of 0/1; 1 = the upright warp thread is on top */
  const weave = (over, under, step, rows, cols) => range(rows).map(r => range(cols).map(c => +(mod(c - r * step, over + under) < over)));
  /* longest stretch, counted in crossings, that any thread runs without changing sides; Infinity when it never changes */
  function longest(m) {
    const run = a => { const n = a.length; if (a.every(v => v === a[0])) return Infinity; let best = 0, k = 0; for (let i = 0; i < 2 * n; i++) { k = i && a[i % n] === a[(i - 1) % n] ? k + 1 : 1; best = Math.max(best, k); } return best; };
    return Math.max(...m.map(run), ...m[0].map((_, c) => run(m.map(r => r[c]))));
  }
  /* A cloth holds together when no group of threads lies wholly on top of all the others: from every thread one can reach every other by stepping from a thread to one that it covers. */
  function holds(m) {
    const R = m.length, C = m[0].length, N = R + C, above = (i, j) => (i < C && j >= C ? m[j - C][i] === 1 : i >= C && j < C ? m[i - C][j] === 0 : false);
    const reach = f => { const seen = new Set([0]), q = [0]; while (q.length) { const i = q.pop(); for (let j = 0; j < N; j++) if (!seen.has(j) && f(i, j)) { seen.add(j); q.push(j); } } return seen.size === N; };
    return reach(above) && reach((i, j) => above(j, i));
  }
  const shafts = m => new Set(m[0].map((_, c) => m.map(r => r[c]).join(''))).size;
  function weaveInfo(over, under, step) {
    const n = over + under, s = mod(step, n), m = weave(over, under, s, n, n), ok = holds(m), prime = gcd(s, n) === 1;
    const kind = !ok ? 'loose' : n === 2 ? 'plain' : s === 1 || s === n - 1 ? 'twill' : prime && (over === 1 || under === 1) ? 'satin' : 'other';
    return { n, m, ok, kind, float: longest(m), shafts: shafts(m) };
  }

  /* ── thread pictures ── every picture on the page is a list of strokes in drawing order, so the same list can be drawn as SVG or on a canvas and checked by the tests */
  const stroke = (id, pts, w, gap, kind, edge = pts) => ({ id, pts, w, gap, kind, edge }); /* edge: where the dark outline runs, a little shorter than the yarn so that no seam shows */
  function weavePicture(m, x0, y0, d, w, gap = 2.2, cut) {
    const R = m.length, C = m[0].length, H = R * d, out = [], X = c => x0 + (c + 0.5) * d, Y = r => y0 + H - (r + 0.5) * d;
    const gone = (r, c) => !!cut && r === cut.r && Math.abs(c - cut.c) < cut.k;
    for (let r = 0; r < R; r++) { let a = null; for (let c = 0; c <= C; c++) { const g = c === C || gone(r, c); if (!g && a === null) a = c; if (g && a !== null) { out.push(stroke('f' + r, [[a === 0 ? x0 : X(a) - d / 2, Y(r)], [c === C ? x0 + C * d : X(c) - d / 2, Y(r)]], w, gap, 'weft')); a = null; } } }
    for (let c = 0; c < C; c++) out.push(stroke('w' + c, [[X(c), y0], [X(c), y0 + H]], w, gap, 'warp'));
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) if (!m[r][c] && !gone(r, c)) out.push(stroke('f' + r, [[X(c) - d / 2, Y(r)], [X(c) + d / 2, Y(r)]], w, gap, 'weft', [[X(c) - w / 2 - gap, Y(r)], [X(c) + w / 2 + gap, Y(r)]]));
    return out;
  }

  /* ── loops ── one row of yarn: x = W t/2π + a sin 2t, y = h cos t. t = 2πc is the top (head) of loop c; t = 2πc + π is the low arc that joins loop c to loop c + 1. */
  const SEG = 44;
  function rowPath(g, r, cols, freed) {
    const P = [], n = SEG * cols; let skip = -1;
    for (let i = 0; i <= n; i++) {
      const t = -Math.PI + 2 * Math.PI * i / SEG;
      const f = freed && freed(r, t); if (f) { if (skip !== f) { P.push(null); skip = f; } continue; }
      if (skip !== -1) { skip = -1; }
      P.push({ x: g.W * t / (2 * Math.PI) + g.a * Math.sin(2 * t), y: g.h * Math.cos(t) + r * g.p, t });
    }
    return P;
  }
  const cross = (p, q, u, v) => { const ax = q.x - p.x, ay = q.y - p.y, bx = v.x - u.x, by = v.y - u.y, D = ax * by - ay * bx; if (Math.abs(D) < 1e-12) return null; const s = ((u.x - p.x) * by - (u.y - p.y) * bx) / D, k = ((u.x - p.x) * ay - (u.y - p.y) * ax) / D; return s >= 0 && s < 1 && k >= 0 && k < 1 ? { s, k } : null; };
  /* a knit loop is drawn from back to front through the loop below, so its legs lie on top of that loop's head and its feet lie behind that loop's legs; a purl loop is the same with front and back exchanged */
  /* two kinds of crossing: at a head the lower yarn is nearer to its top than the upper yarn is to its bottom; at a foot it is the other way round */
  const upperOnTop = (cosLow, cosUp, sign) => (cosLow + cosUp > 0 ? sign > 0 : sign < 0);
  /* a yarn that has pulled out straight runs along the bottom of its row (a lost head) or along the top (a lost arc) */
  const level = (a, b, t) => (b.t - a.t > 3 * Math.PI / SEG * 2 ? Math.sign(Math.cos(a.t)) : Math.cos(t));
  function knitPicture(o) {
    const { g, rows, cols, sign, x0, y0, k, w, gap = 2.2, freed, missing } = o, out = [], H = o.H, top = [];
    const at = q => [x0 + (q.x + g.W / 2) * k, y0 + H - (q.y + g.h) * k - w / 2];
    const paths = range(rows).map(r => { const parts = [[]]; for (const q of rowPath(g, r, cols, (r2, t) => (missing && missing(r2, t) ? 'gone' : freed && freed(r2, t) ? 'flat' + freed(r2, t) : 0))) { if (q === null) { parts.push([]); continue; } parts[parts.length - 1].push(q); } return { r, parts }; });
    const lines = paths.map(({ r, parts }) => { const segs = []; let cur = [];
      parts.forEach((p, i) => { if (!p.length) return; const prev = parts[i - 1]; if (i && prev && prev.length && missing) { const a = prev[prev.length - 1], b = p[0]; const mid = (a.t + b.t) / 2; if (missing(r, mid)) { segs.push(cur); cur = []; } } cur = cur.concat(p); }); if (cur.length) segs.push(cur); return { r, segs }; });
    for (const { r, segs } of lines) for (const s of segs) out.push(stroke('y' + r, s.map(at), w, gap, r % 2 ? 'odd' : 'even'));
    for (let r = 0; r + 1 < rows; r++) for (const A of lines[r].segs) for (const B of lines[r + 1].segs) for (let i = 1; i < A.length; i++) for (let j = 1; j < B.length; j++) {
      const p = A[i - 1], q = A[i], u = B[j - 1], v = B[j]; if (Math.max(p.x, q.x) < Math.min(u.x, v.x) || Math.max(u.x, v.x) < Math.min(p.x, q.x) || Math.max(p.y, q.y) < Math.min(u.y, v.y) || Math.max(u.y, v.y) < Math.min(p.y, q.y)) continue;
      const z = cross(p, q, u, v); if (!z) continue; const tl = p.t + (q.t - p.t) * z.s, tu = u.t + (v.t - u.t) * z.k, c = clamp(Math.round(tl / (2 * Math.PI)), 0, cols - 1), up = upperOnTop(level(p, q, tl), level(u, v, tu), sign(r + 1, c)); /* c: the loop below, which this loop is drawn through */
      top.push({ r, c, tl, tu, up, line: up ? B : A, i: up ? j : i, id: up ? r + 1 : r, A, B, ia: i, ib: j });
    }
    const half = o.half || w * 0.95 + gap, marks = new Map();
    for (const x of top) for (const [L, i] of [[x.A, x.ia], [x.B, x.ib]]) { if (!marks.has(L)) marks.set(L, []); marks.get(L).push(i); }
    /* a redrawn piece ends halfway to the next crossing on the same yarn, so it never paints over a neighbour */
    const stop = (L, i, way) => { const near = marks.get(L).filter(m => (m - i) * way > 0).map(m => Math.abs(m - i)); return near.length ? Math.max(1, Math.floor(Math.min(...near) / 2)) : Infinity; };
    for (const x of top) { /* redraw a short piece of whichever thread is in front */
      const L = x.line, len = (m, n) => Math.hypot(L[m].x - L[n].x, L[m].y - L[n].y) * k;
      const lo = Math.max(0, x.i - stop(L, x.i, -1)), hi = Math.min(L.length - 1, x.i + stop(L, x.i, 1) - 1);
      const piece = far => { let a = x.i - 1, b = x.i, da = 0, db = 0; while (a > lo && da < far) { da += len(a, a - 1); a--; } while (b < hi && db < far) { db += len(b, b + 1); b++; } return [a, b]; };
      /* the yarn runs one point further than its dark edge, so no seam shows where the piece ends */
      const [a, b] = piece(half), cut = (m, n) => L.slice(Math.max(0, m), n + 1).map(at);
      out.push(stroke('y' + x.id, cut(a - 1, b + 1), w, gap, x.id % 2 ? 'odd' : 'even', cut(a, b)));
    }
    out.crossings = top.map(({ r, c, tl, tu, up }) => ({ r, c, tl, tu, up }));
    return out;
  }
  /* what a cut lets go of, found by following the hooks, not by naming a direction. The broken row r loses its yarn between column c0 and column c1.
     A head (r, c) is held by the yarn of row r + 1 at column c; a low arc (r, c + ½) is held by the yarn of row r − 1 between c and c + 1. */
  function run(rows, cols, cut, steps) {
    const gone = new Set(), free = new Map(), key = (r, x) => r + ',' + x;
    for (let c = cut.c0; c <= cut.c1; c++) gone.add(key(cut.r, c)); for (let c = cut.c0; c < cut.c1; c++) gone.add(key(cut.r, c + 0.5));
    let n = 0;
    for (; n < steps; n++) { const next = []; for (let r = 0; r < rows; r++) for (let x = 0; x <= cols - 1; x += 0.5) { const k = key(r, x); if (gone.has(k)) continue; const holder = Number.isInteger(x) ? r + 1 : r - 1; if (gone.has(key(holder, x))) next.push([k, r, x]); }
      if (!next.length) break; for (const [k, r, x] of next) { gone.add(k); free.set(k, { r, x, step: n + 1 }); } }
    return { free: [...free.values()], steps: n, heads: [...free.values()].filter(f => Number.isInteger(f.x)).length, arcs: [...free.values()].filter(f => !Number.isInteger(f.x)).length };
  }

  /* the same damage as a picture: missing yarn, and loops that have pulled out straight */
  function damage(cut, free) {
    const has = new Set(free.map(f => f.r + ',' + f.x)), P = Math.PI;
    return { missing: (r, t) => r === cut.r && t > 2 * P * cut.c0 - P * 0.86 && t < 2 * P * cut.c1 + P * 0.86,
      freed: (r, t) => { const c = Math.round(t / (2 * P)), q = Math.floor(t / (2 * P)); return has.has(r + ',' + c) ? 'h' + c : has.has(r + ',' + (q + 0.5)) ? 'a' + q : 0; } };
  }

  /* ── one loop of fixed length ── given the width of a stitch and the height of a row, find the swing a that keeps the yarn length at 1 */
  const LOOP = { W: 0.26, p: 0.235, e: 0.125 }; /* resting proportions chosen by this page, in units of the yarn in one stitch */
  const arc = (W, h, a, n = 720) => { let L = 0, x = 0, y = h; for (let i = 1; i <= n; i++) { const t = 2 * Math.PI * i / n, X = W * i / n + a * Math.sin(2 * t), Y = h * Math.cos(t); L += Math.hypot(X - x, Y - y); x = X; y = Y; } return L; };
  function loopShape(W, p) { const h = (p + LOOP.e) / 2; let lo = 0, hi = 0.5; for (let i = 0; i < 44; i++) { const m = (lo + hi) / 2; if (arc(W, h, m) > 1) hi = m; else lo = m; } return { W, p, h, a: (lo + hi) / 2, length: arc(W, h, (lo + hi) / 2) }; }

  /* ── pull on a knit ── the law fitted by Singal et al. to their cotton swatches: stress in newtons per millimetre of width; x runs along the rows, y along the columns */
  const COTTON = {
    stockinette: { Cx: 0.147, Cy: 0.659, Cxy: 0.061, Cyx: 0.277, ax: 1.388, ay: 2.440, bx: 0.007, by: 0.064 },
    garter: { Cx: 0.057, Cy: 0.031, Cxy: 0.010, Cyx: 0.017, ax: 1.225, ay: 0.700, bx: 0.020, by: 0.021 },
    rib: { Cx: 0.003, Cy: 0.049, Cxy: 0.001, Cyx: 0.010, ax: 0.388, ay: 1.439, bx: 0.003, by: 0.017 },
    seed: { Cx: 0.038, Cy: 0.044, Cxy: 0.006, Cyx: 0.019, ax: 1.351, ay: 0.951, bx: 0.010, by: 0.022 },
  };
  const stiffen = (a, b, e) => b * (1 / (1 - a * e) ** 2 - 1 - 2 * a * e);
  const bisect = (f, lo, hi) => { for (let i = 0; i < 70; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; } return (lo + hi) / 2; };
  /* stretch e in the pulled direction → how much the free direction changes and the force needed */
  function pulled(kind, dir, e) {
    const m = COTTON[kind], [A, B, AB, BA, aa, ab, ba, bb] = dir === 'x' ? [m.Cx, m.Cy, m.Cxy, m.Cyx, m.ax, m.ay, m.bx, m.by] : [m.Cy, m.Cx, m.Cyx, m.Cxy, m.ay, m.ax, m.by, m.bx];
    const side = bisect(s => B * s + BA * e + stiffen(ab, bb, s), -0.95, 0);
    return { side, stress: A * e + AB * side + stiffen(aa, ba, e) };
  }
  /* the cotton swatches were pulled to about 0.2 N/mm (their supplementary figure 6, read from the plot); the page stops there */
  const TESTED = 0.2, STRIP = 50; /* N/mm; width of the strip in the lab, mm */
  const limit = (kind, dir) => 1 / COTTON[kind][dir === 'x' ? 'ax' : 'ay'];
  function stretch(kind, dir, stress) { const e = stress <= 0 ? 0 : bisect(v => pulled(kind, dir, v).stress - stress, 0, limit(kind, dir) * 0.9999); return { e, side: stress <= 0 ? 0 : pulled(kind, dir, e).side }; }
  /* how many times stiffer than at the start */
  const harder = (kind, dir, stress) => { const k = e => (pulled(kind, dir, e + 1e-4).stress - pulled(kind, dir, e).stress) / 1e-4; return k(stretch(kind, dir, stress).e) / k(0); };
  const loopUnder = (dir, stress) => { const s = stretch('stockinette', dir, stress), x = dir === 'x' ? s.e : s.side, y = dir === 'x' ? s.side : s.e; return { ...s, ...loopShape(LOOP.W * (1 + x), LOOP.p * (1 + y)) }; };

  /* ── pull on a woven cloth ── threads keep their length and turn like the bars of a garden trellis */
  function bias(theta, angle) { /* degrees: direction of the pull from the warp; angle now between warp and weft */
    const s = Math.sin(2 * theta * Math.PI / 180), f = angle * Math.PI / 180, long = Math.sqrt(1 + s * Math.cos(f));
    return { long, wide: Math.sin(f) / long, area: Math.sin(f) };
  }
  /* the straight-line map from the flat cloth to the pulled cloth, turned so that the pull runs up the page: a point u along the pull and v across it goes to [across, up] */
  function biasMap(theta, angle) {
    const q = theta * Math.PI / 180, f = angle * Math.PI / 180, warp = [Math.cos(f / 2), Math.sin(f / 2)], weft = [Math.cos(-f / 2), Math.sin(-f / 2)];
    const M = (a, b) => [a * warp[0] + b * weft[0], a * warp[1] + b * weft[1]], u = M(Math.cos(q), Math.sin(q)), n = Math.hypot(...u), [cx, cy] = [u[0] / n, u[1] / n];
    return (s, v) => { const p = M(s * Math.cos(q) - v * Math.sin(q), s * Math.sin(q) + v * Math.cos(q)); return [p[0] * cy - p[1] * cx, p[0] * cx + p[1] * cy]; };
  }

  /* ── punched cards ── eight cards, eight hooks; a hole lets the hook lift its thread. The motif, a small boat, was drawn for this page. */
  const BOAT = ['10000001', '00111110', '01111111', '10010000', '00011110', '00011100', '00011000', '00010000'].map(r => [...r].map(Number));
  const tile = (m, rows, cols) => range(rows).map(r => range(cols).map(c => m[mod(r, m.length)][mod(c, m[0].length)]));

  return { clamp, fmt, mod, gcd, range, weave, longest, holds, shafts, weaveInfo, weavePicture, SEG, rowPath, upperOnTop, knitPicture, run, damage, LOOP, arc, loopShape, COTTON, pulled, limit, TESTED, STRIP, harder, stretch, loopUnder, bias, biasMap, BOAT, tile };
});
