(function () {
'use strict';
var M = window.ATT, $ = function (id) { return document.getElementById(id); };
var C = { a: '#67d7f9', o: '#f6a45b', m: '#8da0b0', grid: '#223446', ink: '#eaf4f8' };
var COL = ['#67d7f9', '#f6a45b', '#74dfaa', '#ff9fb1', '#c3a6ff'], COL8 = COL.concat(['#ffd966', '#8fb7ff', '#b9f5a2']);

/* ---------------- numbers and small builders ---------------- */
function num(v, dp) { var s = v.toFixed(dp === undefined ? 0 : dp); if (Number(s) === 0) s = s.replace('-', ''); return s.replace('-', '−'); }
function short(v) { return num(v, 2).replace(/\.?0+$/, ''); }                 // 1.50 -> 1.5, 2.00 -> 2
function big(v) { return v >= 1000 ? Math.round(v).toLocaleString('en-US') : num(v, 2); }
function pct(w) { return w > 0 && w < 0.0005 ? '<0.1%' : num(100 * w, 1) + '%'; }
function pair(a, dp) { return a.map(function (v) { return num(v, dp); }).join(', '); }
function tok(i) { return t('tok' + i); }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
function html(id, s) { var e = $(id); if (e.innerHTML !== s) e.innerHTML = s; }
function word(i) { return '<th scope="row" class="w' + i + '">' + tok(i) + '</th>'; }
function bar(w, i) { return '<td class="sh"><span class="bar w' + i + '"><i><s style="width:' + (100 * w).toFixed(2) + '%"></s></i><b>' + esc(pct(w)) + '</b></span></td>'; }
function tab(cls, cap, head, rows) {
  return '<table class="num ' + cls + '">' + (cap ? '<caption>' + cap + '</caption>' : '') + (head ? '<thead><tr>' + head.map(function (h) { return h === '' ? '<td></td>' : '<th scope="col">' + h + '</th>'; }).join('') + '</tr></thead>' : '') + '<tbody>' + rows.join('') + '</tbody></table>';
}
function leaders(a) { var m = Math.max.apply(null, a), out = []; a.forEach(function (v, i) { if (Math.abs(v - m) < 1e-9) out.push(i); }); return out; }
function names(list) { return list.map(tok).join(t('listSep')); }
function pickRow(id, cur, fn) {                                                // the row of words; keeps its buttons, so focus stays
  var box = $(id);
  if (!box.children.length) M.ALL.forEach(function (i) { var b = el('button', 'btn'); b.type = 'button'; b.style.color = COL[i]; b.addEventListener('click', function () { fn(i); }); box.appendChild(b); });
  M.ALL.forEach(function (i) { var b = box.children[i]; b.textContent = tok(i); b.classList.toggle('active', i === cur); b.setAttribute('aria-pressed', String(i === cur)); });
}

/* ---------------- canvas helpers ---------------- */
function fit(cv) {
  var d = Math.min(window.devicePixelRatio || 1, 3);
  if (!cv.dataset.h) cv.dataset.h = cv.getAttribute('height');
  cv.style.height = cv.dataset.h + 'px';
  var w = cv.clientWidth, h = +cv.dataset.h, bw = Math.max(2, Math.round(w * d)), bh = Math.max(2, Math.round(h * d));
  if (cv.width !== bw) cv.width = bw;
  if (cv.height !== bh) cv.height = bh;
  var c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); cv._w = w; return c;
}
function txt(c, s, x, y, col, size, al) { c.fillStyle = col; c.font = (size || 12) + 'px system-ui,sans-serif'; c.textAlign = al || 'left'; c.fillText(s, x, y); }
function line(c, pts, col, w, dash) { c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.strokeStyle = col; c.lineWidth = w || 1.5; c.setLineDash(dash || []); c.stroke(); c.setLineDash([]); }
function arrow(c, x0, y0, x1, y1, col, w) {
  var len = Math.hypot(x1 - x0, y1 - y0); if (len < 0.5) return;
  line(c, [[x0, y0], [x1, y1]], col, w); if (len < 5) return;
  var a = Math.atan2(y1 - y0, x1 - x0), L = Math.min(9, len * 0.6);
  c.fillStyle = col; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - L * Math.cos(a - 0.4), y1 - L * Math.sin(a - 0.4)); c.lineTo(x1 - L * Math.cos(a + 0.4), y1 - L * Math.sin(a + 0.4)); c.closePath(); c.fill();
}

