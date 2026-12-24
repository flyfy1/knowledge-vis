/* inverse-proportion: pure model -> state -> render. Numbers shown are computed from the model at runtime. */
const COL = { cyan: '#67d7f9', orange: '#f6a45b', green: '#74dfaa', red: '#e0644e', violet: '#b79cff', ink: '#eaf4f8', muted: '#a8bac4', grid: '#294052', dim: '#1b2d3c' };
const $ = id => document.getElementById(id);
const reduceMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function setup(c) {
  const dpr = Math.max(1, Math.min(3, window.devicePixelRatio || 1));
  const w = Math.max(200, Math.round(c.getBoundingClientRect().width || 300));
  const ratio = (w >= 560 && c.dataset.wide) ? +c.dataset.wide : +c.dataset.ratio;
  const h = Math.round(w * ratio);
  c.style.height = h + 'px';
  const bw = Math.round(w * dpr), bh = Math.round(h * dpr);
  if (c.width !== bw) c.width = bw;
  if (c.height !== bh) c.height = bh;
  const ctx = c.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); c._dpr = dpr; c._labels = [];
  ctx.clearRect(0, 0, w, h);
  return { ctx, w, h, wide: w >= 560 };
}
// Canvas labels (2026-11-09 canvas text survey): within one drawing pass a label that would overlap one already
// drawn on the same canvas moves a line down or up, and every label is kept inside the canvas. o.mw caps the width
// (fillText maxWidth); o.free draws exactly at (x, y). Rotated or scaled text is drawn as given.
let labelTurn = 0, labelTick = false;
function text(ctx, s, x, y, o) {
  o = o || {}; ctx.fillStyle = o.color || COL.muted; ctx.font = (o.bold ? '600 ' : '') + (o.size || 13) + 'px system-ui,sans-serif'; ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'alphabetic';
  const c = ctx.canvas, T = ctx.getTransform(), d = c._dpr || 1;
  if (!o.free && String(s).trim() && T.b === 0 && T.c === 0 && Math.abs(T.a - d) < 1e-6 && Math.abs(T.d - d) < 1e-6) {
    if (!labelTick) { labelTick = true; queueMicrotask(() => { labelTurn++; labelTick = false; }); }
    if (c._labelTurn !== labelTurn) { c._labelTurn = labelTurn; c._labels = []; }
    const m = ctx.measureText(s), sq = o.mw && m.width > o.mw ? o.mw / m.width : 1, W = c.width / d, H = c.height / d, ox = T.e / d, oy = T.f / d;
    const b = { l: x - m.actualBoundingBoxLeft * sq + ox, r: x + m.actualBoundingBoxRight * sq + ox, t: y - m.actualBoundingBoxAscent + oy, b: y + m.actualBoundingBoxDescent + oy };
    const dx = b.l < 2 ? 2 - b.l : b.r > W - 2 ? Math.max(2 - b.l, W - 2 - b.r) : 0, dy = b.t < 2 ? 2 - b.t : b.b > H - 2 ? Math.max(2 - b.t, H - 2 - b.b) : 0;
    x += dx; y += dy; b.l += dx; b.r += dx; b.t += dy; b.b += dy;
    const lh = b.b - b.t + 3, hit = (q, e) => q.s !== s || Math.abs(q.l - b.l) > 1 || Math.abs(q.t - b.t) > 1 ? Math.min(q.r, b.r) - Math.max(q.l, b.l) > 2 && Math.min(q.b, b.b + e) - Math.max(q.t, b.t + e) > 2 : false;
    const e = [0, lh, -lh, 2 * lh, -2 * lh, 3 * lh, -3 * lh].find(e => b.t + e >= 2 && b.b + e <= H - 2 && !c._labels.some(q => hit(q, e))) || 0;
    y += e; c._labels.push({ s, l: b.l, r: b.r, t: b.t + e, b: b.b + e });
  }
  if (o.mw) ctx.fillText(s, x, y, o.mw); else ctx.fillText(s, x, y);
}
function line(ctx, x1, y1, x2, y2, col, lw, dash) { ctx.strokeStyle = col; ctx.lineWidth = lw || 1; ctx.setLineDash(dash || []); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); }
function dot(ctx, x, y, r, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }
function slider(id, fn) { const e = $(id); e.addEventListener('input', () => { fn(+e.value); const o = $(id + 'v'); if (o) o.textContent = minus(e.value); }); }
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const inv = (k, x) => k / x, product = (x, y) => x * y, ratio = (x, y) => y / x;
const tripTime = v => 120 / v, workDays = n => 60 / n;
const QUESTIONS = [{ x0: 5, y0: 6, x1: 10 }, { x0: 4, y0: 5, x1: 10 }, { x0: 2, y0: 9, x1: 3 }, { x0: 6, y0: 2, x1: 4 }];
const fmt = v => String(Math.round(v * 100) / 100);
const S = { sc: 0, q: 0, checked: false, sr: 0, guess: -1 };
function axes(ctx, w, h, xr, yr, xt, yt) { const L = { x: 34, y: 10, w: w - 50, h: h - 30 }, X = v => L.x + v / xr * L.w, Y = v => L.y + L.h - v / yr * L.h; line(ctx, L.x, L.y, L.x, L.y + L.h, COL.grid, 1.5); line(ctx, L.x, L.y + L.h, L.x + L.w, L.y + L.h, COL.grid, 1.5); xt.forEach(v => text(ctx, String(v), X(v), L.y + L.h + 13, { align: 'center', size: 10 })); yt.forEach(v => text(ctx, String(v), L.x - 5, Y(v) + 3, { align: 'right', size: 10 })); text(ctx, 'x', L.x + L.w, L.y + L.h - 22, { align: 'right', size: 12, color: COL.ink }); text(ctx, 'y', L.x + 6, L.y + 8, { size: 12, color: COL.ink }); return { L, X, Y }; }
function curve(ctx, g, fn, x0, x1, col, yr) { ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); let first = true; for (let i = 0; i <= 200; i++) { const x = x0 + (x1 - x0) * i / 200, y = fn(x); if (y > yr * 1.05) { first = true; continue; } const px = g.X(x), py = g.Y(y); if (first) { ctx.moveTo(px, py); first = false; } else ctx.lineTo(px, py); } ctx.stroke(); }
function render0() { const { ctx, w, h } = setup($('cv0')), L = +$('L0').value; $('L0v').textContent = L; const W = inv(12, L), sc = Math.min((w - 40) / 12, (h - 30) / 12), x0 = 20, y0 = h - 20; ctx.fillStyle = 'rgba(103,215,249,0.3)'; ctx.fillRect(x0, y0 - W * sc, L * sc, W * sc);
  for (let i = 0; i <= L; i++) line(ctx, x0 + i * sc, y0 - W * sc, x0 + i * sc, y0, 'rgba(10,14,20,0.5)', 1); for (let j = 0; j <= W; j++) line(ctx, x0, y0 - j * sc, x0 + L * sc, y0 - j * sc, 'rgba(10,14,20,0.5)', 1); ctx.strokeStyle = COL.cyan; ctx.lineWidth = 2; ctx.strokeRect(x0, y0 - W * sc, L * sc, W * sc);
  text(ctx, 'L = ' + fmt(L), x0 + L * sc / 2, y0 + 14, { align: 'center', size: 12, color: COL.orange, bold: true }); text(ctx, 'W = ' + fmt(W), x0 + L * sc + 6, y0 - W * sc / 2, { size: 12, color: COL.green, bold: true }); $('ro0').textContent = t('s0ro', { L, eq: same(W), W: fmt(W) }); }
