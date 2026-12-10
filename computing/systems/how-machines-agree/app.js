/* How Machines That Can Fail Agree on One Answer: i18n runtime, wiring and drawing.
   All visible text comes from copy.*.js (generated from content.<lang>.md by scripts/build-pages.cjs).
   Canvases draw only when visible (IntersectionObserver) and dirty. */
(() => {
'use strict';
const M = window.AgreeModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = {
  line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8',
  gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb', dim: '#3a4254'
};
const FONT = '12px -apple-system,"PingFang SC","Microsoft YaHei",system-ui,sans-serif';
const MONO = '12px ui-monospace,Menlo,Consolas,monospace';

/* ───────── language ───────── */
const LS = 'knowledge-lang';
let memLang = null;
function readLang() { try { return localStorage.getItem(LS); } catch (e) { return memLang; } }
function writeLang(v) { memLang = v; try { localStorage.setItem(LS, v); } catch (e) {} }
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
const io = new IntersectionObserver(es => es.forEach(e => {
  for (const s of sims) if (s.cvs.includes(e.target)) { e.target.__vis = e.isIntersecting; s.vis = s.cvs.some(cv => cv.__vis); s.dirty = true; }
}), { rootMargin: '60px' });
function reg(cvs, o) { o.cvs = [].concat(cvs); o.vis = false; o.dirty = true; sims.push(o); o.cvs.forEach(cv => io.observe(cv)); return o; }
window.addEventListener('resize', () => { sims.forEach(s => { s.dirty = true; }); });
function loop() {
  for (const s of sims) {
    if (s.vis && s.step) s.step();
    if (s.vis && s.dirty) { s.dirty = false; s.draw(); }
  }
  requestAnimationFrame(loop);
}

const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const onIn = (ids, fn) => ids.forEach(id => { const e = document.getElementById(id); e.addEventListener('input', fn); e.addEventListener('change', fn); });
const ms = v => (isFinite(v) ? t('u.ms', { v: fmt(v, v < 10 && v % 1 ? 1 : 0) }) : t('u.none'));
const pct = (v, d) => t('u.pct', { v: fmt(v * 100, d == null ? 1 : d) });

/* ═════════ ch3: quorum arithmetic ═════════ */
(function ch3() {
  const cv = $('#c3Cv');
  let n = 5, q = 3, p = 0.05;
  function update() {
    n = num('c3N');
    const qEl = $('#c3Q');
    qEl.max = String(n);
    if (Number(qEl.value) > n) qEl.value = String(n);
    q = Number(qEl.value);
    const pPct = num('c3P');
    p = pPct / 100;
    put('#c3No', t('u.n', { v: String(n) }));
    put('#c3Qo', t('u.n', { v: String(q) }));
    put('#c3Po', t('u.pct', { v: String(pPct) }));
    const ov = M.overlap(n, q, q);
    const tol = Math.max(0, n - q);
    const up = M.quorumUp(n, q, p), down = 1 - up;
    const dec = down < 0.0005 ? 3 : (down < 0.01 ? 2 : 1);
    put('#c3Ov', t('u.n', { v: String(ov) }));
    put('#c3Tol', t('u.n', { v: String(tol) }));
    put('#c3Av', pct(up, down < 0.005 ? 2 : 1));
    put('#c3Down', pct(down, dec));
    if (ov === 0) {
      putHTML('#c3Say', t('ch3.say.split', { n: String(n), q: String(q) }));
    } else if (n % 2 === 0 && q === M.majority(n)) {
      const d1 = 1 - M.quorumUp(n - 1, M.majority(n - 1), p);
      putHTML('#c3Say', t('ch3.say.even', {
        n: String(n), q: String(q), tol: String(tol), n1: String(n - 1),
        down: pct(down, dec), down1: pct(d1, d1 < 0.0005 ? 3 : 2)
      }));
    } else {
      putHTML('#c3Say', t('ch3.say.ok', {
        n: String(n), q: String(q), ov: String(ov), tol: String(tol),
        p: pct(p, 0), down: pct(down, dec)
      }));
    }
    sim.dirty = true;
  }
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv);
      const splitX = w > 520 ? w * 0.46 : w;
      // Left: quorum intersection diagram
      const cx0 = 24, cw = splitX - 48, cy = h > 250 && w <= 520 ? h * 0.25 : h * 0.5;
      const step = n > 1 ? cw / (n - 1) : 0;
      const r = Math.min(16, Math.max(8, (cw / Math.max(n, 3)) * 0.32));
      const xs = Array.from({ length: n }, (_, i) => n === 1 ? cx0 + cw / 2 : cx0 + i * step);
      const ov = M.overlap(n, q, q);
      // Quorum 1: [0 .. q-1], Quorum 2: [n-q .. n-1]
      const q1L = xs[0] - r - 8, q1R = xs[q - 1] + r + 8;
      const q2L = xs[n - q] - r - 8, q2R = xs[n - 1] + r + 8;
      c.strokeStyle = C.cyan; c.lineWidth = 1.5;
      c.strokeRect(q1L, cy - r - 20, q1R - q1L, r * 2 + 24);
      c.strokeStyle = C.violet;
      c.strokeRect(q2L, cy - r - 4, q2R - q2L, r * 2 + 24);
      c.fillStyle = C.cyan; c.textAlign = 'left'; c.fillText(t('ch3.cv.qa'), q1L, cy - r - 30);
      c.fillStyle = C.violet; c.textAlign = 'right'; c.fillText(t('ch3.cv.qb'), q2R, cy + r + 32);
      for (let i = 0; i < n; i++) {
        const in1 = i < q, in2 = i >= n - q, both = in1 && in2;
        c.beginPath(); c.arc(xs[i], cy, r, 0, Math.PI * 2);
        c.fillStyle = both ? C.gold : (in1 ? 'rgba(99,199,230,.35)' : (in2 ? 'rgba(179,157,251,.35)' : C.dim));
        c.fill();
        c.strokeStyle = both ? C.gold : C.line; c.lineWidth = 1.5; c.stroke();
        c.fillStyle = both ? '#0c0e13' : C.ink; c.textAlign = 'center';
        c.fillText('S' + (i + 1), xs[i], cy);
      }
      if (ov > 0) {
        c.fillStyle = C.gold; c.textAlign = 'center';
        c.fillText(t('ch3.cv.ov') + ': ' + ov, (xs[n - q] + xs[q - 1]) / 2, cy - r - 30);
      }
      // Right: log-scale bar chart for 1..9 nodes (majority)
      if (w > 520) {
        const gx = splitX + 44, gw = w - gx - 18, gt = 34, gb = h - 34;
        c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch3.cv.down'), gx, 16);
        const bw = gw / 9;
        const minLog = -6, maxLog = 0; // 1e-6 .. 1
        for (let k = 1; k <= 9; k++) {
          const d = Math.max(1e-6, 1 - M.quorumUp(k, M.majority(k), p));
          const frac = Math.max(0.03, (Math.log10(d) - minLog) / (maxLog - minLog));
          const bh = frac * (gb - gt);
          const bx = gx + (k - 1) * bw + 4, by = gb - bh;
          c.fillStyle = k === n ? C.gold : (k % 2 === 0 ? C.dim : C.cyan);
          c.fillRect(bx, by, Math.max(6, bw - 8), bh);
          c.fillStyle = k === n ? C.gold : C.mute; c.textAlign = 'center';
          c.fillText(String(k), bx + (bw - 8) / 2, gb + 14);
        }
        c.strokeStyle = C.line; c.beginPath(); c.moveTo(gx, gb); c.lineTo(gx + gw, gb); c.stroke();
        c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch3.cv.n'), gx + gw, gb + 26);
      }
    }
  });
  onIn(['c3N', 'c3Q', 'c3P'], update);
  langHooks.push(update);
  update();
})();

