/* From a truth table to an ALU: i18n runtime, wiring and drawing. All visible text comes from copy.*.js
   (generated from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials
   (figures/dg-*.html). The runtime head follows computing/ml/how-pretraining-works/app.js. */
(() => {
'use strict';
const M = window.AluModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dimfill: '#3a4254' };
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';
const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ───────── language ───────── */
const LS = 'knowledge-lang';
let memLang = null;
function readLang() { try { return localStorage.getItem(LS); } catch (e) { return memLang; } }
function writeLang(v) { memLang = v; try { localStorage.setItem(LS, v); } catch (e) { /* in-memory fallback */ } }
let lang = readLang();
if (lang !== 'zh' && lang !== 'en') lang = /^zh/i.test(navigator.language || '') ? 'zh' : 'en';
const enStub = !COPY.en || document.documentElement.dataset.langEn === 'stub';
const hasLang = l => !!COPY[l] && !(l === 'en' && enStub);
const effLang = () => (hasLang(lang) ? lang : 'zh');
function t(key, vars) {
  const L = effLang();
  let s = (COPY[L] && COPY[L][key] != null) ? COPY[L][key] : (COPY.zh && COPY.zh[key] != null ? COPY.zh[key] : key);
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => vars[k] != null ? vars[k] : m);
  return s;
}
const fmt = (x, d) => M.fmt(x, d);
const langHooks = [];
function applyLang() {
  document.documentElement.lang = effLang() === 'zh' ? 'zh-CN' : 'en';
  document.title = t('doc.title');
  const md = document.querySelector('meta[name=description]');
  if (md) md.content = t('doc.desc');
  $$('[data-i18n]').forEach(e => { e.textContent = t(e.dataset.i18n); });
  $$('[data-i18n-html]').forEach(e => { e.innerHTML = t(e.dataset.i18nHtml); });
  $$('[data-i18n-aria]').forEach(e => { e.setAttribute('aria-label', t(e.dataset.i18nAria)); });
  $$('#langToggle button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  langHooks.forEach(f => f());
  sims.forEach(s => { s.dirty = true; });
}
$$('#langToggle button').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; writeLang(lang); applyLang(); }));

/* ───────── canvas + on-screen registry ───────── */
function fit(cv) {
  const r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
  const W = Math.max(1, Math.round(r.width * d)), H = Math.max(1, Math.round(r.height * d));
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.font = FONT; c.textBaseline = 'middle';
  c.clearRect(0, 0, r.width, r.height);
  return { c, w: r.width, h: r.height };
}
const sims = [];
const io = new IntersectionObserver(es => es.forEach(e => { for (const s of sims) if (s.cvs.includes(e.target)) { e.target.__vis = e.isIntersecting; s.vis = s.cvs.some(cv => cv.__vis); s.dirty = true; } }), { rootMargin: '60px' });
function reg(cvs, o) { o.cvs = [].concat(cvs); o.vis = false; o.dirty = true; sims.push(o); o.cvs.forEach(cv => io.observe(cv)); return o; }
window.addEventListener('resize', () => sims.forEach(s => { s.dirty = true; }));
function loop() {
  for (const s of sims) { if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));

