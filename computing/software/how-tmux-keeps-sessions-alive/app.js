/* How tmux Keeps Your Session Alive: i18n runtime, wiring and drawing. All visible text comes from copy.*.js
   (generated from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials
   (figures/dg-*.html, written by tools/diagrams.cjs). Labs 1–5 render DOM/SVG; lab 6 draws one canvas, only when its
   inputs change and it is on screen, so reduced motion needs no special case. The runtime head follows
   childhood/mind/why-children-melt-down/app.js. */
(() => {
'use strict';
const M = window.TmuxModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb' };
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';
const SVGNS = 'http://www.w3.org/2000/svg';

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
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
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
const resizeHooks = [];
window.addEventListener('resize', () => { sims.forEach(s => { s.dirty = true; }); resizeHooks.forEach(f => f()); });
function loop() {
  for (const s of sims) { if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const onIn = (ids, fn) => ids.forEach(id => { const e = document.getElementById(id); e.addEventListener('input', fn); e.addEventListener('change', fn); });
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));
const bytesStr = v => t('u.bytes', { v: fmt(v, 0) });
const timeStr = ms => (ms >= 1000 ? t('u.s', { v: fmt(ms / 1000, 1) }) : t('u.ms', { v: fmt(ms, 0) }));

/* ═════════ ch1: pull the cable ═════════ */
(function ch1() {
  const step = $('#c1Step');
  let last = null;
  const idOf = (R, name) => { const p = R.procs.find(q => q.name === name); return p ? p.id : null; };
  const nm = id => t('ch1.n.' + id);
  function update(fromScenario) {
    const sc = radio('c1s');
    const R = M.hangupModel(sc);
    const maxStep = R.steps.length - 1;
    if (step.max !== String(maxStep)) step.max = String(maxStep);
    if (fromScenario === true || last !== sc) step.value = String(maxStep);
    last = sc;
    const k = Math.min(maxStep, Number(step.value));
    put('#c1Stepo', t('u.stepOf', { v: String(k), n: String(maxStep) }));
    const done = R.steps.slice(0, k + 1);
    const dead = new Set(done.filter(s => s.key === 'die').map(s => idOf(R, s.vars.who)));
    const sigs = done.filter(s => s.key === 'sig').length;
    const atEnd = k === maxStep;
    // cards
    const html = R.procs.map(p => {
      const isDead = dead.has(p.id);
      const orphan = atEnd && p.id === 'job' && R.jobFate === 'orphan';
      const cls = isDead ? 'dead' : orphan ? 'orphan' : (p.kind === 'tmuxserver' ? 'srv' : '');
      const sess = p.kind === 'sshd' ? 'sshd' : t('ch1.k.sess', { v: p.sid });
      const tty = p.kind === 'tmuxserver' ? 'pts/1 (master)' : p.kind === 'sshd' ? 'pts/0 (master)' : (p.ctty || t('ch1.k.none'));
      return `<div class="proc ${cls}"><b>${esc(nm(p.id))}</b><span>${esc(sess)} · ${esc(tty)}</span></div>`;
    }).join('');
    putHTML('#c1Viz', html);
    const log = R.steps.map((s, i) => {
      const v = Object.assign({}, s.vars);
      if (v.who) v.who = nm(idOf(R, v.who));
      if (v.to) v.to = nm(idOf(R, v.to));
      if (v.from) v.from = v.from === 'kernel' ? t('ch1.k.kernel') : nm(idOf(R, v.from));
      return `<li class="${i > k ? 'fut' : ''}">${esc(t('ch1.ev.' + s.key, v))}</li>`;
    }).join('');
    putHTML('#c1Log', log);
    const alive = R.procs.filter(p => p.kind !== 'sshd' && !dead.has(p.id)).length;
    put('#c1Alive', t('u.n', { v: String(alive) }));
    put('#c1Sig', t('u.times', { v: String(sigs) }));
    const fate = dead.has('job') ? 'dead' : (atEnd ? R.jobFate : 'alive');
    put('#c1Job', t('ch1.fate.' + fate));
    put('#c1Out', R.jobOut);
    putHTML('#c1Say', atEnd ? t('ch1.say.' + sc, { alive: String(R.alive) }) : t('ch1.say.early'));
  }
  onRadio('c1s', () => update(true));
  onIn(['c1Step'], () => update(false));
  langHooks.push(() => update(false));
})();

/* ═════════ ch2: the line discipline ═════════ */
(function ch2() {
  const chip = (lab, extra) => {
    const ctl = lab.length > 1 && lab !== '␠';
    return `<i class="${ctl ? 'ctl' : ''}${extra ? ' ' + extra : ''}">${esc(lab)}</i>`;
  };
  function update() {
    const R = M.ldisc({ preset: radio('c2p'), icanon: $('#c2Can').checked, echo: $('#c2Echo').checked, isig: $('#c2Sig').checked });
    putHTML('#c2In', R.inputLabels.map(l => chip(l)).join(''));
    putHTML('#c2Reads', R.reads.length ? R.reads.map(r => `<span class="rd">${r.map(l => chip(l)).join('')}</span>`).join('') : `<span class="none">${esc(t('ch2.viz.none'))}</span>`);
    put('#c2Screen', R.screen || ' ');
    put('#c2N', t('u.times', { v: String(R.readCount) }));
    put('#c2Bytes', bytesStr(R.readBytes));
    put('#c2SigOut', R.signals.length ? R.signals.join(', ') : t('na'));
    put('#c2Pend', R.pending.length ? R.pending.join(' ') : t('na'));
    const o = { keys: String(R.input.length), n: String(R.readCount), bytes: String(R.readBytes) };
    const key = R.signals.length ? 'sig' : !$('#c2Echo').checked ? 'noecho' : $('#c2Can').checked ? 'cooked' : 'raw';
    putHTML('#c2Say', t('ch2.say.' + key, o));
  }
  onRadio('c2p', update);
  ['c2Can', 'c2Echo', 'c2Sig'].forEach(id => $('#' + id).addEventListener('change', update));
  langHooks.push(update);
})();

/* ═════════ ch5: the object tree ═════════ */
(function ch5() {
  const step = $('#c3Step'), link = $('#c3Link');
  const el = (tag, attrs, txt) => { const e = document.createElementNS(SVGNS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (txt != null) e.textContent = txt; return e; };
  function update() {
    const R = M.treeAt(Number(step.value), { link: link.checked });
    const S = R.state, k = R.step;
    put('#c3Stepo', t('u.stepOf', { v: String(k + 1), n: String(R.last + 1) }));
    put('#c3Cmd', R.cmds.slice(0, k + 1).map((c, i) => (i === k ? '▸ ' : '  ') + c).join('\n'));
    // layout: four columns
    const colX = [6, 94, 186, 278], W = 76, Hn = 26, gap = 34, top = 30;
    const sessions = S.sessions, wins = Object.values(S.windows);
    const panes = []; wins.forEach(w => w.panes.forEach(p => panes.push(S.panes[p])));
    const closed = S.closed;
    const rows = Math.max(S.clients.length, sessions.length, wins.length, panes.length + closed.length, 1);
    const loose = S.clients.filter(c => !c.session);
    const H = top + rows * gap + 6 + (loose.length ? 20 : 0);
    const svg = el('svg', { viewBox: `0 0 360 ${H}`, role: 'presentation' });
    const head = [t('ch5.v.clients'), t('ch5.v.sessions'), t('ch5.v.windows'), t('ch5.v.panes')];
    head.forEach((h, i) => svg.appendChild(el('text', { x: colX[i] + W / 2, y: 14, 'text-anchor': 'middle', class: 'm' }, h)));
    const pos = {};
    const node = (key, col, row, label, color, dash) => {
      const x = colX[col], y = top + row * gap;
      pos[key] = { x, y };
      svg.appendChild(el('rect', { x, y, width: W, height: Hn, rx: 5, fill: 'rgba(255,255,255,0.04)', stroke: color, 'stroke-width': 1.3, 'stroke-dasharray': dash ? '4 3' : 'none' }));
      svg.appendChild(el('text', { x: x + W / 2, y: y + Hn / 2 + 4, 'text-anchor': 'middle', class: 'mono' }, label));
    };
    const edge = (a, b, color, dash) => {
      const A = pos[a], B = pos[b]; if (!A || !B) return;
      svg.insertBefore(el('line', { x1: A.x + W, y1: A.y + Hn / 2, x2: B.x, y2: B.y + Hn / 2, stroke: color, 'stroke-width': 1.3, 'stroke-dasharray': dash ? '4 3' : 'none' }), svg.firstChild);
    };
    if (!S.serverUp) svg.appendChild(el('text', { x: 180, y: top + 16, 'text-anchor': 'middle', class: 'r' }, t('ch5.v.none')));
    S.clients.forEach((c, i) => node('c' + c.name, 0, i, c.name, C.cyan, !c.session));
    if (loose.length) svg.appendChild(el('text', { x: colX[0], y: top + rows * gap + 14, class: 'm' }, loose.map(c => c.name).join(', ') + ' ' + t('ch5.v.detached')));
    sessions.forEach((s, i) => node('s' + s.name, 1, i, s.name, C.gold));
    wins.forEach((w, i) => node('w' + w.id, 2, i, `${w.id} ${w.name}`, C.violet));
    panes.forEach((p, i) => node('p' + p.id, 3, i, `${p.id} ${p.tty}`, C.green));
    closed.forEach((p, i) => node('x' + p, 3, panes.length + i, `${p} ✕`, C.red, true));
    S.clients.forEach(c => { if (c.session) edge('c' + c.name, 's' + c.session, C.cyan); });
    const seen = {};
    sessions.forEach(s => s.links.forEach(l => { const again = seen[l.win]; seen[l.win] = true; edge('s' + s.name, 'w' + l.win, again ? C.violet : C.gold, again); }));
    wins.forEach(w => w.panes.forEach(p => edge('w' + w.id, 'p' + p, C.green)));
    const box = $('#c3Viz'); box.textContent = ''; box.appendChild(svg);
    put('#c3S', String(R.counts.sessions));
    put('#c3W', String(R.counts.windows));
    put('#c3P', String(R.counts.panes));
    put('#c3Closed', closed.length ? closed.join(' ') : t('na'));
    let say;
    if (k === R.last) say = t(link.checked ? 'ch5.say.killed' : 'ch5.say.killedNoLink', { c: String(R.counts.closed) });
    else if (k === R.last - 1) say = t('ch5.say.detached');
    else say = t('ch5.say.build', { p: String(R.counts.panes), l: String(R.counts.winlinks), w: String(R.counts.windows) });
    putHTML('#c3Say', say);
  }
  onIn(['c3Step'], update);
  link.addEventListener('change', update);
  langHooks.push(update);
})();

/* ═════════ ch7: the escape-sequence parser ═════════ */
(function ch7() {
  const upto = $('#c4Upto');
  let last = null;
  function spans(bytes) { // mark bytes that belong to an escape sequence
    const out = new Array(bytes.length).fill(false);
    for (let i = 0; i < bytes.length; i++) {
      if (bytes[i] !== 0x1b) continue;
      let j = i + 1;
      if (bytes[j] === 0x5b) { j++; while (j < bytes.length && !(bytes[j] >= 0x40 && bytes[j] <= 0x7e)) j++; }
      else if (bytes[j] === 0x5d) { j++; while (j < bytes.length && bytes[j] !== 0x07 && bytes[j] !== 0x1b) j++; }
      for (let q = i; q <= Math.min(j, bytes.length - 1); q++) out[q] = true;
      i = j;
    }
    return out;
  }
  function update(fromPreset) {
    const p = radio('c4p');
    const full = M.parseBytes(p);
    if (upto.max !== String(full.total)) upto.max = String(full.total);
    if (fromPreset === true || last !== p) upto.value = String(full.total);
    last = p;
    const R = M.parseBytes(p, { upto: Number(upto.value) });
    put('#c4Uptoo', `${R.fed} / ${R.total}`);
    const inEsc = spans(R.bytes), cuts = new Set(R.chunkEnds.slice(0, -1));
    putHTML('#c4Bytes', R.labels.map((l, i) => {
      const cls = [];
      if (inEsc[i]) cls.push('esc'); else if (R.bytes[i] < 0x20) cls.push('ctl');
      if (i >= R.fed) cls.push('todo');
      if (i === R.fed - 1) cls.push('now');
      if (cuts.has(i)) cls.push('cut');
      return `<i class="${cls.join(' ')}">${esc(l)}</i>`;
    }).join(''));
    const rowHtml = (cells, y, hist) => '<tr>' + cells.map((c, x) => {
      const cls = [];
      if (!hist && y === R.cursor.y && x === Math.min(R.cursor.x, M.GRID_W - 1)) cls.push('cur');
      if (c.fg) cls.push('f' + c.fg);
      if (c.bold) cls.push('b');
      return `<td class="${cls.join(' ')}">${c.ch === ' ' ? '&nbsp;' : esc(c.ch)}</td>`;
    }).join('') + '</tr>';
    const hist = R.history.map(s => rowHtml(Array.from({ length: M.GRID_W }, (_, i) => ({ ch: s[i] || ' ', fg: 0, bold: false })), -1, true)).join('');
    putHTML('#c4Grid', `<table>${hist ? `<tbody class="hist">${hist}</tbody>` : ''}<tbody>${R.rows.map((r, y) => rowHtml(r, y, false)).join('')}</tbody></table>`);
    put('#c4State', t('ch7.st.' + R.state));
    put('#c4Cur', `(${R.cursor.y + 1}, ${Math.min(R.cursor.x, M.GRID_W - 1) + 1})`);
    put('#c4Hist', String(R.history.length));
    put('#c4Title', R.title || t('na'));
    let say;
    if (R.fed < R.total) say = t('ch7.say.mid', { state: t('ch7.st.' + R.state) });
    else if (p === 'split') { const B = M.parseBytes(p, { upto: R.chunkEnds[0] }); say = t('ch7.say.split', { state: t('ch7.st.' + B.state), params: B.params }); }
    else say = t('ch7.say.' + p, { total: String(R.total), printed: String(R.printed), seq: String(R.sequences), lines: String(R.text.filter(Boolean).length + R.history.length), h: String(M.GRID_H), hist: String(R.history.length) });
    putHTML('#c4Say', say);
  }
  onRadio('c4p', () => update(true));
  onIn(['c4Upto'], () => update(false));
  langHooks.push(() => update(false));
})();

/* ═════════ ch8: one window, two clients ═════════ */
(function ch8() {
  const ROWS = { A: 50, B: 24 };
  function view(v) {
    if (v.fillCols || v.fillRows) return t('ch8.v.fill', { c: String(v.fillCols), r: String(v.fillRows) });
    if (v.hiddenCols || v.hiddenRows) return t('ch8.v.crop', { c: String(v.hiddenCols), r: String(v.hiddenRows) });
    return t('ch8.v.fit');
  }
  function update() {
    const policy = radio('c5w'), latest = radio('c5l');
    const a = num('c5A'), b = num('c5B');
    const R = M.windowSize({ policy, latest, a: [a, ROWS.A], b: [b, ROWS.B] });
    put('#c5Ao', t('u.cols', { v: String(a) }));
    put('#c5Bo', t('u.cols', { v: String(b) }));
    const box = $('#c5Viz');
    const avail = Math.max(200, box.clientWidth - 26);
    const k = avail / 240, rowH = k * 2;
    box.innerHTML = R.view.map(v => {
      const winW = R.sx * k, winH = R.sy * rowH;
      const termW = v.sx * k, termH = v.sy * rowH;
      return `<div class="term"><div class="cap">${esc(t('ch8.v.term', { id: v.id, sx: String(v.sx), sy: String(v.sy) }))}</div>` +
        `<div class="scrn" style="width:${termW.toFixed(1)}px;height:${termH.toFixed(1)}px"><div class="fill"></div>` +
        `<div class="win" style="width:${winW.toFixed(1)}px;height:${Math.min(winH, termH - rowH).toFixed(1)}px;background:#0b0d12">` +
        `<div class="pane" style="width:${(R.left * k).toFixed(1)}px"></div><div class="sep" style="width:${Math.max(2, k).toFixed(1)}px"></div><div class="pane" style="width:${(R.right * k).toFixed(1)}px"></div></div>` +
        `<div class="stat" style="height:${Math.max(3, rowH).toFixed(1)}px"></div></div></div>`;
    }).join('');
    put('#c5Win', `${R.sx}×${R.sy}`);
    put('#c5Panes', `${R.left} + 1 + ${R.right}`);
    put('#c5ViewA', view(R.view[0]));
    put('#c5ViewB', view(R.view[1]));
    putHTML('#c5Say', t('ch8.say.' + policy, { who: latest, size: `${R.sx}×${R.sy}` }));
  }
  onRadio('c5w', update); onRadio('c5l', update);
  onIn(['c5A', 'c5B'], update);
  langHooks.push(update); resizeHooks.push(update);
})();

/* ═════════ ch9: a slow client ═════════ */
(function ch9() {
  const cv = $('#c6Cv');
  let S = null;
  function update() {
    S = M.slowClient({ rate: num('c6R'), bw: num('c6Bw') });
    put('#c6Ro', t('u.kbs', { v: String(S.opts.rate) }));
    put('#c6Bwo', t('u.kbs', { v: String(S.opts.bw) }));
    put('#c6Max', bytesStr(S.maxOut));
    put('#c6Lag', timeStr(S.maxLagMs));
    put('#c6Drop', bytesStr(S.dropped));
    put('#c6Naive', t('u.s', { v: fmt(S.naiveLagS, 1) }));
    putHTML('#c6Say', S.blocks
      ? t('ch9.say.block', { at: String(S.blockSpans[0][0]), start: fmt(S.START, 0), last: fmt(S.lastScreenAt, 0), naive: t('u.s', { v: fmt(S.naiveLagS, 1) }) })
      : t('ch9.say.keep', { start: fmt(S.START, 0) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv);
    const L = 58, R = w - 12, T = 22, B = h - 34;
    const yMax = S.START * 1.6;
    const X = ms => L + (R - L) * ms / S.opts.total, Y = v => B - (B - T) * Math.min(v, yMax) / yMax;
    // blocked spans
    c.fillStyle = 'rgba(179,157,251,.22)';
    for (const [a, b] of S.blockSpans) c.fillRect(X(a), T, X(b) - X(a), B - T);
    // axes
    c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(L, T); c.lineTo(L, B); c.lineTo(R, B); c.stroke();
    c.fillStyle = C.mute; c.textAlign = 'right';
    for (const v of [0, 5000, 10000, 15000, 20000]) { if (v > yMax) break; const y = Y(v); c.fillText(v ? fmt(v / 1000, 0) + 'k' : '0', L - 6, y); c.strokeStyle = C.grid; c.beginPath(); c.moveTo(L + 1, y); c.lineTo(R, y); c.stroke(); }
    c.textAlign = 'center';
    for (const ms of [0, 500, 1000, 1500, 2000]) c.fillText(fmt(ms, 0), X(ms), B + 12);
    c.textAlign = 'right'; c.fillText(t('ch9.cv.x'), R, B + 27);
    c.textAlign = 'left'; c.fillText(t('ch9.cv.y'), L + 4, T - 12);
    // threshold
    c.setLineDash([5, 4]); c.strokeStyle = C.violet; c.beginPath(); c.moveTo(L, Y(S.START)); c.lineTo(R, Y(S.START)); c.stroke();
    c.strokeStyle = C.mute; c.beginPath(); c.moveTo(X(S.opts.stopAt), T); c.lineTo(X(S.opts.stopAt), B); c.stroke(); c.setLineDash([]);
    c.fillStyle = C.violet; c.textAlign = 'right'; c.fillText(t('ch9.cv.start'), R - 4, Y(S.START) - 9);
    c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch9.cv.stop'), X(S.opts.stopAt) + 5, B - 10);
    // naive queue (clipped at the top)
    c.strokeStyle = C.red; c.lineWidth = 2; c.setLineDash([6, 4]); c.beginPath();
    S.series.forEach((p, i) => { const x = X(p.t), y = Y(p.naive); if (i) c.lineTo(x, y); else c.moveTo(x, y); }); c.stroke(); c.setLineDash([]);
    // tmux buffer
    c.strokeStyle = C.gold; c.lineWidth = 2.2; c.beginPath();
    S.series.forEach((p, i) => { const x = X(p.t), y = Y(p.out); if (i) c.lineTo(x, y); else c.moveTo(x, y); }); c.stroke();
  } });
  onIn(['c6R', 'c6Bw'], update);
  langHooks.push(update);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