/* ═════════ ch4: split votes ═════════ */
(function ch4() {
  const cv = $('#c4Cv');
  let n = 5, R = 150, d = 10;
  const cache = {};
  function getCurve(nn, dd) {
    const k = nn + ':' + dd;
    if (cache[k]) return cache[k];
    const xs = [5, 25, 50, 75, 100, 150, 200, 250, 300];
    cache[k] = xs.map(r => ({ r, contested: M.electionTrials({ n: nn, T: 150, R: r, d: dd, trials: 120, seed: 1 }).contested }));
    return cache[k];
  }
  function update() {
    R = num('c4R'); d = num('c4D');
    put('#c4Ro', t('u.ms', { v: String(R) }));
    put('#c4Do', t('u.ms', { v: String(d) }));
    [3, 5, 7].forEach(k => $('#c4N' + k).setAttribute('aria-pressed', String(k === n)));
    const f = M.contestProb(n - 1, R, d);
    const tr = M.electionTrials({ n, T: 150, R, d, trials: 120, seed: 1 });
    put('#c4F', pct(f, 1));
    put('#c4S', pct(tr.contested, 1));
    put('#c4X', pct(tr.failed, 1));
    put('#c4T', isFinite(tr.mean) ? ms(tr.mean) : t('u.none'));
    if (R === 0) putHTML('#c4Say', t('ch4.say.none', { trials: '120' }));
    else if (R <= 40) putHTML('#c4Say', t('ch4.say.low', { r: String(R), f: pct(f, 1), t: isFinite(tr.mean) ? ms(tr.mean) : t('u.none') }));
    else putHTML('#c4Say', t('ch4.say.ok', { r: String(R), f: pct(f, 1), x: pct(tr.failed, 1), t: isFinite(tr.mean) ? ms(tr.mean) : t('u.none') }));
    sim.dirty = true;
  }
  [3, 5, 7].forEach(k => $('#c4N' + k).addEventListener('click', () => { n = k; update(); }));
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv);
      const L = 48, Rt = w - 18, T = 28, B = h - 34;
      const X = v => L + (Rt - L) * v / 300;
      const Y = v => B - (B - T) * v;
      c.strokeStyle = C.grid; c.lineWidth = 1;
      [0, 0.25, 0.5, 0.75, 1].forEach(v => {
        c.beginPath(); c.moveTo(L, Y(v)); c.lineTo(Rt, Y(v)); c.stroke();
        c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(Math.round(v * 100) + '%', L - 6, Y(v));
      });
      c.strokeStyle = C.line; c.beginPath(); c.moveTo(L, B); c.lineTo(Rt, B); c.stroke();
      [0, 50, 100, 150, 200, 250, 300].forEach(v => {
        c.fillStyle = C.mute; c.textAlign = 'center'; c.fillText(String(v), X(v), B + 12);
      });
      c.textAlign = 'right'; c.fillText(t('ch4.cv.x'), Rt, B + 25);
      c.textAlign = 'left'; c.fillText(t('ch4.cv.y'), L, 12);
      // Formula curve
      c.strokeStyle = C.gold; c.lineWidth = 2.2; c.beginPath();
      for (let x = 0; x <= 300; x += 3) {
        const y = M.contestProb(n - 1, x, d);
        if (x === 0) c.moveTo(X(x), Y(y)); else c.lineTo(X(x), Y(y));
      }
      c.stroke();
      // Simulator dots
      const pts = getCurve(n, d);
      c.fillStyle = C.cyan;
      pts.forEach(pt => { c.beginPath(); c.arc(X(pt.r), Y(pt.contested), 4, 0, Math.PI * 2); c.fill(); });
      // Current R line
      c.strokeStyle = 'rgba(235,232,224,.35)'; c.setLineDash([4, 4]);
      c.beginPath(); c.moveTo(X(R), T); c.lineTo(X(R), B); c.stroke();
      c.setLineDash([]);
      // Legend
      c.fillStyle = C.gold; c.textAlign = 'right'; c.fillText('— ' + t('ch4.cv.f'), Rt - 70, 12);
      c.fillStyle = C.cyan; c.fillText('● ' + t('ch4.cv.s'), Rt, 12);
    }
  });
  onIn(['c4R', 'c4D'], update);
  langHooks.push(update);
  update();
})();

