/* What computing is, and what can never be computed: i18n runtime, wiring and drawing. All visible text comes from
   copy.*.js (generated from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials
   in figures/. The runtime head follows computing/foundations/how-everything-becomes-bits/app.js. The one canvas
   redraws only when its inputs change and it is on screen, so reduced motion needs no special case; the "run"
   buttons animate step by step unless the reader prefers reduced motion, in which case they jump to the end. */
(() => {
'use strict';
const M = window.ComputeModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb' };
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
window.addEventListener('resize', () => { sims.forEach(s => { s.dirty = true; }); resizeHooks.forEach(f => f()); });
const resizeHooks = [];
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
const onClick = (id, fn) => document.getElementById(id).addEventListener('click', fn);
const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

/* ───────── ch2: the Turing machine stepper ───────── */
{
  const ALLOWED = { inc: /[^01]/g, add: /[^1+]/g, paren: /[^()]/g };
  const DEFAULT_IN = { inc: '1011', add: '111+11', paren: '(()())' };
  const CAP = 2000;
  let P = null, c = null, timer = null, inputs = { ...DEFAULT_IN };
  const inp = $('#c2In');
  const symText = s => (s === '_' ? t('ch2.blank') : s);
  const stName = s => (s === 'H' ? t('ch2.st.H') : s);
  function stop() { if (timer) { clearInterval(timer); timer = null; } put('#c2Run', t('ch2.btn.run')); }
  function load() {
    stop();
    const id = radio('c2p');
    P = M.preset(id);
    const editable = !!ALLOWED[id];
    inp.disabled = !editable;
    inp.value = editable ? inputs[id] : '';
    c = M.init(P.m, editable ? inputs[id] : P.input, P.head);
    rules(); render();
  }
  function rules() {
    const R = P.m.rules, rows = [];
    for (const st of Object.keys(R)) for (const sym of Object.keys(R[st])) {
      const [w, mv, nx] = R[st][sym];
      rows.push(`<tr data-k="${esc(st + '|' + sym)}"><td>${esc(st)}</td><td>${esc(symText(sym))}</td><td>${esc(symText(w))}</td><td>${esc(t('ch2.mv.' + mv))}</td><td>${esc(stName(nx))}</td></tr>`);
    }
    putHTML('#c2Rules tbody', rows.join(''));
  }
  function render() {
    const id = radio('c2p');
    put('#c2Desc', t(/^bb/.test(id) ? 'ch2.desc.bb' : 'ch2.desc.' + id));
    // tape window centred on the head, as many cells as fit
    const box = $('#c2Tape'), w = box.clientWidth || 600, n = Math.max(5, Math.floor((w + 3) / 39) - (Math.floor((w + 3) / 39) % 2 === 0 ? 1 : 0)), half = n >> 1;
    let html = '';
    for (let i = c.head - half; i <= c.head + half; i++) {
      const v = M.read(c, i), cls = (i === c.head ? 'hd ' : '') + (v === c.m.blank ? 'bl' : v === '1' ? 'one' : '');
      html += `<span class="${cls}">${esc(v === '_' ? '' : v)}</span>`;
    }
    putHTML('#c2Tape', html);
    // highlight the rule the next step will use
    const k = c.state + '|' + M.read(c, c.head);
    $$('#c2Rules tbody tr').forEach(tr => tr.classList.toggle('on', !c.halted && tr.dataset.k === k));
    put('#c2State', stName(c.state));
    put('#c2Steps', fmt(c.steps));
    put('#c2Cells', fmt(c.hi - c.lo + 1));
    put('#c2Ones', fmt(M.count(c, '1')));
    let say;
    if (c.halted) say = t('ch2.say.halt', { n: fmt(c.steps), out: esc(M.written(c) || t('na')) });
    else if (c.stuck) say = t('ch2.say.stuck', { s: esc(c.state), r: esc(symText(M.read(c, c.head))) });
    else if (c.steps >= CAP) say = t('ch2.say.cap', { n: fmt(c.steps) });
    else if (!c.last) say = t('ch2.say.ready', { s: esc(c.state), r: esc(symText(M.read(c, c.head))) });
    else { const L = c.last; say = t('ch2.say.step', { n: fmt(c.steps), s: esc(L.state), r: esc(symText(L.sym)), w: esc(symText(L.write)), m: t('ch2.mv.' + L.move), q: esc(stName(L.next)) }); }
    putHTML('#c2Say', say);
  }
  const done = () => c.halted || c.stuck || c.steps >= CAP;
  function one() { if (!done()) M.step(c); render(); if (done()) stop(); }
  function toEnd() { stop(); while (!done()) M.step(c); render(); }
  onRadio('c2p', load);
  inp.addEventListener('input', () => {
    const id = radio('c2p'); if (!ALLOWED[id]) return;
    const v = inp.value.replace(ALLOWED[id], '').slice(0, 24);
    if (v !== inp.value) inp.value = v;
    inputs[id] = v; stop(); c = M.init(P.m, v, P.head); render();
  });
  onClick('c2Step', () => { stop(); one(); });
  onClick('c2End', toEnd);
  onClick('c2Reset', () => { stop(); c = M.init(P.m, inp.disabled ? P.input : inputs[radio('c2p')], P.head); render(); });
  onClick('c2Run', () => {
    if (timer) { stop(); return; }
    if (done()) c = M.init(P.m, inp.disabled ? P.input : inputs[radio('c2p')], P.head);
    if (REDUCED) { toEnd(); return; }
    put('#c2Run', t('ch2.btn.pause'));
    timer = setInterval(one, 90);
  });
  langHooks.push(() => { rules(); render(); if (timer) put('#c2Run', t('ch2.btn.pause')); });
  resizeHooks.push(render);
  load();
}

/* ───────── ch4: SUBLEQ ───────── */
{
  const CAP = 60;
  let s = null, last = null;
  function reset() {
    s = M.subleqInit(radio('c4p'), num('c4A'), num('c4B')); last = null; render();
  }
  function render() {
    const id = radio('c4p');
    put('#c4Ao', String(num('c4A'))); put('#c4Bo', String(num('c4B')));
    const hot = s.halted ? -9 : s.ip;
    let html = '';
    s.mem.forEach((v, i) => {
      const isCode = i < s.code, nm = s.names[i];
      const cls = [isCode ? 'code' : 'data', i >= hot && i < hot + 3 ? 'ip' : '', last && last.b === i ? 'chg' : ''].join(' ');
      html += `<span class="${cls}"><em>${i}${nm ? ' · ' + esc(nm) : ''}</em>${esc(fmt(v))}</span>`;
    });
    putHTML('#c4Mem', html);
    put('#c4Ip', s.halted ? t('ch2.st.H') : String(s.ip));
    put('#c4Steps', fmt(s.steps));
    put('#c4Out', id === 'loop' ? t('na') : fmt(s.mem[s.out]));
    let say;
    if (s.halted) say = t('ch4.say.halt', { n: fmt(s.steps), out: id === 'loop' ? t('na') : fmt(s.mem[s.out]) });
    else if (s.steps >= CAP && id === 'loop') say = t('ch4.say.cap', { n: fmt(s.steps) });
    else if (!last) say = t('ch4.say.ready');
    else say = t('ch4.say.step', { ip: last.ip, a: last.a, b: last.b, c: last.c, old: fmt(last.old), va: fmt(last.va), res: fmt(last.val), j: last.jump ? t('ch4.jump.yes', { c: last.c }) : t('ch4.jump.no', { n: last.ip + 3 }) });
    putHTML('#c4Say', say);
  }
  function one() {
    if (s.halted || s.steps >= (radio('c4p') === 'loop' ? CAP : 100000)) return;
    const a = s.mem[s.ip], b = s.mem[s.ip + 1], old = s.mem[b], va = s.mem[a];
    M.subleqStep(s);
    last = { ...s.last, old, va };
  }
  onRadio('c4p', reset); onIn(['c4A', 'c4B'], reset);
  onClick('c4Step', () => { one(); render(); });
  onClick('c4Run', () => { let k = 0; while (!s.halted && k++ < 100000 && !(radio('c4p') === 'loop' && s.steps >= CAP)) one(); render(); });
  onClick('c4Reset', reset);
  langHooks.push(render);
  reset();
}

/* ───────── ch5: the diagonal ───────── */
{
  // a fixed starting pattern so the page reads the same every time
  let g = Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => ((i * 5 + j * 3 + (i * j) % 4) % 3 === 0 ? 1 : 0)));
  let caught = false;
  function render() {
    const k = num('c5K'), rows = g.slice(0, k).map(r => r.slice(0, k)), d = M.diagonal(rows);
    put('#c5Ko', String(k));
    let html = `<div class="gr-row head"><span class="lab"></span>${Array.from({ length: k }, (_, j) => `<span class="h">${j + 1}</span>`).join('')}</div>`;
    rows.forEach((r, i) => {
      html += `<div class="gr-row"><span class="lab">${esc(t('ch5.row', { i: i + 1 }))}</span>${r.map((v, j) => `<button type="button" class="${v ? 'v1' : 'v0'}${i === j ? ' dg' : ''}" data-i="${i}" data-j="${j}" aria-pressed="${v ? 'true' : 'false'}">${v}</button>`).join('')}</div>`;
    });
    html += `<div class="gr-row drow"><span class="lab">${esc(t('ch5.drow'))}</span>${d.map(v => `<span class="d">${v}</span>`).join('')}</div>`;
    putHTML('#c5Grid', html);
    put('#c5Match', String(rows.filter(r => r.every((v, j) => v === d[j])).length));
    put('#c5All', fmt(M.rowsPossible(k)));
    put('#c5Listed', String(k));
    putHTML('#c5Say', (caught ? t('ch5.say.caught') + ' ' : '') + t('ch5.say', { k: String(k), all: fmt(M.rowsPossible(k)) }));
  }
  $('#c5Grid').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const i = Number(b.dataset.i), j = Number(b.dataset.j); g[i][j] = 1 - g[i][j]; caught = false; render();
    const nb = $(`#c5Grid button[data-i="${i}"][data-j="${j}"]`); if (nb) nb.focus();
  });
  onClick('c5Shuffle', () => { g = g.map(r => r.map(() => (Math.random() < 0.5 ? 1 : 0))); caught = false; render(); });
  onClick('c5Catch', () => {
    const k = num('c5K'), d = M.diagonal(g.slice(0, k).map(r => r.slice(0, k)));
    for (let j = 0; j < k; j++) g[0][j] = d[j];
    caught = true; render();
  });
  onIn(['c5K'], () => { caught = false; render(); });
  langHooks.push(render);
  render();
}

