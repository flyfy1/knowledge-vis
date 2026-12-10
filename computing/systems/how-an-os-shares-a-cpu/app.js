/* How One CPU Runs a Hundred Programs at Once: i18n runtime, wiring and drawing. All visible text comes from
   copy.*.js (generated from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG
   partials written by tools/diagrams.cjs. Each lab draws one canvas only when its inputs change and it is on
   screen, so reduced motion needs no special case. The runtime head follows
   computing/software/how-tmux-keeps-sessions-alive/app.js. */
(() => {
'use strict';
const M = window.SchedModels;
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
window.addEventListener('resize', () => { sims.forEach(s => { s.dirty = true; }); });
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
const ms = v => (isFinite(v) ? t('u.ms', { v: fmt(v, v < 10 && v % 1 ? 1 : 0) }) : t('u.inf'));
const pct = (v, d) => t('u.pct', { v: fmt(v * 100, d == null ? 0 : d) });

/* A Gantt chart: rows [{id,label}], segments {id,start,end}, time 0..T. opts.color(id, seg), opts.row(seg) -> row index */
function gantt(cv, rows, segs, T, o) {
  const { c, w, h } = fit(cv);
  const L = o.left || 64, R = w - 10, top = 10, B = h - 30;
  const rh = (B - top) / rows.length;
  const X = v => L + (R - L) * v / T;
  c.strokeStyle = C.grid; c.lineWidth = 1;
  rows.forEach((r, i) => {
    const y = top + i * rh;
    c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(r.label, L - 8, y + rh / 2);
    c.beginPath(); c.moveTo(L, y + rh - 0.5); c.lineTo(R, y + rh - 0.5); c.stroke();
  });
  for (const s of segs) {
    const ri = o.row(s); if (ri == null || ri < 0) continue;
    const y = top + ri * rh;
    c.fillStyle = o.color(s.id, s);
    const x0 = X(s.start), x1 = X(s.end);
    c.fillRect(x0, y + rh * 0.18, Math.max(1, x1 - x0 - 0.6), rh * 0.64);
    if (o.mark) o.mark(c, s, x0, x1, y, rh);
  }
  if (o.extra) o.extra(c, X, top, B, rh);
  // axis
  c.strokeStyle = C.line; c.beginPath(); c.moveTo(L, B); c.lineTo(R, B); c.stroke();
  c.fillStyle = C.mute; c.textAlign = 'center';
  const step = o.tick || niceStep(T, (R - L) / 60);
  for (let v = 0; v <= T + 1e-9; v += step) c.fillText(fmt(v, 0), X(v), B + 10);
  c.textAlign = 'right'; c.fillText(o.xlabel || '', R, B + 23);
}
function niceStep(T, n) { const raw = T / Math.max(1, n); const p = Math.pow(10, Math.floor(Math.log10(raw))); for (const m of [1, 2, 5, 10]) if (m * p >= raw) return m * p; return 10 * p; }

/* ═════════ ch1: who gets the CPU back ═════════ */
(function ch1() {
  const cv = $('#p1Cv'); let R = null;
  function update() {
    const mode = radio('p1m'), q = num('p1Q'), lp = $('#p1Loop').checked;
    $('#p1Q').disabled = mode !== 'timer';
    R = M.preempt({ mode, q, loop: lp });
    put('#p1Qo', t('u.ms', { v: String(q) }));
    put('#p1Worst', ms(R.worstWait));
    put('#p1Mean', R.answered ? ms(R.meanWait) : t('u.none'));
    put('#p1Left', t('u.keys', { v: String(R.unanswered), n: String(R.keys) }));
    put('#p1Sw', String(R.switches));
    const key = (mode === 'timer' ? 'timer' : 'coop') + (lp ? 'Loop' : '');
    putHTML('#p1Say', t('ch1.say.' + key, { worst: ms(R.worstWait), left: String(R.unanswered), q: String(q), share: pct(R.cpu.loop / R.horizon) }));
    sim.dirty = true;
  }
  const col = { editor: C.cyan, build: C.gold, loop: C.red };
  const sim = reg(cv, { draw() {
    const rows = [{ id: 'editor', label: t('ch1.row.editor') }, { id: 'build', label: t('ch1.row.build') }, { id: 'loop', label: t('ch1.row.loop') }];
    gantt(cv, rows, R.segs.filter(s => s.id !== 'idle'), R.horizon, {
      left: 70, xlabel: t('ch1.cv.x'), tick: 20,
      row: s => rows.findIndex(r => r.id === s.id), color: id => col[id],
      extra: (c, X, top, B, rh) => {
        c.fillStyle = C.green;
        for (let k = M.PRE.KEY_FIRST; k < R.horizon; k += M.PRE.KEY_EVERY) c.fillRect(X(k) - 1.5, top + 1, 3, rh * 0.18);
      },
    });
  } });
  onRadio('p1m', update); onIn(['p1Q', 'p1Loop'], update);
  langHooks.push(update);
})();

/* ═════════ ch2: the bench ═════════ */
(function ch2() {
  const cv = $('#b2Cv'); let R = null;
  const col = { A: C.gold, B: C.cyan, C: C.violet };
  function update() {
    const w = radio('b2w'), p = radio('b2p'), q = num('b2Q');
    $('#b2Q').disabled = !(p === 'rr' || p === 'mlfq');
    R = M.bench(M.WORKLOADS[w], p, { q });
    const un = v => t('u.unit', { v: fmt(v, v % 1 ? 2 : 0) });
    put('#b2Qo', un(q));
    put('#b2T', un(R.meanTurnaround));
    put('#b2R', un(R.meanResponse));
    put('#b2U', pct(R.util));
    put('#b2S', String(R.switches));
    const per = R.per.map(x => `${x.id} ${fmt(x.turnaround, 0)}`).join(' · ');
    putHTML('#b2Say', t('ch2.say.' + w, { per, pol: p.toUpperCase(), turn: fmt(R.meanTurnaround, 2), resp: fmt(R.meanResponse, 2), util: pct(R.util) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const ids = R.per.map(x => x.id);
    const rows = ids.map(id => ({ id, label: id }));
    gantt(cv, rows, R.segs, R.end, {
      left: 34, xlabel: t('ch2.cv.x'),
      row: s => ids.indexOf(s.id), color: id => col[id],
      extra: (c, X, top, B, rh) => {
        c.strokeStyle = C.green; c.lineWidth = 2;
        R.per.forEach((p, i) => { const y = top + i * rh; c.beginPath(); c.moveTo(X(p.arrive), y + 3); c.lineTo(X(p.arrive), y + rh - 3); c.stroke(); });
        c.lineWidth = 1;
      },
    });
  } });
  onRadio('b2w', update); onRadio('b2p', update); onIn(['b2Q'], update);
  langHooks.push(update);
})();

/* ═════════ ch3: how long a slice ═════════ */
const QS = [0.1, 0.2, 0.5, 1, 2, 4, 6, 10, 15, 20, 30, 50, 100];
(function ch3() {
  const cv = $('#s3Cv'); let cur = null, curve = null, key = '';
  function update() {
    const q = QS[num('s3Q')], n = num('s3N'), warm = num('s3W') / 10;
    const k = n + '|' + warm;
    if (k !== key) { key = k; curve = QS.map(qq => M.sliceCost({ q: qq, n, warm })); }
    cur = curve[num('s3Q')];
    put('#s3Qo', t('u.ms', { v: fmt(q, q < 1 ? 1 : 0) }));
    put('#s3No', String(n));
    put('#s3Wo', t('u.ms', { v: fmt(warm, 1) }));
    put('#s3Lost', pct(cur.lostShare, 1));
    put('#s3Lat', ms(cur.meanLat));
    put('#s3Max', ms(cur.maxLat));
    put('#s3Sw', fmt(cur.perSecond, 0));
    let best = 0; curve.forEach((r, i) => { if (r.meanLat < curve[best].meanLat) best = i; });
    const i = num('s3Q'), near = cur.meanLat <= 1.25 * curve[best].meanLat;
    const where = near ? 'mid' : i < best ? 'small' : 'big';
    putHTML('#s3Say', t('ch3.say.' + where, { lost: pct(cur.lostShare, 1), lat: ms(cur.meanLat), best: t('u.ms', { v: fmt(QS[best], QS[best] < 1 ? 1 : 0) }), n: String(n) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv);
    const L = 46, R = w - 50, T = 24, B = h - 34;
    const lx = v => L + (R - L) * (Math.log10(v) + 1) / 3;
    const maxLat = Math.max(...curve.map(r => r.meanLat)) * 1.1;
    const yl = v => B - (B - T) * Math.min(1, v / 0.6);
    const yr = v => B - (B - T) * v / maxLat;
    c.strokeStyle = C.line; c.beginPath(); c.moveTo(L, T); c.lineTo(L, B); c.lineTo(R, B); c.lineTo(R, T); c.stroke();
    c.fillStyle = C.mute; c.textAlign = 'center';
    for (const v of [0.1, 1, 10, 100]) c.fillText(fmt(v, v < 1 ? 1 : 0), lx(v), B + 11);
    c.textAlign = 'right'; c.fillText(t('ch3.cv.x'), R, B + 25);
    c.textAlign = 'right';
    for (const v of [0, 0.2, 0.4, 0.6]) { c.fillStyle = C.red; c.fillText(fmt(v * 100, 0) + '%', L - 5, yl(v)); c.strokeStyle = C.grid; c.beginPath(); c.moveTo(L + 1, yl(v)); c.lineTo(R - 1, yl(v)); c.stroke(); }
    c.textAlign = 'left'; c.fillStyle = C.cyan;
    const st = niceStep(maxLat, 4);
    for (let v = 0; v <= maxLat; v += st) c.fillText(fmt(v, 0), R + 5, yr(v));
    c.fillStyle = C.red; c.fillText(t('ch3.cv.yl'), L + 4, T - 12);
    c.fillStyle = C.cyan; c.textAlign = 'right'; c.fillText(t('ch3.cv.yr'), R, T - 12);
    const line = (f, col) => { c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); curve.forEach((r, i) => { const x = lx(QS[i]), y = f(r); if (i) c.lineTo(x, y); else c.moveTo(x, y); }); c.stroke(); c.lineWidth = 1; };
    line(r => yl(r.lostShare), C.red); line(r => yr(r.meanLat), C.cyan);
    const x = lx(cur.opts.q);
    c.setLineDash([4, 4]); c.strokeStyle = C.gold; c.beginPath(); c.moveTo(x, T); c.lineTo(x, B); c.stroke(); c.setLineDash([]);
    c.fillStyle = C.red; c.beginPath(); c.arc(x, yl(cur.lostShare), 4, 0, 7); c.fill();
    c.fillStyle = C.cyan; c.beginPath(); c.arc(x, yr(cur.meanLat), 4, 0, 7); c.fill();
  } });
  onIn(['s3Q', 's3N', 's3W'], update);
  langHooks.push(update);
})();

/* ═════════ ch4: the multilevel feedback queue ═════════ */
(function ch4() {
  const cv = $('#m4Cv'); let R = null;
  const col = { A: C.gold, B: C.cyan, C: C.green, G: C.cyan, E: C.cyan };
  function update() {
    const work = radio('m4w'), rule = radio('m4r'), bv = num('m4B'), boost = bv * 25;
    R = M.mlfq({ work, rule, boost });
    put('#m4Bo', boost ? t('u.ms', { v: String(boost) }) : t('ch4.off'));
    const others = R.jobs.filter(j => j.id !== 'A');
    put('#m4A', pct(R.share.A));
    put('#m4O', others.map(j => `${j.id} ${pct(R.share[j.id])}`).join(' · '));
    put('#m4Gap', ms(R.longestGapA));
    put('#m4Wait', ms(R.meanWait));
    const after = R.cpuAfter(100);
    const sk = work === 'starve' ? (after.A === 0 ? 'starve' : 'starveOk') : work === 'game' ? (R.share.G > 0.5 ? 'game' : 'gameFixed') : 'mix';
    putHTML('#m4Say', t('ch4.say.' + sk, { a: pct(R.share.A), aAfter: String(after.A), gap: ms(R.longestGapA), g: pct(R.share.G || 0), wait: ms(R.meanWait), max: ms(R.maxWait) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const rows = [{ label: 'Q2 · 10' }, { label: 'Q1 · 20' }, { label: 'Q0 · 40' }];
    gantt(cv, rows, R.segs.filter(s => s.id !== '·'), R.horizon, {
      left: 64, xlabel: t('ch4.cv.x'), tick: 50,
      row: s => 2 - s.level, color: id => col[id],
      extra: (c, X, top, B) => {
        if (!R.opts.boost) return;
        c.strokeStyle = C.green; c.setLineDash([3, 4]);
        for (let v = R.opts.boost; v < R.horizon; v += R.opts.boost) { c.beginPath(); c.moveTo(X(v), top); c.lineTo(X(v), B); c.stroke(); }
        c.setLineDash([]);
      },
    });
  } });
  onRadio('m4w', update); onRadio('m4r', update); onIn(['m4B'], update);
  langHooks.push(update);
})();

/* ═════════ ch5: shares ═════════ */
(function ch5() {
  const cv = $('#f5Cv'); let R = null;
  const col = { A: C.gold, B: C.cyan, C: C.violet, D: C.green };
  function update() {
    const policy = radio('f5p'), j = radio('f5j'), seed = num('f5S');
    $('#f5S').disabled = policy !== 'lottery';
    R = M.share({ policy, join: j === 'none' ? null : j, seed, steps: 600 });
    put('#f5So', String(seed));
    put('#f5Max', t('u.quanta', { v: fmt(R.maxErr, R.maxErr < 10 ? 2 : 0) }));
    put('#f5Wins', R.clients.map(c => `${c.id} ${c.wins}`).join(' · '));
    put('#f5Streak', j === 'none' ? t('u.none') : t('u.quanta', { v: String(R.joinStreak) }));
    const k = j === 'zero' && policy === 'stride' ? 'zero' : policy;
    putHTML('#f5Say', t('ch5.say.' + k, { max: fmt(R.maxErr, R.maxErr < 10 ? 2 : 0), streak: String(R.joinStreak) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const { c, w, h } = fit(cv);
    const L = 44, Rr = w - 12, T = 24, B = h - 34;
    const N = R.series.length;
    let ext = 2; for (const p of R.series) for (const e of p.err) ext = Math.max(ext, Math.abs(e));
    ext = Math.ceil(ext * 1.1);
    const X = s => L + (Rr - L) * s / N, Y = v => (T + B) / 2 - (B - T) / 2 * v / ext;
    c.strokeStyle = C.line; c.beginPath(); c.moveTo(L, T); c.lineTo(L, B); c.lineTo(Rr, B); c.stroke();
    c.strokeStyle = C.mute; c.beginPath(); c.moveTo(L, Y(0)); c.lineTo(Rr, Y(0)); c.stroke();
    c.fillStyle = C.mute; c.textAlign = 'right';
    for (const v of [-ext, 0, ext]) c.fillText((v > 0 ? '+' : '') + fmt(v, 0), L - 5, Y(v));
    c.textAlign = 'center'; for (let s = 0; s <= N; s += 100) c.fillText(String(s), X(s), B + 11);
    c.textAlign = 'right'; c.fillText(t('ch5.cv.x'), Rr, B + 25);
    c.textAlign = 'left'; c.fillText(t('ch5.cv.y'), L + 4, T - 12);
    if (R.opts.join) { c.setLineDash([3, 4]); c.strokeStyle = C.green; c.beginPath(); c.moveTo(X(M.SHARE.JOIN), T); c.lineTo(X(M.SHARE.JOIN), B); c.stroke(); c.setLineDash([]); }
    for (const id of ['A', 'B', 'C', 'D']) {
      c.strokeStyle = col[id]; c.lineWidth = 1.8; c.beginPath(); let started = false;
      for (const p of R.series) { const k = p.ids.indexOf(id); if (k < 0) continue; const x = X(p.s), y = Y(p.err[k]); if (started) c.lineTo(x, y); else { c.moveTo(x, y); started = true; } }
      c.stroke();
    }
    c.lineWidth = 1;
  } });
  onRadio('f5p', update); onRadio('f5j', update); onIn(['f5S'], update);
  langHooks.push(update);
})();

/* ═════════ ch6: priority inversion ═════════ */
(function ch6() {
  const cv = $('#i6Cv'); let R = null;
  const col = { H: C.red, M: C.cyan, L: C.violet };
  function update() {
    const inherit = $('#i6Inh').checked, m = num('i6M');
    R = M.inversion({ inherit, mLen: m });
    put('#i6Mo', t('u.ms', { v: String(m) }));
    put('#i6Blk', ms(R.hBlocked));
    put('#i6Resp', ms(R.hResponse));
    put('#i6Md', ms(R.mDone));
    putHTML('#i6Say', t('ch6.say.' + (inherit ? 'inh' : 'raw'), { blk: ms(R.hBlocked), m: String(m), resp: ms(R.hResponse) }));
    sim.dirty = true;
  }
  const sim = reg(cv, { draw() {
    const ids = ['H', 'M', 'L'];
    const rows = ids.map(id => ({ id, label: id }));
    gantt(cv, rows, R.segs.filter(s => s.id !== '·'), R.end + 1, {
      left: 30, xlabel: t('ch6.cv.x'),
      row: s => ids.indexOf(s.id), color: id => col[id],
      mark: (c, s, x0, x1, y, rh) => {
        if (s.tag === 'cs') { c.strokeStyle = C.gold; c.lineWidth = 2; c.strokeRect(x0 + 1, y + rh * 0.18 + 1, Math.max(1, x1 - x0 - 2.6), rh * 0.64 - 2); c.lineWidth = 1; }
        if (s.boosted) { c.fillStyle = C.ink; c.textAlign = 'center'; c.fillText('↑H', (x0 + x1) / 2, y + rh / 2); }
      },
      extra: (c, X, top, B, rh) => {
        if (R.hBlockedAt == null) return;
        c.fillStyle = 'rgba(240,122,109,.18)'; c.fillRect(X(R.hBlockedAt), top + rh * 0.18, X(R.hGot) - X(R.hBlockedAt), rh * 0.64);
      },
    });
  } });
  onIn(['i6Inh', 'i6M'], update);
  langHooks.push(update);
})();

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