/* ---------------- step 0: the wish list ---------------- */
var wish = M.Q[M.IT].slice(), READ = M.before(M.IT);
function buildWish() {
  var box = $('s0-wish');
  wish.forEach(function (_, k) {
    var d = el('div', '', '<span class="nm"></span><output aria-live="polite"></output><span class="pm"><button type="button">−</button><button type="button">+</button></span>');
    d.querySelectorAll('button').forEach(function (b, side) { b.addEventListener('click', function () { wish[k] = Math.max(-2, Math.min(2, wish[k] + (side ? 1 : -1))); renderWish(); }); });
    box.appendChild(d);
  });
}
function renderWish() {
  [].forEach.call($('s0-wish').children, function (d, k) {
    d.querySelector('.nm').textContent = t('f' + k); d.querySelector('output').textContent = num(wish[k]);
    var b = d.querySelectorAll('button'); b[0].setAttribute('aria-label', t('s0less', { f: t('f' + k) })); b[1].setAttribute('aria-label', t('s0more', { f: t('f' + k) }));
  });
  var s = READ.map(function (j) { return M.dot(wish, M.K[j]); }), top = leaders(s);
  html('s0-tab', tab('fix', t('s0tabC'), [''].concat([0, 1, 2, 3].map(function (k) { return t('f' + k); }), [t('hScore')]), READ.map(function (j) {
    return '<tr>' + word(j) + wish.map(function (v, k) { var on = v * M.K[j][k] !== 0; return '<td class="' + (on ? 'on' : 'off') + '">' + num(v) + '×' + M.K[j][k] + '</td>'; }).join('') + '<td' + (top.indexOf(j) >= 0 ? ' class="now"' : '') + '><b>' + num(s[j]) + '</b></td></tr>';
  })));
  html('s0-ro', t(top.length > 1 ? 's0roN' : 's0ro1', { q: pair(wish), s: num(s[top[0]]), w: names(top) }));
}

/* ---------------- step 0: the same score as arrows ---------------- */
function renderArrows() {
  var deg = +$('s0-rot').value, mul = +$('s0-mul').value / 100, len = Math.sqrt(8) * mul, a = deg * Math.PI / 180;
  $('s0-rot-v').textContent = deg + '°'; $('s0-mul-v').textContent = num(len, 2);
  var cc = Math.cos(a - Math.PI / 4), cb = Math.sin(a), sc = len * Math.SQRT2 * cc, sb = len * cb;
  var cv = $('s0-cv'), c = fit(cv), W = cv._w, R = 112, U = 30, cx = W / 2, cy = 136, i;
  for (i = -3; i <= 3; i++) { line(c, [[cx + i * U, cy - R], [cx + i * U, cy + R]], i ? '#16222f' : '#36536a', 1); line(c, [[cx - R, cy - i * U], [cx + R, cy - i * U]], i ? '#16222f' : '#36536a', 1); }
  arrow(c, cx, cy, cx + len * U * Math.cos(a), cy - len * U * Math.sin(a), '#ffffff', 2.4);
  arrow(c, cx, cy, cx + U, cy - U, COL[0], 5); arrow(c, cx, cy, cx, cy - U, COL[2], 5);
  txt(c, t('s0Q'), 8, 16, '#ffffff', 12); txt(c, tok(0), cx + U + 9, cy - U + 14, COL[0], 13); txt(c, tok(2), cx - 9, cy - U + 5, COL[2], 13, 'right');
  txt(c, t('s0Bars'), 8, 272, C.ink, 12);
  var x0 = 52, x1 = W - 52, mid = (x0 + x1) / 2, k = (x1 - x0) / 10;
  [[tok(0), sc, COL[0]], [tok(2), sb, COL[2]]].forEach(function (r, n) {
    var y = 284 + n * 28; c.fillStyle = '#16222f'; c.fillRect(x0, y, x1 - x0, 18); c.fillStyle = r[2]; c.fillRect(Math.min(mid, mid + r[1] * k), y, Math.abs(r[1] * k), 18);
    txt(c, r[0], x0 - 8, y + 14, r[2], 12, 'right'); txt(c, num(r[1], 2), W - 8, y + 14, C.ink, 12, 'right');
  });
  line(c, [[mid, 280], [mid, 334]], C.m, 1);
  html('s0-aro', t('s0aro', { lq: num(len, 2), cc: num(cc, 2), cb: num(cb, 2), sc: num(sc, 2), sb: num(sb, 2) }));
}

