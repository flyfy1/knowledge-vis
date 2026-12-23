/* Why concurrent programs break: i18n runtime, wiring and drawing. All visible text comes from copy.*.js. */
(() => {
'use strict';
const M = window.ConcurrencyModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dim: '#3a4254' };
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';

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
/* sentences that are filled at run time mark their key phrase as *…* */
const em = s => s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
const plain = s => s.replace(/\*|<\/?em>/g, '');
const fmt = M.fmt;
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

/* ───────── canvases, drawn only on screen and only when something changed ───────── */
function fit(cv) {
  const r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
  const W = Math.max(1, Math.round(r.width * d)), H = Math.max(1, Math.round(r.height * d));
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.font = FONT; c.textBaseline = 'middle';
  c.clearRect(0, 0, r.width, r.height);
  return { c, w: r.width, h: r.height };
}
const sims = [];
let queued = false;
function flush() { queued = false; for (const s of sims) if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
function kick() { if (!queued) { queued = true; requestAnimationFrame(flush); } }
const io = new IntersectionObserver(es => { es.forEach(e => { const s = sims.find(x => x.cv === e.target); if (s) { s.vis = e.isIntersecting; s.dirty = true; } }); kick(); }, { rootMargin: '60px' });
function reg(cv, draw) { const s = { cv, draw, vis: false, dirty: true }; sims.push(s); io.observe(cv); return () => { s.dirty = true; kick(); }; }
window.addEventListener('resize', () => { sims.forEach(s => { s.dirty = true; }); kick(); });
langHooks.push(kick);

const put = (sel, s) => { const e = $(sel); if (e.textContent !== s) e.textContent = s; };
const say = (sel, s) => { const e = $(sel), h = em(s); if (e.__h !== h) { e.innerHTML = h; e.__h = h; } };
const num = id => Number(document.getElementById(id).value);
const setR = (id, max, v) => { const e = document.getElementById(id); e.max = max; e.value = v; };
const radio = name => document.querySelector(`input[name="${name}"]:checked`).value;
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));
/* a trace: rows {t: colour class 0–2, who, text, note}, the first n of them done */
function trace(sel, rows, n) {
  $(sel).innerHTML = rows.map((r, i) => `<li class="t${r.t}${i >= n ? ' fut' : i === n - 1 ? ' now' : ''}"><b>${r.who}</b><span>${em(r.text)}${r.note ? `<small>${r.note}</small>` : ''}</span></li>`).join('');
}
const yes = (sel, good, a, b) => { const e = $(sel); e.textContent = good ? a : b; e.className = good ? 'n' : 'r'; };