const line = (c, pts, color, w, dash) => { c.strokeStyle = color; c.lineWidth = w || 2; c.setLineDash(dash || []); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]); };
const dot = (c, x, y, r, color) => { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const gates = v => t('u.gates', { v: fmt(v) }), delay = v => t('u.delay', { v: fmt(v) });
const bin = (x, n) => (x >>> 0).toString(2).padStart(n, '0');
const pressed = (e, on) => e.setAttribute('aria-pressed', String(on));
const click = (sel, fn) => $(sel).addEventListener('click', fn);

/* ═════════ ch2: truth table → two circuits ═════════ */
{
  const cv = $('#t1Cv'), box = $('#t1Cells'); let n = 3, on = M.PRESETS.maj.on, S = [], R = [];
  function pla(c, x, w, h, terms, title, color) {
    c.textAlign = 'left'; c.fillStyle = color; c.fillText(title, x, 14);
    const orX = x + w - 14, inv = terms.reduce((a, q) => a | q.m & ~q.v, 0), use = terms.reduce((a, q) => a | q.m, 0), rails = [];
    const st = Math.min(22, (w - 46) / (2 * n)), top = 34, bot = h - 14; const small = st < 15 ? FONT.replace('12px', '10px') : FONT;
    for (let i = 0; i < n; i++) { const b = 1 << (n - 1 - i); rails.push([b, 1, x + 8 + st * 2 * i], [b, 0, x + 8 + st * (2 * i + 1)]); }
    for (const [b, v, rx] of rails) { const live = use & b && (v ? terms.some(q => q.m & b && q.v & b) : inv & b); c.textAlign = 'center'; c.font = small; c.fillStyle = live ? C.ink : C.dimfill; c.fillText(M.NAMES[n - 1 - Math.log2(b)] + (v ? '' : '′'), rx, top); line(c, [[rx, top + 9], [rx, bot]], live ? C.mute : C.grid, 1); } c.font = FONT;
    if (!terms.length) return;
    const gap = Math.min(56, (bot - top - 18) / terms.length), y0 = top + 20 + gap / 2 - 4;
    terms.forEach((q, k) => { const y = y0 + gap * k, xs = rails.filter(([b, v]) => q.m & b && !!(q.v & b) === !!v).map(r => r[2]); if (!xs.length) return; line(c, [[xs[0], y], [orX, y]], color, 1.6); xs.forEach(px => dot(c, px, y, 3.6, color)); });
    line(c, [[orX, y0 - 5], [orX, y0 + gap * (terms.length - 1) + 5]], C.violet, 4); c.textAlign = 'center'; c.fillStyle = C.violet; c.fillText(t('ch2.cv.or'), orX, top);
  }
  const sim = reg(cv, { draw() { const { c, w, h } = fit(cv), hw = (w - 44) / 2; pla(c, 12, hw, h, S, t('ch2.cv.sop'), C.cyan); pla(c, w / 2 + 10, hw, h, R, t('ch2.cv.min'), C.gold); line(c, [[w / 2, 12], [w / 2, h - 12]], C.line, 1); } });
  function build() {
    box.textContent = '';
    for (let r = 0; r < 1 << n; r++) { const b = document.createElement('button'); b.type = 'button'; b.className = 'cell'; b.append(bin(r, n), document.createElement('b')); b.addEventListener('click', () => { on = (on ^ 1 << r) >>> 0; update(); }); box.append(b); }
  }
  function update() {
    [...box.children].forEach((b, r) => { const v = on >>> r & 1; pressed(b, v === 1); b.lastChild.textContent = v; });
    S = M.sop(n, on); R = M.minimise(n, on); const a = M.cost(S).gates, b = M.cost(R).gates, k = S.length;
    $$('#t1Pre button').forEach(e => { const p = M.PRESETS[e.dataset.pre]; pressed(e, p.n === n && p.on === on); });
    put('#t1Ro', t('u.of', { v: k, n: 1 << n })); put('#t1Rs', gates(a)); put('#t1Rm', gates(b)); put('#t1Re', M.exprText(n, R));
    putHTML('#t1Say', t(k === 0 || k === 1 << n ? 'ch2.say.const' : a === b ? 'ch2.say.same' : 'ch2.say.save', { a: gates(a), b: gates(b), p: fmt((1 - b / a) * 100) }));
    sim.dirty = true;
  }
  function load(k) { const p = M.PRESETS[k]; n = p.n; on = p.on; document.querySelector(`input[name="t1N"][value="${n}"]`).checked = true; build(); update(); }
  onRadio('t1N', () => { const m = Number(radio('t1N')); on = m > n ? (on | on << 8) >>> 0 : on & 255; n = m; build(); update(); });
  $$('#t1Pre button').forEach(e => e.addEventListener('click', () => load(e.dataset.pre)));
  build(); langHooks.push(update); update();
}

/* ═════════ ch3: Karnaugh map ═════════ */
{
  const map = $('#k2Map'), COL = [C.gold, C.cyan, C.violet, C.green, C.red, '#f5a3d0', '#9fb4ff', '#d8d36a'], cells = {}; let P, sel, groups, key, msg;
  const head = s => { const e = document.createElement('span'); e.className = 'kh'; e.textContent = s; map.append(e); };
  head('AB╲CD'); M.GRAY.forEach(g => head(bin(g, 2)));
  for (let i = 0; i < 4; i++) { head(bin(M.GRAY[i], 2)); for (let j = 0; j < 4; j++) { const r = M.cellRow(i, j), b = document.createElement('button'), s = document.createElement('span'), d = document.createElement('span'); d.className = 'dots'; b.type = 'button'; b.className = 'kcell'; b.append(s, d); b.addEventListener('click', () => { sel ^= 1 << r; msg = null; update(); }); map.append(b); cells[r] = b; } }
  const txt = q => M.termText(4, q);
  function load(k) { key = k; P = M.KMAPS[k]; sel = 0; msg = null; groups = k === 'corners' ? [M.groupTerm(4, M.bitsOf([0, 2, 8, 10]))] : []; update(); }
  function update() {
    const cov = groups.reduce((a, q) => a | M.termSet(4, q), 0), need = M.pop(P.on), left = M.pop(P.on & ~cov), mine = M.cost(groups).gates, best = M.cost(M.minimise(4, P.on, P.dc)).gates;
    for (const r in cells) { const b = cells[r], v = P.dc >> r & 1 ? '×' : String(P.on >> r & 1); b.firstChild.textContent = v; b.classList.toggle('on', v === '1'); pressed(b, (sel >> r & 1) === 1); b.setAttribute('aria-label', t('ch3.cell.aria', { r: bin(+r, 4), v })); b.lastChild.replaceChildren(...groups.map((q, i) => [q, i]).filter(([q]) => M.covers(q, +r)).map(([, i]) => { const e = document.createElement('i'); e.style.background = COL[i % COL.length]; return e; })); }
    $('#k2List').replaceChildren(...groups.map((q, i) => { const b = document.createElement('button'), d = document.createElement('i'); b.type = 'button'; b.className = 'btn grp'; d.style.background = COL[i % COL.length]; b.append(d, txt(q) + '  ×'); b.setAttribute('aria-label', t('ch3.del', { t: txt(q) })); b.addEventListener('click', () => { groups.splice(i, 1); msg = null; update(); }); return b; }));
    $$('#k2Pre button').forEach(e => pressed(e, e.dataset.pre === key));
    put('#k2Rc', t('u.of', { v: need - left, n: need })); put('#k2Rm', gates(mine)); put('#k2Rb', gates(best)); put('#k2Re', groups.length ? M.exprText(4, groups) : t('na'));
    const vars = { n: left, a: gates(mine), b: gates(best), t: groups.length ? txt(groups[groups.length - 1]) : '' };
    putHTML('#k2Say', msg ? t(msg[0], msg[1]) : t(left ? (groups.length ? 'ch3.say.more' : 'ch3.say.start') : mine > best ? 'ch3.say.over' : 'ch3.say.done', vars));
  }
  click('#k2Add', () => {
    const q = M.groupTerm(4, sel);
    if (!sel) msg = ['ch3.say.none'];
    else if (sel & ~(P.on | P.dc)) msg = ['ch3.say.zero'];
    else if (!q) msg = ['ch3.say.shape', { n: M.pop(sel) }];
    else if (groups.some(g => g.m === q.m && g.v === q.v)) { msg = ['ch3.say.dup']; sel = 0; }
    else { groups.push(q); sel = 0; msg = null; }
    update();
  });
  click('#k2Clear', () => { sel = 0; msg = null; update(); }); click('#k2Reset', () => { sel = 0; groups = []; msg = null; update(); }); click('#k2Solve', () => { sel = 0; groups = M.minimise(4, P.on, P.dc); msg = null; update(); });
  $$('#k2Pre button').forEach(e => e.addEventListener('click', () => load(e.dataset.pre)));
  load('corners'); langHooks.push(update);
}

/* ═════════ ch5: carry race ═════════ */
{
  const cv = $('#r3Cv'); let n = 16, bits = null, R = null, F = null;
  const sim = reg(cv, {
    draw() {
      if (!R) return; const { c, w, h } = fit(cv), L = 40, Rt = w - 12, T = 34, B = h - 34, max = M.adder(n, 'ripple').depth, Y = v => B - (B - T) * v / max, cw = (Rt - L) / n, bw = Math.max(1.2, cw * 0.36);
      c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch5.cv.y'), 10, 14); c.textAlign = 'right'; c.fillText(t('ch5.cv.x'), Rt, h - 10);
      const step = max > 100 ? 40 : max > 40 ? 20 : max > 20 ? 10 : 4;
      for (let v = 0; v <= max; v += step) { c.textAlign = 'right'; c.fillStyle = C.mute; c.fillText(v, L - 6, Y(v)); line(c, [[L, Y(v)], [Rt, Y(v)]], C.grid, 1); }
      for (let i = 0; i < n; i++) { const x = Rt - cw * (i + .5); c.fillStyle = C.gold; c.fillRect(x - bw, Y(R.t[i]), bw - .3, B - Y(R.t[i])); c.fillStyle = C.cyan; c.fillRect(x + .3, Y(F.t[i]), bw - .3, B - Y(F.t[i])); }
      line(c, [[L, B], [Rt, B]], C.line, 1);
    }
  });
  function update() {
    const s = num('r3S'), l = num('r3L'), q = bits || M.raceBits(n, s, l); R = M.race('ripple', q.a, q.b, q.cin); F = M.race('fast', q.a, q.b, q.cin); const k = M.chain(q.a, q.b, q.cin);
    put('#r3So', bits ? t('na') : s ? t('ch5.start.col', { v: s }) : t('ch5.start.cin')); put('#r3Lo', bits ? t('na') : String(Math.min(l, n - s)));
    put('#r3Rr', delay(R.settle)); put('#r3Rf', delay(F.settle)); put('#r3Rw', R.depth + ' / ' + F.depth); put('#r3Rg', fmt(R.gates) + ' / ' + fmt(F.gates));
    putHTML('#r3Say', t(R.settle === R.depth ? 'ch5.say.worst' : R.settle <= F.settle ? 'ch5.say.easy' : 'ch5.say.mid', { k, r: R.settle, f: F.settle })); sim.dirty = true;
  }
  onRadio('r3N', () => { n = Number(radio('r3N')); bits = null; for (const id of ['r3S', 'r3L']) { const e = document.getElementById(id); e.max = n; } $('#r3S').value = Math.round(n * 3 / 16); $('#r3L').value = n / 2; update(); });
  onIn(['r3S', 'r3L'], () => { bits = null; update(); });
  click('#r3R', () => { const rnd = () => Array.from({ length: n }, () => (Math.random() < 0.5 ? 0 : 1)); bits = { a: rnd(), b: rnd(), cin: 0 }; update(); });
  langHooks.push(update); update();
}

/* ═════════ ch6: shift and add ═════════ */
{
  const cv = $('#m4Cv'); let k = 3, A = 13, B = 11, S = M.shiftAdd(A, B);
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv), L = 46, cw = Math.min(30, (w - L - 10) / 16), X = i => L + (w - L - 10 + 16 * cw) / 2 - cw * (i + .5), rh = (h - 20) / 11, Y = r => 10 + rh * (r + .5), acc = k ? S.steps[k - 1].acc : 0;
      const row = (r, v, lo, hi, col, lab) => { c.fillStyle = col; c.textAlign = 'center'; c.font = FONT.replace('12px', '600 15px'); for (let i = lo; i < hi; i++) c.fillText(v >> i & 1, X(i), Y(r)); c.font = FONT; c.textAlign = 'left'; c.fillStyle = C.mute; c.fillText(lab, 8, Y(r)); };
      row(0, A, 0, 8, C.ink, 'A'); row(1, B, 0, 8, C.cyan, 'B');
      if (k) { c.strokeStyle = C.cyan; c.lineWidth = 1.6; c.strokeRect(X(k - 1) - cw / 2 + 1, Y(1) - rh / 2 + 1, cw - 2, rh - 2); }
      line(c, [[8, 10 + rh * 2], [w - 10, 10 + rh * 2]], C.line, 1); line(c, [[8, 10 + rh * 10], [w - 10, 10 + rh * 10]], C.line, 1);
      for (let i = 0; i < k; i++) { const s = S.steps[i]; if (s.bit) row(2 + i, A << i, i, i + 8, C.gold, '×' + (1 << i)); else { row(2 + i, 0, 0, 0, C.mute, '×' + (1 << i)); c.fillStyle = C.dimfill; c.textAlign = 'center'; for (let j = i; j < i + 8; j++) c.fillText('·', X(j), Y(2 + i)); } }
      row(10, acc, 0, 16, C.green, t('ch6.cv.sum'));
    }
  });
  function update() {
    S = M.shiftAdd(A, B); const s = k ? S.steps[k - 1] : null, acc = s ? s.acc : 0;
    put('#m4Ao', String(A)); put('#m4Bo', String(B)); put('#m4Rs', t('u.of', { v: k, n: 8 })); put('#m4Ra', fmt(acc)); put('#m4Rn', t('u.of', { v: M.pop(B & (1 << k) - 1), n: S.adds })); put('#m4Rp', fmt(A * B));
    $('#m4Step').disabled = k === 8;
    putHTML('#m4Say', t(!k ? 'ch6.say.zero' : k === 8 ? 'ch6.say.done' : s.bit ? 'ch6.say.add' : 'ch6.say.skip', { a: A, b: k ? B : bin(B, 8), k: S.adds, i: k, s: k - 1, p: s ? fmt(s.part) : '', acc: fmt(acc) })); sim.dirty = true;
  }
  onIn(['m4A', 'm4B'], () => { A = num('m4A'); B = num('m4B'); k = 0; update(); });
  click('#m4Step', () => { if (k < 8) k++; update(); }); click('#m4All', () => { k = 8; update(); }); click('#m4Reset', () => { k = 0; update(); });
  langHooks.push(update); update();
}