/* ---------------- step 1: sharpness and shift ---------------- */
function renderSoft() {
  var b = +$('s1-b').value / 4, sh = +$('s1-c').value / 2, half = M.attend(M.IT, READ).z, z = half.map(function (v) { return v * b + sh; }), r = M.shares(z);
  $('s1-b-v').textContent = short(b); $('s1-c-v').textContent = short(sh);
  html('s1-tab', tab('', t('s1tabC'), [t('hWord'), t('s1hz'), 'e<sup>x</sup>', t('hShare')], READ.map(function (j) { return '<tr>' + word(j) + '<td>' + short(z[j]) + '</td><td>' + big(r.raised[j]) + '</td>' + bar(r.w[j], j) + '</tr>'; })
    .concat('<tr class="tot"><th scope="row">' + t('hTotal') + '</th><td></td><td>' + big(r.total) + '</td><td>100%</td></tr>')));
  var note = sh !== 0 ? 's1nc' : b === 0 ? 's1n0' : b === 1 ? 's1n1' : b === 2 ? 's1n2' : b < 1 ? 's1nlo' : 's1nhi';
  html('s1-ro', t('s1ro', { b: short(b), c: short(sh), tot: big(r.total), cat: esc(pct(r.w[0])), note: t(note) }));
}

/* ---------------- step 2: one word, move by move ---------------- */
var walk = { i: M.IT, k: 0 };
function moves() { return walk.i + 1 + 5; }                                    // one score per visible word, then 5 more moves
function renderWalk() {
  var i = walk.i, k = walk.k, r = M.attend(i, M.before(i)), n = r.seen.length, last = moves(), q = r.q;
  var j = k >= 1 && k <= n ? k - 1 : -1, stage = k <= n ? 0 : k - n;            // stage 1 halve, 2 power, 3 share, 4 take, 5 add
  pickRow('s2-tok', i, function (w) { walk = { i: w, k: 0 }; renderWalk(); });
  var b = '<p class="prog">' + t('s2prog', { i: k + 1, n: last + 1 }) + '</p>';
  if (stage < 4) {
    var show = j >= 0 ? j : stage ? n - 1 : -1, cells = function (a) { return a.map(function (v) { return '<td>' + v + '</td>'; }).join(''); };
    var rows = ['<tr class="hot"><th scope="row">' + t('s2lq') + ' <span class="w' + i + '">' + tok(i) + '</span></th>' + cells(q.map(function (v) { return num(v); })) + '</tr>'];
    rows.push('<tr><th scope="row">' + t('s2lk') + (show >= 0 ? ' <span class="w' + show + '">' + tok(show) + '</span>' : '') + '</th>' + cells(show >= 0 ? M.K[show] : ['·', '·', '·', '·']) + '</tr>');
    rows.push('<tr><th scope="row">' + t('s2lp') + '</th>' + cells(show >= 0 ? q.map(function (v, c) { return '<b>' + num(v * M.K[show][c]) + '</b>'; }) : ['·', '·', '·', '·']) + '</tr>');
    b += tab('fix', '', [''].concat([0, 1, 2, 3].map(function (c) { return t('f' + c); })), rows);
  } else {
    b += '<ul class="take">' + r.seen.map(function (s) { return '<li><span class="w' + s + '">' + tok(s) + '</span>: ' + num(r.w[s], 3) + ' × (' + pair(M.V[s]) + ') = (' + pair(M.V[s].map(function (v) { return v * r.w[s]; }), 2) + ')</li>'; }).join('')
      + (stage === 5 ? '<li class="sum">' + t('s2cvOut') + ' = (' + pair(r.o, 2) + ')</li>' : '') + '</ul>';
  }
  html('s2-bench', b);
  var hid = '<td class="off">·</td>', cell = function (on, now, v) { return on ? '<td' + (now ? ' class="now"' : '') + '>' + v + '</td>' : hid; };
  html('s2-tab', tab('fix', '', [t('hWord'), t('s2colS'), t('s2colH'), t('s2colE'), t('s2colW')], r.seen.map(function (s) {
    return '<tr>' + word(s) + cell(k > s, j === s, num(r.s[s])) + cell(stage >= 1, stage === 1, num(r.z[s])) + cell(stage >= 2, stage === 2, num(r.raised[s], 2)) + cell(stage >= 3, stage === 3, pct(r.w[s])) + '</tr>';
  }).concat('<tr class="tot"><th scope="row">' + t('hTotal') + '</th><td></td><td></td>' + cell(stage >= 2, stage === 2, num(r.total, 2)) + cell(stage >= 3, false, '100%') + '</tr>')));
  var say;
  if (k === 0) say = i === 0 ? t('s2b0one', { w: tok(i) }) : t('s2b0', { w: tok(i), list: names(r.seen) });
  else if (j >= 0) say = t('s2b1', { a: tok(i), b: tok(j), s: num(r.s[j]), sum: q.map(function (v, c) { return (v < 0 ? '(' + num(v) + ')' : num(v)) + '×' + M.K[j][c]; }).join(' + ') });
  else if (stage === 1) say = t('s2b2');
  else if (stage === 2) say = t('s2b3', { tot: num(r.total, 2) });
  else if (stage === 3) say = t('s2b4', { tot: num(r.total, 2), b: tok(M.argmax(r.w)), p: pct(Math.max.apply(null, r.w)) });
  else if (stage === 4) say = t('s2b5', { list: r.seen.map(function (s) { return tok(s) + ' ' + pct(r.w[s]); }).join(t('listSep')) });
  else say = t('s2b6', { w: tok(i), ox: num(r.o[0], 2), oy: num(r.o[1], 2) });
  html('s2-ro', say);
  $('s2-back').disabled = k === 0; $('s2-next').disabled = $('s2-end').disabled = k === last;
  drawBlend(r, stage);
}
function drawBlend(r, stage) {
  var cv = $('s2-cv'), c = fit(cv), W = cv._w, bottom = 54, H = +cv.dataset.h, U = Math.min((W - 74) / 5.2, (H - bottom - 26) / 4.1), x0 = Math.max(30, (W - 5.2 * U) / 2), y0 = H - bottom, k;
  var X = function (v) { return x0 + v * U; }, Y = function (v) { return y0 - v * U; };
  for (k = 0; k <= 5; k++) { line(c, [[X(k), Y(0)], [X(k), Y(4.1)]], k ? '#16222f' : '#36536a', 1); txt(c, String(k), X(k), y0 + 14, C.m, 11, 'center'); }
  for (k = 0; k <= 4; k++) { line(c, [[X(0), Y(k)], [X(5.2), Y(k)]], k ? '#16222f' : '#36536a', 1); if (k) txt(c, String(k), x0 - 6, Y(k) + 4, C.m, 11, 'right'); }
  txt(c, t('g0') + ' →', X(5.2), H - 8, C.m, 11, 'right'); txt(c, '↑ ' + t('g1'), x0 - 22, 13, C.m, 11);
  r.seen.forEach(function (s) {
    var v = M.V[s]; arrow(c, X(0), Y(0), X(v[0]), Y(v[1]), COL[s], 1.3);
    if (!v[1]) txt(c, tok(s), X(v[0]), y0 + 29, COL[s], 12, 'center'); else txt(c, tok(s), X(v[0]) + (s === 4 ? 2 : 7), Y(v[1]) + (s === 2 ? 14 : -6), COL[s], 12, s === 4 ? 'center' : 'left');
  });
  c.fillStyle = COL[M.IT]; if (r.seen.indexOf(M.IT) >= 0) { c.beginPath(); c.arc(X(0), Y(0), 4, 0, 7); c.fill(); }
  if (stage < 4) return;
  var p = [0, 0];
  r.seen.forEach(function (s) { var q = [p[0] + r.w[s] * M.V[s][0], p[1] + r.w[s] * M.V[s][1]]; arrow(c, X(p[0]), Y(p[1]), X(q[0]), Y(q[1]), COL[s], 5); p = q; });
  if (stage < 5) return;
  c.fillStyle = '#fff'; c.beginPath(); c.arc(X(p[0]), Y(p[1]), 5.5, 0, 7); c.fill(); txt(c, t('s2cvOut') + ' (' + pair(r.o, 2) + ')', X(p[0]), Y(p[1]) - 26, '#fff', 12, 'center');
}
function go(k) { walk.k = Math.max(0, Math.min(moves(), k)); renderWalk(); }