/* ───────── ch1: count every interleaving ───────── */
(() => {
  const cv = $('#i1Cv'), PS = [1e-6, 1e-5, 1e-4, 1e-3, 1e-2, 0.1, 0.5];
  let order = '', R = null, sc = '', k = 1;
  const pct = p => { const v = p * 100; return t('u.pct', { v: v === 0 ? '0' : v < 0.01 ? v.toFixed(Math.min(8, Math.ceil(-Math.log10(v)) + 1)).replace(/0+$/, '') : v < 10 ? String(+v.toFixed(2)) : fmt(v, 0) }); };
  const opText = s => {
    const v = { x: s.before.mem.x, m: s.t + 1, r: s.s.reg[s.t] };
    let o = s.op;
    if (o === 'check') o = s.s.reg[s.t] ? 'checkY' : 'checkN';
    if (o === 'put') o = s.before.reg[s.t] ? 'putY' : 'putN';
    return t('op.' + o, v);
  };
  function sync() {
    const run = M.runOrder(sc, k, order), p = PS[num('i1P')], q = M.failProb(sc, k, p), n = M.runsFor95(q);
    document.getElementById('i1K').disabled = sc === 'stale' || sc === 'cross';
    put('#i1Ko', sc === 'stale' || sc === 'cross' ? '—' : String(k)); put('#i1Po', pct(p));
    put('#i1T', fmt(R.total)); put('#i1Bad', fmt(R.bad)); put('#i1Pr', q ? pct(q) : t('u.never')); put('#i1N', isFinite(n) ? fmt(n) : t('u.none'));
    $('#i1A').disabled = !run.can[0]; $('#i1B').disabled = !run.can[1]; $('#i1F').disabled = !R.bad; $('#i1R').disabled = !order;
    trace('#i1Log', run.trace.map(s => ({ t: s.t, who: t(s.t ? 'u.B' : 'u.A'), text: opText(s) })), run.trace.length);
    $('#i1Log').hidden = !run.trace.length;
    const end = t('ch1.end.' + sc, { x: run.s.mem.x, w: sc === 'stale' ? 2 : 2 * k });
    const bl = run.blocked.indexOf(true);
    say('#i1Say', !order ? t('ch1.say.start', { total: fmt(R.total), bad: fmt(R.bad) }) : run.jam ? t('ch1.say.jam') : run.done ? t(run.bad ? 'ch1.say.bad' : 'ch1.say.ok', { end })
      : t('ch1.say.mid', { who: bl >= 0 ? t('ch1.say.block', { t: t(bl ? 'u.B' : 'u.A') }) : t('ch1.say.free') }));
    dirty();
  }
  const dirty = reg(cv, () => {
    const { c, w, h } = fit(cv), L = 34, T = 34, B = h - 34, Rt = w - 18, n0 = R.n0, n1 = R.n1;
    const s = Math.min((Rt - L) / n0, (B - T) / n1), ox = L + (Rt - L - s * n0) / 2, X = i => ox + i * s, Y = j => B - j * s, rad = Math.max(2.5, Math.min(9, s * 0.2));
    c.strokeStyle = C.line; c.lineWidth = 1;
    for (let i = 0; i <= n0; i++) for (let j = 0; j <= n1; j++) {
      const a = R.cells.has(i + ',' + j);
      if (i < n0 && a && R.cells.has((i + 1) + ',' + j)) { c.beginPath(); c.moveTo(X(i), Y(j)); c.lineTo(X(i + 1), Y(j)); c.stroke(); }
      if (j < n1 && a && R.cells.has(i + ',' + (j + 1))) { c.beginPath(); c.moveTo(X(i), Y(j)); c.lineTo(X(i), Y(j + 1)); c.stroke(); }
    }
    const P = [[0, 0]]; for (const ch of order) { const [i, j] = P[P.length - 1]; P.push(ch === 'A' ? [i + 1, j] : [i, j + 1]); }
    c.strokeStyle = C.gold; c.lineWidth = 3.5; c.lineJoin = 'round'; c.beginPath(); P.forEach(([i, j], q) => (q ? c.lineTo(X(i), Y(j)) : c.moveTo(X(i), Y(j)))); c.stroke();
    for (let i = 0; i <= n0; i++) for (let j = 0; j <= n1; j++) {
      const o = R.cells.get(i + ',' + j);
      c.beginPath(); c.arc(X(i), Y(j), rad, 0, 7);
      if (!o) { c.strokeStyle = C.dim; c.lineWidth = 1; c.stroke(); continue; }
      const f = o.bad / o.through, mix = (a, b) => Math.round(a + (b - a) * f);
      c.fillStyle = `rgb(${mix(122, 240)},${mix(214, 122)},${mix(160, 109)})`; c.fill();
      if (o.jam) { c.strokeStyle = C.red; c.lineWidth = 2; c.beginPath(); c.arc(X(i), Y(j), rad + 4, 0, 7); c.stroke(); }
    }
    const [pi, pj] = P[P.length - 1];
    c.strokeStyle = C.gold; c.lineWidth = 2.5; c.beginPath(); c.arc(X(pi), Y(pj), rad + 2, 0, 7); c.stroke();
    c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch1.cv.x'), Rt, h - 10); c.textAlign = 'left'; c.fillText(t('ch1.cv.y'), 8, 13);
  });
  function load() { sc = radio('i1s'); k = sc === 'stale' || sc === 'cross' ? 1 : num('i1K'); R = M.interleave(sc, k); order = ''; sync(); }
  onRadio('i1s', load); onIn(['i1K'], load); onIn(['i1P'], sync);
  $('#i1A').addEventListener('click', () => { order += 'A'; sync(); }); $('#i1B').addEventListener('click', () => { order += 'B'; sync(); });
  $('#i1R').addEventListener('click', () => { order = ''; sync(); }); $('#i1F').addEventListener('click', () => { order = M.failingOrder(sc, k).order; sync(); });
  langHooks.push(sync); load();
})();

