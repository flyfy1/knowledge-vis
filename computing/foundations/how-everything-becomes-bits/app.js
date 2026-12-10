/* How everything becomes zeros and ones: i18n runtime, wiring and drawing. All visible text comes from copy.*.js
   (generated from content.<lang>.md by scripts/build-pages.cjs); the static diagrams are inline SVG partials
   (figures/dg-*.html, written by tools/diagrams.cjs). The runtime head follows
   childhood/mind/why-children-melt-down/app.js. Canvases redraw only when their inputs change and they are on screen,
   so reduced motion needs no special case. */
(() => {
'use strict';
const M = window.BitsModels;
const COPY = window.ESSAY_COPY || {};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const C = { bg: '#0f1219', line: '#2b3242', grid: '#1f2533', ink: '#ebe8e0', mute: '#a3aab8', gold: '#e9b949', cyan: '#63c7e6', red: '#f07a6d', green: '#7ad6a0', violet: '#b39dfb' };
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
window.addEventListener('resize', () => sims.forEach(s => { s.dirty = true; }));
function loop() {
  for (const s of sims) { if (s.vis && s.dirty) { s.dirty = false; s.draw(); } }
  requestAnimationFrame(loop);
}
const put = (sel, s) => { const e = $(sel); if (e && e.textContent !== s) e.textContent = s; };
const putHTML = (sel, s) => { const e = $(sel); if (e && e.__h !== s) { e.innerHTML = s; e.__h = s; } };
const num = id => Number(document.getElementById(id).value);
const radio = name => { const e = document.querySelector(`input[name="${name}"]:checked`); return e ? e.value : null; };
const setRadio = (name, v) => { const e = document.querySelector(`input[name="${name}"][value="${v}"]`); if (e) e.checked = true; };
const onIn = (ids, fn) => ids.forEach(id => document.getElementById(id).addEventListener('input', fn));
const onRadio = (name, fn) => $$(`input[name="${name}"]`).forEach(e => e.addEventListener('change', fn));
const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const bytesStr = n => t('u.bytes', { v: fmt(n) }) + (n >= 1e6 ? ` ≈ ${fmt(n / 1e6, 1)} MB` : n >= 1e4 ? ` ≈ ${fmt(n / 1e3, 1)} kB` : '');
const ENC = { utf8: 'UTF-8', gbk: 'GBK', w1252: 'Latin-1 (1252)', utf16le: 'UTF-16' };

/* ───────── ch1: guess the number; how many bits ───────── */
{
  function update() {
    const n = num('c1N'), S = $('#c1S'), max = Math.pow(2, n) - 1;
    const oldMax = Number(S.max);
    if (oldMax !== max) { const v = Math.min(max, Math.floor(Number(S.value) * (max + 1) / (oldMax + 1))); S.max = String(max); S.value = String(v); }
    const s = Math.min(max, num('c1S')), g = M.guess(n, s);
    put('#c1No', String(n)); put('#c1So', String(s));
    putHTML('#c1Steps', g.steps.map(st => `<li><span>${esc(t('ch1.q', { m: fmt(st.mid) }))}</span> <b class="${st.yes ? 'y' : 'n'}">${esc(st.yes ? t('yes') : t('no'))} → ${st.yes ? 1 : 0}</b></li>`).join(''));
    put('#c1Q', t('u.q', { v: String(g.steps.length) }));
    put('#c1Found', String(g.found));
    put('#c1Bin', g.bits);
    putHTML('#c1Say', t('ch1.say', { all: fmt(max + 1), q: String(g.steps.length), x: String(g.found), bits: g.bits }));
  }
  function things() {
    const id = radio('c1k'), th = M.THINGS.find(x => x.id === id), need = M.bitsFor(th.k);
    put('#c1Need', t('u.bits', { v: String(need) }));
    put('#c1Cap', fmt(Math.pow(2, need)));
    putHTML('#c1SayK', t('ch1.sayk', { k: fmt(th.k), n: String(need), cap: fmt(Math.pow(2, need)), half: fmt(Math.pow(2, need - 1)) }));
  }
  onIn(['c1N', 'c1S'], update); onRadio('c1k', things);
  langHooks.push(update, things); update(); things();
}

/* ───────── ch2: the number encoder ───────── */
{
  let val = 42n, mode = 'in';
  const width = () => Number(radio('c2w'));
  function render() {
    const w = width(), inp = $('#c2In');
    if (val === null) {
      putHTML('#c2Bits', ''); ['#c2Hex', '#c2U', '#c2S'].forEach(s => put(s, t('na')));
      putHTML('#c2Say', t('ch2.say.bad'));
    } else {
      const e = M.encodeInt(val, w);
      const btns = [];
      for (let g = 0; g < w / 4; g++) {
        let grp = '';
        for (let k = 0; k < 4; k++) {
          const pos = g * 4 + k, i = w - 1 - pos, v = e.bits[pos];
          grp += `<button type="button" class="bit${v === '1' ? ' on' : ''}${i === w - 1 ? ' top' : ''}" data-i="${i}" aria-label="${esc(t('ch2.bit.aria', { i, v }))}">${v}</button>`;
        }
        btns.push(`<span class="nib">${grp}</span>`);
      }
      putHTML('#c2Bits', btns.join(''));
      put('#c2Hex', '0x' + e.hex);
      put('#c2U', e.unsigned.toLocaleString('en-US'));
      put('#c2S', e.signed.toLocaleString('en-US').replace('-', '−'));
      const vars = { x: val.toLocaleString('en-US').replace('-', '−'), w: String(w), hex: '0x' + e.hex, u: e.unsigned.toLocaleString('en-US'), s: e.signed.toLocaleString('en-US').replace('-', '−') };
      let key = 'ch2.say.ok';
      if (mode === 'flip') key = 'ch2.say.flip';
      else if (!e.fitsU && !e.fitsS) key = 'ch2.say.wrap';
      else if (val < 0n) key = 'ch2.say.neg';
      putHTML('#c2Say', t(key, vars));
      if (mode !== 'in') inp.value = mode === 'flip' ? '0x' + e.hex : val.toString();
    }
    const [u0, u1] = M.rangeU(w), [s0, s1] = M.rangeS(w);
    put('#c2RangeL', t('ch2.read.range', { w: String(w) }));
    put('#c2Range', t('ch2.read.rangev', { u: u1.toLocaleString('en-US'), s0: s0.toLocaleString('en-US').replace('-', '−'), s1: s1.toLocaleString('en-US') }));
    void u0;
  }
  $('#c2In').addEventListener('input', () => { val = M.parseInt2($('#c2In').value); mode = 'in'; render(); });
  onRadio('c2w', () => { if (mode === 'flip' && val !== null) mode = 'in'; render(); });
  $('#c2Inc').addEventListener('click', () => { if (val === null) val = 0n; val += 1n; mode = 'step'; render(); });
  $('#c2Dec').addEventListener('click', () => { if (val === null) val = 0n; val -= 1n; mode = 'step'; render(); });
  $('#c2Bits').addEventListener('click', ev => {
    const b = ev.target.closest('button.bit'); if (!b || val === null) return;
    const w = width(), e = M.encodeInt(val, w);
    val = e.raw ^ (1n << BigInt(b.dataset.i)); mode = 'flip'; render();
    const again = document.querySelector(`#c2Bits button[data-i="${b.dataset.i}"]`); if (again) again.focus();
  });
  langHooks.push(render); render();
}

/* ───────── ch5: the bit inspector ───────── */
{
  const PRESETS = ['你好', 'Hello', 'é / é', '\u{1F468}‍\u{1F469}‍\u{1F467}', '\u{1F44D}\u{1F3FD}', '谢谢'];
  $('#c5Presets').innerHTML = PRESETS.map((p, i) => `<button type="button" class="btn" data-p="${i}">${esc(p)}</button>`).join('');
  let chain = null;
  function card(c) {
    const isMark = /\p{M}/u.test(c.ch), glyph = isMark ? '◌' + c.ch : (/\s/.test(c.ch) ? '␣' : c.ch);
    const bits = c.u8.map(b => { const r = M.utf8Role(b), s = b.toString(2).padStart(8, '0'); return `<span class="byte"><i>${s.slice(0, r.mark)}</i>${s.slice(r.mark)}</span>`; }).join('');
    return `<div class="card"><span class="gl">${esc(glyph)}</span><span class="cp">${M.cpHex(c.cp)}</span><span class="hx">${M.hexBytes(c.u8)}</span><span class="bi">${bits}</span></div>`;
  }
  function update() {
    const s = $('#c5In').value, I = M.inspect(s);
    const shown = I.chars.slice(0, 24);
    putHTML('#c5Cards', shown.map(card).join('') + (I.chars.length > shown.length ? '<div class="card more">…</div>' : ''));
    put('#c5G', fmt(I.graphemes)); put('#c5Cp', fmt(I.codePoints)); put('#c5U8', fmt(I.utf8Bytes)); put('#c5U16', fmt(I.utf16Units));
    const g = M.encode(s, 'gbk');
    put('#c5Gbk', g.lost ? t('ch5.gbk.lost', { n: fmt(g.bytes.length), k: fmt(g.lost) }) : fmt(g.bytes.length));
    const w = radio('c5w'), r = radio('c5r'), m = M.misread(s, w, r);
    const hex = M.hexBytes(m.bytes.slice(0, 40)) + (m.bytes.length > 40 ? ' …' : '');
    put('#c5Hex', hex || t('na'));
    put('#c5Mis', m.text || t('na'));
    let key = 'ch5.say.diff';
    if (m.lost) key = 'ch5.say.lost'; else if (m.text === s) key = 'ch5.say.same';
    putHTML('#c5Say', t(key, { w: ENC[w], r: ENC[r], n: fmt(m.bytes.length), k: fmt(m.lost) }));
    if (chain && chain.src === s) {
      const k = chain.k;
      putHTML('#c5Chain', [
        t('ch5.chain1', { b: M.hexBytes(k.gbk) }), t('ch5.chain2', { t: k.asUtf8, n: String(k.replacements) }),
        t('ch5.chain3', { b: M.hexBytes(k.saved) }), t('ch5.chain4', { t: k.asGbk }),
      ].map(x => `<li>${esc(x)}</li>`).join(''));
    } else { chain = null; putHTML('#c5Chain', ''); }
  }
  $('#c5Presets').addEventListener('click', ev => { const b = ev.target.closest('button[data-p]'); if (!b) return; $('#c5In').value = PRESETS[Number(b.dataset.p)]; update(); });
  $('#c5Kjk').addEventListener('click', () => { const s = '乱码'; $('#c5In').value = s; chain = { src: s, k: M.kunJinKao(s) }; setRadio('c5w', 'gbk'); setRadio('c5r', 'utf8'); update(); });
  onIn(['c5In'], update); onRadio('c5w', update); onRadio('c5r', update);
  langHooks.push(update); update();
}

/* ───────── ch6: a grid of pixels ───────── */
{
  const st = () => ({ bits: num('c6B'), grey: radio('c6c') === 'grey', size: radio('c6z') });
  const px = (x, y, P) => {
    let [r, g, b] = M.scene(x, y);
    if (P.grey) { const v = Math.round(0.299 * r + 0.587 * g + 0.114 * b); r = g = b = v; }
    return [M.requant(r, P.bits), M.requant(g, P.bits), M.requant(b, P.bits)];
  };
  const sim = reg($('#c6Cv'), {
    draw() {
      const P = st(), { c, w, h } = fit($('#c6Cv')), s = Math.min(w, h) / 16, ox = (w - 16 * s) / 2;
      for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const [r, g, b] = px(x, y, P); c.fillStyle = `rgb(${r},${g},${b})`; c.fillRect(ox + x * s, y * s, Math.ceil(s), Math.ceil(s)); }
      c.strokeStyle = C.gold; c.lineWidth = 2; c.strokeRect(ox + 1, 8 * s + 1, 2 * s - 2, s - 2);
    },
  });
  function update() {
    const P = st(), ch = P.grey ? 1 : 3, bpp = P.bits * ch, [W, H] = M.SIZES[P.size];
    put('#c6Bo', t('u.bits', { v: String(P.bits) }));
    put('#c6Bpp', t('u.bits', { v: String(bpp) }));
    put('#c6Cols', fmt(M.colours(P.bits, ch)));
    const used = M.sceneStats(P.bits, P.grey).distinct;
    put('#c6Used', fmt(used));
    const size = M.imageBytes(W, H, ch, P.bits);
    put('#c6Size', bytesStr(size));
    const L = Math.pow(2, P.bits) - 1, code = v => Math.round(v / 255 * L).toString(2).padStart(P.bits, '0');
    const row = [0, 1].map(x => { const [r, g, b] = px(x, 8, P); return (P.grey ? [r] : [r, g, b]).map(code).join(' '); });
    put('#c6Row', row.join(' | '));
    put('#c6RowL', t('ch6.row.label', { b: String(P.bits) }));
    putHTML('#c6Say', t('ch6.say', { b: String(P.bits), bpp: String(bpp), cols: fmt(M.colours(P.bits, ch)), used: fmt(used), w: fmt(W), h: fmt(H), size: bytesStr(size) }));
    sim.dirty = true;
  }
  onIn(['c6B'], update); onRadio('c6c', update); onRadio('c6z', update);
  langHooks.push(update); update();
}

/* ───────── ch7: sampling and quantising a sound ───────── */
{
  const RATES = [2000, 4000, 8000, 11025, 16000, 22050, 44100, 48000];
  const snrCache = {};
  const snr = b => (snrCache[b] != null ? snrCache[b] : (snrCache[b] = M.measuredSnr(b)));
  const st = () => ({ rate: RATES[num('c7R')], bits: num('c7B') });
  const DUR = 0.004;
  const sim = reg($('#c7Cv'), {
    draw() {
      const P = st(), { c, w, h } = fit($('#c7Cv'));
      const L = 44, R = w - 12, T = 22, B = h - 34, X = s => L + (R - L) * s / DUR, Y = v => (T + B) / 2 - (B - T) / 2 * v;
      c.strokeStyle = C.line; c.lineWidth = 1; c.beginPath(); c.moveTo(L, T); c.lineTo(L, B); c.lineTo(R, B); c.stroke();
      c.beginPath(); c.moveTo(L, Y(0)); c.lineTo(R, Y(0)); c.strokeStyle = C.grid; c.stroke();
      const lv = Math.pow(2, P.bits);
      if (lv <= 32) { c.strokeStyle = C.grid; for (let k = 0; k <= lv; k++) { const y = Y(-1 + 2 * k / lv); c.beginPath(); c.moveTo(L, y); c.lineTo(R, y); c.stroke(); } }
      c.strokeStyle = C.mute; c.lineWidth = 1.4; c.beginPath();
      for (let i = 0; i <= 400; i++) { const s = DUR * i / 400, x = X(s), y = Y(M.tone(s)); if (i) c.lineTo(x, y); else c.moveTo(x, y); }
      c.stroke();
      const S = M.sampleTone(P.rate, P.bits, DUR);
      c.strokeStyle = C.cyan; c.lineWidth = 2; c.beginPath();
      S.forEach((p, i) => { const x0 = X(p.t), x1 = X(Math.min(DUR, i + 1 < S.length ? S[i + 1].t : DUR)), y = Y(p.q); if (i) c.lineTo(x0, y); else c.moveTo(x0, y); c.lineTo(x1, y); });
      c.stroke();
      c.fillStyle = C.gold; const r = S.length > 120 ? 1.6 : 3;
      for (const p of S) { c.beginPath(); c.arc(X(p.t), Y(p.x), r, 0, 7); c.fill(); }
      c.fillStyle = C.mute; c.textAlign = 'left'; c.fillText(t('ch7.cv.y'), L + 6, T - 10);
      c.textAlign = 'right'; c.fillText(t('ch7.cv.x'), R, B + 24);
      c.textAlign = 'center'; for (let ms = 0; ms <= 4; ms++) c.fillText(String(ms), X(ms / 1000), B + 10);
    },
  });
  function update() {
    const P = st(), br = M.bitRate(P.rate, P.bits, 2);
    put('#c7Ro', t('u.hz', { v: fmt(P.rate) })); put('#c7Bo', t('u.bits', { v: String(P.bits) }));
    put('#c7Lv', fmt(Math.pow(2, P.bits)));
    const sn = snr(P.bits);
    put('#c7Snr', t('u.db', { v: fmt(sn, 1) }));
    put('#c7Br', t('u.bps', { v: fmt(br) }));
    put('#c7Min', bytesStr(br * 60 / 8));
    putHTML('#c7Say', t('ch7.say', { r: fmt(P.rate), b: String(P.bits), lv: fmt(Math.pow(2, P.bits)), snr: t('u.db', { v: fmt(sn, 1) }), min: bytesStr(br * 60 / 8) }));
    sim.dirty = true;
  }
  onIn(['c7R', 'c7B'], update);
  langHooks.push(update); update();
}

/* ───────── ch8: the file inspector ───────── */
{
  const cache = {};
  const file = id => cache[id] || (cache[id] = { name: M.FILES[id].name, bytes: M.FILES[id].bytes() });
  const vis = b => (b >= 0x20 && b < 0x7F ? String.fromCharCode(b) : '·');
  function render() {
    const id = radio('c8f'), v = radio('c8v'), F = file(id), b = F.bytes, type = M.detect(b);
    const sig = (M.MAGIC.find(m => m.id === type) || { sig: [] }).sig.length;
    put('#c8Name', F.name); put('#c8Size', t('u.bytes', { v: fmt(b.length) }));
    put('#c8Type', t('ch8.t.' + type)); put('#c8Head', M.hexBytes(b.slice(0, 4)));
    let html = '';
    if (v === 'hex') {
      const rows = [];
      for (let o = 0; o < b.length; o += 8) {
        const seg = b.slice(o, o + 8);
        rows.push(`<div class="hrow"><span class="off">${o.toString(16).toUpperCase().padStart(4, '0')}</span><span class="hb">${seg.map((x, k) => `<span${o + k < sig ? ' class="mg"' : ''}>${M.hex2(x)}</span>`).join(' ')}</span><span class="as">${esc(seg.map(vis).join(''))}</span></div>`);
      }
      html = rows.join('');
    } else if (v === 'text') {
      html = `<pre class="astext">${esc(M.decode(b, 'w1252').replace(/[\x00-\x1F\x7F]/g, c => (c === '\n' ? '\n' : '·')))}</pre>`;
    } else if (v === 'grey') {
      html = `<div class="greys">${b.map(x => `<i style="background:rgb(${x},${x},${x})"></i>`).join('')}</div>`;
    } else {
      if (type === 'png' || type === 'bmp') {
        const P = type === 'png' ? M.parsePNG(b) : M.parseBMP(b);
        html = `<p class="fmtl">${esc(t('ch8.fmt.img', { w: P.w, h: P.h }))}</p><div class="pix" style="grid-template-columns:repeat(${P.w},44px)">${P.px.flat().map(([r, g, bl]) => `<i style="background:rgb(${r},${g},${bl})"></i>`).join('')}</div>`;
      } else if (type === 'wav') {
        const W = M.parseWAV(b);
        html = `<p class="fmtl">${esc(t('ch8.fmt.wav', { n: W.samples.length, r: fmt(W.rate) }))}</p><div class="bars">${W.samples.map(s => `<span><i style="height:${Math.round(4 + 76 * s / 32767)}px"></i><em>${s}</em></span>`).join('')}</div>`;
      } else {
        html = `<p class="fmtl">${esc(t('ch8.fmt.txt'))}</p><pre class="astext">${esc(M.decode(b.slice(3), 'utf8'))}</pre>`;
      }
    }
    putHTML('#c8Out', html);
    putHTML('#c8Say', t(id === 'renamed' ? 'ch8.say.renamed' : 'ch8.say.match', { t: t('ch8.t.' + type), n: fmt(b.length) }));
  }
  onRadio('c8f', render); onRadio('c8v', render);
  langHooks.push(render); render();
}

applyLang();
requestAnimationFrame(loop);
window.__essayReady = true;
})();