/* ---------------- step 3: the matrix ---------------- */
var grid = { mask: true, filled: M.N, a: M.IT, b: 0 }, cellsBuilt = '';
function buildGrid() {
  var lang = document.documentElement.lang; if (cellsBuilt === lang) return; cellsBuilt = lang;
  html('s3-tab', tab('fix grid3', t('s3tabC'), [''].concat(M.ALL.map(function (j) { return '<span class="w' + j + '">' + tok(j) + '</span>'; })), M.ALL.map(function (i) { return '<tr>' + word(i) + M.ALL.map(function (j) { return '<td><button type="button" data-a="' + i + '" data-b="' + j + '"></button></td>'; }).join('') + '</tr>'; })));
  $('s3-tab').querySelectorAll('button').forEach(function (b) { b.addEventListener('click', function () { grid.a = +b.dataset.a; grid.b = +b.dataset.b; renderGrid(); }); });
}
function renderGrid() {
  buildGrid();
  var A = M.matrix(grid.mask), n = grid.filled;
  $('s3-tab').querySelectorAll('button').forEach(function (b) {
    var i = +b.dataset.a, j = +b.dataset.b, on = i < n, hid = grid.mask && j > i, v = A[i][j];
    b.disabled = !on; b.textContent = !on ? '' : hid ? '–' : num(100 * v, 1); b.style.background = on && !hid ? 'rgba(66,160,210,' + (0.1 + 0.75 * v).toFixed(3) + ')' : 'transparent';
    b.setAttribute('aria-pressed', String(on && i === grid.a && j === grid.b)); b.setAttribute('aria-label', on ? t('s3cellA', { a: tok(i), b: tok(j), p: pct(v) }) : tok(i) + ', ' + tok(j));
  });
  $('s3-mask').textContent = t(grid.mask ? 's3MaskOn' : 's3MaskOff'); $('s3-mask').setAttribute('aria-pressed', String(grid.mask));
  $('s3-next').disabled = n >= M.N; $('s3-clear').disabled = n === 0;
  if (!n) { html('s3-calc', t('s3empty', { w: tok(0) })); html('s3-ro', '0 / 5'); return; }
  var i = grid.a, j = grid.b, r = M.attend(i, grid.mask ? M.before(i) : M.ALL);
  html('s3-calc', grid.mask && j > i ? t('s3cellM', { a: tok(i), b: tok(j) }) : t('s3cell', { a: tok(i), b: tok(j), s: num(r.s[j]), h: num(r.z[j]), e: num(r.raised[j], 2), tot: num(r.total, 2), p: pct(r.w[j]) }));
  var top = leaders(r.w), key = r.seen.length === 1 ? 's3ro1' : top.length > 1 ? 's3roT' : 's3ro';
  html('s3-ro', t(key, { n: n, w: tok(i), k: r.seen.length, top: names(top), p: pct(r.w[top[0]]) }));
}