/* ───────── ch2: entry protocols, searched exhaustively ───────── */
(() => {
  const sync = () => {
    const v = radio('i2v'), r = M.protocol(v), n = r.trace.length, i = num('i2I');
    for (const [id, good] of [['i2M', r.mutex], ['i2P', r.progress], ['i2O', r.alone]]) yes('#' + id, good, t('u.yes'), t('u.no'));
    put('#i2S', fmt(r.states));
    $('#i2Box').hidden = !n; put('#i2Io', t('u.step', { i, n }));
    trace('#i2Log', r.trace.map(x => ({ t: x.label.t, who: t(x.label.t ? 'u.B' : 'u.A'), text: t('ch2.op.' + x.label.op) })), i);
    say('#i2Say', t('ch2.say.' + r.kind, { n: fmt(r.states), k: n, b: fmt(r.nBoth) }));
  };
  const load = () => { const n = M.protocol(radio('i2v')).trace.length; setR('i2I', n || 1, n || 1); sync(); };
  onRadio('i2v', load); onIn(['i2I'], sync); langHooks.push(sync); load();
})();

/* ───────── ch3: bounded buffer with condition variables ───────── */
(() => {
  let r = null;
  const name = i => (i < r.o.np ? 'P' + (i + 1) : 'C' + (i - r.o.np + 1));
  const sync = () => {
    const n = r.trace.length, i = num('i3I');
    put('#i3Po', String(r.o.np)); put('#i3Co', String(r.o.nc)); put('#i3Ko', String(r.o.cap));
    yes('#i3E', !r.error, t('ch3.r.no'), t('ch3.r.yes')); yes('#i3Z', !r.asleep, t('ch3.r.no'), t('ch3.r.yes')); put('#i3S', fmt(r.states));
    $('#i3Box').hidden = !n; put('#i3Io', t('u.step', { i, n }));
    trace('#i3Log', r.trace.map(x => {
      const l = x.label, op = l.op === 'spurious' ? 'spurious' : l.op + (l.p ? 'P' : 'C');
      const w = l.wake && l.wake.length ? t('ch3.wake', { w: l.wake.map(name).join(', ') }) : '';
      return { t: l.p ? 2 : (l.i - r.o.np) % 2, who: name(l.i), text: t('ch3.op.' + op, { w }), note: t('ch3.shelf', { b: x.s.b }) };
    }), i);
    say('#i3Say', t('ch3.say.' + (r.kind === 'asleep' && r.o.spurious ? 'asleepSpur' : r.kind), { n: fmt(r.states), k: n }));
  };
  const load = () => {
    r = M.buffer({ np: num('i3P'), nc: num('i3C'), cap: num('i3K'), recheck: radio('i3c') === 'while', sig: radio('i3s'), spurious: $('#i3U').checked });
    setR('i3I', r.trace.length || 1, r.trace.length || 1); sync();
  };
  onRadio('i3c', load); onRadio('i3s', load); onIn(['i3P', 'i3C', 'i3K'], load); $('#i3U').addEventListener('change', load);
  onIn(['i3I'], sync); langHooks.push(sync); load();
})();