function render1() { const { ctx, w, h } = setup($('cv1')), m = +$('m1').value; $('m1v').textContent = m; const L = 2 * m, W = 6 / m, sc = (w - 80) / 12;
  ctx.fillStyle = COL.orange; ctx.fillRect(60, h * 0.2, L * sc, h * 0.2); ctx.fillStyle = COL.cyan; ctx.fillRect(60, h * 0.55, W * sc, h * 0.2); text(ctx, 'L', 12, h * 0.34, { size: 14, color: COL.orange, bold: true }); text(ctx, 'W', 12, h * 0.69, { size: 14, color: COL.cyan, bold: true }); text(ctx, fmt(L), 60 + L * sc + 6, h * 0.34, { size: 12, color: COL.ink }); text(ctx, fmt(W), 60 + W * sc + 6, h * 0.69, { size: 12, color: COL.ink });
  $('ro1').textContent = t('s1ro', { m, L: fmt(L), eq: same(W), W: fmt(W), A: fmt(L * W) }); }
function render2() { const { ctx, w, h } = setup($('cv2')), k = +$('k2').value, x = +$('x2').value; $('k2v').textContent = k; $('x2v').textContent = x; const g = axes(ctx, w, h, 10, 10, [0, 2, 4, 6, 8, 10], [0, 2, 4, 6, 8, 10]), y = inv(k, x);
  ctx.fillStyle = 'rgba(246,164,91,0.3)'; ctx.fillRect(g.X(0), g.Y(Math.min(y, 10)), g.X(x) - g.X(0), g.Y(0) - g.Y(Math.min(y, 10))); curve(ctx, g, v => inv(k, v), 0.2, 10, COL.cyan, 10); if (y <= 10) { dot(ctx, g.X(x), g.Y(y), 7, COL.orange); line(ctx, g.X(x), g.Y(0), g.X(x), g.Y(y), COL.orange, 1, [4, 4]); line(ctx, g.X(0), g.Y(y), g.X(x), g.Y(y), COL.orange, 1, [4, 4]); }
  text(ctx, 'k = ' + k, g.X(0) + 8, g.Y(0) - 8, { size: 12, color: COL.orange, bold: true }); $('ro2').textContent = t('s2ro', { k, x, eq: same(y), y: fmt(y), A: fmt(x * y) }) + (y > 10 ? ' ' + t('s2roOff') : ''); }