/* ═════════ ch5: 5-node Raft simulator ═════════ */
(function ch5() {
  const cv = $('#c5Cv');
  let cluster = M.raftNew({ seed: 1, drop: 0 });
  let paused = false, part = false, unsafeCommit = false, f8Step = 0, cmdSeq = 0;
  let lastEvLen = -1;

  function initSim(opt) {
    cluster = M.raftNew(Object.assign({ seed: 1, drop: num('c5Drop') / 100, unsafeCommit }, opt || {}));
    part = false; f8Step = 0; cmdSeq = 0; lastEvLen = -1;
    // Run briefly so a leader is elected immediately on first load if auto
    if (cluster.auto) M.run(cluster, 350);
    renderUI();
  }

  function renderUI() {
    const nodes = cluster.nodes;
    for (let i = 0; i < 5; i++) {
      const btn = $('#c5K' + i);
      const sName = t('ui.s', { v: i + 1 });
      btn.textContent = nodes[i].up ? t('ch5.btn.crash', { s: sName }) : t('ch5.btn.restart', { s: sName });
      btn.classList.toggle('down', !nodes[i].up);
    }
    $('#c5P').textContent = part ? t('ch5.btn.heal') : t('ch5.btn.part');
    $('#c5P').setAttribute('aria-pressed', String(part));
    $('#c5Pause').textContent = paused ? t('ch5.btn.play') : t('ch5.btn.pause');
    $('#c5Unsafe').setAttribute('aria-pressed', String(unsafeCommit));
    put('#c5Dropo', t('u.pct', { v: String(num('c5Drop')) }));

    const L = M.leaderOf(cluster);
    const maxTerm = nodes.reduce((m, nd) => Math.max(m, nd.term), 0);
    put('#c5Lead', L ? t('ui.s', { v: L.id + 1 }) : t('u.none'));
    put('#c5Term', t('ui.term', { v: String(maxTerm) }));
    put('#c5Com', t('u.k', { v: String(L ? L.commit : nodes.reduce((m, nd) => Math.max(m, nd.commit), 0)) }));
    const safeOk = cluster.violations.length === 0 && M.logMatching(cluster);
    const safeEl = $('#c5Safe');
    safeEl.textContent = safeOk ? t('u.safe') : t('u.unsafe');
    safeEl.className = safeOk ? 'n' : 'r';

    // Say
    if (f8Step > 0) {
      if (f8Step === 1) putHTML('#c5Say', t('ch5.f8.s1'));
      else if (f8Step === 2) putHTML('#c5Say', t('ch5.f8.s2'));
      else if (f8Step === 3) putHTML('#c5Say', t('ch5.f8.s3'));
      else if (f8Step === 4) putHTML('#c5Say', t('ch5.f8.s4', { rule: t(unsafeCommit ? 'ch5.f8.bad' : 'ch5.f8.ok') }));
      else if (f8Step >= 5) putHTML('#c5Say', t('ch5.f8.s5', { result: t(safeOk ? 'ch5.f8.safe' : 'ch5.f8.broken') }) + ' ' + t('ch5.f8.done'));
    } else if (part) {
      putHTML('#c5Say', t('ch5.say.part'));
    } else if (!L) {
      const upCount = nodes.filter(nd => nd.up).length;
      const why = upCount < 3 ? t('ch5.say.down') : t('ch5.say.elect');
      putHTML('#c5Say', t('ch5.say.noleader', { why }));
    } else {
      putHTML('#c5Say', t('ch5.say.run', { term: String(L.term), lead: t('ui.s', { v: L.id + 1 }), com: String(L.commit) }));
    }

    // Logs table
    const maxLog = Math.max(4, ...nodes.map(nd => nd.log.length));
    const tCols = ['#1e3a5f', '#264d3b', '#4d3a1e', '#3e264d', '#4d2626', '#1e4d4d'];
    let html = '<table><tr><th>' + t('ch5.logs.idx') + '</th>';
    for (let j = 1; j <= maxLog; j++) html += `<th>${j}</th>`;
    html += '</tr>';
    for (let i = 0; i < 5; i++) {
      const nd = nodes[i];
      html += `<tr class="${nd.up ? '' : 'down'}"><th>${t('ui.s', { v: i + 1 })}</th>`;
      for (let j = 0; j < maxLog; j++) {
        const e = nd.log[j];
        if (!e) html += '<td></td>';
        else {
          const com = j < nd.commit;
          const bg = com ? (e.term % 2 ? C.gold : C.cyan) : tCols[e.term % tCols.length];
          html += `<td class="${com ? 'c' : 'e'}" style="background:${com ? bg : 'transparent'};border-color:${com ? bg : C.mute}">${e.cmd}:${e.term}</td>`;
        }
      }
      html += '</tr>';
    }
    html += '</table>';
    putHTML('#c5Logs', html);

    // Event log (last 5)
    if (cluster.events.length !== lastEvLen) {
      lastEvLen = cluster.events.length;
      const evs = cluster.events.slice(-5).reverse();
      const items = evs.map(e => {
        const s = e.node >= 0 ? t('ui.s', { v: e.node + 1 }) : '';
        let txt = '';
        if (e.type === 'cand') txt = t('ch5.ev.cand', { s, term: String(e.term) });
        else if (e.type === 'leader') txt = t('ch5.ev.leader', { s, term: String(e.term) });
        else if (e.type === 'crash') txt = t('ch5.ev.crash', { s });
        else if (e.type === 'restart') txt = t('ch5.ev.restart', { s });
        else if (e.type === 'commit') txt = t('ch5.ev.commit', { i: String(e.i), term: String(e.term) });
        else if (e.type === 'part') txt = t('ch5.ev.part');
        else if (e.type === 'heal') txt = t('ch5.ev.heal');
        else if (e.type === 'write') txt = t('ch5.ev.write', { s, cmd: String(e.cmd), i: String(e.i) });
        else if (e.type === 'violation') txt = t('ch5.ev.violation', { kind: t('ch5.v.' + e.kind) });
        return `<li class="${e.type}">[${e.t}ms] ${txt}</li>`;
      }).join('');
      putHTML('#c5Log', items);
    }
    sim.dirty = true;
  }

  for (let i = 0; i < 5; i++) {
    $('#c5K' + i).addEventListener('click', () => {
      if (cluster.nodes[i].up) M.crash(cluster, i); else M.restart(cluster, i);
      renderUI();
    });
  }
  $('#c5W').addEventListener('click', () => {
    const cmd = 'x' + (++cmdSeq);
    if (part) {
      M.submit(cluster, cmd, [0, 1]);
      M.submit(cluster, cmd + 'b', [2, 3, 4]);
    } else {
      M.submit(cluster, cmd);
    }
    renderUI();
  });
  $('#c5P').addEventListener('click', () => {
    part = !part;
    if (part) M.setGroups(cluster, [[0, 1], [2, 3, 4]]); else M.heal(cluster);
    renderUI();
  });
  $('#c5Pause').addEventListener('click', () => { paused = !paused; renderUI(); });
  $('#c5Reset').addEventListener('click', () => { paused = false; initSim(); });
  $('#c5Drop').addEventListener('input', () => { cluster.o.drop = num('c5Drop') / 100; renderUI(); });
  $('#c5Unsafe').addEventListener('click', () => {
    unsafeCommit = !unsafeCommit;
    cluster.o.unsafeCommit = unsafeCommit;
    if (f8Step > 0) {
      cluster = M.fig8(unsafeCommit, f8Step);
    }
    renderUI();
  });
  $('#c5F8').addEventListener('click', () => {
    if (f8Step >= M.FIG8.length) f8Step = 0;
    f8Step++;
    cluster = M.fig8(unsafeCommit, f8Step);
    part = !cluster.link[0][2];
    renderUI();
  });

  const sim = reg(cv, {
    step() {
      if (!paused && f8Step === 0 && cluster.auto) {
        M.run(cluster, 2);
        renderUI();
      }
    },
    draw() {
      const { c, w, h } = fit(cv);
      const cx = w / 2, cy = h / 2 - 6, R = Math.min(w, h) * 0.34;
      const pos = Array.from({ length: 5 }, (_, i) => {
        const a = -Math.PI / 2 + i * (Math.PI * 2 / 5);
        return { x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) };
      });
      // Links
      for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) {
        c.strokeStyle = cluster.link[i][j] ? C.grid : 'rgba(240,122,109,.15)';
        c.lineWidth = 1;
        c.beginPath(); c.moveTo(pos[i].x, pos[i].y); c.lineTo(pos[j].x, pos[j].y); c.stroke();
      }
      if (part) {
        c.strokeStyle = C.red; c.lineWidth = 2; c.setLineDash([6, 5]);
        c.beginPath(); c.moveTo(cx - R * 1.15, cy + R * 0.25); c.lineTo(cx + R * 1.15, cy - R * 0.35); c.stroke();
        c.setLineDash([]);
      }
      // In-flight messages
      for (const m of cluster.msgs) {
        const frac = Math.max(0, Math.min(1, (cluster.t - m.sent) / Math.max(1, m.at - m.sent)));
        const p0 = pos[m.from], p1 = pos[m.to];
        const mx = p0.x + (p1.x - p0.x) * frac, my = p0.y + (p1.y - p0.y) * frac;
        c.beginPath(); c.arc(mx, my, 4.2, 0, Math.PI * 2);
        c.fillStyle = m.m.k === 'AE' ? C.gold : (m.m.k === 'RV' ? C.violet : C.cyan);
        c.fill();
      }
      // Nodes
      const nr = Math.min(26, Math.max(18, R * 0.24));
      for (let i = 0; i < 5; i++) {
        const nd = cluster.nodes[i], p = pos[i];
        if (nd.up && nd.role !== 'L' && cluster.auto) {
          const rem = Math.max(0, Math.min(1, (nd.deadline - cluster.t) / cluster.o.eMax));
          c.strokeStyle = C.cyan; c.lineWidth = 3;
          c.beginPath(); c.arc(p.x, p.y, nr + 5, -Math.PI / 2, -Math.PI / 2 + rem * Math.PI * 2); c.stroke();
        }
        c.beginPath(); c.arc(p.x, p.y, nr, 0, Math.PI * 2);
        c.fillStyle = !nd.up ? '#1a1f2b' : (nd.role === 'L' ? C.gold : (nd.role === 'C' ? C.violet : C.card2));
        c.fill();
        c.strokeStyle = !nd.up ? C.red : (nd.role === 'L' ? C.gold : C.line);
        c.lineWidth = 2; c.stroke();
        c.fillStyle = nd.up && nd.role === 'L' ? '#0c0e13' : (!nd.up ? C.red : C.ink);
        c.textAlign = 'center';
        c.fillText('S' + (i + 1) + (nd.up ? '' : ' ×'), p.x, p.y - 5);
        c.font = MONO;
        c.fillText('T' + nd.term, p.x, p.y + 9);
        c.font = FONT;
      }
      // Legend
      c.textAlign = 'left';
      c.fillStyle = C.gold; c.fillText('● ' + t('ch5.cv.ae'), 12, h - 14);
      c.fillStyle = C.violet; c.fillText('● ' + t('ch5.cv.rv'), 110, h - 14);
      c.fillStyle = C.cyan; c.fillText('● ' + t('ch5.cv.rep'), 200, h - 14);
    }
  });
  langHooks.push(renderUI);
  initSim();
})();