/* ───────── ch4: dining philosophers ───────── */
(() => {
  const cv = $('#i4Cv'), HS = [0.05, 0.1, 0.2, 0.5, 1];
  let r = null, N = 5, h = 1, mode = 'naive';
  const sig = v => { if (v < 1000) return fmt(v); const k = Math.pow(10, Math.floor(Math.log10(v)) - 2); return fmt(Math.round(v / k) * k); };
  const sync = () => {
    put('#i4No', String(N)); put('#i4Ho', t('u.pct', { v: fmt(h * 100) }));
    const half = isFinite(r.half) ? t('u.ticks', { v: sig(r.half) }) : t('u.never');
    put('#i4Half', half); put('#i4P', t('u.pct', { v: fmt(r.at(1000) * 100, r.at(1000) > 0 && r.at(1000) < 0.995 ? 1 : 0) })); put('#i4S', fmt(r.states)); put('#i4D', fmt(r.nDead));
    say('#i4Say', t('ch4.say.' + mode, { n: N, h: fmt(h * 100), half, s: fmt(r.states) }));
    dirty();
  };
  const dirty = reg(cv, () => {
    const { c, w, h: H } = fit(cv), L = 46, Rt = w - 18, T = 30, B = H - 44, X = e => L + (Rt - L) * e / 8, Y = p => B - (B - T) * p;
    c.lineWidth = 1; c.strokeStyle = C.grid; c.fillStyle = C.mute;
    for (const p of [0, 0.5, 1]) { c.beginPath(); c.moveTo(L, Y(p)); c.lineTo(Rt, Y(p)); c.stroke(); c.textAlign = 'right'; c.fillText(p * 100 + '%', L - 6, Y(p)); }
    for (let e = 0; e <= 8; e += 2) { c.beginPath(); c.moveTo(X(e), T); c.lineTo(X(e), B); c.stroke(); c.textAlign = e === 8 ? 'right' : 'center'; c.fillText('10' + '⁰¹²³⁴⁵⁶⁷⁸'[e], X(e) + (e === 8 ? 6 : 0), B + 13); }
    c.textAlign = 'left'; c.fillText(t('ch4.cv.y'), 8, 13); c.textAlign = 'right'; c.fillText(t('ch4.cv.x'), Rt, H - 11);
    if (isFinite(r.half)) { const x = X(Math.log10(Math.max(1, r.half))); if (x <= Rt) { c.strokeStyle = C.gold; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(x, T); c.lineTo(x, B); c.stroke(); c.setLineDash([]); } }
    c.strokeStyle = r.nDead ? C.red : C.green; c.lineWidth = 2.8; c.beginPath();
    for (let e = 0; e <= 8.001; e += 0.04) { const y = Y(r.at(Math.pow(10, e))); e ? c.lineTo(X(e), y) : c.moveTo(X(e), y); }
    c.stroke();
  });
  const load = () => { N = num('i4N'); h = HS[num('i4H')]; mode = radio('i4m'); r = M.philoCurve(N, mode, h); sync(); };
  onRadio('i4m', load); onIn(['i4N', 'i4H'], load); langHooks.push(sync); load();
})();

/* ───────── ch5: ABA on a stack ───────── */
(() => {
  const memo = {};
  let r = null, mode = 'plain';
  const sync = () => {
    const n = r.trace.length, i = num('i5I'), s = i ? r.trace[i - 1].s : M.abaInit();
    put('#i5Io', t('u.step', { i, n })); put('#i5T', fmt(r.total)); put('#i5B', fmt(r.bad)); put('#i5U', fmt(r.uaf));
    const node = x => `<i${s.free.includes(x) ? ' class="x"' : ''}>${x}</i>`, ch = M.chain(s);
    $('#i5Viz').innerHTML = `<div class="row"><span class="tp">${t('ch5.top')}</span>${ch.map(x => `<span class="ar">→</span>${node(x)}`).join('')}</div>` +
      `<div class="row"><span class="fl">${s.free.length ? t('ch5.freed') : t('ch5.nofreed')}</span>${s.free.map(node).join('')}</div>`;
    trace('#i5Log', r.trace.map(x => ({ t: x.label.t, who: t('ch5.who', { t: x.label.t + 1 }), text: t('ch5.op.' + x.label.op, x.label) })), i);
    say('#i5Say', t('ch5.say.' + mode, { total: fmt(r.total), bad: fmt(r.bad), uaf: fmt(r.uaf) }));
  };
  const load = () => { mode = radio('i5m'); r = memo[mode] || (memo[mode] = M.aba(mode)); setR('i5I', r.trace.length, r.trace.length); sync(); };
  onRadio('i5m', load); onIn(['i5I'], sync); langHooks.push(sync); load();
})();