/* ───────── ch6: the halting table ───────── */
{
  const K = 6;
  const pick = ['always', 'never', 'even', 'odd', 'zero', 'three'];
  function render() {
    const rows = M.haltTable(pick, K), d = M.diagonal(rows);
    const cell = v => (v === 1 ? t('halt') : v === 0 ? t('loop') : t('unk'));
    putHTML('#c6Head', `<th></th>${Array.from({ length: K }, (_, j) => `<th>${esc(t('ch6.col', { j }))}</th>`).join('')}`);
    let body = '';
    rows.forEach((r, i) => {
      const opts = M.POOL.map(p => `<option value="${p.id}"${p.id === pick[i] ? ' selected' : ''}>${esc(t('ch6.m.' + p.id))}</option>`).join('');
      body += `<tr><th><label><span class="rl">${esc(t('ch6.row', { i: i + 1 }))}</span><select data-i="${i}" aria-label="${esc(t('ch6.row', { i: i + 1 }))}">${opts}</select></label></th>${r.map((v, j) => `<td class="${v === 1 ? 'h' : 'n'}${i === j ? ' dg' : ''}">${esc(cell(v))}</td>`).join('')}</tr>`;
    });
    putHTML('#c6Body', body);
    putHTML('#c6D', `<th>${esc(t('ch6.drow'))}</th>${d.map(v => `<td class="${v === 1 ? 'h' : 'n'} d">${esc(cell(v))}</td>`).join('')}`);
    put('#c6Match', String(rows.filter(r => r.every((v, j) => v === d[j])).length));
    put('#c6Where', t('ch6.read.diff'));
    putHTML('#c6Say', t('ch6.say', { k: String(K) }));
  }
  $('#c6Body').addEventListener('change', e => {
    const sel = e.target.closest('select'); if (!sel) return;
    const i = Number(sel.dataset.i); pick[i] = sel.value; render();
    const ns = $(`#c6Body select[data-i="${i}"]`); if (ns) ns.focus();
  });
  langHooks.push(render);
  render();
}