/* ═════════ ch6: linearizability ═════════ */
(function ch6() {
  const cv = $('#c6Cv');
  let preset = 'ok';
  let hist = M.HIST.ok.map(o => Object.assign({}, o));
  function loadPreset(k) {
    preset = k;
    hist = M.HIST[k].map(o => Object.assign({}, o));
    rebuildReadButtons();
    update();
  }
  function rebuildReadButtons() {
    const box = $('#c6Reads');
    box.innerHTML = '';
    const cs = ['A', 'B', 'C'];
    hist.forEach((op, idx) => {
      if (op.k !== 'r') return;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn';
      b.textContent = t('ch6.read.btn', { c: cs[op.c], v: String(op.v) });
      b.addEventListener('click', () => {
        op.v = op.v === 0 ? 1 : 0;
        b.textContent = t('ch6.read.btn', { c: cs[op.c], v: String(op.v) });
        update();
      });
      box.appendChild(b);
    });
  }
  let lastLin = null;
  function update() {
    ['ok', 'stale', 'inv'].forEach(k => {
      const id = k === 'ok' ? '#c6Ok' : (k === 'stale' ? '#c6Stale' : '#c6Inv');
      $(id).setAttribute('aria-pressed', String(preset === k));
    });
    const lin = M.linearizable(hist), seq = M.sequential(hist);
    lastLin = lin;
    put('#c6Lin', t(lin.count > 0 ? 'u.yes' : 'u.no'));
    $('#c6Lin').className = lin.count > 0 ? 'g' : 'r';
    put('#c6Seq', t(seq.count > 0 ? 'u.yes' : 'u.no'));
    $('#c6Seq').className = seq.count > 0 ? 'c' : 'r';
    put('#c6Cnt', String(lin.count));
    const w = lin.witness || seq.witness;
    const fmtOp = i => {
      const o = hist[i];
      return (o.k === 'w' ? 'W' : 'R') + o.v;
    };
    put('#c6Ord', w ? w.map(fmtOp).join('→') : t('u.none'));
    if (lin.count > 0) {
      putHTML('#c6Say', t('ch6.say.lin', { n: String(lin.count) }));
    } else if (seq.count > 0) {
      let whyKey = 'ch6.why.gen';
      if (preset === 'stale' && hist[1].v === 0) whyKey = 'ch6.why.stale';
      else if (preset === 'invert' && hist[1].v === 1 && hist[2].v === 0) whyKey = 'ch6.why.inv';
      putHTML('#c6Say', t('ch6.say.seqonly', { why: t(whyKey) }));
    } else {
      putHTML('#c6Say', t('ch6.say.none'));
    }
    sim.dirty = true;
  }
  $('#c6Ok').addEventListener('click', () => loadPreset('ok'));
  $('#c6Stale').addEventListener('click', () => loadPreset('stale'));
  $('#c6Inv').addEventListener('click', () => loadPreset('invert'));
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv);
      const L = 76, Rt = w - 18, T = 20, B = h - 32, rh = (B - T) / 3;
      const X = v => L + (Rt - L) * v / 10;
      const cs = ['A', 'B', 'C'];
      for (let i = 0; i < 3; i++) {
        const y = T + i * rh + rh / 2;
        c.strokeStyle = C.grid; c.beginPath(); c.moveTo(L, y); c.lineTo(Rt, y); c.stroke();
        c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch6.cv.c', { c: cs[i] }), L - 10, y);
      }
      c.strokeStyle = C.line; c.beginPath(); c.moveTo(L, B); c.lineTo(Rt, B); c.stroke();
      c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch6.cv.t'), Rt, B + 16);
      const wit = lastLin && lastLin.witness;
      hist.forEach((op, idx) => {
        const y = T + op.c * rh + rh / 2;
        const x0 = X(op.s), x1 = X(op.e);
        c.fillStyle = op.k === 'w' ? 'rgba(233,185,73,.25)' : 'rgba(99,199,230,.22)';
        c.strokeStyle = op.k === 'w' ? C.gold : C.cyan;
        c.lineWidth = 1.8;
        c.fillRect(x0, y - 13, x1 - x0, 26);
        c.strokeRect(x0, y - 13, x1 - x0, 26);
        const lbl = op.k === 'w' ? t('ch6.cv.w', { v: String(op.v) }) : t('ch6.cv.r', { v: String(op.v) });
        c.fillStyle = C.ink; c.textAlign = 'center';
        c.fillText(lbl, (x0 + x1) / 2, y);
        if (wit) {
          const rank = wit.indexOf(idx);
          const lx = x0 + (x1 - x0) * ((rank + 1) / (hist.length + 1));
          c.beginPath(); c.arc(lx, y + 13, 4.5, 0, Math.PI * 2);
          c.fillStyle = C.green; c.fill();
        }
      });
    }
  });
  langHooks.push(() => { rebuildReadButtons(); update(); });
  loadPreset('ok');
})();