/* Both branches of y = k/x for any sign of k (moved from the Claude Code edition, 2026-12-23). Axes run from −8 to 8. */
const quadrant = (x, y) => x > 0 ? (y > 0 ? 1 : 4) : (y > 0 ? 2 : 3), QUAD = ['', 'I', 'II', 'III', 'IV'];
const same = v => Math.abs(+fmt(v) - v) < 1e-9 ? '=' : '≈';
const minus = v => String(v).replace('-', '−');
function branchCase(k, x) { return k === 0 ? 'zero' : x === 0 ? 'x0' : 'point'; }
function renderBranches() {
  const N = 8, { ctx, w, h } = setup($('cv2b')), k = +$('kb').value, x = +$('xb').value, side = Math.min(w, h) - 24, ox = (w - side) / 2, oy = (h - side) / 2;
  $('kbv').textContent = minus(k); $('xbv').textContent = minus(x);
  const X = v => ox + (v + N) / (2 * N) * side, Y = v => oy + (N - v) / (2 * N) * side, what = branchCase(k, x), y = what === 'point' ? inv(k, x) : 0;
  for (let v = -N; v <= N; v += 2) { line(ctx, X(v), Y(-N), X(v), Y(N), v ? COL.dim : COL.muted, v ? 1 : 1.5); line(ctx, X(-N), Y(v), X(N), Y(v), v ? COL.dim : COL.muted, v ? 1 : 1.5); if (v && v % 4 === 0) { text(ctx, minus(v), X(v), Y(0) + 13, { align: 'center', size: 11 }); text(ctx, minus(v), X(0) - 5, Y(v) + 4, { align: 'right', size: 11 }); } }
  const on = k > 0 ? [1, 3] : k < 0 ? [2, 4] : [];
  [[1, 6.6, 7], [2, -6.6, 7], [3, -6.6, -7.2], [4, 6.6, -7.2]].forEach(q => text(ctx, QUAD[q[0]], X(q[1]), Y(q[2]), { align: 'center', size: 13, bold: on.includes(q[0]), color: on.includes(q[0]) ? COL.cyan : COL.muted }));
  if (what === 'point') { const yy = clamp(y, -N, N); ctx.fillStyle = 'rgba(246,164,91,0.28)'; ctx.fillRect(Math.min(X(0), X(x)), Math.min(Y(0), Y(yy)), Math.abs(X(x) - X(0)), Math.abs(Y(yy) - Y(0))); }
  ctx.strokeStyle = COL.cyan; ctx.lineWidth = 2.5;
  if (k === 0) { line(ctx, X(-N), Y(0), X(-0.12), Y(0), COL.cyan, 2.5); line(ctx, X(0.12), Y(0), X(N), Y(0), COL.cyan, 2.5); }
  else [-1, 1].forEach(s => { const a = Math.abs(k) / N; ctx.beginPath(); for (let i = 0; i <= 160; i++) { const v = s * a * Math.pow(N / a, i / 160); if (i) ctx.lineTo(X(v), Y(k / v)); else ctx.moveTo(X(v), Y(k / v)); } ctx.stroke(); });
  if (what === 'x0') line(ctx, X(0), Y(-N), X(0), Y(N), COL.red, 2, [5, 5]);
  if (what === 'point' && Math.abs(y) <= N) dot(ctx, X(x), Y(y), 7, COL.orange);
  $('ro2b').textContent = what === 'zero' ? t('brZero') : what === 'x0' ? t('brX0', { k: minus(k) }) : t('brRo', { k: minus(k), x: minus(x), d: x < 0 ? `(${minus(x)})` : x, eq: Math.abs(+fmt(y) - y) < 1e-9 ? '=' : '≈', y: minus(fmt(y)), q: QUAD[quadrant(x, y)], a: Math.abs(k) }) + (Math.abs(y) > N ? ' ' + t('brOff') : '');
}
function bars(ctx, box, fn, col, title, hl, ymax) { const n = 6, bw = box.w / n; text(ctx, title, box.x, box.y - 10, { size: 11, color: COL.ink }); line(ctx, box.x, box.y + box.h, box.x + box.w, box.y + box.h, COL.grid, 1); for (let x = 1; x <= n; x++) { const v = fn(x), hh = Math.min(box.h, v / ymax * box.h); ctx.fillStyle = x === hl ? COL.orange : col; ctx.fillRect(box.x + (x - 1) * bw + 3, box.y + box.h - hh, bw - 6, hh); text(ctx, fmt(v), box.x + (x - 0.5) * bw, box.y + box.h - hh - 3, { align: 'center', size: 9, color: COL.ink }); text(ctx, String(x), box.x + (x - 0.5) * bw, box.y + box.h + 11, { align: 'center', size: 9 }); } }
function render3() { const { ctx, w, h, wide } = setup($('cv3')), x = +$('x3').value; $('x3v').textContent = x; const cw = wide ? w / 2 - 20 : w - 20, ch = wide ? h / 2 - 34 : h / 4 - 30, pos = (i, j) => wide ? { x: 10 + j * (w / 2), y: 22 + i * (h / 2), w: cw, h: ch } : { x: 10, y: 22 + (i * 2 + j) * (h / 4), w: cw, h: ch - 12 };
  bars(ctx, pos(0, 0), v => ratio(v, 2 * v), COL.cyan, t('dirRatio'), x, 14); bars(ctx, pos(0, 1), v => product(v, 2 * v), COL.green, t('dirProd'), x, 80); bars(ctx, pos(1, 0), v => ratio(v, 12 / v), COL.green, t('invRatio'), x, 14); bars(ctx, pos(1, 1), v => product(v, 12 / v), COL.cyan, t('invProd'), x, 14);
  $('ro3').textContent = t('s3ro', { x, yd: fmt(2 * x), rd: fmt(ratio(x, 2 * x)), pd: fmt(product(x, 2 * x)), yi: fmt(12 / x), ri: fmt(ratio(x, 12 / x)), pi: fmt(product(x, 12 / x)) }); }