/* ═════════ ch7: the Tiny's ALU (run on the gate netlist, not on the definition) ═════════ */
{
  const N = M.aluNet('ripple'), w = x => (x ? -1 : 0), T = $('#a5T');
  function net(op, a, b) { const inp = []; for (let i = 0; i < 8; i++) inp.push(w(a >> i & 1)); for (let i = 0; i < 8; i++) inp.push(w(b >> i & 1)); for (let i = 0; i < 3; i++) inp.push(w(op >> i & 1)); const s = N.N.run(inp); return { r: N.r.reduce((q, id, i) => q | (s[id] & 1) << i, 0), z: s[N.z] & 1, n: s[N.n] & 1, c: s[N.c] & 1 }; }
  function update() {
    const op = Number(radio('a5Op')), a = num('a5A'), b = num('a5B'), R = net(op, a, b), sub = op & 1;
    put('#a5Ao', String(a)); put('#a5Bo', String(b));
    const rows = [['A', a], ['B', b], [t('ch7.row.arith'), net(sub, a, b).r, op < 2], [t('ch7.op.2'), a & b, op === 2], [t('ch7.op.3'), a | b, op === 3], [t('ch7.op.4'), a ^ b, op === 4], [t('ch7.row.shl'), a << 1 & 255, op === 5], [t('ch7.row.shr'), a >> 1, op === 6], [t('ch7.row.pass'), b, op === 7]];
    const html = `<tr><th>${t('ch7.th.name')}</th><th>${t('ch7.th.bits')}</th><th>${t('ch7.th.val')}</th></tr>` + rows.map(([s, v, cur]) => `<tr${cur ? ' class="cur"' : ''}><td>${s}</td><td>${bin(v, 8)}</td><td>${v}</td></tr>`).join('') + `<tr class="res"><td>${t('ch7.row.res')}</td><td>${bin(R.r, 8)}</td><td>${R.r}</td></tr>`;
    if (T.__h !== html) { T.innerHTML = html; T.__h = html; }
    put('#a5Rr', String(R.r)); put('#a5Rs', String(M.signed(R.r))); put('#a5Rz', String(R.z)); put('#a5Rn', String(R.n)); put('#a5Rc', String(R.c));
    const sa = M.signed(a), sb = M.signed(b), v = { a, b, r: R.r, c: R.c, sum: a + b, sa, sb, sr: M.signed(R.r), sd: sa - sb };
    v.sg = t(v.sd === v.sr ? 'ch7.say.sgok' : 'ch7.say.sgbad', v);
    putHTML('#a5Say', t(op === 0 ? (R.c ? 'ch7.say.addc' : 'ch7.say.add') : op === 1 ? (R.z ? 'ch7.say.eq' : R.c ? 'ch7.say.ge' : 'ch7.say.lt') : op < 5 ? 'ch7.say.logic' : op === 5 ? 'ch7.say.shl' : op === 6 ? 'ch7.say.shr' : 'ch7.say.pass', v));
  }
  onRadio('a5Op', update); onIn(['a5A', 'a5B'], update); langHooks.push(update); update();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