/* ---------------- step 4: coin tosses ---------------- */
var coin = { seed: 1 }, studies = {};
function renderCoins() {
  var d = M.DIMS[+$('s4-e').value], g = M.draw(d, coin.seed), s = studies[d] || (studies[d] = M.study(d)), rt = Math.sqrt(d);
  $('s4-e-v').textContent = d;
  var cv = $('s4-cv'), c = fit(cv), W = cv._w, x0 = 34, x1 = W - 34, mid = 122, half = 88, i;
  var top = Math.max(2.4 * rt, Math.max.apply(null, g.paths.map(function (p) { return Math.max.apply(null, p.map(Math.abs)); }))) * 1.04;
  var X = function (n) { return x0 + (x1 - x0) * n / d; }, Y = function (v) { return mid - half * v / top; };
  txt(c, t('s4cvA'), 8, 16, C.ink, 12); line(c, [[x0, mid], [x1, mid]], '#36536a', 1); txt(c, '0', x0 - 7, mid + 4, C.m, 11, 'right');
  g.paths.forEach(function (p, k) { line(c, p.map(function (v, n) { return [X(n), Y(v)]; }), COL8[k], 1.6); c.fillStyle = COL8[k]; c.beginPath(); c.arc(X(d), Y(p[d]), 3, 0, 7); c.fill(); });
  [1, -1].forEach(function (sg) { var pts = []; for (i = 0; i <= 60; i++) pts.push([X(d * i / 60), Y(sg * Math.sqrt(d * i / 60))]); line(c, pts, '#fff', 1.6, [5, 4]); txt(c, (sg > 0 ? '+' : '−') + rt, x1 + 6, Y(sg * rt) + 4, '#fff', 11); });
  txt(c, '0', x0, 228, C.m, 11, 'center'); txt(c, String(d), x1, 228, C.m, 11, 'center'); txt(c, t('s4cvX'), (x0 + x1) / 2, 228, C.m, 11, 'center');
  [[t('s4cvB'), g.raw, 256], [t('s4cvC'), g.scaled, 350]].forEach(function (b) {
    var y = b[2], h = 58, bw = (W - 16) / M.KEYS8; txt(c, b[0], 8, y - 6, C.ink, 12); c.fillStyle = '#101a25'; c.fillRect(8, y, W - 16, h);
    b[1].forEach(function (v, k) { c.fillStyle = COL8[k]; c.fillRect(8 + k * bw + 3, y + h - v * h, bw - 6, Math.max(1, v * h)); txt(c, num(100 * v) + '%', 8 + (k + 0.5) * bw, y + h + 13, C.m, 10, 'center'); });
  });
  html('s4-ro', d === 1 ? t('s4roT1', { raw: num(100 * s.raw) + '%' }) : t('s4roT', { d: d, r: rt, sp: num(s.spread, 1), raw: num(100 * s.raw) + '%', sc: num(100 * s.scaled) + '%', gr: num(s.reactRaw, 2), gs: num(s.reactScaled, 2) }));
}