function render4() { const { ctx, w, h } = setup($('cv4')), sc = S.sc, v = +$('v4').value; $('v4v').textContent = v; [0, 1, 2].forEach(i => { const b = $('sc' + i); b.classList.toggle('active', i === sc); b.setAttribute('aria-pressed', i === sc ? 'true' : 'false'); });
  if (sc === 2) { const g = axes(ctx, w, h, 12.5, 126, [0, 3, 6, 9, 12], [0, 40, 80, 120]); for (let n = 1; n <= 12; n++) dot(ctx, g.X(n), g.Y(120 / n), n === v ? 7 : 4, n === v ? COL.orange : COL.cyan); $('ro4').textContent = t(v === 1 ? 's4roFare1' : 's4roFare', { v, t: (Math.abs(12000 / v - Math.round(12000 / v)) > 1e-9 ? '≈ ' : '') + fmt(120 / v), p: 120 }); return; }
  const tmax = 6, g = axes(ctx, w, h, 120, tmax, [0, 40, 80, 120], [0, 2, 4, 6]), fn = sc === 0 ? tripTime : workDays; curve(ctx, g, fn, 10, 120, COL.cyan, tmax); const vv = sc === 0 ? v : Math.max(10, v), y = fn(vv); if (y <= tmax) dot(ctx, g.X(vv), g.Y(y), 7, COL.orange); line(ctx, g.X(vv), g.Y(0), g.X(vv), g.Y(Math.min(y, tmax)), COL.orange, 1, [4, 4]);
  $('ro4').textContent = t(sc === 0 ? 's4roTrip' : 's4roWork', { v: vv, t: (same(y) === '=' ? '' : '≈ ') + fmt(y), p: fmt(vv * y) }); }