/* ═════════ ch7: CAP partition ═════════ */
(function ch7() {
  const cv = $('#c7Cv');
  let mode = 'cp', skew = -60, cpRes = null, apRes = null;
  function update() {
    skew = num('c7Skew');
    $('#c7Skew').disabled = mode === 'cp';
    put('#c7Skewo', t('u.ms', { v: fmt(skew, 0) }));
    $('#c7CP').setAttribute('aria-pressed', String(mode === 'cp'));
    $('#c7AP').setAttribute('aria-pressed', String(mode === 'ap'));
    cpRes = M.capRaft();
    apRes = M.capLww({ skew });
    if (mode === 'cp') {
      const acc = cpRes.per[0].tried + cpRes.per[1].acked;
      const kept = cpRes.per[1].acked;
      const lost = cpRes.per[0].lost;
      put('#c7Acc', t('u.k', { v: String(acc) }));
      put('#c7Kept', t('u.k', { v: String(kept) }));
      put('#c7Lost', t('u.k', { v: String(lost) }));
      put('#c7Crdt', t('u.none'));
      putHTML('#c7Say', t('ch7.say.cp', { la: String(cpRes.per[0].tried), rr: String(cpRes.per[1].refused), ra: String(cpRes.per[1].acked) }));
    } else {
      put('#c7Acc', t('u.k', { v: String(apRes.total) }));
      put('#c7Kept', t('u.k', { v: String(apRes.lww) }));
      put('#c7Lost', t('u.k', { v: String(apRes.lost) }));
      put('#c7Crdt', t('u.k', { v: String(apRes.crdt) }));
      if (apRes.wrong) putHTML('#c7Say', t('ch7.say.apwrong', { skew: String(Math.abs(skew)), lost: String(apRes.lost) }));
      else putHTML('#c7Say', t('ch7.say.ap', { tot: String(apRes.total), lww: String(apRes.lww), lost: String(apRes.lost), crdt: String(apRes.crdt) }));
    }
    sim.dirty = true;
  }
  $('#c7CP').addEventListener('click', () => { mode = 'cp'; update(); });
  $('#c7AP').addEventListener('click', () => { mode = 'ap'; update(); });
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv);
      const L = 104, Rt = w - 18, T = 26, B = h - 38, rh = (B - T) / 2;
      const X = v => L + (Rt - L) * v / M.CAP.part;
      c.fillStyle = C.mute; c.textAlign = 'right';
      c.fillText(t('ch7.cv.l'), L - 10, T + rh * 0.5);
      c.fillText(t('ch7.cv.r'), L - 10, T + rh * 1.5);
      c.strokeStyle = C.line; c.beginPath(); c.moveTo(L, B); c.lineTo(Rt, B); c.stroke();
      c.textAlign = 'right'; c.fillText(t('ch7.cv.t'), Rt, B + 15);
      const box = (x, y, col) => { c.fillStyle = col; c.fillRect(x - 5, y - 9, 10, 18); };
      if (mode === 'cp') {
        const ref = cpRes.sim.nodes.reduce((a, b) => (b.commit > a.commit ? b : a));
        const kept = new Set(ref.log.slice(0, ref.commit).map(e => e.cmd));
        for (let k = 0; k < 12; k++) {
          const tm = k * 100;
          box(X(tm), T + rh * 0.5, C.red); // left accepted by deposed leader, lost
          const cmdR = 'B' + (k + 1);
          box(X(tm), T + rh * 1.5, kept.has(cmdR) ? C.green : C.dim);
        }
      } else {
        for (const wItem of apRes.writes) {
          const win = wItem.side === apRes.winner.side;
          box(X(wItem.real), T + rh * (wItem.side ? 1.5 : 0.5), win ? C.green : C.red);
        }
      }
      c.textAlign = 'left';
      c.fillStyle = C.green; c.fillText('■ ' + t('ch7.cv.kept'), 12, h - 12);
      c.fillStyle = C.mute; c.fillText('■ ' + t('ch7.cv.ref'), 100, h - 12);
      c.fillStyle = C.red; c.fillText('■ ' + t('ch7.cv.lost'), 190, h - 12);
    }
  });
  onIn(['c7Skew'], update);
  langHooks.push(update);
  update();
})();