/* ---------------- step 5: two heads ---------------- */
var headWord = M.IT;
function renderHeads() {
  var i = headWord, seen = M.before(i), r = [M.attend(i, seen), M.attend(i, seen, M.Q2)];
  pickRow('s5-tok', i, function (w) { headWord = w; renderHeads(); });
  html('s5-tab', '<div class="two">' + r.map(function (h, k) { return '<div><h4>' + t('s5h', { i: k + 1, q: pair(h.q) }) + '</h4>' + tab('', '', null, seen.map(function (s) { return '<tr>' + word(s) + bar(h.w[s], s) + '</tr>'; })) + '</div>'; }).join('') + '</div>');
  html('s5-ro', t(i === 0 ? 's5one' : 's5ro', { w: tok(i), a: pair(r[0].o, 2), b: pair(r[1].o, 2) }));
}

/* ---------------- step 6: word order ---------------- */
function renderOrder() {
  var m = +$('s6-m').value / 20, r = [M.ordered([0, 1, 2], m), M.ordered([2, 1, 0], m)];
  $('s6-m-v').textContent = short(m);
  html('s6-tab', '<div class="two">' + r.map(function (h, k) {
    return '<div><h4>' + t(k ? 's6colB' : 's6colA') + '</h4>' + tab('', '', [t('hWord'), 'z', t('hShare')], h.seq.map(function (s, p) { return '<tr>' + word(s) + '<td>' + num(h.z[p], 2) + '</td>' + bar(h.w[p], s) + '</tr>'; })) + '<p class="out">' + t('s6o', { o: pair(h.o, 2) }) + '</p></div>';
  }).join('') + '</div>');
  html('s6-ro', m === 0 ? t('s6ro0', { a: pair(r[0].o, 2) }) : t('s6ro', { a: pair(r[0].o, 2), b: pair(r[1].o, 2) }));
}

