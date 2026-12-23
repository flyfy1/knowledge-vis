/* How perspective works: the page's models. All are exact geometry with inputs chosen for this page (BRIEF.md).
   Camera axes everywhere: x to the right, y up, z straight ahead; the eye is at the origin and the picture plane is z = d.
   - ch1  a window: a point (X, Y, Z) measured from the eye lands at (dX/Z, dY/Z).
   - ch3  a cube turned by yaw, seen by a camera tilted down by pitch. The vanishing point of a direction v is
          (f·vx/vz, f·vy/vz); a direction with vz = 0 has none.
   - ch4  a tiled floor. True: the line n tiles behind the picture is at height H·n/(D + n). Shrinking rule: each strip
          is r times the one before, with the first strip taken from the true floor.
   - ch5  a long scroll with a row of equal houses, drawn from one viewpoint or in parallel (oblique) projection.
   - ch6  a pinhole camera: image size = f·H/distance on a 36 × 24 mm frame.
   - ch9  a drawing on the ground that looks upright from one spot, and what it looks like from another.
   UMD: window.PerspectiveModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PerspectiveModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const DEG = Math.PI / 180;
  function fmt(x, d) {
    if (x == null || !isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const [i, f] = s.split('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  /* ───────── ch1: the window ───────── */
  // metres. s = eye to the first pair of posts, d = eye to glass, h = eye height, ex = sideways step
  const WIN = { h: 1.6, ex: 0, s: 5, d: 1, post: 3, side: 2.5, gap: 5, n: 8, gauge: 1.435 };
  const project = (p, d) => [d * p[0] / p[2], d * p[1] / p[2]];
  function win(P) {
    const p = Object.assign({}, WIN, P || {});
    const see = (X, Y, Z) => project([X - p.ex, Y - p.h, Z], p.d); // a world point: Y from the ground, Z from the eye
    const posts = [];
    for (let k = 0; k < p.n; k++) {
      const Z = p.s + k * p.gap;
      posts.push({ Z, size: p.d * p.post / Z, L: [see(-p.side, 0, Z), see(-p.side, p.post, Z)], R: [see(p.side, 0, Z), see(p.side, p.post, Z)] });
    }
    const near = posts[0], far = posts[p.n - 1];
    return { p, see, posts, near: near.size, far: far.size, ratio: near.size / far.size, railGap: Z => p.d * p.gauge / Z };
  }

  /* ───────── ch3: a turned cube ───────── */
  const BOX = { yaw: 35, pitch: 0, D: 4, half: 0.8, f: 1 };
  function box(P) {
    const p = Object.assign({}, BOX, P || {});
    const cy = Math.cos(p.yaw * DEG), sy = Math.sin(p.yaw * DEG), cp = Math.cos(p.pitch * DEG), sp = Math.sin(p.pitch * DEG);
    const tilt = v => [v[0], v[1] * cp + v[2] * sp, -v[1] * sp + v[2] * cp]; // camera looks down by pitch
    const axes = [tilt([cy, 0, sy]), tilt([-sy, 0, cy]), tilt([0, 1, 0])]; // right edge, left edge, vertical edge
    const vps = axes.map(v => (Math.abs(v[2]) < 1e-9 ? null : [p.f * v[0] / v[2], p.f * v[1] / v[2]]));
    const corners = [];
    for (let i = 0; i < 8; i++) {
      const s = [i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1];
      const c = [0, 1, 2].map(k => p.half * (s[0] * axes[0][k] + s[1] * axes[1][k] + s[2] * axes[2][k]) + (k === 2 ? p.D : 0));
      corners.push({ s, c, q: project(c, p.f) });
    }
    const edges = [];
    for (let i = 0; i < 8; i++) for (let a = 0; a < 3; a++) if (!(i & (1 << a))) edges.push([i, i | (1 << a), a]);
    // a face shows when it is turned towards the eye: normal · (face centre) < 0
    const seen = new Set();
    for (let a = 0; a < 3; a++) for (const sg of [-1, 1]) {
      const n = axes[a].map(x => x * sg), ctr = n.map((x, k) => x * p.half + (k === 2 ? p.D : 0));
      if (n[0] * ctr[0] + n[1] * ctr[1] + n[2] * ctr[2] < -1e-9) edges.forEach((e, j) => { if (e[2] !== a && corners[e[0]].s[a] === sg) seen.add(j); });
    }
    const fin = vps.map((v, a) => (v ? a : -1)).filter(a => a >= 0);
    // perpendicular directions: v1·v2 + f² = 0, so two vanishing points give back the viewing distance f
    let back = null;
    if (fin.length > 1) back = Math.sqrt(Math.max(0, -(vps[fin[0]][0] * vps[fin[1]][0] + vps[fin[0]][1] * vps[fin[1]][1])));
    return { p, axes, vps, corners, edges, seen, count: fin.length, horizon: p.f * sp / cp, back };
  }

  /* ───────── ch4: the tiled floor (unit: one tile, one braccio) ───────── */
  const FLOOR = { H: 3, D: 4, r: 2 / 3, n: 8, cols: 8 };
  function floor(P) {
    const p = Object.assign({}, FLOOR, P || {});
    const trueY = n => p.H * n / (p.D + n), y1 = trueY(1);
    const ruleY = n => y1 * (1 - Math.pow(p.r, n)) / (1 - p.r);
    const limit = y1 / (1 - p.r);
    const depthOf = y => (y >= p.H ? Infinity : p.D * y / (p.H - y)); // real depth behind the picture that a height stands for
    const rows = f => { const a = []; for (let n = 0; n <= p.n; n++) a.push(f(n)); return a; };
    const T = rows(trueY), R = rows(ruleY);
    const diag = ys => ys.map((y, k) => [(k - p.cols / 2) * (1 - y / p.H), y]);
    function bend(ys) { // largest distance of the tile corners from the straight line through the two ends, % of its length
      const q = diag(ys.filter(y => y < p.H)), a = q[0], b = q[q.length - 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      return 100 * Math.max(...q.map(c => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / L)) / L;
    }
    const step = ys => [(ys[2] - ys[1]) / (ys[1] - ys[0]), (ys[p.n] - ys[p.n - 1]) / (ys[p.n - 1] - ys[p.n - 2])];
    return { p, T, R, limit, depthOf, diag, bendT: bend(T), bendR: bend(R), stepT: step(T), limitPct: 100 * limit / p.H, limitDepth: depthOf(limit), lastDepth: depthOf(R[p.n]) };
  }

  /* ───────── ch5: the long scroll ───────── */
  // cm on the scroll, metres in the scene. Length and height are those of a real Song scroll; the houses are made up.
  const SCROLL = { len: 528, tall: 24.8, k: 2, w: 4, dep: 4, ht: 3, gap: 10, back: 20, eyeH: 5, v: 40, obl: 0.5, ang: 30, base: -11, mode: 'one' };
  function scroll(P) {
    const p = Object.assign({}, SCROLL, P || {});
    const Z0 = p.v / p.k; // the front row is k cm per metre, so it stands v/k metres from the eye
    const ca = Math.cos(p.ang * DEG), sa = Math.sin(p.ang * DEG);
    // scene point (X along the bank, Y up, dz behind the front row) to scroll cm from the centre
    const at = p.mode === 'one'
      ? (X, Y, dz) => project([X, Y - p.eyeH, Z0 + dz], p.v)
      : (X, Y, dz) => [p.k * (X + p.obl * ca * dz), p.base + p.k * (Y + p.obl * sa * dz)];
    const xs = []; for (let X = p.gap / 2; p.k * (X + p.w / 2) <= p.len / 2 + 1e-9; X += p.gap) xs.push(X, -X);
    xs.sort((a, b) => a - b);
    // drawn length of the house's side wall over the drawn width of its front
    function side(X) {
      const inner = X >= 0 ? X - p.w / 2 : X + p.w / 2, a = at(inner, 0, 0), b = at(inner, 0, p.dep);
      return Math.hypot(b[0] - a[0], b[1] - a[1]) / (at(X + p.w / 2, 0, 0)[0] - at(X - p.w / 2, 0, 0)[0]);
    }
    const nearest = cm => xs.reduce((m, X) => (Math.abs(p.k * X - cm) < Math.abs(p.k * m - cm) ? X : m), xs[0]);
    const width = dz => at(p.w / 2, 0, dz)[0] - at(-p.w / 2, 0, dz)[0];
    return { p, Z0, at, xs, side, nearest, backRatio: width(p.back) / width(0), angle: cm => Math.atan(Math.abs(cm) / p.v) / DEG, dist: cm => Math.hypot(cm, p.v), end: xs[xs.length - 1] };
  }

  /* ───────── ch6 and ch7: a camera ───────── */
  // person 1.7 m at distance D, house 4 m tall 20 m behind; sizes on the frame in mm
  const SHOT = { f: 50, D: 5, B: 20, Hp: 1.7, Hb: 4, Wb: 6, camH: 0.85, sw: 36, sh: 24, lock: 10 };
  function shot(P) {
    const p = Object.assign({}, SHOT, P || {});
    const person = p.f * p.Hp / p.D, house = p.f * p.Hb / (p.D + p.B);
    return { p, person, house, ratio: house / person, fov: 2 * Math.atan(p.sw / 2 / p.f) / DEG };
  }
  const nose = (dist, back) => dist / (dist - back); // enlargement of something `back` closer than a reference at `dist`
  const edgeStretch = deg => 1 / Math.cos(deg * DEG); // a small ball off the axis: drawn long axis over short axis
  const viewDist = (f, printW) => f * printW / SHOT.sw; // mm lens, print width in any unit: right viewing distance, same unit × mm/mm

  /* ───────── ch8 ───────── */
  const haze = (z, V) => Math.exp(-3.912 * z / V); // contrast left at distance z when 2% is left at V
  const stereo = (z1, z2, ipd) => 60 * 2 * (Math.atan(ipd / 2 / z1) - Math.atan(ipd / 2 / z2)) / DEG; // arcminutes

  /* ───────── ch9: a drawing on the ground ───────── */
  // the figure should look like a 1 m square standing upright D metres from an eye at height h0
  const ANA = { h0: 1.6, D: 2.5, size: 1, h: 1.6, ex: 0, ez: 0 };
  function ana(P) {
    const p = Object.assign({}, ANA, P || {});
    // figure point (x, y) on the upright sheet to the ground: follow the sight line until its height is 0
    const ground = (x, y) => { const t = p.h0 / (p.h0 - y); return [x * t, p.D * t]; };
    const see = g => project([g[0] - p.ex, -p.h, g[1] - p.ez], 1); // from the reader's eye, on an upright picture plane
    const look = (x, y) => see(ground(x, y));
    const a = p.size / 2, A = look(-a, 0), B = look(a, 0), Cc = look(a, p.size), Dd = look(-a, p.size);
    const bottom = B[0] - A[0], top = Cc[0] - Dd[0], tall = (Cc[1] + Dd[1]) / 2 - (A[1] + B[1]) / 2;
    const lean = ((Cc[0] + Dd[0]) - (A[0] + B[0])) / 2;
    return { p, ground, look, corners: [A, B, Cc, Dd], topBottom: top / bottom, tallWide: tall / bottom, lean: Math.atan2(lean, tall) / DEG, len: ground(0, p.size)[1] - ground(0, 0)[1], wide: p.h0 / (p.h0 - p.size), off: Math.hypot(p.ex, p.h - p.h0, p.ez) };
  }

  /* ───────── ch11: reading a photo ───────── */
  const byHorizon = (cam, baseToTop, baseToHorizon) => cam * baseToTop / baseToHorizon;
  const standAt = (a, b) => Math.sqrt(a * b);

  return { DEG, fmt, clamp, project, WIN, win, BOX, box, FLOOR, floor, SCROLL, scroll, SHOT, shot, nose, edgeStretch, viewDist, haze, stereo, ANA, ana, byHorizon, standAt };
});