function render5() { const { ctx, w, h } = setup($('cv5')), q = QUESTIONS[S.q % QUESTIONS.length], k = q.x0 * q.y0, ymax = 12, g = axes(ctx, w, h, 12, ymax, [0, 3, 6, 9, 12], [0, 3, 6, 9, 12]); curve(ctx, g, v => inv(k, v), 0.3, 12, COL.cyan, ymax); dot(ctx, g.X(q.x0), g.Y(q.y0), 7, COL.orange); text(ctx, '(' + q.x0 + ', ' + q.y0 + ')', g.X(q.x0) + 8, g.Y(q.y0) - 8, { size: 12, color: COL.orange, bold: true });
  const y1 = k / q.x1; line(ctx, g.X(q.x1), g.Y(0), g.X(q.x1), g.Y(Math.min(ymax, y1)), COL.green, 1.5, [4, 4]); if (S.checked) dot(ctx, g.X(q.x1), g.Y(y1), 7, COL.green); else text(ctx, '?', g.X(q.x1), g.Y(Math.min(ymax, y1)) - 8, { align: 'center', size: 16, color: COL.green, bold: true });
  const gs = parseFloat($('g5').value); if (!S.checked) { $('ro5').textContent = t('s5roAsk', { x0: q.x0, y0: q.y0, x1: q.x1 }); return; } $('ro5').textContent = Math.abs(gs - y1) < 0.01 ? t('s5roOk', { k, x1: q.x1, y1: fmt(y1) }) : t('s5roNo', { x0: q.x0, y0: q.y0, k, x1: q.x1, y1: fmt(y1), g: minus(gs) }); }
/* y = 6/x over a longer and longer axis: the drawing seems to touch, the number does not */
function render6() { const X1 = 10 ** (+$('zm').value + 1), { ctx, w, h } = setup($('cv6')), g = axes(ctx, w, h, X1, 6.4, [0, X1 / 2, X1], [0, 2, 4, 6]), y = inv(6, X1), px = y / 6.4 * g.L.h; $('zmo').textContent = X1;
  ctx.strokeStyle = COL.cyan; ctx.lineWidth = 2.5; ctx.beginPath(); for (let i = 0; i <= 300; i++) { const v = Math.pow(X1, i / 300); if (i) ctx.lineTo(g.X(v), g.Y(inv(6, v))); else ctx.moveTo(g.X(v), g.Y(6)); } ctx.stroke(); dot(ctx, g.X(X1) - 4, g.Y(y), 6, COL.orange);
  $('ro6').textContent = t('zmRo', { x: X1, y: String(+y.toFixed(5)), p: px < 0.1 ? t('zmLt') : t('zmPx', { n: px >= 10 ? Math.round(px) : px.toFixed(1) }) }); }