/* ---------------- wiring ---------------- */
function canvases() { renderArrows(); renderWalk(); renderCoins(); }
function renderAll() { renderWish(); renderSoft(); renderGrid(); renderHeads(); renderOrder(); canvases(); }
var pend = 0;
function sched() { if (!pend) pend = requestAnimationFrame(function () { pend = 0; canvases(); }); }
function on(id, ev, fn) { $(id).addEventListener(ev, fn); }
function init() {
  buildWish(); initLang();
  on('s0-reset', 'click', function () { wish = M.Q[M.IT].slice(); renderWish(); });
  on('s0-rot', 'input', renderArrows); on('s0-mul', 'input', renderArrows);
  on('s0-areset', 'click', function () { $('s0-rot').value = 45; $('s0-mul').value = 100; renderArrows(); });
  on('s1-b', 'input', renderSoft); on('s1-c', 'input', renderSoft);
  on('s1-reset', 'click', function () { $('s1-b').value = 4; $('s1-c').value = 0; renderSoft(); });
  on('s2-back', 'click', function () { go(walk.k - 1); }); on('s2-next', 'click', function () { go(walk.k + 1); });
  on('s2-end', 'click', function () { go(moves()); }); on('s2-reset', 'click', function () { walk = { i: M.IT, k: 0 }; renderWalk(); });
  on('s3-mask', 'click', function () { grid.mask = !grid.mask; renderGrid(); });
  on('s3-clear', 'click', function () { grid.filled = 0; renderGrid(); });
  on('s3-next', 'click', function () { grid.a = grid.filled; grid.b = 0; grid.filled = Math.min(M.N, grid.filled + 1); renderGrid(); });
  on('s4-e', 'input', renderCoins); on('s4-again', 'click', function () { coin.seed += 1; renderCoins(); });
  on('s4-reset', 'click', function () { $('s4-e').value = 1; coin.seed = 1; renderCoins(); });
  on('s6-m', 'input', renderOrder);
  document.querySelectorAll('[data-lang]').forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); }); });
  window.addEventListener('langchange', renderAll); window.addEventListener('resize', sched);
  var links = [].slice.call(document.querySelectorAll('.step-nav a'));
  if (window.IntersectionObserver) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); }); }); }, { rootMargin: '-30% 0px -60%' });
    document.querySelectorAll('.step').forEach(function (s) { io.observe(s); });
  }
  renderAll(); window.__pageReady = true;
}
init();
})();