/* ═════════ ch8: leases & drifting clocks ═════════ */
(function ch8() {
  const cv = $('#c8Cv');
  let L = 150, rho = 0.01, pause = 50, res = null;
  function update() {
    L = num('c8L');
    const rhoPct = num('c8Rho');
    rho = rhoPct / 100;
    pause = num('c8Pause');
    put('#c8Lo', t('u.ms', { v: String(L) }));
    put('#c8Rhoo', t('u.pct', { v: fmt(rhoPct, 1) }));
    put('#c8Pauseo', t('u.ms', { v: String(pause) }));
    res = M.lease({ L, E: M.LEASE.E, rho, pause, d: M.LEASE.d });
    const ms1 = v => t('u.ms', { v: fmt(v, 1) });
    put('#c8End', ms1(res.leaseEnd));
    put('#c8Ans', ms1(res.answerBy));
    put('#c8New', ms1(res.newLeader));
    const gapEl = $('#c8Gap');
    gapEl.textContent = ms1(res.overlap);
    gapEl.className = res.safe ? 'n' : 'r';
    if (res.safe) {
      putHTML('#c8Say', t('ch8.say.safe', { ans: ms1(res.answerBy), nw: ms1(res.newLeader), gap: ms1(-res.overlap) }));
    } else {
      putHTML('#c8Say', t('ch8.say.stale', { ans: ms1(res.answerBy), nw: ms1(res.newLeader), gap: ms1(res.overlap) }));
    }
    sim.dirty = true;
  }
  const sim = reg(cv, {
    draw() {
      const { c, w, h } = fit(cv);
      const Lx = 92, Rx = w - 20, T = 26, B = h - 34, rh = (B - T) / 2;
      const maxT = Math.max(300, res.answerBy + 20, res.newLeader + 20);
      const X = v => Lx + (Rx - Lx) * v / maxT;
      c.fillStyle = C.mute; c.textAlign = 'right';
      c.fillText(t('ch8.cv.old'), Lx - 10, T + rh * 0.5);
      c.fillText(t('ch8.cv.new'), Lx - 10, T + rh * 1.5);
      // Old leader: lease + pause
      const y0 = T + rh * 0.5;
      c.fillStyle = C.gold; c.fillRect(X(0), y0 - 11, X(res.leaseEnd) - X(0), 22);
      if (pause > 0) {
        c.fillStyle = C.dim; c.fillRect(X(res.leaseEnd), y0 - 11, X(res.answerBy) - X(res.leaseEnd), 22);
      }
      // Followers: d + E/(1+rho) + 2d
      const y1 = T + rh * 1.5, d = M.LEASE.d, tStart = d, tTimeout = d + M.LEASE.E / (1 + rho);
      c.fillStyle = C.cyan; c.fillRect(X(tStart), y1 - 11, X(tTimeout) - X(tStart), 22);
      c.fillStyle = C.violet; c.fillRect(X(tTimeout), y1 - 11, X(res.newLeader) - X(tTimeout), 22);
      // Earliest new leader line
      c.strokeStyle = C.cyan; c.lineWidth = 1.5; c.setLineDash([4, 3]);
      c.beginPath(); c.moveTo(X(res.newLeader), T - 4); c.lineTo(X(res.newLeader), B); c.stroke();
      c.setLineDash([]);
      // Overlap highlight
      if (!res.safe) {
        c.fillStyle = 'rgba(240,122,109,.35)';
        c.fillRect(X(res.newLeader), T, X(res.answerBy) - X(res.newLeader), B - T);
        c.fillStyle = C.red; c.textAlign = 'left';
        c.fillText(t('ch8.cv.over'), X(res.newLeader) + 4, T + 10);
      }
      c.strokeStyle = C.line; c.beginPath(); c.moveTo(Lx, B); c.lineTo(Rx, B); c.stroke();
      c.fillStyle = C.mute; c.textAlign = 'right'; c.fillText(t('ch8.cv.t'), Rx, B + 16);
      c.textAlign = 'left';
      c.fillStyle = C.gold; c.fillText('■ ' + t('ch8.cv.lease'), 12, h - 12);
      c.fillStyle = C.mute; c.fillText('■ ' + t('ch8.cv.pause'), 80, h - 12);
      c.fillStyle = C.cyan; c.fillText('■ ' + t('ch8.cv.timeout'), 155, h - 12);
      c.fillStyle = C.violet; c.fillText('■ ' + t('ch8.cv.vote'), 255, h - 12);
    }
  });
  onIn(['c8L', 'c8Rho', 'c8Pause'], update);
  langHooks.push(update);
  update();
})();

applyLang();
window.__essayReady = true;
requestAnimationFrame(loop);
})();