/* four situations: direct, inverse, neither, neither */
const SORT = [{ f: x => 3 * x, k: 0 }, { f: x => 120 / x, k: 1 }, { f: x => 10 - x, k: 2 }, { f: x => x * x, k: 2 }];
function render7() { const s = SORT[S.sr], open = S.guess >= 0, xs = [1, 2, 3, 4, 5, 6], { ctx, w, h, wide } = setup($('cv7'));
  document.querySelectorAll('[data-sr]').forEach(b => { b.classList.toggle('active', +b.dataset.sr === S.sr); b.setAttribute('aria-pressed', String(+b.dataset.sr === S.sr)); }); document.querySelectorAll('[data-guess]').forEach(b => { b.classList.toggle('active', +b.dataset.guess === S.guess); b.setAttribute('aria-pressed', String(+b.dataset.guess === S.guess)); });
  [[x => ratio(x, s.f(x)), 'srR', COL.cyan], [x => product(x, s.f(x)), 'srP', COL.green]].forEach(([fn, k, col], j) => { const bx = wide ? 14 + j * w / 2 : 14, by = wide ? 26 : 26 + j * h / 2, bw = (wide ? w / 2 : w) - 34, bh = (wide ? h : h / 2) - 62, m = Math.max(...xs.map(fn)); text(ctx, t(k), bx, by - 8, { size: 13, color: COL.ink });
    xs.forEach((x, i) => { const v = fn(x), cx = bx + bw * (i + 0.5) / 6, hh = open ? v / m * bh : 0; ctx.fillStyle = col; ctx.fillRect(cx - bw / 18, by + 14 + bh - hh, bw / 9, hh); text(ctx, open ? fmt(v) : '?', cx, by + 10 + bh - hh, { align: 'center', size: 12, color: COL.ink }); text(ctx, String(x), cx, by + bh + 30, { align: 'center', size: 11 }); }); });
  $('ro7').textContent = open ? t(S.guess === s.k ? 'srYes' : 'srNo') + (S.guess === s.k ? t('sra' + S.sr) : '') : t('srAsk', { w: t('srw' + S.sr), ys: xs.map(x => fmt(s.f(x))).join(document.documentElement.lang.startsWith('en') ? ', ' : '、') }); }
function wire() {
  slider('L0', render0); slider('m1', render1); slider('k2', render2); slider('x2', render2); slider('kb', renderBranches); slider('xb', renderBranches); slider('x3', render3); $('zm').addEventListener('input', render6); document.querySelectorAll('[data-sr]').forEach(b => b.addEventListener('click', () => { S.sr = +b.dataset.sr; S.guess = -1; render7(); })); document.querySelectorAll('[data-guess]').forEach(b => b.addEventListener('click', () => { S.guess = +b.dataset.guess; render7(); }));
  [0, 1, 2].forEach(i => $('sc' + i).addEventListener('click', () => { S.sc = i; const v = $('v4'); if (i === 0) { v.min = 20; v.max = 120; v.step = 10; v.value = 60; } else if (i === 2) { v.min = 1; v.max = 12; v.step = 1; v.value = 4; } else { v.min = 10; v.max = 60; v.step = 5; v.value = 20; } render4(); })); slider('v4', render4);
  $('chk5').addEventListener('click', () => { S.checked = !isNaN(parseFloat($('g5').value)); render5(); if (!S.checked) $('ro5').textContent = t('s5roNone'); }); $('nx5').addEventListener('click', () => { S.q++; S.checked = false; $('g5').value = ''; render5(); }); $('g5').addEventListener('input', () => { S.checked = false; render5(); });
}

const RENDERS = [render6, render7, typeof render0 === 'function' && render0, typeof render1 === 'function' && render1, typeof render2 === 'function' && render2, renderBranches, typeof render3 === 'function' && render3, typeof render4 === 'function' && render4, typeof render5 === 'function' && render5].filter(Boolean);
function renderAll() { RENDERS.forEach(f => f()); }
function boot() {
  initLang();
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  wire();
  window.addEventListener('langchange', renderAll);
  let raf = 0; window.addEventListener('resize', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(renderAll); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && typeof onHide === 'function') onHide(); });
  const links = [...document.querySelectorAll('.step-nav a')], steps = [...document.querySelectorAll('.step')];
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-30% 0px -60%' }); steps.forEach(s => io.observe(s)); }
  renderAll();
}
if (typeof document !== 'undefined' && document.getElementById('ro0')) boot();
if (typeof module !== 'undefined') module.exports = { quadrant,branchCase,inv,product,ratio,QUESTIONS,tripTime,workDays,SORT };