/* ───────── ch8: write a halting detector; the champions ───────── */
{
  const CAP = 200;
  let ready = false;
  function render() {
    put('#c8No', String(num('c8N')));
    if (!ready) { ['#c8Right', '#c8Wrong', '#c8Dunno', '#c8Total'].forEach(s => put(s, '…')); put('#c8Say', '…'); return; }
    const n = Number(radio('c8n')), st = radio('c8s'), N = num('c8N');
    const r = M.judge(n, st, N, CAP), safe = M.safeCount(n, CAP);
    put('#c8Right', fmt(r.right)); put('#c8Wrong', fmt(r.wrong)); put('#c8Dunno', fmt(r.dunno)); put('#c8Total', fmt(r.total));
    const bar = $('#c8Bar').children;
    bar[0].style.width = (100 * r.right / r.total) + '%'; bar[1].style.width = (100 * r.wrong / r.total) + '%'; bar[2].style.width = (100 * r.dunno / r.total) + '%';
    let say;
    if (st === 'count') say = r.wrong ? t('ch8.say.count', { late: fmt(r.lateHalt), N: String(N), wrong: fmt(r.wrong), safe: String(safe) }) : t('ch8.say.countok', { N: String(N), safe: String(safe) });
    else say = t('ch8.say.' + st, { dunno: fmt(r.dunno), late: fmt(r.lateHalt), N: String(N) });
    putHTML('#c8Say', say);
  }
  function champ() {
    const n = Number(radio('c8c')), ch = M.CHAMPIONS.find(x => x.n === n);
    const t0 = performance.now(), r = M.runFast(ch.std), ms = performance.now() - t0;
    put('#c8CS', t('u.steps', { v: fmt(r.steps) }));
    put('#c8CO', fmt(r.ones));
    put('#c8CC', t('u.cells', { v: fmt(r.cells) }));
    put('#c8CT', t('u.ms', { v: ms < 1 ? '< 1' : fmt(ms) }));
    putHTML('#c8SayC', t('ch8.say.champ', { n: String(n), s: fmt(r.steps) }));
  }
  onRadio('c8n', render); onRadio('c8s', render); onIn(['c8N'], render); onRadio('c8c', champ);
  langHooks.push(render, champ);
  render(); champ();
  setTimeout(() => { M.census(2, CAP); M.census(3, CAP); ready = true; render(); }, 30);
}