/* ───────── ch6: linearization points on a queue history ───────── */
(() => {
  const cv = $('#i6Cv'), START = { h1: [25, 15, 53, 73, 94], h2: [15, 45, 66], h3: [70, 53], h4: [12, 26, 60, 74] };
  let H = null, id = 'h1', pts = [], lin = null;
  const opT = o => t(o.k === 'E' ? 'ch6.cv.e' : 'ch6.cv.d', { v: o.v });
  const sync = () => {
    const y = M.byPoints(H, pts);
    for (let i = 0; i < 5; i++) { $('#i6L' + i).hidden = i >= H.length; if (i < H.length) put('#i6N' + i, t('ch6.ctl.pt', { p: H[i].p, o: opT(H[i]) })); }
    put('#i6You', y.seq.map(i => opT(H[i])).join(' → '));
    yes('#i6V', y.ok, t('ch6.r.ok'), t('ch6.r.bad')); put('#i6C', `${lin.found.length} / ${lin.tried}`);
    say('#i6Say', y.ok ? t('ch6.say.ok') : t(lin.ok ? 'ch6.say.no' : 'ch6.say.never', { v: H[y.at].v, n: lin.tried }));
    dirty();
  };
  const dirty = reg(cv, () => {
    const { c, w, h } = fit(cv), ps = [...new Set(H.map(o => o.p))].sort(), L = 26, Rt = w - 12, X = v => L + (Rt - L) * v / 100, rowH = (h - 40) / ps.length;
    const bad = M.byPoints(H, pts).at;
    ps.forEach((p, i) => { const y = 14 + rowH * (i + 0.5); c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(p, 8, y); c.strokeStyle = C.grid; c.lineWidth = 1; c.beginPath(); c.moveTo(L, y); c.lineTo(Rt, y); c.stroke(); });
    H.forEach((o, i) => {
      const y = 14 + rowH * (ps.indexOf(o.p) + 0.5), a = X(o.a), b = X(o.b === null ? 100 : o.b), col = o.k === 'E' ? C.cyan : C.violet;
      c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.moveTo(a, y - 8); c.lineTo(a, y + 8); c.moveTo(a, y); c.lineTo(b, y); if (o.b !== null) { c.moveTo(b, y - 8); c.lineTo(b, y + 8); } c.stroke();
      c.fillStyle = C.ink; c.textAlign = 'center'; const tw = c.measureText(opT(o)).width / 2, cx = Math.max(L + tw, Math.min(Rt - tw, (a + b) / 2)); c.fillText(opT(o), cx, y - 17);
      c.fillStyle = i === bad ? C.red : C.gold; c.beginPath(); c.arc(X(pts[i]), y, 6, 0, 7); c.fill();
      c.strokeStyle = i === bad ? C.red : C.gold; c.lineWidth = 1; c.setLineDash([2, 4]); c.beginPath(); c.moveTo(X(pts[i]), y); c.lineTo(X(pts[i]), h - 24); c.stroke(); c.setLineDash([]);
    });
    c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch6.cv.t'), Rt, h - 10);
  });
  const load = () => {
    id = radio('i6h'); H = M.HIST[id]; pts = START[id].slice(); lin = M.linearize(H);
    H.forEach((o, i) => { const e = $('#i6R' + i); e.min = o.a; e.max = o.b === null ? 100 : o.b; e.value = pts[i]; });
    sync();
  };
  onRadio('i6h', load);
  for (let i = 0; i < 5; i++) onIn(['i6R' + i], () => { if (i < H.length) { pts[i] = num('i6R' + i); sync(); } });
  langHooks.push(sync); load();
})();

applyLang();
window.__essayReady = true;
})();