/* ───────── ch9: Collatz ───────── */
{
  const LIMIT = 1e15;
  let res = null, start = 27;
  const cv = $('#c9Cv');
  function compute(n) { start = n; res = M.collatzBig(n); show(); }
  function show() {
    put('#c9No', fmt(Math.min(num('c9N'), 10000)));
    put('#c9S', t('u.steps', { v: fmt(res.steps) }));
    put('#c9P', res.peak.toLocaleString('en-US'));
    put('#c9R', '× ' + fmt(Number(res.peak) / start, Number(res.peak) / start < 100 ? 1 : 0));
    putHTML('#c9Say', t('ch9.say', { n: start.toLocaleString('en-US'), s: fmt(res.steps), p: res.peak.toLocaleString('en-US') }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv), L = 46, R = 12, T = 14, B = 30, path = res.path;
    const ys = path.map(v => Math.log10(Math.max(1, v))), ymax = Math.max(1, Math.ceil(Math.max(...ys)));
    const X = i => L + (w - L - R) * i / Math.max(1, path.length - 1), Y = v => h - B - (h - B - T) * v / ymax;
    c.strokeStyle = C.grid; c.lineWidth = 1; c.fillStyle = C.mute; c.textAlign = 'right';
    const stepY = ymax > 8 ? Math.ceil(ymax / 6) : 1;
    for (let e = 0; e <= ymax; e += stepY) { c.beginPath(); c.moveTo(L, Y(e)); c.lineTo(w - R, Y(e)); c.stroke(); c.fillText('10' + (e === 0 ? '⁰' : String(e).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('')), L - 6, Y(e)); }
    c.textAlign = 'center'; c.fillText(t('ch9.axis.x') + ' 0 – ' + fmt(path.length - 1), L + (w - L - R) / 2, h - 10);
    c.save(); c.translate(12, T + (h - B - T) / 2); c.rotate(-Math.PI / 2); c.fillText(t('ch9.axis.y'), 0, 0); c.restore();
    c.strokeStyle = C.cyan; c.lineWidth = 1.6; c.beginPath();
    ys.forEach((v, i) => { if (i) c.lineTo(X(i), Y(v)); else c.moveTo(X(i), Y(v)); }); c.stroke();
    const pk = ys.indexOf(Math.max(...ys)); c.fillStyle = C.gold; c.beginPath(); c.arc(X(pk), Y(ys[pk]), 4, 0, 7); c.fill();
  } });
  onIn(['c9N'], () => { const n = num('c9N'); $('#c9In').value = String(n); compute(n); });
  $('#c9In').addEventListener('input', () => {
    const v = $('#c9In').value.replace(/[^0-9]/g, '');
    if ($('#c9In').value !== v) $('#c9In').value = v;
    const n = Number(v);
    if (!v || !(n >= 1) || n > LIMIT) { putHTML('#c9Say', t('ch9.say.big')); return; }
    if (n <= 10000) $('#c9N').value = String(n);
    compute(n);
  });
  onClick('c9Rec', () => { const r = M.collatzRecord(10000); $('#c9N').value = String(r.n); $('#c9In').value = String(r.n); compute(r.n); });
  langHooks.push(show);
  compute(27);
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
